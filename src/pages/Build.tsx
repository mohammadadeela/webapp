import { Instagram, MessageCircle } from 'lucide-react';
import { useI18n } from '@/lib/i18n';
import { siteConfig } from '@/data/site-config';

export default function Build() {
  const { lang } = useI18n();

  return (
    <main className="container mx-auto flex min-h-[calc(100vh-12rem)] max-w-4xl items-center px-4 py-16 md:px-6 md:py-24">
      <section className="w-full rounded-[2rem] border bg-card p-8 text-center shadow-xl md:p-16">
        <Instagram className="mx-auto size-12 text-accent" />
        <h1 className="mt-6 font-serif text-4xl font-black md:text-5xl">
          {lang === 'ar' ? 'لديك مشروع؟ راسلنا.' : 'Have a project? Message us.'}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
          {lang === 'ar' ? 'لنبني الفكرة معاً عبر رسائل إنستغرام المباشرة.' : 'Let’s discuss and shape your idea in Instagram direct messages.'}
        </p>
        <a href={siteConfig.social.instagramMessages} target="_blank" rel="noopener noreferrer" className="mx-auto mt-9 inline-flex min-h-14 items-center gap-3 rounded-xl bg-accent px-7 text-lg font-black text-accent-foreground transition hover:-translate-y-0.5 hover:bg-accent/90">
          <MessageCircle className="size-5" />
          {lang === 'ar' ? 'راسلنا على إنستغرام' : 'Message us on Instagram'}
        </a>
      </section>
    </main>
  );
}
