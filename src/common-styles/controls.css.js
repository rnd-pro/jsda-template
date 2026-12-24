/** Buttons, fields, checkboxes and radio buttons of all pages */
export default /*css*/ `
:focus-visible {
  outline: var(--gap-min) solid var(--clr-2);
  outline-offset: var(--gap-min);
}

label {
  display: grid;
  gap: var(--gap-mid);

  &:has(> :is([type="checkbox"], [type="radio"])) {
    display: inline-flex;
    align-items: center;
    cursor: pointer;
  }
}

fieldset {
  display: flex;
  flex-wrap: wrap;
  gap: var(--gap-mid) var(--gap-max);
  min-width: 0;
  margin: 0;
  padding: 0;
  border: none;
}

legend {
  margin-bottom: var(--gap-mid);
  padding: 0;
}

input, select, textarea, button {
  height: var(--ui-size);
  min-width: 0;
  max-width: 100%;
  margin: 0;
  padding: 0 var(--gap-mid);
  background-color: transparent;
  color: inherit;
  font: inherit;
  border: var(--gap-min) solid var(--clr-2);
  border-radius: 0;

  /* Browsers fill saved values with their own color, and only a shadow can cover it */
  &:autofill {
    box-shadow: inset 0 0 0 var(--ui-size) var(--clr-1);
    -webkit-text-fill-color: var(--clr-2);
  }

  &:disabled {
    border-style: dashed;
    cursor: not-allowed;
  }

  &::placeholder {
    color: inherit;
    font-style: italic;
    opacity: 1;
  }
}

button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--gap-mid);
  cursor: pointer;

  /* A touch screen keeps the hover state after a tap */
  @media (hover: hover) {
    &:enabled:hover {
      background-color: var(--clr-2);
      color: var(--clr-1);
    }
  }
}

textarea {
  height: auto;
  min-height: calc(var(--ui-size) * 2);
  padding-block: var(--gap-mid);
}

[type="search"] {
  appearance: none;
}

[type="file"] {
  padding-left: 0;

  &::file-selector-button {
    height: 100%;
    margin: 0 var(--gap-mid) 0 0;
    padding: 0 var(--gap-mid);
    background: none;
    color: inherit;
    font: inherit;
    border: none;
    border-right: var(--gap-min) solid currentColor;
  }
}

[type="range"] {
  appearance: none;
  padding: 0;
  cursor: pointer;

  &::-webkit-slider-thumb {
    appearance: none;
    width: var(--gap-max);
    height: calc(var(--ui-size) - var(--gap-min) * 2);
    background-color: currentColor;
  }

  &::-moz-range-thumb {
    width: var(--gap-max);
    height: 100%;
    background-color: currentColor;
    border: none;
    border-radius: 0;
  }
}

[type="checkbox"], [type="radio"] {
  appearance: none;
  display: inline-grid;
  flex: none;
  place-content: center;
  width: var(--ui-size);
  padding: 0;
  cursor: pointer;

  &:checked::before {
    width: var(--gap-max);
    height: var(--gap-max);
    background-color: currentColor;
    content: "";

    @media (forced-colors: active) {
      background-color: CanvasText;
    }
  }
}

[type="checkbox"]::before {
  clip-path: polygon(14% 44%, 0 58%, 38% 94%, 100% 22%, 86% 8%, 37% 66%);
}

[type="radio"] {
  border-radius: 50%;

  &:checked::before {
    width: var(--gap-mid);
    height: var(--gap-mid);
    border-radius: 50%;
  }
}
`;
