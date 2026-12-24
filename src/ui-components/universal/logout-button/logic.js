import Symbiote from '@symbiotejs/symbiote';
import { hasAccessCookie, setAccessCookie } from '../login-widget/accessCookie.js';
import styles from './styles.css.js';
import template from './template.js';

export class LogoutButton extends Symbiote {

  isoMode = true;

  #hidePage = () => {
    document.body.hidden = true;
  };

  #checkAccess = () => {
    if (hasAccessCookie()) {
      document.body.hidden = false;
    } else {
      window.location.replace('/login/');
    }
  };

  // The Back button can show a page from the browser memory, without a request to the server
  renderCallback() {
    window.addEventListener('pagehide', this.#hidePage);
    window.addEventListener('pageshow', this.#checkAccess);
  }

  destroyCallback() {
    window.removeEventListener('pagehide', this.#hidePage);
    window.removeEventListener('pageshow', this.#checkAccess);
  }

  onLogout() {
    setAccessCookie('');
    window.location.replace('/login/');
  }
}

LogoutButton.rootStyles = styles;
LogoutButton.template = template;
LogoutButton.reg('logout-button');
