import { html } from '@symbiotejs/symbiote';
import { icon } from '../../../icons/icon.js';

export default html`
<button type="button" ${{onclick: 'onLogout'}}>${icon('logout')} Logout</button>
`;
