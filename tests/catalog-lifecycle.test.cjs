const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'src/native/artwork.js'),'utf8')+'\n'+fs.readFileSync(path.join(root,'src/native/catalog-metadata.js'),'utf8');
function fixture(){
  const context={isDesignScreenActive:row=>row.active};
  vm.runInNewContext(source,context);return context;
}
test('crossfade never keeps more than two images during rapid focus',()=>{
  const c=fixture(),images=[];
  const art={querySelectorAll:()=>images};
  for(let i=0;i<100;i++){
    c.trimCatalogArtwork(art,1);
    images.push({id:i,remove(){images.splice(images.indexOf(this),1);}});
    assert.ok(images.length<=2);
  }
  assert.deepEqual(images.map(n=>n.id),[98,99]);
  c.trimCatalogArtwork(art,0);assert.equal(images.length,0);
});
test('activity transition suspends only inactive embedded rows',()=>{
  const c=fixture(),calls=[];
  const rows=[{active:true,nflxCatalogSuspend:()=>calls.push('active')},{active:false,nflxCatalogSuspend:()=>calls.push('inactive')},{active:false}];
  c.suspendInactiveCatalogRows({querySelectorAll:()=>rows});
  assert.deepEqual(calls,['inactive']);
});
test('the same cached metadata snapshot is applied only once per right column',()=>{
  const c=fixture(),key='tmdb:movie:1';
  const right={children:[],querySelector:()=>null};
  const tpl={querySelector:s=>s==='.full-start-new__right'?right:null};
  let writes=0;
  c.unwrapCatalogMetadata=()=>writes++;
  c.arrangeCatalogMetadata=()=>{};
  c.refreshCatalogMetadataVisibility=()=>{};
  c.catalogFullMetadata.set(key,{time:Date.now(),visual:[],extra:[]});
  c.applyCatalogFullMetadata(tpl,key);
  for(let i=0;i<100;i++)c.applyCatalogFullMetadata(tpl,key);
  assert.equal(writes,1);
  c.catalogFullMetadata.set(key,{time:Date.now(),visual:[],extra:[]});
  c.applyCatalogFullMetadata(tpl,key);
  assert.equal(writes,2);
});

test('partial detail snapshot does not discard known catalog year',()=>{
  const c=fixture(),key='tmdb:movie:2';
  const nodes=[];
  function node(selector,text){return {hidden:false,textContent:text,classList:{contains:()=>false,add:()=>{}},matches:s=>s.split(',').includes(selector),querySelector:()=>null,remove(){nodes.splice(nodes.indexOf(this),1);}};}
  const heading=node('.full-start-new__title','Title'),year=node('.full-start-new__head','2026');
  nodes.push(heading,year);
  const right={children:nodes,querySelector:s=>nodes.find(n=>n.matches(s))||null,insertBefore(n){nodes.push(n);}};
  const tpl={querySelector:s=>s==='.full-start-new__right'?right:null};
  c.unwrapCatalogMetadata=()=>{};c.arrangeCatalogMetadata=()=>{};c.refreshCatalogMetadataVisibility=()=>{};
  c.catalogFullMetadata.set(key,{time:Date.now(),visual:[],extra:[]});
  c.applyCatalogFullMetadata(tpl,key);
  assert.ok(nodes.includes(year));
});

test('hidden rating children never keep a metadata group visible',()=>{
  const c=fixture();
  function node(children=[],hidden=false){return {nodeType:1,hidden,classList:{contains:()=>false},matches:()=>false,childNodes:children};}
  const label={nodeType:3,textContent:'0.0'};
  assert.equal(c.catalogHasVisibleContent(node([node([label],true)])),false);
  assert.equal(c.catalogHasVisibleContent(node([node([label])])),true);
});
