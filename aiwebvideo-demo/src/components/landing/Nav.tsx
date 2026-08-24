import { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Wordmark } from '@/components/ui/Wordmark';
import { Button } from '@/components/ui/app-button';
import { AuthModal } from '@/components/auth/AuthModal';
import { UserMenu } from '@/components/account/UserMenu';
import { fetchMe } from '@/lib/api-client';
import { watchAuthState } from '@/lib/firebase/client';
import { resolveDashboardDestination } from '@/lib/guestSession';
import { Menu, X } from 'lucide-react';

interface Me { email: string; plan: string; creditsBalance: number; }

export function Nav() {
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [me, setMe] = useState<Me | null>(null);
  const [location, navigate] = useLocation();

  useEffect(() => watchAuthState((u) => {
    setIsSignedIn(!!u);
    if (u) void fetchMe().then(setMe).catch(() => setMe(null));
    else setMe(null);
  }), []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => setMobileOpen(false), [location]);

  return (
    <header className={`sticky top-0 z-40 border-b border-border transition-all duration-200 ${scrolled ? 'bg-bg/95 backdrop-blur' : 'bg-transparent'}`}>
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-5 sm:py-4">
        <Link href="/" className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet rounded-lg">
          <Wordmark />
        </Link>
        <div className="hidden items-center gap-6 text-sm text-text-muted md:flex">
          <Link href="/studio" className="hover:text-text-primary transition-colors">Studio</Link>
          <Link href="/features" className="hover:text-text-primary transition-colors">Features</Link>
          <Link href="/how-it-works" className="hover:text-text-primary transition-colors">How it works</Link>
          <Link href="/pricing" className="hover:text-text-primary transition-colors">Pricing</Link>
        </div>
        <div className="flex items-center gap-1.5 sm:gap-3">
          {isSignedIn ? (
            <>
              <Link href="/dashboard" className="hidden sm:block"><Button variant="secondary" size="sm">Open workspace</Button></Link>
              {me && <UserMenu email={me.email} plan={me.plan} creditsBalance={me.creditsBalance} />}
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" className="hidden sm:inline-flex" onClick={() => setShowAuthModal(true)}>Log in</Button>
              <a href={`${import.meta.env.BASE_URL}#generate`} className="hidden sm:block">
                <Button variant="primary" size="sm">Try it free</Button>
              </a>
            </>
          )}
          <button type="button" onClick={() => setMobileOpen((open) => !open)} className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-panel text-text-primary md:hidden" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen}>
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="absolute inset-x-3 top-[calc(100%+.45rem)] z-50 rounded-2xl border border-border bg-[#17132a]/98 p-3 shadow-2xl backdrop-blur-xl md:hidden">
            <div className="grid gap-1 text-sm font-semibold text-text-primary">
              <Link href="/studio" className="rounded-xl px-4 py-3 hover:bg-white/5">Studio</Link>
              <Link href="/features" className="rounded-xl px-4 py-3 hover:bg-white/5">Features</Link>
              <Link href="/how-it-works" className="rounded-xl px-4 py-3 hover:bg-white/5">How it works</Link>
              <Link href="/pricing" className="rounded-xl px-4 py-3 hover:bg-white/5">Pricing</Link>
              {isSignedIn ? (
                <Link href="/dashboard" className="mt-2 inline-flex min-h-11 items-center justify-center rounded-xl bg-signature px-4 text-white">Open workspace</Link>
              ) : (
                <button type="button" onClick={() => { setMobileOpen(false); setShowAuthModal(true); }} className="mt-2 min-h-11 rounded-xl bg-signature px-4 text-white">Log in / Try it free</button>
              )}
            </div>
          </div>
        )}
      </nav>

      {showAuthModal && (
        <AuthModal onClose={() => setShowAuthModal(false)} onSignedIn={() => { setShowAuthModal(false); navigate(resolveDashboardDestination()); }} />
      )}
    </header>
  );
}
