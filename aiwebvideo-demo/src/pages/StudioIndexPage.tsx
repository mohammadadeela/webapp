import { Nav } from '@/components/landing/Nav';
import { Footer } from '@/components/landing/Footer';
import { useSeo } from '@/lib/useSeo';
import { StudioChoiceHint, StudioToolCards } from '@/components/studio/StudioToolCards';

export function StudioIndexPage() {
  useSeo({
    title: 'AI Studio — Product Photos, Idea Videos & Scenario Videos',
    description: 'Three new AI generators alongside AiWebVideo: product photos & video from your own photos, custom idea videos, and scenario videos with people talking.',
    path: '/studio',
  });

  return (
    <>
      <Nav />
      <main>
        <section className="border-b border-border">
          <div className="mx-auto max-w-6xl px-5 py-16 text-center">
            <p className="font-utility text-xs uppercase tracking-[.18em] text-mint">New generators</p>
            <h1 className="mt-3 font-display text-3xl font-bold text-text-primary sm:text-4xl">AI Studio</h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-text-muted">
              Three focused generators built on the same AI video engine as AiWebVideo — no website required. Explore each one for free; sign in with credits when you're ready to generate.
            </p>
            <div className="mt-5 flex justify-center"><StudioChoiceHint /></div>
          </div>
        </section>

        <section className="border-b border-border bg-black/10">
          <div className="mx-auto max-w-6xl px-5 py-14">
            <StudioToolCards detailed />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
