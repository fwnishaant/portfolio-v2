/**
 * Public URL of the deployed site.
 * Order: NEXT_PUBLIC_SITE_URL (set it for a custom domain) → the Vercel production URL that Vercel
 * provides at build time → localhost for local builds.
 */
export function resolveSiteUrl(env: Record<string, string | undefined>): string {
  const explicit = env.NEXT_PUBLIC_SITE_URL;
  const vercel = env.VERCEL_PROJECT_PRODUCTION_URL;
  const url = explicit ? explicit : vercel ? `https://${vercel}` : "http://localhost:3100";
  return url.replace(/\/$/, "");
}

export const SITE_URL = resolveSiteUrl(process.env);
