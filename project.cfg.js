import { getDataFn, getResponseFn, getRouteFn } from './src/dynamic-pages/node/handlers.js';

/** @type { JSDA_CFG } */
export default {
  dynamic: {
    port: 3000,
    routes: './src/dynamic-pages/routes/routes.js',
    cache: {
      inMemory: true,
      // Pages that depend on the login state
      exclude: [
        '/',
        '/login/',
        '/dashboard/',
        '/dashboard/tasks/',
      ],
    },
    baseDir: './src/dynamic-pages/',
    getRouteFn,
    getDataFn,
    getResponseFn,
  },
  static: {
    outputDir: './dist',
    sourceDir: './src/static-pages',
    entryPatterns: [
      'index.js',
      'index.*.js',
      '404.html.js',
      'note.html.js',
      'notes-app.html.js',
      'llms.txt.js',
      'robots.txt.js',
    ],
    copy: [],
    exclude: [],
    // Shared sources outside of sourceDir that also start a rebuild
    watch: [
      './src/common-styles',
      './src/icons',
      './src/page-layout',
      './README.md',
    ],
  },
  ssr: {
    enabled: true,
    imports: [
      './src/ui-components/ssr-exports.js',
    ],
  },
  minify: {
    js: true,
    css: true,
    html: true,
    svg: true,
    exclude: [],
  },
  bundle: {
    js: true,
    css: true,
    exclude: [],
  },
  log: true,
  importmap: {
    packageList: [
      '@symbiotejs/symbiote',
      '@symbiotejs/symbiote/html-app',
      '@symbiotejs/symbiote/html-app/webmcp',
    ],
    srcSchema: 'https://cdn.jsdelivr.net/npm/{pkg-name}/+esm',
    polyfills: false,
    preload: false,
  },
  sitemap: {
    enabled: true,
    // The GitHub Pages workflow sets SITE_URL. Put your address here for other hostings
    baseUrl: process.env.SITE_URL || 'https://my-site.com/',
    exclude: [
      '/404.html',
      '/note.html',
      '/notes-app/views/',
    ],
  },
  markdown: {
    externalLinks: {
      enabled: true,
      target: '_blank',
      rel: 'noopener noreferrer',
      exclude: [],
    },
  },
}
