import { getPage } from '../../getPage.js';
import { renderBrowserTaskBoard } from '../../../ui-components/html-app/task-board/renderTaskBoard.js';

export default await getPage({
  PAGE_PATH: 'pages/html-app/',
  TITLE: 'Symbiote HTML-app Starter',
  HEADER_CONTENT: 'JSDA Stack Reference: HTML-app',
  CSS_PATH: 'pages/html-app/index.css',
  JS_PATH: 'pages/html-app/index.js',
  CONTENT: renderBrowserTaskBoard(),
});
