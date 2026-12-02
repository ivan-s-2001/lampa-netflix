const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const source=fs.readFileSync(path.join(__dirname,'..','src/native/focus.js'),'utf8');
function fixture(){
  const calls=[],root={querySelector:()=>focused};
  let focused=null;
  const item={items:[],last:null,emit:event=>calls.push(event)};
  const add={visible:true},review={visible:true};
  item.items=[add,review].map(node=>({render:()=>node}));
  const context={window:{},Lampa:{Controller:{}},nativeDetailItemNode:entry=>entry.render()};
  vm.runInNewContext(source,context);
  context.nativeFocusTarget=(r,n)=>n && n.visible?n:null;
  context.firstNativeFocus=(r,n)=>context.nativeFocusTarget(r,n);
  context.focusNativeTarget=(r,n)=>{if(!context.nativeFocusTarget(r,n))return false;focused=n;calls.push(n===add?'add':'review');return true;};
  const controller={toggle:()=>{focused=item.last;calls.push('native-toggle');},up:()=>calls.push('native-up'),down:()=>calls.push('native-down'),left:()=>calls.push('native-left'),right:()=>calls.push('native-right')};
  context.adaptCommentController(controller,root,item,()=>add);
  return {calls,controller,item,add,review,setFocus:node=>focused=node};
}
test('comments use one native controller and restore the add action after a modal',()=>{
  const {calls,controller,item,add}=fixture();
  controller.toggle();
  assert.equal(item.last,add);
  controller.toggle();
  assert.deepEqual(calls,['add','toggle','add','toggle']);
});
test('down enters reviews, up returns to add, left leaves the section',()=>{
  const {calls,controller,item,review,add}=fixture();
  controller.toggle();controller.down();
  assert.equal(item.last,review);
  controller.up();
  assert.equal(item.last,add);
  controller.left();controller.right();controller.up();
  assert.deepEqual(calls,['add','toggle','native-toggle','add','toggle','left','native-up']);
});
test('empty or hidden reviews never trap the add action',()=>{
  const {calls,controller,review}=fixture();
  review.visible=false;controller.toggle();controller.down();
  assert.deepEqual(calls,['add','toggle','native-down']);
});
test('stale add action falls back to native review handling',()=>{
  const {calls,controller,item,add,review}=fixture();
  add.visible=false;item.last=add;
  controller.toggle();assert.equal(item.last,review);
  controller.up();controller.left();controller.right();
  assert.deepEqual(calls,['native-toggle','native-up','native-left','native-right']);
});
