const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const source=fs.readFileSync(path.join(__dirname,'..','src/design/palette.js'),'utf8');
function fixture(mode='artwork',strength='50'){
  const c={Lampa:{Storage:{get:(k,f)=>k==='netflix_background_mode'?mode:k==='netflix_background_strength'?strength:f}}};
  vm.runInNewContext(source,c);return c;
}
test('black mode and intensity zero are exactly black',()=>{
  const c=fixture();
  assert.equal(c.ambientRGB([42,20,10],c.ambientStrength('black',100)),'0,0,0');
  assert.equal(c.ambientRGB([42,20,10],c.ambientStrength('artwork',0)),'0,0,0');
  assert.equal(c.ambientRGB([42,20,10],c.ambientStrength('artwork',50)),'30,14,7');
  assert.equal(c.ambientRGB([42,20,10],c.ambientStrength('artwork',100)),'42,20,10');
  assert.equal(c.ambientStrength('artwork',200),1);
});
test('sampled hues remain dark, even at full strength',()=>{
  const c=fixture();
  for(const pixels of [[255,0,0,255],[0,255,0,255],[0,0,255,255],[255,255,255,255],[0,0,0,255],[255,0,0,0]]){
    const color=c.darkArtworkPalette(pixels);assert.ok(color.every(x=>x>=0&&x<=108));
  }
  const red=c.darkArtworkPalette([220,70,30,255]);
  assert.ok(red[0]>red[1]&&red[1]>red[2]);
  assert.equal(c.ambientRGB(c.darkArtworkPalette([0,0,0,255]),1),'0,0,0');
});
test('palette cache bounded and failures cached without retained image',()=>{
  const c=fixture();
  for(let i=0;i<200;i++)c.rememberAmbient('url'+i,[1,2,3]);
  assert.equal(c.ambientCache.size,160);
  c.rememberAmbient('cors',null);
  assert.equal(c.cachedAmbient('cors').palette,null);
});

test('hero colors are distinguishable at default intensity',()=>{
  const c=fixture();
  assert.ok(c.darkArtworkPalette([255,0,0,255]).left[0][0]>0);
  assert.ok(c.darkArtworkPalette([0,0,255,255]).bottom[0][2]>0);
  assert.equal(c.ambientHeroImage({src:'poster'},true),null);
});

test('edge palette preserves separate colors and ignores the central scene',()=>{
  const c=fixture(),w=48,h=32,pixels=[];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const rgb=x<8?(y<16?[180,30,20]:[20,100,180]):y>24?[20,170,40]:[255,0,255];
    pixels.push(...rgb,255);
  }
  const p=c.darkArtworkPalette(pixels,w,h);
  assert.equal(p.left.length,5);assert.equal(p.bottom.length,5);
  assert.ok(p.left[0][0]>p.left[0][2]);assert.ok(p.left[4][2]>p.left[4][0]);
  assert.ok(p.bottom[4][1]>p.bottom[4][0]);
  assert.ok(c.ambientEdgeGradient(p.left,.5,'to bottom',p).includes('100%'));
  assert.equal(c.ambientEdgeGradient(p.bottom,0,'to right').match(/rgb\(0,0,0\)/g).length,5);
});

test('related rows keep local palettes without overriding the detail artwork',()=>{
  const c=fixture(),body={style:{}},activity={classList:{contains:()=>true}},writes=[];
  c.document={body,querySelector:()=>null};
  c.writeAmbient=(scope,palette)=>writes.push([scope,palette]);
  const detail={closest:()=>activity},row={closest:()=>activity};
  activity.nflxAmbientOwner=detail;
  c.publishAmbient(detail,{palette:[10,20,30],localOnly:false});
  c.publishAmbient(row,{palette:[30,20,10],localOnly:true});
  assert.equal(writes.length,3);assert.equal(writes[1][0],body);assert.equal(writes[2][0],row);
  assert.equal(activity.nflxAmbientOwner,detail);
});

test('black remains black while dark colored scenes retain their identity',()=>{
  const c=fixture(),w=72,h=48;
  function solid(rgb){const pixels=[];for(let i=0;i<w*h;i++)pixels.push(...rgb,255);return c.darkArtworkPalette(pixels,w,h);}
  assert.equal(c.ambientRGB(solid([0,0,0]),.5),'0,0,0');
  const red=solid([50,10,5]),blue=solid([5,10,50]);
  assert.ok(red[0]>red[2]*3);assert.ok(blue[2]>blue[0]*3);
  assert.ok(Number(c.ambientRGB(red,.5).split(',')[0])>=35);
});
test('dark edge stays dark but nearby actual image colors contribute',()=>{
  const c=fixture(),w=72,h=48,pixels=[];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)pixels.push(...(x<8||y>42?[0,0,0]:[25,90,150]),255);
  const p=c.darkArtworkPalette(pixels,w,h);
  assert.ok(p.left[2][2]>0);assert.ok(p.left[2][2]>p.left[2][0]);
  assert.ok(p.left[2][2]<p.bottom[2][2]+40);
});

test('same image uses different cache keys for portrait and landscape crops',()=>{
  const c=fixture(),wide=c.ambientCrop(1920,1080,1280,720,'cover','top right'),narrow=c.ambientCrop(1920,1080,600,900,'cover','top right');
  assert.deepEqual(Array.from(wide),[0,0,1920,1080]);
  assert.deepEqual(Array.from(narrow),[1200,0,720,1080]);
  assert.notEqual(c.ambientCropKey('image',wide),c.ambientCropKey('image',narrow));
  assert.deepEqual(Array.from(c.ambientCrop(1920,1080,600,900,'cover','center')),[600,0,720,1080]);
});
