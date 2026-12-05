import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { Logo } from './Logo';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onNavigateHome: (hash?: string) => void;
}

const FOOTER_LINKS = [
  { label: 'Services', hash: '#services' },
  { label: 'Projects', hash: '#projects' },
  { label: 'About', hash: '#about' },
  { label: 'FAQs', hash: '#faqs' },
  { label: 'Contact', hash: '#contact' },
];

export function Footer({ onNavigateHome }: FooterProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, hash?: string) => {
    e.preventDefault();
    onNavigateHome(hash);
  };

  return (
    <footer className="bg-[#101010] text-[#F5F2EC] border-t border-[#F5F2EC]/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-12">
          {/* Business Identity */}
          <div className="md:col-span-5 space-y-5">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e)}
              aria-label={`${BUSINESS.name} — Home`}
              className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B18A4A] rounded-md"
            >
              <Logo variant="light" showFullLegal />
            </a>
            <p className="text-sm text-[#F5F2EC]/68 max-w-sm leading-relaxed">
              {BUSINESS.name} — Electrical contractor serving {BUSINESS.location.city},{' '}
              {BUSINESS.location.province} and surrounding communities.
            </p>
            <div className="space-y-2.5 pt-2 text-sm text-[#F5F2EC]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B18A4A] shrink-0 mt-0.5" />
                <span>{BUSINESS.location.full}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B18A4A] shrink-0" />
                <a
                  href={BUSINESS.phoneHref}
                  className="hover:text-[#B18A4A] transition-colors py-1"
                >
                  {BUSINESS.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F2EC]/50">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F2EC]/80">
              {FOOTER_LINKS.map((link) => (
                <li key={link.hash}>
                  <a
                    href={`/${link.hash}`}
                    onClick={(e) => handleLinkClick(e, link.hash)}
                    className="inline-flex items-center min-h-[36px] hover:text-[#B18A4A] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Listings & Social */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F2EC]/50">
              Business Listings
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F2EC]/80">
              <li>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[36px] hover:text-[#B18A4A] transition-colors"
                >
                  <span>Google Maps Listing</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[36px] hover:text-[#B18A4A] transition-colors"
                >
                  <span>Facebook Page</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#F5F2EC]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F5F2EC]/55">
          <p>
            © {CURRENT_YEAR} {BUSINESS.name} All rights reserved.
          </p>
          <p>
            {BUSINESS.location.area}, {BUSINESS.location.city}, {BUSINESS.location.province}
          </p>
        </div>
      </div>
    </footer>
  );
}