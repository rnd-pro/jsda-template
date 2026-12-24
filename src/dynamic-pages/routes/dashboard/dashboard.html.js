import { getPage } from '../../getPage.js';
import { icon } from '../../../icons/icon.js';

export default getPage({
  TITLE: 'Dashboard',
  CSS_PATH: 'routes/dashboard/dashboard.css.js',
  HEADER_CONTENT: `${icon('dashboard')} Dashboard`,
  CONTENT: /*html*/ `<div pie>🍰</div>`,
});
