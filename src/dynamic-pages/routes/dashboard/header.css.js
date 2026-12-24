export default /*css*/ `
header {
  justify-content: flex-start;
  gap: var(--gap-mid);

  nav {
    display: flex;
    gap: var(--gap-mid);
  }

  a {
    color: currentColor;

    &[aria-current="page"] {
      font-weight: bold;
      text-decoration: none;
    }
  }

  logout-button {
    margin-inline-start: auto;
  }
}
`;
