import { ArrowUpRight, Star } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function ReviewsSection() {
  const sectionRef = useScrollReveal<HTMLDivElement>();

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-y border-[#DCD7CE]">
      <div ref={sectionRef} className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-medium text-[#B18A4A]">
              Customer reviews
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-[#171717]">
              Rated <span className="tabular-nums">{BUSINESS.googleRating.score}</span> out of{' '}
              <span className="tabular-nums">{BUSINESS.googleRating.max}</span> on Google
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5e554a] max-w-xl">
              {BUSINESS.name} holds a{' '}
              <span className="tabular-nums">
                {BUSINESS.googleRating.score}/{BUSINESS.googleRating.max}
              </span>{' '}
              rating across <span className="tabular-nums">{BUSINESS.googleRating.reviewCount}</span>{' '}
              reviews on its current Google Business listing. Read verified client feedback directly on Google Maps.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="card-lift rounded-2xl border border-[#DCD7CE] bg-[#FAF8F4] p-8 sm:p-10">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-5xl text-[#171717] leading-none tabular-nums">
                    {BUSINESS.googleRating.score}
                  </span>
                  <span className="text-sm font-medium text-[#737373] tabular-nums">
                    / {BUSINESS.googleRating.max}
                  </span>
                </div>
                <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#B18A4A] text-[#B18A4A]"
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
              </div>

              <p className="mt-4 text-sm text-[#5e554a]">
                Based on <span className="tabular-nums">{BUSINESS.googleRating.reviewCount}</span>{' '}
                reviews shown in the current Google Business listing.
              </p>

              <div className="mt-6 pt-6 border-t border-[#DCD7CE]">
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-5 py-3 rounded-lg bg-[#171717] text-[#F5F2EC] text-sm font-medium hover:bg-[#101010] transition-colors"
                >
                  <span>Read reviews on Google</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B18A4A]" strokeWidth={1.5} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}