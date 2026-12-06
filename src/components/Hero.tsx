import { ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import { BUSINESS } from '../data/business';

interface HeroProps {
  onRequestQuote: () => void;
}

export function Hero({ onRequestQuote }: HeroProps) {
  return (
    <section className="pt-6 pb-10 lg:pt-8 lg:pb-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-stretch">
          {/* Left Architectural Dark Panel */}
          <div className="lg:col-span-6 bg-[#141414] text-[#F5F2EC] rounded-2xl p-8 sm:p-12 flex flex-col justify-between border border-[#242424] reveal-fade-up">
            <div>
              <p className="text-[13px] leading-5 tracking-[0.01em] text-[#A8A298]">
                {BUSINESS.location.city}, {BUSINESS.location.province} · Licensed electrical contractor
              </p>

              <h1 className="mt-6 sm:mt-8 text-4xl sm:text-5xl xl:text-[56px] font-semibold tracking-[-0.03em] leading-[1.06] text-[#F5F2EC]">
                Residential and commercial electrical in Airdrie
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#A8A298] max-w-lg">
                Panel upgrades, lighting, renovations, and service work for homes and businesses across Airdrie and surrounding communities.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#F5F2EC]/10 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onRequestQuote}
                className="btn-interactive inline-flex items-center gap-2 px-5 h-11 rounded-lg bg-[#B18A4A] text-[#101010] text-sm font-semibold hover:bg-[#9C773C] cursor-pointer"
              >
                <span>Request a quote</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </button>

              <a
                href="#services"
                className="link-underline inline-flex items-center gap-2 px-2 py-2 text-sm font-medium text-[#F5F2EC] hover:text-[#A8A298] transition-colors duration-150"
              >
                <span>Explore services</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Right Photographic Panel */}
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden min-h-[400px] sm:min-h-[480px] lg:min-h-[560px] bg-[#171717] border border-[#DCD7CE] reveal-fade-up reveal-delay-1">
            <img
              src={`${import.meta.env.BASE_URL}images/hero-electrician.webp`}
              alt="Electrician carefully completing a residential electrical panel installation"
              className="w-full h-full object-cover object-center"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/45 via-transparent to-transparent pointer-events-none" />

            {/* Anchored Verified Listing Card */}
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group absolute bottom-5 right-5 left-5 sm:left-auto sm:w-[272px] bg-[#FAF8F4] border border-[#DCD7CE] rounded-xl p-5 reveal-fade-up reveal-delay-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium tracking-[0.01em] text-[#7B7266]">
                  Google Business rating
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#7B7266] group-hover:text-[#171717] transition-colors duration-150" strokeWidth={1.5} />
              </div>

              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-[28px] font-medium tabular-nums text-[#171717] leading-none">
                  {BUSINESS.googleRating.score}
                </span>
                <span className="text-xs text-[#7B7266] font-medium tabular-nums">
                  / {BUSINESS.googleRating.max}
                </span>
                <div className="flex items-center gap-0.5 ml-auto" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#B18A4A] text-[#B18A4A]"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
              </div>

              <p className="mt-2 text-xs text-[#5E554A] tabular-nums">
                {BUSINESS.googleRating.reviewCount} reviews · {BUSINESS.location.area}, {BUSINESS.location.city}
              </p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
