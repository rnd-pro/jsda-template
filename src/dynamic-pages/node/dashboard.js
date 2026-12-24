import { escapeMarkup } from 'jsda-kit/iso/escapeMarkup.js';
import { readNotes } from '../../static-pages/notes/notes.js';
import { formatDate, renderNoteInfo } from '../../static-pages/notes/renderNote.js';
import { renderMarkdown } from '../../static-pages/renderMarkdown.js';
import { SITE_URL } from '../../static-pages/siteUrl.js';

/** @typedef {import('../../static-pages/notes/notes.js').Note} Note */

const ALL_NOTES_LINK = /*html*/ `<a href="/dashboard/">All notes</a>`;

/**
 * @param {Note} note
 * @returns {String}
 */
function getStatus(note) {
  return note.isDraft ? 'Draft' : 'Published';
}

/**
 * @param {String} name
 * @param {String} value
 * @returns {String}
 */
function getHref(name, value) {
  return `/dashboard/?${name}=${encodeURIComponent(value)}`;
}

/**
 * @param {Note} note
 * @returns {Promise<String>}
 */
async function renderNote(note) {
  return /*html*/ `
<h1>${escapeMarkup(note.title)}</h1>
<p>${renderNoteInfo(note)} <small>${getStatus(note)}</small></p>
${await renderMarkdown(note.markdown, getHref('note', note.id), SITE_URL + note.path)}
<p>${ALL_NOTES_LINK}</p>
`;
}

/**
 * @param {Note[]} notes
 * @param {String | null} currentTag
 * @returns {String}
 */
function renderTags(notes, currentTag) {
  let tags = [...new Set(notes.flatMap((note) => note.tags))].sort();
  let renderLink = (href, text, isCurrent) => /*html*/ `<a href="${href}"${isCurrent ? ' aria-current="page"' : ''}>${escapeMarkup(text)}</a>`;
  return /*html*/ `
<nav class="toolbar" aria-label="Tags">
  ${renderLink('/dashboard/', 'All', !currentTag)}
  ${tags.map((tag) => renderLink(getHref('tag', tag), '#' + tag, tag === currentTag)).join('')}
</nav>
`;
}

/**
 * @param {Note[]} notes
 * @returns {String}
 */
function renderList(notes) {
  let items = notes.map((note) => ({
    title: note.title,
    href: getHref('note', note.id),
    summary: note.summary,
    date: note.date,
    dateText: formatDate(note.date),
    tagText: note.tags.map((tag) => '#' + tag).join(' '),
    status: getStatus(note),
  }));
  return /*html*/ `<note-list notes="${encodeURIComponent(JSON.stringify(items))}"></note-list>`;
}

/**
 * Private part of the dashboard page
 * @param {String} url
 * @returns {Promise<String>}
 */
export async function renderDashboard(url) {
  let params = new URL(url, 'http://localhost').searchParams;
  let notes = readNotes(true);

  let noteId = params.get('note');
  if (noteId) {
    let note = notes.find(({ id }) => id === noteId);
    return note ? renderNote(note) : /*html*/ `<h1>Not found</h1><p>There is no such note.</p><p>${ALL_NOTES_LINK}</p>`;
  }

  let tag = params.get('tag');
  let shown = tag ? notes.filter((note) => note.tags.includes(tag)) : notes;
  let drafts = notes.filter((note) => note.isDraft).length;
  return /*html*/ `
<h1>Notes</h1>
<p>Published: ${notes.length - drafts}, drafts: ${drafts}</p>
${notes.length ? renderTags(notes, tag) : ''}
${shown.length ? renderList(shown) : '<p>No notes found.</p>'}
<h2>Server</h2>
<server-info></server-info>
`;
}
