const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const source=fs.readFileSync(path.join(__dirname,'..','src/native/catalog-hero.js'),'utf8');
const context={};
vm.runInNewContext(source,context);
function row(title,results){return {data:{title,results},render:()=>({querySelector:()=>({textContent:title})})};}
test('More uses only its owning collection, even when it is first',()=>{
  const a={id:1,title:'Главная гонка',poster_path:'/a'},b={id:2,title:'Дюна',poster_path:'/b'},c={id:3,title:'Маленькие женщины',poster_path:'/c'};
  const previous=context.catalogMoreModel(row('Сейчас смотрят',[a]),true);
  const next=context.catalogMoreModel(row('Флоренс Пью',[b,c]),true);
  assert.equal(previous.artwork,a);
  assert.equal(next.title,'Флоренс Пью');
  assert.equal(next.artwork,c);
  assert.ok(!next.summary.includes(a.title));
});
test('empty More and blocked or non-film entries never inherit other artwork',()=>{
  const a={id:1,title:'Valid',poster_path:'/a'};
  const b={id:2,title:'Blocked',poster_path:'/b',blocked:true};
  const c={id:3,name:'Actor',media_type:'person',poster_path:'/c'};
  assert.equal(context.catalogMoreModel(row('Empty',[]),false).artwork,null);
  assert.equal(context.catalogMoreModel(row('Films',[a,b,c]),false).artwork,a);
});
test('heading icons and outer scroll use shared geometry',()=>{
  const styles=fs.readFileSync(path.join(__dirname,'..','src/styles/catalog.js'),'utf8');
  assert.ok(styles.includes('--nflx-heading-icon-size'));
  assert.ok(styles.includes('--nflx-heading-icon-radius'));
  assert.ok(styles.includes('isolation:isolate;overflow:hidden;background:transparent!important;mask-image:none!important'));
});

test('More accepts an actual background image from its collection',()=>{
  const item={id:7,title:'Backdrop only',background_image:'https://example.test/image.jpg'};
  assert.equal(context.catalogMoreModel(row('Collection',[item]),true).artwork,item);
});
