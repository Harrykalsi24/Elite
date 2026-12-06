import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { loadUserPreferences, saveUserPreferences } from '../utils/session';
import { MobileCollapsibleRegion, MobileExpandButton } from './MobileExpandToggle';

const GALLERY_ITEMS = [
  {
    id: 'commercial-warehouse',
    title: 'Commercial Warehouse Lighting & Fit-Out',
    category: 'Commercial contracting',
    image: `${import.meta.env.BASE_URL}images/real/gmaps-warehouse.webp`,
    alt: 'Commercial warehouse electrical and high-bay lighting installation with Elite Electrical service van',
    span: 'lg:col-span-6 aspect-[4/3]',
  },
  {
    id: 'panel-installations',
    title: 'Breaker Panel & Smart Switch Integration',
    category: 'Service & distribution',
    image: `${import.meta.env.BASE_URL}images/real/gmaps-panel.webp`,
    alt: 'Installed Schneider electrical breaker panel with neat wiring and Levven smart switch controller',
    span: 'lg:col-span-6 aspect-[4/3]',
  },
  {
    id: 'kitchen-renovation',
    title: 'Custom Kitchen Rough-In & Pot Lights',
    category: 'Residential renovation',
    image: `${import.meta.env.BASE_URL}images/real/gmaps-kitchen.webp`,
    alt: 'Custom residential kitchen renovation electrical rough-in and ceiling pot lights',
    span: 'lg:col-span-4 aspect-[4/3]',
  },
  {
    id: 'cleanroom-lighting',
    title: 'Commercial Cleanroom LED Lighting',
    category: 'Commercial contracting',
    image: `${import.meta.env.BASE_URL}images/real/gmaps-cleanroom.webp`,
    alt: 'Commercial cleanroom and laboratory space with recessed LED troffer lighting',
    span: 'lg:col-span-4 aspect-[4/3]',
  },
  {
    id: 'residential-living',
    title: 'Architectural Residential Lighting',
    category: 'Interior & lighting',
    image: `${import.meta.env.BASE_URL}images/real/gmaps-living.webp`,
    alt: 'Finished modern living and dining space with recessed architectural lighting',
    span: 'lg:col-span-4 aspect-[4/3]',
  },
];

const INITIAL_MOBILE_PROJECTS = 2;

function ProjectCard({ item }: { item: (typeof GALLERY_ITEMS)[number] }) {
  return (
    <figure
      className={`stagger-item card-lift group relative overflow-hidden rounded-xl border border-[#DCD7CE] bg-[#171717] ${item.span}`}
    >
      <img
        src={item.image}
        alt={item.alt}
        loading="lazy"
        className="img-zoom w-full h-full object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#171717]/95 via-[#171717]/75 via-40% to-transparent"
        aria-hidden="true"
      />
      <figcaption className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex items-end justify-between gap-4">
        <div>
          <span className="text-xs font-medium text-[#D4B274]">
            {item.category}
          </span>
          <p className="mt-1 text-base sm:text-lg font-medium text-[#F5F2EC]">
            {item.title}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

export function ProjectsSection() {
  const [expanded, setExpanded] = useState(() => loadUserPreferences().expandedProjects);
  const sectionRef = useScrollReveal<HTMLDivElement>();
  const initialItems = GALLERY_ITEMS.slice(0, INITIAL_MOBILE_PROJECTS);
  const extraItems = GALLERY_ITEMS.slice(INITIAL_MOBILE_PROJECTS);

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24 bg-[#F5F2EC]">
      <div ref={sectionRef} className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-12 border-b border-[#DCD7CE] items-end">
          <div className="lg:col-span-7">
            <span className="text-xs font-medium text-[#B18A4A]">
              Our work
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-[-0.025em] leading-[1.12] text-[#171717]">
              Precision across residential and commercial spaces
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-xs sm:text-sm text-[#525252] max-w-md lg:ml-auto leading-relaxed">
              Recent residential and commercial electrical installations completed by Elite Electrical across Airdrie and surrounding areas.
            </p>
          </div>
        </div>

        {/* Asymmetric Editorial Gallery */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6">
          {initialItems.map((item) => (
            <ProjectCard key={item.id} item={item} />
          ))}

          {extraItems.length > 0 && (
            <MobileCollapsibleRegion
              id="projects-more"
              expanded={expanded}
              breakpoint="lg"
              gapClass="gap-5"
            >
              {extraItems.map((item) => (
                <ProjectCard key={item.id} item={item} />
              ))}
            </MobileCollapsibleRegion>
          )}
        </div>

        {extraItems.length > 0 && (
          <MobileExpandButton
            expanded={expanded}
            onToggle={() => {
              const next = !expanded;
              setExpanded(next);
              saveUserPreferences({ expandedProjects: next });
            }}
            controlsId="projects-more"
            hiddenCount={extraItems.length}
            breakpoint="lg"
          />
        )}
      </div>
    </section>
  );
}