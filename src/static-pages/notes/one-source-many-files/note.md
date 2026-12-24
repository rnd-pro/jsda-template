---
title: One source, many files
date: 2026-12-24
summary: How one folder of Markdown files becomes pages, a JSON file and an RSS feed.
tags: jsda, data
---

Every note is a folder with a `note.md` file. The module `src/static-pages/notes/notes.js` reads all of them once and exports an ordinary array. The other files only turn this array into text:

- `index.html.js` makes the list of notes
- `index.json.js` makes the same list as data
- `index.xml.js` makes the RSS feed
- `one-source-many-files/index.html.js` makes this page
- `one-source-many-files/note.html.js` makes an HTML fragment of this note, without the page around it

A JSDA module exports a string, so there is no special API for feeds or data files. This is the whole JSON file:

```js
import { notes } from './notes.js';

export default JSON.stringify({
  notes: notes.map(({ markdown, ...note }) => note),
});
```

To start with your own texts, see [how to add a note](../add-a-note/).
