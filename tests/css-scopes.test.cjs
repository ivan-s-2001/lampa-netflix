const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'netflix.js'), 'utf8');
function load(){
  const noop=()=>{};
  let css='';
  const context={window:{plugin_netflix_ready:false,location:{search:''}},console,
    setTimeout:noop,clearTimeout:noop,setInterval:noop,clearInterval:noop,
    Lampa:{Storage:{get:(k,f)=>f,field:()=> 'main'},Lang:{add:noop,translate:k=>k},
      Component:{add:noop},SettingsApi:{addComponent:noop,addParam:noop},
      Template:{add:(n,c)=>{if(n==='nflx_style')css=c;}},Listener:{follow:noop},Platform:{screen:()=>false}}};
  vm.runInNewContext(source.replace('  window.nflx_canvas = {','  window.__scopes={catalogScopedStyles:catalogScopedStyles,splitCatalogSelectors:splitCatalogSelectors,styleCatalog:styleCatalog};\n  window.nflx_canvas = {'),context,{timeout:2000});
  return {css,...context.window.__scopes};
}
test('screen-scoped CSS never imports unrelated screen or grid selectors',()=>{
  const {css,splitCatalogSelectors}=load();
  const foreign=(css.match(/[^{}]+\{[^{}]*\}/g)||[]).flatMap(rule=>splitCatalogSelectors(rule.slice(0,rule.indexOf("{")))).filter(r=>/(?:\.nflx-related-scope|\.nflx-person-screen|\.nflx-season-screen|\.nflx-torrent-screen) .*(?:\.nflx-library-overview|\.nflx-company-screen|\.nflx-friend-screen|\.nflx-timetable-screen|\.nflx-reader-screen|\.nflx-mytorrents-screen|\.nflx--catalog-grid)/.test(r));
  assert.equal(foreign.length,0);
  for(const fragment of [
    '.nflx-season-screen .nflx-catalog-hero__art img',
    '.nflx-torrent-screen .nflx-catalog-hero__art img',
    '.nflx-person-screen .nflx-person-credits > .nflx-catalog-hero__art',
    '.nflx-related-scope > .nflx-catalog-hero__art',
    '.nflx-company-credits > .nflx-catalog-hero__art {position:absolute',
    '.nflx-related-scope .card.focus .card__view::after',
    '.nflx-related-scope .card-more.focus .card-more__box::after'
  ])assert.ok(css.includes(fragment),fragment);
});
test('mixed selectors, nested comma lists and media conditions stay isolated',()=>{
  const {splitCatalogSelectors,catalogScopedStyles}=load();
  assert.equal(JSON.stringify(splitCatalogSelectors('a:is(.x,.y),b[data-x="a,b"],c')),JSON.stringify(['a:is(.x,.y)','b[data-x="a,b"]','c']));
  const source=['@media(max-width:760px){body.nflx--catalog .nflx-catalog-hero:is(.a,.b),body.nflx--catalog-grid .card,body.nflx--catalog .nflx-library-overview .card {color:red}}'];
  const markers=['/* NFLX_NATIVE_SEASON_SCREEN */','/* NFLX_NATIVE_PERSON_SCREEN */','/* NFLX_SHARED_CATALOG_SCOPE */'];
  const all=source.concat(markers,'body.nflx--catalog .nflx-catalog-hero {color:blue}');
  const original=JSON.stringify(all);
  const css=catalogScopedStyles(all,source).join('\n');
  assert.equal(JSON.stringify(all),original);
  assert.equal(catalogScopedStyles(all,source).join('\n'),css);
  assert.ok(css.includes('.nflx-season-screen .nflx-catalog-hero:is(.a,.b)'));
  assert.ok(css.includes('.nflx-torrent-screen .nflx-catalog-hero:is(.a,.b)'));
  assert.ok(css.includes('.nflx-related-scope .nflx-catalog-hero:is(.a,.b)'));
  assert.equal((css.match(/body\.nflx--catalog-grid \.card,/g)||[]).length,1);
  assert.equal((css.match(/color:blue/g)||[]).length,1);
  assert.equal((css.match(/\.nflx-library-overview \.card \{color:red\}/g)||[]).length,1);
});
test('missing or duplicated scope markers fail rather than silently dropping styles',()=>{
  const {catalogScopedStyles,styleCatalog}=load();
  assert.throws(()=>catalogScopedStyles([],styleCatalog()),/marker/);
  const markers=['/* NFLX_NATIVE_SEASON_SCREEN */','/* NFLX_NATIVE_SEASON_SCREEN */','/* NFLX_NATIVE_PERSON_SCREEN */','/* NFLX_SHARED_CATALOG_SCOPE */'];
  assert.throws(()=>catalogScopedStyles(markers,styleCatalog()),/marker/);
});

test('conditional edge gradients are derived for every embedded hero',()=>{
  const {css}=load();
  for(const scope of ['.nflx-season-screen','.nflx-torrent-screen','.nflx-person-screen','.nflx-related-scope']){
    const selector=scope+' .nflx-catalog-hero__art::before';
    assert.ok(css.includes(selector),selector);
  }
  assert.ok(css.includes('@supports (mask-image:'));
});
