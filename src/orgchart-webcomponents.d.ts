import OrgChart from './js/orgchart.js';

export { OrgChart };
export type ElementOptions<T extends object = Record<string, unknown>> =
  Partial<Omit<OrgChart.ChartOptions<T>, 'chartContainer' | 'container'>>;

declare class OrgChartElement<T extends object = Record<string, unknown>> extends HTMLElement {
  constructor(options?: ElementOptions<T>);
  readonly controller: OrgChart<T>;
  readonly chartContainer: this;
  readonly datasource: OrgChart.NodeData<T> | OrgChart.Branches<T> | OrgChart.GraphData<T> | undefined;
  options: ElementOptions<T>;
  data: OrgChart.DataSource<T> | undefined;
  init(options?: ElementOptions<T>): this;
  setOptions(options: ElementOptions<T>): this;
  setOptions<K extends keyof ElementOptions<T>>(key: K, value: ElementOptions<T>[K]): this;
}

interface OrgChartElement<T extends object> extends Omit<OrgChart<T>, 'init' | 'setOptions' | 'chartContainer'> {
  destroy(): this;
}

declare global {
  interface HTMLElementTagNameMap {
    'org-chart': OrgChartElement;
  }
}

export default OrgChartElement;
