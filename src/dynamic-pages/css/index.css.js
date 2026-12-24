import common from '../../common-styles/common.css.js';
import inverted from '../../common-styles/inverted.css.js';
import iconsCss from '../../icons/icons.css.js';

export default /*css*/ `
${common}

header, footer {
  ${inverted}
  display: flex;
  align-items: center;
  padding: 0 var(--gap-max);
}

header {
  gap: var(--gap-mid);
  height: var(--calc-top-pan-height);
}

footer {
  justify-content: center;
  height: var(--ui-size);
}

main {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--gap-max);

  article {
    flex-grow: 1;
    width: 100%;
  }
}

${iconsCss}
`;
