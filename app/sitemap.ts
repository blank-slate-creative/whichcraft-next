import type { MetadataRoute } from 'next';
import { SITE_ORIGIN } from '@/lib/constants';

// The public pages that search engines should index. Add a new public page here. /l is left out
// because it is noindex, and the redirects (/privacy, /terms) because they are not pages.
// No lastModified: nothing here tracks when a page last changed, and a wrong date is worse than none.
const PATHS = ['/', '/about', '/support', '/privacy-policy', '/terms-of-service'];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map(path => ({ url: `${SITE_ORIGIN}${path}` }));
}
