import CFG, { getSitemapConfig } from 'jsda-kit/cfg';
import { getPage } from './getPage.js';

export default await getPage({
  // Hostings show this page at any address, so its links need the absolute path of the site
  BASE_PATH: new URL(getSitemapConfig(CFG).baseUrl).pathname,
  TITLE: '404 - Page Not Found',
  HEADER_CONTENT: 'JSDAStack Reference Project',
  CONTENT: /*html*/ `
<h1>404 - Page Not Found</h1>
<p>The page you are looking for does not exist.</p>
<p><a href="./">Go to the start page</a></p>
`,
});
