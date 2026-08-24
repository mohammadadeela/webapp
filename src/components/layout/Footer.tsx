import { Link } from 'wouter';
import { useI18n } from '@/lib/i18n';
import Logo from '@/components/Logo';

export default function Footer() {
  const { lang, t } = useI18n();
  const year = new Date().getFullYear();

  const cols = [
    {
      titleAr: 'ما نبنيه',
      titleEn: 'What We Build',
      links: [
        { href: `/${lang}/solutions/retail`, ar: 'متاجر التجزئة', en: 'Retail' },
        { href: `/${lang}/solutions/restaurant`, ar: 'المطاعم', en: 'Restaurant' },
        { href: `/${lang}/solutions/clinic`, ar: 'العيادات', en: 'Clinic' },
        { href: `/${lang}/solutions/school`, ar: 'المدارس', en: 'School' },
        { href: `/${lang}/solutions`, ar: 'كل المجالات ←', en: 'All solutions →' },
      ],
    },
    {
      titleAr: 'عيش تجربة موقعك',
      titleEn: 'Live Experiences',
      links: [
        { href: `/${lang}/experience/store`, ar: 'متجر إلكتروني', en: 'E-commerce Store' },
        { href: `/${lang}/experience/restaurant`, ar: 'موقع مطعم', en: 'Restaurant Site' },
        { href: `/${lang}/experience/clinic`, ar: 'عيادة طبية', en: 'Medical Clinic' },
        { href: `/${lang}/experience/school`, ar: 'بوابة مدرسية', en: 'School Portal' },
        { href: `/${lang}/experience`, ar: 'كل التجارب ←', en: 'All experiences →' },
      ],
    },
    {
      titleAr: 'أعمالنا',
      titleEn: 'Our Work',
      links: [
        { href: `/${lang}#our-work`, ar: 'كل الأعمال', en: 'All work' },
        { href: 'https://lucerne-boutique.com/', ar: 'لوسيرن — الموقع المباشر', en: 'Lucerne — Live website', external: true },
        { href: 'https://aiwebvideo.com/', ar: 'AIWebVideo — الموقع المباشر', en: 'AIWebVideo — Live website', external: true },
      ],
    },
    {
      titleAr: 'webapp.ps',
      titleEn: 'webapp.ps',
      links: [
        { href: `/${lang}/about`, ar: 'من نحن', en: 'About Us' },
        { href: `/${lang}/how-we-work`, ar: 'كيف نعمل', en: 'How We Work' },
        { href: `/${lang}/capabilities`, ar: 'القدرات', en: 'Capabilities' },
        { href: `/${lang}/faq`, ar: 'الأسئلة الشائعة', en: 'FAQ' },
        { href: `/${lang}/contact`, ar: 'تواصل معنا', en: 'Contact' },
      ],
    },
  ];

  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-[1.35fr_repeat(4,1fr)]">
          {/* Brand */}
          <div className="flex flex-col gap-5">
            <Logo size="md" linkTo={`/${lang}`} />
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              {t('footer.tagline')}
            </p>
            <p className="text-xs text-muted-foreground/60 leading-relaxed max-w-xs border border-border/50 rounded-lg p-3">
              <span className="font-semibold text-muted-foreground">{lang === 'ar' ? 'تنويه:' : 'Note:'}</span>{' '}
              {t('medical.caveat')}
            </p>
          </div>

          {/* Link columns */}
          {cols.map((col) => (
            <div key={col.titleEn} className="flex flex-col gap-3">
              <h4 className="font-semibold text-foreground text-sm mb-1">
                {lang === 'ar' ? col.titleAr : col.titleEn}
              </h4>
              {col.links.map((link) => (
                'external' in link && link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {lang === 'ar' ? link.ar : link.en}
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {lang === 'ar' ? link.ar : link.en}
                  </Link>
                )
              ))}
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {year} webapp.ps.{' '}
            {lang === 'ar' ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}
          </p>
          <div className="flex items-center gap-5 text-sm text-muted-foreground">
            <Link href={`/${lang}/privacy`} className="hover:text-foreground transition-colors">{t('footer.privacy')}</Link>
            <Link href={`/${lang}/terms`} className="hover:text-foreground transition-colors">{t('footer.terms')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
