/**
 * Resolves a public asset path against Vite's configured BASE_URL so assets load
 * reliably on root dev servers and GitHub Pages subpath deployments alike.
 */
export function assetUrl(path) {
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = String(path || '').replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}
