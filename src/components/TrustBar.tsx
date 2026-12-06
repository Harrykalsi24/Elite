import { ArrowUpRight, Building2, MapPin, Star } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function TrustBar() {
  const barRef = useScrollReveal<HTMLDivElement>();

  return (
    <section
      aria-label="Business Overview"
      className="border-y border-[#DCD7CE] bg-[#FAF8F4]"
    >
      <div ref={barRef} className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DCD7CE]">
          {/* Local Airdrie Business */}
          <div className="stagger-item py-6 md:pr-8 flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#7B7266] shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <p className="text-sm font-semibold text-[#171717]">
                Local Airdrie business
              </p>
              <p className="mt-1 text-sm text-[#5E554A]">
                Based in {BUSINESS.location.area}, {BUSINESS.location.city}, {BUSINESS.location.province}
              </p>
            </div>
          </div>

          {/* Residential & Commercial */}
          <div className="stagger-item py-6 md:px-8 flex items-start gap-3">
            <Building2 className="w-4 h-4 text-[#7B7266] shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <p className="text-sm font-semibold text-[#171717]">
                Residential and commercial
              </p>
              <p className="mt-1 text-sm text-[#5E554A]">
                Electrical contracting for homes, renovations, and commercial spaces
              </p>
            </div>
          </div>

          {/* Google Rating + Link */}
          <div className="stagger-item py-6 md:pl-8 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <Star className="w-4 h-4 text-[#B18A4A] fill-[#B18A4A] shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-semibold text-[#171717] tabular-nums">
                  {BUSINESS.googleRating.score}/{BUSINESS.googleRating.max} Google rating ({BUSINESS.googleRating.reviewCount} reviews)
                </p>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-sm text-[#5E554A] hover:text-[#171717] transition-colors duration-150"
                >
                  <span>View Google Maps listing</span>
                  <ArrowUpRight className="w-4 h-4 text-[#7B7266]" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
