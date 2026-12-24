import { ACCESS_COOKIE } from '../../ui-components/universal/login-widget/accessCookie.js';
import { answerTasksRequest, renderTasks } from './tasks.js';

let accessToken = '';
// A variable specifier keeps type checks independent of the optional, gitignored secrets file
let accessTokenPath = '../../../secrets/access.js';

try {
  accessToken = (await import(accessTokenPath)).default;
} catch (e) {
  // A new clone has no secrets yet, and the login page explains how to add them
  if (e.code !== 'ERR_MODULE_NOT_FOUND') console.warn('Cannot read secrets/access.js:', e.message);
}

/**
 * @param {Pick<import('http').IncomingHttpHeaders, 'cookie'>} headers
 * @returns {Boolean}
 */
function isLoggedIn(headers) {
  let cookie = ACCESS_COOKIE + '=' + encodeURIComponent(accessToken);
  return !!accessToken && !!headers.cookie?.split('; ').includes(cookie);
}

/**
 * @param {import('http').IncomingHttpHeaders} headers
 * @returns {String}
 */
function getLoginMessage(headers) {
  if (!accessToken) return 'Login is not set up. Add your access token to secrets/access.js and restart the server.';
  let hasWrongToken = headers.cookie?.includes(ACCESS_COOKIE + '=') && !isLoggedIn(headers);
  return hasWrongToken ? 'Wrong access token.' : '';
}

/**
 * Data for the `{[KEY]}` tokens of the requested page
 * @param {String} route
 * @param {String} url
 * @param {import('http').IncomingHttpHeaders} headers
 * @returns {Promise<Object<string, string>>}
 */
export async function getDataFn(route, url, headers) {
  let dashboard = '';
  if (route === '/dashboard/' && isLoggedIn(headers)) {
    // Loaded on request, because it uses the project configuration, which itself loads this file
    let { renderDashboard } = await import('./dashboard.js');
    dashboard = await renderDashboard(url);
  }
  return {
    LOGIN_MESSAGE: getLoginMessage(headers),
    DASHBOARD: dashboard,
    TASKS: route === '/dashboard/tasks/' && isLoggedIn(headers) ? renderTasks() : '',
  };
}

/**
 * Called for the addresses from routes.js. An empty string keeps the requested route
 * @param {String} url
 * @param {import('http').IncomingHttpHeaders} headers
 * @returns {Promise<String>}
 */
export async function getRouteFn(url, headers) {
  let isDashboard = /^\/dashboard(\/|$)/.test(url.split('?')[0]);
  return isDashboard && !isLoggedIn(headers) ? '/login/' : '';
}

/**
 * Called for every request. Without a returned response, the server continues with files and routes
 * @param {Request} request
 * @returns {Promise<Response | void>}
 */
export async function getResponseFn(request) {
  if (new URL(request.url).pathname === '/api/tasks/') {
    return answerTasksRequest(request, isLoggedIn({
      cookie: request.headers.get('cookie') || '',
    }));
  }
}
