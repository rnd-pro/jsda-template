import { html } from '@symbiotejs/symbiote';
import { icon } from '../../../icons/icon.js';

// Symbiote.js component SSR template:
export default html`
<form ${{onsubmit: 'onLogin'}}>
  <input type="password" ref="password" name="password" placeholder="Enter access token" autocomplete="current-password" required />
  <p ${{textContent: '@message'}}></p>
  <button type="submit">${icon('login')} Login</button>
</form>
`;
