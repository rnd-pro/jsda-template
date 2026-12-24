import styles from '../css/index.css.js';
import htmlApp from '../../ui-components/html-app/styles.css.js';

export default /*css*/ `
${styles}
${htmlApp}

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

  &:has([data-palette="ink"]) {
    --clr-light: #e4ecf5;
    --clr-dark: #14263b;
  }
}

.notes-app {
  accent-color: var(--clr-2);

  button, select, [type="search"] {
    background-color: var(--clr-1);
    color: var(--clr-2);
    border: 1px solid currentColor;
  }

  [role="alert"], note-actions .toolbar {
    align-items: center;
  }

  nav a {
    padding: var(--gap-mid);
    border: var(--gap-min) solid currentColor;
    text-decoration: none;
  }

  nav[data-route="notes"] a[href="?notes"],
  nav[data-route="favorites"] a[href="?favorites"],
  nav[data-route="settings"] a[href="?settings"] {
    background-color: var(--clr-2);
    color: var(--clr-1);
  }

  note-item {
    display: grid;
    justify-items: start;
    gap: var(--gap-mid);
    padding-block: var(--gap-max);
    border-bottom: 1px solid currentColor;

    p {
      margin: 0;
    }
  }

  [data-summaries="false"] note-item p {
    display: none;
  }
}
`;
