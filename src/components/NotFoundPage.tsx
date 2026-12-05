import { ArrowLeft, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';

interface NotFoundPageProps {
  onGoHome: (hash?: string) => void;
}

export function NotFoundPage({ onGoHome }: NotFoundPageProps) {
  return (
    <section className="py-20 sm:py-28 lg:py-32 bg-[#F5F2EC] flex-1 flex items-center">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 w-full">
        <div className="max-w-2xl bg-[#141414] text-[#F5F2EC] rounded-2xl p-8 sm:p-12 border border-[#242424]">
          <span className="text-xs font-medium tracking-[0.01em] text-[#8A847A] tabular-nums">
            404 · Page not found
          </span>

          <h1 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-[-0.025em] leading-[1.1] text-[#F5F2EC]">
            This page could not be found
          </h1>

          <p className="mt-5 text-base text-[#A8A298] leading-relaxed">
            The link may be outdated or the address may have been entered incorrectly. Return to the homepage or contact {BUSINESS.shortName} directly.
          </p>

          <div className="mt-8 pt-8 border-t border-[#F5F2EC]/10 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4">
            <button
              type="button"
              onClick={() => onGoHome()}
              className="inline-flex items-center justify-center gap-2 px-5 h-11 rounded-lg bg-[#B18A4A] text-[#101010] text-sm font-semibold hover:bg-[#9C773C] transition-colors duration-150 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              <span>Back to home</span>
            </button>

            <a
              href="/#services"
              onClick={(e) => {
                e.preventDefault();
                onGoHome('#services');
              }}
              className="inline-flex items-center justify-center px-5 h-11 rounded-lg border border-[#F5F2EC]/20 text-sm font-medium text-[#F5F2EC] hover:border-[#F5F2EC]/40 transition-colors duration-150"
            >
              Explore services
            </a>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-3 h-11 text-sm font-medium text-[#F5F2EC] hover:text-[#A8A298] transition-colors duration-150 tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#8A847A]" strokeWidth={1.5} />
              <span>{BUSINESS.phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
