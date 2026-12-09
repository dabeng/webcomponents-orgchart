![OrgChart Web Components](./cover.jpg)

# OrgChart Web Components 8.0.0

[English](README.md) | [简体中文](README.zh-cn.md) | [繁體中文](README.zh-tw.md)

`<org-chart>` draws an interactive organization chart from your data. It is the native JavaScript custom element for the MIT-licensed OrgChart 8.0.0 engine. No jQuery, TypeScript or build step is required.

**Other versions:** [Vanilla JavaScript](https://dabeng.github.io/orgchartjs/) · [Vanilla TypeScript](https://github.com/dabeng/OrgChart) · [Vue.js](https://dabeng.github.io/vue-orgchart/) · [Angular](https://dabeng.github.io/angular-orgchart/) · [React](https://dabeng.github.io/react-orgchart/)

[Installation](#installation) · [Demos](#demos) · [Data](#data) · [Options](#options) · [Methods](#methods) · [Events](#events) · [Detailed API reference](./API.md)

## Foreword

[jOrgChart](https://github.com/wesnolte/jOrgChart) used nested tables to draw a hierarchy. [OrgChart](https://github.com/dabeng/OrgChart) took that idea forward with nested lists. This version keeps the chart in **light DOM**: you can style a node with page CSS, find it with `querySelector()` and listen for its events directly on `<org-chart>`.

## Features

- Start with a JSON tree, flat database rows, an HTML list or grouped family records. Fetch remote data in your application and add branches as they arrive.
- Choose from four orientations, mix horizontal and vertical branches, or pack wide teams into a compact layout.
- Expand and collapse relatives, pan, zoom or navigate a large chart with a minimap.
- Edit the hierarchy by API or drag and drop, then save the result as a tree or flat rows.
- Customize node labels, markup and icons. Export the chart as PNG or PDF.

## Installation

With a bundler, install the package and import its stylesheet:

```sh
npm install @dabeng/webcomponents-orgchart
```

```js
import OrgChartElement from '@dabeng/webcomponents-orgchart';
import '@dabeng/webcomponents-orgchart/style.css';

const team = new OrgChartElement({
  data: { id: 'team', name: 'Team', children: [{ id: 'design', name: 'Design' }] }
});
document.body.append(team);
```

Importing the package registers `<org-chart>`; its default export is the element constructor. The named `OrgChart` export is the imperative controller and accepts `new OrgChart(container, options)` or `new OrgChart({ chartContainer, ...options })`. Do not mount both APIs in the same container. In server-rendered applications, import the package on the browser side only.

Without a bundler, serve the repository over HTTP and use the [browser example](#browser-usage) below.

## Development

From the repository root, use Node.js 24 and npm:

```sh
npm ci
npm start
```

Open [http://localhost:3000/](http://localhost:3000/) to search the demos and see the selected example's preview and source. Copy its URL to share the selection. No build is needed to run the library or demos.

| Command | Coverage |
| --- | --- |
| `npm run unit-tests` | Controller methods and propagation of Cypress failures |
| `npm run integration-tests` | Rendered hierarchy, edits, options and custom-element lifecycle |
| `npm run compatibility-tests` | Option combinations and real-browser layout/export checks |
| `npm run e2e-tests` | All Cypress specs against the component demos |
| `npm test` | All four suites; a failure in any suite fails the command |

Browser tests need Chrome. If npm skipped browser downloads, run `npx puppeteer browsers install chrome` and `npx cypress install`. To use another installed, Cypress-supported browser for E2E tests, set `CYPRESS_BROWSER`.

### Deploy the demos or publish a release

- **Demos:** `npm run build` assembles the static site in `demo-dist/`. With push access to `origin`, `npm run deploy:demo` builds and publishes it to `gh-pages` without switching branches. After the first push, set **Settings → Pages → Deploy from a branch → gh-pages / (root)**.
- **npm:** Configure the package's GitHub Actions **Trusted Publisher** for `dabeng/webcomponents-orgchart`, workflow `publish.yaml`; no npm token secret is needed. If the package does not exist yet, an authorized maintainer can bootstrap it with `npm publish --access public`. On a clean release branch, run `npm version patch` (or `minor` / `major`), then `git push --follow-tags`. The workflow checks the `vX.Y.Z` tag, runs `npm test` and publishes with provenance. Deploying demos does not publish the package.

## [Demos](https://dabeng.github.io/webcomponents-orgchart/)

All 46 examples include an interactive chart and its source. Pick a task:

### Data and layout

- **Load a hierarchy:** [local JSON](https://dabeng.github.io/webcomponents-orgchart/#local-datasource), [flat rows](https://dabeng.github.io/webcomponents-orgchart/#flat-datasource) or [an HTML list](https://dabeng.github.io/webcomponents-orgchart/#ul-datasource). For remote data, see [fetch the whole tree](https://dabeng.github.io/webcomponents-orgchart/#ajax-datasource), [load a branch on demand](https://dabeng.github.io/webcomponents-orgchart/#ondemand-loading-data) and [replace the data](https://dabeng.github.io/webcomponents-orgchart/#reload-data).
- **Change direction:** top to bottom is the default. Try [bottom to top](https://dabeng.github.io/webcomponents-orgchart/#bottom2top), [left to right](https://dabeng.github.io/webcomponents-orgchart/#left2right) or [right to left](https://dabeng.github.io/webcomponents-orgchart/#right2left).
- **Fit a wide or deep tree:** [switch to vertical at a level](https://dabeng.github.io/webcomponents-orgchart/#vertical-level), [mark a single hybrid branch](https://dabeng.github.io/webcomponents-orgchart/#data-prop-hybrid) or [pack children together](https://dabeng.github.io/webcomponents-orgchart/#data-prop-compact). Compare [level offsets](https://dabeng.github.io/webcomponents-orgchart/#level-offset), [variable node widths](https://dabeng.github.io/webcomponents-orgchart/#nodes-of-different-widths), [responsive layout](https://dabeng.github.io/webcomponents-orgchart/#responsive-design) and [10,000 nodes](https://dabeng.github.io/webcomponents-orgchart/#10000-nodes).
- **Draw a family:** [group spouses and descendants](https://dabeng.github.io/webcomponents-orgchart/#family-tree), [convert flat family records](https://dabeng.github.io/webcomponents-orgchart/#family-tree-with-flat-datasource) or [show custom family properties](https://dabeng.github.io/webcomponents-orgchart/#familytree-custom-properties).

### Navigation, editing and export

- **Explore a chart:** [pan and zoom](https://dabeng.github.io/webcomponents-orgchart/#pan-zoom), [drag the minimap viewport](https://dabeng.github.io/webcomponents-orgchart/#minimap), [center on a selection](https://dabeng.github.io/webcomponents-orgchart/#center-on-selected-node), [filter nodes](https://dabeng.github.io/webcomponents-orgchart/#filter-node), [trace a reporting line](https://dabeng.github.io/webcomponents-orgchart/#report-path) or [highlight relatives](https://dabeng.github.io/webcomponents-orgchart/#get-related-nodes).

  ![Chart with a minimap showing the visible area](https://dabeng.github.io/OrgChart/img/minimap.png)

- **Control visibility:** [collapse a branch initially](https://dabeng.github.io/webcomponents-orgchart/#default-collapsed), [expand to a given depth](https://dabeng.github.io/webcomponents-orgchart/#expand-to-given-depth) or [toggle siblings on one side](https://dabeng.github.io/webcomponents-orgchart/#toggle-sibs-resp).
- **Edit and save:** [edit a tree](https://dabeng.github.io/webcomponents-orgchart/#edit-chart), [edit a hybrid tree](https://dabeng.github.io/webcomponents-orgchart/#edit-hybrid-chart), [drag nodes](https://dabeng.github.io/webcomponents-orgchart/#drag-drop) or [drag across hybrid branches](https://dabeng.github.io/webcomponents-orgchart/#drag-drop-hybrid-chart). Read back [the hierarchy](https://dabeng.github.io/webcomponents-orgchart/#get-hierarchy) or [flat records](https://dabeng.github.io/webcomponents-orgchart/#get-flat-datasource).
- **Customize nodes:** [color by class](https://dabeng.github.io/webcomponents-orgchart/#color-coded), [decorate with `createNode`](https://dabeng.github.io/webcomponents-orgchart/#option-createNode), [supply a template](https://dabeng.github.io/webcomponents-orgchart/#custom-template) or [replace icons](https://dabeng.github.io/webcomponents-orgchart/#custom-icons).
- **Export or integrate:** [PNG](https://dabeng.github.io/webcomponents-orgchart/#export-chart), [PNG with portraits](https://dabeng.github.io/webcomponents-orgchart/#export-chart-with-pictures), [PDF](https://dabeng.github.io/webcomponents-orgchart/#export-chart-pdf) or [connect a chart to an OpenLayers map](https://dabeng.github.io/webcomponents-orgchart/#integrate-map).
- **Combine options:** [hybrid layout and navigation](https://dabeng.github.io/webcomponents-orgchart/#options-hybrid-navigation), [compact layout and drag rules](https://dabeng.github.io/webcomponents-orgchart/#options-compact-drag), [horizontal layout and templates](https://dabeng.github.io/webcomponents-orgchart/#options-horizontal-template), or [navigation and PDF export](https://dabeng.github.io/webcomponents-orgchart/#options-export-navigation).

### Run the demos and regression checks locally

Start the explorer as described in [Development](#development). To check expand/collapse interactions or family-tree behavior independently, run the corresponding Cypress spec:

```sh
npm run e2e-tests -- test/cypress/e2e/demo-collapse.cy.js
npm run e2e-tests -- test/cypress/e2e/family-tree.cy.js
```

## Usage

### Browser usage

From an HTML page in the repository root, load the stylesheet, declare the element and import the module once:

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

For classic scripts, keep the stylesheet and load `src/js/orgchart.js` followed by `src/js/orgchart-element.js` before assigning data, as in the [local JSON example](demo/local-datasource.html). PNG export needs `window.html2canvas`; PDF also needs `window.jspdf.jsPDF`. See the [PDF example](demo/export-chart-pdf.html) for script order.

### Component contract

- Set `element.options` or call `element.init(options)` to provide data and callbacks together. Set `element.data` to replace the datasource. Both properties can be assigned before connection or before the element definition loads. `element.data` takes precedence over `options.data` during upgrade.
- The element is its own `chartContainer`; `element.chart` is the rendered `.orgchart` or `null`. Use native node elements as method arguments. Chainable methods return the element. `element.controller` exposes the underlying instance when needed.
- HTML attributes include `direction`, `visible-level`, `node-title`, `node-content` and `chart-class`. `pan`, `zoom`, `minimap`, `export-button` and `toggle-siblings-resp` are boolean attributes: presence enables them. Removal restores the option default. All original options, including callback functions and custom icons, are available through JavaScript.
- Removing the element releases its chart, observers, interaction handlers, minimap and export controls. Reconnection rebuilds from the current datasource. Reacquire node references after a rebuild. Call `destroy()` to clear a connected chart and `init()` to render it again.

`data` and `options` are writable; `chart`, `chartContainer`, `datasource` and `controller` are read-only getters. `datasource` is the normalized, live tree, not a persistence snapshot. Write settings through `setOptions()` or the `options` setter rather than mutating the object returned by the getter.

### Data

| Format | What to assign to `element.data` |
| --- | --- |
| Nested tree | One root object; each node's `children` holds direct reports. |
| Flat rows | For example, `[{ id: 2, parent_id: 0, name: 'Support' }, { id: 0, name: 'Operations' }]`. Roots omit `parent_id` or set it to `null`; nonempty input must have exactly one root. IDs may be nonempty strings or finite numbers (`0` is valid, `1` and `'1'` match). Invalid or duplicate IDs, missing parents and cycles are rejected. |
| Grouped family | For example, `[[{ id: 'a', name: 'Alex' }, { id: 'b', name: 'Sam', children: [[{ id: 'c', name: 'Lee' }]] }]]`. Each inner array groups household members; descendants belong to the corresponding member. |
| HTML list | An actual `HTMLUListElement`, not a selector or HTML string. The first root `li` and its nested `ul` elements supply the nodes. |

The engine copies node records and child arrays. Flat rows may arrive in any order; siblings retain their input order. For family trees, `parent_id` alone cannot describe spouses: group flat records by `family_id` in your application before assigning the grouped arrays, as in the [flat family example](demo/family-tree-with-flat-datasource.html).

### Node data fields

| Field | Meaning |
| --- | --- |
| `id`, `name`, `title` | Give each node a unique ID for snapshots. `name` is the default label; to display `title` below it, set **the chart option** `nodeContent: 'title'`. |
| `children`, `parent_id` | Direct descendants in a tree, or the parent ID in flat input. |
| `collapsed`, `className` | Hide this node's children initially, or add CSS classes to the node. |
| `hybrid`, `compact` | Arrange a branch vertically or in compact groups. |
| `outsider` | Mark an outside member in a family tree. Custom fields are also available to templates and callbacks. |

### Options

Assign a JavaScript options object or a `setOptions()` patch. Only the attributes listed under [Component contract](#component-contract) are reflected into configuration. Boolean attributes are true even if written as `pan="false"`; remove the attribute or pass `false` in JavaScript to turn it off.

| Option | Type and default | Behavior |
| --- | --- | --- |
| `data` | object, array or `HTMLUListElement`; unset | Required to render; can also be set directly on the element. |
| `nodeId`, `nodeTitle`, `nodeContent` | strings; `id`, `name`, unset | Data field names for the ID, title and optional second line. Default labels render as text. |
| `nodeTemplate` | `(data) => string`; unset | Replaces the node content with trusted or sanitized HTML. |
| `createNode`, `initCompleted` | `(node, data) => void`, `(chart) => void`; unset | Per-node hook before hover controls exist, and post-render hook receiving the chart element. |
| `direction` | `t2b`, `b2t`, `l2r`, `r2l`; `t2b` | Top to bottom, bottom to top, left to right, or right to left. |
| `visibleLevel` | nonnegative integer or boolean; `999` | Root level is 1. `true` uses 999, `false` uses 1, `0` hides all initial nodes. The `visible-level` attribute takes a numeric string. |
| `verticalLevel`, `compact` | integer ≥ 2; boolean or `(data) => boolean`; unset | Start vertical layout at a level, or pack all or selected branches. Vertical layout takes precedence. |
| `toggleSiblingsResp` | boolean; `false` | Left and right controls toggle their own side independently. |
| `chartClass`, `icons` | string; partial class map; empty string, built-in `oci` classes | Add classes to `.orgchart` or override `theme`, `parentNode`, `expandToUp`, `collapseToDown`, `collapseToLeft`, `expandToRight`, `backToCompact`, `backToLoose`, `collapsed`, `expanded`, or `spinner`. Load any external icon stylesheet yourself. |
| `pan`, `zoom`, `minimap` | booleans; `false` each | Background drag, wheel/pinch zoom and overview navigation. Minimap wheel zoom also works with `zoom: false`. |
| `zoomoutLimit`, `zoominLimit` | numbers; `0.5`, `7` | Inclusive bounds. Both must be finite and positive and the lower bound cannot exceed the upper bound. Otherwise throws `RangeError`. |
| `draggable`, `drag` | booleans; disabled | Enable node reparenting; `draggable` wins when both are supplied in one patch. |
| `dropCriteria` | `(draggedNode, oldParent, dropZone) => boolean`; unset | Receives DOM elements (`oldParent` may be `null`); return `false` to reject a target. |
| `exportButton`, `exportButtonName` | boolean, string; `false`, `Export` | Show and label the download button. |
| `exportFilename`, `exportFileextension`, `exportScale` | string, `png` or `pdf`, number; `OrgChart`, `png`, `2` | Base name without extension, format and canvas resolution multiplier. Nonpositive scale falls back to 1. |

### Methods

Call these on `<org-chart>` itself. Pass current native `.node` elements, not records or IDs. Reacquire affected elements after a rebuild. Unless specified, methods return `void`.

| Method | Contract |
| --- | --- |
| `init(options?)`, `destroy()` | Rebuild using an optional patch or release chart resources. Both return the element. |
| `setOptions(patch)`, `setOptions(name, value)` | Returns the element. Navigation and export filename/format/scale can update in place; data, layout and renderer changes rebuild. |
| `addAncestors(data, parentId)`, `addParent(currentRoot, data)` | Attach the old root beneath the specified ID in a new ancestor tree, or wrap the current root with one parent record. |
| `addChildren(node, data)`, `addDescendants(data, parent)` | Append regular child arrays or grouped family arrays; note the reversed argument order. |
| `addSiblings(node, data)` | Add peer records or family groups; for an ordinary root, supply a new parent record with the new peers in `children`. |
| `removeNodes(node)` | Remove the node and its descendants; removing the ordinary tree root clears the chart. |
| `getHierarchy(includeNodeData = false)` | Returns IDs and children, or full records when `true`. Family groups are preserved. Returns a diagnostic string for an absent or empty chart or missing IDs. |
| `getFlatDatasource()` | Returns depth-first records with current `parent_id` (`null` for roots) and generated `family_id` for families. Same diagnostics; regroup families before loading them again. |
| `getParent(node)`, `getChildren(node)`, `getSiblings(node)` | Return a parent element or `null`, and arrays for children and siblings. |
| `getRelatedNodes(node, relation)`, `getNodeState(node, relation?)` | Relation is `parent`, `children` or `siblings`. The first returns the corresponding DOM query result; the second returns `{ exist, visible }` for loaded relations (or the node itself if omitted). |
| `hideParent(node)`, `showParent(node)`, `hideChildren(node)`, `showChildren(node)` | Hide or reveal relatives without deleting their data. |
| `hideSiblings(node, side?)`, `showSiblings(node, side?)` | Pass `left` or `right` for one side; omit for both. |
| `attachMinimap()`, `detachMinimap()`, `updateMinimap(forceRefresh?)` | Create, remove or synchronously refresh the minimap. `true` also redraws preview nodes; prefer `setOptions('minimap', value)` for persistent enablement. |
| `setChartScale(chart, multiplier, anchor?)` | Pass `element.chart` and a positive relative multiplier (`1.2` = +20%). Optional `{ x, y }` in viewport coordinates stays fixed; defaults to the container center. |
| `export(filename?, extension?)` | Uses option defaults. Returns `false` if busy or unavailable, or a promise for the canvas after download; rejects on failure. |
| `exportPNG(canvas, filename)`, `exportPDF(canvas, filename, scale?)` | Download a prepared canvas. Supply a base name without extension; PDF scale defaults to 1. |

For migration from 0.x, use `visibleLevel` in place of `depth`. Fetch remote data before assigning it, or append fetched relatives with `addChildren()` or `addAncestors()` as in the [on-demand loading demo](demo/ondemand-loading-data.html).

For example, after rendering the `team` chart above, add a direct report and take a snapshot that includes names and titles:

```js
const director = team.chart.querySelector('.node');
team.addChildren(director, [{ id: 'analyst', name: 'Alex', title: 'Analyst' }]);
const snapshot = team.getHierarchy(true);
```

### Events

Use `element.addEventListener()` with the full event name. Events bubble from the chart or node through the custom element, so listeners on the element survive chart rebuilds.

| Event | Contract |
| --- | --- |
| `init.orgchart` | After rendering. `event.target` is the chart; attach before assigning data if you need the first event. |
| `show-children.orgchart`, `hide-children.orgchart` | A node control revealed or hid a relation. Substitute `parent` or `siblings` for `children`. |
| `nodedrop.orgchart` | Before a node moves; `detail` contains `draggedNode`, `dragZone` (old parent) and `dropZone` (new parent). Use `preventDefault()` to cancel. |
| `otherdropped.orgchart` | On a drop from outside the chart; read `detail.draggedItem` and `detail.dropZone`. |
| `export-error.orgchart` | `export()` failed; read `detail.error` and handle the rejected promise. |

For example, with dragging enabled, reject drops onto nodes whose data has `className: 'no-reports'`:

```js
team.addEventListener('nodedrop.orgchart', (event) => {
  if (event.detail.dropZone.classList.contains('no-reports')) event.preventDefault();
});
```

### Tips

- **Why aren't there any arrows?** Hover a node with loaded relatives. The controls are created on hover and removed on mouse leave; they do not represent relatives still on the server. Use your own request button for on-demand loading.
- **Why does `pan="false"` still enable panning?** Boolean HTML attributes are enabled by presence. Remove `pan`, or use `team.setOptions('pan', false)`.
- **How do I style just one chart?** Set `chart-class="sales"` on that element, then target `.orgchart.sales .node .title` in your stylesheet. There is no shadow root to cross. See the [data and lifecycle reference](./API.md#data-and-lifecycle-contracts) for more on styling and rebuilds.

## Browser Compatibility

Use a modern browser with native Custom Elements, ES modules (for module imports), private class fields, `Object.hasOwn()` and CSS `:has()` for chart layout. The browser regression suite exercises Chrome; it does not establish minimum versions for other browsers. Internet Explorer is not supported.
