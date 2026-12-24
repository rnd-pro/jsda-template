import common from '../../common-styles/common.css.js';
import iconsCss from '../../icons/icons.css.js';

export default /*css*/ `
${common}

header, footer {
  display: flex;
  align-items: center;
  justify-content: center;
  height: var(--ui-size);
  background-color: var(--clr-2);
  color: var(--clr-1);
  padding: 0 var(--gap-max);
}

main {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--gap-max);
  min-height: calc(100vh - var(--ui-size) * 2);

  article {
    width: 100%;
  }
}

${iconsCss}
`;
