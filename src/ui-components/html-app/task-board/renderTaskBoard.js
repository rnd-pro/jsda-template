import fs from 'node:fs';
import { applyData } from 'jsda-kit/iso/applyData.js';

/**
 * @typedef {Object} Task
 * @property {String} id
 * @property {String} title
 * @property {Boolean} done
 */

/**
 * @typedef {Object} TaskPageData
 * @property {Task[]} tasks
 * @property {String} version Changes with every save on the server
 * @property {String} page ID of the opened page
 */

let readTemplate = (name) => fs.readFileSync(new URL(name, import.meta.url), 'utf8');

const BOARD = readTemplate('./template.html');
const SAVE_IN_BROWSER = readTemplate('./save-in-browser.html');
const SAVE_ON_SERVER = readTemplate('./save-on-server.html');

/** @type {Task[]} */
export const SAMPLE_TASKS = [
  {
    id: 'explore',
    title: 'Explore the HTML-app starter',
    done: false,
  },
  {
    id: 'customize',
    title: 'Customize this template',
    done: false,
  },
];

const BOARD_STATE = {
  tasks: SAMPLE_TASKS,
  // True when the list is already rendered on the server
  hydrate: false,
  draft: {
    title: '',
    done: false,
  },
  query: '',
  filter: {},
  allFilter: {},
  activeFilter: {
    done: false,
  },
  completedFilter: {
    done: true,
  },
  sort: {
    field: 'added',
    direction: 'asc',
  },
  addedOrder: {
    field: 'added',
    direction: 'asc',
  },
  titleOrder: {
    field: 'title',
    direction: 'asc',
  },
  titleReverse: {
    field: 'title',
    direction: 'desc',
  },
  shown: 0,
  total: 0,
};

/**
 * JSON for a script element. Text in the data cannot close the element, and `applyData` cannot change it
 * @param {Object} data
 * @returns {String}
 */
function toScriptJson(data) {
  return JSON.stringify(data)
    .replaceAll('<', '\\u003c')
    .replaceAll('$', '\\u0024')
    .replaceAll('{[', '{\\u005b');
}

/**
 * The board of the static and dynamic HTML-app pages. Tasks stay in the browser
 * @returns {String}
 */
export function renderBrowserTaskBoard() {
  return /*html*/ `
<h1>HTML-app task board</h1>
<p>Create, edit and filter tasks using HTML and JSON. Save keeps the task list in this browser for your next visit.</p>
${applyData(BOARD, {
  CONTEXT: 'storage-key="jsda-template-tasks" storage-keys="tasks"',
  STATE: toScriptJson(BOARD_STATE),
  SAVING: SAVE_IN_BROWSER,
})}
<noscript><p>Enable JavaScript to use the task board.</p></noscript>
<p>The task board runs in the browser; the existing component examples demonstrate server rendering.
  Read the <a href="https://github.com/symbiotejs/symbiote.js/blob/main/html-app/README.md">HTML-app guide</a>
  to add JSON sources, imported HTML fragments or routing.</p>
`;
}

/**
 * The board of the dashboard. Tasks come with the page and are saved on the server
 * @param {TaskPageData} data
 * @returns {String}
 */
export function renderServerTaskBoard(data) {
  return /*html*/ `
${applyData(BOARD, {
  CONTEXT: 'src="/api/tasks/" sync="/api/tasks/" sync-keys="tasks,version,page"',
  STATE: toScriptJson({
    ...BOARD_STATE,
    ...data,
    hydrate: true,
    shown: data.tasks.length,
    total: data.tasks.length,
  }),
  SAVING: SAVE_ON_SERVER,
})}
<noscript><p>Enable JavaScript to change the tasks.</p></noscript>
`;
}
