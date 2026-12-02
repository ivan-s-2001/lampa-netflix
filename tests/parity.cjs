'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');

// Pin the exact upstream blob, not a moving branch.
const original = execFileSync('git', ['cat-file', 'blob', 'd7769411610e70a53c9a9d2f12ea82c98222f89d'], { encoding: 'utf8' });
const recovered = fs.readFileSync('netflix.js', 'utf8');

function fakeCanvas() {
  const calls = [];
  const ctx = {
    calls, font: '400 16px Arial',
    measureText(text) { return { width: String(text).length * (Number((this.font.match(/(\d+)px/) || [0,16])[1]) * 0.52) }; },
    createLinearGradient(...args) {
      calls.push(['gradient', ...args]);
      return { addColorStop(...stop) { calls.push(['stop', ...stop]); } };
    },
    fillText(...args) { calls.push(['text', ...args]); },
    drawImage(...args) { calls.push(['image', ...args]); }
  };
  for (const name of ['save','restore','beginPath','rect','clip','moveTo','arcTo','closePath','stroke','fill','fillRect','arc','lineTo','ellipse']) {
    ctx[name] = (...args) => { calls.push([name,...args]); };
  }
  return { width:0, height:0, getContext:()=>ctx };
}
function load(source) {
  // Avoid starting the plugin, network requests and browser rendering.
  const window = { plugin_netflix_ready: true };
  const ctx = vm.createContext({ window, console, document: { createElement: fakeCanvas }, Lampa: {
    Storage: { get: (_key, fallback) => fallback, field: () => undefined },
    Lang: { translate: key => key },
    Platform: { screen: () => false, is: () => false }
  }});
  new vm.Script(source).runInContext(ctx, { timeout: 5000 });
  assert.ok(window.nflx_canvas, 'Expected exported test interface');
  return window.nflx_canvas;
}

function plain(value) {
  return JSON.parse(JSON.stringify(value));
}

const before = load(original);
const after = load(recovered);
assert.deepEqual(Object.keys(after).filter(key => !['designTokens', 'heroLayout', 'mediaRect', 'previewFit', 'mobileLayout', 'mobileButtons'].includes(key)).sort(), Object.keys(before).sort());
for (const name of Object.keys(before)) {
  assert.equal(typeof after[name], typeof before[name], name);
  if (typeof before[name] !== 'function' && before[name] !== undefined) {
    assert.deepEqual(plain(after[name]), plain(before[name]), name);
  }
}
for (const args of [
  [1920, 1080, 24, { dpr: 1 }],
  [1280, 720, 20, { dpr: 1, rowGap: 0.8, radius: 0.25 }],
  [390, 844, 16, { dpr: 2, cardText: false }],
  [3840, 2160, 40, { dpr: 1, rowGap: 1.2, radius: 0 }]
]) {
  const a = before.geometry(...args);
  const b = after.geometry(...args);
  if (a.narrow) {
    assert.ok(b.nuvioUnit>0);
    assert.ok(b.topW>0 && b.topH>b.topW);
    assert.ok(b.heroH>0 && b.heroH<b.h*2);
    assert.ok(b.btnH>=32*(args[3].dpr||1)*0.75);
    assert.ok(after.heroLayout(b,false,false).width>=b.w*0.8);
  } else {
    const unit = Math.min(args[0] / 960, args[1] / 540);
    assert.equal(b.pad, Math.round(52 * unit));
    assert.equal(b.cardW, Math.round(126 * 1.24 * 1.34 * unit));
    assert.equal(b.cardH, Math.round(b.cardW / 1.77));
    assert.equal(b.btnH, Math.round(52 * unit));
    assert.equal(b.topH, Math.round(189 * unit));
    assert.equal(b.radius, Math.round(16 * unit * ((args[3].radius ?? 0.25) / 0.25)));
    assert.equal(b.rowGap, Math.round(Math.round(24 * unit) * ((args[3].rowGap ?? 0.8) / 0.8)));
    const sample = [{ title: 'Test title', poster: '/poster.jpg', backdrop: '/backdrop.jpg', progress: 50 }];
    const rail = after.payloadRow('continue', 'Continue', 'standard', sample, b);
    assert.equal(rail.style, 'continue');
    assert.equal(rail.cards[0].progress, 50);
    assert.equal(rail.cardW, b.cardWidth('continue'));
    assert.equal(rail.cardH, b.cardHeight('continue'));
    assert.ok(rail.cards[0].x >= 0);
  }
}
// Exercise the real Canvas composition against a recording context (no browser).
for (const [w,h,dpr=1] of [[1280,720],[1920,1080],[3840,2160],[390,844],[780,1688,2],[1080,2400,3]]) {
  const geometry = after.geometry(w,h,24,{dpr});
  for (const detail of [false,true]) {
    const geom = after.geometry(w,h,24,{dpr});
    if (detail) {
      geom.heroH = geom.narrow?Math.min(h,Math.max(Math.round(h*0.86),Math.round(540*geom.nuvioUnit))):Math.min(h, Math.round(540*geom.nuvioUnit));
      geom.heroLeft = Math.round((geom.narrow?16:48)*geom.nuvioUnit);
    }
    const hero = {
      title:'Название очень длинного фильма', overview:'Описание фильма. '.repeat(60),
      rating:'16+', scores:{imdb:8.5}, people:[{label:'Режиссер: ',names:'Имя'}],
      data:{media_type:'movie',year:2026,runtime:120,genres:['Драма'],language:'RU'},
      buttons:[{id:'play',text:'Смотреть'},{id:'info',text:'Подробнее'}],
      nuvioDetail:detail
    };
    const scene = {hero,rows:detail?[]:[{style:'providers',cardH:geom.stripH,cards:[]}]};
    const renderer = new after.Renderer(fakeCanvas(),geom,{});
    renderer.setScene(scene);
    const layout = after.heroLayout(geom,detail,!detail);
    assert.ok(layout.top < layout.buttonY);
    assert.ok(layout.buttonY + geom.btnH <= geom.heroH);
    assert.ok(layout.left + layout.width <= geom.w);
    const canvas=renderer.composeHero(hero,{width:440,height:200},false);
    const calls=canvas.getContext().calls;
    assert.ok(calls.some(c=>c[0]==='gradient'));
    assert.ok(calls.some(c=>c[0]==='image'));
    assert.ok(calls.some(c=>c[0]==='text'));
    assert.ok(calls.filter(c=>c[0]==='text').every(c=>Number.isFinite(c[2])&&Number.isFinite(c[3])));
    const faces=renderer.faces(hero.buttons);
    assert.equal(faces.length,2);
    const hit=renderer.hitTest(faces[0].x+faces[0].w/2,layout.buttonY+geom.btnH/2);
    assert.equal(hit.button,0);
    if(geom.narrow){
      const media=after.mediaRect(geom,detail);
      assert.ok(media.y>=geom.headH);
      assert.ok(layout.titleY>=media.y+media.h);
      assert.ok(layout.metaY>=layout.titleY+layout.titleH);
      assert.ok(layout.buttonY>layout.descriptionY);
      assert.equal(geom.heroH,layout.bottom);
      const hit2=renderer.hitTest(faces[1].x+faces[1].w/2,layout.buttonY+faces[1].y+geom.btnH/2);
      assert.equal(hit2.button,1);
      for(const count of [1,2,4,7,9]){
        const positions=after.mobileButtons(geom,count);
        assert.equal(positions.length,count);
        for(const p of positions){assert.ok(p.w>geom.btnH);assert.ok(p.x+p.w<=geom.w-geom.pad+1);}
        for(let i=0;i<positions.length;i++)for(let j=i+1;j<positions.length;j++){
          const a=positions[i],b=positions[j];assert.ok(a.y!==b.y||a.x+a.w<=b.x||b.x+b.w<=a.x);
        }
      }
    }
    renderer.live=true;
    const live=renderer.composeHero(hero,{width:440,height:200},false);
    assert.ok(live.getContext().calls.some(c=>c[0]==='image'));
    assert.equal(live.getContext().calls.some(c=>c[0]==='text'&&String(c[1]).includes('Описание')),geom.narrow);
  }
}
// The same media rectangle drives the poster, video and transparent Canvas region.
for (const [w,h,dpr] of [[390,844,1],[780,1688,2],[1920,1080,1]]) {
  const geom=after.geometry(w,h,24,{dpr});
  for (const detail of [false,true]) {
    const rect=after.mediaRect(geom,detail);
    assert.ok(rect.x>=0 && rect.x+rect.w<=w && rect.h<=geom.heroH);
    if(geom.narrow) {
      assert.equal(rect.w,w);
      assert.equal(rect.h,Math.round(w*9/16));
    }
    const box={x:rect.x/dpr,y:0,w:rect.w/dpr,h:rect.h/dpr,narrow:geom.narrow};
    for (const iframe of [false,true]) {
      const first=after.previewFit(box,1920,1080,0,iframe);
      const scrolled=after.previewFit(box,1920,1080,40,iframe);
      assert.equal(scrolled.w,first.w);
      assert.equal(scrolled.h,first.h);
      assert.equal(scrolled.y,first.y-40);
      if(geom.narrow) {
        assert.equal(first.fit,'contain');
        assert.ok(Math.abs(first.w/first.h-16/9)<0.02);
      }
    }
  }
}
assert.equal(after.designTokens.color.background, '#0D0D0D');
assert.equal(after.designTokens.type.family, 'Inter, Arial, sans-serif');
assert.equal(after.designTokens.motion.scale, 1.02);
assert.equal(after.designTokens.stroke.focus, 2);
console.log('Original exports, adaptive phone and TV geometry, hero and progress data checks passed.');
