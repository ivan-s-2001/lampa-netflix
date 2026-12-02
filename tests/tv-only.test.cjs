const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'netflix.js'),'utf8');
test('native plugin no longer creates mobile or duplicate navigation controls',()=>{
  assert.ok(!/designMedia\.|nflx-feed--(?:mobile|portrait|transform)|nflx-headnav|nflx-feed-nav|nflx-catalog-hero--touch|nativeMobile|feedLayout\(/.test(source));
  assert.ok(source.includes('active.controller.up = function () { if (!step(-1, current)) Lampa.Controller.toggle("head"); }'));
  assert.ok(source.includes('active.controller.down = function () { step(1, current); }'));
  assert.ok(source.includes('Lampa.Controller.collectionFocus(target, rootNode())'));
});
test('HD through UHD use identical logical design scale',()=>{
  const context={};
  vm.runInNewContext(['metrics','viewport'].map(n=>fs.readFileSync(path.join(root,'src/design',n+'.js'),'utf8')).join('\n'),context);
  for(const [w,h,s] of [[960,540,1],[1280,720,4/3],[1366,768,768/540],[1920,1080,2],[2560,1440,8/3],[3840,2160,4]])
    assert.ok(Math.abs(context.catalogLogicalScale(w,h)-s)<1e-10);
});
