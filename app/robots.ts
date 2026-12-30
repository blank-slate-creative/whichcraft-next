import type { MetadataRoute } from 'next';
import { SITE_ORIGIN } from '@/lib/constants';

// No Disallow on purpose. /l says noindex itself (next.config.ts and the page's metadata), and a
// crawler has to be allowed to fetch a page to see that.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
  };
}
