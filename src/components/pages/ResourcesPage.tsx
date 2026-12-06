import { ArrowRight, BookOpen, CheckCircle2, Sparkles } from 'lucide-react';
import { CARE_GUIDES } from '../../data/cabinetry';
import type { AppRoute } from '../../data/routes';

interface ResourcesPageProps {
  onRequestQuote: (preselectedService?: string) => void;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const SELECTED_WORKS = [
  {
    title: 'Airdrie Custom Kitchen & Under-Cabinet LED',
    category: 'Kitchen Cabinetry & Electrical',
    image: `${import.meta.env.BASE_URL}images/cabinets-hero.jpg`,
    alt: 'Custom oak and matte charcoal kitchen cabinetry with integrated under-cabinet lighting',
  },
  {
    title: 'Kitchen Renovation Rough-In & Pot Lights',
    category: 'Residential Electrical',
    image: `${import.meta.env.BASE_URL}images/real/gmaps-kitchen.webp`,
    alt: 'Custom residential kitchen renovation electrical rough-in and ceiling pot lights',
  },
  {
    title: 'Walnut & Painted MDF Joinery Detail',
    category: 'Millwork & Hardware',
    image: `${import.meta.env.BASE_URL}images/cabinets-materials.jpg`,
    alt: 'Solid walnut cabinetry, painted MDF shaker door, brass hardware, and dovetail drawer',
  },
];

export function ResourcesPage({ onRequestQuote, onNavigate }: ResourcesPageProps) {
  return (
    <div className="bg-[#F5F2EC] py-12 sm:py-16 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="reveal-fade-up grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-[#DCD7CE] items-end">
          <div className="lg:col-span-7">
            <span className="text-xs font-medium text-[#B18A4A]">Resources &amp; Care</span>
            <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#171717]">
              Product care, planning guides &amp; selected works
            </h1>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm sm:text-base text-[#524B42] max-w-md lg:ml-auto leading-relaxed">
              Practical guidance to prepare your renovation rough-in and keep your custom cabinetry and finishes looking their best in Alberta&apos;s climate.
            </p>
          </div>
        </div>

        {/* Care & Planning Guides */}
        <section className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {CARE_GUIDES.map((guide) => (
            <article
              key={guide.id}
              className="card-lift h-full p-6 sm:p-7 rounded-2xl bg-[#FAF8F4] border border-[#DCD7CE] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#B18A4A]">
                  <BookOpen className="w-4 h-4" strokeWidth={1.5} />
                  <span>{guide.category}</span>
                </div>
                <h2 className="mt-3 text-xl font-semibold text-[#171717]">{guide.title}</h2>
                <p className="mt-2 text-sm text-[#524B42] leading-relaxed">{guide.summary}</p>
                <ul className="mt-5 space-y-3">
                  {guide.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-[#171717] leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#B18A4A] shrink-0 mt-1" strokeWidth={1.5} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        {/* Selected Works Gallery */}
        <section className="mt-20 pt-14 border-t border-[#DCD7CE]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-medium text-[#B18A4A]">Selected works</span>
              <h2 className="mt-2 text-3xl font-semibold tracking-[-0.025em] text-[#171717]">
                Cabinetry &amp; electrical installations
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('home', '#projects')}
              className="btn-interactive inline-flex items-center gap-1.5 text-sm font-semibold text-[#171717] hover:text-[#B18A4A] cursor-pointer"
            >
              <span>View all homepage projects</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {SELECTED_WORKS.map((work) => (
              <figure
                key={work.title}
                className="card-lift group overflow-hidden rounded-2xl border border-[#DCD7CE] bg-[#FAF8F4]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#171717]/5">
                  <img
                    src={work.image}
                    alt={work.alt}
                    loading="lazy"
                    className="img-zoom w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-5">
                  <span className="text-xs font-medium text-[#B18A4A]">{work.category}</span>
                  <p className="mt-1 text-base font-semibold text-[#171717]">{work.title}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <div className="mt-14 p-8 rounded-2xl bg-[#171717] text-[#F5F2EC] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-[#D4B274] shrink-0 mt-1" strokeWidth={1.5} />
            <div>
              <h2 className="text-xl font-semibold">Planning a kitchen or renovation?</h2>
              <p className="mt-1 text-sm text-[#A8A298]">
                Book a walkthrough so we can coordinate your cabinet elevations and electrical rough-in together.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onRequestQuote('Custom Kitchen Cabinets & Millwork')}
            className="btn-interactive px-6 py-3 min-h-11 rounded-lg bg-[#B18A4A] text-[#101010] text-sm font-semibold hover:bg-[#9C773C] shrink-0 cursor-pointer"
          >
            Request consultation
          </button>
        </div>
      </div>
    </div>
  );
}
