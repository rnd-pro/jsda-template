import Symbiote from '@symbiotejs/symbiote';
import styles from './styles.css.js';
import template from './template.js';

export class LoginWidget extends Symbiote {

  // ISO-flag related documentation: https://github.com/symbiotejs/symbiote.js/blob/main/docs/flags.md#isomode
  isoMode = true;

  /** @param {SubmitEvent} e */
  onLogin(e) {
    e.preventDefault();
    let token = encodeURIComponent(this.ref.password.value.trim());
    document.cookie = `access_token=${token}; path=/; SameSite=Lax`;
    window.location.href = '/dashboard/';
  }
}

LoginWidget.rootStyles = styles;
LoginWidget.template = template;
LoginWidget.reg('login-widget');