import { useEffect, useRef, useState } from 'react';
import { Link } from 'wouter';
import { Nav } from '@/components/landing/Nav';
import { Footer } from '@/components/landing/Footer';
import { Button } from '@/components/ui/app-button';
import { Textarea } from '@/components/ui/textarea';
import { AuthModal } from '@/components/auth/AuthModal';
import { PaywallModal } from '@/components/chat/PaywallModal';
import { PhotoUploadPicker } from '@/components/chat/PhotoUploadPicker';
import { ProgressBar } from '@/components/chat/ProgressBar';
import { ResultGrid } from '@/components/chat/ResultGrid';
import { useJobPolling } from '@/lib/hooks/useJobPolling';
import { useSeo } from '@/lib/useSeo';
import { watchAuthState } from '@/lib/firebase/client';
import {
  uploadStudioMedia,
  requestStoryboard,
  requestRenderQuote,
  requestRender,
  cancelJob,
  fetchMe,
  ApiError,
} from '@/lib/api-client';
import { DURATION_OPTIONS, FORMAT_OPTIONS, type AudioMode, type JobMode } from '@/components/chat/types';
import { STUDIO_CONFIGS, STUDIO_ORDER, type StudioKind } from '@/lib/studioConfig';
import { estimateRenderCredits } from '@/lib/credits';

type LocalStage = 'form' | 'planning' | 'rendering' | 'done' | 'failed';

const AUDIO_OPTIONS: Array<{ mode: AudioMode; label: string; helper: string }> = [
  { mode: 'native_audio', label: 'Cinematic scene audio', helper: 'Natural ambience, effects, and dialogue when your idea asks for it.' },
  { mode: 'voice_music', label: 'AI narration + soundtrack', helper: 'Adds a generated voiceover and costs 6 extra credits.' },
  { mode: 'music_only', label: 'Music only', helper: 'Instrumental soundtrack with no speech.' },
  { mode: 'silent', label: 'Silent', helper: 'A clean silent master.' },
];
const STUDIO_DURATIONS = Array.from({ length: 30 }, (_, index) => (index + 1) * 8);
const durationLabel = (seconds: number) => seconds < 60 ? `${seconds} seconds` : `${Math.floor(seconds / 60)} min${seconds % 60 ? ` ${seconds % 60} sec` : ''}`;

export function StudioPage({ kind }: { kind: StudioKind }) {
  const config = STUDIO_CONFIGS[kind];
  useSeo({ title: config.seoTitle, description: config.seoDescription, path: config.path });

  const [isSignedIn, setIsSignedIn] = useState(false);
  const [creditBalance, setCreditBalance] = useState<number | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);
  const [paywallContext, setPaywallContext] = useState<string | undefined>(undefined);

  const [idea, setIdea] = useState('');
  const [photos, setPhotos] = useState<File[]>([]);
  const [mode, setMode] = useState<JobMode>(config.modeOptions[0].mode);
  const [durationSeconds, setDurationSeconds] = useState<number>(DURATION_OPTIONS[0].seconds);
  const [format, setFormat] = useState<(typeof FORMAT_OPTIONS)[number]>(FORMAT_OPTIONS[0]);
  const [audioMode, setAudioMode] = useState<AudioMode>(config.defaultAudioMode);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [cancelling, setCancelling] = useState(false);

  const [jobId, setJobId] = useState<string | null>(null);
  const [stage, setStage] = useState<LocalStage>('form');
  const pollingActive = stage === 'planning' || stage === 'rendering';
  const { job } = useJobPolling(jobId, pollingActive);
  const pendingActionRef = useRef<(() => void) | null>(null);

  useEffect(() => watchAuthState((u) => {
    setIsSignedIn(!!u);
    if (u) {
      void fetchMe().then((me) => setCreditBalance(me.creditsBalance)).catch(() => {});
      if (pendingActionRef.current) { const run = pendingActionRef.current; pendingActionRef.current = null; run(); }
    } else {
      setCreditBalance(null);
    }
  }), []);

  // Storyboard finished planning -> auto-continue to quote + render.
  const advancedRef = useRef<string | null>(null);
  useEffect(() => {
    if (stage !== 'planning' || !job || job.id !== jobId || advancedRef.current === job.id) return;
    if (job.status === 'failed') {
      advancedRef.current = job.id;
      setError(job.errorMessage || 'Planning could not finish this time. No credits were used — try again.');
      setStage('failed');
      return;
    }
    if (job.storyboard) {
      advancedRef.current = job.id;
      void continueToRender(job.id);
    }
  }, [job, stage, jobId]);

  // Render finished -> show results.
  const finishedRef = useRef<string | null>(null);
  useEffect(() => {
    if (stage !== 'rendering' || !job || job.id !== jobId || finishedRef.current === job.id) return;
    if (job.status === 'done') { finishedRef.current = job.id; setStage('done'); }
    else if (job.status === 'failed') { finishedRef.current = job.id; setError(job.errorMessage || 'Generation could not finish this time. Failed scenes are automatically refunded.'); setStage('failed'); }
    else if (job.status === 'cancelled') { finishedRef.current = job.id; setError('Cancelled.'); setStage('failed'); }
  }, [job, stage, jobId]);

  async function continueToRender(id: string) {
    try {
      const quote = await requestRenderQuote(id, audioMode);
      setCreditBalance(quote.balance);
      if (!quote.affordable) {
        setPaywallContext(`You need ${quote.shortfall} more credit${quote.shortfall === 1 ? '' : 's'} to generate this`);
        setShowPaywall(true);
        setStage('form');
        return;
      }
    } catch { /* server render call remains the final authority */ }

    setStage('rendering');
    try {
      const result = await requestRender(id, audioMode);
      if (typeof result.creditsRemaining === 'number') setCreditBalance(result.creditsRemaining);
    } catch (err) {
      if (err instanceof ApiError && err.code === 'INSUFFICIENT_CREDITS') {
        setPaywallContext('Add credits to generate this production');
        setShowPaywall(true);
      } else {
        setError(err instanceof Error ? err.message : 'Something went wrong.');
      }
      setStage('failed');
    }
  }

  async function handleGenerate() {
    setError(null);
    if (config.ideaRequired && idea.trim().length < 8) {
      setError('Describe your idea in a bit more detail (at least a few words).');
      return;
    }
    if (config.photosRequired && photos.length === 0) {
      setError('Upload at least one real product photo so the generated campaign stays faithful to your product.');
      return;
    }
    if (!isSignedIn) {
      pendingActionRef.current = () => void handleGenerate();
      setShowAuthModal(true);
      return;
    }

    setBusy(true);
    advancedRef.current = null;
    finishedRef.current = null;
    try {
      const me = await fetchMe();
      setCreditBalance(me.creditsBalance);
      const required = estimateRenderCredits(mode, audioMode !== 'voice_music', durationSeconds, format.outputQuality);
      if (me.creditsBalance < required) {
        const shortfall = required - me.creditsBalance;
        setPaywallContext(`You need ${shortfall} more credit${shortfall === 1 ? '' : 's'} to generate this production`);
        setShowPaywall(true);
        return;
      }

      setStage('planning');
      const upload = await uploadStudioMedia({
        files: photos,
        title: idea.trim().slice(0, 80) || undefined,
        ideaPrompt: idea.trim() || undefined,
        studioKind: kind,
        mode,
        durationSeconds,
        audioMode,
        aspectRatio: format.aspectRatio,
        outputQuality: format.outputQuality,
      });
      setJobId(upload.jobId);
      await requestStoryboard(upload.jobId, mode, (idea.trim() || 'Professional, on-brand result. Use the strongest creative direction.').slice(0, 500), durationSeconds, undefined, {
        creativeBrief: idea.trim() || undefined,
        aspectRatio: format.aspectRatio,
        outputQuality: format.outputQuality,
        frameRate: format.frameRate,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong starting your production.');
      setStage('form');
    } finally {
      setBusy(false);
    }
  }

  async function handleCancel() {
    if (!jobId) return;
    setCancelling(true);
    try { await cancelJob(jobId); } catch { /* ignore */ }
    finally { setCancelling(false); }
  }

  function handleStartOver() {
    setJobId(null);
    setStage('form');
    setError(null);
    setIdea('');
    setPhotos([]);
    setAudioMode(config.defaultAudioMode);
    advancedRef.current = null;
    finishedRef.current = null;
  }

  const isImageOnly = mode === 'photos' || mode === 'icon';
  const requiredCredits = estimateRenderCredits(mode, audioMode !== 'voice_music', durationSeconds, format.outputQuality);

  return (
    <>
      <Nav />
      <main>
        {/* Hero */}
        <section className="border-b border-border">
          <div className="mx-auto max-w-6xl px-5 py-14">
            <p className="font-utility text-xs uppercase tracking-[.18em] text-mint">{config.eyebrow}</p>
            <h1 className="mt-3 max-w-2xl font-display text-3xl font-bold text-text-primary sm:text-4xl">{config.heading}</h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-muted">{config.subheading}</p>
            <div className="mt-6 flex flex-wrap gap-4 text-xs text-text-dim">
              {config.howItWorks.map((step, i) => (
                <div key={step} className="flex items-center gap-2 rounded-full border border-border bg-panel px-3 py-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-violet/20 text-[10px] font-bold text-violet">{i + 1}</span>
                  {step}
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {STUDIO_ORDER.filter((k) => k !== kind).map((k) => (
                <Link key={k} href={STUDIO_CONFIGS[k].path} className="rounded-full border border-border bg-panel-alt px-3 py-1.5 text-xs text-text-muted hover:text-text-primary hover:border-violet/40 transition-colors">
                  Also try: {STUDIO_CONFIGS[k].navLabel} →
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Generator */}
        <section className="border-b border-border bg-black/10">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 lg:grid-cols-[1.15fr_.85fr]">
            {/* Form */}
            <div className="space-y-5 rounded-2xl border border-border bg-panel p-5 sm:p-6">
              {stage === 'form' && (
                <>
                  <div>
                    <label className="text-sm font-semibold text-text-primary">{config.ideaLabel}</label>
                    <Textarea
                      value={idea}
                      onChange={(e) => setIdea(e.target.value)}
                      placeholder={config.ideaPlaceholder}
                      rows={4}
                      className="mt-2 rounded-xl border-border bg-black/20 text-text-primary placeholder:text-text-dim"
                      disabled={busy}
                    />
                    <p className="mt-1.5 text-[11px] text-text-dim">{config.ideaHelper}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {config.examplePrompts.map((example) => (
                        <button
                          key={example}
                          type="button"
                          disabled={busy}
                          onClick={() => setIdea(example)}
                          className="rounded-full border border-border bg-panel-alt px-2.5 py-1 text-[10px] text-text-dim hover:text-text-primary hover:border-violet/40 transition-colors disabled:opacity-50"
                        >
                          {example.length > 46 ? `${example.slice(0, 46)}…` : example}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-text-primary">{config.photosLabel}</label>
                    <p className="mb-2 mt-1 text-[11px] text-text-dim">{config.photosHelper}</p>
                    <PhotoUploadPicker
                      title={config.photosLabel}
                      buttonLabel="Attach"
                      helper="JPEG, PNG, or WEBP — up to 10 photos"
                      draftKey={`studio-${kind}`}
                      disabled={busy}
                      onSubmit={(files) => { setPhotos(files); return true; }}
                    />
                    {photos.length > 0 && <p className="mt-1.5 text-[11px] text-mint">{photos.length} photo{photos.length === 1 ? '' : 's'} attached</p>}
                  </div>

                  {config.modeOptions.length > 1 && (
                    <div>
                      <label className="text-sm font-semibold text-text-primary">What do you want to generate?</label>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {config.modeOptions.map((opt) => (
                          <button
                            key={opt.mode}
                            type="button"
                            disabled={busy}
                            onClick={() => setMode(opt.mode)}
                            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-50 ${mode === opt.mode ? 'border-violet bg-violet/15 text-text-primary' : 'border-border bg-panel-alt text-text-muted hover:text-text-primary'}`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {!isImageOnly && (
                    <div>
                      <label className="text-sm font-semibold text-text-primary">Length · 8 seconds to 4 minutes</label>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {DURATION_OPTIONS.map((opt) => (
                          <button
                            key={opt.seconds}
                            type="button"
                            disabled={busy}
                            onClick={() => setDurationSeconds(opt.seconds)}
                            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-50 ${durationSeconds === opt.seconds ? 'border-violet bg-violet/15 text-text-primary' : 'border-border bg-panel-alt text-text-muted hover:text-text-primary'}`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                      <label className="mt-3 block">
                        <span className="mb-1.5 block text-[11px] text-text-dim">Choose any duration in 8-second production steps</span>
                        <select
                          value={durationSeconds}
                          onChange={(event) => setDurationSeconds(Number(event.target.value))}
                          disabled={busy}
                          className="w-full rounded-xl border border-border bg-panel-alt px-3 py-2.5 text-xs text-text-primary outline-none transition-colors focus:border-violet disabled:opacity-50"
                        >
                          {STUDIO_DURATIONS.map((seconds) => <option key={seconds} value={seconds}>{durationLabel(seconds)}</option>)}
                        </select>
                      </label>
                    </div>
                  )}

                  {!isImageOnly && (
                    <div>
                      <label className="text-sm font-semibold text-text-primary">Audio</label>
                      <div className="mt-2 grid gap-2 sm:grid-cols-2">
                        {AUDIO_OPTIONS.map((option) => (
                          <button
                            key={option.mode}
                            type="button"
                            disabled={busy}
                            onClick={() => setAudioMode(option.mode)}
                            className={`rounded-xl border p-3 text-left transition-colors disabled:opacity-50 ${audioMode === option.mode ? 'border-violet bg-violet/15' : 'border-border bg-panel-alt hover:border-violet/40'}`}
                          >
                            <span className="block text-xs font-semibold text-text-primary">{option.label}</span>
                            <span className="mt-1 block text-[10px] leading-relaxed text-text-dim">{option.helper}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="text-sm font-semibold text-text-primary">Format</label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {FORMAT_OPTIONS.map((opt) => (
                        <button
                          key={opt.label}
                          type="button"
                          disabled={busy}
                          onClick={() => setFormat(opt)}
                          className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors disabled:opacity-50 ${format.label === opt.label ? 'border-violet bg-violet/15 text-text-primary' : 'border-border bg-panel-alt text-text-muted hover:text-text-primary'}`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {error && <p className="rounded-lg border border-red-400/30 bg-red-400/5 px-3 py-2 text-xs text-red-300">{error}</p>}

                  <Button variant="primary" size="lg" className="w-full" disabled={busy} onClick={() => void handleGenerate()}>
                    {busy ? 'Starting…' : isSignedIn ? 'Generate' : 'Sign in & generate'}
                  </Button>
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-panel-alt px-3 py-2 text-[11px]">
                    <span className="font-semibold text-mint">Exact cost: {requiredCredits} credits</span>
                    <span className="text-text-dim">{isSignedIn ? `Balance: ${creditBalance ?? '…'} credits` : 'Sign-in required to generate'}</span>
                  </div>
                </>
              )}

              {(stage === 'planning' || stage === 'rendering') && (
                <div className="flex flex-col items-center gap-4 py-6 text-center">
                  <p className="text-sm font-semibold text-text-primary">{stage === 'planning' ? 'Designing your production…' : 'Generating your content…'}</p>
                  <ProgressBar
                    status={job?.status ?? (stage === 'planning' ? 'storyboarding' : 'rendering')}
                    progress={job?.progress ?? (stage === 'planning' ? 50 : 80)}
                    statusMessage={job?.statusMessage}
                    etaSeconds={job?.etaSeconds}
                    onCancel={handleCancel}
                    cancelling={cancelling}
                  />
                </div>
              )}

              {stage === 'done' && job && (
                <div className="flex flex-col items-center gap-4 py-2">
                  <p className="text-sm font-semibold text-mint">Your production is ready!</p>
                  <ResultGrid assets={job.assets} onUnlock={() => setShowAuthModal(true)} />
                  <Button variant="secondary" size="md" onClick={handleStartOver}>Start another</Button>
                </div>
              )}

              {stage === 'failed' && (
                <div className="flex flex-col items-center gap-3 py-4 text-center">
                  <p className="text-sm text-red-300">{error || 'Something went wrong.'}</p>
                  <Button variant="secondary" size="md" onClick={() => setStage('form')}>Try again</Button>
                </div>
              )}
            </div>

            {/* Side panel */}
            <aside className="space-y-4">
              <div className="rounded-2xl border border-border bg-panel p-5">
                <h3 className="font-display text-sm font-semibold text-text-primary">How it works</h3>
                <ol className="mt-3 space-y-2.5">
                  {config.howItWorks.map((step, i) => (
                    <li key={step} className="flex items-start gap-2.5 text-xs text-text-muted">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet/15 text-[10px] font-bold text-violet">{i + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-2xl border border-border bg-panel p-5">
                <h3 className="font-display text-sm font-semibold text-text-primary">Pricing</h3>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">{config.startingCreditsNote}. The generator shows the exact total before it starts. 4K uses three credits per generated second, and failed renders are automatically refunded.</p>
                <Link href="/pricing" className="mt-3 inline-block text-xs font-semibold text-violet hover:text-pink">See full pricing →</Link>
              </div>
              <div className="rounded-2xl border border-border bg-panel p-5">
                <h3 className="font-display text-sm font-semibold text-text-primary">Sign-in required to generate</h3>
                <p className="mt-2 text-xs leading-relaxed text-text-muted">You can explore this page and write your idea for free. Generating uses account credits, so we ask you to sign in first.</p>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />

      {showAuthModal && (
        <AuthModal onClose={() => setShowAuthModal(false)} onSignedIn={() => setShowAuthModal(false)} />
      )}
      {showPaywall && (
        <PaywallModal
          onClose={() => setShowPaywall(false)}
          context={paywallContext}
          durationSeconds={durationSeconds}
          mode={mode}
          outputQuality={format.outputQuality}
          skipVoiceover={audioMode !== 'voice_music'}
          currentBalance={creditBalance ?? 0}
          jobId={jobId}
        />
      )}
    </>
  );
}
