import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { useI18n } from '@/lib/i18n';
import { Menu, X, Globe, Instagram } from 'lucide-react';
import Logo from '@/components/Logo';
import { siteConfig } from '@/data/site-config';

export default function Header() {
  const { lang, t, setLang, dir } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const navLinks = [
    { href: `/${lang}`, label: lang === 'ar' ? 'الرئيسية' : 'Home' },
    { href: `/${lang}/solutions`, label: t('nav.solutions') },
    { href: `/${lang}/experience`, label: t('nav.demos') },
    { href: `/${lang}/how-we-work`, label: t('nav.howWeWork') },
  ];

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-background/95 backdrop-blur-xl border-b border-border shadow-lg'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 md:px-6 h-16 flex items-center justify-between gap-6">
          <div className={mobileOpen ? 'invisible md:visible' : ''}>
            <Logo size="md" linkTo={`/${lang}`} />
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location === link.href || (link.href !== `/${lang}` && location.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-foreground bg-secondary'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary/60'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={location === `/${lang}` ? '#our-work' : `/${lang}#our-work`}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-secondary/60 hover:text-foreground"
            >
              {lang === 'ar' ? 'أعمالنا' : 'Our Work'}
            </a>
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-all"
              aria-label="Switch language"
            >
              <Globe className="h-4 w-4" />
              <span>{lang === 'ar' ? 'EN' : 'ع'}</span>
            </button>

            <a href={siteConfig.social.instagramMessages} target="_blank" rel="noopener noreferrer" className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-accent text-accent-foreground hover:bg-accent/90 transition-all hover:-translate-y-px shadow-md hover:shadow-lg hover:shadow-accent/20">
              <Instagram className="size-4" />
              {t('nav.build')}
            </a>

            <button
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg text-foreground hover:bg-secondary/60 transition-all"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-navigation"
        className={`fixed inset-0 z-[70] md:hidden transition-all duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
        <div
          className={`absolute top-0 ${dir === 'rtl' ? 'right-0 border-l' : 'left-0 border-r'} bottom-0 w-[min(86vw,22rem)] bg-card border-border p-5 flex flex-col gap-5 overflow-y-auto shadow-2xl transition-transform duration-300 ${
            mobileOpen ? 'translate-x-0' : dir === 'rtl' ? 'translate-x-full' : '-translate-x-full'
          }`}
        >
          <div className="flex min-h-11 items-center justify-between gap-4">
            <Logo size="md" linkTo={`/${lang}`} />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background/70 text-foreground"
              aria-label={lang === 'ar' ? 'إغلاق القائمة' : 'Close menu'}
            >
              <X className="size-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-1 mt-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center px-4 py-3 rounded-lg text-foreground font-semibold text-lg hover:bg-secondary transition-all"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={location === `/${lang}` ? '#our-work' : `/${lang}#our-work`}
              onClick={() => setMobileOpen(false)}
              className="flex items-center rounded-lg px-4 py-3 text-lg font-semibold text-foreground transition-all hover:bg-secondary"
            >
              {lang === 'ar' ? 'أعمالنا' : 'Our Work'}
            </a>
            <Link
              href={`/${lang}/about`}
              className="flex items-center px-4 py-3 rounded-lg text-foreground font-semibold text-lg hover:bg-secondary transition-all"
            >
              {t('nav.about')}
            </Link>
            <Link
              href={`/${lang}/contact`}
              className="flex items-center px-4 py-3 rounded-lg text-foreground font-semibold text-lg hover:bg-secondary transition-all"
            >
              {t('nav.contact')}
            </Link>
          </nav>

          <div className="mt-auto flex flex-col gap-3">
            <button
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-lg border border-border text-foreground font-medium hover:bg-secondary transition-all"
            >
              <Globe className="h-4 w-4" />
              {lang === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
            </button>
            <a href={siteConfig.social.instagramMessages} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent py-3 font-semibold text-accent-foreground transition-all hover:bg-accent/90">
              <Instagram className="size-4" />
              {t('nav.build')}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
