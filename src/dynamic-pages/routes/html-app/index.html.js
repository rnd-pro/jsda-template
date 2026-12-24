import { getPage } from '../../getPage.js';
import { renderBrowserTaskBoard } from '../../../ui-components/html-app/task-board/renderTaskBoard.js';

export default getPage({
  TITLE: 'Symbiote HTML-app Starter',
  CSS_PATH: 'routes/html-app/index.css.js',
  JS_PATH: 'routes/html-app/index.js',
  HEADER_CONTENT: 'JSDA Stack Reference: HTML-app',
  CONTENT: /*html*/ `<article>${renderBrowserTaskBoard()}</article>`,
});
