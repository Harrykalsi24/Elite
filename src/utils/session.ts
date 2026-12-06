import type { AppRoute } from '../data/routes';

const PREFS_STORAGE_KEY = 'elite_user_prefs_v1';
const REVISIT_COOKIE_NAME = 'elite_revisit_sid';
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days

export interface QuoteDraft {
  name: string;
  email: string;
  phone: string;
  propertyType: 'Residential' | 'Commercial';
  service: string;
  details: string;
}

export interface ContactDraft {
  name: string;
  email: string;
  phone: string;
  service: string;
  details: string;
}

export interface UserPreferences {
  lastRoute: Exclude<AppRoute, 'not-found'>;
  scrollPositions: Record<string, number>;
  productsFilter: 'all' | 'door-styles' | 'hardware-storage' | 'electrical-integration';
  openFaqIndex: number | null;
  expandedServices: boolean;
  expandedProjects: boolean;
  quoteDraft: QuoteDraft;
  contactDraft: ContactDraft;
  visitCount: number;
  lastVisitedAt: number;
}

const DEFAULT_PREFS: UserPreferences = {
  lastRoute: 'home',
  scrollPositions: {},
  productsFilter: 'all',
  openFaqIndex: 0,
  expandedServices: false,
  expandedProjects: false,
  quoteDraft: {
    name: '',
    email: '',
    phone: '',
    propertyType: 'Residential',
    service: '',
    details: '',
  },
  contactDraft: {
    name: '',
    email: '',
    phone: '',
    service: 'Custom Kitchen Cabinets & Millwork',
    details: '',
  },
  visitCount: 0,
  lastVisitedAt: 0,
};

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const prefix = `${encodeURIComponent(name)}=`;
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      return decodeURIComponent(trimmed.slice(prefix.length));
    }
  }
  return null;
}

/**
 * Ensures a revisit session ID exists.
 * - If `VITE_SESSION_ENDPOINT` is configured, calls the backend endpoint so the server
 *   issues a true `HttpOnly; Secure; SameSite=Lax` cookie via `Set-Cookie`.
 * - Otherwise, sets a client-side non-sensitive revisit cookie (`SameSite=Lax`, plus `Secure`
 *   on HTTPS) with a 30-day expiration (browsers forbid JS from setting `HttpOnly` directly).
 */
export function ensureSessionCookie(): string {
  const existing = readCookie(REVISIT_COOKIE_NAME);
  const sid =
    existing ||
    (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`);

  if (typeof document !== 'undefined') {
    const isHttps = typeof window !== 'undefined' && window.location.protocol === 'https:';
    const secureFlag = isHttps ? '; Secure' : '';
    document.cookie = `${encodeURIComponent(REVISIT_COOKIE_NAME)}=${encodeURIComponent(
      sid
    )}; Path=/; Max-Age=${SESSION_MAX_AGE_SECONDS}; SameSite=Lax${secureFlag}`;
  }

  const endpoint = import.meta.env.VITE_SESSION_ENDPOINT as string | undefined;
  if (endpoint && typeof fetch === 'function') {
    fetch(endpoint, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sid }),
    }).catch(() => {
      // Static fallback already active; ignore network errors when no backend is deployed.
    });
  }

  return sid;
}

export function loadUserPreferences(): UserPreferences {
  if (typeof window === 'undefined') return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<UserPreferences>;
    return {
      ...DEFAULT_PREFS,
      ...parsed,
      scrollPositions: { ...DEFAULT_PREFS.scrollPositions, ...(parsed.scrollPositions ?? {}) },
      quoteDraft: { ...DEFAULT_PREFS.quoteDraft, ...(parsed.quoteDraft ?? {}) },
      contactDraft: { ...DEFAULT_PREFS.contactDraft, ...(parsed.contactDraft ?? {}) },
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function saveUserPreferences(patch: Partial<UserPreferences>): UserPreferences {
  const current = loadUserPreferences();
  const next: UserPreferences = {
    ...current,
    ...patch,
    scrollPositions: patch.scrollPositions
      ? { ...current.scrollPositions, ...patch.scrollPositions }
      : current.scrollPositions,
    quoteDraft: patch.quoteDraft
      ? { ...current.quoteDraft, ...patch.quoteDraft }
      : current.quoteDraft,
    contactDraft: patch.contactDraft
      ? { ...current.contactDraft, ...patch.contactDraft }
      : current.contactDraft,
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }
  return next;
}

export function recordVisit(): UserPreferences {
  ensureSessionCookie();
  const current = loadUserPreferences();
  return saveUserPreferences({
    visitCount: current.visitCount + 1,
    lastVisitedAt: Date.now(),
  });
}

export function saveRouteScroll(route: string, y: number): void {
  saveUserPreferences({
    scrollPositions: { [route]: Math.max(0, Math.round(y)) },
  });
}
