/** Controls, navigation and lists of the application examples */
export default /*css*/ `
.app {
  accent-color: var(--clr-2);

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
  }

  label:has(> [type="search"], > select) {
    display: grid;
    gap: var(--gap-mid);
  }

  input:not([type="checkbox"], [type="radio"]), select, button {
    min-height: var(--ui-size);
    padding-inline: var(--gap-mid);
    font: inherit;
    max-width: 100%;
    min-width: 0;
  }

  fieldset {
    margin: 0;
  }

  nav a {
    padding: var(--gap-mid);
    border: var(--gap-min) solid currentColor;
    text-decoration: none;

    &[aria-current="page"] {
      background-color: var(--clr-2);
      color: var(--clr-1);
    }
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

  [hidden] {
    display: none;
  }
}
`;
