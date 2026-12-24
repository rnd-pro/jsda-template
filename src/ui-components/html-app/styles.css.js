export default /*css*/ `
.html-app {
  sym-context:not(:defined) {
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

  [hidden] {
    display: none;
  }
}
`;
