![OrgChart Web Components](./cover.jpg)

# OrgChart Web Components

[繁體中文](./README.zh-tw.md) | [English](./README.md)

`<org-chart>` 可以把组织数据绘制成交互式组织架构图。它是 OrgChart 8.0.0 的原生 JavaScript 自定义元素，采用 MIT 许可证，不依赖 jQuery 或 TypeScript，也不需要构建。

**其他版本：** [原生 JavaScript](https://dabeng.github.io/orgchartjs/) · [原生 TypeScript](https://github.com/dabeng/OrgChart) · [Vue.js](https://dabeng.github.io/vue-orgchart/) · [Angular](https://dabeng.github.io/angular-orgchart/) · [React](https://dabeng.github.io/react-orgchart/)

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

## [在线示例](https://dabeng.github.io/webcomponents-orgchart/demo/)

- [渲染包含 10,000 个节点的组织图](https://dabeng.github.io/webcomponents-orgchart/demo/#10000-nodes)

![渲染包含 10,000 个节点的组织图](https://dabeng.github.io/OrgChart/img/10000-nodes.png)

- [用 HTML 列表生成组织图](https://dabeng.github.io/webcomponents-orgchart/demo/#ul-datasource)

- [用本地 JSON 生成组织图](https://dabeng.github.io/webcomponents-orgchart/demo/#local-datasource)

- [载入带 `parent_id` 的扁平记录](https://dabeng.github.io/webcomponents-orgchart/demo/#flat-datasource)

直接把记录数组赋给 `data`。非空数组必须有且只有一个根，根的 `parent_id` 省略或设为 `null`。

- [平移和缩放组织图](https://dabeng.github.io/webcomponents-orgchart/demo/#pan-zoom)

- [从下到上绘制](https://dabeng.github.io/webcomponents-orgchart/demo/#bottom2top)

默认从上到下（`t2b`）；用 `direction: 'b2t'` 反转方向。

- [从左到右绘制](https://dabeng.github.io/webcomponents-orgchart/demo/#left2right)

- [从右到左绘制](https://dabeng.github.io/webcomponents-orgchart/demo/#right2left)

- [分别展开和折叠左右同级节点](https://dabeng.github.io/webcomponents-orgchart/demo/#toggle-sibs-resp)

- [从远程数据源获取完整层级](https://dabeng.github.io/webcomponents-orgchart/demo/#ajax-datasource)

- [按需加载关联节点](https://dabeng.github.io/webcomponents-orgchart/demo/#ondemand-loading-data)

![按需加载关联节点](https://dabeng.github.io/OrgChart/img/ondemand-loading-data.gif)

请求按钮和数据请求由应用负责。用 `addChildren()` 或 `addAncestors()` 合入结果；内置展开和折叠控件只反映已加载的关系。

- [用 `createNode` 自定义节点](https://dabeng.github.io/webcomponents-orgchart/demo/#option-createNode)

- [将组织图导出为 PNG](https://dabeng.github.io/webcomponents-orgchart/demo/#export-chart)

导出前加载 [html2canvas](https://github.com/niklasvh/html2canvas)，可设置 `exportButton: true`，也可调用 `oc.export()`。

- [导出带头像的组织图](https://dabeng.github.io/webcomponents-orgchart/demo/#export-chart-with-pictures)

![导出带头像的组织图](https://dabeng.github.io/OrgChart/img/export-chart-with-pictures.png)

头像跨域时，在图片上设置 `crossorigin="anonymous"`，图片服务器也需要通过 CORS 允许该请求。

- [将组织图导出为 PDF](https://dabeng.github.io/webcomponents-orgchart/demo/#export-chart-pdf)

除 html2canvas 外还需加载 [jsPDF](https://github.com/parallax/jsPDF)，并设置 `exportFileextension: 'pdf'`。

- [将组织图与 OpenLayers 地图联动](https://dabeng.github.io/webcomponents-orgchart/demo/#integrate-map)

- [交互式添加和删除节点](https://dabeng.github.io/webcomponents-orgchart/demo/#edit-chart)

用 `addParent()`、`addSiblings()`、`addChildren()` 和 `removeNodes()` 编辑已加载的节点。

- [编辑横向与纵向混排的组织图](https://dabeng.github.io/webcomponents-orgchart/demo/#edit-hybrid-chart)

- [拖放节点以调整汇报关系](https://dabeng.github.io/webcomponents-orgchart/demo/#drag-drop)

启用 `draggable`，再用 `dropCriteria` 排除不允许的目标。

- [用 `getHierarchy()` 保存当前层级](https://dabeng.github.io/webcomponents-orgchart/demo/#get-hierarchy)

传入 `true` 可获取完整节点数据，而不只是 ID 和子节点。

- [将当前层级保存为扁平记录](https://dabeng.github.io/webcomponents-orgchart/demo/#get-flat-datasource)

- [用 CSS 类给节点分类着色](https://dabeng.github.io/webcomponents-orgchart/demo/#color-coded)

- [从指定层级改为垂直布局](https://dabeng.github.io/webcomponents-orgchart/demo/#vertical-level)

用 `verticalLevel` 指定垂直布局的起始层级。在这些层级中，垂直布局优先于紧凑布局。

- [初始折叠指定分支](https://dabeng.github.io/webcomponents-orgchart/demo/#default-collapsed)

在需要初始隐藏子节点的父节点上设置 `collapsed: true`。

- [将后代节点展开到指定深度](https://dabeng.github.io/webcomponents-orgchart/demo/#expand-to-given-depth)

- [用新数据或选项刷新组织图](https://dabeng.github.io/webcomponents-orgchart/demo/#reload-data)

给现有元素赋予新的 `data`，或调用 `init({ data, ...options })`。

- [使用自定义节点模板](https://dabeng.github.io/webcomponents-orgchart/demo/#custom-template)

- [将节点放在特定层级](https://dabeng.github.io/webcomponents-orgchart/demo/#level-offset)

![将节点放在特定层级](https://dabeng.github.io/OrgChart/img/level-offset.png)

示例结合自定义 `levelOffset` 字段、`createNode` 回调和 CSS 变量；`levelOffset` 不是内置选项。

- [设置不同的节点宽度](https://dabeng.github.io/webcomponents-orgchart/demo/#nodes-of-different-widths)

![设置不同的节点宽度](https://dabeng.github.io/OrgChart/img/nodes-of-different-widths.png)

- [让组织图适应窄屏](https://dabeng.github.io/webcomponents-orgchart/demo/#responsive-design)

- [在混合布局中拖放节点](https://dabeng.github.io/webcomponents-orgchart/demo/#drag-drop-hybrid-chart)

- [只垂直排列选定的分支](https://dabeng.github.io/webcomponents-orgchart/demo/#data-prop-hybrid)

![只垂直排列选定的分支](https://dabeng.github.io/OrgChart/img/data-prop-hybrid.png)

在节点上设置 `hybrid: true`，让该分支的后代垂直排列。

- [用 Font Awesome 替换内置图标](https://dabeng.github.io/webcomponents-orgchart/demo/#custom-icons)

- [紧凑排列含有大量子节点的分支](https://dabeng.github.io/webcomponents-orgchart/demo/#data-prop-compact)

![紧凑排列含有大量子节点的分支](https://dabeng.github.io/OrgChart/img/data-prop-compact.png)

在节点上设置 `compact: true`，让该分支紧凑排列。紧凑分支的编辑或拖放可能替换 DOM 节点，操作后请重新查询。

- [绘制包含配偶分组的家谱](https://dabeng.github.io/webcomponents-orgchart/demo/#family-tree)

![绘制包含配偶分组的家谱](https://dabeng.github.io/OrgChart/img/family-tree.png)

每个内层数组对应一个家庭组；把后代放在对应成员的 `children` 中：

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

- [从扁平记录构建同一棵家谱树](https://dabeng.github.io/webcomponents-orgchart/demo/#family-tree-with-flat-datasource)

示例先按 `family_id` 分组，再按 `parent_id` 接入对应成员，最后渲染。组件不会自动根据 `family_id` 解析家谱。

- [在家谱中显示自定义属性标签](https://dabeng.github.io/webcomponents-orgchart/demo/#familytree-custom-properties)

![在家谱中显示自定义属性标签](https://dabeng.github.io/OrgChart/img/familytree-custom-properties.png)

- [用小地图浏览组织图](https://dabeng.github.io/webcomponents-orgchart/demo/#minimap)

![用小地图浏览组织图](https://dabeng.github.io/OrgChart/img/minimap.png)

启用 `minimap` 后，可以拖动视口框平移，也可以在小地图上滚动鼠标滚轮缩放。

- [将选中的节点居中显示](https://dabeng.github.io/webcomponents-orgchart/demo/#center-on-selected-node)

- [按名称筛选节点](https://dabeng.github.io/webcomponents-orgchart/demo/#filter-node)

- [突出显示汇报路径](https://dabeng.github.io/webcomponents-orgchart/demo/#report-path)

- [突出显示父、子或同级节点](https://dabeng.github.io/webcomponents-orgchart/demo/#get-related-nodes)

- [搭配混合布局、展开深度、同级切换与导航](https://dabeng.github.io/webcomponents-orgchart/demo/#options-hybrid-navigation)

- [搭配紧凑布局、拖放规则、平移和缩放](https://dabeng.github.io/webcomponents-orgchart/demo/#options-compact-drag)

- [搭配横向布局、自定义字段、模板和图标](https://dabeng.github.io/webcomponents-orgchart/demo/#options-horizontal-template)

- [搭配自下而上布局、导航与 PDF 导出](https://dabeng.github.io/webcomponents-orgchart/demo/#options-export-navigation)

### 在本地运行示例

参见[开发](#开发)一节的环境要求和启动命令。

### 展开与折叠回归测试

核对示例清单，并在桌面和窄屏宽度检查展开和折叠控件，包括键盘操作及 CSS 过渡的中间帧。

```sh
npm run e2e-tests -- test/cypress/e2e/demo-collapse.cy.js
```

### 家谱回归测试

检查家庭分组的后代、同级关系、祖先可见性、键盘控件和反复切换后的恢复。

```sh
npm run e2e-tests -- test/cypress/e2e/family-tree.cy.js
```

## 使用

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

### 数据源示例

把一个根对象赋给元素，直接下属放在 `children` 中：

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

| 格式 | 赋给 `element.data` 的值 | 赋给 `element.data` 的值 |
| --- | --- |
| 嵌套树 | 一个根对象，每个节点的 `children` 存放直接下属。 |
| 扁平记录 | 如 `[{ id: 2, parent_id: 0, name: 'Support' }, { id: 0, name: 'Operations' }]`。非空数组必须恰有一个根，其 `parent_id` 省略或为 `null`。ID 可以是非空字符串或有限数字（`0` 有效，`1` 和 `'1'` 匹配）。非法或重复 ID、缺失父节点和循环都会报错。 |
| 分组家谱 | 如 `[[{ id: 'a', name: 'Alex' }, { id: 'b', name: 'Sam', children: [[{ id: 'c', name: 'Lee' }]] }]]`。每个内层数组是一个家庭组，后代放在对应成员的 `children` 中。 |
| HTML 列表 | 传入实际的 `HTMLUListElement`，而不是选择器或 HTML 字符串。首个根 `li` 及其嵌套 `ul` 构成层级。 |

#### 带 parent_id 的平面数组

可以直接传入数据库查询得到的一维记录数组，无需额外转换工具：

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

非空数组必须恰好有一个根节点，其 `parent_id` 为 `null` 或省略。ID 字段由 `nodeId` 选项指定，默认为 `id`；同一 ID 的数字和字符串形式可以匹配，数值 `0` 也是有效 ID。父记录不必排在子记录前面，同级节点保留输入顺序。重复 ID、缺失父节点、缺失或无效 ID、循环关系会抛出错误；空数组不渲染节点。

组件会复制每条记录，根据 `parent_id` 生成 `children`，其他字段仍可用于 `nodeTitle`、`nodeContent` 和 `createNode`，不会修改原始记录。内部数据源会归一化为嵌套树；节点编辑、选项更新和 `getHierarchy()` 都使用这棵树，不会同步回写为平面表格。原有二维家谱数组保持兼容。参见[完整示例](demo/flat-datasource.html)。

节点关系直接依据当前已加载的结构判断。展开折叠和紧凑布局切换按钮仅在鼠标悬浮时显示，鼠标移出后立即回收，即使节点或按钮仍有焦点也不例外。节点选中高亮保持不变，仅聚焦或点击不会显示按钮。触屏选中仍受支持；参与加载的按钮保持隐藏直至加载完成。悬浮时显示的按钮可聚焦并用 Enter 或空格激活。

`createNode` 回调执行时没有预建的交互按钮，请通过 `icons` 定制图标，不要查询初始化时的箭头元素。按需加载由 demo 或业务层通过 `createNode` 创建独立请求按钮，并使用事件委托处理请求；请求按钮应使用与内置控件不同的行为选择器。加载后调用 `addAncestors()`、`addChildren()` 或 `addDescendants()` 加入真实节点，不需要关系元数据或新的加载回调选项。`getNodeState()` 只描述已加载的关系，不推断服务端尚未加载的数据。旧的关系属性和关系预处理方法不再支持。

### 数据属性

| 字段 | 含义 |
| --- | --- |
| `id`、`name`、`title` | 为每个节点提供唯一 ID，以便生成快照。默认显示 `name`；要在下方显示 `title`，请设置**图表选项** `nodeContent: 'title'`。 |
| `children`、`parent_id` | 在树中表示直接下属，在扁平记录中表示父节点 ID。 |
| `collapsed`、`className` | 初始隐藏该节点的子节点，或为节点添加 CSS 类名。 |
| `hybrid`、`compact` | 将分支垂直排列或紧凑排列。 |
| `outsider` | 标记家谱中的外来成员。自定义字段也可在模板和回调中读取。 |

### 选项
<table>
  <thead>
    <tr>
      <th>名称</th>
      <th>类型</th>
      <th>必填</th>
      <th>默认值</th>
      <th>描述</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>data</td>
      <td>object / array / HTMLUListElement</td>
      <td>是</td>
      <td></td>
      <td>数据源可以是 JSON 树对象、带 parent_id 的平面记录数组、家谱分组数组或 HTML ul 元素。平面数组和 UL 数据会在内部规范化，后续修改选项时仍会保留编辑结果。</td>
    </tr>
    <tr>
      <td>pan</td>
      <td>boolean</td>
      <td>否</td>
      <td>false</td>
      <td>启用本选项，用户可以通过鼠标拖拽组织结构图。</td>
    </tr>
    <tr>
      <td>zoom</td>
      <td>boolean</td>
      <td>否</td>
      <td>false</td>
      <td>启动本选项，用户可以通过鼠标滚轮或触摸板对组织结构图进行缩放。</td>
    </tr>
    <tr>
      <td>minimap</td>
      <td>boolean</td>
      <td>否</td>
      <td>false</td>
      <td>显示小地图导航。拖动视口框可移动图表，在小地图上使用滚轮可缩放；即使 zoom 为 false，小地图自身的滚轮缩放仍然可用。</td>
    </tr>
    <tr>
      <td>zoominLimit</td>
      <td>number</td>
      <td>否</td>
      <td>7</td>
      <td>包含边界的最大缩放比例。缩放步长会限制到此边界。上下限必须为有限正数，且下限不能大于上限。</td>
    </tr>
    <tr>
      <td>zoomoutLimit</td>
      <td>number</td>
      <td>否</td>
      <td>0.5</td>
      <td>包含边界的最小缩放比例，不能大于 zoominLimit。无效的上下限会在替换图表前抛出 RangeError。</td>
    </tr>
    <tr>
      <td>direction</td>
      <td>string</td>
      <td>否</td>
      <td>"t2b"</td>
      <td>该选项用来设置布局方向。"t2b"代表从上到下，是默认值。"b2t"代表从下到上。"l2r"代表从左到右。"r2l"代表从右到左。</td>
    </tr>
    <tr>
      <td>verticalLevel</td>
      <td>integer(>=2)</td>
      <td>否</td>
      <td></td>
      <td>表示组织结构图从哪一层开始，从水平布局节点转变为垂直布局节点。</td>
    </tr>
    <tr>
      <td>toggleSiblingsResp</td>
      <td>boolean</td>
      <td>否</td>
      <td>false</td>
      <td>启动该选项，用户点击了节点的两侧箭头按钮时，会展开/折叠一侧的兄弟节点；默认的行为是用户点击了节点任何一侧的箭头按钮，都会折叠起所有的兄弟节点，不区分左右。</td>
    </tr>
    <tr>
      <td>visibleLevel</td>
      <td>非负整数或布尔值</td>
      <td>否</td>
      <td>999</td>
      <td>指定初始展开深度。true 使用默认深度（999）；false 只显示第一层；0 隐藏所有初始节点。更深的分支可以随后展开。</td>
    </tr>
    <tr>
      <td>nodeTitle</td>
      <td>string</td>
      <td>否</td>
      <td>"name"</td>
      <td>将默认节点结构中的标题部分关联到数据源中的一个属性</td>
    </tr>
    <tr>
      <td>nodeContent</td>
      <td>string</td>
      <td>否</td>
      <td></td>
      <td>将默认节点结构中的内容部分关联到数据源中的一个属性</td>
    </tr>
    <tr>
      <td>nodeId</td>
      <td>string</td>
      <td>no</td>
      <td>"id"</td>
      <td>选取一个数据源中的字段作为组织结构图中的每个节点的唯一标识</td>
    </tr>
    <tr>
      <td>nodeTemplate</td>
      <td>function</td>
      <td>否</td>
      <td></td>
      <td>应该为该选项提供一个节点结构模版生成函数，该函数只接收一个参数，就是涵盖子树渲染的数据源片段。</td>
    </tr>
    <tr>
      <td>createNode</td>
      <td>function</td>
      <td>否</td>
      <td></td>
      <td>为该选项提供的函数，会在默认节点结构创建完毕后调用。利用传入的两个参数--"node"和"data"，可以帮助开发者定制或改动现有的节点结构。</td>
    </tr>
    <tr>
      <td>exportButton</td>
      <td>boolean</td>
      <td>否</td>
      <td>false</td>
      <td>启用该选项，插件会追加“导出”按钮到组织结构图的容器DIV里。</td>
    </tr>
    <tr>
      <td>exportButtonName</td>
      <td>string</td>
      <td>否</td>
      <td>"Export"</td>
      <td>导出按钮的名字。</td>
    </tr>
    <tr>
      <td>exportFilename</td>
      <td>string</td>
      <td>否</td>
      <td>"OrgChart"</td>
      <td>导出文件的文件名。</td>
    </tr>
    <tr>
      <td>exportFileextension</td>
      <td>string</td>
      <td>否</td>
      <td>"png"</td>
      <td>导出文件的扩展名。</td>
    </tr>
    <tr>
      <td>exportScale</td>
      <td>number</td>
      <td>否</td>
      <td>2</td>
      <td>导出画布的分辨率倍数，PNG 和 PDF 均适用；PDF 页面保留图表的逻辑尺寸。非正数会回退为 1。</td>
    </tr>
    <tr>
      <td>chartClass</td>
      <td>string</td>
      <td>否</td>
      <td>""</td>
      <td>通过指定该选项，来给组织结构图追加自定义的CSSl类名，尤其是在你的组织结构图容器中要承载夺冠chart的时候，这个选项就显得很重要了。</td>
    </tr>
    <tr>
      <td>draggable</td>
      <td>boolean</td>
      <td>否</td>
      <td>false</td>
      <td>允许拖放以调整节点的父级。节点不能拖放到自己的后代下。</td>
    </tr>
    <tr><td>drag</td><td>布尔值</td><td>否</td><td>false</td><td>draggable 的别名；同一次更新中，draggable 优先。</td></tr>
    <tr>
      <td>dropCriteria</td>
      <td>function</td>
      <td>否</td>
      <td></td>
      <td>用户可以通过该选项定制更细致的拖放节点的限制准则。你需要为该选项提供一个返回boolean值的函数，该函数用来判断当拖放操作结束时，是否允许将当前拖拽的节点从拖动区域摘出来插入到松放区域里。该函数接受3个参数--draggedNode, dragZone, dropZone。</td>
    </tr>
    <tr>
      <td>initCompleted</td>
      <td>function</td>
      <td>否</td>
      <td></td>
      <td>组织结构图初始化完成后，该选项指定的回调函数被触发。该函数接受一个参数--"chart", 即初始化后的组织结构图元素。</td>
    </tr>
    <tr>
      <td>icons</td>
      <td>json</td>
      <td>否</td>
      <td></td>
      <td>自定义图标的 CSS 类名。部分图标对象会逐字段与默认值合并，父节点图标使用 icons.parentNode 设置。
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
      <td>布尔值或函数</td>
      <td>否</td>
      <td></td>
      <td>true 会将所有分支设为紧凑布局；接收节点数据的回调可选择额外的紧凑分支。节点数据中显式设置的 compact 属性会保留。在适用的节点上，垂直或混合布局优先。</td>
    </tr>
  </tbody>
</table>

### 方法

直接在 `<org-chart>` 上调用方法。`chartContainer` 是自定义元素本身，`chart` 是渲染出的图表。节点参数应为当前图表的原生 `.node` 元素，不是 ID 或数据记录。

从 0.x 迁移时，用 `visibleLevel` 替代 `depth`。远程数据由应用获取，再赋给 `data` 或用编辑方法追加，见[按需加载示例](demo/ondemand-loading-data.html)。

#### 数据与生命周期契约
初始化和编辑先复制节点记录及子节点数组，再添加内部布局信息，不修改原始数据。`createNode` 接收实例拥有的数据记录。请通过 `getHierarchy(true)` 或 `getFlatDatasource()` 获取当前编辑结果，不要依赖原始输入对象变化。默认标题和内容按文本渲染；HTML 应放在明确可信或经过净化的 `nodeTemplate` 中。

从 v8 开始，标题字段中的 `<a>` 字符串会原样显示。要保留默认节点布局和控件，请将标题文字存为纯文本，再用 `createNode` 创建链接：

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

链接可以正常跳转，无需自定义点击处理函数。如果 URL 来自不可信的数据，请先验证再赋给 `href`。

紧凑布局和家谱的编辑尽可能只更新受影响的分支，并保留选中、键盘焦点、展开状态和视口位置。重建分支中的节点可能被替换，应重新查询这些元素；子树更新不会替换无关分支。替换根数据或修改布局配置仍会重建图表。移除 `<org-chart>` 会自动调用 `destroy()`；如果直接使用命令式控制器，应在移除容器前调用 `destroy()`。删除树根节点也会清理图表。

可在 `.orgchart` 上覆盖 `--oc-node-width`、`--oc-row-height`、`--oc-line-color`、`--oc-hover-color`、`--oc-control-color` 和 `--oc-control-hover-color`，定制默认模板及其关联几何。`--oc-duration` 控制分支过渡；减少动态效果偏好会关闭过渡，且不会阻塞状态清理。导航和 Observer 引起的小地图刷新按帧合并；公开 `updateMinimap()` 仍同步执行。

独立脚本内部按生命周期、小地图、视口、数据查询、可见性、拖拽、渲染编辑和导出划分职责模块。这些内部模块不是新增公开 API；加载和发布仍使用一个脚本和一个样式表。

#### API 参考
| 调用 | 参数 | 返回值与调用行为 |
| --- | --- | --- |
| `oc.init(options)` | 部分选项对象；传入 `data` 可替换数据源。 | 重新构建图表并返回 `oc`。 |
| `oc.destroy()` | 无。 | 释放图表资源和生成控件，恢复接管的容器样式，将 `chart` 设为 `null`，返回 `oc`；可重复调用。 |
| `oc.setOptions(options)`<br>`oc.setOptions(name, value)` | 部分选项对象，或选项名称及对应值。 | 原地更新导航与导出设置；数据、布局或节点渲染设置会重建图表；返回 `oc`。 |
| `oc.attachMinimap()`<br>`oc.detachMinimap()`<br>`oc.updateMinimap(forceRefresh)` | `forceRefresh` 可选；传入 `true` 会重绘节点预览。 | 创建、移除或刷新小地图。常规启用应使用 `setOptions('minimap', value)`。 |
| `oc.addAncestors(data, parentId)` | 祖先数据，以及接收原根节点的祖先节点 id。 | 插入祖先层级；无返回值。 |
| `oc.addDescendants(data, parent)` | 后代数据数组和已渲染的父 `.node`。 | 追加后代层级；无返回值。 |
| `oc.addParent(currentRoot, data)` | 已渲染的根 `.node` 和新父节点数据。 | 用新父节点包裹当前根；无返回值。 |
| `oc.addSiblings(node, data)`<br>`oc.addChildren(node, data)` | 已渲染的 `.node` 和兄弟节点或子节点数据数组。 | 增加渲染节点；无返回值。 |
| `oc.removeNodes(node)` | 要删除的已渲染 `.node`。 | 删除该节点及其后代；无返回值。 |
| `oc.getHierarchy(includeNodeData)` | 可选布尔值，默认 `false`。 | 树数据返回层级对象，家谱数据返回分组数组；图表或必要节点 id 不可用时返回错误字符串。 |
| `oc.getFlatDatasource()` | 无。 | 返回包含节点数据和当前 parent_id 的平面记录数组，根节点为 null；家谱分组额外生成 family_id。错误返回与 getHierarchy() 一致。 |
| `oc.getNodeState(node, relation)` | 已渲染 `.node`；`relation` 为 `parent`、`children` 或 `siblings`。 | 返回 `{ exist, visible }`。 |
| `oc.getParent(node)` | 已渲染 `.node`。 | 返回父 `.node`，不存在时返回 `null`。 |
| `oc.getChildren(node)`<br>`oc.getSiblings(node)` | 已渲染 `.node`。 | 返回直接子节点或兄弟节点 `.node` 元素数组。 |
| `oc.getRelatedNodes(node, relation)` | 已渲染 `.node`；`relation` 为 `parent`、`children` 或 `siblings`。 | 通用关联查询；parent 返回节点或 `null`，其他关系返回数组。 |
| `oc.hideParent(node)` / `oc.showParent(node)`<br>`oc.hideChildren(node)` / `oc.showChildren(node)` | 已渲染 `.node`。 | 通过图表过渡隐藏或显示关联分支；无返回值。 |
| `oc.hideSiblings(node, direction)`<br>`oc.showSiblings(node, direction)` | 已渲染 `.node`；可选 `direction` 为 `left` 或 `right`。 | 隐藏或显示指定一侧的兄弟节点；省略方向时处理全部兄弟节点；无返回值。 |
| `oc.setChartScale(chart, multiplier, zoomAnchor)` | 通常传入 `oc.chart`；正数的相对缩放倍数；可选视口坐标 `{ x, y }`。 | 在配置的缩放范围内缩放，提供 `zoomAnchor` 时固定该点。 |
| `oc.export(filename, extension)` | 可选文件名和 `png` 或 `pdf` 扩展名。 | 返回 Promise，下载后完成并提供渲染 canvas；不可用或忙碌时返回 `false`。错误使 Promise 拒绝，并触发带 `detail.error` 的 `export-error.orgchart`；成功和失败都会清理遮罩。需要 html2canvas；PDF 还需要 jsPDF。 |
| `oc.exportPNG(canvas, filename)`<br>`oc.exportPDF(canvas, filename, exportScale)` | 已准备的 canvas、文件名；PDF 缩放默认 `1`。 | 将传入 canvas 直接下载为 PNG 或 PDF；通常应调用 `export()`。 |

#### init(newOptions)
当你想基于新的options或数据源刷新组织结构图时，这个方法就派上用场了。

#### destroy()

释放图表及其资源，不移除自定义元素，并返回元素本身。用 `oc.init()` 重新渲染。将元素从 DOM 移除时，图表也会自动清理。

#### setOptions(options) / setOptions(name, value)
无需重新构建图表即可更新 `pan`、`zoom`、`minimap`、缩放上下限，以及导出的分辨率倍数、文件名和扩展名。其他选项会重建图表。可传入部分选项对象，或选项名称及对应值。后续 `init()` 调用会保留这些变更，图标默认值逐字段合并。重建后应重新查询节点元素。

#### attachMinimap() / detachMinimap()
创建或移除当前图表的小地图覆盖层。通常应使用 `setOptions('minimap', true|false)`，以保证选项状态和覆盖层保持同步。

#### updateMinimap(forceRefresh)
在修改图表变换或布局后重新计算小地图视口。传入 `true` 会重绘小地图中的节点预览。

#### addAncestors(data, parentId)
为当前的组织结构图增加祖先节点，可以不止一个层级。
<table>
  <thead>
    <tr>
      <th>名称</th>
      <th>类型</th>
      <th>必填</th>
      <th>默认值</th>
      <th>描述</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>data</td>
      <td>json</td>
      <td>是</td>
      <td></td>
      <td>用于构造祖先节点的数据源</td>
    </tr>
    <tr>
      <td>parentId</td>
      <td>string</td>
      <td>yes</td>
      <td></td>
      <td>将当前的组织结构图追加到某一个祖先节点里，该节点的id</td>
    </tr>
  </tbody>
</table>

#### addDescendants(data, parent)
为指定的父节点增加后代节点。
<table>
  <thead>
    <tr>
      <th>名称</th>
      <th>类型</th>
      <th>必填</th>
      <th>默认值</th>
      <th>描述</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>data</td>
      <td>array</td>
      <td>yes</td>
      <td></td>
      <td>用于构造后代节点的数据源</td>
    </tr>
    <tr>
      <td>parent</td>
      <td>HTMLElement</td>
      <td>yes</td>
      <td></td>
      <td>后代节点要追加到的父节点对象</td>
    </tr>
  </tbody>
</table>

#### addParent(currentRoot, data)
为当前的组织结构图增加父节点。
<table>
  <thead>
    <tr>
      <th>名称</th>
      <th>类型</th>
      <th>必填</th>
      <th>默认值</th>
      <th>描述</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>currentRoot</td>
      <td>HTMLElement</td>
      <td>是</td>
      <td></td>
      <td>当前组织结构图的根节点，新父节点会包裹这个根节点</td>
    </tr>
    <tr>
      <td>data</td>
      <td>json object</td>
      <td>是</td>
      <td></td>
      <td>构造根节点的数据源</td>
    </tr>
  </tbody>
</table>

#### addSiblings(node, data)
为指定的节点增加兄弟节点。
<table>
  <thead>
    <tr>
    <th>名称</th>
    <th>类型</th>
    <th>必填</th>
    <th>默认值</th>
    <th>描述</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>node</td>
      <td>HTMLElement</td>
      <td>是</td>
      <td></td>
      <td>基于该节点增加其兄弟节点</td>
    </tr>
    <tr>
      <td>data</td>
      <td>array</td>
      <td>是</td>
      <td></td>
      <td>用于构造兄弟节点的数据源</td>
    </tr>
  </tbody>
</table>

#### addChildren(node, data)
为指定的节点增加孩子节点。
<table>
  <thead>
    <tr>
      <th>名称</th>
      <th>类型</th>
      <th>必填</th>
      <th>默认值</th>
      <th>描述</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>node</td>
      <td>HTMLElement</td>
      <td>是</td>
      <td></td>
      <td>基于该节点增加其孩子节点</td>
    </tr>
    <tr>
      <td>data</td>
      <td>array</td>
      <td>是</td>
      <td></td>
      <td>构造孩子节点的数据源</td>
    </tr>
  </tbody>
</table>

#### removeNodes(node)
删除指定的节点及其后代节点。
<table>
  <thead>
    <tr>
      <th>名称</th>
      <th>类型</th>
      <th>必填</th>
      <th>默认值</th>
      <th>描述</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>node</td>
      <td>HTMLElement</td>
      <td>是</td>
      <td></td>
      <td>待删除的节点。</td>
    </tr>
  </tbody>
</table>

#### getHierarchy()
这个方法被设计用来提供组织结构图的层次结构关系。举个例子，当你采取某种手段对当前的组织结构图的结构进行了改动后，可以调用本方法获得最新的结构，并将其保存到后台。

<table>
  <tr>
    <th>名称</th>
    <th>类型</th>
    <th>必填</th>
    <th>默认值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>includeNodeData</td>
    <td>Boolean</td>
    <td>否</td>
    <td>false</td>
    <td>如果传入的该参数为true，那么导出的层次结构对象中就加入nodeData数据。</td>
  </tr>
</table>

#### getFlatDatasource()
按深度优先顺序返回全部已加载节点的平面数组快照，包括已折叠或隐藏的后代。节点字段与 `getHierarchy(true)` 相同，根据配置的 `nodeId` 重新计算 `parent_id`，并移除 `children`、`level` 和内部字段 `parentId`。根记录的 `parent_id` 为 `null`，导出不会修改图表数据。图表、节点或必要 ID 缺失时，返回与 `getHierarchy()` 相同的错误字符串。

```js
const records = oc.getFlatDatasource();
```

普通树的返回数组可以直接作为 `data` 重新渲染。家谱数据会额外生成同组共享的 `family_id`，例如 `family-1`；它们描述本次导出的分组，会替换原有 `family_id`，不是持久化的家庭标识。重建家谱时应使用[平面家谱示例](demo/family-tree-with-flat-datasource.html)中的转换代码，而不是把记录直接作为单根平面数据源传入。参见 [getFlatDatasource 示例](demo/get-flat-datasource.html)，查看节点移动后的重复导出。

#### hideParent(node)
隐藏指定节点的父节点。当然其兄弟节点及祖先节点也一并隐藏了。
<table>
  <tr>
    <th>名称</th>
    <th>类型</th>
    <th>必填</th>
    <th>默认值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>Yes</td>
    <td>None</td>
    <td>指定节点元素。</td>
  </tr>
</table>

#### showParent(node)
显示指定节点的父节点。但不包括更上一层的祖先节点。

<table>
  <tr>
    <th>名称</th>
    <th>类型</th>
    <th>必填</th>
    <th>默认值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>是</td>
    <td></td>
    <td>指定节点元素。</td>
  </tr>
</table>

#### hideChildren(node)
隐藏指定节点的孩子节点。当然这其中包含了所有的后代节点。

<table>
  <tr>
    <th>名称</th>
    <th>类型</th>
    <th>必填</th>
    <th>默认值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>是</td>
    <td></td>
    <td>指定节点元素。</td>
  </tr>
</table>

#### showChildren(node)
显示指定节点的孩子节点。默认只显示紧邻的下一个层级，并不包括所有的后代节点。

<table>
  <tr>
    <th>名称</th>
    <th>类型</th>
    <th>必填</th>
    <th>默认值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>是</td>
    <td></td>
    <td>指定节点元素。</td>
  </tr>
</table>

#### hideSiblings(node, direction)
隐藏指定节点的兄弟节点。

<table>
  <tr>
    <th>名称</th>
    <th>类型</th>
    <th>必填</th>
    <th>默认值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>是</td>
    <td></td>
    <td>指定节点元素。</td>
  </tr>
  <tr>
    <td>direction</td>
    <td>string</td>
    <td>否</td>
    <td></td>
    <td>可供选择的值有"left"和"rigth". 如果指定某一侧，就只隐藏某一侧的兄弟节点。如果不提供该参数，就隐藏所有的兄弟节点</td>
  </tr>
</table>

#### showSiblings(node, direction)
显示指定节点的兄弟节点。

<table>
  <tr>
    <th>名称</th>
    <th>类型</th>
    <th>必填</th>
    <th>默认值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>是</td>
    <td></td>
    <td>指定节点元素。</td>
  </tr>
  <tr>
    <td>direction</td>
    <td>string</td>
    <td>否</td>
    <td></td>
    <td>可供选择的值有"left"和"rigth". 如果指定某一侧，就只显示某一侧的兄弟节点。如果不提供该参数，就显示所有的兄弟节点</td>
  </tr>
</table>

#### getNodeState(node, relation)
该方法帮你了解指定节点的相关节点的显示状况。

<table>
  <tr>
    <th>名称</th>
    <th>类型</th>
    <th>必填</th>
    <th>默认值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>是</td>
    <td></td>
    <td>指定节点元素。</td>
  </tr>
  <tr>
    <td>relation</td>
    <td>String</td>
    <td>是</td>
    <td></td>
    <td>可选的值有--"parent", "children" 和 "siblings"。 指定明确的关系，然后本方法返回给你相关节点的显示状态。</td>
  </tr>
</table>

本方法的返回对象的结构如下:
```js
{
  "exist": true|false, // 标识你想了解的父节点，孩子节点，兄弟节点是否存在
  "visible":true|false, // 标识相关节点当前是否可见
}
```
#### getRelatedNodes(node, relation)
获得指定节点的关联节点。

<table>
  <tr>
    <th>名称</th>
    <th>类型</th>
    <th>必填</th>
    <th>默认值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>是</td>
    <td></td>
    <td>指定节点元素。</td>
  </tr>
  <tr>
    <td>relation</td>
    <td>String</td>
    <td>是</td>
    <td></td>
    <td>可选的值有--"parent", "children" 和 "siblings"。用来指定具体的关系。</td>
  </tr>
</table>

#### getParent(node)
返回指定节点的父节点；如果不存在父节点，则返回 `null`。

#### getChildren(node)
返回指定节点的直接子节点数组。返回值中的每一项都是原生 `HTMLElement`。

#### getSiblings(node)
返回指定节点的兄弟节点数组。返回值中的每一项都是原生 `HTMLElement`。

#### setChartScale(chart, newScale, zoomAnchor)
用这个方法可以帮你为指定的组织结构图设置新的scale系数。

`zoomAnchor` 为可选参数，格式为视口坐标 `{ x, y }`。提供该参数后，缩放时会固定该坐标点。

<table>
  <tr>
    <th>名称</th>
    <th>类型</th>
    <th>必填</th>
    <th>默认值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>chart</td>
    <td>HTMLElement</td>
    <td>是</td>
    <td>None</td>
    <td>组织结构图容器中的某一个图。</td>
  </tr>
  <tr>
    <td>newScale</td>
    <td>Float</td>
    <td>是</td>
    <td>None</td>
    <td>用于缩放组织结构图的缩放系数。</td>
  </tr>
</table>

#### export(exportFilename, exportFileextension)
将当前的组织结构图导出为png图片或pdf文档。

<table>
  <tr>
    <th>名称</th>
    <th>类型</th>
    <th>必填</th>
    <th>默认值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>exportFilename</td>
    <td>String</td>
    <td>否</td>
    <td>'OrgChart'</td>
    <td>导出文件的文件名。</td>
  </tr>
  <tr>
    <td>exportFileextension</td>
    <td>String</td>
    <td>否</td>
    <td>'png'</td>
    <td>导出文件的扩展名</td>
  </tr>
</table>

#### exportPNG(canvas, exportFilename)
将准备好的 canvas 导出为 PNG 下载。当应用自行提供 canvas 时可直接调用；大多数场景应使用 `export()`。

#### exportPDF(canvas, exportFilename, exportScale)
将准备好的 canvas 导出为 PDF 下载。`exportScale` 是 canvas 的渲染缩放比例，用于保持 PDF 的逻辑尺寸；大多数场景应使用 `export()`。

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
const oc = document.querySelector('org-chart');
oc.setOptions('draggable', true);
oc.addEventListener('nodedrop.orgchart', (event) => {
  if (event.detail.dropZone.classList.contains('no-reports')) event.preventDefault();
});
```

### 使用技巧

#### 如何隐藏默认的展开和折叠箭头？

设置 `chartClass: 'noncollapsable'`（HTML 中可用 `chart-class="noncollapsable"`）。这会隐藏内置的关系箭头，不会删除数据，也不影响通过方法展开或折叠节点。

#### 为什么平移后看不到根节点？

折叠分支不会重置平移和缩放。可以清除图表的变换，再同步小地图：

```js
oc.chart.style.transform = '';
oc.updateMinimap();
```

- **为什么看不到展开箭头？** 如果父节点、子节点或同级节点已加载，鼠标悬停时才会出现对应的控件，移开后控件会被移除。箭头不表示服务器上尚未加载的关系；按需加载请使用自己的请求按钮。
- **为什么 `pan="false"` 仍然可以平移？** HTML 布尔属性只要存在就会启用。移除 `pan` 属性，或调用 `team.setOptions('pan', false)`。
- **如何只修改一张图的样式？** 给元素设置 `chart-class="sales"`，然后在页面 CSS 中使用 `.orgchart.sales .node .title` 选择器。无需访问 Shadow DOM。参见[数据与生命周期契约](#数据与生命周期契约)。

## 浏览器兼容性

请使用支持原生自定义元素、私有类字段、`Object.hasOwn()` 和 CSS `:has()` 选择器的现代浏览器；模块导入方式还需要 ES 模块支持。浏览器回归测试使用 Chrome，不代表已验证其他浏览器的最低版本。不支持 Internet Explorer。
