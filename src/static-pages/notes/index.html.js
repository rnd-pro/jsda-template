import { escapeMarkup } from 'jsda-kit/iso/escapeMarkup.js';
import { getPage } from '../getPage.js';
import { notes } from './notes.js';
import { FEED_LINK, renderNoteInfo } from './renderNote.js';

let list = notes.map((note) => /*html*/ `
<li>
  <a href="./${note.path}">${escapeMarkup(note.title)}</a>
  <p>${escapeMarkup(note.summary)}</p>
  ${renderNoteInfo(note)}
</li>
`).join('');

export default await getPage({
  PAGE_PATH: 'notes/',
  TITLE: 'Notes',
  HEADER_CONTENT: 'JSDA Stack Reference: Notes',
  HEAD_CONTENT: FEED_LINK,
  CONTENT: /*html*/ `
<h1>Notes</h1>
<ul>${list}</ul>
<p>The same notes as data: <a href="./notes/index.json">JSON</a>, <a href="./notes/index.xml">RSS feed</a></p>
`,
});
