import app from '../../../common-styles/app.css.js';
import zigzag from '../../../common-styles/zigzag.css.js';

export default /*css*/ `
${app}

.task-board {
  .task-title {
    flex: 1 1 220px;
  }

  .task-list {
    list-style: none;
    padding: 0;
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
    margin-block: 0;
    padding-top: var(--gap-max);

    &::after {
      ${zigzag}
      flex-basis: 100%;
      margin-top: var(--gap-mid);
      content: "";
    }
  }

  starter-task:last-of-type .task-row::after {
    display: none;
  }
}
`;
