const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'src/design/metrics.js'),'utf8')+'\n'+fs.readFileSync(path.join(root,'src/design/viewport.js'),'utf8');
function fixture(width,height){
  let writes=0,heroHeight=300,inset=70,active=true;
  const style=()=>{const values={};return {getPropertyValue:k=>values[k]||'',setProperty:(k,v)=>{writes++;values[k]=v;}};};
  const hero={style:style(),getBoundingClientRect:()=>({height:heroHeight})};
  const scene={isConnected:true,style:style(),querySelector:()=>hero,getBoundingClientRect:()=>({top:inset}),closest:()=>({classList:{contains:()=>active}})};
  const document={querySelector:s=>({getBoundingClientRect:()=>({height:s==='.head'?70:40})})};
  const context={window:{innerWidth:width,innerHeight:height},document};
  vm.runInNewContext(source,context);
  return {context,scene,hero,writes:()=>writes,setHeight:v=>heroHeight=v,setInset:v=>inset=v,setActive:v=>active=v};
}
test('pinned geometry writes only changes, preserving explicit native refresh',()=>{
  const {context:c,scene,writes,setHeight}=fixture(1920,1080);
  assert.equal(c.fitPinnedCatalogHero(scene),true);
  const initial=writes();
  assert.ok(initial>=6);
  assert.equal(c.fitPinnedCatalogHero(scene),false);
  assert.equal(writes(),initial);
  for(let i=0;i<100;i++)assert.equal(c.fitPinnedCatalogHero(scene),false);
  assert.equal(writes(),initial);
  assert.equal(c.fitPinnedCatalogHero(scene,true),true);
  assert.equal(writes(),initial);
  setHeight(420);
  assert.equal(c.fitPinnedCatalogHero(scene),true);
  assert.ok(writes()>initial);
  assert.equal(c.fitPinnedCatalogHero(scene),false);
});
test('art geometry preserves legacy exact fade across TV resolutions',()=>{
  for(const [w,h] of [[960,540],[1280,720],[1366,768],[1920,1080],[2560,1440],[3840,2160]]){
    const {context:c,scene}=fixture(w,h);
    const dp=c.catalogLogicalScale(w,h),boundary=370,mediaHeight=Math.ceil(boundary+38*dp);
    c.fitPinnedCatalogHero(scene);
    assert.equal(scene.style.getPropertyValue('--nflx-catalog-art-height'),mediaHeight+'px');
    assert.equal(scene.style.getPropertyValue('--nflx-art-fade'),c.catalogBackdropFade(boundary,mediaHeight,dp).gradient);
  }
});
test('detached and hidden activities are excluded from background rendering',()=>{
  const {context:c,scene,setActive}=fixture(1920,1080);
  assert.equal(c.isDesignScreenActive(scene),true);
  setActive(false);
  assert.equal(c.isDesignScreenActive(scene),false);
  scene.isConnected=false;
  setActive(true);
  assert.equal(c.isDesignScreenActive(scene),false);
});
