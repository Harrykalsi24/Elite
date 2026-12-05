import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  Cpu,
  Home,
  Lightbulb,
  ShieldAlert,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { SERVICES, type ServiceIconName, type ServiceItem } from '../data/services';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { MobileCollapsibleRegion, MobileExpandButton } from './MobileExpandToggle';

interface ServicesSectionProps {
  onRequestQuote: (serviceTitle: string) => void;
}

const ICON_MAP: Record<ServiceIconName, typeof Home> = {
  home: Home,
  building: Building2,
  cpu: Cpu,
  zap: Zap,
  lightbulb: Lightbulb,
  'shield-alert': ShieldAlert,
  'shield-check': ShieldCheck,
  'clipboard-check': ClipboardCheck,
};

const INITIAL_MOBILE_COUNT = 3;

function ServiceCard({
  service,
  onRequestQuote,
}: {
  service: ServiceItem;
  onRequestQuote: (serviceTitle: string) => void;
}) {
  const Icon = ICON_MAP[service.icon];

  return (
    <article className="group flex flex-col border-b border-[#DCD7CE] pb-8">
      <div className="relative overflow-hidden rounded-xl aspect-square bg-[#171717]/5 border border-[#DCD7CE]">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-md bg-[#FAF8F4]/92 backdrop-blur-sm border border-[#DCD7CE] text-[10px] font-medium tracking-[0.06em] uppercase text-[#171717]">
          {service.scope}
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-serif text-base text-[#B18A4A]">
            {service.number}
          </span>
          <span className="w-4 h-px bg-[#DCD7CE]" aria-hidden="true" />
          <Icon className="w-4 h-4 text-[#171717]/70" strokeWidth={1.6} />
        </div>
      </div>

      <h3 className="mt-2.5 text-xl font-semibold tracking-[-0.015em] text-[#101010]">
        {service.title}
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-[#171717]/75">
        {service.description}
      </p>

      <p className="mt-3 text-xs sm:text-sm text-[#171717]/90 font-medium border-l-2 border-[#B18A4A] pl-3">
        {service.benefit}
      </p>

      <div className="mt-5 pt-1">
        <button
          type="button"
          onClick={() => onRequestQuote(service.title)}
          className="btn-interactive inline-flex items-center gap-2 text-sm font-semibold text-[#101010] hover:text-[#B18A4A] cursor-pointer"
        >
          <span>Request an estimate</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.75} />
        </button>
      </div>
    </article>
  );
}

export function ServicesSection({ onRequestQuote }: ServicesSectionProps) {
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useScrollReveal<HTMLDivElement>();
  const activeServices = SERVICES.filter((service) => service.enabled);
  const initialServices = activeServices.slice(0, INITIAL_MOBILE_COUNT);
  const extraServices = activeServices.slice(INITIAL_MOBILE_COUNT);

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#F5F2EC]">
      <div ref={sectionRef} className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 border-b border-[#DCD7CE] items-end">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B18A4A]">
              Service Catalogue
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.025em] leading-[1.12] text-[#101010]">
              Comprehensive electrical solutions.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm sm:text-base text-[#171717]/70 max-w-md lg:ml-auto leading-relaxed">
              Structured residential and commercial electrical work across Airdrie and surrounding communities. Select any service below to request an estimate.
            </p>
          </div>
        </div>

        {/* Editorial Three-Column Catalogue Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {initialServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onRequestQuote={onRequestQuote}
            />
          ))}

          {extraServices.length > 0 && (
            <MobileCollapsibleRegion
              id="services-more"
              expanded={expanded}
              breakpoint="md"
              gapClass="gap-y-12"
            >
              {extraServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onRequestQuote={onRequestQuote}
                />
              ))}
            </MobileCollapsibleRegion>
          )}
        </div>

        {extraServices.length > 0 && (
          <MobileExpandButton
            expanded={expanded}
            onToggle={() => setExpanded((prev) => !prev)}
            controlsId="services-more"
            hiddenCount={extraServices.length}
            breakpoint="md"
          />
        )}
      </div>
    </section>
  );
}