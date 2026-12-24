import { getPage } from '../../getPage.js';

export default getPage({
  TITLE: 'Login',
  HEADER_CONTENT: 'Login Page',
  // The server fills LOGIN_MESSAGE on every request, see getDataFn in ../../node/handlers.js
  CONTENT: /*html*/ `
<login-widget message="{[LOGIN_MESSAGE]}"></login-widget>
<a href="./html-app/">Try the HTML-app starter</a>
`,
});
