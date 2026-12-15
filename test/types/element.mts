import Element, { OrgChart } from '@dabeng/webcomponents-orgchart';
import Controller = require('@dabeng/webcomponents-orgchart/controller');

interface Employee { id: string; department: string }

const host = new Element<Employee>({
  data: { nodes: [{ id: 'ops', department: 'Operations' }], edges: [] }
});
const controller: OrgChart<Employee> = host.controller;
const standalone: Controller<Employee> = controller;
host.setOptions('dataFormat', 'graph').getGraph().nodes[0].department.toLowerCase();
document.createElement('org-chart').getEdges({ to: 'ops' });
standalone.updateNode('ops', { department: 'Product' });
// @ts-expect-error Use edges, not nested children, for graph relationships.
host.data = { nodes: [{ id: 'ops', department: 'Ops', children: [] }], edges: [] };
// @ts-expect-error The element itself is the chart container.
host.init({ container: '#somewhere-else' });
