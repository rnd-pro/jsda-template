import { getPage } from '../../getPage.js';

export default await getPage({
  PAGE_PATH: 'pages/symbiote/',
  TITLE: 'Symbiote.js',
  HEADER_CONTENT: 'JSDA Stack Reference: Symbiote.js',
  MD_PATH: './node_modules/@symbiotejs/symbiote/README.md',
  MD_SOURCE_URL: 'https://github.com/symbiotejs/symbiote.js/blob/main/',
});
