const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const root=path.resolve(__dirname,'..');
const source=['artwork','catalog-metadata'].map(name=>fs.readFileSync(path.join(root,'src/native',name+'.js'),'utf8')).join('\n');
function fixture(){
  const images=[],timers=new Map();
  let time=1000,id=0;
  const context={Date:{now:()=>time},document:{createElement:()=>{const image={naturalWidth:100,naturalHeight:100,removeAttribute(name){delete this[name];}};images.push(image);return image;}},
    setTimeout:fn=>{timers.set(++id,fn);return id;},clearTimeout:key=>timers.delete(key)};
  vm.runInNewContext(source,context);
  return {context,images,timers,advance:n=>time+=n,expire:()=>{for(const fn of Array.from(timers.values()))fn();}};
}
test('cancelled artwork never tries fallback or calls obsolete callback',()=>{
  const {context:c,images,timers}=fixture();let calls=0;
  const cancel=c.loadHeroImage(['a','b','c'],()=>calls++);
  const late=images[0].onload;
  assert.equal(cancel(),true);
  assert.equal(cancel(),false);
  late();
  assert.equal(images.length,1);
  assert.equal(timers.size,0);
  assert.equal(calls,0);
  assert.equal(images[0].src,undefined);
});
test('failed candidates skip duplicates and preserve successful image',()=>{
  const {context:c,images,timers}=fixture();let result;
  const cancel=c.loadHeroImage(['a','a','b'],(img,url)=>result={img,url});
  images[0].onerror();
  assert.equal(images.length,2);
  images[1].onload();
  assert.equal(result.url,'b');
  assert.equal(result.img.src,'b');
  assert.equal(cancel(),false);
  assert.equal(timers.size,0);
});
test('status shares in-flight request, times out and retries after failure TTL',async()=>{
  const {context:c,timers,advance,expire}=fixture();let count=0,success;
  const provider={get(url,params,ok){count++;success=ok;}};
  const first=c.getCatalogStatus(provider,'123');
  assert.equal(c.getCatalogStatus(provider,'123'),first);
  expire();
  assert.equal(await first,'');
  assert.equal(timers.size,0);
  success({status:'Ended'});
  assert.equal(c.getCatalogStatus(provider,'123'),first);
  advance(15001);
  const retry=c.getCatalogStatus(provider,'123');
  assert.equal(count,2);
  success({status:'Ended'});
  assert.equal(await retry,'Ended');
  assert.equal(c.getCatalogStatus(provider,'123'),retry);
  advance(3600001);
  const fresh=c.getCatalogStatus(provider,'123');
  assert.equal(count,3);
  success({status:'Returning Series'});
  assert.equal(await fresh,'Returning Series');
});
test('synchronous provider error does not poison status cache',async()=>{
  const {context:c,advance}=fixture();
  const provider={get(){throw Error('offline');}};
  assert.equal(await c.getCatalogStatus(provider,'1'),'');
  advance(15001);
  assert.equal(await c.getCatalogStatus({get:(url,params,ok)=>ok({status:'Ended'})},'1'),'Ended');
});

test('remote hero tries CORS-readable image then preserves display fallback',()=>{
  const {context:c,images,timers}=fixture();let result;
  c.loadHeroImage(['https://example.test/hero.jpg'],(img,url)=>result={img,url});
  assert.equal(images[0].crossOrigin,'anonymous');
  images[0].onerror();
  assert.equal(images.length,2);
  assert.equal(images[1].crossOrigin,undefined);
  images[1].onload();
  assert.equal(result.url,'https://example.test/hero.jpg');
  assert.equal(timers.size,0);
});
