import { Link } from 'wouter';
import { useI18n } from '@/lib/i18n';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  linkTo?: string;
  className?: string;
  showText?: boolean;
}

export function LogoMark({ size = 'md', className = '' }: { size?: 'sm' | 'md' | 'lg'; className?: string }) {
  const dimensions = { sm: 28, md: 36, lg: 48 }[size];
  const cream = 'hsl(38 48% 76%)';
  const navy = 'hsl(213 40% 18%)';

  return (
    <svg
      width={dimensions}
      height={dimensions}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Browser window — background, landscape */}
      <rect x="2" y="5" width="40" height="27" rx="4" stroke={cream} strokeWidth="2.2" fill="none" />
      {/* Three dots — top-left of browser */}
      <circle cx="9"  cy="12" r="1.6" fill={cream} />
      <circle cx="14" cy="12" r="1.6" fill={cream} />
      <circle cx="19" cy="12" r="1.6" fill={cream} />

      {/* Smartphone — foreground, overlaps browser center-bottom, extends below */}
      <rect x="19" y="16" width="17" height="27" rx="3.5" stroke={cream} strokeWidth="2.2" fill={navy} />
      {/* Phone notch */}
      <rect x="25" y="19" width="5" height="1.8" rx="0.9" fill={cream} opacity="0.75" />
      {/* Phone home indicator */}
      <line x1="25.5" y1="40" x2="29.5" y2="40" stroke={cream} strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
    </svg>
  );
}

export default function Logo({ size = 'md', linkTo, className = '', showText = true }: LogoProps) {
  const { lang } = useI18n();
  const href = linkTo ?? `/${lang}`;
  const textSize = { sm: 'text-lg', md: 'text-xl', lg: 'text-3xl' }[size];

  const inner = (
    <span className={`flex items-center gap-2.5 group ${className}`} aria-label="webapp.ps">
      <LogoMark size={size} className="transition-transform duration-300 group-hover:scale-105" />
      {showText && (
        <span
          className={`font-serif font-semibold tracking-wide text-foreground ${textSize}`}
          style={{ fontFamily: "'Playfair Display', serif", letterSpacing: '0.01em' }}
        >
          webapp<span className="text-accent">.</span>ps
        </span>
      )}
    </span>
  );

  if (!linkTo && linkTo !== '') return inner;
  return <Link href={href}>{inner}</Link>;
}
