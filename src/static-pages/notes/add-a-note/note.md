---
title: Add a note
date: 2026-12-20
summary: Copy a folder, edit one Markdown file, and the lists update themselves.
tags: guide
---

1. Copy any folder in `src/static-pages/notes/`. The folder name becomes the address of the note.
2. Change the text and the fields at the top of `note.md`:

```md
---
title: My note
date: 2026-12-24
summary: One sentence for the list and the feed.
tags: first, second
---

Text of the note.
```

The two JavaScript files in the folder stay as they are. While `npm run dev` is running, the site is rebuilt after you save the file.

To keep a draft out of the site, start its folder name with `exclude-`.

The title, date and summary are required. The build stops with an error that names the file and the missing field.
