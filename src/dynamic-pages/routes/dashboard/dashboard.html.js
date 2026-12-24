import { getPage } from '../../getPage.js';
import { icon } from '../../../icons/icon.js';

export const ssrImports = [
  './src/ui-components/server-only/server-info/logic.js',
];

// This file also opens by its own address without the login, so it has no private data.
// The server fills DASHBOARD after the login, see getDataFn in ../../node/handlers.js
export default getPage({
  TITLE: 'Dashboard',
  CSS_PATH: 'routes/dashboard/dashboard.css.js',
  JS_PATH: 'routes/dashboard/index.js',
  HEADER_CONTENT: /*html*/ `${icon('dashboard')} Dashboard<logout-button></logout-button>`,
  CONTENT: /*html*/ `<article class="app">{[DASHBOARD]}</article>`,
});
