import app from '../../../common-styles/app.css.js';

export default /*css*/ `
${app}

.task-board {
  .task-title {
    display: grid;
    flex: 1 1 220px;
    gap: var(--gap-mid);
  }

  .task-done {
    align-self: center;
  }

  .task-list {
    list-style: none;
    padding: 0;
  }

  fieldset:has(> button) {
    display: contents;
  }

  dialog[open] {
    position: static;
    width: auto;
    margin-block: var(--gap-max);
    padding: var(--gap-max);
    background: none;
    color: inherit;
    border: var(--gap-min) solid currentColor;

    .toolbar {
      margin-bottom: 0;
    }
  }

  .task-row {
    padding-block: var(--gap-mid);
    border-bottom: 1px solid currentColor;
  }
}
`;
