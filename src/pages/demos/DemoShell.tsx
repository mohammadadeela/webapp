import { CSSProperties, ReactNode, useEffect, useState } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { useI18n } from '@/lib/i18n';

interface DemoShellProps {
  nameAr: string;
  nameEn: string;
  children: ReactNode;
  navItems: { id: string; labelAr: string; labelEn: string }[];
  currentPage: string;
  onNavigate: (page: string) => void;
  color?: string;
  appearance?: 'light' | 'dark';
}

function hexToHslTriplet(hex: string) {
  const clean = hex.replace('#', '');
  const value = Number.parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
  const r = ((value >> 16) & 255) / 255;
  const g = ((value >> 8) & 255) / 255;
  const b = (value & 255) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  const delta = max - min;
  if (delta) {
    s = delta / (1 - Math.abs(2 * l - 1));
    if (max === r) h = 60 * (((g - b) / delta) % 6);
    else if (max === g) h = 60 * ((b - r) / delta + 2);
    else h = 60 * ((r - g) / delta + 4);
  }
  if (h < 0) h += 360;
  return `${Math.round(h)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

export default function DemoShell({
  nameAr,
  nameEn,
  children,
  navItems,
  currentPage,
  onNavigate,
  color = '#c9a870',
  appearance,
}: DemoShellProps) {
  const { lang, dir } = useI18n();
  const BackIcon = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const lightNames = ['مدرسة', 'عيادة', 'عقارات', 'منصة عقارات', 'مدرسة', 'عيادة', 'عقارات', 'منصة عقارات'];
  const isLight = appearance === 'light' || (!appearance && lightNames.includes(nameAr));
  const navBackground = isLight ? 'rgba(255,255,255,.94)' : 'rgba(8,12,20,.94)';
  const navText = isLight ? '#15191f' : '#f8fafc';
  const muted = isLight ? '#667085' : '#98a2b3';
  const border = isLight ? 'rgba(15,23,42,.10)' : 'rgba(255,255,255,.10)';
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    let timer = 0;
    const showFeedback = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      setFeedback(detail || (lang === 'ar' ? 'تم تنفيذ الإجراء بنجاح' : 'Action completed successfully'));
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setFeedback(''), 2200);
    };
    window.addEventListener('demo-feedback', showFeedback);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('demo-feedback', showFeedback);
    };
  }, [lang]);
  const themeVariables = {
    '--background': isLight ? '210 33% 98%' : '222 29% 8%',
    '--foreground': isLight ? '222 28% 13%' : '210 20% 96%',
    '--card': isLight ? '0 0% 100%' : '222 25% 11%',
    '--card-foreground': isLight ? '222 28% 13%' : '210 20% 96%',
    '--card-border': isLight ? '215 22% 90%' : '220 18% 20%',
    '--popover': isLight ? '0 0% 100%' : '222 25% 11%',
    '--popover-foreground': isLight ? '222 28% 13%' : '210 20% 96%',
    '--popover-border': isLight ? '215 22% 90%' : '220 18% 20%',
    '--primary': hexToHslTriplet(color),
    '--primary-foreground': isLight ? '0 0% 100%' : '222 35% 8%',
    '--secondary': isLight ? '214 28% 94%' : '220 20% 16%',
    '--secondary-foreground': isLight ? '222 28% 18%' : '210 20% 92%',
    '--muted': isLight ? '214 28% 95%' : '220 20% 14%',
    '--muted-foreground': isLight ? '215 16% 44%' : '218 12% 64%',
    '--accent': hexToHslTriplet(color),
    '--accent-foreground': isLight ? '0 0% 100%' : '222 35% 8%',
    '--border': isLight ? '215 22% 90%' : '220 18% 20%',
    '--input': isLight ? '215 22% 88%' : '220 18% 22%',
    '--ring': hexToHslTriplet(color),
  } as CSSProperties;

  return (
    <div className="flex min-h-screen flex-col" style={{ ...themeVariables, background: isLight ? '#f7f8fa' : '#070b12', color: navText }}>
      <header className="sticky top-0 z-50 border-b backdrop-blur-2xl" style={{ background: navBackground, borderColor: border }}>
        <div className="mx-auto flex min-h-[68px] max-w-[1440px] items-center gap-2 px-3 py-2 sm:gap-4 sm:px-4 md:min-h-[72px] md:px-7">
          <button
            onClick={() => onNavigate(navItems[0]?.id ?? 'home')}
            className="group flex shrink-0 items-center gap-3 rounded-2xl px-1 py-1 text-start"
            aria-label={lang === 'ar' ? nameAr : nameEn}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl text-base font-black shadow-lg transition-transform group-hover:rotate-[-4deg] group-hover:scale-105" style={{ background: `linear-gradient(145deg, ${color}, ${color}b8)`, color: isLight ? '#fff' : '#07111a', boxShadow: `0 10px 28px ${color}2d` }}>
              {(lang === 'ar' ? nameAr : nameEn).trim().charAt(0)}
            </span>
            <span className="min-w-0">
              <strong className="block max-w-28 truncate text-sm font-black leading-none sm:max-w-40 sm:text-base" style={{ color: navText }}>{lang === 'ar' ? nameAr : nameEn}</strong>
              <small className="mt-1 hidden text-[10px] font-bold uppercase tracking-[.15em] min-[390px]:block" style={{ color }}>{lang === 'ar' ? 'موقع تجريبي تفاعلي' : 'Interactive website'}</small>
            </span>
          </button>

          <nav className="ms-4 hidden min-w-0 flex-1 items-center justify-center gap-1 lg:flex">
            {navItems.map(item => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className="relative whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-bold transition-all duration-200"
                  style={active ? { background: `${color}16`, color, boxShadow: `inset 0 0 0 1px ${color}24` } : { color: muted }}
                >
                  {lang === 'ar' ? item.labelAr : item.labelEn}
                  {active && <span className="absolute inset-x-3 -bottom-[17px] h-0.5 rounded-full" style={{ background: color }} />}
                </button>
              );
            })}
          </nav>

          <Link href={`/${lang}/experience`} className="ms-auto shrink-0">
            <span className="flex min-h-11 items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition-all hover:-translate-y-0.5" style={{ borderColor: `${color}35`, color: muted, background: `${color}08` }}>
              <BackIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{lang === 'ar' ? 'معرض المواقع' : 'Website gallery'}</span>
              <ExternalLink className="hidden h-3 w-3 sm:block" />
            </span>
          </Link>
        </div>

        <nav className="flex gap-1 overflow-x-auto px-4 pb-2 lg:hidden" style={{ scrollbarWidth: 'none' }}>
          {navItems.map(item => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="min-h-10 shrink-0 whitespace-nowrap rounded-full border px-3 py-2 text-xs font-bold transition-all"
                style={active ? { background: color, color: isLight ? '#fff' : '#07111a', borderColor: color } : { color: muted, borderColor: border }}
              >
                {lang === 'ar' ? item.labelAr : item.labelEn}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="demo-responsive min-w-0 flex-1 overflow-x-hidden">{children}</main>
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-5 start-1/2 z-[80] -translate-x-1/2 rounded-2xl border px-5 py-3 text-sm font-bold shadow-2xl backdrop-blur-xl transition-all duration-300 ${feedback ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-5 opacity-0'}`}
        style={{ background: navBackground, borderColor: `${color}55`, color: navText }}
      >
        <span className="me-2 inline-block h-2 w-2 rounded-full" style={{ background: color }} />
        {feedback}
      </div>
    </div>
  );
}
