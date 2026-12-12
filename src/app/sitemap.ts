import type { MetadataRoute } from 'next';
import { INDEXED, SITE_URL, sitemapFor } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return sitemapFor(SITE_URL, INDEXED);
}
