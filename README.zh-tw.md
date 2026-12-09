![OrgChart Web Components](./cover.jpg)

# OrgChart Web Components

[简体中文](./README.zh-cn.md) | [English](./README.md)

`<org-chart>` 能將組織資料繪製成互動式組織圖。它是 OrgChart 8.0.0 的原生 JavaScript 自訂元素，採 MIT 授權，不依賴 jQuery 或 TypeScript，也不需要建置。

**其他版本：** [原生 JavaScript](https://dabeng.github.io/orgchartjs/) · [原生 TypeScript](https://github.com/dabeng/OrgChart) · [Vue.js](https://dabeng.github.io/vue-orgchart/) · [Angular](https://dabeng.github.io/angular-orgchart/) · [React](https://dabeng.github.io/react-orgchart/)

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

## [線上範例](https://dabeng.github.io/webcomponents-orgchart/demo/)

- [繪製包含 10,000 個節點的組織圖](https://dabeng.github.io/webcomponents-orgchart/demo/#10000-nodes)

![繪製包含 10,000 個節點的組織圖](https://dabeng.github.io/OrgChart/img/10000-nodes.png)

- [用 HTML 清單建立組織圖](https://dabeng.github.io/webcomponents-orgchart/demo/#ul-datasource)

- [用本機 JSON 建立組織圖](https://dabeng.github.io/webcomponents-orgchart/demo/#local-datasource)

- [載入含 `parent_id` 的扁平記錄](https://dabeng.github.io/webcomponents-orgchart/demo/#flat-datasource)

直接將記錄陣列指定給 `data`。非空陣列必須恰有一個根，根的 `parent_id` 可省略或設為 `null`。

- [平移與縮放組織圖](https://dabeng.github.io/webcomponents-orgchart/demo/#pan-zoom)

- [由下而上繪製](https://dabeng.github.io/webcomponents-orgchart/demo/#bottom2top)

預設由上而下（`t2b`）；用 `direction: 'b2t'` 反轉方向。

- [由左至右繪製](https://dabeng.github.io/webcomponents-orgchart/demo/#left2right)

- [由右至左繪製](https://dabeng.github.io/webcomponents-orgchart/demo/#right2left)

- [分別展開與收合左右同層節點](https://dabeng.github.io/webcomponents-orgchart/demo/#toggle-sibs-resp)

- [從遠端資料來源取得完整階層](https://dabeng.github.io/webcomponents-orgchart/demo/#ajax-datasource)

- [按需載入相關節點](https://dabeng.github.io/webcomponents-orgchart/demo/#ondemand-loading-data)

![按需載入相關節點](https://dabeng.github.io/OrgChart/img/ondemand-loading-data.gif)

請求按鈕與資料請求由應用程式負責。用 `addChildren()` 或 `addAncestors()` 加入結果；內建展開與收合控制項只反映已載入的關係。

- [用 `createNode` 自訂節點](https://dabeng.github.io/webcomponents-orgchart/demo/#option-createNode)

- [將組織圖匯出為 PNG](https://dabeng.github.io/webcomponents-orgchart/demo/#export-chart)

匯出前載入 [html2canvas](https://github.com/niklasvh/html2canvas)，可設定 `exportButton: true`，也可呼叫 `oc.export()`。

- [匯出含頭像的組織圖](https://dabeng.github.io/webcomponents-orgchart/demo/#export-chart-with-pictures)

![匯出含頭像的組織圖](https://dabeng.github.io/OrgChart/img/export-chart-with-pictures.png)

頭像跨來源時，在圖片上設定 `crossorigin="anonymous"`，圖片伺服器也須透過 CORS 允許該請求。

- [將組織圖匯出為 PDF](https://dabeng.github.io/webcomponents-orgchart/demo/#export-chart-pdf)

除了 html2canvas，還須載入 [jsPDF](https://github.com/parallax/jsPDF)，並設定 `exportFileextension: 'pdf'`。

- [將組織圖與 OpenLayers 地圖連動](https://dabeng.github.io/webcomponents-orgchart/demo/#integrate-map)

- [互動式新增與移除節點](https://dabeng.github.io/webcomponents-orgchart/demo/#edit-chart)

使用 `addParent()`、`addSiblings()`、`addChildren()` 與 `removeNodes()` 編輯已載入的節點。

- [編輯橫向與縱向混排的組織圖](https://dabeng.github.io/webcomponents-orgchart/demo/#edit-hybrid-chart)

- [拖放節點以調整隸屬關係](https://dabeng.github.io/webcomponents-orgchart/demo/#drag-drop)

啟用 `draggable`，再用 `dropCriteria` 排除不允許的目標。

- [用 `getHierarchy()` 儲存目前階層](https://dabeng.github.io/webcomponents-orgchart/demo/#get-hierarchy)

傳入 `true` 可取得完整節點資料，而不只是 ID 與子節點。

- [將目前階層儲存為扁平記錄](https://dabeng.github.io/webcomponents-orgchart/demo/#get-flat-datasource)

- [用 CSS 類別為節點上色](https://dabeng.github.io/webcomponents-orgchart/demo/#color-coded)

- [從指定階層改為垂直排列](https://dabeng.github.io/webcomponents-orgchart/demo/#vertical-level)

用 `verticalLevel` 指定垂直排列的起始階層。在這些階層中，垂直排列優先於緊密配置。

- [預先收合指定分支](https://dabeng.github.io/webcomponents-orgchart/demo/#default-collapsed)

在需要先隱藏子節點的父節點上設定 `collapsed: true`。

- [將後代節點展開至指定深度](https://dabeng.github.io/webcomponents-orgchart/demo/#expand-to-given-depth)

- [用新資料或選項更新組織圖](https://dabeng.github.io/webcomponents-orgchart/demo/#reload-data)

將新的 `data` 指定給現有元素，或呼叫 `init({ data, ...options })`。

- [使用自訂節點範本](https://dabeng.github.io/webcomponents-orgchart/demo/#custom-template)

- [將節點放在特定階層](https://dabeng.github.io/webcomponents-orgchart/demo/#level-offset)

![將節點放在特定階層](https://dabeng.github.io/OrgChart/img/level-offset.png)

範例結合自訂 `levelOffset` 欄位、`createNode` 回呼與 CSS 變數；`levelOffset` 不是內建選項。

- [設定不同的節點寬度](https://dabeng.github.io/webcomponents-orgchart/demo/#nodes-of-different-widths)

![設定不同的節點寬度](https://dabeng.github.io/OrgChart/img/nodes-of-different-widths.png)

- [讓組織圖適應窄螢幕](https://dabeng.github.io/webcomponents-orgchart/demo/#responsive-design)

- [在混合配置中拖放節點](https://dabeng.github.io/webcomponents-orgchart/demo/#drag-drop-hybrid-chart)

- [只將選定的分支垂直排列](https://dabeng.github.io/webcomponents-orgchart/demo/#data-prop-hybrid)

![只將選定的分支垂直排列](https://dabeng.github.io/OrgChart/img/data-prop-hybrid.png)

在節點上設定 `hybrid: true`，讓該分支的後代垂直排列。

- [用 Font Awesome 替換內建圖示](https://dabeng.github.io/webcomponents-orgchart/demo/#custom-icons)

- [緊密排列含有大量子節點的分支](https://dabeng.github.io/webcomponents-orgchart/demo/#data-prop-compact)

![緊密排列含有大量子節點的分支](https://dabeng.github.io/OrgChart/img/data-prop-compact.png)

在節點上設定 `compact: true`，讓該分支緊密排列。編輯或拖放緊密分支可能替換 DOM 節點，操作後請重新查詢。

- [繪製包含配偶群組的家譜](https://dabeng.github.io/webcomponents-orgchart/demo/#family-tree)

![繪製包含配偶群組的家譜](https://dabeng.github.io/OrgChart/img/family-tree.png)

每個內層陣列對應一個家庭群組；將後代放在對應成員的 `children` 中：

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

- [從扁平記錄建立同一棵家譜樹](https://dabeng.github.io/webcomponents-orgchart/demo/#family-tree-with-flat-datasource)

範例先依 `family_id` 分組，再依 `parent_id` 接到對應成員，最後繪製。元件不會自動依 `family_id` 解析家譜。

- [在家譜中顯示自訂欄位標籤](https://dabeng.github.io/webcomponents-orgchart/demo/#familytree-custom-properties)

![在家譜中顯示自訂欄位標籤](https://dabeng.github.io/OrgChart/img/familytree-custom-properties.png)

- [用小地圖瀏覽組織圖](https://dabeng.github.io/webcomponents-orgchart/demo/#minimap)

![用小地圖瀏覽組織圖](https://dabeng.github.io/OrgChart/img/minimap.png)

啟用 `minimap` 後，可拖曳檢視框平移，也可在小地圖使用滑鼠滾輪縮放。

- [將選取的節點置中](https://dabeng.github.io/webcomponents-orgchart/demo/#center-on-selected-node)

- [依名稱篩選節點](https://dabeng.github.io/webcomponents-orgchart/demo/#filter-node)

- [標示隸屬路徑](https://dabeng.github.io/webcomponents-orgchart/demo/#report-path)

- [標示父節點、子節點或同層節點](https://dabeng.github.io/webcomponents-orgchart/demo/#get-related-nodes)

- [搭配混合配置、展開深度、同層切換與導覽](https://dabeng.github.io/webcomponents-orgchart/demo/#options-hybrid-navigation)

- [搭配緊密配置、拖放規則、平移與縮放](https://dabeng.github.io/webcomponents-orgchart/demo/#options-compact-drag)

- [搭配橫向配置、自訂欄位、範本與圖示](https://dabeng.github.io/webcomponents-orgchart/demo/#options-horizontal-template)

- [搭配由下而上配置、導覽與 PDF 匯出](https://dabeng.github.io/webcomponents-orgchart/demo/#options-export-navigation)

### 在本機執行範例

請參閱[開發](#開發)一節的環境需求與啟動指令。

### 展開與收合迴歸測試

核對範例清單，並以桌面與窄螢幕寬度檢查展開與收合控制項，包括鍵盤操作及 CSS 轉場的中間影格。

```sh
npm run e2e-tests -- test/cypress/e2e/demo-collapse.cy.js
```

### 家譜迴歸測試

檢查家庭群組的後代、同層關係、祖先可見性、鍵盤控制項與反覆切換後的復原。

```sh
npm run e2e-tests -- test/cypress/e2e/family-tree.cy.js
```

## 使用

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

### 數據源示例

將根物件指定給元素，直屬成員放在 `children` 中：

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

| 格式 | 指定給 `element.data` 的值 | 指定給 `element.data` 的值 |
| --- | --- |
| 巢狀樹 | 一個根物件，每個節點的 `children` 存放直屬成員。 |
| 扁平記錄 | 例如 `[{ id: 2, parent_id: 0, name: 'Support' }, { id: 0, name: 'Operations' }]`。非空陣列必須恰有一個根，其 `parent_id` 可省略或設為 `null`。ID 可以是非空字串或有限數值（`0` 有效，`1` 與 `'1'` 視為相同）。無效或重複的 ID、缺少父節點或出現循環都會引發錯誤。 |
| 分組家譜 | 例如 `[[{ id: 'a', name: 'Alex' }, { id: 'b', name: 'Sam', children: [[{ id: 'c', name: 'Lee' }]] }]]`。每個內層陣列是一個家庭群組，後代放在對應成員的 `children` 中。 |
| HTML 清單 | 傳入實際的 `HTMLUListElement`，而非選擇器或 HTML 字串。第一個根 `li` 與其巢狀 `ul` 構成階層。 |

#### 帶 parent_id 的平面陣列

可以直接傳入資料庫查詢得到的一維記錄陣列，無需額外轉換工具：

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

非空陣列必須恰好有一個根節點，其 `parent_id` 為 `null` 或省略。ID 欄位由 `nodeId` 選項指定，預設為 `id`；同一 ID 的數字和字串形式可以匹配，數值 `0` 也是有效 ID。父記錄不必排在子記錄前面，同層節點保留輸入順序。重複 ID、缺失父節點、缺失或無效 ID、循環關係會擲出錯誤；空陣列不渲染節點。

元件會複製每筆記錄，根據 `parent_id` 產生 `children`，其他欄位仍可用於 `nodeTitle`、`nodeContent` 和 `createNode`，不會修改原始記錄。內部資料來源會正規化為巢狀樹；節點編輯、選項更新和 `getHierarchy()` 都使用這棵樹，不會同步回寫為平面表格。原有二維家譜陣列保持相容。參見[完整範例](demo/flat-datasource.html)。

節點關係直接依據目前已載入的結構判斷。展開摺疊和緊湊佈局切換按鈕僅在滑鼠懸浮時顯示，滑鼠移出後立即回收，即使節點或按鈕仍有焦點也不例外。節點選取高亮保持不變，僅聚焦或點擊不會顯示按鈕。觸控選取仍受支援；參與載入的按鈕保持隱藏直至載入完成。懸浮時顯示的按鈕可聚焦並用 Enter 或空白鍵啟動。

`createNode` 回呼執行時沒有預先建立的互動按鈕，請透過 `icons` 自訂圖示，不要查詢初始化時的箭頭元素。按需載入由 demo 或業務層透過 `createNode` 建立獨立請求按鈕，並使用事件委派處理請求；請求按鈕應使用與內建控制項不同的行為選擇器。載入後呼叫 `addAncestors()`、`addChildren()` 或 `addDescendants()` 加入實際節點，不需要關係中繼資料或新的載入回呼選項。`getNodeState()` 只描述已載入的關係，不推斷伺服器尚未載入的資料。舊的關係屬性和關係預處理方法不再支援。

### 資料屬性

| 欄位 | 用途 |
| --- | --- |
| `id`、`name`、`title` | 為每個節點提供唯一的 ID，以便產生快照。預設顯示 `name`；若要在下方顯示 `title`，請設定**圖表選項** `nodeContent: 'title'`。 |
| `children`、`parent_id` | 在樹中表示直屬成員，在扁平記錄中表示父節點 ID。 |
| `collapsed`、`className` | 初始隱藏此節點的子節點，或為節點加入 CSS 類別。 |
| `hybrid`、`compact` | 將分支垂直排列或緊密排列。 |
| `outsider` | 標記家譜中的外來成員。自訂欄位也可在範本與回呼中讀取。 |

### 選項
<table>
  <thead>
    <tr>
      <th>名稱</th>
      <th>類型</th>
      <th>必填</th>
      <th>默認值</th>
      <th>描述</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>data</td>
      <td>object / array / HTMLUListElement</td>
      <td>是</td>
      <td></td>
      <td>資料來源可以是 JSON 樹狀物件、帶 parent_id 的平面記錄陣列、家譜分組陣列或 HTML ul 元素。平面陣列和 UL 資料會在內部正規化，後續修改選項時仍會保留編輯結果。</td>
    </tr>
    <tr>
      <td>pan</td>
      <td>boolean</td>
      <td>否</td>
      <td>false</td>
      <td>啓用本選項，用戶可以通過鼠標拖拽組織結構圖。</td>
    </tr>
    <tr>
      <td>zoom</td>
      <td>boolean</td>
      <td>否</td>
      <td>false</td>
      <td>啓動本選項，用戶可以通過鼠標滾輪或觸摸板對組織結構圖進行縮放。</td>
    </tr>
    <tr>
      <td>minimap</td>
      <td>boolean</td>
      <td>否</td>
      <td>false</td>
      <td>顯示小地圖導覽。拖動視口框可移動圖表，在小地圖上使用滾輪可縮放；即使 zoom 為 false，小地圖自身的滾輪縮放仍然可用。</td>
    </tr>
    <tr>
      <td>zoominLimit</td>
      <td>number</td>
      <td>否</td>
      <td>7</td>
      <td>包含邊界的最大縮放比例。縮放步長會限制到此邊界。上下限必須為有限正數，且下限不能大於上限。</td>
    </tr>
    <tr>
      <td>zoomoutLimit</td>
      <td>number</td>
      <td>否</td>
      <td>0.5</td>
      <td>包含邊界的最小縮放比例，不能大於 zoominLimit。無效的上下限會在替換圖表前拋出 RangeError。</td>
    </tr>
    <tr>
      <td>direction</td>
      <td>string</td>
      <td>否</td>
      <td>"t2b"</td>
      <td>該選項用來設置布局方向。"t2b"代表從上到下，是默認值。"b2t"代表從下到上。"l2r"代表從左到右。"r2l"代表從右到左。</td>
    </tr>
    <tr>
      <td>verticalLevel</td>
      <td>integer(>=2)</td>
      <td>否</td>
      <td></td>
      <td>表示組織結構圖從哪一層開始，從水平布局節點轉變爲垂直布局節點。</td>
    </tr>
    <tr>
      <td>toggleSiblingsResp</td>
      <td>boolean</td>
      <td>否</td>
      <td>false</td>
      <td>啓動該選項，用戶點擊了節點的兩側箭頭按鈕時，會展開/折疊一側的兄弟節點；默認的行爲是用戶點擊了節點任何一側的箭頭按鈕，都會折疊起所有的兄弟節點，不區分左右。</td>
    </tr>
    <tr>
      <td>visibleLevel</td>
      <td>非負整數或布林值</td>
      <td>否</td>
      <td>999</td>
      <td>指定初始展開深度。true 使用預設深度（999）；false 只顯示第一層；0 隱藏所有初始節點。更深的分支可以隨後展開。</td>
    </tr>
    <tr>
      <td>nodeTitle</td>
      <td>string</td>
      <td>否</td>
      <td>"name"</td>
      <td>將默認節點結構中的標題部分關聯到數據源中的一個屬性</td>
    </tr>
    <tr>
      <td>nodeContent</td>
      <td>string</td>
      <td>否</td>
      <td></td>
      <td>將默認節點結構中的內容部分關聯到數據源中的一個屬性</td>
    </tr>
    <tr>
      <td>nodeId</td>
      <td>string</td>
      <td>no</td>
      <td>"id"</td>
      <td>選取一個數據源中的字段作爲組織結構圖中的每個節點的唯一標識</td>
    </tr>
    <tr>
      <td>nodeTemplate</td>
      <td>function</td>
      <td>否</td>
      <td></td>
      <td>應該爲該選項提供一個節點結構模版生成函數，該函數只接收一個參數，就是涵蓋子樹渲染的數據源片段。</td>
    </tr>
    <tr>
      <td>createNode</td>
      <td>function</td>
      <td>否</td>
      <td></td>
      <td>爲該選項提供的函數，會在默認節點結構創建完畢後調用。利用傳入的兩個參數--"node"和"data"，可以幫助開發者定制或改動現有的節點結構。</td>
    </tr>
    <tr>
      <td>exportButton</td>
      <td>boolean</td>
      <td>否</td>
      <td>false</td>
      <td>啓用該選項，插件會追加“導出”按鈕到組織結構圖的容器DIV裏。</td>
    </tr>
    <tr>
      <td>exportButtonName</td>
      <td>string</td>
      <td>否</td>
      <td>"Export"</td>
      <td>導出按鈕的名字。</td>
    </tr>
    <tr>
      <td>exportFilename</td>
      <td>string</td>
      <td>否</td>
      <td>"OrgChart"</td>
      <td>導出文件的文件名。</td>
    </tr>
    <tr>
      <td>exportFileextension</td>
      <td>string</td>
      <td>否</td>
      <td>"png"</td>
      <td>導出文件的擴展名。</td>
    </tr>
    <tr>
      <td>exportScale</td>
      <td>number</td>
      <td>否</td>
      <td>2</td>
      <td>匯出畫布的解析度倍數，PNG 和 PDF 均適用；PDF 頁面保留圖表的邏輯尺寸。非正數會回退為 1。</td>
    </tr>
    <tr>
      <td>chartClass</td>
      <td>string</td>
      <td>否</td>
      <td>""</td>
      <td>通過指定該選項，來給組織結構圖追加自定義的CSSl類名，尤其是在你的組織結構圖容器中要承載奪冠chart的時候，這個選項就顯得很重要了。</td>
    </tr>
    <tr>
      <td>draggable</td>
      <td>boolean</td>
      <td>否</td>
      <td>false</td>
      <td>允許拖放以調整節點的父層。節點不能拖放到自己的後代下。</td>
    </tr>
    <tr><td>drag</td><td>布林值</td><td>否</td><td>false</td><td>draggable 的別名；同一次更新中，draggable 優先。</td></tr>
    <tr>
      <td>dropCriteria</td>
      <td>function</td>
      <td>否</td>
      <td></td>
      <td>用戶可以通過該選項定制更細致的拖放節點的限制准則。你需要爲該選項提供一個返回boolean值的函數，該函數用來判斷當拖放操作結束時，是否允許將當前拖拽的節點從拖動區域摘出來插入到松放區域裏。該函數接受3個參數--draggedNode, dragZone, dropZone。</td>
    </tr>
    <tr>
      <td>initCompleted</td>
      <td>function</td>
      <td>否</td>
      <td></td>
      <td>組織結構圖初始化完成後，該選項指定的回調函數被觸發。該函數接受一個參數--"chart", 即初始化後的組織結構圖元素。</td>
    </tr>
    <tr>
      <td>icons</td>
      <td>json</td>
      <td>否</td>
      <td></td>
      <td>自訂圖示的 CSS 類別名稱。部分圖示物件會逐欄位與預設值合併，父節點圖示使用 icons.parentNode 設定。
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
      <td>布林值或函式</td>
      <td>否</td>
      <td></td>
      <td>true 會將所有分支設為緊湊版面配置；接收節點資料的回呼可選擇額外的緊湊分支。節點資料中明確設定的 compact 屬性會保留。在適用的節點上，垂直或混合版面配置優先。</td>
    </tr>
  </tbody>
</table>

### 方法

直接在 `<org-chart>` 上呼叫方法。`chartContainer` 是自訂元素本身，`chart` 是繪製出的圖表。節點參數應為目前圖表的原生 `.node` 元素，而不是 ID 或資料記錄。

從 0.x 遷移時，以 `visibleLevel` 取代 `depth`。遠端資料由應用程式取得，再指定給 `data` 或透過編輯方法加入，詳見[按需載入範例](demo/ondemand-loading-data.html)。

#### 資料與生命週期契約
初始化和編輯先複製節點記錄及子節點陣列，再加入內部版面資訊，不修改原始資料。`createNode` 接收實例擁有的資料記錄。請透過 `getHierarchy(true)` 或 `getFlatDatasource()` 取得目前編輯結果，不要依賴原始輸入物件變化。預設標題和內容按文字渲染；HTML 應放在明確可信或經過淨化的 `nodeTemplate` 中。

從 v8 開始，標題欄位中的 `<a>` 字串會原樣顯示。若要保留預設節點版面和控制項，請將標題文字存為純文字，再用 `createNode` 建立連結：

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

連結可正常跳轉，無需自訂點擊處理函式。如果 URL 來自不受信任的資料，請先驗證再指派給 `href`。

編輯緊密配置或家譜時，元件會盡可能只更新受影響的分支，並保留選取、鍵盤焦點、展開狀態和檢視位置。重建分支中的節點可能被替換，請重新取得這些元素；子樹更新不會替換無關分支。替換根資料或修改配置仍會重建圖表。移除 `<org-chart>` 會自動呼叫 `destroy()`；若直接使用命令式控制器，請在移除容器前呼叫 `destroy()`。移除根節點也會清理圖表。

可在 `.orgchart` 上覆寫 `--oc-node-width`、`--oc-row-height`、`--oc-line-color`、`--oc-hover-color`、`--oc-control-color` 和 `--oc-control-hover-color`，自訂預設模板及其關聯幾何。`--oc-duration` 控制分支過渡；減少動態效果偏好會關閉過渡，且不會阻塞狀態清理。導覽和 Observer 引起的小地圖刷新按影格合併；公開 `updateMinimap()` 仍同步執行。

獨立腳本內部按生命週期、小地圖、視口、資料查詢、可見性、拖曳、渲染編輯和匯出劃分職責模組。這些內部模組不是新增公開 API；載入和發佈仍使用一個腳本和一個樣式表。

#### API 參考
| 呼叫 | 參數 | 回傳值與呼叫行為 |
| --- | --- | --- |
| `oc.init(options)` | 部分選項物件；傳入 `data` 可替換資料來源。 | 重新建立圖表並回傳 `oc`。 |
| `oc.destroy()` | 無。 | 釋放圖表資源和產生的控制項，恢復接管的容器樣式，將 `chart` 設為 `null`，回傳 `oc`；可重複呼叫。 |
| `oc.setOptions(options)`<br>`oc.setOptions(name, value)` | 部分選項物件，或選項名稱及對應值。 | 原地更新導覽與匯出設定；資料、版面配置或節點渲染設定會重建圖表；回傳 `oc`。 |
| `oc.attachMinimap()`<br>`oc.detachMinimap()`<br>`oc.updateMinimap(forceRefresh)` | `forceRefresh` 可選；傳入 `true` 會重繪節點預覽。 | 建立、移除或刷新小地圖。一般啟用應使用 `setOptions('minimap', value)`。 |
| `oc.addAncestors(data, parentId)` | 祖先資料，以及接收原根節點的祖先節點 id。 | 插入祖先層級；無回傳值。 |
| `oc.addDescendants(data, parent)` | 後代資料陣列和已渲染的父 `.node`。 | 附加後代層級；無回傳值。 |
| `oc.addParent(currentRoot, data)` | 已渲染的根 `.node` 和新父節點資料。 | 用新父節點包裹目前根；無回傳值。 |
| `oc.addSiblings(node, data)`<br>`oc.addChildren(node, data)` | 已渲染的 `.node` 和兄弟節點或子節點資料陣列。 | 增加渲染節點；無回傳值。 |
| `oc.removeNodes(node)` | 要刪除的已渲染 `.node`。 | 刪除該節點及其後代；無回傳值。 |
| `oc.getHierarchy(includeNodeData)` | 可選布林值，預設 `false`。 | 樹狀資料回傳層級物件，家譜資料回傳分組陣列；圖表或必要節點 id 不可用時回傳錯誤字串。 |
| `oc.getFlatDatasource()` | 無。 | 回傳包含節點資料和目前 parent_id 的平面記錄陣列，根節點為 null；家譜分組額外產生 family_id。錯誤回傳與 getHierarchy() 一致。 |
| `oc.getNodeState(node, relation)` | 已渲染 `.node`；`relation` 為 `parent`、`children` 或 `siblings`。 | 回傳 `{ exist, visible }`。 |
| `oc.getParent(node)` | 已渲染 `.node`。 | 回傳父 `.node`，不存在時回傳 `null`。 |
| `oc.getChildren(node)`<br>`oc.getSiblings(node)` | 已渲染 `.node`。 | 回傳直接子節點或兄弟節點 `.node` 元素陣列。 |
| `oc.getRelatedNodes(node, relation)` | 已渲染 `.node`；`relation` 為 `parent`、`children` 或 `siblings`。 | 通用關聯查詢；parent 回傳節點或 `null`，其他關係回傳陣列。 |
| `oc.hideParent(node)` / `oc.showParent(node)`<br>`oc.hideChildren(node)` / `oc.showChildren(node)` | 已渲染 `.node`。 | 透過圖表過渡隱藏或顯示關聯分支；無回傳值。 |
| `oc.hideSiblings(node, direction)`<br>`oc.showSiblings(node, direction)` | 已渲染 `.node`；可選 `direction` 為 `left` 或 `right`。 | 隱藏或顯示指定一側的兄弟節點；省略方向時處理全部兄弟節點；無回傳值。 |
| `oc.setChartScale(chart, multiplier, zoomAnchor)` | 通常傳入 `oc.chart`；正數的相對縮放倍數；可選視口座標 `{ x, y }`。 | 在配置的縮放範圍內縮放，提供 `zoomAnchor` 時固定該點。 |
| `oc.export(filename, extension)` | 可選檔案名稱和 `png` 或 `pdf` 副檔名。 | 回傳 Promise，下載後完成並提供渲染 canvas；不可用或忙碌時回傳 `false`。錯誤使 Promise 拒絕，並觸發帶 `detail.error` 的 `export-error.orgchart`；成功和失敗都會清理遮罩。需要 html2canvas；PDF 還需要 jsPDF。 |
| `oc.exportPNG(canvas, filename)`<br>`oc.exportPDF(canvas, filename, exportScale)` | 已準備的 canvas、檔案名稱；PDF 縮放預設 `1`。 | 將傳入 canvas 直接下載為 PNG 或 PDF；通常應呼叫 `export()`。 |

#### init(newOptions)
當你想基于新的options或數據源刷新組織結構圖時，這個方法就派上用場了。

#### destroy()

釋放圖表及其資源，不移除自訂元素，並回傳元素本身。用 `oc.init()` 重新繪製。將元素從 DOM 移除時，圖表也會自動清理。

#### setOptions(options) / setOptions(name, value)
無需重新建立圖表即可更新 `pan`、`zoom`、`minimap`、縮放上下限，以及匯出的解析度倍數、檔案名稱和副檔名。其他選項會重建圖表。可傳入部分選項物件，或選項名稱及對應值。後續 `init()` 呼叫會保留這些變更，圖示預設值逐欄位合併。重建後應重新取得節點元素。

#### attachMinimap() / detachMinimap()
建立或移除目前圖表的小地圖覆蓋層。通常應使用 `setOptions('minimap', true|false)`，以確保選項狀態和覆蓋層保持同步。

#### updateMinimap(forceRefresh)
在修改圖表變換或版面配置後重新計算小地圖視口。傳入 `true` 會重繪小地圖中的節點預覽。

#### addAncestors(data, parentId)
爲當前的組織結構圖增加祖先節點，可以不止壹個層級。
<table>
  <thead>
    <tr>
      <th>名稱</th>
      <th>類型</th>
      <th>必填</th>
      <th>默認值</th>
      <th>描述</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>data</td>
      <td>json</td>
      <td>是</td>
      <td></td>
      <td>用于構造祖先節點的數據源</td>
    </tr>
    <tr>
      <td>parentId</td>
      <td>string</td>
      <td>yes</td>
      <td></td>
      <td>將當前的組織結構圖追加到某壹個祖先節點裏，該節點的id</td>
    </tr>
  </tbody>
</table>

#### addDescendants(data, parent)
爲指定的父節點增加後代節點。
<table>
  <thead>
    <tr>
      <th>名稱</th>
      <th>類型</th>
      <th>必填</th>
      <th>默認值</th>
      <th>描述</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>data</td>
      <td>array</td>
      <td>yes</td>
      <td></td>
      <td>用于構造後代節點的數據源</td>
    </tr>
    <tr>
      <td>parent</td>
      <td>HTMLElement</td>
      <td>yes</td>
      <td></td>
      <td>後代節點要追加到的父節點對象</td>
    </tr>
  </tbody>
</table>

#### addParent(currentRoot, data)
爲當前的組織結構圖增加父節點。
<table>
  <thead>
    <tr>
      <th>名稱</th>
      <th>類型</th>
      <th>必填</th>
      <th>默認值</th>
      <th>描述</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>currentRoot</td>
      <td>HTMLElement</td>
      <td>是</td>
      <td></td>
      <td>當前組織結構圖的根節點，新父節點會包裹這個根節點</td>
    </tr>
    <tr>
      <td>data</td>
      <td>json object</td>
      <td>是</td>
      <td></td>
      <td>構造根節點的數據源</td>
    </tr>
  </tbody>
</table>

#### addSiblings(node, data)
爲指定的節點增加兄弟節點。
<table>
  <thead>
    <tr>
    <th>名稱</th>
    <th>類型</th>
    <th>必填</th>
    <th>默認值</th>
    <th>描述</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>node</td>
      <td>HTMLElement</td>
      <td>是</td>
      <td></td>
      <td>基于該節點增加其兄弟節點</td>
    </tr>
    <tr>
      <td>data</td>
      <td>array</td>
      <td>是</td>
      <td></td>
      <td>用于構造兄弟節點的數據源</td>
    </tr>
  </tbody>
</table>

#### addChildren(node, data)
爲指定的節點增加孩子節點。
<table>
  <thead>
    <tr>
      <th>名稱</th>
      <th>類型</th>
      <th>必填</th>
      <th>默認值</th>
      <th>描述</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>node</td>
      <td>HTMLElement</td>
      <td>是</td>
      <td></td>
      <td>基于該節點增加其孩子節點</td>
    </tr>
    <tr>
      <td>data</td>
      <td>array</td>
      <td>是</td>
      <td></td>
      <td>構造孩子節點的數據源</td>
    </tr>
  </tbody>
</table>

#### removeNodes(node)
刪除指定的節點及其後代節點。
<table>
  <thead>
    <tr>
      <th>名稱</th>
      <th>類型</th>
      <th>必填</th>
      <th>默認值</th>
      <th>描述</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>node</td>
      <td>HTMLElement</td>
      <td>是</td>
      <td></td>
      <td>待刪除的節點。</td>
    </tr>
  </tbody>
</table>

#### getHierarchy()
這個方法被設計用來提供組織結構圖的層次結構關系。舉個例子，當你采取某種手段對當前的組織結構圖的結構進行了改動後，可以調用本方法獲得最新的結構，並將其保存到後台。

<table>
  <tr>
    <th>名稱</th>
    <th>類型</th>
    <th>必填</th>
    <th>默認值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>includeNodeData</td>
    <td>Boolean</td>
    <td>否</td>
    <td>false</td>
    <td>如果傳入的該參數爲true，那麽導出的層次結構對象中就加入nodeData數據。</td>
  </tr>
</table>

#### getFlatDatasource()
按深度優先順序回傳全部已載入節點的平面陣列快照，包括已摺疊或隱藏的後代。節點欄位與 `getHierarchy(true)` 相同，根據設定的 `nodeId` 重新計算 `parent_id`，並移除 `children`、`level` 和內部欄位 `parentId`。根記錄的 `parent_id` 為 `null`，匯出不會修改圖表資料。圖表、節點或必要 ID 缺失時，回傳與 `getHierarchy()` 相同的錯誤字串。

```js
const records = oc.getFlatDatasource();
```

普通樹的回傳陣列可以直接作為 `data` 重新渲染。家譜資料會額外產生同組共用的 `family_id`，例如 `family-1`；它們描述本次匯出的分組，會取代原有 `family_id`，不是持久化的家庭識別碼。重建家譜時應使用[平面家譜範例](demo/family-tree-with-flat-datasource.html)中的轉換程式碼，而不是把記錄直接作為單根平面資料來源傳入。參見 [getFlatDatasource 範例](demo/get-flat-datasource.html)，查看節點移動後的重複匯出。

#### hideParent(node)
隱藏指定節點的父節點。當然其兄弟節點及祖先節點也一並隱藏了。
<table>
  <tr>
    <th>名稱</th>
    <th>類型</th>
    <th>必填</th>
    <th>默認值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>Yes</td>
    <td>None</td>
    <td>指定節點元素。</td>
  </tr>
</table>

#### showParent(node)
顯示指定節點的父節點。但不包括更上一層的祖先節點。

<table>
  <tr>
    <th>名稱</th>
    <th>類型</th>
    <th>必填</th>
    <th>默認值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>是</td>
    <td></td>
    <td>指定節點元素。</td>
  </tr>
</table>

#### hideChildren(node)
隱藏指定節點的孩子節點。當然這其中包含了所有的後代節點。

<table>
  <tr>
    <th>名稱</th>
    <th>類型</th>
    <th>必填</th>
    <th>默認值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>是</td>
    <td></td>
    <td>指定節點元素。</td>
  </tr>
</table>

#### showChildren(node)
顯示指定節點的孩子節點。默認只顯示緊鄰的下一個層級，並不包括所有的後代節點。

<table>
  <tr>
    <th>名稱</th>
    <th>類型</th>
    <th>必填</th>
    <th>默認值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>是</td>
    <td></td>
    <td>指定節點元素。</td>
  </tr>
</table>

#### hideSiblings(node, direction)
隱藏指定節點的兄弟節點。

<table>
  <tr>
    <th>名稱</th>
    <th>類型</th>
    <th>必填</th>
    <th>默認值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>是</td>
    <td></td>
    <td>指定節點元素。</td>
  </tr>
  <tr>
    <td>direction</td>
    <td>string</td>
    <td>否</td>
    <td></td>
    <td>可供選擇的值有"left"和"rigth". 如果指定某一側，就只隱藏某一側的兄弟節點。如果不提供該參數，就隱藏所有的兄弟節點</td>
  </tr>
</table>

#### showSiblings(node, direction)
顯示指定節點的兄弟節點。

<table>
  <tr>
    <th>名稱</th>
    <th>類型</th>
    <th>必填</th>
    <th>默認值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>是</td>
    <td></td>
    <td>指定節點元素。</td>
  </tr>
  <tr>
    <td>direction</td>
    <td>string</td>
    <td>否</td>
    <td></td>
    <td>可供選擇的值有"left"和"rigth". 如果指定某一側，就只顯示某一側的兄弟節點。如果不提供該參數，就顯示所有的兄弟節點</td>
  </tr>
</table>

#### getNodeState(node, relation)
該方法幫你了解指定節點的相關節點的顯示狀況。

<table>
  <tr>
    <th>名稱</th>
    <th>類型</th>
    <th>必填</th>
    <th>默認值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>是</td>
    <td></td>
    <td>指定節點元素。</td>
  </tr>
  <tr>
    <td>relation</td>
    <td>String</td>
    <td>是</td>
    <td></td>
    <td>可選的值有--"parent", "children" 和 "siblings"。 指定明確的關系，然後本方法返回給你相關節點的顯示狀態。</td>
  </tr>
</table>

本方法的返回對象的結構如下:
```js
{
  "exist": true|false, // 標識你想了解的父節點，孩子節點，兄弟節點是否存在
  "visible":true|false, // 標識相關節點當前是否可見
}
```
#### getRelatedNodes(node, relation)
獲得指定節點的關聯節點。

<table>
  <tr>
    <th>名稱</th>
    <th>類型</th>
    <th>必填</th>
    <th>默認值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>node</td>
    <td>HTMLElement</td>
    <td>是</td>
    <td></td>
    <td>指定節點元素。</td>
  </tr>
  <tr>
    <td>relation</td>
    <td>String</td>
    <td>是</td>
    <td></td>
    <td>可選的值有--"parent", "children" 和 "siblings"。用來指定具體的關系。</td>
  </tr>
</table>

#### getParent(node)
回傳指定節點的父節點；如果不存在父節點，則回傳 `null`。

#### getChildren(node)
回傳指定節點的直接子節點陣列。回傳值中的每一項都是原生 `HTMLElement`。

#### getSiblings(node)
回傳指定節點的兄弟節點陣列。回傳值中的每一項都是原生 `HTMLElement`。

#### setChartScale(chart, newScale, zoomAnchor)
用這個方法可以幫你爲指定的組織結構圖設置新的scale系數。

`zoomAnchor` 為可選參數，格式為視口座標 `{ x, y }`。提供該參數後，縮放時會固定該座標點。

<table>
  <tr>
    <th>名稱</th>
    <th>類型</th>
    <th>必填</th>
    <th>默認值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>chart</td>
    <td>HTMLElement</td>
    <td>是</td>
    <td>None</td>
    <td>組織結構圖容器中的某一個圖。</td>
  </tr>
  <tr>
    <td>newScale</td>
    <td>Float</td>
    <td>是</td>
    <td>None</td>
    <td>用于縮放組織結構圖的縮放系數。</td>
  </tr>
</table>

#### export(exportFilename, exportFileextension)
將當前的組織結構圖導出爲png圖片或pdf文檔。

<table>
  <tr>
    <th>名稱</th>
    <th>類型</th>
    <th>必填</th>
    <th>默認值</th>
    <th>描述</th>
  </tr>
  <tr>
    <td>exportFilename</td>
    <td>String</td>
    <td>否</td>
    <td>'OrgChart'</td>
    <td>導出文件的文件名。</td>
  </tr>
  <tr>
    <td>exportFileextension</td>
    <td>String</td>
    <td>否</td>
    <td>'png'</td>
    <td>導出文件的擴展名</td>
  </tr>
</table>

#### exportPNG(canvas, exportFilename)
將準備好的 canvas 匯出為 PNG 下載。當應用程式自行提供 canvas 時可直接呼叫；大多數情境應使用 `export()`。

#### exportPDF(canvas, exportFilename, exportScale)
將準備好的 canvas 匯出為 PDF 下載。`exportScale` 是 canvas 的渲染縮放比例，用於保持 PDF 的邏輯尺寸；大多數情境應使用 `export()`。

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
const oc = document.querySelector('org-chart');
oc.setOptions('draggable', true);
oc.addEventListener('nodedrop.orgchart', (event) => {
  if (event.detail.dropZone.classList.contains('no-reports')) event.preventDefault();
});
```

### 使用技巧

#### 如何隱藏預設的展開與收合箭頭？

設定 `chartClass: 'noncollapsable'`（HTML 中可使用 `chart-class="noncollapsable"`）。這會隱藏內建的關係箭頭，不會刪除資料，也不影響透過方法展開或收合節點。

#### 為什麼平移後看不到根節點？

收合分支不會重設平移與縮放。可以清除圖表的變換，再同步小地圖：

```js
oc.chart.style.transform = '';
oc.updateMinimap();
```

- **為什麼看不到展開箭頭？** 若父節點、子節點或同層節點已載入，滑鼠停在節點上時才會出現對應的控制項，移開後就會移除。箭頭不代表伺服器上尚未載入的關係；按需載入請使用自己的請求按鈕。
- **為什麼 `pan="false"` 仍然可以平移？** HTML 布林屬性只要存在就會啟用。請移除 `pan` 屬性，或呼叫 `team.setOptions('pan', false)`。
- **如何只修改一張圖的樣式？** 為元素設定 `chart-class="sales"`，再於頁面的 CSS 使用 `.orgchart.sales .node .title` 選擇器。無須存取 Shadow DOM。參考[資料與生命週期契約](#資料與生命週期契約)。

## 瀏覽器相容性

請使用支援原生自訂元素、私有類別欄位、`Object.hasOwn()` 與 CSS `:has()` 選擇器的現代瀏覽器；以模組匯入時也需要 ES 模組支援。瀏覽器迴歸測試使用 Chrome，不代表已驗證其他瀏覽器的最低版本。不支援 Internet Explorer。
