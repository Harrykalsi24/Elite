import { useScrollReveal } from '../hooks/useScrollReveal';

const STEPS = [
  {
    step: '1',
    title: 'Tell us what you need',
    description:
      'Call us directly or submit a short quote request outlining your home or commercial electrical project.',
  },
  {
    step: '2',
    title: 'Discuss your project and receive a quote',
    description:
      'We review your requirements, clarify the scope of work, and provide a clear estimate before work begins.',
  },
  {
    step: '3',
    title: 'Schedule the electrical work',
    description:
      'Once you are ready to proceed, we coordinate a convenient time to complete the installation or service.',
  },
];

export function HowItWorksSection() {
  const sectionRef = useScrollReveal<HTMLDivElement>();

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#FAF8F4] border-b border-[#DCD7CE]">
      <div ref={sectionRef} className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="max-w-2xl">
          <span className="text-xs font-medium text-[#B18A4A]">
            How it works
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#171717]">
            A straightforward three-step process
          </h2>
        </div>

        {/* Minimal Horizontal Timeline */}
        <div className="mt-14 relative">
          <div
            className="hidden md:block absolute top-6 left-0 right-0 h-px bg-[#DCD7CE]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {STEPS.map((item) => (
              <div key={item.step} className="stagger-item relative pt-2 md:pt-12">
                <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-[#FAF8F4] border border-[#DCD7CE] absolute top-0 left-0 text-base font-medium tabular-nums text-[#B18A4A]">
                  {item.step}
                </div>

                <span className="md:hidden text-base font-medium tabular-nums text-[#B18A4A] block mb-2">
                  {item.step}
                </span>

                <h3 className="text-xl font-semibold tracking-tight text-[#171717]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#525252]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}