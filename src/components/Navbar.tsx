import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { Logo } from './Logo';

interface NavbarProps {
  onRequestQuote: (preselectedService?: string) => void;
  onNavigateHome: (hash?: string) => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'FAQs', href: '#faqs' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onRequestQuote, onNavigateHome }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, hash?: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigateHome(hash);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F5F2EC]/95 backdrop-blur-sm border-b border-[#DCD7CE]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 h-20 flex items-center justify-between gap-4 sm:gap-6">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e)}
          aria-label={`${BUSINESS.name} — Home`}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B18A4A] rounded-md shrink-0"
        >
          <Logo variant="dark" />
        </a>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={`/${link.href}`}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-sm font-medium text-[#171717]/75 hover:text-[#101010] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#171717] hover:text-[#B18A4A] transition-colors duration-200"
          >
            <Phone className="w-3.5 h-3.5 text-[#B18A4A]" strokeWidth={1.75} />
            <span>{BUSINESS.phone}</span>
          </a>
          <button
            type="button"
            onClick={() => onRequestQuote()}
            className="px-5 py-2.5 rounded-md bg-[#171717] text-[#F5F2EC] text-sm font-medium hover:bg-[#101010] transition-colors duration-200 cursor-pointer"
          >
            Request a Quote
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-md text-[#171717] hover:bg-[#DCD7CE]/40 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="lg:hidden border-t border-[#DCD7CE] bg-[#FAF8F4] px-4 sm:px-6 py-5 space-y-4"
        >
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={`/${link.href}`}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-base font-medium text-[#171717] py-2.5 min-h-[44px] flex items-center hover:text-[#B18A4A] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-4 border-t border-[#DCD7CE] flex flex-col gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-2.5 text-sm font-medium text-[#171717] min-h-[44px]"
            >
              <Phone className="w-4 h-4 text-[#B18A4A]" />
              <span>{BUSINESS.phone}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRequestQuote();
              }}
              className="w-full py-3.5 min-h-[44px] rounded-md bg-[#171717] text-[#F5F2EC] text-sm font-medium cursor-pointer"
            >
              Request a Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}