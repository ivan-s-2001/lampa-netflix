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
assert.deepEqual(Object.keys(after).filter(key => key !== 'designTokens').sort(), Object.keys(before).sort());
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
  if (a.narrow) {
    assert.deepEqual(plain(b), plain(a), 'narrow geometry parity');
  } else {
    const unit = Math.min(args[0] / 960, args[1] / 540);
    assert.equal(b.pad, Math.round(52 * unit));
    assert.equal(b.cardW, Math.round(126 * 1.24 * 1.34 * unit));
    assert.equal(b.cardH, Math.round(b.cardW / 1.77));
    assert.equal(b.btnH, Math.round(52 * unit));
    assert.equal(b.topH, Math.round(189 * unit));
    assert.equal(b.radius, Math.round(16 * unit * ((args[3].radius ?? 0.25) / 0.25)));
    assert.equal(b.rowGap, Math.round(Math.round(24 * unit) * ((args[3].rowGap ?? 0.8) / 0.8)));
    const sample = [{ title: 'Test title', poster: '/poster.jpg', backdrop: '/backdrop.jpg', progress: 50 }];
    const rail = after.payloadRow('continue', 'Continue', 'standard', sample, b);
    assert.equal(rail.style, 'continue');
    assert.equal(rail.cards[0].progress, 50);
    assert.equal(rail.cardW, b.cardWidth('continue'));
    assert.equal(rail.cardH, b.cardHeight('continue'));
    assert.ok(rail.cards[0].x >= 0);
  }
}
assert.equal(after.designTokens.color.background, '#0D0D0D');
assert.equal(after.designTokens.type.family, 'Inter, Arial, sans-serif');
assert.equal(after.designTokens.motion.scale, 1.02);
assert.equal(after.designTokens.stroke.focus, 2);
console.log('Original exports, narrow layout, Nuvio geometry and progress data checks passed.');
