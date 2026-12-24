import CFG, { getSitemapConfig } from 'jsda-kit/cfg';

export default `User-agent: *
Allow: /
Sitemap: ${new URL('sitemap.xml', getSitemapConfig(CFG).baseUrl)}
`;
