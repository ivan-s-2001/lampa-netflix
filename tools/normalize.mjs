// Run after npm install. Uses AST bindings so local names in nested scopes
// are never renamed by a text search.
import fs from 'node:fs/promises';
import { parse } from '@babel/parser';
import traverseModule from '@babel/traverse';
import generateModule from '@babel/generator';
import prettier from 'prettier';

const traverse = traverseModule.default ?? traverseModule;
const generate = generateModule.default ?? generateModule;
const filename = new URL('../netflix.js', import.meta.url);
const source = await fs.readFile(filename, 'utf8');
const ast = parse(source, { sourceType: 'script' });
let exportMap;
traverse(ast, {
  AssignmentExpression(path) {
    const { left, right } = path.node;
    if (left.type === 'MemberExpression' && left.object.type === 'Identifier'
        && left.object.name === 'window'
        && ((left.property.type === 'StringLiteral' && left.property.value === 'nflx_canvas')
          || (!left.computed && left.property.type === 'Identifier' && left.property.name === 'nflx_canvas'))
        && right.type === 'ObjectExpression') exportMap = path.get('right');
  }
});
if (!exportMap) throw new Error('Public canvas export map not found');
const aliases = [];
for (const prop of exportMap.get('properties')) {
  if (!prop.isObjectProperty() || !prop.get('value').isIdentifier()) continue;
  const key = prop.node.key;
  const name = key.type === 'StringLiteral' ? key.value : key.type === 'Identifier' ? key.name : null;
  const old = prop.node.value.name;
  if (!name || !/^[A-Za-z_$][\w$]*$/.test(name) || name === old) continue;
  const binding = prop.scope.getBinding(old);
  if (!binding) continue;
  aliases.push({ binding, old, name });
}
const used = new Set();
traverse(ast, { Identifier(path) { used.add(path.node.name); } });
let renamed = 0;
for (const { binding, old, name } of aliases) {
  // Avoid capturing any existing identifier, including nested scope names.
  if (used.has(name) || !binding.scope.hasOwnBinding(old)) continue;
  binding.scope.rename(old, name);
  used.add(name);
  renamed++;
}
const out = await prettier.format(generate(ast, { comments: true }).code, {
  parser: 'babel', singleQuote: true, trailingComma: 'none', printWidth: 100
});
await fs.writeFile(filename, out, 'utf8');
console.log('Renamed ' + renamed + ' exported bindings and formatted ' + filename.pathname);
