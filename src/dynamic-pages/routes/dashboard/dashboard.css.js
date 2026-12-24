import styles from '../../css/index.css.js';
import app from '../../../common-styles/app.css.js';
import code from '../../../common-styles/code.css.js';

export default /*css*/ `
${styles}
${app}
${code}

header {
  justify-content: flex-start;

  logout-button {
    margin-inline-start: auto;
  }
}
`;
