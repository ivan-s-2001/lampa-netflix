'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');

// Pin the exact upstream blob, not a moving branch.
const original = execFileSync('git', ['cat-file', 'blob', 'd7769411610e70a53c9a9d2f12ea82c98222f89d'], { encoding: 'utf8' });
const recovered = fs.readFileSync('netflix.js', 'utf8');

function load(source) {
  // Avoid starting the plugin, network requests and browser rendering.
  const window = { plugin_netflix_ready: true };
  const ctx = vm.createContext({ window, console, Lampa: {
    Storage: { get: (_key, fallback) => fallback, field: () => undefined },
    Lang: { translate: key => key },
    Platform: { screen: () => false, is: () => false }
  }});
  new vm.Script(source).runInContext(ctx, { timeout: 5000 });
  assert.ok(window.nflx_canvas, 'Expected exported test interface');
  return window.nflx_canvas;
}

function plain(value) {
  return JSON.parse(JSON.stringify(value));
}

const before = load(original);
const after = load(recovered);
assert.deepEqual(Object.keys(after).sort(), Object.keys(before).sort());
for (const name of Object.keys(before)) {
  assert.equal(typeof after[name], typeof before[name], name);
  if (typeof before[name] !== 'function' && before[name] !== undefined) {
    assert.deepEqual(plain(after[name]), plain(before[name]), name);
  }
}
for (const args of [
  [1920, 1080, 24, { dpr: 1 }],
  [1280, 720, 20, { dpr: 1, rowGap: 0.8, radius: 0.25 }],
  [390, 844, 16, { dpr: 2, cardText: false }],
  [3840, 2160, 40, { dpr: 1, rowGap: 1.2, radius: 0 }]
]) {
  const a = before.geometry(...args);
  const b = after.geometry(...args);
  assert.deepEqual(plain(b), plain(a), 'geometry parity');
}
console.log('Export and geometry parity checks passed.');
