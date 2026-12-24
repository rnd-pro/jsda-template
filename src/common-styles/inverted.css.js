/** Colors of an inverted panel. The variables are swapped too, so controls inside it need no other styles */
export default /*css*/ `
  --clr-1: light-dark(var(--clr-dark), var(--clr-light));
  --clr-2: light-dark(var(--clr-light), var(--clr-dark));
  background-color: var(--clr-1);
  color: var(--clr-2);
`;
