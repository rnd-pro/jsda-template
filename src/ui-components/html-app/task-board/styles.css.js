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

  .task-row {
    padding-block: var(--gap-mid);
    border-bottom: 1px solid currentColor;
  }
}
`;
