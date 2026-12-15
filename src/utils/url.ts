/**
 * Prefix internal paths with Astro's configured BASE_URL so links and assets
 * work both on a custom domain (/) and a GitHub Pages subpath (/Portfolio/).
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;
  return `${normalizedBase}${normalizedPath}`;
}
