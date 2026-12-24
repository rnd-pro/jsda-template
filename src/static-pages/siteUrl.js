import CFG, { getSitemapConfig } from 'jsda-kit/cfg';

/** Public address of the site with a trailing slash, from `sitemap.baseUrl` in project.cfg.js */
export const SITE_URL = getSitemapConfig(CFG).baseUrl;
