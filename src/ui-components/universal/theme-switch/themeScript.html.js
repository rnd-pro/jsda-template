import { THEME_KEY } from './themeKey.js';

/** Goes to the head of a page, so the page does not flash in the other theme before the component starts */
export default /*html*/ `<script>document.documentElement.style.colorScheme = localStorage.getItem('${THEME_KEY}') ?? '';</script>`;
