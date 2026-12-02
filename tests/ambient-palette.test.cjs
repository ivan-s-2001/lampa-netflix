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
  assert.equal(c.ambientRGB([42,20,10],c.ambientStrength('artwork',50)),'21,10,5');
  assert.equal(c.ambientRGB([42,20,10],c.ambientStrength('artwork',100)),'42,20,10');
  assert.equal(c.ambientStrength('artwork',200),1);
});
test('sampled hues remain dark, even at full strength',()=>{
  const c=fixture();
  for(const pixels of [[255,0,0,255],[0,255,0,255],[0,0,255,255],[255,255,255,255],[0,0,0,255],[255,0,0,0]]){
    const color=c.darkArtworkPalette(pixels);assert.ok(color.every(x=>x>=0&&x<=100));
  }
  const red=c.darkArtworkPalette([220,70,30,255,255,255,255,255]);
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
  assert.equal(c.ambientRGB(c.darkArtworkPalette([255,0,0,255]),c.ambientSettings()),'50,0,0');
  assert.equal(c.ambientRGB(c.darkArtworkPalette([0,0,255,255]),c.ambientSettings()),'0,0,50');
  assert.equal(c.ambientHeroImage({src:'poster'},true),null);
});
