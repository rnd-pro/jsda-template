import { icon } from '../../../icons/icon.js';

const PAGES = {
  '/dashboard/': 'Notes',
  '/dashboard/tasks/': 'Tasks',
};

/**
 * @param {keyof typeof PAGES} currentPath
 * @returns {String}
 */
export function renderDashboardHeader(currentPath) {
  let links = Object.entries(PAGES).map(([path, title]) => {
    return /*html*/ `<a href="${path}"${path === currentPath ? ' aria-current="page"' : ''}>${title}</a>`;
  });
  return /*html*/ `${icon('dashboard')} Dashboard <nav aria-label="Dashboard">${links.join('')}</nav><logout-button></logout-button>`;
}
