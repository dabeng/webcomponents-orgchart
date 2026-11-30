const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { JSDOM } = require('jsdom');

const scripts = ['orgchart', 'orgchart-element'].map((name) =>
  readFileSync(require.resolve('../../src/js/' + name), 'utf8'));

describe('org-chart custom element', function () {
  let window;
  let host;

  beforeEach(function () {
    window = new JSDOM('<org-chart></org-chart>', { runScripts: 'outside-only' }).window;
    host = window.document.querySelector('org-chart');
  });
  afterEach(function () { window.close(); });

  it('upgrades connected properties once and lets data override the options datasource', function () {
    const created = [];
    host.options = { data: { id: 'old', name: 'Old' }, createNode(node) { created.push(node.id); } };
    host.data = { id: 'root', name: 'Root' };
    scripts.forEach((script) => window.eval(script));
    assert.deepEqual(created, ['root']);
    assert.equal(host.getHierarchy().id, 'root');
    assert.equal(host.chartContainer, host);
  });

  it('reads initial attributes and applies changes through the original option rules', function () {
    host.setAttribute('direction', 'l2r');
    host.setAttribute('visible-level', '2');
    host.data = { id: 'root', name: 'Root' };
    scripts.forEach((script) => window.eval(script));
    const firstChart = host.chart;
    assert.ok(firstChart.classList.contains('l2r'));
    assert.equal(host.options.visibleLevel, 2);
    host.toggleAttribute('zoom', true);
    assert.equal(host.options.zoom, true);
    assert.equal(host.chart, firstChart);
    host.removeAttribute('zoom');
    assert.equal(host.options.zoom, false);
    host.removeAttribute('direction');
    assert.equal(host.options.direction, 't2b');
    assert.notEqual(host.chart, firstChart);
  });

  it('surfaces the controller API and releases only its own resources on disconnect', function () {
    scripts.forEach((script) => window.eval(script));
    const Element = window.customElements.get('org-chart');
    const other = new Element({ data: { id: 'other', name: 'Other' } });
    window.document.body.append(other);
    const otherChart = other.chart;
    host.options = { data: { id: 'root', name: 'Root' }, exportButton: true, minimap: true };
    const firstChart = host.chart;
    assert.equal(host.setOptions('zoom', true), host);
    assert.equal(host.chart, firstChart);
    host.addChildren(host.querySelector('#root'), [{ id: 'child', name: 'Child' }]);
    host.remove();
    assert.equal(host.chart, null);
    assert.equal(window.document.querySelector('.oc-export-btn'), null);
    assert.equal(host.querySelector('.orgchart-minimap'), null);
    assert.equal(other.chart, otherChart);
    window.document.body.append(host);
    assert.equal(host.getHierarchy().children[0].id, 'child');
    assert.equal(host.querySelectorAll('.orgchart').length, 1);
    assert.equal(window.document.querySelectorAll('.oc-export-btn').length, 1);
    assert.equal(host.destroy(), host);
    assert.equal(host.destroy(), host);
  });
});