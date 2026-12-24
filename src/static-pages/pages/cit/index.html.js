import { getPage } from '../../getPage.js';

export default await getPage({
  PAGE_PATH: 'pages/cit/',
  TITLE: 'Cloud Images Toolkit',
  HEADER_CONTENT: 'JSDA Stack Reference: Cloud Images Toolkit',
  MD_PATH: './node_modules/cloud-images-toolkit/README.md',
  MD_SOURCE_URL: 'https://github.com/rnd-pro/cloud-images-toolkit/blob/main/',
});
