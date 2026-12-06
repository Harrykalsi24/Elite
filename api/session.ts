/**
 * Optional serverless/edge session handler (e.g., Vercel / Netlify / Cloudflare).
 * Issues a true HttpOnly, Secure, SameSite=Lax session cookie with a 30-day Max-Age
 * so the session ID is inaccessible to client-side JavaScript.
 */
export const SESSION_COOKIE_NAME = 'elite_sid';
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

export function createHttpOnlySessionHeader(sessionId: string, isProduction = true): string {
  const secure = isProduction ? '; Secure' : '';
  return `${SESSION_COOKIE_NAME}=${encodeURIComponent(
    sessionId
  )}; HttpOnly${secure}; SameSite=Lax; Path=/; Max-Age=${SESSION_MAX_AGE}`;
}
