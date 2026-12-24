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
    // Server rendering escapes these characters inside scripts too, which would change the data
    ROUTES: JSON.stringify({ routes }).replace(/[<>&]/g, (char) => '\\u00' + char.charCodeAt(0).toString(16)),
  }),
});
