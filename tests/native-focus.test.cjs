const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const source=fs.readFileSync(path.join(__dirname,'..','src/native/focus.js'),'utf8');
function fixture(){
  const calls=[];
  const context={window:{getComputedStyle:n=>({visibility:n.visibility||'visible'})},Lampa:{Controller:{collectionSet:(...a)=>calls.push(['set',...a]),collectionFocus:(...a)=>calls.push(['focus',...a]),toggle:name=>calls.push(['toggle',name])}}};
  vm.runInNewContext(source,context);
  function node(parent,selector=false){
    const attrs={},children=[];
    const el={nodeType:1,isConnected:true,offsetParent:{},parentElement:parent,hidden:false,disabled:false,
      classList:{contains:k=>k==='selector'?selector:k==='hide'?el.hide===true:false},
      getAttribute:k=>attrs[k]||null,hasAttribute:k=>Object.hasOwn(attrs,k),setAttribute:(k,v)=>attrs[k]=v,
      closest(k){for(let n=this;n;n=n.parentElement)if(n.classList.contains(k.slice(1)))return n;return null;},
      contains(n){for(;n;n=n.parentElement)if(n===this)return true;return false;},
      querySelectorAll(){return children.flatMap(n=>[...(n.classList.contains('selector')?[n]:[]),...n.querySelectorAll()]);},children};
    if(parent)parent.children.push(el);
    return el;
  }
  return {c:context,calls,node};
}
test('focus rejects stale targets, hidden ancestors and disabled actions',()=>{
  const {c,node,calls}=fixture(),root=node(null),row=node(root),card=node(row,true),child=node(card),other=node(null,true);
  assert.equal(c.nativeFocusTarget(root,child),card);
  assert.equal(c.nativeFocusTarget(root,[child]),card);
  assert.equal(c.nativeFocusTarget(root,other),null);
  row.hidden=true;
  assert.equal(c.focusNativeTarget(root,card,true),false);
  assert.equal(calls.length,0);
  row.hidden=false;card.disabled=true;
  assert.equal(c.nativeFocusTarget(root,card),null);
  card.disabled=false;row.setAttribute('aria-hidden','true');
  assert.equal(c.nativeFocusTarget(root,card),null);
  row.setAttribute('aria-hidden','false');card.visibility='hidden';
  assert.equal(c.nativeFocusTarget(root,card),null);
  card.visibility='visible';card.isConnected=false;
  assert.equal(c.nativeFocusTarget(root,card),null);
});
test('focus keeps explicit selector and skips decorative, unavailable items',()=>{
  const {c,node,calls}=fixture(),root=node(null),row=node(root),decor=node(row),hidden=node(row,true),target=node(row,true);
  hidden.offsetParent=null;
  assert.equal(c.firstNativeFocus(root,row),target);
  assert.equal(c.firstNativeFocus(root,decor),null);
  assert.equal(c.focusNativeTarget(root,target,true),true);
  assert.equal(calls.length,2);
  assert.equal(calls[0][3],true);
  assert.equal(calls[1][1],target);
  assert.equal(calls[1][3],true);
});
test('vertical navigation skips actionless slides without wrapping',()=>{
  const {c}=fixture(),items=[true,false,false,true,false,true];
  assert.equal(c.nextNativeFocusIndex(items,0,1,Boolean),3);
  assert.equal(c.nextNativeFocusIndex(items,3,-1,Boolean),0);
  assert.equal(c.nextNativeFocusIndex(items,5,1,Boolean),-1);
  assert.equal(c.nextNativeFocusIndex(items,0,-1,Boolean),-1);
  assert.equal(c.nextNativeFocusIndex(items,-1,1,Boolean),0);
});
test('left uses native neighbor before opening menu',()=>{
  const {c,calls}=fixture();
  c.Navigator={canmove:()=>true,move:direction=>calls.push(['move',direction])};
  c.nativeLeftOrMenu();
  assert.equal(JSON.stringify(calls),JSON.stringify([['move','left']]));
  c.Navigator.canmove=()=>false;
  c.nativeLeftOrMenu();
  assert.equal(JSON.stringify(calls[1]),JSON.stringify(['toggle','menu']));
});
