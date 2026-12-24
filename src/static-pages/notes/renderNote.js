import { escapeMarkup } from 'jsda-kit/iso/escapeMarkup.js';
import { getPage } from '../getPage.js';
import { renderMarkdown } from '../renderMarkdown.js';
import { getNote } from './notes.js';

export const FEED_LINK = /*html*/ `<link rel="alternate" type="application/rss+xml" title="Notes" href="./notes/index.xml">`;

/**
 * Date and tags of a note
 * @param {import('./notes.js').Note} note
 * @returns {String}
 */
export function renderNoteInfo(note) {
  let date = new Date(note.date).toLocaleDateString('en', {
    dateStyle: 'long',
    timeZone: 'UTC',
  });
  return /*html*/ `<small><time datetime="${note.date}">${date}</time>${note.tags.map((tag) => ' #' + escapeMarkup(tag)).join('')}</small>`;
}

/**
 * Complete page of a note
 * @param {String} moduleUrl
 * @returns {Promise<String>}
 */
export async function getNotePage(moduleUrl) {
  let note = getNote(moduleUrl);
  let title = escapeMarkup(note.title);
  return getPage({
    PAGE_PATH: note.path,
    TITLE: title,
    HEADER_CONTENT: 'JSDA Stack Reference: Notes',
    HEAD_CONTENT: FEED_LINK,
    CONTENT: /*html*/ `
<h1>${title}</h1>
<p>${renderNoteInfo(note)}</p>
${await renderMarkdown(note.markdown, note.path)}
<p><a href="./notes/">All notes</a></p>
`,
  });
}

/**
 * HTML fragment of a note, for loading into another page
 * @param {String} moduleUrl
 * @returns {Promise<String>}
 */
export async function getNoteFragment(moduleUrl) {
  let note = getNote(moduleUrl);
  return /*html*/ `
<h2>${escapeMarkup(note.title)}</h2>
<p>${renderNoteInfo(note)}</p>
${await renderMarkdown(note.markdown)}
`;
}
