import { ArrowRight, Award, MapPin, ShieldCheck, Star, Wrench } from 'lucide-react';
import { BUSINESS } from '../../data/business';
import type { AppRoute } from '../../data/routes';

interface AboutPageProps {
  onRequestQuote: (preselectedService?: string) => void;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

export function AboutPage({ onRequestQuote, onNavigate }: AboutPageProps) {
  return (
    <div className="bg-[#F5F2EC] py-12 sm:py-16 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="reveal-fade-up grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#DCD7CE] items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-medium text-[#B18A4A]">About {BUSINESS.shortName}</span>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[#171717]">
              Licensed electrical contracting &amp; custom cabinetry,{' '}
              <span className="font-serif italic font-normal text-[#B18A4A]">built right</span>.
            </h1>
            <p className="text-base sm:text-lg text-[#524B42] leading-relaxed max-w-2xl">
              {BUSINESS.name} serves homeowners, builders, and commercial spaces across {BUSINESS.location.city}, {BUSINESS.location.province} and surrounding communities with organized, code-compliant craftsmanship.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="p-7 rounded-2xl bg-[#FAF8F4] border border-[#DCD7CE] space-y-4">
              <div className="flex items-center gap-2 text-[#B18A4A]">
                <Star className="w-4 h-4 fill-[#B18A4A]" strokeWidth={1.5} />
                <span className="text-xs font-semibold">
                  {BUSINESS.googleRating.score}/{BUSINESS.googleRating.max} Google Rating ({BUSINESS.googleRating.reviewCount} reviews)
                </span>
              </div>
              <p className="text-sm text-[#524B42] leading-relaxed">
                {BUSINESS.googleRating.note}. Every job is scoped clearly, labelled neatly, and left clean.
              </p>
              <div className="pt-3 border-t border-[#DCD7CE] flex items-start gap-2.5 text-sm text-[#171717]">
                <MapPin className="w-4 h-4 text-[#B18A4A] shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>{BUSINESS.location.full}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pillars */}
        <section className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          <div className="card-lift h-full p-6 sm:p-7 rounded-2xl bg-[#FAF8F4] border border-[#DCD7CE] flex flex-col">
            <ShieldCheck className="w-5 h-5 text-[#B18A4A]" strokeWidth={1.5} />
            <h2 className="mt-4 text-xl font-semibold text-[#171717]">Code &amp; Safety First</h2>
            <p className="mt-2 text-sm text-[#524B42] leading-relaxed">
              From 200A panel upgrades and EV chargers to kitchen GFCI/AFCI protection, every installation follows Canadian Electrical Code standards with clear circuit labelling.
            </p>
          </div>

          <div className="card-lift h-full p-6 sm:p-7 rounded-2xl bg-[#FAF8F4] border border-[#DCD7CE] flex flex-col">
            <Wrench className="w-5 h-5 text-[#B18A4A]" strokeWidth={1.5} />
            <h2 className="mt-4 text-xl font-semibold text-[#171717]">Electrical + Cabinetry Synergy</h2>
            <p className="mt-2 text-sm text-[#524B42] leading-relaxed">
              Because we handle both custom kitchen cabinetry and electrical contracting, under-cabinet lighting, island outlets, and appliance feeds fit together seamlessly.
            </p>
          </div>

          <div className="card-lift h-full p-6 sm:p-7 rounded-2xl bg-[#FAF8F4] border border-[#DCD7CE] flex flex-col">
            <Award className="w-5 h-5 text-[#B18A4A]" strokeWidth={1.5} />
            <h2 className="mt-4 text-xl font-semibold text-[#171717]">Local Accountability</h2>
            <p className="mt-2 text-sm text-[#524B42] leading-relaxed">
              Based in {BUSINESS.location.area}, {BUSINESS.location.city}, we show up when promised, explain options plainly, and stand behind our workmanship.
            </p>
          </div>
        </section>

        {/* Service Areas & CTA */}
        <section className="mt-14 p-8 rounded-2xl bg-[#EDE8DF] border border-[#DCD7CE] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="text-xs font-medium text-[#B18A4A]">Communities served</span>
            <h2 className="mt-2 text-2xl font-semibold text-[#171717]">
              Serving Airdrie &amp; Greater Calgary
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {BUSINESS.serviceAreas.map((area) => (
                <span
                  key={area}
                  className="px-3 py-1.5 rounded-lg bg-[#FAF8F4] border border-[#DCD7CE] text-xs font-medium text-[#171717]"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <button
              type="button"
              onClick={() => onNavigate('custom-cabinets')}
              className="btn-interactive px-5 py-3 min-h-11 rounded-lg border border-[#DCD7CE] bg-[#FAF8F4] text-sm font-medium text-[#171717] hover:border-[#B18A4A] cursor-pointer"
            >
              Explore Custom Cabinets
            </button>
            <button
              type="button"
              onClick={() => onRequestQuote()}
              className="btn-interactive inline-flex items-center gap-2 px-5 py-3 min-h-11 rounded-lg bg-[#171717] text-[#F5F2EC] text-sm font-medium hover:bg-[#101010] cursor-pointer"
            >
              <span>Request a quote</span>
              <ArrowRight className="w-4 h-4 text-[#B18A4A]" strokeWidth={1.5} />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
