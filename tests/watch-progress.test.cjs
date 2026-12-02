const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {test}=require('node:test');
const source=['catalog-metadata','watch-progress'].map(n=>fs.readFileSync(path.join(__dirname,'..','src/native',n+'.js'),'utf8')).join('\n');
function fixture(timeline={},records={}){
  const c={Lampa:{Timeline:timeline,Storage:{get:(key,f)=>key==='file_view_7'?records:f}}};
  vm.runInNewContext(source,c);return c;
}
test('movie reads native progress, clamps percentages and never writes history',()=>{
  let reads=0;
  const c=fixture({watched(card,details){reads++;assert.equal(details,true);return {percent:45,time:2700,duration:6000};}});
  const movie={id:1,original_title:'A'};
  const road=c.nativeWatchProgress(movie);
  assert.equal(road.percent,45);
  assert.equal(c.watchProgressLabel(road,true),'Просмотрено 45% · Осталось 55 мин');
  assert.equal(c.nativeWatchProgress({...movie,blocked:true}),null);
  assert.equal(c.nativeWatchProgress({id:1}),null);
  assert.equal(reads,1);
  assert.equal(c.watchPercent(200),100);
  assert.equal(c.watchPercent(NaN),0);
});
test('series uses linked per-profile records and honors a newer reset',()=>{
  const records={a:{card:'tv_1',season:2,episode:3,percent:80,updated:1},b:{card:'tv_1',season:2,episode:3,percent:0,updated:3},c:{card:'tv_1',season:1,episode:4,percent:37,updated:2},d:{card:'other_tv_1',season:9,episode:9,percent:90,updated:100}};
  const c=fixture({link:()=>({card:'tv_1'}),filename:()=>'file_view_7'},records);
  const road=c.nativeWatchProgress({id:1,original_name:'A',media_type:'tv'});
  assert.equal(road.episode,4);assert.equal(road.percent,37);
  assert.equal(c.watchProgressLabel(road,false),'Season 1 · Episode 4 · Watched 37%');
  assert.equal(fixture({watched:()=>[]}).nativeWatchProgress({id:1,original_name:'A',media_type:'tv'}),null);
});
test('known metadata is localized, bounded and never invents missing fields',()=>{
  const c=fixture();
  assert.equal(JSON.stringify(c.catalogKnownMetadata({media_type:'movie',release_date:'2024-01-01',runtime:90,production_countries:[{name:'France'},{name:'Spain'},{name:'Italy'}]},false)),JSON.stringify(['2024','90 min','France, Spain']));
  assert.equal(JSON.stringify(c.catalogKnownMetadata({media_type:'tv',first_air_date:'2025-01-01',number_of_seasons:3},true)),JSON.stringify(['2025','Сезонов: 3']));
  assert.equal(JSON.stringify(c.catalogKnownMetadata({},true)),'[]');
});
