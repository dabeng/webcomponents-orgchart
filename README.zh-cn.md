![OrgChart Web Components](./cover.jpg)

# OrgChart Web Components 2.0.0

[English](README.md) | [简体中文](README.zh-cn.md) | [繁體中文](README.zh-tw.md)

`<org-chart>` 是一个原生 JavaScript 自定义元素，使用采用 MIT 许可证的 OrgChart 8.0.0 DOM 引擎。原有的图表标记和样式表运行在 Light DOM 中，因此节点模板、选择器、CSS 变量、键盘交互和冒泡事件保持原有行为。无需 jQuery、TypeScript、兼容性补丁或构建步骤。

## 在浏览器中使用

通过 HTTP 提供此仓库的文件，并导入一次模块：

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

使用传统脚本时，先加载 `src/js/orgchart.js`，再加载 `src/js/orgchart-element.js`。[46 个英文示例](index.html)采用这种方式。导出 PNG 需要 `window.html2canvas`，导出 PDF 还需要 `window.jspdf.jsPDF`。脚本加载顺序见 [PDF 导出示例](demo/export-chart-pdf.html)。地图示例使用外部 OpenLayers 资源。

## 使用 npm 包

```sh
npm install @dabeng/webcomponents-orgchart
```

```js
import OrgChartElement, { OrgChart } from '@dabeng/webcomponents-orgchart';
import '@dabeng/webcomponents-orgchart/style.css';

const team = new OrgChartElement({ data: datasource, nodeContent: 'title' });
document.body.append(team);
```

命名导出 `OrgChart` 是原有的命令式控制器，`new OrgChart(container, options)` 和 `new OrgChart({ chartContainer, ...options })` 保持原有行为。默认导出是元素构造函数，把创建的元素添加到要显示图表的位置即可。不要在同一个容器内同时挂载两套 API。使用服务端渲染的应用应仅在浏览器端导入该库。

## 组件行为

- 设置 `element.options` 或调用 `element.init(options)` 可同时传入数据和回调。设置 `element.data` 可替换数据源。这两个属性都可在元素连接到 DOM 或加载自定义元素定义之前赋值。元素升级时，`element.data` 优先于 `options.data`。
- 元素本身就是 `chartContainer`；`element.chart` 是渲染出的 `.orgchart` 元素，未渲染时为 `null`。调用方法时传入原生节点元素。支持链式调用的方法返回自定义元素本身。如有需要，可通过 `element.controller` 访问底层实例。
- HTML 属性包括 `direction`、`visible-level`、`node-title`、`node-content` 和 `chart-class`。`pan`、`zoom`、`minimap`、`export-button`、`toggle-siblings-resp` 是布尔属性：只要存在就启用，移除后恢复默认值。所有原有选项，包括回调和自定义图标，都可通过 JavaScript 设置。
- 移除元素会清理图表、观察器、交互处理器、缩略图和导出控件。重新连接时，图表会根据当前数据源重建；重建后应重新获取节点引用。可用 `destroy()` 清空仍连接的图表，再用 `init()` 重新渲染。

有关数据源格式、选项、方法、返回值、事件及 CSS 自定义，请参阅 [API 参考](API.md)。从 0.x 迁移时，用 `visibleLevel` 替代 `depth`，先获取远程数据再赋值。[按需加载示例](demo/ondemand-loading-data.html)演示了如何在激活控件后加载关联节点。

## 开发

使用 Node.js 24 和 npm。运行 `npm ci` 安装依赖，`npm start` 启动示例站点，默认地址为 [http://localhost:3000/](http://localhost:3000/)。可搜索的目录用于切换交互预览和原始源码，示例标题与简介仅显示在预览上方。搜索提示包含示例总数，当前示例以色条标记。页眉显示 **Web Components**，Logo 在桌面为 64 像素、窄屏为 30 像素。页眉左侧按钮可展开或收起目录；窄屏初始收起，选中示例后会自动关闭。URL 的 `#` 片段可直接定位示例。库和示例都无需构建即可运行。

| 命令 | 覆盖范围 |
| --- | --- |
| `npm run unit-tests` | 原控制器方法和端到端测试失败时的退出行为 |
| `npm run integration-tests` | 层级渲染、编辑、选项和自定义元素生命周期 |
| `npm run compatibility-tests` | 选项组合及真实浏览器中的布局和导出 |
| `npm run e2e-tests` | 针对实际组件示例的全部 Cypress 测试 |
| `npm test` | 运行以上四套测试，任一失败则退出失败 |

浏览器测试需要 Puppeteer 浏览器和 Cypress 可执行文件。如果 npm 跳过了安装脚本，可运行 `npx puppeteer browsers install` 和 `npx cypress install`。Cypress 默认使用 Chrome，可通过 `CYPRESS_BROWSER` 指定其他已安装且受支持的浏览器。运行单个测试文件：`npm run e2e-tests -- test/cypress/e2e/local-datasource.cy.js`。

## 部署示例

在具有 `origin` 推送权限的工作区运行 `npm ci`，再运行 `npm run deploy:demo`。该命令通过 `npm run build` 将静态站点放到 `demo-dist/`，然后发布到 `gh-pages` 分支，不会切换当前工作分支。首次推送后，在 **Settings > Pages** 中选择 **Deploy from a branch**、**gh-pages** 和 **/ (root)**。后续部署使用相同命令。在线站点：<https://dabeng.github.io/webcomponents-orgchart/>。

## 发布 npm 包

在 npm 中配置 GitHub Actions **Trusted Publisher**：所有者为 `dabeng`，仓库为 `webcomponents-orgchart`，工作流文件为 `publish.yaml`。无需设置 npm 令牌。如果该作用域下的包尚不存在，可先使用有发布权限的 npm 账户运行一次 `npm publish --access public`，再配置可信发布。

后续在干净的发布分支运行 `npm version patch`（或改用 `minor`、`major`），然后执行 `git push --follow-tags`。推送生成的 `vX.Y.Z` 标签会触发工作流，校验标签与包版本一致，运行 `npm test`，并发布带来源证明的公开包。部署示例不会发布 npm 版本。
