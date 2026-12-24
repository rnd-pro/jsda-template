import styles from '../css/index.css.js';
import app from '../../common-styles/app.css.js';

export default /*css*/ `
${styles}
${app}

:root {
  color-scheme: light;
  --clr-light: #eee;
  --clr-dark: #212121;
  --clr-1: light-dark(var(--clr-light), var(--clr-dark));
  --clr-2: light-dark(var(--clr-dark), var(--clr-light));

  &:has([data-theme="dark"]) {
    color-scheme: dark;
  }

  &:has([data-theme="system"]) {
    color-scheme: light dark;
  }

  &:has([data-palette="paper"]) {
    --clr-light: #f5ecd9;
    --clr-dark: #35281e;
  }
}

.notes-app {
  button, select, [type="search"] {
    background-color: var(--clr-1);
    color: var(--clr-2);
    border: 1px solid currentColor;
  }

  [role="alert"], note-actions .toolbar {
    align-items: center;
  }

  nav[data-route="notes"] a[href="?notes"],
  nav[data-route="favorites"] a[href="?favorites"],
  nav[data-route="settings"] a[href="?settings"] {
    background-color: var(--clr-2);
    color: var(--clr-1);
  }

  [data-summaries="false"] note-item p {
    display: none;
  }
}
`;
