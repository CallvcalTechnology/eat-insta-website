import type { MetadataRoute } from 'next';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://eatinsta.com').replace(/\/$/, '');
export const SITE_ENV = process.env.NEXT_PUBLIC_SITE_ENV || 'qa';

/** Every page of the site, in the order the footer lists them. */
export const PAGES = [
  { path: '/', title: 'Home' },
  { path: '/privacy/', title: 'Privacy policy' },
  { path: '/terms/', title: 'Terms of service' },
  { path: '/refunds/', title: 'Refunds and cancellations' },
  { path: '/delete-account/', title: 'Delete your account or data' },
  { path: '/contact/', title: 'Contact and grievances' },
] as const;

export function robotsFor(url: string, env: string): MetadataRoute.Robots {
  // Only production is indexed; a qa copy must never compete with it in search.
  if (env !== 'production') return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${url}/sitemap.xml` };
}

export function sitemapFor(url: string, env: string): MetadataRoute.Sitemap {
  if (env !== 'production') return [];
  return PAGES.map((p) => ({ url: `${url}${p.path}` }));
}
