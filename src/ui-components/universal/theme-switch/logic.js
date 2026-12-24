import Symbiote from '@symbiotejs/symbiote';
import { THEME_KEY } from './themeKey.js';
import styles from './styles.css.js';
import template from './template.js';

export class ThemeSwitch extends Symbiote {

  isoMode = true;

  #applySaved = () => {
    document.documentElement.style.colorScheme = localStorage.getItem(THEME_KEY) ?? '';
  };

  // The theme can change in another tab, or on another page before a return with the Back button
  renderCallback() {
    window.addEventListener('storage', this.#applySaved);
    window.addEventListener('pageshow', this.#applySaved);
  }

  destroyCallback() {
    window.removeEventListener('storage', this.#applySaved);
    window.removeEventListener('pageshow', this.#applySaved);
  }

  onSwitch() {
    let { style } = document.documentElement;
    let systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    let theme = (style.colorScheme || systemTheme) === 'dark' ? 'light' : 'dark';
    // The system theme is not saved, so the page keeps following the system
    if (theme === systemTheme) {
      style.colorScheme = '';
      localStorage.removeItem(THEME_KEY);
    } else {
      style.colorScheme = theme;
      localStorage.setItem(THEME_KEY, theme);
    }
    // The colors are already swapped, so the turn starts from the previous look
    this.ref.button.animate({
      rotate: [
        '-180deg',
        '0deg',
      ],
    }, 300);
  }
}

ThemeSwitch.rootStyles = styles;
ThemeSwitch.template = template;
ThemeSwitch.reg('theme-switch');
