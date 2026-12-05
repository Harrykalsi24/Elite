import { ArrowUpRight, Star } from 'lucide-react';
import { BUSINESS } from '../data/business';

export function ReviewsSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#FFFFFF] border-y border-[#DCD7CE]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B18A4A]">
              Customer Reviews
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#101010]">
              Rated {BUSINESS.googleRating.score} out of {BUSINESS.googleRating.max} on Google.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#171717]/75 max-w-xl">
              {BUSINESS.name} holds a {BUSINESS.googleRating.score}/{BUSINESS.googleRating.max} rating across{' '}
              {BUSINESS.googleRating.reviewCount} reviews on its current Google Business listing. Read verified client feedback directly on Google Maps.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-[#DCD7CE] bg-[#FAF8F4] p-8 sm:p-10">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-5xl text-[#101010] leading-none">
                    {BUSINESS.googleRating.score}
                  </span>
                  <span className="text-sm font-medium text-[#171717]/60">
                    / {BUSINESS.googleRating.max}
                  </span>
                </div>
                <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-[#B18A4A] text-[#B18A4A]"
                    />
                  ))}
                </div>
              </div>

              <p className="mt-4 text-sm text-[#171717]/75">
                Based on {BUSINESS.googleRating.reviewCount} reviews shown in the current Google Business listing.
              </p>

              <div className="mt-6 pt-6 border-t border-[#DCD7CE]">
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between w-full px-5 py-3.5 rounded-md bg-[#171717] text-[#F5F2EC] text-sm font-medium hover:bg-[#101010] transition-colors"
                >
                  <span>Read Reviews on Google</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B18A4A]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}