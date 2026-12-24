import { renderPage } from '../page-layout/renderPage.js';

/**
 * @param {Partial<import('../page-layout/renderPage.js').PageLayoutData>
 *   & Pick<import('../page-layout/renderPage.js').PageLayoutData, 'TITLE' | 'HEADER_CONTENT' | 'CONTENT'>} pageData
 * @returns {String}
 */
export function getPage(pageData) {
  return renderPage({
    BASE_PATH: '/',
    CSS_PATH: 'css/index.css.js',
    JS_PATH: 'js/index.js',
    ...pageData,
  });
}
