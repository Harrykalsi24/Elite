import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';

interface FinalCtaSectionProps {
  onRequestQuote: () => void;
}

export function FinalCtaSection({ onRequestQuote }: FinalCtaSectionProps) {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#101010] text-[#F5F2EC]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B18A4A]">
              Get in Touch
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.1] text-[#FFFFFF] max-w-2xl">
              Let’s talk about your next electrical project.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#F5F2EC]/72 max-w-xl leading-relaxed">
              Get in touch with Elite Electrical and discuss your electrical requirements.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4">
            <button
              type="button"
              onClick={onRequestQuote}
              className="w-full sm:w-auto lg:w-full max-w-xs inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-md bg-[#B18A4A] text-[#101010] text-sm font-semibold hover:bg-[#9C773C] transition-colors cursor-pointer"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2} />
            </button>

            <a
              href={BUSINESS.phoneHref}
              className="w-full sm:w-auto lg:w-full max-w-xs inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-md border border-[#F5F2EC]/20 text-[#F5F2EC] text-sm font-medium hover:border-[#B18A4A] hover:text-[#B18A4A] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#B18A4A]" strokeWidth={1.75} />
              <span>{BUSINESS.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}