let hlSelectorsList = [
  '.hljs-string',
  '.hljs-comment',
  '.hljs-attr',
  '.hljs-attribute',
  '.hljs-function',
  '.hljs-variable',
  '.hljs-title',
  '.hljs-property',
  '.hljs-selector-class',
  '.hljs-keyword',
  '.hljs-tag',
  '.hljs-name',
  '.hljs-number',
  '.hljs-params',
  '.hljs-literal',
];

let generated = '';

let step = 0;
let hsl = () => {
  return `hsl(${step++ * 150}deg 85% 74%)`;
};

hlSelectorsList.forEach((selector) => {
  generated += /*css*/ `${selector} {color: ${hsl()};}`;
});

let hlStyles = /*css*/ `
pre {
  font-family: monospace;

  code {
    display: block;
    /* Dark in both themes, because the highlighting colors are light */
    background-color: var(--clr-dark);
    color: var(--clr-light);
    border: var(--gap-min) solid var(--clr-2);
    padding: var(--gap-max);
    overflow-x: auto;

    ${generated}

    .hljs-comment {
      font-style: italic;
      opacity: .7;
    }
  }
}
`;

export default hlStyles;