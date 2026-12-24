import styles from '../css/index.css.js';
import app from '../../common-styles/app.css.js';

export default /*css*/ `
${styles}
${app}

.notes-app {
  [role="alert"], note-actions .toolbar {
    align-items: center;
  }

  nav[data-route="notes"] a[href="?notes"],
  nav[data-route="favorites"] a[href="?favorites"],
  nav[data-route="settings"] a[href="?settings"] {
    background-color: var(--clr-1);
    border-color: var(--clr-2);
  }

  /* Every favorite note is in its own container */
  favorite-item:not(:last-of-type) note-item::after {
    display: block;
  }

  [data-summaries="false"] note-item p {
    display: none;
  }
}
`;
