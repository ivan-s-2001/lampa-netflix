const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const source=fs.readFileSync(path.join(__dirname,'..','src/native/artwork.js'),'utf8');
function fixture(navigator={}){
  const timers=new Map(),images=[];let id=0,time=1000;
  const c={navigator,Date:{now:()=>time},document:{createElement(){const img={naturalWidth:100,naturalHeight:100,removeAttribute(k){delete this[k];}};images.push(img);return img;}},setTimeout(fn){timers.set(++id,fn);return id;},clearTimeout(k){timers.delete(k);}};
  vm.runInNewContext(source,c);
  return {c,timers,images,advance:n=>time+=n,tick(){const entry=timers.entries().next().value;if(entry){timers.delete(entry[0]);entry[1]();}}};
}
test('performance policy does not treat an unknown TV as weak',()=>{
  const {c}=fixture();
  assert.equal(c.lightweightTV({}),false);
  assert.equal(c.lightweightTV({deviceMemory:2}),true);
  assert.equal(c.lightweightTV({hardwareConcurrency:2}),true);
  assert.equal(c.allowCatalogWarm({deviceMemory:4,hardwareConcurrency:4}),true);
  assert.equal(c.allowCatalogWarm({connection:{saveData:true}}),false);
});
test('warming is single-flight, delayed, cancelled by a different owner',()=>{
  const {c,timers,images,tick}=fixture(),a={},b={};
  c.queueCatalogWarm(a,'a',()=>true);
  c.queueCatalogWarm(b,'b',()=>true);
  assert.equal(timers.size,1);assert.equal(images.length,0);
  c.stopCatalogWarm(a);tick();
  assert.equal(images.length,1);assert.equal(images[0].src,'b');
  c.stopCatalogWarm(b);assert.equal(timers.size,0);assert.equal(images[0].src,undefined);
});
test('stale focus and low-resource devices do not initiate network work',()=>{
  const {c,images,tick}=fixture();
  c.queueCatalogWarm({},'a',()=>false);tick();assert.equal(images.length,0);
  const weak=fixture({deviceMemory:2});assert.equal(weak.c.queueCatalogWarm({},'b',()=>true),false);assert.equal(weak.images.length,0);
});
test('successful URLs are remembered temporarily with bounded storage',()=>{
  const {c,images,tick,advance}=fixture();
  c.queueCatalogWarm({},'a',()=>true);tick();images[0].onload();
  assert.equal(c.queueCatalogWarm({},'a',()=>true),false);
  advance(120001);assert.equal(c.queueCatalogWarm({},'a',()=>true),true);
  c.stopCatalogWarm();for(let i=0;i<200;i++)c.rememberArtwork('url'+i);
  assert.equal(c.recentArtwork.size,120);
});
test('next-card selection does not jump across unavailable native items',()=>{
  const {c}=fixture(),a={},b={},d={};
  assert.equal(c.nextCatalogWarmCard([a,b,d],a,x=>x===b),b);
  assert.equal(c.nextCatalogWarmCard([a,b,d],a,x=>x===d),null);
  assert.equal(c.nextCatalogWarmCard([a,b,d],d,()=>true),null);
});
