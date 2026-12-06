export interface CabinetProcessStep {
  step: string;
  title: string;
  summary: string;
  detail: string;
}

export interface CabinetSpace {
  id: string;
  title: string;
  tag: string;
  description: string;
  highlights: string[];
}

export interface MaterialOption {
  id: string;
  category: 'door-styles' | 'hardware-storage' | 'electrical-integration';
  name: string;
  subtitle: string;
  description: string;
  bestFor: string;
  specs: string[];
}

export interface CareGuideItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  points: string[];
}

export const CABINET_PROCESS: CabinetProcessStep[] = [
  {
    step: '01',
    title: 'Consultation & Site Measure',
    summary: 'In-home or blueprint review',
    detail:
      'We review your layout, appliance specs, plumbing/electrical locations, and storage goals across Airdrie and Calgary.',
  },
  {
    step: '02',
    title: 'Design & Spatial Planning',
    summary: '3D elevations & electrical alignment',
    detail:
      'Tailored cabinet elevations coordinated directly with under-cabinet LED, island receptacles, and dedicated appliance circuits.',
  },
  {
    step: '03',
    title: 'Material Selection & Quote',
    summary: 'Transparent itemized estimate',
    detail:
      'Select door profiles, wood species or matte/gloss finishes, soft-close hardware, and lighting controls with clear scope pricing.',
  },
  {
    step: '04',
    title: 'Precision Fabrication',
    summary: 'Built to exact room tolerances',
    detail:
      'Cabinets, dovetail drawer boxes, and custom panels are fabricated to fit your walls, ceiling heights, and appliance openings.',
  },
  {
    step: '05',
    title: 'Installation & Final Inspection',
    summary: 'Cabinetry + electrical commissioning',
    detail:
      'Plumb, level installation followed by final electrical trim-out, lighting testing, and a full homeowner walkthrough.',
  },
];

export const CABINET_SPACES: CabinetSpace[] = [
  {
    id: 'custom-kitchens',
    title: 'Custom Kitchens & Islands',
    tag: 'Primary living space',
    description:
      'Full-height perimeter cabinetry, oversized entertaining islands, concealed range hoods, and integrated appliance garages.',
    highlights: [
      'Ceiling-height uppers with crown or shadow-gap trim',
      'Heavy-duty island framing with waterfall or overhang support',
      'Coordinated island pop-up/flush outlets and task lighting',
    ],
  },
  {
    id: 'bathroom-vanities',
    title: 'Bathroom & Ensuite Vanities',
    tag: 'Moisture-resistant builds',
    description:
      'Floating or furniture-style vanities tailored around vessel or undermount sinks, linen towers, and heated mirror rough-ins.',
    highlights: [
      'U-shaped plumbing cutouts with full drawer storage',
      'Moisture-resistant thermofoil, sealed wood, or PET fronts',
      'Integrated GFCI outlets and backlit mirror wiring',
    ],
  },
  {
    id: 'pantries-mudrooms',
    title: 'Butler Pantries & Mudrooms',
    tag: 'High-utility storage',
    description:
      'Walk-in pantry shelving, coffee bars, mudroom lockers, and laundry cabinetry engineered for daily family traffic.',
    highlights: [
      'Dedicated small-appliance circuits inside coffee/pantry stations',
      'Deep pull-out drawers, bench seating, and coat lockers',
      'Durable TFL and matte finishes built for heavy use',
    ],
  },
  {
    id: 'built-ins-media',
    title: 'Architectural Built-Ins & Home Offices',
    tag: 'Custom millwork',
    description:
      'Floor-to-ceiling living room built-ins, fireplace surrounds, basement bars, and acoustic home office workstations.',
    highlights: [
      'Concealed cable management and recessed LED shelf lighting',
      'Custom stain-matched wood or painted MDF profiles',
      'Seamless integration with basement development electrical',
    ],
  },
];

export const PRODUCT_CATALOGUE: MaterialOption[] = [
  {
    id: 'solid-wood',
    category: 'door-styles',
    name: 'Solid Wood Doors',
    subtitle: 'Maple · White Oak · Alder · Walnut',
    description:
      'Natural hardwood frames and panels finished in clear matte or custom stains to highlight authentic wood grain and warmth.',
    bestFor: 'Timeless shaker kitchens, rift-cut oak islands, and architectural built-ins.',
    specs: ['5-piece mortise & tenon joinery', 'Natural, clear, or custom stain', 'Pairs with brass or matte black hardware'],
  },
  {
    id: 'mdf-painted',
    category: 'door-styles',
    name: 'Painted MDF Doors',
    subtitle: 'Ultra-smooth · Crack-resistant',
    description:
      'High-density engineered MDF core milled to crisp shaker, slab, or bevel profiles for a uniform, durable catalyzed paint finish.',
    bestFor: 'Bright white, warm ivory, sage, or charcoal painted kitchens without seasonal joint expansion.',
    specs: ['One-piece or 5-piece CNC milled', 'Catalyzed conversion varnish', 'Zero wood-grain telegraphing'],
  },
  {
    id: 'thermofoil',
    category: 'door-styles',
    name: 'Thermofoil (RTF)',
    subtitle: 'Seamless · Moisture-resistant',
    description:
      'Vacuum-formed vinyl-wrapped MDF surfaces offering seamless wrapped edges, easy wipe-down cleaning, and consistent color.',
    bestFor: 'Bathroom vanities, laundry rooms, mudrooms, and high-traffic family kitchens.',
    specs: ['Seamless wrapped edges', 'High moisture & stain resistance', 'Low-maintenance daily care'],
  },
  {
    id: 'prefinished-euro',
    category: 'door-styles',
    name: 'Prefinished TFL, HPL & PET',
    subtitle: 'European flat-front · Matte & Gloss',
    description:
      'Modern slab-front panels in textured woodgrain TFL, high-pressure laminate (HPL), or anti-fingerprint super-matte PET.',
    bestFor: 'Contemporary, minimalist, and European-inspired slab kitchens and condos.',
    specs: ['Anti-fingerprint super-matte PET', 'Matching ABS edgebanding', 'High scratch & UV stability'],
  },
  {
    id: 'soft-close-hardware',
    category: 'hardware-storage',
    name: 'Soft-Close Hinges & Drawer Glides',
    subtitle: 'Full-extension · Concealed dampening',
    description:
      'European concealed hinges and undermount full-extension drawer slides rated for heavy cookware and smooth silent closure.',
    bestFor: 'Every kitchen, vanity, and pantry build as standard equipment.',
    specs: ['110° / 155° clip-on concealed hinges', 'Full-extension undermount glides', 'Dovetail solid-wood or metal drawer boxes'],
  },
  {
    id: 'functional-organizers',
    category: 'hardware-storage',
    name: 'Pull-Out Storage & Organizers',
    subtitle: 'Waste · Spice · Cutlery · Corner',
    description:
      'Purpose-built internal organizers that turn deep corners and narrow gaps into effortless, accessible daily storage.',
    bestFor: 'Maximizing usable square footage in compact and chef-style kitchens.',
    specs: ['Dual-bin waste & recycling pull-outs', 'Custom wood cutlery & utensil inserts', 'Blind-corner swing trays & spice pull-outs'],
  },
  {
    id: 'under-cabinet-led',
    category: 'electrical-integration',
    name: 'Recessed Under-Cabinet LED Channels',
    subtitle: '2700K–3000K warm architectural light',
    description:
      'Aluminum-diffused LED channels milled directly into upper cabinet bottoms with concealed low-voltage drivers and wall dimmers.',
    bestFor: 'Shadow-free countertop task lighting without visible diode dots or exposed wires.',
    specs: ['High-CRI (90+) warm white output', 'Flush-routed aluminum diffuser', 'Controlled via dedicated architectural dimmer'],
  },
  {
    id: 'island-power-circuits',
    category: 'electrical-integration',
    name: 'Island Receptacles & Appliance Circuits',
    subtitle: 'Code-compliant · Cleanly concealed',
    description:
      'Flush-mounted island outlets, pop-up countertop power, microwave/wall-oven dedicated circuits, and concealed range hood wiring.',
    bestFor: 'Keeping stone waterfalls clean and ensuring every kitchen appliance runs safely on its own circuit.',
    specs: ['CEC-compliant GFCI & AFCI protection', 'Dedicated 20A/30A/40A/50A feeds', 'Installed by licensed Elite electricians'],
  },
];

export const CARE_GUIDES: CareGuideItem[] = [
  {
    id: 'daily-cleaning',
    title: 'Daily Cleaning & Surface Care',
    category: 'Product Care',
    summary: 'Keep painted MDF, solid wood, thermofoil, and PET fronts looking factory-fresh.',
    points: [
      'Wipe spills immediately with a soft damp microfiber cloth and mild dish soap; dry with a clean cloth.',
      'Avoid abrasive pads, ammonia, bleach, silicone polishes, or solvent cleaners on any cabinet finish.',
      'Wipe around sink bases and dishwasher edges regularly so standing steam or water never sits on joints.',
    ],
  },
  {
    id: 'alberta-humidity',
    title: 'Alberta Humidity & Wood Movement',
    category: 'Climate Care',
    summary: 'Protect solid hardwood doors during dry Calgary and Airdrie winters.',
    points: [
      'Maintain indoor relative humidity between 35% and 45% to minimize seasonal expansion and contraction.',
      'Avoid placing kettles, toasters, or pressure cookers directly underneath upper cabinet edges where steam vents.',
      'Use range hood ventilation every time you cook to capture grease and moisture before it settles on uppers.',
    ],
  },
  {
    id: 'renovation-checklist',
    title: 'Kitchen Rough-In & Pre-Install Checklist',
    category: 'Planning Guide',
    summary: 'Coordinate electrical, plumbing, and cabinetry before drywall closes.',
    points: [
      'Finalize appliance cut-sheets (range, fridge, dishwasher, hood, microwave) before rough-in wiring.',
      'Confirm island overhang dimensions and outlet placement to meet Canadian Electrical Code spacing.',
      'Plan under-cabinet LED driver locations (pantry, above fridge, or basement joist) during electrical rough-in.',
    ],
  },
];
