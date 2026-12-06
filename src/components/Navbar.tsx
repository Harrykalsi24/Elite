import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { buildHref, type AppRoute } from '../data/routes';
import { Logo } from './Logo';

interface NavbarProps {
  currentRoute: AppRoute;
  onRequestQuote: (preselectedService?: string) => void;
  onNavigate: (route: AppRoute, hash?: string) => void;
  onPrefetch?: (route: AppRoute) => void;
}

const NAV_LINKS: { label: string; route: Exclude<AppRoute, 'not-found'>; path: string }[] = [
  { label: 'Home', route: 'home', path: '/' },
  { label: 'Custom Cabinets', route: 'custom-cabinets', path: '/custom-cabinets' },
  { label: 'Products', route: 'products', path: '/products' },
  { label: 'Resources', route: 'resources', path: '/resources' },
  { label: 'About', route: 'about', path: '/about' },
  { label: 'Contact', route: 'contact', path: '/contact' },
];

export function Navbar({ currentRoute, onRequestQuote, onNavigate, onPrefetch }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F5F2EC] border-b border-[#DCD7CE]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 h-20 flex items-center justify-between gap-4 sm:gap-6">
        <a
          href={buildHref('/')}
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label={`${BUSINESS.name} — Home`}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B18A4A] rounded-lg shrink-0"
        >
          <Logo variant="dark" />
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = currentRoute === link.route;
            return (
              <a
                key={link.route}
                href={buildHref(link.path)}
                onClick={(e) => handleLinkClick(e, link.route)}
                onMouseEnter={() => onPrefetch?.(link.route)}
                onFocus={() => onPrefetch?.(link.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`link-underline text-sm font-medium transition-colors duration-150 ${
                  isActive ? 'text-[#171717]' : 'text-[#5E554A] hover:text-[#171717]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#171717] hover:text-[#5E554A] transition-colors duration-150 tabular-nums"
          >
            <Phone className="w-4 h-4 text-[#7B7266]" strokeWidth={1.5} />
            <span>{BUSINESS.phone}</span>
          </a>
          <button
            type="button"
            onClick={() => onRequestQuote()}
            className="btn-interactive px-4 h-9 rounded-lg bg-[#171717] text-[#F5F2EC] text-sm font-medium hover:bg-[#101010] cursor-pointer"
          >
            Request a quote
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-[#171717] hover:bg-[#DCD7CE]/40 transition-colors duration-150 cursor-pointer"
        >
          {mobileOpen ? (
            <X className="w-4 h-4" strokeWidth={1.5} />
          ) : (
            <Menu className="w-4 h-4" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="lg:hidden bg-[#FAF8F4] border-t border-[#DCD7CE]"
        >
          <div className="px-4 sm:px-6 py-4 space-y-4">
            <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => {
                const isActive = currentRoute === link.route;
                return (
                  <a
                    key={link.route}
                    href={buildHref(link.path)}
                    onClick={(e) => handleLinkClick(e, link.route)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`text-base font-medium py-2 min-h-[44px] flex items-center transition-colors duration-150 ${
                      isActive ? 'text-[#B18A4A]' : 'text-[#171717] hover:text-[#5E554A]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
            <div className="pt-4 border-t border-[#DCD7CE] flex flex-col gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#171717] min-h-[44px] tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#7B7266]" strokeWidth={1.5} />
                <span>{BUSINESS.phone}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onRequestQuote();
                }}
                className="btn-interactive w-full py-3 min-h-[44px] rounded-lg bg-[#171717] text-[#F5F2EC] text-sm font-medium cursor-pointer"
              >
                Request a quote
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
