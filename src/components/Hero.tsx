import { ArrowRight, ArrowUpRight, Star } from 'lucide-react';
import { BUSINESS } from '../data/business';

interface HeroProps {
  onRequestQuote: () => void;
}

export function Hero({ onRequestQuote }: HeroProps) {
  return (
    <section className="pt-6 pb-10 lg:pt-8 lg:pb-12">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Left Architectural Dark Panel */}
          <div className="lg:col-span-6 bg-[#141414] text-[#F5F2EC] rounded-2xl p-8 sm:p-12 lg:p-14 flex flex-col justify-between border border-[#242424] reveal-fade-up">
            <div>
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#F5F2EC]/15 bg-[#1C1C1C] text-[11px] uppercase tracking-[0.14em] text-[#F5F2EC]/80">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B18A4A]" />
                <span>{BUSINESS.location.city}, {BUSINESS.location.province} · Electrical Contractor</span>
              </div>

              <h1 className="mt-8 sm:mt-10 text-4xl sm:text-5xl xl:text-[56px] font-semibold tracking-[-0.025em] leading-[1.06] text-[#FFFFFF]">
                Electrical work{' '}
                <span className="text-[#B18A4A]">done right.</span>
              </h1>

              <p className="mt-4 font-serif italic text-2xl sm:text-3xl text-[#F5F2EC]/90 tracking-[-0.01em]">
                Without the runaround.
              </p>

              <p className="mt-6 text-base sm:text-[17px] leading-relaxed text-[#F5F2EC]/72 max-w-lg">
                Reliable electrical contracting for homes and businesses in Airdrie and surrounding communities.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#F5F2EC]/10 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onRequestQuote}
                className="btn-interactive inline-flex items-center gap-2.5 px-6 py-3.5 rounded-md bg-[#B18A4A] text-[#101010] text-sm font-semibold hover:bg-[#9C773C] cursor-pointer"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </button>

              <a
                href="#services"
                className="link-underline inline-flex items-center gap-2 px-2 py-2 text-sm font-medium text-[#F5F2EC]/90 hover:text-[#B18A4A] transition-colors duration-200"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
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
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#101010]/45 via-transparent to-transparent pointer-events-none" />

            {/* Anchored Verified Listing Card */}
            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group absolute bottom-5 right-5 left-5 sm:left-auto sm:w-[270px] bg-[#FAF8F4]/96 backdrop-blur-sm border border-[#DCD7CE] rounded-xl p-5 transition-transform duration-200 hover:-translate-y-0.5 reveal-fade-up reveal-delay-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#171717]/60">
                  Google Business Rating
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#171717]/50 group-hover:text-[#B18A4A] transition-colors" />
              </div>

              <div className="mt-2 flex items-baseline gap-2.5">
                <span className="font-serif text-3xl text-[#101010] leading-none">
                  {BUSINESS.googleRating.score}
                </span>
                <span className="text-xs text-[#171717]/60 font-medium">
                  / {BUSINESS.googleRating.max}
                </span>
                <div className="flex items-center gap-0.5 ml-auto" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-[#B18A4A] text-[#B18A4A]"
                    />
                  ))}
                </div>
              </div>

              <p className="mt-2 text-xs text-[#171717]/75">
                {BUSINESS.googleRating.reviewCount} reviews · {BUSINESS.location.area}, {BUSINESS.location.city}
              </p>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}