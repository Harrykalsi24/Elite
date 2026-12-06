import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface FinalCtaSectionProps {
  onRequestQuote: () => void;
}

export function FinalCtaSection({ onRequestQuote }: FinalCtaSectionProps) {
  const sectionRef = useScrollReveal<HTMLDivElement>();

  return (
    <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-[#101010] text-[#F5F2EC]">
      <div ref={sectionRef} className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <span className="text-xs font-medium text-[#B18A4A]">
              Get in touch
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.1] text-[#F5F2EC] max-w-2xl">
              Let’s talk about your next electrical project
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#AAA398] max-w-xl leading-relaxed">
              Get in touch with Elite Electrical and discuss your electrical requirements.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4">
            <button
              type="button"
              onClick={onRequestQuote}
              className="btn-interactive w-full sm:w-auto lg:w-full max-w-xs inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg bg-[#B18A4A] text-[#101010] text-sm font-semibold hover:bg-[#9C773C] cursor-pointer"
            >
              <span>Request a quote</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>

            <a
              href={BUSINESS.phoneHref}
              className="btn-interactive w-full sm:w-auto lg:w-full max-w-xs inline-flex items-center justify-center gap-2 px-7 py-4 rounded-lg border border-[#F5F2EC]/20 text-[#F5F2EC] text-sm font-medium hover:border-[#B18A4A] hover:text-[#B18A4A]"
            >
              <Phone className="w-4 h-4 text-[#B18A4A]" strokeWidth={1.5} />
              <span className="tabular-nums">{BUSINESS.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}