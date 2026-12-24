import { getPage } from '../../getPage.js';

export default getPage({
  TITLE: '404 - Page Not Found',
  HEADER_CONTENT: 'Page Not Found',
  CONTENT: /*html*/ `
<h1>404 - Page Not Found</h1>
<p>The page you are looking for does not exist.</p>
<a href="./login/">Go to Login Page</a>
`,
});
