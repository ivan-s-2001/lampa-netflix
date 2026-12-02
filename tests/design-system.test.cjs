const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const {test}=require('node:test');
const root=path.join(__dirname,'..');
function load(){
 const c={};
 vm.runInNewContext(['src/design/metrics.js','src/design/primitives.js','src/styles/accessibility.js'].map(p=>fs.readFileSync(path.join(root,p),'utf8')).join('\n'),c);
 return c;
}
test('all component roles use scoped native adapters with independent state rules',()=>{
 const c=load(),groups=c.designComponentGroups(),css=c.designSystemPrimitives().join('\n');
 for(const role of ['actions','chips','choices','rows','links','tiles']){
  assert.ok(groups[role].length,role);
  for(const selector of groups[role]){
   assert.ok(selector.startsWith('body.nflx-'),selector);
   for(const state of ['.focus','.hover',':focus-visible',':disabled','[aria-disabled=true]','[hidden]'])assert.ok(css.includes(selector+state),selector+state);
  }
 }
 assert.equal(new Set(Object.values(groups).flat()).size,Object.values(groups).flat().length);
 assert.ok(css.lastIndexOf('outline-color:transparent')>css.indexOf('@supports selector(:focus-visible)'));
});
test('selection remains independent from focus and native controls keep their geometry',()=>{
 const c=load(),css=c.designSystemPrimitives().join('\n');
 for(const selector of c.designComponentGroups().selected){
  assert.ok(!selector.includes('.focus'));
  assert.ok(css.includes(selector));
 }
 assert.ok(!/transform:|position:|overflow:|pointer-events:/.test(css));
 assert.ok(css.includes('outline-offset:0'));
 assert.ok(css.includes('outline-offset:var(--nflx-focus-offset)'));
});
test('motion preferences switch shared durations off without changing geometry',()=>{
 const c=load(),css=c.styleAccessibility().join('\n');
 for(const scope of ['body.nflx-unified-shell.nflx-tv-light {','body.nflx-unified-shell {']){
  const rule=css.slice(css.indexOf(scope)).split('}')[0];
  for(const token of ['fast','card','art'])assert.ok(rule.includes('--nflx-duration-'+token+':0ms'));
  assert.ok(!rule.includes('--nflx-dp'));
 }
});
test('neutral text tokens maintain readable contrast on each shared solid surface',()=>{
 const css=load().designSystemTokens().join('');
 const token=name=>{const m=css.match(new RegExp('--nflx-color-'+name+':(#[0-9a-f]{3,6})[;}]'));assert.ok(m,name);return m[1];};
 function light(hex){if(hex.length===4)hex='#'+hex.slice(1).split('').map(v=>v+v).join('');const rgb=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];}
 function contrast(a,b){const x=light(token(a)),y=light(token(b));return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
 for(const text of ['text','body','muted','subtle'])for(const surface of ['surface','panel','control','raised','hover'])assert.ok(contrast(text,surface)>=4.5,text+'/'+surface);
 assert.ok(contrast('selected','on-selected')>=4.5);
});

test('screen sheets consume semantic colors instead of defining parallel palettes',()=>{
 for(const name of fs.readdirSync(path.join(root,'src/styles'))){
  const text=fs.readFileSync(path.join(root,'src/styles',name),'utf8');
  assert.ok(!/(?<![\w-])(?:color|background(?:-color)?|outline-color):#[0-9a-f]{3,8}\b/i.test(text),name);
 }
});
