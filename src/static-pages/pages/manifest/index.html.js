import { getPage } from '../../getPage.js';

export default await getPage({
  PAGE_PATH: 'pages/manifest/',
  TITLE: 'Template Repo',
  HEADER_CONTENT: 'JSDA Stack Reference: Manifest',
  MD_PATH: './src/static-pages/pages/manifest/manifest.md',
  MD_SOURCE_URL: 'https://github.com/rnd-pro/jsda/blob/main/',
});
