import type { MetadataRoute } from 'next';
import { SITE_ENV, SITE_URL, robotsFor } from '@/lib/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return robotsFor(SITE_URL, SITE_ENV);
}
