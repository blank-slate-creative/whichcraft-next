import type { MetadataRoute } from 'next';
import { SITE_ORIGIN } from '@/lib/constants';

// No Disallow on purpose. /l says noindex itself (public/_headers and the page's metadata), and a
// crawler has to be allowed to fetch a page to see that.

// A static export writes this file at build time, and Next asks for that to be said.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
  };
}
