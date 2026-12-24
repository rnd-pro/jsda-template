import { getPage } from './getPage.js';

export default await getPage({
  TITLE: 'JSDAStack',
  HEADER_CONTENT: 'JSDAStack Reference Project',
  MD_PATH: './README.md',
  MD_SOURCE_URL: 'https://github.com/rnd-pro/jsda-template/blob/main/',
});
