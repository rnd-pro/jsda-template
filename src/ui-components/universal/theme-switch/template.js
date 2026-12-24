import { html } from '@symbiotejs/symbiote';

export default html`
<button type="button" ref="button" ${{onclick: 'onSwitch', '@aria-label': '@label'}}></button>
`;
