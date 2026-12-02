const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
test('layer contract keeps native overlays separate and fallback gradient above artwork', () => {
  const code = fs.readFileSync(path.join(__dirname, '..', 'netflix.js'), 'utf8');
  const noop = () => {};
  let css = '';
  const context = {window:{plugin_netflix_ready:false, location:{search:''}}, console,
    setTimeout:noop,clearTimeout:noop,setInterval:noop,clearInterval:noop,
    Lampa:{Storage:{get:(k,f)=>f,field:()=> 'main'},Lang:{add:noop,translate:k=>k},
      Component:{add:noop},SettingsApi:{addComponent:noop,addParam:noop},
      Template:{add:(name,content)=>{if(name==='nflx_style')css=content;}},
      Listener:{follow:noop},Platform:{screen:()=>false}}};
  vm.runInNewContext(code,context,{timeout:2000});
  assert.ok(css.includes('--nflx-layer-art:0;--nflx-layer-scrim:1;--nflx-layer-content:2;--nflx-layer-control:3'));
  assert.ok(css.includes('--nflx-layer-header:15'));
  assert.equal(css.split('body.nflx-unified-shell .head {').length,2);
  assert.ok(css.includes('.nflx-fixed-art-ready {isolation:isolate}'));
  assert.ok(css.includes('.nflx-hero-gradient {position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;z-index:var(--nflx-layer-scrim);background:'));
  assert.ok(!css.includes('.nflx-preview, body.nflx--detail'));
  assert.ok(!code.includes('gradient.style.cssText='));
  assert.ok(css.includes('margin:0;z-index:var(--nflx-layer-art);opacity:1;pointer-events:none'));
  assert.ok(css.includes('inset:0;z-index:var(--nflx-layer-scrim);pointer-events:none;background:'));
});

test('nested detail surfaces have one dim layer and paint is CSS owned', () => {
  const code = fs.readFileSync(path.join(__dirname, '..', 'netflix.js'), 'utf8');
  assert.ok(code.includes('--nflx-detail-dim:rgba(var(--nflx-ambient-rgb),.90)'));
  assert.ok(code.includes('.nflx-fixed-art-ready .nflx-detail-group > .nflx-detail-page {background:transparent!important}'));
  assert.ok(code.includes('var(--nflx-detail-dim,rgba(0,0,0,.90)) 100%)'));
  assert.ok(!code.includes('function shadeDetailRows('));
  assert.ok(!code.includes('gradient.style.background='));
  assert.ok(!code.includes('side.style.maskImage='));
  assert.ok(code.includes('.card .card__view {position:relative;isolation:isolate;background:var(--nflx-color-control)}'));
  assert.ok(code.includes('.nflx-feed .nflx-feed-meta {position:relative;z-index:var(--nflx-layer-content)'));
});
