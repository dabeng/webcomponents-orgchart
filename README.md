![OrgChart Web Components](./cover.jpg)

# OrgChart Web Components

[简体中文](./README.zh-cn.md) | [繁體中文](./README.zh-tw.md)

`<org-chart>` draws an interactive organization chart from your data. It is the native JavaScript custom element for the MIT-licensed OrgChart 8.0.0 engine. No jQuery, TypeScript or build step is required.

**Other versions:** [Vanilla JavaScript](https://dabeng.github.io/orgchartjs/) · [Vanilla TypeScript](https://github.com/dabeng/OrgChart) · [Vue.js](https://dabeng.github.io/vue-orgchart/) · [Angular](https://dabeng.github.io/angular-orgchart/) · [React](https://dabeng.github.io/react-orgchart/)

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

## [Demos](https://dabeng.github.io/webcomponents-orgchart/demo/)

- [Render a chart with 10,000 nodes](https://dabeng.github.io/webcomponents-orgchart/demo/#10000-nodes)

![Render a chart with 10,000 nodes](https://dabeng.github.io/OrgChart/img/10000-nodes.png)

- [Build a chart from an HTML list](https://dabeng.github.io/webcomponents-orgchart/demo/#ul-datasource)

- [Build a chart from local JSON](https://dabeng.github.io/webcomponents-orgchart/demo/#local-datasource)

- [Load flat records with `parent_id`](https://dabeng.github.io/webcomponents-orgchart/demo/#flat-datasource)

Assign the rows directly to `data`. A nonempty array must have one root; its `parent_id` is `null` or omitted.

- [Pan and zoom the chart](https://dabeng.github.io/webcomponents-orgchart/demo/#pan-zoom)

- [Draw the chart from bottom to top](https://dabeng.github.io/webcomponents-orgchart/demo/#bottom2top)

Top to bottom (`t2b`) is the default; use `direction: 'b2t'` to reverse it.

- [Draw the chart from left to right](https://dabeng.github.io/webcomponents-orgchart/demo/#left2right)

- [Draw the chart from right to left](https://dabeng.github.io/webcomponents-orgchart/demo/#right2left)

- [Toggle left and right siblings independently](https://dabeng.github.io/webcomponents-orgchart/demo/#toggle-sibs-resp)

- [Fetch the entire hierarchy from a remote source](https://dabeng.github.io/webcomponents-orgchart/demo/#ajax-datasource)

- [Load relatives on demand](https://dabeng.github.io/webcomponents-orgchart/demo/#ondemand-loading-data)

![Load relatives on demand](https://dabeng.github.io/OrgChart/img/ondemand-loading-data.gif)

Application code owns the request buttons and fetches the data. Insert the result with `addChildren()` or `addAncestors()`; built-in expand/collapse controls only reflect loaded relations.

- [Customize a node with `createNode`](https://dabeng.github.io/webcomponents-orgchart/demo/#option-createNode)

- [Export the chart as PNG](https://dabeng.github.io/webcomponents-orgchart/demo/#export-chart)

Load [html2canvas](https://github.com/niklasvh/html2canvas) before exporting. Use `exportButton: true` or call `oc.export()`.

- [Export a chart containing portraits](https://dabeng.github.io/webcomponents-orgchart/demo/#export-chart-with-pictures)

![Export a chart containing portraits](https://dabeng.github.io/OrgChart/img/export-chart-with-pictures.png)

For cross-origin portraits, use `crossorigin="anonymous"` on the image and allow the request in the image server's CORS response.

- [Export the chart as PDF](https://dabeng.github.io/webcomponents-orgchart/demo/#export-chart-pdf)

Load [jsPDF](https://github.com/parallax/jsPDF) in addition to html2canvas and set `exportFileextension: 'pdf'`.

- [Connect a chart to an OpenLayers map](https://dabeng.github.io/webcomponents-orgchart/demo/#integrate-map)

- [Add and remove nodes interactively](https://dabeng.github.io/webcomponents-orgchart/demo/#edit-chart)

Use `addParent()`, `addSiblings()`, `addChildren()` and `removeNodes()` to edit loaded nodes.

- [Edit a chart with mixed horizontal and vertical branches](https://dabeng.github.io/webcomponents-orgchart/demo/#edit-hybrid-chart)

- [Change reporting lines by dragging nodes](https://dabeng.github.io/webcomponents-orgchart/demo/#drag-drop)

Enable `draggable` and supply `dropCriteria` to reject specific targets.

- [Save the current hierarchy with `getHierarchy()`](https://dabeng.github.io/webcomponents-orgchart/demo/#get-hierarchy)

Pass `true` to include node data, not just IDs and children.

- [Save the current hierarchy as flat records](https://dabeng.github.io/webcomponents-orgchart/demo/#get-flat-datasource)

- [Color-code nodes by CSS class](https://dabeng.github.io/webcomponents-orgchart/demo/#color-coded)

- [Switch to vertical layout from a given level](https://dabeng.github.io/webcomponents-orgchart/demo/#vertical-level)

Use `verticalLevel` to specify where vertical layout begins. It takes precedence over compact layout at those levels.

- [Collapse selected branches initially](https://dabeng.github.io/webcomponents-orgchart/demo/#default-collapsed)

Set `collapsed: true` on the node whose children should start hidden.

- [Expand descendants to a given depth](https://dabeng.github.io/webcomponents-orgchart/demo/#expand-to-given-depth)

- [Refresh the chart with new data or options](https://dabeng.github.io/webcomponents-orgchart/demo/#reload-data)

Assign new `data` or call `init({ data, ...options })` on the existing element.

- [Render a custom node template](https://dabeng.github.io/webcomponents-orgchart/demo/#custom-template)

- [Place a node at a specific level](https://dabeng.github.io/webcomponents-orgchart/demo/#level-offset)

![Place a node at a specific level](https://dabeng.github.io/OrgChart/img/level-offset.png)

This example uses a custom `levelOffset` field, the `createNode` callback and CSS variables; `levelOffset` is not a built-in chart option.

- [Use different widths for individual nodes](https://dabeng.github.io/webcomponents-orgchart/demo/#nodes-of-different-widths)

![Use different widths for individual nodes](https://dabeng.github.io/OrgChart/img/nodes-of-different-widths.png)

- [Adapt the chart to a narrow viewport](https://dabeng.github.io/webcomponents-orgchart/demo/#responsive-design)

- [Drag nodes in a hybrid chart](https://dabeng.github.io/webcomponents-orgchart/demo/#drag-drop-hybrid-chart)

- [Arrange only selected branches vertically](https://dabeng.github.io/webcomponents-orgchart/demo/#data-prop-hybrid)

![Arrange only selected branches vertically](https://dabeng.github.io/OrgChart/img/data-prop-hybrid.png)

Set `hybrid: true` on a node to arrange its descendants vertically.

- [Replace built-in icons with Font Awesome](https://dabeng.github.io/webcomponents-orgchart/demo/#custom-icons)

- [Pack a branch with many children into a compact layout](https://dabeng.github.io/webcomponents-orgchart/demo/#data-prop-compact)

![Pack a branch with many children into a compact layout](https://dabeng.github.io/OrgChart/img/data-prop-compact.png)

Set `compact: true` on a node to pack that branch. Compact editing and dragging can replace rendered nodes; query them again after the edit.

- [Draw a family tree with spouse groups](https://dabeng.github.io/webcomponents-orgchart/demo/#family-tree)

![Draw a family tree with spouse groups](https://dabeng.github.io/OrgChart/img/family-tree.png)

Each inner array groups household members. Add descendants to the `children` of the member they belong to:

```js
oc.data = [
  [
    { id: 'alex', name: 'Alex' },
    {
      id: 'sam', name: 'Sam', outsider: true,
      children: [[{ id: 'lee', name: 'Lee' }]]
    }
  ]
];
```

- [Build the same family tree from flat records](https://dabeng.github.io/webcomponents-orgchart/demo/#family-tree-with-flat-datasource)

The demo groups rows by `family_id` and attaches groups by `parent_id` before rendering. `family_id` alone is not a built-in input format.

- [Add custom property tags to a family tree](https://dabeng.github.io/webcomponents-orgchart/demo/#familytree-custom-properties)

![Add custom property tags to a family tree](https://dabeng.github.io/OrgChart/img/familytree-custom-properties.png)

- [Navigate the chart with a minimap](https://dabeng.github.io/webcomponents-orgchart/demo/#minimap)

![Navigate the chart with a minimap](https://dabeng.github.io/OrgChart/img/minimap.png)

Enable `minimap`, then drag the viewport rectangle to pan or use the wheel over the preview to zoom.

- [Center the chart on the selected node](https://dabeng.github.io/webcomponents-orgchart/demo/#center-on-selected-node)

- [Filter the chart by node name](https://dabeng.github.io/webcomponents-orgchart/demo/#filter-node)

- [Highlight a reporting path](https://dabeng.github.io/webcomponents-orgchart/demo/#report-path)

- [Highlight parents, children or siblings](https://dabeng.github.io/webcomponents-orgchart/demo/#get-related-nodes)

- [Combine hybrid layout, depth, sibling toggles and navigation](https://dabeng.github.io/webcomponents-orgchart/demo/#options-hybrid-navigation)

- [Combine compact layout, drop rules, pan and zoom](https://dabeng.github.io/webcomponents-orgchart/demo/#options-compact-drag)

- [Combine horizontal layout, custom fields, templates and icons](https://dabeng.github.io/webcomponents-orgchart/demo/#options-horizontal-template)

- [Combine bottom-to-top layout, navigation and PDF export](https://dabeng.github.io/webcomponents-orgchart/demo/#options-export-navigation)

### How to start up demos locally

See [Development](#development) for prerequisites and local startup.

### Expand/collapse regression tests

Checks the demo inventory and expand/collapse controls at desktop and narrow widths, including keyboard activation and real CSS transition frames.

```sh
npm run e2e-tests -- test/cypress/e2e/demo-collapse.cy.js
```

### Family tree regression tests

Checks grouped descendants, sibling relationships, ancestor visibility, keyboard controls and restoration after repeated toggles.

```sh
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

### Structure of Datasource

Assign a root object containing its direct reports in `children`:

```js
const oc = document.querySelector('org-chart');
oc.options = {
  nodeContent: 'title',
  data: {
    id: 'director', name: 'Lao Lao', title: 'Director',
    children: [
      { id: 'design', name: 'Bo Miao', title: 'Design Manager' },
      { id: 'engineering', name: 'Su Miao', title: 'Engineering Manager' }
    ]
  }
};
```

| Format | What to assign to `element.data` | What to assign to `element.data` |
| --- | --- |
| Nested tree | One root object; each node's `children` holds direct reports. |
| Flat rows | For example, `[{ id: 2, parent_id: 0, name: 'Support' }, { id: 0, name: 'Operations' }]`. Roots omit `parent_id` or set it to `null`; nonempty input must have exactly one root. IDs may be nonempty strings or finite numbers (`0` is valid, `1` and `'1'` match). Invalid or duplicate IDs, missing parents and cycles are rejected. |
| Grouped family | For example, `[[{ id: 'a', name: 'Alex' }, { id: 'b', name: 'Sam', children: [[{ id: 'c', name: 'Lee' }]] }]]`. Each inner array groups household members; descendants belong to the corresponding member. |
| HTML list | An actual `HTMLUListElement`, not a selector or HTML string. The first root `li` and its nested `ul` elements supply the nodes. |

#### Flat Arrays with parent_id

Pass database rows directly as a one-dimensional array; no external converter is required:

```js
const oc = document.querySelector('org-chart');
oc.init({
  data: [
    { id: 1, name: 'ELECTRONICS', parent_id: null },
    { id: 2, name: 'TELEVISIONS', parent_id: 1 },
    { id: 3, name: 'LCD', parent_id: 2 }
  ]
});
```

Each nonempty array must have exactly one root, identified by `parent_id: null` or an omitted `parent_id`. IDs use the `nodeId` option (default `id`); numeric and string forms of the same ID match, and zero is valid. Rows may appear in any order; siblings retain their input order. Duplicate IDs, missing parents, missing/invalid IDs and cycles throw an error. An empty array renders no nodes.

OrgChart copies each row and derives `children` from `parent_id`, retaining other fields for `nodeTitle`, `nodeContent` and `createNode`. The original rows are not modified. Internally the datasource becomes a nested tree; editing, option changes and `getHierarchy()` use that tree, not a synchronized flat-table export. Existing two-dimensional family-tree arrays remain supported. See the [complete demo](demo/flat-datasource.html).

Node relations are derived from the current loaded structure. Expand/collapse and compact-layout controls appear on mouse hover and are removed as soon as the mouse leaves, even if the node or a control retains focus. Selected-node highlighting is preserved; focus or clicks alone do not show controls. Touch selection remains supported. A control involved in loading stays hidden until loading finishes. Hovered controls can be focused and activated with Enter or Space.

The `createNode` callback runs without prebuilt interaction controls; customize icons through `icons` rather than querying initial arrow elements. For on-demand loading, create application-owned request buttons through `createNode` and handle requests with event delegation. Keep their behavior selectors separate from built-in controls, then insert loaded nodes with `addAncestors()`, `addChildren()`, or `addDescendants()`. `getNodeState()` describes loaded relations, not data that may exist on a server. The former relationship field and relation-preprocessing method are no longer supported.

### Data Props

| Field | Meaning |
| --- | --- |
| `id`, `name`, `title` | Give each node a unique ID for snapshots. `name` is the default label; to display `title` below it, set **the chart option** `nodeContent: 'title'`. |
| `children`, `parent_id` | Direct descendants in a tree, or the parent ID in flat input. |
| `collapsed`, `className` | Hide this node's children initially, or add CSS classes to the node. |
| `hybrid`, `compact` | Arrange a branch vertically or in compact groups. |
| `outsider` | Mark an outside member in a family tree. Custom fields are also available to templates and callbacks. |

### Options
<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Type</th>
      <th>Required</th>
      <th>Default</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>data</td>
      <td>object / array / HTMLUListElement</td>
      <td>yes</td>
      <td></td>
      <td>Datasource: a JSON tree object, flat parent_id rows, grouped family-tree arrays, or an HTML ul element. Flat rows and UL data are normalized internally so later option changes retain edits.</td>
    </tr>
    <tr>
      <td>pan</td>
      <td>boolean</td>
      <td>no</td>
      <td>false</td>
      <td>Users could pan the orgchart by mouse drag&drop if they enable this option.</td>
    </tr>
    <tr>
      <td>zoom</td>
      <td>boolean</td>
      <td>no</td>
      <td>false</td>
      <td>Users could zoomin/zoomout the orgchart by mouse wheel if they enable this option.</td>
    </tr>
    <tr>
      <td>minimap</td>
      <td>boolean</td>
      <td>no</td>
      <td>false</td>
      <td>Displays an overview navigator. Drag its viewport to move the chart, or use the wheel over the minimap to zoom. Minimap wheel zoom remains available when zoom is false.</td>
    </tr>
    <tr>
      <td>zoominLimit</td>
      <td>number</td>
      <td>no</td>
      <td>7</td>
      <td>Inclusive maximum scale. Zoom steps are clamped to this bound. Limits must be finite, positive, and ordered.</td>
    </tr>
    <tr>
      <td>zoomoutLimit</td>
      <td>number</td>
      <td>no</td>
      <td>0.5</td>
      <td>Inclusive minimum scale. It must not exceed zoominLimit. Invalid limits throw a RangeError before the chart is replaced.</td>
    </tr>
    <tr>
      <td>direction</td>
      <td>string</td>
      <td>no</td>
      <td>"t2b"</td>
      <td>The available values are t2b(implies "top to bottom", it's default value), b2t(implies "bottom to top"), l2r(implies "left to right"), r2l(implies "right to left").</td>
    </tr>
    <tr>
      <td>verticalLevel</td>
      <td>integer(>=2)</td>
      <td>no</td>
      <td></td>
      <td>Users can make use of this option to align the nodes vertically from the specified level.</td>
    </tr>
    <tr>
      <td>toggleSiblingsResp</td>
      <td>boolean</td>
      <td>no</td>
      <td>false</td>
      <td>Once enable this option, users can show/hide left/right sibling nodes respectively by clicking left/right arrow.</td>
    </tr>
    <tr>
      <td>visibleLevel</td>
      <td>nonnegative integer or boolean</td>
      <td>no</td>
      <td>999</td>
      <td>It indicates the initially expanded depth. true uses the default depth (999); false shows the first level; 0 hides all initial nodes. Deeper branches can be expanded later.</td>
    </tr>
    <tr>
      <td>nodeTitle</td>
      <td>string</td>
      <td>no</td>
      <td>"name"</td>
      <td>It sets one property of datasource as text content of title section of orgchart node. In fact, users can create a simple orghcart with only nodeTitle option.</td>
    </tr>
    <tr>
      <td>nodeContent</td>
      <td>string</td>
      <td>no</td>
      <td></td>
      <td>It sets one property of datasource as text content of content section of orgchart node.</td>
    </tr>
    <tr>
      <td>nodeId</td>
      <td>string</td>
      <td>no</td>
      <td>"id"</td>
      <td>It sets one property of datasource as unique identifier of every orgchart node.</td>
    </tr>
    <tr>
      <td>nodeTemplate</td>
      <td>function</td>
      <td>no</td>
      <td></td>
      <td>It's a template generation function used to customize any complex internal structure of node. It receives only one parameter: "data" stands for json datasoure which will be used to render one node.</td>
    </tr>
    <tr>
      <td>createNode</td>
      <td>function</td>
      <td>no</td>
      <td></td>
      <td>It's a callback function used to customize every orgchart node. It receives two parameters: "node" stands for the single node element; "data" stands for datasource of single node.</td>
    </tr>
    <tr>
      <td>exportButton</td>
      <td>boolean</td>
      <td>no</td>
      <td>false</td>
      <td>It enable the export button for orgchart.</td>
    </tr>
    <tr>
      <td>exportButtonName</td>
      <td>string</td>
      <td>no</td>
      <td>"Export"</td>
      <td>It's export button name.</td>
    </tr>
    <tr>
      <td>exportFilename</td>
      <td>string</td>
      <td>no</td>
      <td>"OrgChart"</td>
      <td>It's filename when you export current orgchart as a picture.</td>
    </tr>
    <tr>
      <td>exportFileextension</td>
      <td>string</td>
      <td>no</td>
      <td>"png"</td>
      <td>Available values are png and pdf.</td>
    </tr>
    <tr>
      <td>exportScale</td>
      <td>number</td>
      <td>no</td>
      <td>2</td>
      <td>Canvas resolution multiplier for PNG and PDF exports; PDF pages retain the chart's logical dimensions. Nonpositive values fall back to 1.</td>
    </tr>
    <tr>
      <td>chartClass</td>
      <td>string</td>
      <td>no</td>
      <td>""</td>
      <td>when you wanna instantiate multiple orgcharts on one page, you should add diffent classname to them in order to distinguish them.</td>
    </tr>
    <tr>
      <td>draggable</td>
      <td>boolean</td>
      <td>no</td>
      <td>false</td>
      <td>Enable drag and drop to reparent a node. A node cannot be dropped onto one of its own descendants.</td>
    </tr>
    <tr><td>drag</td><td>boolean</td><td>no</td><td>false</td><td>Alias for draggable. If both are present in the same update, draggable wins.</td></tr>
    <tr>
      <td>dropCriteria</td>
      <td>function</td>
      <td>no</td>
      <td></td>
      <td><code>(draggedNode, oldParent, dropZone) =&gt; boolean</code>. Arguments are DOM nodes; <code>oldParent</code> can be <code>null</code>. Return <code>false</code> to reject the target.</td>
    </tr>
    <tr>
      <td>initCompleted</td>
      <td>function</td>
      <td>no</td>
      <td></td>
      <td>It can often be useful to know when your table has fully been initialised, data loaded and rendered. It receives one parameter: "chart" stands for the initialized chart element.</td>
    </tr>
    <tr>
      <td>icons</td>
      <td>json</td>
      <td>no</td>
      <td></td>
      <td>Users can use this option to plug Font Awesome icons back in. Partial icon objects are merged with the defaults by field. Set icons.parentNode to customize the parent-node symbol.
        <pre>
          <code>
'icons': {
  'theme': 'fa-solid fa-sm',
  'parentNode': 'fa-user-tie',
  'expandToUp': 'fa-angles-up',
  'collapseToDown': 'fa-angles-down',
  'collapseToLeft': 'fa-angles-left',
  'expandToRight': 'fa-angles-right',
  'collapsed': 'fa-circle-plus',
  'expanded': 'fa-circle-minus'
}
          </code>
        </pre>
      </td>
    </tr>
    <tr>
      <td>compact</td>
      <td>boolean or function</td>
      <td>no</td>
      <td></td>
      <td>true compacts every branch; a callback receiving node data selects additional compact branches. Explicit compact data properties are preserved. Vertical/hybrid layout takes precedence at nodes where it applies.</td>
    </tr>
  </tbody>
</table>

### Methods

Call methods on `<org-chart>` itself. Its `chartContainer` is the custom element and `chart` is the rendered chart. Pass current native `.node` elements, not IDs or data records.

For migration from 0.x, use `visibleLevel` in place of `depth`. Fetch remote data before assigning it, or append fetched relatives with `addChildren()` or `addAncestors()` as in the [on-demand loading demo](demo/ondemand-loading-data.html).

#### Data and lifecycle contracts
Initialization and editing copy node records and child arrays before adding internal layout metadata. Original datasource records are not modified; `createNode` receives the instance-owned record. Obtain current edits through `getHierarchy(true)` or `getFlatDatasource()`, rather than inspecting the original input. Default title/content fields render as text; HTML belongs in an explicitly trusted or sanitized `nodeTemplate`.

Since v8, an `<a>` string in a title field is displayed literally. To keep the default node layout and controls, store the label as plain text and build the link in `createNode`:

```js
document.querySelector('org-chart').init({
  data: { id: 'root', name: 'some text' },
  createNode: function (node, data) {
    if (data.id !== 'root') return;
    const title = node.querySelector(':scope > .title');
    const link = node.ownerDocument.createElement('a');
    link.href = 'something.html';
    link.textContent = data.name;
    title.replaceChild(link, title.lastChild);
  }
});
```

The link navigates normally without a custom click handler. If the URL comes from untrusted data, validate it before assigning `href`.

Compact and family edits update affected branches where possible, preserving selection, keyboard focus, expansion and viewport position. Nodes within a rebuilt branch can be replaced, so reacquire those elements afterward; unrelated branches remain intact during subtree updates. Root replacement and configuration changes still rebuild the chart. Removing `<org-chart>` automatically calls `destroy()`. With the standalone controller, call `destroy()` before removing its container. Removing a tree root invokes the same cleanup.

Override `--oc-node-width`, `--oc-row-height`, `--oc-line-color`, `--oc-hover-color`, `--oc-control-color` and `--oc-control-hover-color` on `.orgchart` to customize the default template and associated geometry. `--oc-duration` controls branch transitions; reduced-motion preferences disable them without blocking state cleanup. Navigation and observer-driven minimap refreshes are coalesced per frame; public `updateMinimap()` remains synchronous.

#### API reference
| Call | Parameters | Return value and behavior |
| --- | --- | --- |
| `oc.init(options)` | Partial options object; use `data` to replace the data source. | Rebuilds the chart and returns `oc`. |
| `oc.destroy()` | None. | Releases chart resources and generated controls, restores managed host styles, sets `chart` to `null`, and returns `oc`; safe to call repeatedly. |
| `oc.setOptions(options)`<br>`oc.setOptions(name, value)` | Partial options object, or an option name and value. | Applies navigation/export settings in place; rebuilds for data, layout or node-rendering settings; returns `oc`. |
| `oc.attachMinimap()`<br>`oc.detachMinimap()`<br>`oc.updateMinimap(forceRefresh)` | `forceRefresh` is optional; `true` redraws preview nodes. | Creates, removes, or refreshes the minimap. Prefer `setOptions('minimap', value)` for normal enablement. |
| `oc.addAncestors(data, parentId)` | Ancestor data and the id of the ancestor node that receives the existing root. | Inserts ancestor hierarchy; no return value. |
| `oc.addDescendants(data, parent)` | Array of descendant data and a rendered parent `.node`. | Appends descendant hierarchy; no return value. |
| `oc.addParent(currentRoot, data)` | Rendered root `.node` and its new parent data. | Wraps the current root with a parent; no return value. |
| `oc.addSiblings(node, data)`<br>`oc.addChildren(node, data)` | Rendered `.node` and an array of sibling or child data. | Adds rendered nodes; no return value. |
| `oc.removeNodes(node)` | Rendered `.node` to remove. | Removes the node and its descendants; no return value. |
| `oc.getHierarchy(includeNodeData)` | Optional boolean, default `false`. | Returns a hierarchy object for tree sources or grouped arrays for family sources; returns an error string when the chart or required node ids are unavailable. |
| `oc.getFlatDatasource()` | None. | Returns node data as flat records with current parent_id references, null for roots, and generated family_id values for grouped family sources. Validation errors match getHierarchy(). |
| `oc.getNodeState(node, relation?)` | Rendered `.node`; `relation` is `parent`, `children`, or `siblings`. Omit it to query the node itself. | Returns `{ exist, visible }` for the current chart, not a server-side relation or whether the node is inside the viewport. |
| `oc.getParent(node)` | Rendered `.node`. | Returns its parent `.node`, or `null`. |
| `oc.getChildren(node)`<br>`oc.getSiblings(node)` | Rendered `.node`. | Returns an array of direct child or sibling `.node` elements. |
| `oc.getRelatedNodes(node, relation)` | Rendered `.node`; `relation` is `parent`, `children`, or `siblings`. | Equivalent generalized query; parent returns a node or `null`, other relations return arrays. |
| `oc.hideParent(node)` / `oc.showParent(node)`<br>`oc.hideChildren(node)` / `oc.showChildren(node)` | Rendered `.node`. | Hides or reveals the related branch with the chart transition; no return value. |
| `oc.hideSiblings(node, direction)`<br>`oc.showSiblings(node, direction)` | Rendered `.node`; optional `direction` is `left` or `right`. | Hides or reveals siblings on one side, or all siblings when omitted; no return value. |
| `oc.setChartScale(chart, multiplier, zoomAnchor)` | Usually pass `oc.chart`; positive relative scale multiplier; optional viewport point `{ x, y }`. | Scales within configured zoom limits and keeps `zoomAnchor` fixed when supplied. |
| `oc.export(filename, extension)` | Optional filename and `png` or `pdf` extension. | Returns a Promise resolving to the rendered canvas after download, or `false` when unavailable/busy. Errors reject the Promise and dispatch `export-error.orgchart` with `detail.error`; success and failure both clear the mask. Requires html2canvas, and jsPDF for PDF. |
| `oc.exportPNG(canvas, filename)`<br>`oc.exportPDF(canvas, filename, exportScale)` | Prepared canvas; filename; PDF scale defaults to `1`. | Downloads the supplied canvas directly as PNG or PDF; normally call `export()` instead. |

#### init(newOptions)
It's the useful way when users want to re-initialize or refresh orgchart based on new options or reload new data.

#### destroy()

Releases the chart and its resources without removing the custom element. Returns the element. Use `oc.init()` to render again. Removing the element from the DOM automatically releases the chart.

#### setOptions(options) / setOptions(name, value)
Updates `pan`, `zoom`, `minimap`, zoom limits and export scale/filename/extension without rebuilding the chart. Other options rebuild the chart. Pass a partial options object, or an option name and value. Changes are retained by later `init()` calls; icon defaults are merged field by field. Reacquire node elements after a rebuild.

#### attachMinimap() / detachMinimap()
Creates or removes the minimap overlay for the current chart. Usually use `setOptions('minimap', true|false)` so the option state and overlay stay synchronized.

#### updateMinimap(forceRefresh)
Recalculates the minimap viewport after changing the chart transform or layout. Pass `true` to redraw the minimap node preview.

#### addAncestors(data, parentId)
Adds the ancestors for current orgchart.
<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Type</th>
      <th>Required</th>
      <th>Default</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>data</td>
      <td>json</td>
      <td>yes</td>
      <td></td>
      <td>datasource for building ancestors</td>
    </tr>
    <tr>
      <td>parentId</td>
      <td>string</td>
      <td>yes</td>
      <td></td>
      <td>append current orgchart to the parent node with parentId</td>
    </tr>
  </tbody>
</table>

#### addDescendants(data, parent)
Adds the descendants for specified parent node.
<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Type</th>
      <th>Required</th>
      <th>Default</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>data</td>
      <td>array</td>
      <td>yes</td>
      <td></td>
      <td>datasource for building descendants</td>
    </tr>
    <tr>
      <td>parent</td>
      <td>HTMLElement</td>
      <td>yes</td>
      <td></td>
      <td>append descendants to the parent node</td>
    </tr>
  </tbody>
</table>

#### addParent(currentRoot, data)
Adds parent node(actullay it's always root node) for current orgchart.
<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Type</th>
      <th>Required</th>
      <th>Default</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>currentRoot</td>
      <td>HTMLElement</td>
      <td>yes</td>
      <td></td>
      <td>current root node that the new parent node will wrap</td>
    </tr>
    <tr>
      <td>data</td>
      <td>json object</td>
      <td>yes</td>
      <td></td>
      <td>datasource for building root node</td>
    </tr>
  </tbody>
</table>

#### addSiblings(node, data)
Adds sibling nodes for designated node.
<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Type</th>
      <th>Required</th>
      <th>Default</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>node</td>
      <td>HTMLElement</td>
      <td>yes</td>
      <td></td>
      <td>we'll add sibling nodes based on this node</td>
    </tr>
    <tr>
      <td>data</td>
      <td>array</td>
      <td>yes</td>
      <td></td>
      <td>datasource for building sibling nodes</td>
    </tr>
  </tbody>
</table>

#### addChildren(node, data)
Adds child nodes for designed node.
<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Type</th>
      <th>Required</th>
      <th>Default</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>node</td>
      <td>HTMLElement</td>
      <td>yes</td>
      <td></td>
      <td>we'll add child nodes based on this node</td>
    </tr>
    <tr>
      <td>data</td>
      <td>array</td>
      <td>yes</td>
      <td></td>
      <td>datasource for building child nodes</td>
    </tr>
  </tbody>
</table>

#### removeNodes(node)
Removes the designated node and its descedant nodes.
<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Type</th>
      <th>Required</th>
      <th>Default</th>
      <th>Description</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>node</td>
      <td>HTMLElement</td>
      <td>yes</td>
      <td></td>
      <td>node to be removed</td>
    </tr>
  </tbody>
</table>

#### getHierarchy()
This method is designed to get the hierarchy relationships of orgchart for further processing. For example, after editing the orgchart, you could send the returned value of this method to server-side and save the new state of orghcart.
<table>
  <tr>
    <th>Name</th>
    <th>Type</th>
    <th>Required</th>
    <th>Default</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>includeNodeData</td>
    <td>Boolean</td>
    <td>No</td>
    <td>false</td>
    <td>This optional parameter determines whether include the nodeData items in the generated JSON object in addition to the id and children</td>
  </tr>
</table>

#### getFlatDatasource()
Returns a fresh flat-array snapshot of all loaded nodes, including collapsed or hidden descendants, in depth-first order. It includes the node fields from `getHierarchy(true)`, recalculates `parent_id` using the configured `nodeId`, and omits `children`, `level` and the internal `parentId`. Root records have `parent_id: null`; exporting does not change the chart data. Missing charts, nodes or required IDs return the same error strings as `getHierarchy()`.

```js
const records = oc.getFlatDatasource();
```

For ordinary trees, pass the returned array as `data` to render the structure again. Grouped family sources additionally receive shared `family_id` values such as `family-1`; these describe the current export's groups, replace any previous `family_id` values, and are not persistent household identifiers. Reconstruct a family chart with the converter in the [flat family-tree demo](demo/family-tree-with-flat-datasource.html), rather than passing those rows directly as a single-root flat datasource. See the [getFlatDatasource demo](demo/get-flat-datasource.html) for repeated exports after node moves.

#### hideParent(node)
This method allows you to hide programatically the parent node of any specific node(.node element), if it has.
<table>
  <tr>
    <th>Name</th>
    <th>Type</th>
    <th>Required</th>
    <th>Default</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>Yes</td>
    <td></td>
    <td>It is the node element whose parent node should be hidden. Its sibling nodes will be hidden at the same time.</td>
  </tr>
</table>

#### showParent(node)
This method allows you to show programatically the parent node of any specific node(.node element), if it has.
<table>
  <tr>
    <th>Name</th>
    <th>Type</th>
    <th>Required</th>
    <th>Default</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>Yes</td>
    <td></td>
    <td>It is the node element whose parent node should be shown</td>
  </tr>
</table>

#### hideChildren(node)
This method allows you to hide programatically the children of any specific node(.node element), if it has.
<table>
  <tr>
    <th>Name</th>
    <th>Type</th>
    <th>Required</th>
    <th>Default</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>Yes</td>
    <td></td>
    <td>It is the node element whose child nodes should be hidden</td>
  </tr>
</table>

#### showChildren(node)
This method allows you to show programatically the children of any specific node(.node element), if it has.
<table>
  <tr>
    <th>Name</th>
    <th>Type</th>
    <th>Required</th>
    <th>Default</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>Yes</td>
    <td></td>
    <td>It is the node element whose child nodes should be shown</td>
  </tr>
</table>

#### hideSiblings(node, direction)
This method allows you to hide programatically the siblings of any specific node(.node element), if it has.
<table>
  <tr>
    <th>Name</th>
    <th>Type</th>
    <th>Required</th>
    <th>Default</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>Yes</td>
    <td></td>
    <td>It is the node element whose sibling nodes should be hidden</td>
  </tr>
  <tr>
    <td>direction</td>
    <td>string</td>
    <td>No</td>
    <td></td>
    <td>Possible values:"left","rigth". Specifies if hide the siblings at left or rigth. If not defined hide both of them.</td>
  </tr>
</table>

#### showSiblings(node, direction)
This method allows you to show programatically the siblings of any specific node(.node element), if it has.
<table>
  <tr>
    <th>Name</th>
    <th>Type</th>
    <th>Required</th>
    <th>Default</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>Yes</td>
    <td></td>
    <td>It is the node element whose sibling nodes should be shown</td>
  </tr>
  <tr>
    <td>direction</td>
    <td>string</td>
    <td>No</td>
    <td></td>
    <td>Possible values:"left","rigth". Specifies if show the siblings at left or rigth. If not defined show both of them.</td>
  </tr>
</table>

#### getNodeState(node, relation)
This method returns you the display state of related node of the specified node.
<table>
  <tr>
    <th>Name</th>
    <th>Type</th>
    <th>Required</th>
    <th>Default</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>Yes</td>
    <td></td>
    <td>It is the node element whose related nodes' display state you want to inspect.</td>
  </tr>
  <tr>
    <td>relation</td>
    <td>String</td>
    <td>Yes</td>
    <td></td>
    <td>Possible values: "parent", "children" and "siblings". Specifies the desired relation to return.</td>
  </tr>
</table>

The returning object will have the following structure:
```js
{
  "exist": true|false, // Indicates if has parent|children|siblings
  "visible":true|false, // Indicates if the relationship nodes are visible
}
```

#### getRelatedNodes(node, relation)
This method returns you the nodes related to the specified node.
<table>
  <tr>
    <th>Name</th>
    <th>Type</th>
    <th>Required</th>
    <th>Default</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>Yes</td>
    <td></td>
    <td>It is the node element whose related nodes you want to inspect</td>
  </tr>
  <tr>
    <td>relation</td>
    <td>String</td>
    <td>Yes</td>
    <td></td>
    <td>Possible values: "parent", "children" and "siblings". Specifies the desired relation to return.</td>
  </tr>
</table>

#### getParent(node)
This method returns you the parent node of the specified node.
<table>
  <tr>
    <th>Name</th>
    <th>Type</th>
    <th>Required</th>
    <th>Default</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>Yes</td>
    <td></td>
    <td>It is the node element whose parent node you want to inspect</td>
  </tr>
</table>

#### getSiblings(node)
This method returns you the sibling nodes of the specified node.
<table>
  <tr>
    <th>Name</th>
    <th>Type</th>
    <th>Required</th>
    <th>Default</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>Yes</td>
    <td></td>
    <td>It is the node element whose sibling nodes you want to inspect</td>
  </tr>
</table>

#### getChildren(node)
This method returns you the child nodes of the specified node.
<table>
  <tr>
    <th>Name</th>
    <th>Type</th>
    <th>Required</th>
    <th>Default</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>Yes</td>
    <td></td>
    <td>It is the node element whose child nodes you want to inspect</td>
  </tr>
</table>

#### setChartScale(chart, newScale, zoomAnchor)
This method helps you set the specified chart with new scale.

`zoomAnchor` is optional and has the form `{ x, y }` in viewport coordinates. When provided, that point remains fixed while the chart is scaled.
<table>
  <tr>
    <th>Name</th>
    <th>Type</th>
    <th>Required</th>
    <th>Default</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>chart</td>
    <td>HTMLElement</td>
    <td>Yes</td>
    <td></td>
    <td>It is the chart element in your chart-container</td>
  </tr>
  <tr>
    <td>newScale</td>
    <td>Float</td>
    <td>Yes</td>
    <td></td>
    <td>Positive float value which is used to zoom in/out the chart</td>
  </tr>
</table>

#### export(exportFilename, exportFileextension)
Downloads the current chart as PNG or PDF. Omitted arguments use the current export options. Check for `false` (busy or unavailable) before treating the result as a promise.

```js
const oc = document.querySelector('org-chart');
const download = oc.export('team', 'pdf');
if (download !== false) {
  download.catch((error) => console.error('Chart export failed', error));
}
```

<table>
  <tr>
    <th>Name</th>
    <th>Type</th>
    <th>Required</th>
    <th>Default</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>exportFilename</td>
    <td>String</td>
    <td>No</td>
    <td>Current exportFilename option</td>
    <td>Base filename without extension.</td>
  </tr>
  <tr>
    <td>exportFileextension</td>
    <td>String</td>
    <td>No</td>
    <td>Current exportFileextension option</td>
    <td><code>png</code> or <code>pdf</code>.</td>
  </tr>
</table>

#### exportPNG(canvas, exportFilename)
Exports a prepared canvas as a PNG download. This helper is useful when application code supplies its own canvas; most users should call `export()` instead.

#### exportPDF(canvas, exportFilename, exportScale)
Exports a prepared canvas as a PDF download. `exportScale` is the canvas render scale and is used to preserve the PDF's logical dimensions; most users should call `export()` instead.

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
const oc = document.querySelector('org-chart');
oc.setOptions('draggable', true);
oc.addEventListener('nodedrop.orgchart', (event) => {
  if (event.detail.dropZone.classList.contains('no-reports')) event.preventDefault();
});
```

### Tips

#### How do I hide the default expand/collapse arrows?

Apply `chartClass: 'noncollapsable'` through the options (or `chart-class="noncollapsable"` in HTML). This hides the built-in relation arrows without deleting data or disabling the visibility methods.

#### Why can't I see the root after panning?

Collapsing a branch does not reset the current pan and zoom. To bring the chart back into view, clear its transform and resynchronize the minimap:

```js
oc.chart.style.transform = '';
oc.updateMinimap();
```

- **Why aren't there any arrows?** Hover a node with loaded relatives. The controls are created on hover and removed on mouse leave; they do not represent relatives still on the server. Use your own request button for on-demand loading.
- **Why does `pan="false"` still enable panning?** Boolean HTML attributes are enabled by presence. Remove `pan`, or use `team.setOptions('pan', false)`.
- **How do I style just one chart?** Set `chart-class="sales"` on that element, then target `.orgchart.sales .node .title` in your stylesheet. There is no shadow root to cross. See [Data and lifecycle contracts](#data-and-lifecycle-contracts).

## Browser Compatibility

Use a modern browser with native Custom Elements, ES modules (for module imports), private class fields, `Object.hasOwn()` and CSS `:has()` for chart layout. The browser regression suite exercises Chrome; it does not establish minimum versions for other browsers. Internet Explorer is not supported.
