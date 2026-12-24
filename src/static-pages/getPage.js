import fs from 'node:fs';
import CFG from 'jsda-kit/cfg';
import { md2html } from 'jsda-kit/iso/md2html.js';
import { renderPage } from '../page-layout/renderPage.js';

/**
 * @typedef {Object} PageData
 * @property {String} TITLE
 * @property {String} HEADER_CONTENT
 * @property {String} [PAGE_PATH] Page folder from the site root, for example `pages/cit/`
 * @property {String} [BASE_PATH]
 * @property {String} [CSS_PATH]
 * @property {String} [JS_PATH]
 * @property {String} [CONTENT] Trusted application HTML, used instead of Markdown
 * @property {String} [MD_PATH]
 * @property {String} [MD_SOURCE_URL] Online folder of the Markdown file, where its relative links lead
 */

/**
 * The `<base>` tag changes the meaning of relative and `#heading` links, so both get full paths
 * @param {PageData} pageData
 * @returns {Promise<String>}
 */
async function renderMarkdown(pageData) {
  let markdown = fs.readFileSync(pageData.MD_PATH, 'utf8')
    .replaceAll('](./', `](${pageData.MD_SOURCE_URL}`)
    .replaceAll('](#', `](${pageData.PAGE_PATH || './'}#`);
  return md2html(markdown, CFG.markdown);
}

/**
 * @param {PageData} pageData
 * @returns {Promise<String>}
 */
export async function getPage(pageData) {
  let depth = (pageData.PAGE_PATH || '').split('/').length - 1;
  let content = pageData.CONTENT ?? await renderMarkdown(pageData);

  return renderPage({
    TITLE: pageData.TITLE,
    BASE_PATH: pageData.BASE_PATH || '../'.repeat(depth) || './',
    HEAD_CONTENT: /*html*/ `<link rel="icon" type="image/svg+xml" href="./logo/index.svg">`,
    CSS_PATH: pageData.CSS_PATH || 'css/index.css',
    JS_PATH: pageData.JS_PATH || 'js/index.js',
    HEADER_CONTENT: /*html*/ `<img src="./logo/index.svg" width="40" height="40" alt="JSDA"> ${pageData.HEADER_CONTENT}`,
    CONTENT: /*html*/ `<article>${content}</article><side-panel></side-panel>`,
  });
}
