export type ServiceIconName =
  | 'home'
  | 'building'
  | 'cpu'
  | 'zap'
  | 'lightbulb'
  | 'shield-alert'
  | 'shield-check'
  | 'clipboard-check';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  scope: 'Residential' | 'Commercial' | 'Residential & Commercial';
  description: string;
  benefit: string;
  image: string;
  imageAlt: string;
  icon: ServiceIconName;
  /** Set to false to hide a service without removing its configuration. */
  enabled: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-electrical-wiring',
    number: '01',
    title: 'Residential Electrical & Wiring',
    scope: 'Residential',
    description:
      'Home installations, renovations, basement developments, troubleshooting, and dedicated circuits across Airdrie and surrounding communities.',
    benefit: 'Clean, dependable residential wiring built around how your home operates.',
    image: `${import.meta.env.BASE_URL}images/service-residential.webp`,
    imageAlt: 'Modern Canadian living room and kitchen with recessed residential lighting',
    icon: 'home',
    enabled: true,
  },
  {
    id: 'commercial-electrical',
    number: '02',
    title: 'Commercial Electrical Contracting',
    scope: 'Commercial',
    description:
      'Electrical contracting for retail units, offices, warehouses, and tenant improvements with organized conduit and distribution.',
    benefit: 'Practical coordination that keeps commercial spaces safe, compliant, and on schedule.',
    image: `${import.meta.env.BASE_URL}images/service-commercial.webp`,
    imageAlt: 'Modern commercial interior with linear suspension lighting and neat conduit',
    icon: 'building',
    enabled: true,
  },
  {
    id: 'electrical-panels-safety',
    number: '03',
    title: 'Electrical Panels & Safety',
    scope: 'Residential & Commercial',
    description:
      'Main service and breaker panel upgrades, code corrections, grounding, and electrical safety inspections for modern loads.',
    benefit: 'Organized, clearly labelled distribution with room for future capacity.',
    image: `${import.meta.env.BASE_URL}images/service-surge.webp`,
    imageAlt: 'Whole-home surge protection unit mounted neatly beside an electrical service panel',
    icon: 'cpu',
    enabled: true,
  },
  {
    id: 'ev-charger-power',
    number: '04',
    title: 'EV Charger & Power Installation',
    scope: 'Residential & Commercial',
    description:
      'Dedicated Level 2 EV charger circuits, garage sub-panels, and heavy appliance power connections sized to your service capacity.',
    benefit: 'Reliable at-home or workplace charging without panel overload.',
    image: `${import.meta.env.BASE_URL}images/service-ev.webp`,
    imageAlt: 'Level 2 EV charger mounted cleanly in a modern residential garage',
    icon: 'zap',
    enabled: true,
  },
  {
    id: 'lighting-security-surge',
    number: '05',
    title: 'Lighting, Security & Surge Protection',
    scope: 'Residential & Commercial',
    description:
      'Interior pot lights, architectural dimmers, alarm and camera rough-ins, and whole-home panel surge protection.',
    benefit: 'Balanced lighting, discreet security cabling, and protection for sensitive equipment.',
    image: `${import.meta.env.BASE_URL}images/service-lighting.webp`,
    imageAlt: 'Modern brass and charcoal dimmer switch with warm recessed living room lighting',
    icon: 'lightbulb',
    enabled: true,
  },
];
