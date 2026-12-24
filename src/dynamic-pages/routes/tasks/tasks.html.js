import { getPage } from '../../getPage.js';
import { renderDashboardHeader } from '../dashboard/header.js';

export const ssrImports = [
  './node_modules/@symbiotejs/symbiote/html-app/index.js',
];

// The server fills TASKS after the login, see getDataFn in ../../node/handlers.js
export default getPage({
  TITLE: 'Tasks',
  CSS_PATH: 'routes/tasks/tasks.css.js',
  JS_PATH: 'routes/tasks/index.js',
  HEADER_CONTENT: renderDashboardHeader('/dashboard/tasks/'),
  CONTENT: /*html*/ `<article><h1>Tasks</h1>{[TASKS]}</article>`,
});
