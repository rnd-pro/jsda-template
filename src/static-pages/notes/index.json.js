import { notes } from './notes.js';

export default JSON.stringify({
  notes: notes.map(({ markdown, isDraft, ...note }) => note),
});
