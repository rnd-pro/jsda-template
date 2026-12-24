import fs from 'node:fs';
import { applyData } from 'jsda-kit/iso/applyData.js';
import { getPage } from './getPage.js';
import { routes } from './notes-app/appData.js';

let app = fs.readFileSync(new URL('./notes-app/app.html', import.meta.url), 'utf8');

export default await getPage({
  TITLE: 'Notes app',
  HEADER_CONTENT: 'JSDA Stack Reference: Notes app',
  CSS_PATH: 'notes-app/index.css',
  JS_PATH: 'notes-app/index.js',
  CONTENT: applyData(app, {
    ROUTES: JSON.stringify({ routes }).replaceAll('<', '\\u003c'),
  }),
});
