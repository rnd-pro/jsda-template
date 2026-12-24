import fs from 'node:fs';
import { getPage } from '../../getPage.js';

let taskBoard = fs.readFileSync(new URL('../../../ui-components/html-app/task-board/template.html', import.meta.url), 'utf8');

export default getPage({
  TITLE: 'Symbiote HTML-app Starter',
  CSS_PATH: 'routes/html-app/index.css.js',
  JS_PATH: 'routes/html-app/index.js',
  HEADER_CONTENT: 'JSDA Stack Reference: HTML-app',
  CONTENT: /*html*/ `<article>${taskBoard}</article>`,
});
