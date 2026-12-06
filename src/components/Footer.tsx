import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { buildHref, type AppRoute } from '../data/routes';
import { Logo } from './Logo';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const SERVICE_LINKS: { label: string; route: Exclude<AppRoute, 'not-found'>; path: string; hash?: string }[] = [
  { label: 'Home', route: 'home', path: '/' },
  { label: 'Electrical Services', route: 'home', path: '/', hash: '#services' },
  { label: 'Custom Kitchen Cabinets', route: 'custom-cabinets', path: '/custom-cabinets' },
  { label: 'Projects & Gallery', route: 'home', path: '/', hash: '#projects' },
];

const EXPLORE_LINKS: { label: string; route: Exclude<AppRoute, 'not-found'>; path: string }[] = [
  { label: 'Products & Materials', route: 'products', path: '/products' },
  { label: 'Resources & Care', route: 'resources', path: '/resources' },
  { label: 'About Us', route: 'about', path: '/about' },
  { label: 'Contact & Hours', route: 'contact', path: '/contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute, hash?: string) => {
    e.preventDefault();
    onNavigate(route, hash);
  };

  return (
    <footer className="bg-[#101010] text-[#F5F2EC] border-t border-[#F5F2EC]/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12">
          {/* Business Identity */}
          <div className="md:col-span-5 space-y-5">
            <a
              href={buildHref('/')}
              onClick={(e) => handleLinkClick(e, 'home')}
              aria-label={`${BUSINESS.name} — Home`}
              className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B18A4A] rounded-lg"
            >
              <Logo variant="light" showFullLegal />
            </a>
            <p className="text-sm text-[#A8A298] max-w-sm leading-relaxed">
              {BUSINESS.name} — Electrical contracting and custom kitchen cabinetry serving {BUSINESS.location.city},{' '}
              {BUSINESS.location.province} and surrounding communities.
            </p>
            <div className="space-y-2 pt-2 text-sm text-[#F5F2EC]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#8A847A] shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>{BUSINESS.location.full}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#8A847A] shrink-0" strokeWidth={1.5} />
                <a
                  href={BUSINESS.phoneHref}
                  className="hover:text-[#A8A298] transition-colors duration-150 py-1 tabular-nums"
                >
                  {BUSINESS.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Services & Divisions */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-medium tracking-[0.01em] text-[#8A847A]">
              Services
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#A8A298]">
              {SERVICE_LINKS.map((link) => (
                <li key={`${link.route}-${link.hash ?? ''}`}>
                  <a
                    href={buildHref(link.path, link.hash)}
                    onClick={(e) => handleLinkClick(e, link.route, link.hash)}
                    className="inline-flex items-center min-h-[36px] hover:text-[#F5F2EC] transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore IA */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-medium tracking-[0.01em] text-[#8A847A]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#A8A298]">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.route}>
                  <a
                    href={buildHref(link.path)}
                    onClick={(e) => handleLinkClick(e, link.route)}
                    className="inline-flex items-center min-h-[36px] hover:text-[#F5F2EC] transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Listings & Social */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.01em] text-[#8A847A]">
              Business listings
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#A8A298]">
              <li>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[36px] hover:text-[#F5F2EC] transition-colors duration-150"
                >
                  <span>Google Maps listing</span>
                  <ArrowUpRight className="w-4 h-4 text-[#8A847A]" strokeWidth={1.5} />
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[36px] hover:text-[#F5F2EC] transition-colors duration-150"
                >
                  <span>Facebook page</span>
                  <ArrowUpRight className="w-4 h-4 text-[#8A847A]" strokeWidth={1.5} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#F5F2EC]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs tracking-[0.01em] text-[#8A847A]">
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
