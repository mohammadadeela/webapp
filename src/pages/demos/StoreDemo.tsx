import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

export default function StoreDemo() {
  const { lang, dir } = useI18n();
  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;

  return (
    <main className="fixed inset-0 z-[100] bg-[#faf8f4]">
      <iframe
        title={lang === 'ar' ? 'متجر ملابس لوسيرن' : 'Lucerne Clothing Store'}
        src={`${import.meta.env.BASE_URL}lucerne/`}
        className="h-full w-full border-0 bg-[#faf8f4]"
        allow="clipboard-write"
      />

      <div className="fixed left-3 top-3 z-[120] flex max-w-[calc(100vw-1.5rem)] items-center gap-2 sm:left-5 sm:top-5" dir={dir}>
        <a
          href={`/${lang}/experience`}
          className="group inline-flex min-h-12 min-w-0 items-center gap-2 rounded-2xl border border-white/20 bg-[#15130f]/95 px-3.5 text-sm font-black text-white shadow-[0_14px_45px_rgba(0,0,0,.35)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-[#b89a79] hover:text-black sm:px-5"
          aria-label={lang === 'ar' ? 'العودة إلى معرض المواقع' : 'Back to website gallery'}
        >
          <BackIcon className="size-4 transition-transform group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5" />
          <span className="truncate">{lang === 'ar' ? 'العودة إلى webapp.ps' : 'Back to webapp.ps'}</span>
        </a>
        <a
          href={`${import.meta.env.BASE_URL}lucerne/`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-[#15130f]/95 text-white shadow-[0_14px_45px_rgba(0,0,0,.35)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-[#b89a79] hover:text-black"
          aria-label={lang === 'ar' ? 'فتح المتجر بصفحة مستقلة' : 'Open store in a new page'}
        >
          <ExternalLink className="size-4" />
        </a>
      </div>
    </main>
  );
}
