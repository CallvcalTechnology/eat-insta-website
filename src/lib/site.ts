import type { MetadataRoute } from 'next';
import { isLaunchReady } from '@/content/company';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://eatinsta.com').replace(/\/$/, '');
export const SITE_ENV = process.env.NEXT_PUBLIC_SITE_ENV || 'qa';

/**
 * Whether search engines may index the site. Only production, and only once nothing on it is a
 * placeholder: the live site carries draft legal texts until then, and a search result quoting
 * "[Company legal name]" would outlive the fix by weeks.
 */
export const INDEXED = isIndexed(SITE_ENV, isLaunchReady());

export function isIndexed(env: string, launchReady: boolean): boolean {
  return env === 'production' && launchReady;
}

/** Every page of the site, in the order the footer lists them. */
export const PAGES = [
  { path: '/', title: 'Home' },
  { path: '/privacy/', title: 'Privacy policy' },
  { path: '/terms/', title: 'Terms of service' },
  { path: '/refunds/', title: 'Refunds and cancellations' },
  { path: '/delete-account/', title: 'Delete your account or data' },
  { path: '/contact/', title: 'Contact and grievances' },
] as const;

export function robotsFor(url: string, indexed: boolean): MetadataRoute.Robots {
  if (!indexed) return { rules: { userAgent: '*', disallow: '/' } };
  return { rules: { userAgent: '*', allow: '/' }, sitemap: `${url}/sitemap.xml` };
}

export function sitemapFor(url: string, indexed: boolean): MetadataRoute.Sitemap {
  if (!indexed) return [];
  return PAGES.map((p) => ({ url: `${url}${p.path}` }));
}
