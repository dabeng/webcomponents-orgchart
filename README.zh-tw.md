![OrgChart Web Components](./cover.jpg)

# OrgChart Web Components 8.0.0

[English](README.md) | [简体中文](README.zh-cn.md) | [繁體中文](README.zh-tw.md)

`<org-chart>` 能將組織資料繪製成互動式組織圖。它是 OrgChart 8.0.0 的原生 JavaScript 自訂元素，採 MIT 授權，不依賴 jQuery 或 TypeScript，也不需要建置。

**其他版本：** [原生 JavaScript](https://dabeng.github.io/orgchartjs/) · [原生 TypeScript](https://github.com/dabeng/OrgChart) · [Vue.js](https://dabeng.github.io/vue-orgchart/) · [Angular](https://dabeng.github.io/angular-orgchart/) · [React](https://dabeng.github.io/react-orgchart/)

[安裝](#安裝) · [範例](#範例) · [資料來源](#資料來源) · [選項](#選項) · [方法](#方法) · [事件](#事件) · [完整 API 參考](./API.md)

## 前言

[jOrgChart](https://github.com/wesnolte/jOrgChart) 用巢狀表格表達階層關係，[OrgChart](https://github.com/dabeng/OrgChart) 延續這個想法，改用巢狀清單。Web Components 版將節點保留在 **Light DOM** 中：你可以用網頁的 CSS 設定節點樣式、用 `querySelector()` 找到節點，並直接在 `<org-chart>` 上監聽冒泡事件。

## 功能

- 支援 JSON 樹、資料庫的扁平記錄、HTML 清單與分組家譜資料。應用程式可以自行取得遠端資料，需要時再加入分支。
- 支援四種排列方向；可以從指定階層改為垂直排列，或將較寬的分支緊密排列。
- 可以展開或收合相關節點，透過平移、縮放與小地圖瀏覽大型圖表。
- 透過 API 或拖放調整隸屬關係，再將結果儲存為樹狀結構或扁平記錄。
- 可自訂節點文字、範本及圖示，並將圖表匯出為 PNG 或 PDF。

## 安裝

使用打包工具時，安裝 npm 套件並匯入樣式表：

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

匯入套件時會註冊 `<org-chart>`，預設匯出是元素建構函式。具名匯出 `OrgChart` 則是命令式控制器，支援 `new OrgChart(container, options)` 與 `new OrgChart({ chartContainer, ...options })`。請勿在同一個容器中同時掛載兩套 API。採用伺服器端算繪時，請只在瀏覽器端匯入套件。

若不使用打包工具，透過 HTTP 提供儲存庫檔案即可，詳見[在瀏覽器中使用](#在瀏覽器中使用)。

## 開發

使用 Node.js 24 與 npm，在儲存庫根目錄執行：

```sh
npm ci
npm start
```

開啟 [http://localhost:3000/](http://localhost:3000/)，在目錄中搜尋範例，即可同時查看互動預覽與原始碼。複製目前的網址即可分享選取的範例。執行元件與範例都不需要先建置。

| 指令 | 涵蓋範圍 |
| --- | --- |
| `npm run unit-tests` | 控制器方法，以及 Cypress 失敗時是否回傳錯誤 |
| `npm run integration-tests` | 階層算繪、編輯、選項與自訂元素生命週期 |
| `npm run compatibility-tests` | 選項組合，以及實際瀏覽器中的版面配置與匯出 |
| `npm run e2e-tests` | 針對元件範例的所有 Cypress 測試 |
| `npm test` | 執行上述四組測試，任一失敗則以失敗狀態結束 |

瀏覽器測試需要 Chrome。若 npm 略過瀏覽器下載，請執行 `npx puppeteer browsers install chrome` 與 `npx cypress install`。端對端測試可透過 `CYPRESS_BROWSER` 指定其他已安裝且受 Cypress 支援的瀏覽器。

### 部署範例與發佈版本

- **範例網站：** `npm run build` 會將靜態網站輸出至 `demo-dist/`。有 `origin` 推送權限時，可用 `npm run deploy:demo` 建置並發佈至 `gh-pages`，不會切換目前的分支。第一次推送後，在 **Settings → Pages → Deploy from a branch** 選擇 **gh-pages / (root)**。
- **npm 套件：** 在 npm 的 GitHub Actions **Trusted Publisher** 指定 `dabeng/webcomponents-orgchart` 與工作流程 `publish.yaml`，不需要 npm 權杖。若套件尚不存在，有權限的維護者可先用 `npm publish --access public` 發佈第一版。在乾淨的發佈分支執行 `npm version patch`（或 `minor`、`major`），再執行 `git push --follow-tags`。工作流程會核對 `vX.Y.Z` 標籤、執行 `npm test`，並發佈附帶來源證明的套件。部署範例不會發佈 npm 套件。

## [範例](https://dabeng.github.io/webcomponents-orgchart/)

以下 46 個英文範例都提供互動圖表與原始碼，可依要解決的問題選讀。

### 資料與配置

- **如何載入階層資料？** 試試[本機 JSON](https://dabeng.github.io/webcomponents-orgchart/#local-datasource)、[扁平記錄](https://dabeng.github.io/webcomponents-orgchart/#flat-datasource)或 [HTML 清單](https://dabeng.github.io/webcomponents-orgchart/#ul-datasource)。對於遠端資料，可以[載入整棵樹](https://dabeng.github.io/webcomponents-orgchart/#ajax-datasource)、[按需載入一個分支](https://dabeng.github.io/webcomponents-orgchart/#ondemand-loading-data)，也可以[替換現有資料](https://dabeng.github.io/webcomponents-orgchart/#reload-data)。
- **如何改變方向？** 預設由上而下，也可以[由下而上](https://dabeng.github.io/webcomponents-orgchart/#bottom2top)、[由左至右](https://dabeng.github.io/webcomponents-orgchart/#left2right)或[由右至左](https://dabeng.github.io/webcomponents-orgchart/#right2left)。
- **樹太寬或太深怎麼辦？** 可以[從指定階層開始垂直排列](https://dabeng.github.io/webcomponents-orgchart/#vertical-level)、[只將一個分支設為混合配置](https://dabeng.github.io/webcomponents-orgchart/#data-prop-hybrid)，或[緊密排列子節點](https://dabeng.github.io/webcomponents-orgchart/#data-prop-compact)。另見[階層位移](https://dabeng.github.io/webcomponents-orgchart/#level-offset)、[不同節點寬度](https://dabeng.github.io/webcomponents-orgchart/#nodes-of-different-widths)、[響應式配置](https://dabeng.github.io/webcomponents-orgchart/#responsive-design)與[一萬個節點](https://dabeng.github.io/webcomponents-orgchart/#10000-nodes)。
- **如何繪製家譜？** 參考[配偶分組與後代](https://dabeng.github.io/webcomponents-orgchart/#family-tree)、[轉換扁平家譜記錄](https://dabeng.github.io/webcomponents-orgchart/#family-tree-with-flat-datasource)及[顯示自訂家譜欄位](https://dabeng.github.io/webcomponents-orgchart/#familytree-custom-properties)。

### 瀏覽、編輯與匯出

- **如何在大圖中定位？** 可以[平移或縮放](https://dabeng.github.io/webcomponents-orgchart/#pan-zoom)、[拖曳小地圖的檢視範圍](https://dabeng.github.io/webcomponents-orgchart/#minimap)、[將選取的節點置中](https://dabeng.github.io/webcomponents-orgchart/#center-on-selected-node)、[篩選節點](https://dabeng.github.io/webcomponents-orgchart/#filter-node)、[追蹤隸屬關係](https://dabeng.github.io/webcomponents-orgchart/#report-path)或[標示相關節點](https://dabeng.github.io/webcomponents-orgchart/#get-related-nodes)。

  ![小地圖的方框標出主圖的可見區域](https://dabeng.github.io/OrgChart/img/minimap.png)

- **如何控制展開範圍？** [預先收合分支](https://dabeng.github.io/webcomponents-orgchart/#default-collapsed)、[展開至指定深度](https://dabeng.github.io/webcomponents-orgchart/#expand-to-given-depth)，或[分別切換左右同層節點](https://dabeng.github.io/webcomponents-orgchart/#toggle-sibs-resp)。
- **如何編輯並儲存？** 可以[編輯一般樹狀圖](https://dabeng.github.io/webcomponents-orgchart/#edit-chart)、[編輯混合樹狀圖](https://dabeng.github.io/webcomponents-orgchart/#edit-hybrid-chart)、[拖放節點](https://dabeng.github.io/webcomponents-orgchart/#drag-drop)或[在混合分支間拖放](https://dabeng.github.io/webcomponents-orgchart/#drag-drop-hybrid-chart)，再讀取[階層快照](https://dabeng.github.io/webcomponents-orgchart/#get-hierarchy)或[扁平記錄](https://dabeng.github.io/webcomponents-orgchart/#get-flat-datasource)。
- **如何改變節點外觀？** [依類別上色](https://dabeng.github.io/webcomponents-orgchart/#color-coded)、[用 `createNode` 修飾節點](https://dabeng.github.io/webcomponents-orgchart/#option-createNode)、[撰寫節點範本](https://dabeng.github.io/webcomponents-orgchart/#custom-template)或[替換圖示](https://dabeng.github.io/webcomponents-orgchart/#custom-icons)。
- **如何匯出或整合？** 參考 [PNG](https://dabeng.github.io/webcomponents-orgchart/#export-chart)、[含頭像的 PNG](https://dabeng.github.io/webcomponents-orgchart/#export-chart-with-pictures)、[PDF](https://dabeng.github.io/webcomponents-orgchart/#export-chart-pdf) 與 [OpenLayers 地圖連動](https://dabeng.github.io/webcomponents-orgchart/#integrate-map)。
- **哪些選項可以搭配？** 參考[混合配置與導覽](https://dabeng.github.io/webcomponents-orgchart/#options-hybrid-navigation)、[緊密配置與拖放規則](https://dabeng.github.io/webcomponents-orgchart/#options-compact-drag)、[橫向配置與範本](https://dabeng.github.io/webcomponents-orgchart/#options-horizontal-template)，以及[導覽與 PDF 匯出](https://dabeng.github.io/webcomponents-orgchart/#options-export-navigation)。

### 在本機執行範例與迴歸測試

依照[開發](#開發)一節啟動範例網站。若要單獨檢查展開／收合互動或家譜行為，可執行對應的 Cypress 測試檔：

```sh
npm run e2e-tests -- test/cypress/e2e/demo-collapse.cy.js
npm run e2e-tests -- test/cypress/e2e/family-tree.cy.js
```

## 使用指南

### 在瀏覽器中使用

在儲存庫根目錄的 HTML 頁面載入樣式表、宣告元素，並匯入一次模組：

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

使用傳統指令碼時，保留樣式表，先載入 `src/js/orgchart.js`，再載入 `src/js/orgchart-element.js`，最後將資料指定給元素，參考[本機 JSON 範例](demo/local-datasource.html)。匯出 PNG 需要 `window.html2canvas`，匯出 PDF 還需要 `window.jspdf.jsPDF`。指令碼載入順序見 [PDF 匯出範例](demo/export-chart-pdf.html)。

### 元件行為

- 設定 `element.options` 或呼叫 `element.init(options)` 可同時傳入資料與回呼。設定 `element.data` 可替換資料來源。這兩個屬性都可在元素連接至 DOM 或載入自訂元素定義前賦值。元素升級時，`element.data` 優先於 `options.data`。
- 元素本身就是 `chartContainer`；`element.chart` 是算繪出的 `.orgchart` 元素，尚未算繪時為 `null`。呼叫方法時請傳入原生節點元素。支援鏈式呼叫的方法會傳回自訂元素本身。需要時可透過 `element.controller` 存取底層執行個體。
- HTML 屬性包括 `direction`、`visible-level`、`node-title`、`node-content` 和 `chart-class`。`pan`、`zoom`、`minimap`、`export-button`、`toggle-siblings-resp` 為布林屬性：只要存在就會啟用，移除後恢復預設值。所有原有選項，包括回呼與自訂圖示，都可以透過 JavaScript 設定。
- 移除元素會清理圖表、觀察器、互動處理函式、縮圖與匯出控制項。重新連接時，圖表會依目前的資料來源重建；重建後請重新取得節點參照。可呼叫 `destroy()` 清除仍連接的圖表，再呼叫 `init()` 重新算繪。

`data`、`options` 可寫入；`chart`、`chartContainer`、`datasource`、`controller` 為唯讀 getter。`datasource` 是正規化後的內部資料，不是儲存用的快照。請透過 `options` setter 或 `setOptions()` 更新設定。

### 資料來源

| 格式 | 指定給 `element.data` 的值 |
| --- | --- |
| 巢狀樹 | 一個根物件，每個節點的 `children` 存放直屬成員。 |
| 扁平記錄 | 例如 `[{ id: 2, parent_id: 0, name: 'Support' }, { id: 0, name: 'Operations' }]`。非空陣列必須恰有一個根，其 `parent_id` 可省略或設為 `null`。ID 可以是非空字串或有限數值（`0` 有效，`1` 與 `'1'` 視為相同）。無效或重複的 ID、缺少父節點或出現循環都會引發錯誤。 |
| 分組家譜 | 例如 `[[{ id: 'a', name: 'Alex' }, { id: 'b', name: 'Sam', children: [[{ id: 'c', name: 'Lee' }]] }]]`。每個內層陣列是一個家庭群組，後代放在對應成員的 `children` 中。 |
| HTML 清單 | 傳入實際的 `HTMLUListElement`，而非選擇器或 HTML 字串。第一個根 `li` 與其巢狀 `ul` 構成階層。 |

引擎會複製節點記錄與子節點陣列。扁平記錄不必依父子順序排列，同層節點則保留輸入順序。家譜中的配偶關係無法單靠 `parent_id` 表達；請先在應用程式中依 `family_id` 將扁平記錄轉為分組陣列，再交給元件，詳見[扁平家譜範例](demo/family-tree-with-flat-datasource.html)。

### 節點欄位

| 欄位 | 用途 |
| --- | --- |
| `id`、`name`、`title` | 為每個節點提供唯一的 ID，以便產生快照。預設顯示 `name`；若要在下方顯示 `title`，請設定**圖表選項** `nodeContent: 'title'`。 |
| `children`、`parent_id` | 在樹中表示直屬成員，在扁平記錄中表示父節點 ID。 |
| `collapsed`、`className` | 初始隱藏此節點的子節點，或為節點加入 CSS 類別。 |
| `hybrid`、`compact` | 將分支垂直排列或緊密排列。 |
| `outsider` | 標記家譜中的外來成員。自訂欄位也可在範本與回呼中讀取。 |

### 選項

透過 `element.options` 或 `setOptions()` 設定選項。只有[元件行為](#元件行為)列出的選項支援 HTML 屬性。除了算繪所需的 `data`，其他選項皆可省略。

| 選項 | 預設值與用途 |
| --- | --- |
| `data` | 未設定。接受上述四種資料來源，也可直接指定給 `element.data`。 |
| `nodeId`、`nodeTitle`、`nodeContent` | `id`、`name`、未設定。指定資料欄位名稱，預設標題與內容以純文字呈現。 |
| `nodeTemplate`、`createNode`、`initCompleted` | 預設未設定。`(data) => string` 僅可傳回可信或已清理的 HTML；`(node, data) => void` 於節點建立時執行；`(chart) => void` 於圖表呈現後執行。 |
| `direction`、`visibleLevel` | `t2b`（上到下），也可用 `b2t`、`l2r`、`r2l`；深度預設 `999`，根為第 1 層，`true` 為 `999`、`false` 為 `1`、`0` 隱藏初始節點。 |
| `verticalLevel`、`compact`、`toggleSiblingsResp` | 垂直排列起始層（≥ 2）、布林值或 `(data) => boolean` 選擇緊湊分支、是否分別切換左右側同層節點（預設 `false`）。垂直排列優先。 |
| `pan`、`zoom`、`minimap` | 均預設 `false`：背景拖曳、滾輪／雙指縮放、小地圖巡覽。小地圖滾輪不受 `zoom` 限制。 |
| `zoomoutLimit`、`zoominLimit` | `0.5`、`7`；包含邊界，必須是有限正數且下限不得超過上限。 |
| `draggable`、`drag`、`dropCriteria` | 預設關閉拖放；同時設定時 `draggable` 優先於別名 `drag`。`dropCriteria(draggedNode, oldParent, dropZone)` 可回傳 `false` 拒絕目標，舊父節點可能為 `null`。 |
| `chartClass`、`icons` | 圖表 CSS 類別（預設空白）；可覆寫部分圖示類別，未指定者保留內建 `oci` 類別。見[圖示鍵列表](API.md#options)。 |
| `exportButton`、`exportButtonName` | `false`、`Export`；是否顯示匯出按鈕及其文字。 |
| `exportFilename`、`exportFileextension`、`exportScale` | `OrgChart`、`png`、`2`；檔名不含副檔名，格式也可為 `pdf`，倍率決定畫布解析度。 |

### 方法

直接在元素上呼叫。節點參數是目前圖表中的 `.node` 元素，不是 ID。重建後請重新取得 DOM 節點。

| 方法 | 參數與回傳值 |
| --- | --- |
| `init(options?)`、`destroy()`、`setOptions(patch)` / `setOptions(key, value)` | 重建、清理或更新設定，皆回傳元素。巡覽及部分匯出設定可原地更新。 |
| `addParent(currentRoot, data)`、`addAncestors(data, parentId)` | 為根加上一層父節點，或將舊根接到新祖先樹中指定的 ID 下。 |
| `addChildren(node, data)`、`addDescendants(data, parent)`、`addSiblings(node, data)`、`removeNodes(node)` | 新增子節點或同層節點，或移除節點與其後代。前兩個方法的參數順序相反；若要替一般根節點加入同層節點，傳入包含新同層節點的父記錄。 |
| `getHierarchy(includeNodeData = false)`、`getFlatDatasource()` | 前者預設回傳 ID 階層，傳 `true` 可取得完整資料並保留家譜群組；後者回傳含目前 `parent_id` 與家譜 `family_id` 的扁平記錄。空圖或缺少 ID 時回傳診斷字串。 |
| `getParent(node)`、`getChildren(node)`、`getSiblings(node)`、`getRelatedNodes(node, relation)` | 父節點回傳元素或 `null`，子節點與同層節點回傳陣列。`relation` 為 `parent`、`children` 或 `siblings`。 |
| `getNodeState(node, relation?)` | 回傳已載入關係的 `{ exist, visible }`；省略關係時查詢節點本身。 |
| `hideParent(node)` / `showParent(node)`、`hideChildren(node)` / `showChildren(node)`、`hideSiblings(node, side?)` / `showSiblings(node, side?)` | 展開或收合，不刪除資料；`side` 可為 `left` 或 `right`，省略則套用至兩側。 |
| `attachMinimap()`、`detachMinimap()`、`updateMinimap(forceRefresh?)`、`setChartScale(chart, multiplier, anchor?)` | 管理或更新小地圖（傳 `true` 也更新預覽節點）；用相對倍率縮放圖表，錨點為選填的視窗座標 `{ x, y }`。 |
| `export(filename?, extension?)`、`exportPNG(canvas, filename)`、`exportPDF(canvas, filename, scale?)` | `export()` 於忙碌或沒有可用圖表時回傳 `false`，否則回傳 `Promise<HTMLCanvasElement>`；其餘兩個方法下載已有畫布，PDF 倍率預設 `1`。 |

從 0.x 遷移時，以 `visibleLevel` 取代 `depth`。遠端資料由應用程式取得，再指定給 `data` 或透過編輯方法加入，詳見[按需載入範例](demo/ondemand-loading-data.html)。

例如，上方的 `team` 圖表算繪完成後，為主管新增一名直屬成員，再取得包含姓名與職稱的快照：

```js
const director = team.chart.querySelector('.node');
team.addChildren(director, [{ id: 'analyst', name: 'Alex', title: 'Analyst' }]);
const snapshot = team.getHierarchy(true);
```

### 事件

在 `<org-chart>` 上用 `addEventListener()` 監聽完整的事件名稱。事件從圖表或節點冒泡；圖表重建後，綁定在自訂元素上的監聽器仍然有效。

| 事件 | 觸發時機與資料 |
| --- | --- |
| `init.orgchart` | 圖表算繪完成，`event.target` 為圖表。若要監聽首次算繪，請先綁定事件，再設定資料。 |
| `show-children.orgchart`、`hide-children.orgchart` | 透過節點控制項展開或收合子節點；將 `children` 換成 `parent` 或 `siblings` 即可監聽相應關係。 |
| `nodedrop.orgchart` | 在移動節點前觸發。`detail` 包含 `draggedNode`、原父節點 `dragZone` 與目標 `dropZone`；可用 `preventDefault()` 取消移動。 |
| `otherdropped.orgchart` | 外部元素放入圖表時觸發，可讀取 `detail.draggedItem` 與 `detail.dropZone`。 |
| `export-error.orgchart` | `detail.error` 提供匯出失敗的原因；也須處理 `export()` 回傳的 Promise 遭拒的情況。 |

例如，啟用拖放後，禁止將節點放到資料中設有 `className: 'no-reports'` 的節點上：

```js
team.addEventListener('nodedrop.orgchart', (event) => {
  if (event.detail.dropZone.classList.contains('no-reports')) event.preventDefault();
});
```

### 使用技巧

- **為什麼看不到展開箭頭？** 若父節點、子節點或同層節點已載入，滑鼠停在節點上時才會出現對應的控制項，移開後就會移除。箭頭不代表伺服器上尚未載入的關係；按需載入請使用自己的請求按鈕。
- **為什麼 `pan="false"` 仍然可以平移？** HTML 布林屬性只要存在就會啟用。請移除 `pan` 屬性，或呼叫 `team.setOptions('pan', false)`。
- **如何只修改一張圖的樣式？** 為元素設定 `chart-class="sales"`，再於頁面的 CSS 使用 `.orgchart.sales .node .title` 選擇器。無須存取 Shadow DOM。更多細節見[資料與生命週期參考](./API.md#data-and-lifecycle-contracts)。

## 瀏覽器相容性

請使用支援原生自訂元素、私有類別欄位、`Object.hasOwn()` 與 CSS `:has()` 選擇器的現代瀏覽器；以模組匯入時也需要 ES 模組支援。瀏覽器迴歸測試使用 Chrome，不代表已驗證其他瀏覽器的最低版本。不支援 Internet Explorer。
