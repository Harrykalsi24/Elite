import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { MobileCollapsibleRegion, MobileExpandButton } from './MobileExpandToggle';

interface ProblemSolutionSectionProps {
  onRequestQuote: () => void;
}

const CUSTOMER_CONCERNS = [
  {
    title: 'Clear communication & scope',
    detail:
      'Know who is arriving, what the work involves, and what it costs before any work begins.',
  },
  {
    title: 'Accurate fault diagnostics',
    detail:
      'Methodical troubleshooting for tripping breakers, flickering fixtures, or dead circuits—never guesswork.',
  },
  {
    title: 'Neat, code-compliant workmanship',
    detail:
      'Organized panel routing, proper terminations, and clear labelling built for long-term safety and maintenance.',
  },
];

const INITIAL_MOBILE_CONCERNS = 2;

export function ProblemSolutionSection({ onRequestQuote }: ProblemSolutionSectionProps) {
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useScrollReveal<HTMLDivElement>();
  const initialConcerns = CUSTOMER_CONCERNS.slice(0, INITIAL_MOBILE_CONCERNS);
  const extraConcerns = CUSTOMER_CONCERNS.slice(INITIAL_MOBILE_CONCERNS);

  const renderConcern = (item: (typeof CUSTOMER_CONCERNS)[number], idx: number) => (
    <div
      key={item.title}
      className="stagger-item py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
    >
      <span className="sm:col-span-2 text-lg font-medium tabular-nums text-[#B18A4A]">
        {idx + 1}
      </span>
      <div className="sm:col-span-10">
        <h3 className="text-lg font-semibold text-[#171717] tracking-tight">
          {item.title}
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-[#525252]">
          {item.detail}
        </p>
      </div>
    </div>
  );

  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-[#FFFFFF] border-y border-[#DCD7CE]">
      <div ref={sectionRef} className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="text-xs font-medium text-[#B18A4A]">
              Our approach
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.12] text-[#171717]">
              When electrical work matters, details matter
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#525252]">
              Electrical work sits behind the walls and inside the panels you rely on every day.{' '}
              {BUSINESS.shortName} focuses on clear communication, tidy workmanship, and practical solutions for properties across {BUSINESS.location.city} and nearby areas.
            </p>

            <div className="mt-8 overflow-hidden rounded-2xl border border-[#DCD7CE] aspect-[4/3] bg-[#F5F2EC]">
              <img
                src={`${import.meta.env.BASE_URL}images/service-panel.webp`}
                alt="Cleanly organized electrical breaker panel installation"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2.5 h-11 px-6 rounded-md bg-[#171717] text-[#F5F2EC] text-sm font-medium hover:bg-[#262626] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Right Concerns & Solutions List */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#DCD7CE] border-t border-b border-[#DCD7CE]">
              {initialConcerns.map((item, idx) => renderConcern(item, idx))}

              {extraConcerns.length > 0 && (
                <MobileCollapsibleRegion
                  id="concerns-more"
                  expanded={expanded}
                  breakpoint="lg"
                  gapClass="divide-y divide-[#DCD7CE]"
                >
                  {extraConcerns.map((item, idx) =>
                    renderConcern(item, idx + INITIAL_MOBILE_CONCERNS)
                  )}
                </MobileCollapsibleRegion>
              )}
            </div>

            {extraConcerns.length > 0 && (
              <MobileExpandButton
                expanded={expanded}
                onToggle={() => setExpanded((prev) => !prev)}
                controlsId="concerns-more"
                hiddenCount={extraConcerns.length}
                breakpoint="lg"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}