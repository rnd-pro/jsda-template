import fs from 'node:fs';
import { randomUUID } from 'node:crypto';
import { renderServerTaskBoard, SAMPLE_TASKS } from '../../ui-components/html-app/task-board/renderTaskBoard.js';

/**
 * @typedef {import('../../ui-components/html-app/task-board/renderTaskBoard.js').Task} Task
 * @typedef {import('../../ui-components/html-app/task-board/renderTaskBoard.js').TaskPageData} TaskPageData
 */

const DATA_FOLDER = new URL('../../../data/', import.meta.url);
const TASKS_FILE = new URL('tasks.json', DATA_FOLDER);
const NEW_TASKS_FILE = new URL('tasks.new.json', DATA_FOLDER);

/** @returns {TaskPageData} The last save. `page` is the page that made it */
function readTasks() {
  if (!fs.existsSync(TASKS_FILE)) {
    return {
      tasks: SAMPLE_TASKS,
      version: '',
      page: '',
    };
  }
  return JSON.parse(fs.readFileSync(TASKS_FILE, 'utf8'));
}

/** @param {TaskPageData} data */
function saveTasks(data) {
  fs.mkdirSync(DATA_FOLDER, {
    recursive: true,
  });
  // An interrupted write leaves the previous file as it is
  fs.writeFileSync(NEW_TASKS_FILE, JSON.stringify(data, null, 2));
  fs.renameSync(NEW_TASKS_FILE, TASKS_FILE);
}

/** @returns {TaskPageData} */
function getPageData() {
  let { tasks, version } = readTasks();
  return {
    tasks,
    version,
    page: randomUUID(),
  };
}

/**
 * @param {any} value
 * @returns {Boolean}
 */
function isText(value) {
  return typeof value === 'string' && value !== '';
}

/**
 * Keeps only the known fields
 * @param {any} tasks
 * @returns {Task[] | null} Nothing when the data is wrong
 */
function parseTasks(tasks) {
  if (!Array.isArray(tasks)) return null;
  let isValid = tasks.every((task) => isText(task?.id) && isText(task.title) && typeof task.done === 'boolean');
  if (!isValid || new Set(tasks.map(({ id }) => id)).size !== tasks.length) return null;
  return tasks.map(({ id, title, done }) => ({
    id,
    title,
    done,
  }));
}

/**
 * Browsers add the Origin header to every request that changes data
 * @param {Request} request
 * @returns {Boolean}
 */
function isOwnOrigin(request) {
  let origin = request.headers.get('origin');
  return URL.canParse(origin) && new URL(origin).host === new URL(request.url).host;
}

/**
 * @param {Number} status
 * @param {HeadersInit} [headers]
 * @returns {Response}
 */
function getEmptyResponse(status, headers) {
  return new Response(null, {
    status,
    headers,
  });
}

/**
 * Private part of the tasks page
 * @returns {String}
 */
export function renderTasks() {
  return renderServerTaskBoard(getPageData());
}

/**
 * GET returns the tasks, PUT replaces them
 * @param {Request} request
 * @param {Boolean} hasAccess
 * @returns {Promise<Response>}
 */
export async function answerTasksRequest(request, hasAccess) {
  if (!hasAccess) return getEmptyResponse(401);
  if (request.method === 'GET') return Response.json(getPageData());
  if (request.method !== 'PUT') {
    return getEmptyResponse(405, {
      Allow: 'GET, PUT',
    });
  }
  if (!isOwnOrigin(request)) return getEmptyResponse(403);

  let data = await request.json().catch(() => null);
  let tasks = parseTasks(data?.tasks);
  if (!tasks || !isText(data.page)) return getEmptyResponse(400);

  // No waiting from here to the end, so another save cannot get in between
  let saved = readTasks();
  // A page does not get the version of its own save, but its next save is not a conflict
  if (data.version !== saved.version && data.page !== saved.page) return getEmptyResponse(409);
  saveTasks({
    tasks,
    version: randomUUID(),
    page: data.page,
  });
  return getEmptyResponse(204);
}
