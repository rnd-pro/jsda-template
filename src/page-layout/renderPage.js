import fs from 'node:fs';
import { applyData } from 'jsda-kit/iso/applyData.js';
import IMPORTMAP from 'jsda-kit/node/importmap.js';
import ICONS_LINK from '../icons/link.html.js';

const template = fs.readFileSync(new URL('./page.tpl.html', import.meta.url), 'utf8');

/**
 * @typedef {Object} PageLayoutData
 * @property {String} TITLE
 * @property {String} BASE_PATH
 * @property {String} CSS_PATH
 * @property {String} JS_PATH
 * @property {String} HEADER_CONTENT
 * @property {String} CONTENT Trusted application HTML
 * @property {String} [HEAD_CONTENT]
 * @property {String} [FOOTER_CONTENT]
 */

/**
 * Page document shared by the static site and the dynamic app
 * @param {PageLayoutData} data
 * @returns {String}
 */
export function renderPage(data) {
  return applyData(template, {
    IMPORTMAP,
    ICONS_LINK,
    HEAD_CONTENT: '',
    FOOTER_CONTENT: `JSDA Template &copy; ${new Date().getFullYear()}`,
    ...data,
  });
}
