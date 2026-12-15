const { cpSync, mkdirSync, rmSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const output = 'demo-dist';
rmSync(output, { recursive: true, force: true });
for (const source of [
  'index.html',
  'demo',
  'src',
  'node_modules/html2canvas/dist/html2canvas.min.js',
  'node_modules/jspdf/dist/jspdf.umd.min.js'
]) {
  cpSync(source, join(output, source), { recursive: true, filter: path => path !== join('demo', 'docs') });
}
for (const file of ['index.html', 'zh-cn/index.html', 'zh-tw/index.html', 'style.css', 'cover.png']) {
  cpSync(join('demo', 'docs', file), join(output, 'docs', file));
}
for (const locale of ['', 'zh-cn', 'zh-tw']) {
  const target = locale ? `../../../docs/${locale}/` : '../../docs/';
  const legacy = join(output, 'demo', 'docs', locale);
  mkdirSync(legacy, { recursive: true });
  writeFileSync(join(legacy, 'index.html'), `<!doctype html><meta charset="utf-8"><title>OrgChart Docs</title><link rel="canonical" href="${target}"><meta http-equiv="refresh" content="0;url=${target}"><a href="${target}">Docs</a>\n`);
}