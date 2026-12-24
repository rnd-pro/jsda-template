export default /*css*/ `
theme-switch {
  flex: none;
  margin-inline-start: auto;

  button {
    width: var(--ui-size);
    padding: 0;
    background-image: linear-gradient(90deg, var(--clr-2) 50%, var(--clr-1) 50%);
    border-radius: 50%;
  }

  @media (scripting: none) {
    display: none;
  }
}
`;
