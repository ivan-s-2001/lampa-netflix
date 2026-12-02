const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const source=fs.readFileSync(path.join(__dirname,'..','netflix.js'),'utf8');
test('detail style follows the mounted DOM, not removed variants',()=>{
  let css='';const noop=()=>{};
  vm.runInNewContext(source,{window:{plugin_netflix_ready:false,location:{search:''}},console,setTimeout:noop,clearTimeout:noop,setInterval:noop,clearInterval:noop,Lampa:{Storage:{get:(k,f)=>f,field:()=> 'main'},Lang:{add:noop,translate:k=>k},Component:{add:noop},SettingsApi:{addComponent:noop,addParam:noop},Template:{add:(n,c)=>{if(n==='nflx_style')css=c;}},Listener:{follow:noop},Platform:{screen:()=>false}}});
  assert.ok(!css.includes('grid-column:span var(--nflx-fact-span'));
  assert.ok(!css.includes('.nflx-detail-page--persons .nflx-section-preview'));
  assert.ok(!css.includes('.nflx-detail-page--discuss .nflx-section-preview'));
  assert.ok(/\.nflx-detail-page--episodes \.nflx-section-preview\s*\{display:grid/.test(css));
  assert.ok(css.includes('.nflx-detail-group--people .full-person {width:calc(240 *'));
  assert.ok(css.includes('.nflx-detail-page--description .full-descr__details {display:flex;flex-flow:row nowrap'));
  assert.ok(!source.includes('function descriptionFactPlan('));
});
