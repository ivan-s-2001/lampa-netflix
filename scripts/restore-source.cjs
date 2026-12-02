// Restores this upstream bundle; this is not a general-purpose deobfuscator.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const generate = require('@babel/generator').default;
const t = require('@babel/types');

const root = path.resolve(__dirname, '..');
const input = fs.readFileSync(path.join(root, 'upstream/netflix.obfuscated.js'), 'utf8');
const ast = parser.parse(input);
const entry = ast.program.body.findIndex(node =>
  t.isExpressionStatement(node) && t.isCallExpression(node.expression) &&
  t.isFunctionExpression(node.expression.callee) && node.expression.arguments.length === 0);
if (entry < 0) throw new Error('Upstream entry point not found');

// Only the string table and its decoder run here, never the application body.
const context = vm.createContext(Object.create(null), {
  codeGeneration: { strings: false, wasm: false }
});
vm.runInContext(input.slice(0, ast.program.body[entry].start), context, { timeout: 1000 });
if (typeof context.a0b !== 'function') throw new Error('Upstream decoder not found');

const decoderBindings = new Set();
traverse(ast, {
  FunctionDeclaration(p) {
    if (p.node.id.name === 'a0b') decoderBindings.add(p.scope.parent.getBinding('a0b'));
  }
});
let changed;
do {
  changed = false;
  traverse(ast, {
    VariableDeclarator(p) {
      if (!t.isIdentifier(p.node.id) || !t.isIdentifier(p.node.init)) return;
      const source = p.scope.getBinding(p.node.init.name);
      const binding = p.scope.getBinding(p.node.id.name);
      if (decoderBindings.has(source) && binding.constant && !decoderBindings.has(binding)) {
        decoderBindings.add(binding);
        changed = true;
      }
    }
  });
} while (changed);

let decoded = 0;
traverse(ast, {
  CallExpression(p) {
    if (!t.isIdentifier(p.node.callee) || !decoderBindings.has(p.scope.getBinding(p.node.callee.name))) return;
    const arg = p.node.arguments[0];
    if (!t.isNumericLiteral(arg)) return;
    const value = context.a0b(arg.value);
    if (typeof value !== 'string') throw new Error('Invalid string index');
    p.replaceWith(t.stringLiteral(value));
    decoded++;
  },
  MemberExpression: {
    exit(p) {
      if (p.node.computed && t.isStringLiteral(p.node.property) && t.isValidIdentifier(p.node.property.value)) {
        p.node.property = t.identifier(p.node.property.value);
        p.node.computed = false;
      }
    }
  }
});

// Remove only decoder aliases, including chains now made unused by decoding.
traverse(ast, {
  VariableDeclarator(p) {
    if (t.isIdentifier(p.node.id) && decoderBindings.has(p.scope.getBinding(p.node.id.name))) p.remove();
  }
});
ast.program.body = ast.program.body.slice(entry);
const internalNames = {
  aI: 'serverBaseUrl',
  aJ: 'countryLanguageQuery',
  aL: 'providerStripStyle',
  aS: 'providerBaseUrl',
  aT: 'usageQuery',
  cU: 'registerSettings',
  cV: 'registerTemplates',
  cW: 'addMenuEntry',
  cX: 'addHeaderNavigation',
  cY: 'initializePlugin'
};
traverse(ast, {
  FunctionDeclaration(p) {
    const name = internalNames[p.node.id.name];
    if (name) p.scope.parent.rename(p.node.id.name, name);
  }
});
// Public export names give reliable names without guessing what a function does.
traverse(ast, {
  AssignmentExpression(p) {
    if (!t.isMemberExpression(p.node.left) || !t.isIdentifier(p.node.left.object, { name: 'window' }) ||
        !t.isObjectExpression(p.node.right)) return;
    for (const property of p.node.right.properties) {
      if (!t.isObjectProperty(property) || !t.isIdentifier(property.value)) continue;
      const name = t.isIdentifier(property.key) ? property.key.name : property.key.value;
      const binding = p.scope.getBinding(property.value.name);
      if (binding && t.isValidIdentifier(name) && !p.scope.hasBinding(name)) {
        binding.scope.rename(property.value.name, name);
      }
    }
  },
  UnaryExpression: {
    exit(p) {
      if (p.node.operator === '!' && t.isNumericLiteral(p.node.argument) &&
          (p.node.argument.value === 0 || p.node.argument.value === 1)) {
        p.replaceWith(t.booleanLiteral(!p.node.argument.value));
      }
    }
  },
  ObjectProperty(p) {
    if (!p.node.computed && t.isStringLiteral(p.node.key) && t.isValidIdentifier(p.node.key.value)) {
      p.node.key = t.identifier(p.node.key.value);
    }
  },
  NumericLiteral(p) { delete p.node.extra; },
  StringLiteral(p) { delete p.node.extra; }
});
const output = generate(ast, { comments: false, compact: false }).code;
fs.mkdirSync(path.join(root, 'output'), { recursive: true });
fs.writeFileSync(path.join(root, 'output/restored-netflix.js'),
  '/* lampa-netflix: restored readable source. Upstream: https://github.com/adambenhassen/lampa-netflix */\n' + output + '\n');
console.log(`Restored output/restored-netflix.js: ${decoded} decoded strings`);
