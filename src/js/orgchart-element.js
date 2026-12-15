'use strict';

(function (window, OrgChart) {
  if (window.customElements.get('org-chart')) return;

  const attributes = {
    direction: 'direction', 'visible-level': 'visibleLevel', 'node-title': 'nodeTitle',
    'node-content': 'nodeContent', 'chart-class': 'chartClass', pan: 'pan', zoom: 'zoom',
    minimap: 'minimap', 'export-button': 'exportButton', 'toggle-siblings-resp': 'toggleSiblingsResp',
    'data-format': 'dataFormat', 'sortable-siblings': 'sortableSiblings'
  };

  class OrgChartElement extends window.HTMLElement {
    static observedAttributes = Object.keys(attributes);
    #api = new OrgChart();

    constructor(options) {
      super();
      this.#api.chartContainer = this;
      this.#api.opts = { ...options };
      if (Object.hasOwn(this, 'options')) {
        Object.assign(this.#api.opts, this.options);
        delete this.options;
      }
      if (Object.hasOwn(this, 'data')) {
        this.#api.opts.data = this.data;
        delete this.data;
      }
    }

    get controller() { return this.#api; }
    get chartContainer() { return this; }
    get chart() { return this.#api.chart; }
    get datasource() { return this.#api.datasource; }
    get options() { return this.#api.opts; }
    set options(value) { this.setOptions(value); }
    get data() { return this.options.data; }
    set data(value) { this.init({ data: value }); }

    connectedCallback() {
      if (!this.chart && this.data != null) this.init();
    }

    disconnectedCallback() { this.destroy(); }
    connectedMoveCallback() {}

    attributeChangedCallback(name, previous, current) {
      if (previous === current) return;
      const option = attributes[name];
      const fallback = this.#api.defaultOptions[option];
      const value = current === null ? fallback : typeof fallback === 'boolean' || current;
      if (this.chart) this.setOptions(option, value);
      else this.#api.opts[option] = value;
    }

    init(options) {
      if (this.isConnected && (options?.data ?? this.data) != null) {
        this.#api.init(options);
      } else {
        this.#api.opts = { ...this.options, ...options };
      }
      return this;
    }

    setOptions(options, value) {
      const updates = typeof options === 'string' ? { [options]: value } : options;
      if (this.chart) this.#api.setOptions(updates);
      else this.init(updates);
      return this;
    }
  }

  for (const name of Object.keys(OrgChart.prototype)) {
    if (name in OrgChartElement.prototype) continue;
    Object.defineProperty(OrgChartElement.prototype, name, {
      value: function (...args) {
        const result = this.controller[name](...args);
        return result === this.controller ? this : result;
      },
      configurable: true, writable: true
    });
  }

  window.customElements.define('org-chart', OrgChartElement);
})(window, typeof module === 'object' && module.exports ? require('./orgchart') : window.OrgChart);