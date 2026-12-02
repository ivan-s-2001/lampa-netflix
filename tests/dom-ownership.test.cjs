const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const root=path.resolve(__dirname,'..','src/native');
const source=['catalog-metadata','feed-metadata'].map(n=>fs.readFileSync(path.join(root,n+'.js'),'utf8')).join('\n');
function fixture(){
  let writes=0,created=0;
  function element(className=''){
    const el={className,children:[],parentNode:null,outerHTML:'<div class="'+className+'"></div>',hidden:false,
      classList:{add(){},contains(){return false;}},
      get nextSibling(){if(!this.parentNode)return null;return this.parentNode.children[this.parentNode.children.indexOf(this)+1]||null;},
      get firstChild(){return this.children[0]||null;},
      appendChild(node){if(node.parentNode)node.remove();this.children.push(node);node.parentNode=this;writes++;return node;},
      insertBefore(node,ref){if(!ref)return this.appendChild(node);if(node.parentNode)node.remove();this.children.splice(this.children.indexOf(ref),0,node);node.parentNode=this;writes++;},
      remove(){if(this.parentNode){const siblings=this.parentNode.children;siblings.splice(siblings.indexOf(this),1);this.parentNode=null;writes++;}},
      replaceChildren(){this.children.slice().forEach(n=>n.remove());},
      matches(selector){return selector.split(',').includes('.'+this.className);},
      querySelectorAll(selector){return this.children.flatMap(n=>[...(n.matches(selector)?[n]:[]),...n.querySelectorAll(selector)]);},
      querySelector(selector){return this.querySelectorAll(selector)[0]||null;}
    };
    return el;
  }
  const context={document:{createElement(){created++;return element();}}};
  vm.runInNewContext(source,context);
  return {c:context,element,writes:()=>writes,created:()=>created};
}
test('passive badge updates preserve existing nodes when markup is unchanged',()=>{
  const {c,element,writes}=fixture(),target=element(),old=element('badge'),copy=element('badge');
  target.appendChild(old);const start=writes();
  for(let i=0;i<100;i++)assert.equal(c.updateCatalogLabels(target,[copy]),false);
  assert.equal(writes(),start);
  assert.equal(target.children[0],old);
  assert.equal(c.updateCatalogLabels(target,[element('new-badge')]),true);
  assert.equal(target.children[0].className,'new-badge');
});
test('detached preview drops only known redundant template wrappers',()=>{
  const {c,element}=fixture(),tpl=element(),left=element('full-start-new__left'),right=element('full-start-new__right'),buttons=element('full-start-new__buttons'),rating=element('custom-rating-badge');
  tpl.appendChild(left);tpl.appendChild(right);right.appendChild(buttons);right.appendChild(rating);
  c.pruneCatalogTemplate(tpl);
  assert.equal(tpl.children.length,1);
  assert.equal(right.children.length,1);
  assert.equal(right.children[0],rating);
});
test('feed metadata mount is idempotent and preserves the native action node',()=>{
  const {c,element,writes,created}=fixture(),item=element(),body=element('feed-item__body'),title=element('feed-item__title'),buttons=element('feed-item__buttons'),poster=element('feed-item__poster-box');
  item.appendChild(body);body.appendChild(title);body.appendChild(buttons);body.appendChild(poster);
  const meta=c.normalizeFeedMetadata(item,{poster_path:'poster'}),start=writes(),count=created();
  for(let i=0;i<100;i++)assert.equal(c.normalizeFeedMetadata(item,{poster_path:'poster'}),meta);
  assert.equal(writes(),start);
  assert.equal(created(),count);
  assert.equal(meta.children.length,3);
  assert.equal(meta.children[2],buttons);
  assert.equal(body.parentNode,item);
});
test('standalone artwork badges count as visible content',()=>{
  const {c}=fixture();
  const img={hidden:false,classList:{contains:()=>false},textContent:'',matches:s=>s==='img,svg',querySelector:()=>null};
  assert.equal(c.catalogHasVisibleContent(img),true);
  img.hidden=true;
  assert.equal(c.catalogHasVisibleContent(img),false);
});

test('late feed fields retain reading order and do not replace native actions',()=>{
  const {c,element,writes}=fixture(),item=element(),title=element('feed-item__title'),buttons=element('feed-item__buttons');
  item.appendChild(title);item.appendChild(buttons);
  const meta=c.normalizeFeedMetadata(item,{}),info=element('feed-item__info');
  item.appendChild(info);
  c.normalizeFeedMetadata(item,{});
  assert.deepEqual(meta.children.map(n=>n.className),['feed-item__title','feed-item__info','feed-item__buttons']);
  assert.equal(meta.children[2],buttons);
  const count=writes();c.normalizeFeedMetadata(item,{});assert.equal(writes(),count);
});
