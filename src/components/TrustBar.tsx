import { ArrowUpRight, Building2, MapPin, Star } from 'lucide-react';
import { BUSINESS } from '../data/business';

export function TrustBar() {
  return (
    <section
      aria-label="Business Overview"
      className="border-y border-[#DCD7CE] bg-[#FAF8F4]"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DCD7CE]">
          {/* Local Airdrie Business */}
          <div className="py-6 md:pr-8 flex items-start gap-4">
            <MapPin className="w-5 h-5 text-[#B18A4A] shrink-0 mt-0.5" strokeWidth={1.6} />
            <div>
              <p className="text-sm font-semibold text-[#101010]">
                Local Airdrie Business
              </p>
              <p className="mt-0.5 text-sm text-[#171717]/68">
                Based in {BUSINESS.location.area}, {BUSINESS.location.city}, {BUSINESS.location.province}
              </p>
            </div>
          </div>

          {/* Residential & Commercial */}
          <div className="py-6 md:px-8 flex items-start gap-4">
            <Building2 className="w-5 h-5 text-[#B18A4A] shrink-0 mt-0.5" strokeWidth={1.6} />
            <div>
              <p className="text-sm font-semibold text-[#101010]">
                Residential & Commercial
              </p>
              <p className="mt-0.5 text-sm text-[#171717]/68">
                Electrical contracting for homes, renovations, and commercial spaces
              </p>
            </div>
          </div>

          {/* Google Rating + Link */}
          <div className="py-6 md:pl-8 flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <Star className="w-5 h-5 text-[#B18A4A] fill-[#B18A4A] shrink-0 mt-0.5" strokeWidth={1.6} />
              <div>
                <p className="text-sm font-semibold text-[#101010]">
                  {BUSINESS.googleRating.score}/{BUSINESS.googleRating.max} Google Rating ({BUSINESS.googleRating.reviewCount} reviews)
                </p>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex items-center gap-1 text-sm text-[#171717]/75 hover:text-[#B18A4A] transition-colors"
                >
                  <span>View Google Maps listing</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}