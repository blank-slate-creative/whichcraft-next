/** The app's App Store id. The store link and the home page's app banner both use it. */
export const APP_STORE_ID = '6756764793';

/**
 * Canonical link to the WhichCraft iOS app on the App Store.
 * Keep this as the single source of truth so download CTAs cannot drift apart.
 */
export const APP_STORE_URL = `https://apps.apple.com/us/app/whichcraft-beer-tracker/id${APP_STORE_ID}`;

/**
 * The host that serves the site: whichcraft.beer redirects here. The sitemap and robots.txt list
 * final addresses, not ones that redirect. If the primary domain changes on Vercel, change this.
 */
export const SITE_ORIGIN = 'https://www.whichcraft.beer';
