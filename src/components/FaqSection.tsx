import { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { loadUserPreferences, saveUserPreferences } from '../utils/session';
import { MobileCollapsibleRegion, MobileExpandButton } from './MobileExpandToggle';

interface FaqSectionProps {
  onRequestQuote: () => void;
}

const FAQS = [
  {
    question: 'What electrical services do you offer?',
    answer:
      'We handle Residential Electrical & Wiring, Commercial Electrical Contracting, Electrical Panels & Safety, EV Charger & Power Installation, and Lighting, Security & Surge Protection. Call or request a quote to confirm scope for your project.',
  },
  {
    question: 'Do you work on residential and commercial properties?',
    answer:
      'Yes. Elite Electrical and Contracting Group Ltd. provides electrical contracting services for both residential homes and commercial properties.',
  },
  {
    question: 'How can I request an electrical quote?',
    answer:
      'You can request a quote by clicking "Request a Quote" anywhere on this page to outline your project, or by calling us directly at +1 (587) 717-8876 to discuss your requirements.',
  },
  {
    question: 'Which areas do you serve?',
    answer:
      'We are based in Osborne Park SW in Airdrie, Alberta (T4B 4A2) and serve Airdrie and surrounding communities. Please call to confirm availability for locations outside Airdrie.',
  },
  {
    question: 'How can I contact Elite Electrical?',
    answer:
      'You can reach Elite Electrical by phone at +1 (587) 717-8876, view our location on Google Maps, or connect via our official Facebook page.',
  },
];

const INITIAL_MOBILE_FAQS = 3;

export function FaqSection({ onRequestQuote }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(() => loadUserPreferences().openFaqIndex);
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useScrollReveal<HTMLDivElement>();

  const handleToggleFaq = (nextIndex: number | null) => {
    setOpenIndex(nextIndex);
    saveUserPreferences({ openFaqIndex: nextIndex });
  };

  const initialFaqs = FAQS.slice(0, INITIAL_MOBILE_FAQS);
  const extraFaqs = FAQS.slice(INITIAL_MOBILE_FAQS);

  const renderFaq = (faq: (typeof FAQS)[number], index: number) => {
    const isOpen = openIndex === index;
    return (
      <div key={faq.question} className="stagger-item py-1">
        <button
          type="button"
          onClick={() => handleToggleFaq(isOpen ? null : index)}
          aria-expanded={isOpen}
          className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
        >
          <span className="text-lg font-medium text-[#171717] group-hover:text-[#B18A4A] transition-colors">
            {faq.question}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-[#737373] shrink-0 transition-transform duration-150 motion-reduce:transition-none ${
              isOpen ? 'rotate-180 text-[#B18A4A]' : ''
            }`}
            strokeWidth={1.5}
          />
        </button>
        {isOpen && (
          <div className="pb-6 animate-[modalBackdropIn_160ms_cubic-bezier(0.22,1,0.36,1)] motion-reduce:animate-none">
            <p className="text-sm leading-relaxed text-[#5e554a] pr-8">
              {faq.answer}
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <section id="faqs" className="py-16 sm:py-20 lg:py-24 bg-[#F5F2EC]">
      <div ref={sectionRef} className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <span className="text-xs font-medium text-[#B18A4A]">
              FAQs
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold text-[#171717]">
              Common questions, answered clearly
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5e554a] max-w-md">
              Have a specific question about your electrical project or scheduling? Reach out to discuss the details directly.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onRequestQuote}
                className="btn-interactive px-5 py-3 rounded-lg bg-[#171717] text-[#F5F2EC] text-sm font-medium hover:bg-[#101010] cursor-pointer"
              >
                Request a quote
              </button>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#171717] hover:text-[#B18A4A] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#B18A4A]" strokeWidth={1.5} />
                <span className="tabular-nums">{BUSINESS.phone}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#DCD7CE] border-y border-[#DCD7CE]">
              {initialFaqs.map((faq, index) => renderFaq(faq, index))}

              {extraFaqs.length > 0 && (
                <MobileCollapsibleRegion
                  id="faqs-more"
                  expanded={expanded}
                  breakpoint="lg"
                  gapClass="divide-y divide-[#DCD7CE]"
                >
                  {extraFaqs.map((faq, index) =>
                    renderFaq(faq, index + INITIAL_MOBILE_FAQS)
                  )}
                </MobileCollapsibleRegion>
              )}
            </div>

            {extraFaqs.length > 0 && (
              <MobileExpandButton
                expanded={expanded}
                onToggle={() => setExpanded((prev) => !prev)}
                controlsId="faqs-more"
                hiddenCount={extraFaqs.length}
                breakpoint="lg"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}