![OrgChart Web Components](./cover.jpg)

# OrgChart Web Components 8.0.0

[English](README.md) | [简体中文](README.zh-cn.md) | [繁體中文](README.zh-tw.md)

`<org-chart>` 可以把组织数据绘制成交互式组织架构图。它是 OrgChart 8.0.0 的原生 JavaScript 自定义元素，采用 MIT 许可证，不依赖 jQuery 或 TypeScript，也不需要构建。

**其他版本：** [原生 JavaScript](https://dabeng.github.io/orgchartjs/) · [原生 TypeScript](https://github.com/dabeng/OrgChart) · [Vue.js](https://dabeng.github.io/vue-orgchart/) · [Angular](https://dabeng.github.io/angular-orgchart/) · [React](https://dabeng.github.io/react-orgchart/)

[安装](#安装) · [示例](#示例) · [数据源](#数据源) · [选项](#选项) · [方法](#方法) · [事件](#事件) · [完整 API 参考](./API.md)

## 前言

[jOrgChart](https://github.com/wesnolte/jOrgChart) 用嵌套表格表示层级关系，[OrgChart](https://github.com/dabeng/OrgChart) 延续了这个思路，改用嵌套列表。Web Components 版把节点保留在 **Light DOM** 中：可以用页面 CSS 设置节点样式，用 `querySelector()` 查找节点，并直接在 `<org-chart>` 上监听冒泡事件。

## 功能

- 支持 JSON 树、数据库扁平记录、HTML 列表和分组家谱数据。应用可以自行获取远程数据，按需追加分支。
- 支持四种布局方向；可以从指定层级改为垂直排列，或将较宽的分支紧凑排列。
- 可以展开或折叠关联节点，通过平移、缩放和小地图浏览大型图表。
- 通过 API 或拖放调整汇报关系，再将结果保存为树或扁平记录。
- 可自定义节点文字、模板和图标，并将图表导出为 PNG 或 PDF。

## 安装

使用打包工具时，安装 npm 包并导入样式表：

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

导入包时会注册 `<org-chart>`，默认导出是元素构造函数。命名导出 `OrgChart` 是命令式控制器，支持 `new OrgChart(container, options)` 和 `new OrgChart({ chartContainer, ...options })`。不要在同一个容器内同时挂载两套 API。使用服务端渲染时，仅在浏览器端导入该包。

不使用打包工具时，通过 HTTP 提供仓库文件即可，见[在浏览器中使用](#在浏览器中使用)。

## 开发

使用 Node.js 24 和 npm，在仓库根目录执行：

```sh
npm ci
npm start
```

打开 [http://localhost:3000/](http://localhost:3000/)，在目录中搜索示例，即可同时查看交互预览和源码。复制当前网址即可分享选中的示例。运行组件和示例都不需要先构建。

| 命令 | 覆盖范围 |
| --- | --- |
| `npm run unit-tests` | 控制器方法，以及 Cypress 失败时是否返回错误 |
| `npm run integration-tests` | 层级渲染、编辑、选项和自定义元素生命周期 |
| `npm run compatibility-tests` | 选项组合及真实浏览器中的布局和导出 |
| `npm run e2e-tests` | 针对组件示例的全部 Cypress 测试 |
| `npm test` | 运行以上四套测试，任一失败则以失败状态退出 |

浏览器测试需要 Chrome。如果 npm 跳过了浏览器下载，运行 `npx puppeteer browsers install chrome` 和 `npx cypress install`。端到端测试可通过 `CYPRESS_BROWSER` 指定其他已安装且受 Cypress 支持的浏览器。

### 部署示例与发布版本

- **示例站点：**`npm run build` 将静态站点输出到 `demo-dist/`。有 `origin` 推送权限时，可用 `npm run deploy:demo` 构建并发布到 `gh-pages`，不会切换当前分支。首次推送后，在 **Settings → Pages → Deploy from a branch** 中选择 **gh-pages / (root)**。
- **npm 包：**在 npm 的 GitHub Actions **Trusted Publisher** 中指定 `dabeng/webcomponents-orgchart` 和工作流 `publish.yaml`，无需配置 npm 令牌。包尚不存在时，有权限的维护者可先用 `npm publish --access public` 发布首版。在干净的发布分支运行 `npm version patch`（或 `minor`、`major`），再执行 `git push --follow-tags`。工作流会校验 `vX.Y.Z` 标签、运行 `npm test` 并发布带来源证明的包。部署示例不会发布 npm 包。

## [示例](https://dabeng.github.io/webcomponents-orgchart/)

以下 46 个英文示例均提供交互图表和源码，可按要解决的问题选读。

### 数据与布局

- **如何载入层级数据？** 试试[本地 JSON](https://dabeng.github.io/webcomponents-orgchart/#local-datasource)、[扁平记录](https://dabeng.github.io/webcomponents-orgchart/#flat-datasource)或 [HTML 列表](https://dabeng.github.io/webcomponents-orgchart/#ul-datasource)。对于远程数据，可以[加载整棵树](https://dabeng.github.io/webcomponents-orgchart/#ajax-datasource)、[按需加载一个分支](https://dabeng.github.io/webcomponents-orgchart/#ondemand-loading-data)，也可以[替换已有数据](https://dabeng.github.io/webcomponents-orgchart/#reload-data)。
- **如何改变方向？** 默认从上到下，也可以[从下到上](https://dabeng.github.io/webcomponents-orgchart/#bottom2top)、[从左到右](https://dabeng.github.io/webcomponents-orgchart/#left2right)或[从右到左](https://dabeng.github.io/webcomponents-orgchart/#right2left)。
- **树太宽或太深怎么办？** 可以[从指定层开始垂直排列](https://dabeng.github.io/webcomponents-orgchart/#vertical-level)、[仅将一个分支设为混合布局](https://dabeng.github.io/webcomponents-orgchart/#data-prop-hybrid)，或[紧凑排列子节点](https://dabeng.github.io/webcomponents-orgchart/#data-prop-compact)。另见[层级偏移](https://dabeng.github.io/webcomponents-orgchart/#level-offset)、[不同节点宽度](https://dabeng.github.io/webcomponents-orgchart/#nodes-of-different-widths)、[响应式布局](https://dabeng.github.io/webcomponents-orgchart/#responsive-design)和[一万个节点](https://dabeng.github.io/webcomponents-orgchart/#10000-nodes)。
- **如何绘制家谱？** 参见[配偶分组与后代](https://dabeng.github.io/webcomponents-orgchart/#family-tree)、[转换扁平家谱记录](https://dabeng.github.io/webcomponents-orgchart/#family-tree-with-flat-datasource)和[显示自定义家谱字段](https://dabeng.github.io/webcomponents-orgchart/#familytree-custom-properties)。

### 浏览、编辑与导出

- **如何在大图中定位？** 可以[平移或缩放](https://dabeng.github.io/webcomponents-orgchart/#pan-zoom)、[拖动小地图视口](https://dabeng.github.io/webcomponents-orgchart/#minimap)、[将选中节点居中](https://dabeng.github.io/webcomponents-orgchart/#center-on-selected-node)、[筛选节点](https://dabeng.github.io/webcomponents-orgchart/#filter-node)、[查看汇报路径](https://dabeng.github.io/webcomponents-orgchart/#report-path)或[突出显示关联节点](https://dabeng.github.io/webcomponents-orgchart/#get-related-nodes)。

  ![小地图中的视口框标出主图的可见区域](https://dabeng.github.io/OrgChart/img/minimap.png)

- **如何控制展开范围？** [初始折叠分支](https://dabeng.github.io/webcomponents-orgchart/#default-collapsed)、[展开到指定深度](https://dabeng.github.io/webcomponents-orgchart/#expand-to-given-depth)，或[分别切换左右同级节点](https://dabeng.github.io/webcomponents-orgchart/#toggle-sibs-resp)。
- **如何编辑并保存？** 可以[编辑普通树](https://dabeng.github.io/webcomponents-orgchart/#edit-chart)、[编辑混合树](https://dabeng.github.io/webcomponents-orgchart/#edit-hybrid-chart)、[拖放节点](https://dabeng.github.io/webcomponents-orgchart/#drag-drop)或[在混合分支间拖放](https://dabeng.github.io/webcomponents-orgchart/#drag-drop-hybrid-chart)，再读取[层级快照](https://dabeng.github.io/webcomponents-orgchart/#get-hierarchy)或[扁平记录](https://dabeng.github.io/webcomponents-orgchart/#get-flat-datasource)。
- **如何改变节点外观？** [按类名着色](https://dabeng.github.io/webcomponents-orgchart/#color-coded)、[用 `createNode` 修饰节点](https://dabeng.github.io/webcomponents-orgchart/#option-createNode)、[编写节点模板](https://dabeng.github.io/webcomponents-orgchart/#custom-template)或[替换图标](https://dabeng.github.io/webcomponents-orgchart/#custom-icons)。
- **如何导出或集成？** 参见 [PNG](https://dabeng.github.io/webcomponents-orgchart/#export-chart)、[带头像的 PNG](https://dabeng.github.io/webcomponents-orgchart/#export-chart-with-pictures)、[PDF](https://dabeng.github.io/webcomponents-orgchart/#export-chart-pdf) 和 [OpenLayers 地图联动](https://dabeng.github.io/webcomponents-orgchart/#integrate-map)。
- **哪些选项可以搭配？** 参见[混合布局与导航](https://dabeng.github.io/webcomponents-orgchart/#options-hybrid-navigation)、[紧凑布局与拖放规则](https://dabeng.github.io/webcomponents-orgchart/#options-compact-drag)、[横向布局与模板](https://dabeng.github.io/webcomponents-orgchart/#options-horizontal-template)及[导航与 PDF 导出](https://dabeng.github.io/webcomponents-orgchart/#options-export-navigation)。

### 在本地运行示例与回归测试

按[开发](#开发)一节启动示例站点。要单独检查展开/折叠交互或家谱行为，可运行对应的 Cypress 测试文件：

```sh
npm run e2e-tests -- test/cypress/e2e/demo-collapse.cy.js
npm run e2e-tests -- test/cypress/e2e/family-tree.cy.js
```

## 使用指南

### 在浏览器中使用

在仓库根目录的 HTML 页面中引入样式表，声明元素，并导入一次模块：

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

使用传统脚本时，保留样式表，先加载 `src/js/orgchart.js`，再加载 `src/js/orgchart-element.js`，最后给元素赋值，见[本地 JSON 示例](demo/local-datasource.html)。导出 PNG 需要 `window.html2canvas`，导出 PDF 还需要 `window.jspdf.jsPDF`。脚本加载顺序见 [PDF 导出示例](demo/export-chart-pdf.html)。

### 组件行为

- 设置 `element.options` 或调用 `element.init(options)` 可同时传入数据和回调。设置 `element.data` 可替换数据源。这两个属性都可在元素连接到 DOM 或加载自定义元素定义之前赋值。元素升级时，`element.data` 优先于 `options.data`。
- 元素本身就是 `chartContainer`；`element.chart` 是渲染出的 `.orgchart` 元素，未渲染时为 `null`。调用方法时传入原生节点元素。支持链式调用的方法返回自定义元素本身。如有需要，可通过 `element.controller` 访问底层实例。
- HTML 属性包括 `direction`、`visible-level`、`node-title`、`node-content` 和 `chart-class`。`pan`、`zoom`、`minimap`、`export-button`、`toggle-siblings-resp` 是布尔属性：只要存在就启用，移除后恢复默认值。所有原有选项，包括回调和自定义图标，都可通过 JavaScript 设置。
- 移除元素会清理图表、观察器、交互处理器、缩略图和导出控件。重新连接时，图表会根据当前数据源重建；重建后应重新获取节点引用。可用 `destroy()` 清空仍连接的图表，再用 `init()` 重新渲染。

`data`、`options` 可写；`chart`、`chartContainer`、`datasource`、`controller` 是只读 getter。`datasource` 是规范化后的内部数据源，不是保存快照。更新配置请使用 `options` setter 或 `setOptions()`，不要直接修改 getter 返回的对象。

### 数据源

| 格式 | 赋给 `element.data` 的值 |
| --- | --- |
| 嵌套树 | 一个根对象，每个节点的 `children` 存放直接下属。 |
| 扁平记录 | 如 `[{ id: 2, parent_id: 0, name: 'Support' }, { id: 0, name: 'Operations' }]`。非空数组必须恰有一个根，其 `parent_id` 省略或为 `null`。ID 可以是非空字符串或有限数字（`0` 有效，`1` 和 `'1'` 匹配）。非法或重复 ID、缺失父节点和循环都会报错。 |
| 分组家谱 | 如 `[[{ id: 'a', name: 'Alex' }, { id: 'b', name: 'Sam', children: [[{ id: 'c', name: 'Lee' }]] }]]`。每个内层数组是一个家庭组，后代放在对应成员的 `children` 中。 |
| HTML 列表 | 传入实际的 `HTMLUListElement`，而不是选择器或 HTML 字符串。首个根 `li` 及其嵌套 `ul` 构成层级。 |

引擎会复制节点记录和子节点数组。扁平记录无需按父子顺序排列，同级节点保留输入顺序。家谱中的配偶关系不能只靠 `parent_id` 表达；应在应用中按 `family_id` 把扁平记录转成分组数组，再交给组件，见[扁平家谱示例](demo/family-tree-with-flat-datasource.html)。

### 节点字段

| 字段 | 含义 |
| --- | --- |
| `id`、`name`、`title` | 为每个节点提供唯一 ID，以便生成快照。默认显示 `name`；要在下方显示 `title`，请设置**图表选项** `nodeContent: 'title'`。 |
| `children`、`parent_id` | 在树中表示直接下属，在扁平记录中表示父节点 ID。 |
| `collapsed`、`className` | 初始隐藏该节点的子节点，或为节点添加 CSS 类名。 |
| `hybrid`、`compact` | 将分支垂直排列或紧凑排列。 |
| `outsider` | 标记家谱中的外来成员。自定义字段也可在模板和回调中读取。 |

### 选项

通过 `element.options` 或 `setOptions()` 设置选项。只有[组件行为](#组件行为)列出的选项支持 HTML 属性。除渲染所需的 `data` 外，其余选项均可省略。

| 选项 | 默认值与用途 |
| --- | --- |
| `data` | 未设置。接受上述四种数据源，也可直接赋给 `element.data`。 |
| `nodeId`、`nodeTitle`、`nodeContent` | `id`、`name`、未设置。是数据字段名，默认标题和内容按文本渲染。 |
| `nodeTemplate`、`createNode`、`initCompleted` | `(data) => string` 只接受可信或已净化的 HTML；`(node, data) => void` 在每个节点创建时执行；`(chart) => void` 在图表渲染后执行。 |
| `direction`、`visibleLevel` | `t2b`（上到下），也可用 `b2t`、`l2r`、`r2l`；展开深度默认 `999`，根为第 1 层，`true` 等于 `999`、`false` 等于 `1`、`0` 隐藏初始节点。 |
| `verticalLevel`、`compact`、`toggleSiblingsResp` | 指定垂直布局起始层（≥ 2）；用布尔值或 `(data) => boolean` 选择紧凑分支；是否按左右侧单独切换兄弟节点（默认 `false`）。垂直布局优先。 |
| `pan`、`zoom`、`minimap` | 均默认 `false`：背景拖动、滚轮/双指缩放、小地图导航。小地图滚轮不依赖 `zoom`。 |
| `zoomoutLimit`、`zoominLimit` | `0.5`、`7`；含边界，须为有限正数且下限不大于上限。 |
| `draggable`、`drag`、`dropCriteria` | 默认不允许拖放；同一次更新中 `draggable` 优先于别名 `drag`。`dropCriteria(draggedNode, oldParent, dropZone)` 可返回 `false` 拒绝目标，旧父节点可能为 `null`。 |
| `chartClass`、`icons` | 图表附加类（默认空）；部分图标类映射，未指定项保留内置 `oci` 类。见[图标键列表](API.md#options)。 |
| `exportButton`、`exportButtonName` | `false`、`Export`。是否显示导出按钮及其文字。 |
| `exportFilename`、`exportFileextension`、`exportScale` | `OrgChart`、`png`、`2`。文件名不含扩展名，格式也可为 `pdf`；倍率控制画布分辨率。 |

### 方法

方法直接在元素上调用，节点参数是当前图表中的 `.node` 元素，不是 ID。重建后重新获取 DOM 节点。

| 方法 | 参数与返回值 |
| --- | --- |
| `init(options?)`、`destroy()`、`setOptions(patch)` / `setOptions(key, value)` | 重建、清理或更新配置；均返回元素。导航和部分导出设置可原地更新。 |
| `addParent(currentRoot, data)`、`addAncestors(data, parentId)` | 用一条记录包裹根节点，或把旧根放在新祖先树中指定 ID 下。 |
| `addChildren(node, data)`、`addDescendants(data, parent)`、`addSiblings(node, data)`、`removeNodes(node)` | 追加子节点或同级节点，或删除节点及后代。子节点与后代方法的参数顺序相反；普通根要添加同级节点时，传入包含新同级节点的父记录。 |
| `getHierarchy(includeNodeData = false)`、`getFlatDatasource()` | 前者默认返回 ID 层级，传 `true` 返回完整记录并保留家谱分组；后者返回带当前 `parent_id` 的扁平记录及家谱 `family_id`。空图或缺少 ID 时返回诊断字符串。 |
| `getParent(node)`、`getChildren(node)`、`getSiblings(node)`、`getRelatedNodes(node, relation)` | 返回父元素或 `null`；子节点和兄弟节点返回数组。`relation` 为 `parent`、`children` 或 `siblings`。 |
| `getNodeState(node, relation?)` | 返回已加载关系的 `{ exist, visible }`；省略关系时查询节点本身。 |
| `hideParent(node)` / `showParent(node)`、`hideChildren(node)` / `showChildren(node)`、`hideSiblings(node, side?)` / `showSiblings(node, side?)` | 展开或折叠，不删除数据。`side` 可为 `left` 或 `right`，省略时作用于两侧。 |
| `attachMinimap()`、`detachMinimap()`、`updateMinimap(forceRefresh?)`、`setChartScale(chart, multiplier, anchor?)` | 管理或刷新小地图（传 `true` 同时刷新预览节点）；用相对倍率缩放图表，锚点为可选的视口坐标 `{ x, y }`。 |
| `export(filename?, extension?)`、`exportPNG(canvas, filename)`、`exportPDF(canvas, filename, scale?)` | `export()` 在忙碌或图表不可用时返回 `false`，否则返回 `Promise<HTMLCanvasElement>`；其余两个方法下载已有画布，PDF 倍率默认 `1`。 |

从 0.x 迁移时，用 `visibleLevel` 替代 `depth`。远程数据由应用获取，再赋给 `data` 或用编辑方法追加，见[按需加载示例](demo/ondemand-loading-data.html)。

例如，在上面的 `team` 图表渲染后，为主管添加一名直接下属，并获取包含姓名和职务的快照：

```js
const director = team.chart.querySelector('.node');
team.addChildren(director, [{ id: 'analyst', name: 'Alex', title: 'Analyst' }]);
const snapshot = team.getHierarchy(true);
```

### 事件

在 `<org-chart>` 上用 `addEventListener()` 监听完整的事件名。事件从图表或节点冒泡；图表重建后，绑定在自定义元素上的监听器仍然有效。

| 事件 | 触发时机与数据 |
| --- | --- |
| `init.orgchart` | 渲染完成，`event.target` 为图表。若要监听首次渲染，请先绑定事件，再设置数据。 |
| `show-children.orgchart`、`hide-children.orgchart` | 通过节点控件展开或折叠子节点；将 `children` 换为 `parent` 或 `siblings` 可监听相应关系。 |
| `nodedrop.orgchart` | 节点移动前触发。`detail` 包含 `draggedNode`、原父节点 `dragZone` 和目标 `dropZone`；用 `preventDefault()` 可取消移动。 |
| `otherdropped.orgchart` | 外部元素放入图表时触发，读取 `detail.draggedItem` 和 `detail.dropZone`。 |
| `export-error.orgchart` | `detail.error` 是导出失败的原因；还需处理 `export()` 返回的 Promise 被拒绝的情况。 |

例如，启用拖放后，禁止把节点放到数据中设有 `className: 'no-reports'` 的节点上：

```js
team.addEventListener('nodedrop.orgchart', (event) => {
  if (event.detail.dropZone.classList.contains('no-reports')) event.preventDefault();
});
```

### 使用技巧

- **为什么看不到展开箭头？** 如果父节点、子节点或同级节点已加载，鼠标悬停时才会出现对应的控件，移开后控件会被移除。箭头不表示服务器上尚未加载的关系；按需加载请使用自己的请求按钮。
- **为什么 `pan="false"` 仍然可以平移？** HTML 布尔属性只要存在就会启用。移除 `pan` 属性，或调用 `team.setOptions('pan', false)`。
- **如何只修改一张图的样式？** 给元素设置 `chart-class="sales"`，然后在页面 CSS 中使用 `.orgchart.sales .node .title` 选择器。无需访问 Shadow DOM。更多细节见[数据与生命周期参考](./API.md#data-and-lifecycle-contracts)。

## 浏览器兼容性

请使用支持原生自定义元素、私有类字段、`Object.hasOwn()` 和 CSS `:has()` 选择器的现代浏览器；模块导入方式还需要 ES 模块支持。浏览器回归测试使用 Chrome，不代表已验证其他浏览器的最低版本。不支持 Internet Explorer。
