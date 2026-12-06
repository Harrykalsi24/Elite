import { ArrowRight, CheckCircle2, Layers, Lightbulb, Ruler, ShieldCheck, Wrench } from 'lucide-react';
import { CABINET_PROCESS, CABINET_SPACES, PRODUCT_CATALOGUE } from '../../data/cabinetry';
import type { AppRoute } from '../../data/routes';

interface CustomCabinetsPageProps {
  onRequestQuote: (preselectedService?: string) => void;
  onNavigate: (route: AppRoute, hash?: string) => void;
}

const DOOR_STYLES = PRODUCT_CATALOGUE.filter((item) => item.category === 'door-styles');

export function CustomCabinetsPage({ onRequestQuote, onNavigate }: CustomCabinetsPageProps) {
  return (
    <div className="bg-[#F5F2EC]">
      {/* Hero */}
      <section className="py-12 sm:py-16 lg:py-20 border-b border-[#DCD7CE]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 reveal-fade-up">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#B18A4A]">
              <Layers className="w-4 h-4" strokeWidth={1.5} />
              <span>Custom Cabinetry &amp; Millwork Division</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.03em] leading-[1.06] text-[#171717]">
              Custom kitchen cabinets built &amp; wired{' '}
              <span className="font-serif italic font-normal text-[#B18A4A]">under one roof</span>.
            </h1>

            <p className="text-base sm:text-lg text-[#524B42] leading-relaxed max-w-xl">
              From tailored kitchen cabinetry, islands, and bathroom vanities to coordinated appliance circuits and recessed under-cabinet lighting — one accountable team from measurement to final inspection.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onRequestQuote('Custom Kitchen Cabinets & Millwork')}
                className="btn-interactive inline-flex items-center gap-2 px-6 py-3.5 min-h-11 rounded-lg bg-[#171717] text-[#F5F2EC] text-sm font-medium hover:bg-[#101010] cursor-pointer"
              >
                <span>Request a cabinetry consultation</span>
                <ArrowRight className="w-4 h-4 text-[#B18A4A]" strokeWidth={1.5} />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="btn-interactive inline-flex items-center gap-2 px-5 py-3.5 min-h-11 rounded-lg border border-[#DCD7CE] bg-[#FAF8F4] text-sm font-medium text-[#171717] hover:border-[#B18A4A] cursor-pointer"
              >
                <span>Explore door styles &amp; materials</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#DCD7CE] max-w-lg">
              <div>
                <p className="text-xs text-[#6E665A]">Workflow</p>
                <p className="mt-1 text-sm font-semibold text-[#171717]">5-Step Turnkey</p>
              </div>
              <div>
                <p className="text-xs text-[#6E665A]">Integration</p>
                <p className="mt-1 text-sm font-semibold text-[#171717]">Electrical + Millwork</p>
              </div>
              <div>
                <p className="text-xs text-[#6E665A]">Service Area</p>
                <p className="mt-1 text-sm font-semibold text-[#171717]">Airdrie &amp; Calgary</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 reveal-fade-up reveal-delay-1">
            <div className="group relative overflow-hidden rounded-2xl border border-[#DCD7CE] bg-[#171717]/5 aspect-[4/3]">
              <img
                src={`${import.meta.env.BASE_URL}images/cabinets-hero.jpg`}
                alt="Custom rift-cut white oak and matte charcoal kitchen cabinetry with stone island and warm under-cabinet LED lighting"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="img-zoom w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dual-Craft Advantage */}
      <section className="py-14 sm:py-16 lg:py-20 bg-[#FAF8F4] border-b border-[#DCD7CE]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#EDE8DF] border border-[#DCD7CE] flex items-center justify-center shrink-0">
                <Ruler className="w-5 h-5 text-[#B18A4A]" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-base font-semibold text-[#171717]">Precision-Fitted Millwork</h2>
                <p className="mt-1.5 text-sm text-[#524B42] leading-relaxed">
                  Every cabinet box, filler, and crown return is measured to your exact wall plumbness and appliance cut-sheets.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#EDE8DF] border border-[#DCD7CE] flex items-center justify-center shrink-0">
                <Lightbulb className="w-5 h-5 text-[#B18A4A]" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-base font-semibold text-[#171717]">Built-In Lighting &amp; Power</h2>
                <p className="mt-1.5 text-sm text-[#524B42] leading-relaxed">
                  Recessed LED channels, island outlets, and 240V appliance circuits are planned alongside cabinet elevations — never as an afterthought.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#EDE8DF] border border-[#DCD7CE] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#B18A4A]" strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-base font-semibold text-[#171717]">Single-Contractor Accountability</h2>
                <p className="mt-1.5 text-sm text-[#524B42] leading-relaxed">
                  No finger-pointing between cabinet installers and electricians. One schedule, one point of contact, and clean final inspection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Spaces We Build */}
      <section className="py-16 sm:py-20 lg:py-24 border-b border-[#DCD7CE]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 border-b border-[#DCD7CE] items-end">
            <div className="lg:col-span-7">
              <span className="text-xs font-medium text-[#B18A4A]">Spaces &amp; applications</span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#171717]">
                Cabinetry tailored to every room
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-sm sm:text-base text-[#524B42] max-w-md lg:ml-auto">
                Residential renovations, new home builds, and commercial millwork across Airdrie and Calgary.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {CABINET_SPACES.map((space) => (
              <article
                key={space.id}
                className="card-lift h-full p-6 sm:p-7 rounded-2xl bg-[#FAF8F4] border border-[#DCD7CE] flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-medium text-[#B18A4A]">{space.tag}</span>
                  <h3 className="mt-2 text-xl font-semibold text-[#171717]">{space.title}</h3>
                  <p className="mt-2.5 text-sm text-[#524B42] leading-relaxed">{space.description}</p>
                  <ul className="mt-5 space-y-2.5">
                    {space.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#171717]">
                        <CheckCircle2 className="w-4 h-4 text-[#B18A4A] shrink-0 mt-0.5" strokeWidth={1.5} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-[#DCD7CE]">
                  <button
                    type="button"
                    onClick={() => onRequestQuote(`Custom Kitchen Cabinets & Millwork — ${space.title}`)}
                    className="btn-interactive inline-flex items-center gap-2 text-sm font-semibold text-[#171717] hover:text-[#B18A4A] cursor-pointer"
                  >
                    <span>Estimate this space</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Step Process */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#171717] text-[#F5F2EC]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-2xl">
            <span className="text-xs font-medium text-[#D4B274]">Under-one-roof process</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.025em]">
              From initial sketch to final electrical &amp; cabinet inspection
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A8A298] leading-relaxed">
              A structured five-step workflow designed to eliminate renovation surprises and keep your kitchen timeline predictable.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {CABINET_PROCESS.map((step) => (
              <div
                key={step.step}
                className="card-lift p-6 rounded-2xl bg-[#FAF8F4]/5 border border-[#F5F2EC]/12 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold tabular-nums text-[#D4B274]">{step.step}</span>
                  <h3 className="mt-3 text-lg font-semibold text-[#F5F2EC]">{step.title}</h3>
                  <p className="mt-1 text-xs font-medium text-[#D4B274]/90">{step.summary}</p>
                  <p className="mt-3 text-sm text-[#A8A298] leading-relaxed">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Door Styles & Materials Preview */}
      <section className="py-16 sm:py-20 lg:py-24 border-b border-[#DCD7CE]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#DCD7CE]">
            <div>
              <span className="text-xs font-medium text-[#B18A4A]">Door styles &amp; finishes</span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#171717]">
                Materials built for Alberta homes
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="btn-interactive inline-flex items-center gap-2 px-5 py-3 min-h-11 rounded-lg border border-[#DCD7CE] bg-[#FAF8F4] text-sm font-medium text-[#171717] hover:border-[#B18A4A] cursor-pointer self-start md:self-auto"
            >
              <span>View full Products catalogue</span>
              <ArrowRight className="w-4 h-4 text-[#B18A4A]" strokeWidth={1.5} />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <div className="group overflow-hidden rounded-2xl border border-[#DCD7CE] aspect-[4/3] bg-[#171717]/5">
                <img
                  src={`${import.meta.env.BASE_URL}images/cabinets-materials.jpg`}
                  alt="Solid walnut, painted MDF shaker door, brushed brass pull, and dovetail drawer box"
                  loading="lazy"
                  className="img-zoom w-full h-full object-cover"
                />
              </div>
              <div className="mt-5 p-6 rounded-xl bg-[#FAF8F4] border border-[#DCD7CE] flex items-start gap-3">
                <Wrench className="w-5 h-5 text-[#B18A4A] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-sm font-semibold text-[#171717]">Need care &amp; rough-in specs?</p>
                  <p className="mt-1 text-xs text-[#524B42] leading-relaxed">
                    Check our Resources hub for daily care, humidity guidelines, and appliance rough-in checklists.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('resources')}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#171717] hover:text-[#B18A4A] cursor-pointer"
                  >
                    <span>Open Resources</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {DOOR_STYLES.map((mat) => (
                <div
                  key={mat.id}
                  className="card-lift h-full p-6 rounded-xl bg-[#FAF8F4] border border-[#DCD7CE] flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-medium text-[#B18A4A]">{mat.subtitle}</span>
                    <h3 className="mt-1.5 text-lg font-semibold text-[#171717]">{mat.name}</h3>
                    <p className="mt-2 text-sm text-[#524B42] leading-relaxed">{mat.description}</p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-[#DCD7CE] text-xs text-[#6E665A]">
                    <strong className="text-[#171717]">Best for:</strong> {mat.bestFor}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
