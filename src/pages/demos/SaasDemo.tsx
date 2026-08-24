import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

export default function SaasDemo() {
  const { lang, dir } = useI18n();
  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;

  return (
    <main className="fixed inset-0 z-[100] bg-[#080711]">
      <iframe
        title="AIWebVideo"
        src={`${import.meta.env.BASE_URL}aiwebvideo/`}
        className="h-full w-full border-0 bg-[#080711]"
        allow="clipboard-write"
      />

      <div className="fixed left-3 top-3 z-[120] flex max-w-[calc(100vw-1.5rem)] items-center gap-2 sm:left-5 sm:top-5" dir={dir}>
        <a
          href={`/${lang}/experience`}
          className="group inline-flex min-h-12 min-w-0 items-center gap-2 rounded-2xl border border-white/15 bg-[#11101b]/95 px-3.5 text-sm font-black text-white shadow-[0_14px_45px_rgba(0,0,0,.5)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-[#a779ff] hover:bg-[#7c4dff] sm:px-5"
          aria-label={lang === 'ar' ? 'العودة إلى معرض المواقع' : 'Back to website gallery'}
        >
          <BackIcon className="size-4 shrink-0" />
          <span className="truncate">{lang === 'ar' ? 'العودة إلى webapp.ps' : 'Back to webapp.ps'}</span>
        </a>
        <a
          href={`${import.meta.env.BASE_URL}aiwebvideo/`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-[#11101b]/95 text-white shadow-[0_14px_45px_rgba(0,0,0,.5)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-[#a779ff] hover:bg-[#7c4dff]"
          aria-label={lang === 'ar' ? 'فتح المنصة بصفحة مستقلة' : 'Open AIWebVideo in a new page'}
        >
          <ExternalLink className="size-4" />
        </a>
      </div>
    </main>
  );
}
