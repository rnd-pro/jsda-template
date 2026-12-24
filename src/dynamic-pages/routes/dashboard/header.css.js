export default /*css*/ `
header {
  nav {
    display: flex;
    gap: var(--gap-mid);
  }

  a[aria-current="page"] {
    font-weight: bold;
    text-decoration: none;
  }

  logout-button {
    margin-inline-start: auto;

    + theme-switch {
      margin-inline-start: 0;
    }
  }

  @media (max-width: 640px) {
    > [icon], logout-button [icon] {
      display: none;
    }
  }
}
`;
