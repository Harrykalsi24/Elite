import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  ClipboardCheck,
  Cpu,
  Home,
  Layers,
  Lightbulb,
  ShieldAlert,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { SERVICES, type ServiceIconName, type ServiceItem } from '../data/services';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { loadUserPreferences, saveUserPreferences } from '../utils/session';
import { MobileCollapsibleRegion, MobileExpandButton } from './MobileExpandToggle';

interface ServicesSectionProps {
  onRequestQuote: (serviceTitle: string) => void;
  onOpenCustomCabinets?: () => void;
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
  cabinet: Layers,
};

const INITIAL_MOBILE_COUNT = 3;

function ServiceCard({
  service,
  index,
  onRequestQuote,
  onOpenCustomCabinets,
}: {
  service: ServiceItem;
  index: number;
  onRequestQuote: (serviceTitle: string) => void;
  onOpenCustomCabinets?: () => void;
}) {
  const Icon = ICON_MAP[service.icon];
  const isCabinetFeature = service.id === 'custom-kitchen-cabinets';
  const colSpanClass = isCabinetFeature
    ? 'md:col-span-2 lg:col-span-6'
    : index === 0
      ? 'md:col-span-2 lg:col-span-3'
      : index === 1
        ? 'md:col-span-1 lg:col-span-3'
        : 'md:col-span-1 lg:col-span-2';

  return (
    <article
      className={`stagger-item group flex flex-col border-b border-[#DCD7CE] pb-8 ${colSpanClass} ${
        isCabinetFeature ? 'lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center lg:pt-4' : ''
      }`}
    >
      <div
        className={`relative overflow-hidden rounded-xl aspect-[4/3] bg-[#171717]/5 border border-[#DCD7CE] ${
          isCabinetFeature ? 'lg:col-span-5' : ''
        }`}
      >
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          className="img-zoom w-full h-full object-cover"
        />
      </div>

      <div className={isCabinetFeature ? 'lg:col-span-7 flex flex-col' : 'flex flex-col'}>
        <div className={`flex items-center justify-between gap-4 ${isCabinetFeature ? 'mt-5 lg:mt-0' : 'mt-5'}`}>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium tabular-nums text-[#B18A4A]">
              {index + 1}
            </span>
            <span className="w-4 h-px bg-[#DCD7CE]" aria-hidden="true" />
            <Icon className="w-4 h-4 text-[#6B665E]" strokeWidth={1.5} />
            <span className="text-xs text-[#6B665E]">
              {service.scope}
            </span>
          </div>
        </div>

        <h3 className="mt-3 text-xl font-semibold tracking-[-0.015em] text-[#171717]">
          {service.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[#525252]">
          {service.description}
        </p>

        <p className="mt-3 text-xs sm:text-sm text-[#171717] font-medium border-l-2 border-[#B18A4A] pl-3">
          {service.benefit}
        </p>

        <div className="mt-auto pt-5 flex flex-wrap items-center gap-5">
          <button
            type="button"
            onClick={() => onRequestQuote(service.title)}
            className="btn-interactive inline-flex items-center gap-2 text-sm font-semibold text-[#171717] hover:text-[#B18A4A] transition-colors duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer"
          >
            <span>Request an estimate</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
              strokeWidth={1.5}
            />
          </button>

          {isCabinetFeature && onOpenCustomCabinets && (
            <button
              type="button"
              onClick={onOpenCustomCabinets}
              className="btn-interactive inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#171717] text-[#F5F2EC] text-xs font-medium hover:bg-[#101010] cursor-pointer"
            >
              <span>Explore Custom Cabinets Page</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#B18A4A]" strokeWidth={1.5} />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function ServicesSection({ onRequestQuote, onOpenCustomCabinets }: ServicesSectionProps) {
  const [expanded, setExpanded] = useState(() => loadUserPreferences().expandedServices);
  const sectionRef = useScrollReveal<HTMLDivElement>();
  const activeServices = SERVICES.filter((service) => service.enabled);
  const initialServices = activeServices.slice(0, INITIAL_MOBILE_COUNT);
  const extraServices = activeServices.slice(INITIAL_MOBILE_COUNT);

  return (
    <section id="services" className="py-16 sm:py-20 lg:py-24 bg-[#F5F2EC]">
      <div ref={sectionRef} className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 border-b border-[#DCD7CE] items-end">
          <div className="lg:col-span-7">
            <span className="text-xs font-medium text-[#B18A4A]">
              Service catalogue
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.025em] leading-[1.12] text-[#171717]">
              Residential, commercial, and panel work
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm sm:text-base text-[#525252] max-w-md lg:ml-auto leading-relaxed">
              Structured residential and commercial electrical work across Airdrie and surrounding communities. Select any service below to request an estimate.
            </p>
          </div>
        </div>

        {/* Balanced 2+3 Architectural Catalogue Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-x-8 gap-y-12">
          {initialServices.map((service, idx) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={idx}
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
              {extraServices.map((service, idx) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  index={INITIAL_MOBILE_COUNT + idx}
                  onRequestQuote={onRequestQuote}
                  onOpenCustomCabinets={onOpenCustomCabinets}
                />
              ))}
            </MobileCollapsibleRegion>
          )}
        </div>

        {extraServices.length > 0 && (
          <MobileExpandButton
            expanded={expanded}
            onToggle={() => {
              const next = !expanded;
              setExpanded(next);
              saveUserPreferences({ expandedServices: next });
            }}
            controlsId="services-more"
            hiddenCount={extraServices.length}
            breakpoint="md"
          />
        )}
      </div>
    </section>
  );
}