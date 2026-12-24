import inverted from '../../../common-styles/inverted.css.js';

export default /*css*/ `
login-widget {
  ${inverted}
  display: block;
  padding: var(--gap-max);
  width: 100%;
  max-width: 300px;

  form {
    display: flex;
    flex-direction: column;
    gap: var(--gap-mid);
  }

  p {
    margin: 0;

    &:empty {
      display: none;
    }
  }
}
`;
