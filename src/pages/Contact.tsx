import { ExternalLink, Instagram, MessageCircle } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { siteConfig } from '@/data/site-config';

export default function Contact() {
  const { lang } = useI18n();

  return (
    <main className="container mx-auto flex min-h-[calc(100vh-12rem)] max-w-5xl items-center px-4 py-16 md:px-6 md:py-24">
      <section className="relative w-full overflow-hidden rounded-[2rem] border border-accent/20 bg-card p-8 text-center shadow-2xl shadow-black/10 md:p-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,hsl(38_49%_61%/.14),transparent_42%)]" />
        <div className="relative mx-auto max-w-2xl">
          <span className="mx-auto inline-flex size-16 items-center justify-center rounded-2xl bg-accent text-accent-foreground shadow-xl shadow-accent/20">
            <Instagram className="size-8" />
          </span>
          <p className="mt-7 text-sm font-black tracking-wide text-accent">@webapp.ps</p>
          <h1 className="mt-3 font-serif text-4xl font-black md:text-6xl">
            {lang === 'ar' ? 'راسلنا على إنستغرام.' : 'Message us on Instagram.'}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
            {lang === 'ar'
              ? 'أرسل فكرتك أو متطلبات مشروعك في رسالة مباشرة، وسنبدأ من هناك.'
              : 'Send your idea or project requirements in a direct message, and we’ll start there.'}
          </p>
          <a
            href={siteConfig.social.instagramMessages}
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto mt-9 inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-accent px-7 text-lg font-black text-accent-foreground shadow-xl shadow-accent/20 transition hover:-translate-y-0.5 hover:bg-accent/90"
          >
            <MessageCircle className="size-5" />
            {lang === 'ar' ? 'فتح الرسائل المباشرة' : 'Open direct messages'}
          </a>
          <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-muted-foreground transition hover:text-foreground">
            {lang === 'ar' ? 'عرض صفحة إنستغرام' : 'View Instagram profile'}
            <ExternalLink className="size-4" />
          </a>
        </div>
      </section>
    </main>
  );
}
