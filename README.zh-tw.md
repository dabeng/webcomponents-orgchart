![OrgChart Web Components](./cover.jpg)

# OrgChart Web Components 2.0.0

[English](README.md) | [简体中文](README.zh-cn.md) | [繁體中文](README.zh-tw.md)

`<org-chart>` 是原生 JavaScript 自訂元素，使用採 MIT 授權的 OrgChart 8.0.0 DOM 引擎。原有的圖表標記和樣式表運作於 Light DOM 中，因此節點範本、選擇器、CSS 變數、鍵盤互動及冒泡事件維持原有行為。不需要 jQuery、TypeScript、相容性補丁或建置步驟。

## 在瀏覽器中使用

透過 HTTP 提供此儲存庫的檔案，並匯入一次模組：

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

使用傳統指令碼時，先載入 `src/js/orgchart.js`，再載入 `src/js/orgchart-element.js`。[46 個英文範例](index.html)採用這種方式。匯出 PNG 需要 `window.html2canvas`，匯出 PDF 還需要 `window.jspdf.jsPDF`。指令碼載入順序請見 [PDF 匯出範例](demo/export-chart-pdf.html)。地圖範例使用外部 OpenLayers 資源。

## 使用 npm 套件

```sh
npm install @dabeng/webcomponents-orgchart
```

```js
import OrgChartElement, { OrgChart } from '@dabeng/webcomponents-orgchart';
import '@dabeng/webcomponents-orgchart/style.css';

const team = new OrgChartElement({ data: datasource, nodeContent: 'title' });
document.body.append(team);
```

具名匯出 `OrgChart` 是原有的命令式控制器；`new OrgChart(container, options)` 和 `new OrgChart({ chartContainer, ...options })` 維持原有行為。預設匯出是元素建構函式，將建立的元素附加到要顯示圖表的位置即可。請勿在同一個容器中同時掛載兩套 API。使用伺服器端算繪的應用程式應僅在瀏覽器端匯入此套件。

## 元件行為

- 設定 `element.options` 或呼叫 `element.init(options)` 可同時傳入資料與回呼。設定 `element.data` 可替換資料來源。這兩個屬性都可在元素連接至 DOM 或載入自訂元素定義前賦值。元素升級時，`element.data` 優先於 `options.data`。
- 元素本身就是 `chartContainer`；`element.chart` 是算繪出的 `.orgchart` 元素，尚未算繪時為 `null`。呼叫方法時請傳入原生節點元素。支援鏈式呼叫的方法會傳回自訂元素本身。需要時可透過 `element.controller` 存取底層執行個體。
- HTML 屬性包括 `direction`、`visible-level`、`node-title`、`node-content` 和 `chart-class`。`pan`、`zoom`、`minimap`、`export-button`、`toggle-siblings-resp` 為布林屬性：只要存在就會啟用，移除後恢復預設值。所有原有選項，包括回呼與自訂圖示，都可以透過 JavaScript 設定。
- 移除元素會清理圖表、觀察器、互動處理函式、縮圖與匯出控制項。重新連接時，圖表會依目前的資料來源重建；重建後請重新取得節點參照。可呼叫 `destroy()` 清除仍連接的圖表，再呼叫 `init()` 重新算繪。

如需資料來源格式、選項、方法、傳回值、事件與 CSS 自訂的詳細資訊，請參閱 [API 參考](API.md)。從 0.x 遷移時，以 `visibleLevel` 取代 `depth`，並先取得遠端資料再賦值。[按需載入範例](demo/ondemand-loading-data.html)示範如何在啟用控制項後載入關聯節點。

## 開發

使用 Node.js 24 與 npm。執行 `npm ci` 安裝相依套件，再用 `npm start` 啟動範例站點，預設網址為 [http://localhost:3000/](http://localhost:3000/)。可搜尋的目錄用來切換互動預覽及原始碼，範例標題與摘要只出現在預覽上方。搜尋提示包含範例總數，目前範例以色條標記。頁首顯示 **Web Components**，標誌在桌面為 64 像素、窄螢幕為 30 像素。頁首左側按鈕可展開或收合目錄；窄螢幕預設收合，選擇範例後會自動關閉。網址中的 `#` 片段可直接定位範例。套件與範例都不需要先建置。

| 指令 | 涵蓋範圍 |
| --- | --- |
| `npm run unit-tests` | 原版控制器方法與端對端測試失敗時的結束行為 |
| `npm run integration-tests` | 階層算繪、編輯、選項與自訂元素生命週期 |
| `npm run compatibility-tests` | 選項組合，以及實際瀏覽器中的版面配置和匯出 |
| `npm run e2e-tests` | 針對實際元件範例的所有 Cypress 測試 |
| `npm test` | 執行上述四組測試，任一失敗則以失敗狀態結束 |

瀏覽器測試需要 Puppeteer 瀏覽器及 Cypress 執行檔。若 npm 略過安裝指令碼，可執行 `npx puppeteer browsers install` 和 `npx cypress install`。Cypress 預設使用 Chrome，可用 `CYPRESS_BROWSER` 指定其他已安裝且受支援的瀏覽器。只執行一個測試檔：`npm run e2e-tests -- test/cypress/e2e/local-datasource.cy.js`。

## 部署範例

在可推送至 `origin` 的工作區執行 `npm ci`，再執行 `npm run deploy:demo`。此指令會透過 `npm run build` 將靜態站點放進 `demo-dist/`，接著發佈到 `gh-pages` 分支，不會切換目前的工作分支。第一次推送後，在 **Settings > Pages** 選擇 **Deploy from a branch**、**gh-pages** 與 **/ (root)**。後續部署使用同一指令。線上站點：<https://dabeng.github.io/webcomponents-orgchart/>。

## 發佈 npm 套件

在 npm 中設定 GitHub Actions **Trusted Publisher**：擁有者為 `dabeng`，儲存庫為 `webcomponents-orgchart`，工作流程檔名為 `publish.yaml`。不需要設定 npm 權杖。如果該命名空間中的套件尚不存在，可先使用有發佈權限的 npm 帳號執行一次 `npm publish --access public`，再設定可信任發佈。

之後在乾淨的發佈分支執行 `npm version patch`（或改用 `minor`、`major`），再執行 `git push --follow-tags`。推送產生的 `vX.Y.Z` 標籤會觸發工作流程，確認標籤與套件版本相符、執行 `npm test`，並發佈附帶來源證明的公開套件。部署範例不會發佈 npm 版本。
