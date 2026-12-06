export type AppRoute =
  | 'home'
  | 'custom-cabinets'
  | 'products'
  | 'resources'
  | 'about'
  | 'contact'
  | 'not-found';

export interface RouteMeta {
  route: AppRoute;
  path: string;
  label: string;
  title: string;
  description: string;
}

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '');

export const ROUTES: Record<Exclude<AppRoute, 'not-found'>, RouteMeta> = {
  home: {
    route: 'home',
    path: '/',
    label: 'Home',
    title: 'Elite Electrical and Contracting Group Ltd. | Electrical & Custom Cabinetry in Airdrie, AB',
    description:
      'Elite Electrical and Contracting Group Ltd. provides residential and commercial electrical contracting and custom kitchen cabinetry in Airdrie, Alberta and surrounding communities. Call +1 (587) 717-8876.',
  },
  'custom-cabinets': {
    route: 'custom-cabinets',
    path: '/custom-cabinets',
    label: 'Custom Cabinets',
    title: 'Custom Kitchen Cabinets & Millwork | Elite Electrical & Contracting',
    description:
      'Custom kitchen cabinets, bathroom vanities, built-in millwork, and coordinated electrical rough-in and lighting in Airdrie and Calgary, Alberta.',
  },
  products: {
    route: 'products',
    path: '/products',
    label: 'Products',
    title: 'Cabinetry Products, Door Styles & Materials | Elite Electrical & Contracting',
    description:
      'Explore solid wood, painted MDF, thermofoil, and prefinished European (TFL, HPL, PET) cabinet doors, hardware, and integrated electrical lighting.',
  },
  resources: {
    route: 'resources',
    path: '/resources',
    label: 'Resources',
    title: 'Resources, Care Guides & Selected Works | Elite Electrical & Contracting',
    description:
      'Cabinetry care and maintenance guides, renovation rough-in checklists, and selected kitchen and electrical project works in Airdrie, AB.',
  },
  about: {
    route: 'about',
    path: '/about',
    label: 'About',
    title: 'About Us | Elite Electrical and Contracting Group Ltd.',
    description:
      'Learn about Elite Electrical and Contracting Group Ltd. — licensed electrical contracting and custom cabinetry under one roof in Airdrie, Alberta.',
  },
  contact: {
    route: 'contact',
    path: '/contact',
    label: 'Contact',
    title: 'Contact & Estimate Request | Elite Electrical and Contracting Group Ltd.',
    description:
      'Contact Elite Electrical and Contracting Group Ltd. in Airdrie, AB at +1 (587) 717-8876 for electrical contracting or custom kitchen cabinet estimates.',
  },
};

export function resolveRoute(pathname: string): AppRoute {
  let normalized = pathname.replace(/\/$/, '') || '/';
  if (BASE_PATH !== '' && normalized.startsWith(BASE_PATH)) {
    normalized = normalized.slice(BASE_PATH.length) || '/';
  }
  if (normalized === '/' || normalized === '/index.html') return 'home';
  if (normalized === '/custom-cabinets') return 'custom-cabinets';
  if (normalized === '/products') return 'products';
  if (normalized === '/resources') return 'resources';
  if (normalized === '/about') return 'about';
  if (normalized === '/contact') return 'contact';
  return 'not-found';
}

export function buildHref(path: string, hash?: string): string {
  const cleanBase = BASE_PATH;
  const cleanPath = path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
  const fullPath = `${cleanBase}${cleanPath}`;
  return hash ? `${fullPath}${hash}` : fullPath;
}
