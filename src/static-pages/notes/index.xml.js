import { escapeMarkup } from 'jsda-kit/iso/escapeMarkup.js';
import { SITE_URL } from '../siteUrl.js';
import { notes } from './notes.js';

let items = notes.map((note) => /*html*/ `
    <item>
      <title>${escapeMarkup(note.title)}</title>
      <link>${SITE_URL + note.path}</link>
      <guid>${SITE_URL + note.path}</guid>
      <pubDate>${new Date(note.date).toUTCString()}</pubDate>
      <description>${escapeMarkup(note.summary)}</description>${note.tags.map((tag) => `
      <category>${escapeMarkup(tag)}</category>`).join('')}
    </item>`).join('');

export default /*html*/ `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Notes</title>
    <link>${SITE_URL}notes/</link>
    <description>Notes from the JSDA template</description>
    <atom:link href="${SITE_URL}notes/index.xml" rel="self" type="application/rss+xml"/>${items}
  </channel>
</rss>
`;
