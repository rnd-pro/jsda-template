import CFG from 'jsda-kit/cfg';
import { md2html } from 'jsda-kit/iso/md2html.js';

/**
 * The `<base>` tag of the pages changes the meaning of relative and `#heading` links, so both get full paths
 * @param {String} markdown
 * @param {String} [pagePath] Page folder from the site root, for example `pages/cit/`
 * @param {String} [linkPath] Where relative links lead, the page folder by default
 * @returns {Promise<String>}
 */
export function renderMarkdown(markdown, pagePath = '', linkPath = pagePath) {
  return md2html(
    markdown
      .replace(/\]\((?:\.\/|(?=\.\.\/))/g, `](${linkPath}`)
      .replaceAll('](#', `](${pagePath}#`),
    CFG.markdown,
  );
}
