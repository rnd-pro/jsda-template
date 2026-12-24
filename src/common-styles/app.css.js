import zigzag from './zigzag.css.js';

/** Navigation and lists of the application examples */
export default /*css*/ `
.app {
  /* A context with "sync" is rendered on the server and can be read without JavaScript */
  sym-context:not(:defined, [sync]) {
    display: none;
  }

  .toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    gap: var(--gap-mid);
    margin-block: var(--gap-max);

    &:has(fieldset) {
      row-gap: var(--gap-max);
    }
  }

  /* Tabs. The current one covers the line under the row */
  nav {
    display: flex;
    gap: var(--gap-mid);
    margin-block: var(--gap-max);
    overflow-x: auto;
    scrollbar-width: none;
    background: linear-gradient(var(--clr-2) 0 100%) bottom / 100% var(--gap-min) no-repeat;

    a {
      display: inline-flex;
      flex: none;
      align-items: center;
      height: var(--ui-size);
      padding-inline: var(--gap-mid);
      border: var(--gap-min) solid transparent;
      border-bottom: none;
      font-weight: normal;
      text-decoration: none;

      &[aria-current="page"] {
        background-color: var(--clr-1);
        border-color: var(--clr-2);
      }

      /* The row cuts off an outline outside of a tab */
      &:focus-visible {
        outline-offset: calc(var(--gap-min) * -3);
      }
    }
  }

  note-item {
    display: grid;
    justify-items: start;
    gap: var(--gap-mid);
    padding-top: var(--gap-max);

    p {
      margin: 0;
    }

    &::after {
      ${zigzag}
      width: 100%;
      margin-top: var(--gap-mid);
      content: "";
    }

    &:last-of-type::after {
      display: none;
    }
  }
}
`;
