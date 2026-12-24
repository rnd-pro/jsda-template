import { css } from '@symbiotejs/symbiote';

export default css`
client-counter {
  display: inline-flex;
  align-items: center;
  gap: 0.5em;

  .value {
    min-width: 2em;
    text-align: center;
    font-size: 1.25rem;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
}
`;
