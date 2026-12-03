const { cpSync, rmSync } = require('node:fs');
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
  cpSync(source, join(output, source), { recursive: true });
}