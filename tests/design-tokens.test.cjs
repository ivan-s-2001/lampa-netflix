const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const source=fs.readFileSync(path.join(__dirname,'..','netflix.js'),'utf8');
function css(){
  let result='';
  const noop=()=>{};
  const context={window:{plugin_netflix_ready:false,location:{search:''}},console,setTimeout:noop,clearTimeout:noop,setInterval:noop,clearInterval:noop,Lampa:{Storage:{get:(k,f)=>f,field:()=> 'main'},Lang:{add:noop,translate:k=>k},Component:{add:noop},SettingsApi:{addComponent:noop,addParam:noop},Template:{add:(n,c)=>{if(n==='nflx_style')result=c;}},Listener:{follow:noop},Platform:{screen:()=>false}}};
  vm.runInNewContext(source,context);
  return result;
}
test('TV screens share insets, typography and scaled focus',()=>{
  const text=css();
  for(const s of ['--nflx-screen-inset:var(--nflx-space-48)','--nflx-page-inset:var(--nflx-screen-inset)','--nflx-reader-inset:var(--nflx-screen-inset)','--nflx-action-height:var(--nflx-space-32)','--nflx-poster-width:calc(112 * var(--nflx-dp))','--nflx-wide-width:calc(208 * var(--nflx-dp))','--nflx-focus-offset:var(--nflx-space-2)','--nflx-font-display:calc(32 * var(--nflx-dp))'])assert.ok(text.includes(s),s);
  assert.ok(!/outline:\s*[23]px solid (?:#fff|transparent)/.test(text));
  assert.ok(!/outline-offset:\s*[123]px/.test(text));
});
test('feed owns its final geometry and action sizing',()=>{
  const text=css();
  assert.ok(!source.includes('function styleFeedFinal('));
  assert.ok(text.includes('width:100%;max-width:none;font-size:var(--nflx-meta-size)'));
  assert.ok(text.includes('min-height:var(--nflx-action-height);padding:var(--nflx-action-padding);display:inline-flex'));
  assert.equal((text.match(/\.nflx-feed \.nflx-feed-meta \.feed-item__buttons \.simple-button \{/g)||[]).length,1);
});
test('spacing and type tokens are declared before consumers',()=>{
  const text=css(),declarations=new Set([...text.matchAll(/(--nflx-(?:space-\d+|font-[\w-]+|radius-[\w-]+|action-[\w-]+|focus-offset)):/g)].map(m=>m[1]));
  for(const m of text.matchAll(/var\((--nflx-(?:space-\d+|font-[\w-]+|radius-[\w-]+|action-[\w-]+|focus-offset))\)/g))assert.ok(declarations.has(m[1]),m[1]);
  assert.ok(text.indexOf('--nflx-space-48:')<text.indexOf('padding:var(--nflx-action-padding)'));
});

test('native controls, badges and progress use shared design tokens',()=>{
  const text=css();
  for(const name of ['color-control','color-badge','color-quality','color-quality-text','color-progress-track','color-progress-fill','progress-height','badge-padding','badge-radius']){
    assert.ok(text.includes('--nflx-'+name+':'),name);
    assert.ok(text.includes('var(--nflx-'+name+')'),name);
  }
  assert.ok(text.includes('.nflx-watch-progress__track {height:var(--nflx-progress-height)'));
  assert.ok(text.includes('.card__quality {background:var(--nflx-color-quality);color:var(--nflx-color-quality-text)'));
  assert.ok(text.includes('.selectbox__content .selector.focus'));
});

test('native explorer surfaces reuse common panel and badge tokens',()=>{
  const text=css();
  for(const name of ['color-panel','color-hover','color-control'])assert.ok(text.includes('var(--nflx-'+name+')'),name);
  for(const selector of ['.season-episode__episode-number','.torrent-item__size']){
    const rule=text.split('\n').find(line=>line.includes(selector+' {'));
    assert.ok(rule && rule.includes('var(--nflx-badge-padding)'),selector);
  }
});

test('native focus rules remain valid without focus-visible support',()=>{
  const text=css();
  for(const rule of text.matchAll(/([^{}]+)\{[^{}]*\}/g)){
    const selector=rule[1];
    assert.ok(!(selector.includes(':focus-visible') && /\.focus(?:\b|,)/.test(selector)),selector);
  }
  assert.ok(text.includes('@supports selector(:focus-visible)'));
  assert.ok(text.includes('.register--line:focus-visible'));
});
