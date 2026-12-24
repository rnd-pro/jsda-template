import { notes } from '../notes/notes.js';
import { formatDate } from '../notes/renderNote.js';

const VIEWS = {
  notes: {
    title: 'Notes',
    src: 'notes-app/views/notes.html',
    href: '?notes',
    default: true,
  },
  favorites: {
    title: 'Favorites',
    src: 'notes-app/views/favorites.html',
    href: '?favorites',
  },
  settings: {
    title: 'Settings',
    src: 'notes-app/views/settings.html',
    href: '?settings',
  },
  'not-found': {
    title: 'Not found',
    src: 'notes-app/views/not-found.html',
    href: '?not-found',
    error: true,
  },
};

/** Notes with the fields that the HTML of the app binds to */
export const appNotes = notes.map((note) => {
  if (Object.hasOwn(VIEWS, note.id)) {
    throw new Error(`notes/${note.id}: this folder name is used by a view of the notes app`);
  }
  let match = {
    id: note.id,
  };
  return {
    id: note.id,
    title: note.title,
    src: note.path + 'note.html',
    href: '?' + encodeURIComponent(note.id),
    page: note.path,
    summary: note.summary,
    date: note.date,
    dateText: formatDate(note.date),
    tagText: note.tags.map((tag) => '#' + tag).join(' '),
    match,
    favorite: {
      id: note.id,
      match,
    },
  };
});

/** Every note has its own route. The app finds the open note by the fields of the route */
export const routes = {
  ...VIEWS,
  ...Object.fromEntries(appNotes.map(({ id, title, src, href }) => [
    id,
    {
      id,
      title,
      src,
      href,
    },
  ])),
};
