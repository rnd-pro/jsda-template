import Symbiote from '@symbiotejs/symbiote';
import styles from './styles.css.js';
import template from './template.js';

export class SidePanel extends Symbiote {
  
  // ISO-flag related documentation: https://github.com/symbiotejs/symbiote.js/blob/main/docs/flags.md#isomode
  isoMode = true;

  renderCallback() {
    this.tabIndex = 0;
    // The home link comes first and matches every page, so the last match is the most specific one
    let current = [...this.querySelectorAll('a')].findLast((el) => window.location.pathname.startsWith(el.pathname));
    current?.setAttribute('current', '');
  }
}

SidePanel.rootStyles = styles;
SidePanel.template = template;
SidePanel.reg('side-panel');