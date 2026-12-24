import fs from 'node:fs';
import { renderPage } from '../page-layout/renderPage.js';
import { renderMarkdown } from './renderMarkdown.js';

/**
 * @typedef {Object} PageData
 * @property {String} TITLE
 * @property {String} HEADER_CONTENT
 * @property {String} [PAGE_PATH] Page folder from the site root, for example `pages/cit/`
 * @property {String} [BASE_PATH]
 * @property {String} [HEAD_CONTENT]
 * @property {String} [CSS_PATH]
 * @property {String} [JS_PATH]
 * @property {String} [CONTENT] Trusted application HTML, used instead of Markdown
 * @property {String} [MD_PATH]
 * @property {String} [MD_SOURCE_URL] Online folder of the Markdown file, where its relative links lead
 */

/**
 * @param {PageData} pageData
 * @returns {Promise<String>}
 */
export async function getPage(pageData) {
  let depth = (pageData.PAGE_PATH || '').split('/').length - 1;
  let content = pageData.CONTENT
    ?? await renderMarkdown(fs.readFileSync(pageData.MD_PATH, 'utf8'), pageData.PAGE_PATH, pageData.MD_SOURCE_URL);

  return renderPage({
    TITLE: pageData.TITLE,
    BASE_PATH: pageData.BASE_PATH || '../'.repeat(depth) || './',
    HEAD_CONTENT: /*html*/ `<link rel="icon" type="image/svg+xml" href="./logo/index.svg">${pageData.HEAD_CONTENT || ''}`,
    CSS_PATH: pageData.CSS_PATH || 'css/index.css',
    JS_PATH: pageData.JS_PATH || 'js/index.js',
    HEADER_CONTENT: /*html*/ `<img src="./logo/index.svg" width="40" height="40" alt="JSDA"> ${pageData.HEADER_CONTENT}`,
    CONTENT: /*html*/ `<article>${content}</article><side-panel></side-panel>`,
  });
}
