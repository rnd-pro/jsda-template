// Documentation: https://developers.google.com/fonts/docs/material_symbols

import names from './collection.js';

/**
 * 
 * @param {keyof typeof names} name 
 * @returns 
 */
export function icon(name) {
  return /*html*/ `<span icon class="material-symbols-outlined">${name}</span>`;
};