import * as engine from './js/orgchart.js';
import './js/orgchart-element.js';

export const OrgChart = engine.default ?? window.OrgChart;
export default window.customElements.get('org-chart');