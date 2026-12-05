![OrgChart Web Components](./cover.jpg)

# OrgChart Web Components 2.0.0

[English](README.md) | [简体中文](README.zh-cn.md) | [繁體中文](README.zh-tw.md)

`<org-chart>` is a native JavaScript custom element backed by the MIT-licensed OrgChart 8.0.0 DOM engine. It uses the original chart markup and stylesheet in light DOM, so node templates, selectors, CSS variables, keyboard interactions and bubbling events work as in the original. No jQuery, TypeScript, polyfill or build step is required.

## Browser usage

Serve this repository over HTTP and import its module once:

```html
<link rel="stylesheet" href="./src/orgchart-webcomponents.css">
<org-chart id="team" pan zoom node-content="title"></org-chart>
<script type="module">
  import './src/orgchart-webcomponents.js';

  const team = document.getElementById('team');
  team.data = {
    id: 'director', name: 'Lao Lao', title: 'Director',
    children: [{ id: 'manager', name: 'Bo Miao', title: 'Manager' }]
  };
  team.setOptions('minimap', true);
  console.log(team.getHierarchy());
</script>
```

For classic scripts, load `src/js/orgchart.js` followed by `src/js/orgchart-element.js`. The [46 English demos](index.html) use this form. PNG export needs `window.html2canvas`; PDF additionally needs `window.jspdf.jsPDF`. See the [PDF demo](demo/export-chart-pdf.html) for the script order. The map demo uses external OpenLayers resources.

## Package usage

```sh
npm install @dabeng/webcomponents-orgchart
```

```js
import OrgChartElement, { OrgChart } from '@dabeng/webcomponents-orgchart';
import '@dabeng/webcomponents-orgchart/style.css';

const team = new OrgChartElement({ data: datasource, nodeContent: 'title' });
document.body.append(team);
```

The named `OrgChart` export is the original imperative controller: `new OrgChart(container, options)` and `new OrgChart({ chartContainer, ...options })` retain their original behavior. The default export is the element constructor; append it where the chart should live. Do not mount both APIs into the same container. Import the library on the browser side in applications with server-side rendering.

## Component contract

- Set `element.options` or call `element.init(options)` to provide data and callbacks together. Set `element.data` to replace the datasource. Both properties can be assigned before connection or before the element definition loads. `element.data` takes precedence over `options.data` during upgrade.
- The element is its own `chartContainer`; `element.chart` is the rendered `.orgchart` or `null`. Use native node elements as method arguments. Chainable methods return the element. `element.controller` exposes the underlying instance when needed.
- HTML attributes include `direction`, `visible-level`, `node-title`, `node-content` and `chart-class`. `pan`, `zoom`, `minimap`, `export-button` and `toggle-siblings-resp` are boolean attributes: presence enables them. Removal restores the option default. All original options, including callback functions and custom icons, are available through JavaScript.
- Removing the element releases its chart, observers, interaction handlers, minimap and export controls. Reconnection rebuilds from the current datasource. Reacquire node references after a rebuild. Call `destroy()` to clear a connected chart and `init()` to render it again.

See the [API reference](API.md) for all datasource formats, options, methods, return values, events and CSS customization. For migration from 0.x, use `visibleLevel` in place of `depth`; fetch remote data before assigning it. The [on-demand loading demo](demo/ondemand-loading-data.html) shows how to load relatives when a control is activated.

## Development

Use Node.js 24 and npm. Install with `npm ci`; `npm start` serves the demo explorer at [http://localhost:3000/](http://localhost:3000/) by default. Its searchable directory selects an interactive preview and the original example source. The example title and summary appear above the preview instead of being repeated inside it. The sidebar search placeholder includes the total number of examples. The header identifies the implementation as **Web Components** and uses a 64-pixel logo on desktop and a compact 30-pixel logo on narrow screens. A colored bar marks the selected example in the directory. Use the button at the left of the header to collapse or expand the directory. On narrow screens the directory starts closed and closes after you choose an example. The URL hash links directly to the selected example. No build is needed for either the library or the demos.

| Command | Coverage |
| --- | --- |
| `npm run unit-tests` | Original controller methods and the E2E failure gate |
| `npm run integration-tests` | Rendered hierarchy, edits, options and custom-element lifecycle |
| `npm run compatibility-tests` | Option combinations and real-browser layout/export checks |
| `npm run e2e-tests` | All Cypress specs against the actual component demos |
| `npm test` | All four suites; a failing suite fails the command |

Browser tests need the Puppeteer browser and Cypress binary (`npx puppeteer browsers install` and `npx cypress install` if npm skipped their install scripts). Cypress uses Chrome by default; set `CYPRESS_BROWSER` to another installed Cypress-supported browser to override. Run one spec with `npm run e2e-tests -- test/cypress/e2e/local-datasource.cy.js`.

## Deploy the demos

Run `npm run deploy:demo` after `npm ci` from a checkout with push access to `origin`. It runs `npm run build` to assemble the static site in `demo-dist/`, then publishes it to the `gh-pages` branch without switching your working branch. After the first push, set **Settings > Pages > Deploy from a branch** to **gh-pages / (root)**. Subsequent deployments use the same command. The live site is <https://dabeng.github.io/webcomponents-orgchart/>.

## Publish a package version

Configure the npm package's **Trusted Publisher** for GitHub Actions: owner `dabeng`, repository `webcomponents-orgchart`, workflow filename `publish.yaml`. No npm token secret is needed. If the scoped package does not exist yet, an npm account with publish access to `@dabeng` can bootstrap it once with `npm publish --access public` before configuring the trusted publisher.

For subsequent releases, run `npm version patch` (or `minor` / `major`) on a clean release branch, then `git push --follow-tags`. Pushing the resulting `vX.Y.Z` tag triggers the workflow, which checks that the tag matches the package version, runs `npm test`, and publishes the public package with provenance. Deploying the demos does not publish an npm version.
