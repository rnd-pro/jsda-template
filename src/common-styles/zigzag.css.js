const TILE = /*svg*/ `<svg xmlns='http://www.w3.org/2000/svg' width='14' height='10'><path d='M-7 1.5 0 8.5 7 1.5 14 8.5 21 1.5' fill='none' stroke='black' stroke-width='2'/></svg>`;

/** Separator line. The image is a mask, so the line follows the theme */
export default /*css*/ `
  height: var(--gap-mid);
  background-color: var(--clr-2);
  mask: url("data:image/svg+xml,${TILE}") repeat-x;
`;
