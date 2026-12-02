// Assemble ordered fragments into one closure without a runtime loader.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const order = JSON.parse(fs.readFileSync(path.join(root, 'src/bundle-order.json'), 'utf8'));
if (!Array.isArray(order) || new Set(order).size !== order.length || !order.length) throw new Error('Invalid bundle order');
const expected = new Set(order);
for (const part of order) {
  if (typeof part !== 'string' || !part.startsWith('src/') || !part.endsWith('.js') || part.slice(0,-3).split('/').some(s => !/^[a-z-]+$/.test(s))) throw new Error('Invalid source path: ' + part);
}
function visit(dir) {
  for (const entry of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) {
    const file = dir + '/' + entry.name;
    if (entry.isDirectory()) visit(file);
    else if (file.endsWith('.js') && !expected.delete(file)) throw new Error('Unlisted source: ' + file);
  }
}
visit('src');
if (expected.size) throw new Error('Missing source: ' + [...expected].join(', '));
const generated = "// GENERATED from src/bundle-order.json; edit src/, then run npm run build.\n" + order.map(part => fs.readFileSync(path.join(root, part), 'utf8')).join('');
new vm.Script(generated, { filename: 'netflix.js' });
const target = path.join(root, 'netflix.js');
if (process.argv.includes('--check')) {
  if (fs.readFileSync(target, 'utf8') !== generated) {
    console.error('netflix.js is stale. Run npm run build and commit the generated bundle.');
    process.exitCode = 1;
  } else console.log('Bundle is current (' + order.length + ' source fragments).');
} else {
  fs.writeFileSync(target, generated);
  console.log('Built netflix.js from ' + order.length + ' source fragments.');
}
