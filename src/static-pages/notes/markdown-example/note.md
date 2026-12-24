---
title: Markdown example
date: 2026-12-15
summary: Headings, code, tables, quotes and links in a note.
tags: guide, markdown
---

## Code

Code blocks are highlighted during the build, so the page loads no script for them.

```css
article {
  max-width: var(--col-w);
}
```

## Table

| Field | Required |
|---|---|
| `title` | yes |
| `date` | yes |
| `summary` | yes |
| `tags` | no |

## Quote

> The styles come from `src/common-styles/`, like on all other pages.

## Links

- A heading on this page: [Code](#code)
- A file next to the note: [HTML fragment](./note.html)
- Another site: [Markdown Guide](https://www.markdownguide.org/)
