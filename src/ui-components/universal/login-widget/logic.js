import Symbiote from '@symbiotejs/symbiote';
import { setAccessCookie } from './accessCookie.js';
import styles from './styles.css.js';
import template from './template.js';

export class LoginWidget extends Symbiote {

  // ISO-flag related documentation: https://github.com/symbiotejs/symbiote.js/blob/main/docs/flags.md#isomode
  isoMode = true;

  /** @param {SubmitEvent} e */
  onLogin(e) {
    e.preventDefault();
    setAccessCookie(this.ref.password.value.trim());
    // The login page is also shown at the addresses of the protected pages
    if (window.location.pathname.startsWith('/dashboard')) {
      window.location.reload();
    } else {
      window.location.href = '/dashboard/';
    }
  }
}

LoginWidget.rootStyles = styles;
LoginWidget.template = template;
LoginWidget.reg('login-widget');