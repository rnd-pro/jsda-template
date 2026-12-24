# JSDA-Stack Template

![JSDAStack](https://img.shields.io/badge/JSDAStack-Template-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-%3E%3D22.15-brightgreen)
![JSDA Kit](https://img.shields.io/badge/jsda--kit-1.11.1-orange)
![Symbiote.js](https://img.shields.io/badge/Symbiote.js-3.13.2-orange)
![Cloud Images Toolkit](https://img.shields.io/badge/cloud--images--toolkit-1.3.12-orange)
[![Live Demo](https://img.shields.io/badge/demo-GitHub%20Pages-blue?logo=github)](https://rnd-pro.github.io/jsda-template/)

A starter template for building modern web projects with the **JSDA-Stack**. 

**JSDA** (JavaScript Distributed Assets) is a development philosophy and a set of solutions designed to leverage modern web standards. It treats standard JavaScript ESM modules as highly dynamic, text-based web asset generation endpoints (e.g., HTML, CSS, SVG, MD, JSON).

It feels as intuitive as PHP (evaluating scripts to generate text), but overcomes the limitations of PHP architectures by being inherently universal and format-agnostic:

- **Language as Template (No Additional Engines)**: JSDA uses native JavaScript template literals. You retain the full programmatic power of JS (loops, conditionals, map/filter) without the overhead of learning or compiling an intermediate templating language.
- **Universal Multi-Format Generation**: JSDA applies the exact same unified mental model to dynamically build and serve *any* text-based file: CSS modules, SVG graphics, JSON payloads, or RSS feeds - automatically resolving proper MIME types via the `.[ext].js` file pattern.
- **Isomorphic (Universal) Codebase**: PHP runs strictly on the server, forcing a language divide between backend rendering and frontend interactivity. With JSDA, you can share the exact same utility functions, state logic, and UI components seamlessly across both the Node.js server and the browser.
- **Native Async & Data Fetching**: JSDA generation modules inherently support Promises and non-blocking I/O. You can use top-level await to query databases or fetch from remote APIs natively before rendering the final string.
- **Distributed Composition (Micro-Frontends)**: JSDA relies on standard ES Modules, resources can be seamlessly imported from local files or even directly from remote JS CDNs. Teams can natively architect decentralized micro-frontends without complex bundlers.
- **Hybrid Delivery**: JSDA lets you effortlessly transition between blazing-fast SSG for zero-cost edge deployment, or dynamic asset rendering for authenticated routes - all using the exact same codebase.

Powered by **[JSDA-Kit](https://github.com/rnd-pro/jsda-kit)** as the core underlying engine.

## Core Features

- **Hybrid Rendering** — SSG for static pages, dynamic JSDA server, all with a simple configuration (`project.cfg.js`).
- **SSR for Web Components** — [Symbiote.js](https://github.com/symbiotejs/symbiote.js) - isomorphic (universal), client-only or server-only components are supported.
- **HTML-app Starter** — a task board with HTML-defined custom elements, reactive JSON state, record editing, search, filters and explicit browser saving. Application behavior is declared in HTML; the JavaScript entry only loads the runtime.
- **Powerful Isomorphic Application Data Management** - flexible Pub/Sub based data context objects (Symbiote.js).
- **Automated Import Maps** — CDN-resolved import maps generated from `package.json` dependencies for efficient resource sharing (micro-frontend architecture, widgets, etc.).
- **Markdown to HTML** - render Markdown files from the project or from its dependencies.
- **Code Highlighting** — fenced code blocks in Markdown are syntax-highlighted at build time.
- **Asset Minification & Bundling** — on-the-fly minification of JS, CSS, HTML, and SVG with configurable excludes.
- **Sitemap Generation** — automatic `sitemap.xml` output during SSG builds with exclude patterns.
- **Cloud Image Management** — integrated [Cloud Images Toolkit](https://github.com/rnd-pro/cloud-images-toolkit) for image publishing and CDN delivery. Interactive media widgets generation support out of the box (IMS).
- **Icon System** — centralized Material Symbols icon collection with auto-injected link tags.
- **TypeScript Support** — type secured JS code base; no additional compilation step required (JSDoc + *.d.ts).

## Project Structure

```
.
├── src/
│   ├── common-styles/              # Shared CSS modules and design tokens
│   ├── page-layout/                # Page document shared by static and dynamic pages
│   ├── dynamic-pages/              # Dynamic application (JSDA server endpoints)
│   ├── static-pages/               # Static site generation (SSG) sources
│   ├── ui-components/              # HTML-app fragments and class-based web components
│   └── icons/                      # Centralized Material Symbols configuration
│
├── types/                          # TypeScript definitions (JSDoc)
├── cit/                            # Cloud Images Toolkit workspace
├── dist/                           # Output directory for the static build
├── secrets/                        # Sensitive data (e.g. auth configurations), not stored in git
├── data/                           # Tasks saved by the dynamic server, not stored in git
│
├── project.cfg.js                  # Main project configuration
├── cit-config.json                 # Cloud Images Toolkit configuration
├── tsconfig.json                   # TypeScript / JSDoc checking
└── package.json
```

## Getting Started

### Prerequisites

- Node.js ≥ 22.15
- npm

### Installation

#### Option 1: GitHub Template Repository

Since this repository is a GitHub Template, you can simply click the green **[Use this template](https://github.com/new?template_name=jsda-template&template_owner=rnd-pro)** button at the top of the repository page to instantly generate your own repository based on this codebase.

*(Alternatively, you can manually clone this repository and run `npm install`)*

#### Option 2: Using the JSDA-Kit CLI

The easiest way to start a new project is by using the JSDA-Kit built-in scaffolding tool. This command downloads the latest template and sets up your project structure.

```bash
mkdir my-project
cd my-project
npx jsda-kit scaffold
npm install
```

### Development

**Static site** (SSG build with watcher + SSR for web components + dev server):

```bash
npm run dev
```

Output goes to `dist/`.

**Dynamic app** (JSDA server + SSR for web components):

```bash
npm run serve
```

The server starts at `http://localhost:3000`. Routes are defined in `src/dynamic-pages/routes/routes.js`. The `/404/` route is the page for unknown addresses.

### Dashboard and Login

The `/dashboard/` page opens only with an access token. Put your own token into `secrets/access.js` and restart the server:

```js
export default 'your-access-token';
```

Then enter the same token on the login page. The dashboard lists the notes from the [notes example](#notes-example), including drafts that the static site does not have, and previews them. It shows how the dynamic server works:

- `src/dynamic-pages/node/handlers.js` checks the token and provides the data for every request.
- `src/dynamic-pages/node/dashboard.js` renders the list, the tag filter and the previews. They work without JavaScript.
- `note-list` is rendered on the server and sorts the notes in the browser. `server-info` runs only on the server.
- Private data is added only for the `/dashboard/` route. Files in `src/dynamic-pages/` also open by their own addresses without the login, so do not put private data into page modules.
- Pages that depend on the login are excluded from the page cache in `project.cfg.js`.

It is a minimal example with one shared token, so use a complete authentication solution for real accounts.

### Tasks on the Server

The `/dashboard/tasks/` page is the [task board](#html-app-starter) with one difference: the tasks are saved on the server and shared by everybody who has the access token. There is no custom browser code for it:

- The server renders the board with the saved tasks, and the browser takes the page over without drawing it again. The list can be read without JavaScript.
- `sync` saves the tasks to `/api/tasks/`. `getResponseFn` in `src/dynamic-pages/node/handlers.js` answers this address.
- `src/dynamic-pages/node/tasks.js` checks the login, the origin of the request and every task, and writes `data/tasks.json`. Until the first save, the page shows two sample tasks.
- A save is refused when somebody else has saved in the meantime. The page then offers to use the saved tasks or to keep the current ones.

The origin check compares the `Origin` and `Host` headers, so a proxy in front of the server has to pass the original `Host`.

### Production Build

```bash
npm run build
```

Builds the static site into `dist/`, with `sitemap.xml` and `robots.txt`. Both use the site address from `sitemap.baseUrl` in `project.cfg.js`, so replace the sample address with yours. The GitHub Pages workflow sets the address itself.

### Look and Controls

Controls and other interface elements use two colors, one size and one width of borders. The values are variables in `src/common-styles/common.css.js`:

- `--clr-light` and `--clr-dark` are the two colors. The dark theme swaps them, so styles use `--clr-1` for the background and `--clr-2` for the content.
- `--ui-size` is the size of buttons, fields, checkboxes and radio buttons. Their styles are in `controls.css.js` in the same folder.
- `theme-switch` in the header changes the theme and saves the choice in the browser. Until then, the pages follow the system theme.
- Code blocks keep their own highlighting colors from `code.css.js`.

### Notes Example

Open `/notes/` on the static development server. One folder of Markdown files becomes several kinds of output:

- `src/static-pages/notes/notes.js` reads the notes and exports an array
- `index.html.js`, `index.json.js` and `index.xml.js` turn the array into a page, a JSON file and an RSS feed
- every note folder has its text in `note.md` and makes a page and an HTML fragment for use in other pages

To add a note, copy a note folder and edit its `note.md`. A folder with a name that starts with `exclude-` is a draft: the static site skips it, and the dashboard shows it.

### Notes App

Open `/notes-app.html` on the static development server. It is an application over the same notes, built from HTML and JSON without custom JavaScript:

- `notes-app/app.html` is the frame with shared data, reusable components and messages. It uses `sym-router`, and every note has its own address.
- `notes-app/copy-views/` contains the views. The build copies them as they are, and `sym-import` loads the current one. A note is loaded from its HTML fragment.
- `notes-app/appData.js` turns the notes into the JSON file and the routes of the app.
- Favorites and settings are saved in the browser right after a change.

The router keeps the current view in the query, for example `?favorites`, so the app works on any static hosting. Such addresses do not work together with a `<base>` tag of another folder, so the page is at the root of the site, where the layout adds no `<base>`.

### HTML-app Starter

Open `/pages/html-app/` on the static development server, or `/html-app/` on the dynamic server. The static example also works under a deployment subdirectory, such as GitHub Pages. Use the **HTML-app Starter** navigation link to find it.

The [task-board template](./src/ui-components/html-app/task-board/template.html) contains the application. `renderTaskBoard.js` in the same folder adds the initial data and the controls for saving:

- `sym-context` declares the task list and draft as JSON. The nested draft context uses `bind` for incoming data and `pub-to` for edits.
- `sym-component reg="starter-task"` defines a reusable custom element entirely in HTML. `sym-collection` renders its instances with Itemize, preserving record IDs while searching and filtering.
- Native controls use declarative actions to append, edit, sort, complete and delete records, one by one or all at once. `pub-map` publishes the visible and total counts.
- **Save in this browser** persists only `tasks`; **Restore saved tasks** discards unsaved task edits. Saved tasks restore on the next visit. Storage errors and changes from another tab are shown in the UI.

Both page entries import `@symbiotejs/symbiote/html-app/webmcp`. It is the HTML-app runtime with [WebMCP](https://github.com/symbiotejs/symbiote.js/blob/main/docs/webmcp.md) support: controls with a `toolname` are also offered as tools to browser agents. Import `@symbiotejs/symbiote/html-app` if you do not need it. The package is a direct dependency, and `project.cfg.js` maps its entries to versioned CDN modules. Shared styling lives beside the HTML fragment; no application classes or custom event handlers are needed for this example.

This task board starts in the browser. For the same board rendered and saved on the server, see [Tasks on the Server](#tasks-on-the-server).

Browser saving needs HTTPS or loopback HTTP, Web Locks and IndexedDB. It stores data for the current origin, without sending it to a server. Static and dynamic development servers on different ports have separate saved lists. See the [HTML-app guide](https://github.com/symbiotejs/symbiote.js/blob/main/html-app/README.md) for JSON sources, trusted HTML imports, routing and HTTP synchronization.

### GitHub Pages

A GitHub Actions workflow (`.github/workflows/deploy-pages.yml`) is included. It checks types, builds the static site and deploys `dist/` to GitHub Pages on every push to `main`.

To enable it:

1. Go to your repo **Settings → Pages → Source** and select **GitHub Actions**.
2. Push to `main` — the workflow will build and deploy automatically.

SSG result demo: https://rnd-pro.github.io/jsda-template/

## IDE Setup

JSDA relies heavily on JavaScript template literals for HTML and CSS (e.g., `/*html*/`, `/*css*/`, or using `html\`` and `css\`` template tags). 

For the best developer experience, we strongly recommend enabling syntax highlighting for these template strings in your IDE. 

If you are using **VS Code**, install the appropriate extension (F.e. [es6-string-html](https://github.com/0x00000001A/es6-string-html)). This will highlight, lint and enable auto-completion for HTML, SVG and CSS embedded inside your JavaScript files.

### Type Checks

We use JSDoc annotations within standard JavaScript files to provide type safety via TypeScript. TypeScript is already in the dev dependencies, and there is no compilation step:

```bash
npm run check:types
```

## Project Configuration

All project behavior is controlled via `project.cfg.js`:

| Section | Purpose |
|---|---|
| `dynamic` | Dev server port, route map, base directory, cache rules, request handlers |
| `static` | SSG source and output directories |
| `ssr` | Toggle SSR and list component barrel imports |
| `minify` | Per-format minification flags (JS, CSS, HTML, SVG) with excludes |
| `bundle` | JS/CSS bundling toggles with excludes |
| `importmap` | Auto-generated import map from npm packages via CDN |
| `sitemap` | Sitemap generation with base URL and route excludes |
| `log` | Enable/disable request logging |

Cloud Images Toolkit is configured separately in `cit-config.json`. See the [CIT documentation](https://github.com/rnd-pro/cloud-images-toolkit) for details.

## File Naming and Syntax Conventions

JSDA heavily embraces a **convention-over-configuration** approach. By leveraging strict file naming patterns, JSDA generates various types of web assets directly from JavaScript modules without requiring complex build configuration files. The default export of these modules must simply be a string (or a function returning a string) containing the raw asset data.

| Pattern | Output | Purpose |
|---|---|---|
| `[name].html.js` | `[name].html` | Dynamic HTML generator (exports an HTML string). |
| `[name].css.js` | `[name].css` | CSS module (exports a CSS string). |
| `[name].svg.js` | `[name].svg` | SVG graphic (exports an SVG markup string). |
| `[name].json.js` | `[name].json` | JSON data payload (exports a JSON string). |
| `[name].md.js` | `[name].md` | Markdown content (exports a markdown string). |
| `index.js`       | `index.js`    | JS bundle entry point. |
| `*.tpl.html`     | n/a           | Static template file containing `{[PLACEHOLDER]}` tags. |

### The `index.*.js` Pattern and SSG

During Static Site Generation (SSG), JSDA-Kit uses the file structure to reflect output path by scanning specifically for files matching the `index.*.js` pattern (which includes double extensions like `index.html.js` as well as plain `index.js`).

These files determine the output file path:
- `src/static-pages/about/index.html.js` → `dist/about/index.html`
- `src/static-pages/app/index.js` → `dist/app/index.js` (bundled and minified automatically)

They act as the default entry points for final output generation.

### MIME Type Resolution and Minification

The double-extension pattern (`.[ext].js`) tells JSDA-Kit exactly what the final output format is. This `[ext]` is used for **proper MIME type resolution** during dynamic serving and dictates which minification pipeline to apply during SSG builds (e.g., HTML minifier for `.html.js`, CSS minifier for `.css.js`).


## Key Dependencies

| Package | Role |
|---|---|
| [`jsda-kit`](https://github.com/rnd-pro/jsda-kit) | Build toolkit — SSG, SSR, dev server, minification, bundling, import maps, sitemap, etc. |
| [`@symbiotejs/symbiote`](https://github.com/symbiotejs/symbiote.js) | Light but powerful Web component library with SSR support and more... |
| [`cloud-images-toolkit`](https://github.com/rnd-pro/cloud-images-toolkit) | Image management and cloud (Image CDN) publishing (dev dependency) |

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add your feature'`)
4. Push and open a Pull Request

## License

MIT License © [rnd-pro.com](https://rnd-pro.com)

## Links

- [JSDA Manifest](https://github.com/rnd-pro/jsda)
- [JSDA Kit](https://github.com/rnd-pro/jsda-kit)
- [Symbiote.js](https://github.com/symbiotejs/symbiote.js)
- [Cloud Images Toolkit](https://github.com/rnd-pro/cloud-images-toolkit)
