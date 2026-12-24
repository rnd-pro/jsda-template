import { html } from '@symbiotejs/symbiote';

export default html`
<form autocomplete="off" ${{onchange: 'onOrder'}}>
  <fieldset>
    <legend>Order</legend>
    <label><input type="radio" name="order" value="newest" checked> Newest first</label>
    <label><input type="radio" name="order" value="oldest"> Oldest first</label>
    <label><input type="radio" name="order" value="title"> By title</label>
  </fieldset>
</form>
<div itemize="notes" item-tag="note-item">
  <template>
    <a ${{textContent: 'title', '@href': 'href'}}></a>
    <p ${{textContent: 'summary'}}></p>
    <small><time ${{textContent: 'dateText', '@datetime': 'date'}}></time> <span ${{textContent: 'tagText'}}></span></small>
    <small ${{textContent: 'status'}}></small>
  </template>
</div>
`;
