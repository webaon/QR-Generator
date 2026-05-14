export type RedirectResolution = { status: number; location: string };

export async function resolveRedirect(slug: string): Promise<RedirectResolution> {
  // 1) Try Redis cache 2) fallback DB lookup 3) apply rules 4) emit async scan event
  if (!slug) return { status: 404, location: '/not-found' };
  return { status: 302, location: `https://example.com/r/${slug}` };
}
