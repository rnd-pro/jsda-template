import fs from 'node:fs';

/**
 * @typedef {Object} Note
 * @property {String} id Name of the note folder
 * @property {String} path Page folder from the site root
 * @property {String} title
 * @property {String} date Publication date, for example `2026-12-24`
 * @property {String} summary
 * @property {String[]} tags
 * @property {Boolean} isDraft
 * @property {String} markdown Text without the header fields
 */

/**
 * The note file starts with `name: value` lines between two `---` lines
 * @param {String} id
 * @returns {Note}
 */
function readNote(id) {
  let source = fs.readFileSync(new URL(`./${id}/note.md`, import.meta.url), 'utf8');
  let [, header, markdown] = source.match(/^---\r?\n(.*?)\r?\n---\r?\n(.*)$/s) || [];
  let fields = Object.fromEntries((header || '').split(/\r?\n/).map((line) => {
    let [name, ...value] = line.split(':');
    return [name.trim(), value.join(':').trim()];
  }));
  for (let name of ['title', 'date', 'summary']) {
    if (!fields[name]) throw new Error(`notes/${id}/note.md: the "${name}" field is missing`);
  }
  return {
    id,
    path: `notes/${encodeURIComponent(id)}/`,
    title: fields.title,
    date: fields.date,
    summary: fields.summary,
    tags: (fields.tags || '').split(',').map((tag) => tag.trim()).filter(Boolean),
    isDraft: id.startsWith('exclude-'),
    markdown,
  };
}

/**
 * Newest first
 * @param {Boolean} [withDrafts] Drafts are the `exclude-*` folders, which the build skips
 * @returns {Note[]}
 */
export function readNotes(withDrafts = false) {
  let skippedFolders = withDrafts ? /^copy-/ : /^(copy|exclude)-/;
  return fs.readdirSync(new URL('./', import.meta.url), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !skippedFolders.test(entry.name))
    .map((entry) => readNote(entry.name))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const notes = readNotes();

/**
 * @param {String} moduleUrl `import.meta.url` of a file in the note folder
 * @returns {Note}
 */
export function getNote(moduleUrl) {
  let id = new URL('./', moduleUrl).pathname.split('/').at(-2);
  return notes.find((note) => note.id === decodeURIComponent(id));
}
