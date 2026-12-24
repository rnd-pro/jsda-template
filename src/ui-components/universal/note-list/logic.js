import Symbiote from '@symbiotejs/symbiote';
import styles from './styles.css.js';
import template from './template.js';

/**
 * @typedef {Object} NoteListItem
 * @property {String} title
 * @property {String} href
 * @property {String} summary
 * @property {String} date
 * @property {String} dateText
 * @property {String} tagText
 * @property {String} status
 */

/** @type {Object<string, (a: NoteListItem, b: NoteListItem) => number>} */
const ORDERS = {
  newest: (a, b) => b.date.localeCompare(a.date),
  oldest: (a, b) => a.date.localeCompare(b.date),
  title: (a, b) => a.title.localeCompare(b.title),
};

export class NoteList extends Symbiote {

  isoMode = true;

  /** @type {NoteListItem[]} */
  notes = [];

  // The server fills the list from the attribute, and the browser takes the same data for sorting
  renderCallback() {
    this.$.notes = JSON.parse(decodeURIComponent(this.getAttribute('notes')));
  }

  /** @param {Event & { target: HTMLInputElement }} e */
  onOrder(e) {
    this.$.notes = [...this.$.notes].sort(ORDERS[e.target.value]);
  }
}

NoteList.rootStyles = styles;
NoteList.template = template;
NoteList.reg('note-list');
