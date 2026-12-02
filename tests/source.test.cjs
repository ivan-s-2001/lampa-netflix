const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');
const root = path.resolve(__dirname, '..');

function load(file, ready = true) {
  const calls = [];
  const noop = () => {};
  const context = {
    window: { plugin_netflix_ready: ready, location: { search: '' } },
    Lampa: {
      Storage: { get: (key, fallback) => fallback, field: () => 'main' },
      Lang: { add: data => calls.push(['language', data]), translate: key => key },
      Component: { add: (name) => calls.push(['component', name]) },
      SettingsApi: { addComponent: data => calls.push(['settings', data]), addParam: data => calls.push(['param', data]) },
      Template: { add: (...args) => calls.push(['template', ...args]) },
      Listener: { follow: name => calls.push(['listener', name]) },
      Platform: { screen: () => false }
    },
    console, setTimeout: noop, clearTimeout: noop, setInterval: noop, clearInterval: noop
  };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { timeout: 2000 });
  return { api: context.window.nflx_canvas, context, calls };
}
const plain = value => JSON.parse(JSON.stringify(value));

test('episode thumbnail badges preserve season zero and episode identity', () => {
  const ast = require('@babel/parser').parse(fs.readFileSync(path.join(root, 'netflix.js'), 'utf8'));
  let code;
  require('@babel/traverse').default(ast, { FunctionDeclaration(p) { if (p.node.id.name === 'episodeBadge') code = require('@babel/generator').default(p.node).code; } });
  const context = vm.createContext({});
  vm.runInContext(code, context);
  assert.equal(context.episodeBadge({season_number: 1, episode_number: 2}, true), 'С1 Э2');
  assert.equal(context.episodeBadge({season_number: 0, episode_number: 3}, false), 'S0 E3');
  assert.equal(context.episodeBadge({episode_number: 7}, true), 'Э7');
  assert.equal(context.episodeBadge({}, true), '');
});

test('grouped detail screens retain native rows and share only their vertical destination', () => {
  const ast = require('@babel/parser').parse(fs.readFileSync(path.join(root, 'netflix.js'), 'utf8'));
  const functions = [];
  require('@babel/traverse').default(ast, {
    FunctionDeclaration(p) {
      if (['groupNativeDetailRows', 'nativeDetailItemNode'].includes(p.node.id.name)) functions.push(require('@babel/generator').default(p.node).code);
    }
  });
  function element(className = '') {
    return {
      nodeType: 1, className, children: [], parentNode: null,
      classList: {
        contains(name) { return this.owner.className.split(' ').includes(name); },
        add(name) { this.owner.className += ' ' + name; }
      },
      style: { setProperty() {} }, querySelector() { return null; },
      closest(selector) { for (let e = this; e; e = e.parentNode) if (e.classList.contains(selector.slice(1))) return e; return null; },
      appendChild(child) { if (child.parentNode) child.parentNode.children.splice(child.parentNode.children.indexOf(child), 1); child.parentNode = this; this.children.push(child); },
      insertBefore(child, reference) { child.parentNode = this; this.children.splice(this.children.indexOf(reference), 0, child); }
    };
  }
  function make(className) { const el = element(className); el.classList.owner = el; return el; }
  const body = make();
  const items = ['metadata_chart', 'metadata_tags', 'persons', 'persons', 'cards'].map(kind => {
    const node = make('nflx-detail-page--' + kind), hooks = [];
    body.appendChild(node);
    return { render: () => node, use: hook => hooks.push(hook), hooks };
  });
  const destinations = [];
  const link = { items, scroll: { update: node => destinations.push(node) } };
  const context = vm.createContext({ document: { createElement: () => make() }, Lampa: { Storage: { get: () => 'ru' } } });
  vm.runInContext(functions.join('\n'), context);
  context.groupNativeDetailRows(link);
  context.groupNativeDetailRows(link);
  assert.equal(body.children.length, 3);
  assert.equal(body.children[0].children.length, 2);
  assert.equal(body.children[1].children.length, 2);
  assert.equal(items[4].render().parentNode, body);
  items.slice(0, 4).forEach(item => { assert.equal(item.hooks.length, 1); item.hooks[0].onToggle(); });
  assert.equal(destinations[0], destinations[1]);
  assert.equal(destinations[2], destinations[3]);
  assert.notEqual(destinations[0], destinations[2]);
});

test('catalog metadata excludes full-page shading but retains passive badges', () => {
  const ast = require('@babel/parser').parse(fs.readFileSync(path.join(root, 'netflix.js'), 'utf8'));
  const names = new Set(['catalogActionSelector', 'catalogDecorationSelector', 'cloneCatalogMetadata']);
  const pieces = [];
  require('@babel/traverse').default(ast, {
    VariableDeclarator(p) { if (names.has(p.node.id.name)) pieces.push('var ' + require('@babel/generator').default(p.node).code + ';'); },
    FunctionDeclaration(p) { if (p.node.id.name === 'cloneCatalogMetadata') pieces.push(require('@babel/generator').default(p.node).code); }
  });
  const context = vm.createContext({});
  vm.runInContext(pieces.join('\n'), context);
  function node(className, children = []) {
    return {
      nodeType: 1, tagName: 'SPAN', attributes: [], classList: { remove() {} }, children,
      matches(selector) { return selector.split(',').includes('.' + className); },
      cloneNode() {
        const copy = node(className);
        copy.children = this.children.map(child => {
          const nested = child.cloneNode();
          nested.remove = () => { copy.children.splice(copy.children.indexOf(nested), 1); };
          return nested;
        });
        return copy;
      },
      querySelectorAll(selector) { return selector === '*' ? this.children : this.children.filter(child => child.matches(selector)); }
    };
  }
  for (const decoration of ['nflx-hero-gradient', 'nflx-detail-fixed-art', 'nflx-detail-banner']) {
    assert.equal(context.cloneCatalogMetadata(node(decoration)), null);
  }
  assert.ok(context.cloneCatalogMetadata(node('custom-rating-badge')));
  assert.equal(context.cloneCatalogMetadata(node('plugin-wrapper', [node('nflx-hero-gradient'), node('custom-rating-badge')])).children.length, 1);
});

test('DOM insertion respects Lampa single-child append override', () => {
  const ast = require('@babel/parser').parse(fs.readFileSync(path.join(root, 'netflix.js'), 'utf8'));
  const invalid = [];
  require('@babel/traverse').default(ast, {
    CallExpression({ node }) {
      if (node.callee.type === 'MemberExpression' && node.callee.property.name === 'append' && node.arguments.length > 1) invalid.push(node.loc.start.line);
    }
  });
  assert.deepEqual(invalid, [], 'Lampa replaces Element.append with a single-child API; extra arguments disappear');
});

test('restored bundle preserves public exports and supported initialization registrations', () => {
  const original = load('upstream/netflix.obfuscated.js', false);
  const restored = load('netflix.js', false);
  assert.deepEqual(Object.keys(restored.api), Object.keys(original.api));
  const behaviorRegistrations = calls => plain(calls.filter(call =>
    !['settings', 'param'].includes(call[0]) &&
    !(call[0] === 'template' && call[1] === 'nflx_style') &&
    !(call[0] === 'listener' && ['full', 'activity', 'state:changed'].includes(call[1])) &&
    !(call[0] === 'component' && ['netflix', 'netflix_genre'].includes(call[1]))
  )).map(call => {
    if (call[0] === 'language') { delete call[1].nflx_home; delete call[1].nflx_home_d; }
    return call;
  });
  assert.deepEqual(behaviorRegistrations(restored.calls), behaviorRegistrations(original.calls));
  assert.deepEqual(restored.calls.filter(call => call[0] === 'component'), [['component', 'netflix_detail']]);
  assert.deepEqual(restored.calls.filter(call => call[0] === 'settings').map(call => call[1].component), ['nflx_discovery', 'nflx_appearance']);
  assert.deepEqual(restored.calls.filter(call => call[0] === 'param').map(call => [call[1].component, call[1].param.name]), [
    ['nflx_discovery', 'nflx_discovery_viewed'],
    ['nflx_discovery', 'nflx_discovery_thrown'],
    ['nflx_discovery', 'nflx_discovery_rating'],
    ['nflx_discovery', 'nflx_discovery_year'],
    ['nflx_appearance', 'netflix_background_mode'],
    ['nflx_appearance', 'netflix_background_strength']
  ]);
  assert.equal(restored.calls.filter(call => call[0] === 'listener' && call[1] === 'activity').length, 3);
  assert.ok(restored.calls.some(call => call[0] === 'listener' && call[1] === 'full'));
  assert.equal(restored.calls.filter(call => call[0] === 'listener' && call[1] === 'state:changed').length, 1);
});

test('ordinary catalogue cards open the real full component for addon compatibility', () => {
  const { api, context } = load('netflix.js');
  let activity;
  context.Lampa.Activity = { push: object => { activity = object; } };
  api.openCard({ tmdb_id: 4610, title: 'Film', media_type: 'movie', provider: 'netflix' });
  assert.equal(activity.component, 'full');
  assert.equal(activity.id, 4610);
  assert.equal(activity.method, 'movie');
  assert.equal(activity.source, 'tmdb');
  api.openCard({ tmdb_id: 1396, title: 'Series', media_type: 'tv', provider: 'netflix' });
  assert.equal(activity.component, 'full');
  assert.equal(activity.method, 'tv');
  api.openCard({ tmdb_id: 1396, media_type: 'tv', seasons_grid: { aspect: 1.5 } });
  assert.equal(activity.component, 'netflix_detail');
});

test('metadata, episode selection and provider playback match upstream', () => {
  const original = load('upstream/netflix.obfuscated.js');
  const restored = load('netflix.js');
  for (const card of [{}, { provider: 'custom', source_id: 123 }, { netflix_id: '456' }, { media_type: 'tv', seasons: [{ season_number: 0 }, { season_number: 2 }, { season_number: 1 }] }]) {
    for (const method of ['providerOf', 'sourceIdOf', 'firstEpisode', 'defaultSeason']) {
      assert.equal(JSON.stringify(restored.api[method](card)), JSON.stringify(original.api[method](card)));
    }
  }
  for (const loaded of [original, restored]) {
    loaded.context.window.netflix_providers = [{ id: 'test', name: 'Test', base: 'https://example.test', play: card => loaded.calls.push(['play', card.source_id]) }];
    loaded.api.playCard({ provider: 'test', source_id: 'film' });
  }
  assert.deepEqual(plain(restored.calls), plain(original.calls));
  assert.deepEqual(plain(restored.calls.at(-1)), ['play', 'film']);
});

test('responsive layout keeps touch actions in bounds and hit testing follows wrapped rows', () => {
  const { api } = load('netflix.js');
  for (const [width, height, dpr] of [[320, 568, 1], [390, 844, 1], [780, 1688, 2], [844, 390, 1], [1920, 1080, 1], [3840, 2160, 2]]) {
    const geom = api.geometry(width, height, 16 * dpr, { dpr });
    assert.ok(geom.btnH >= 48 * dpr);
    assert.ok(geom.cardW < width - geom.pad * 2);
    assert.ok(api.heroLogoWidth(geom) <= width - geom.heroLeft * 2);
    const ctx = { measureText: text => ({ width: text.length * 8 * dpr }) };
    const renderer = new api.Renderer({ getContext: () => ctx }, geom, {});
    renderer.face = () => ({});
    const buttons = [{ id: 'play', text: 'Продолжить просмотр' }, { id: 'info', text: 'Подробнее о фильме' }, { id: 'trailer', text: 'Трейлер' }, { id: 'mute', icon: 'mute', text: '' }];
    renderer.sceneData.hero = { buttons };
    const faces = renderer.faces(buttons);
    for (let index = 0; index < faces.length; index++) {
      const face = faces[index];
      assert.ok(face.x >= geom.heroLeft);
      assert.ok(face.x + face.w <= width - geom.heroLeft);
      const y = geom.heroH - geom.heroBottom - geom.btnH + face.y + geom.btnH / 2;
      assert.equal(renderer.hitTest(face.x + face.w / 2, y).button, index);
      assert.ok(y > geom.headH, 'buttons remain below the header');
    }
    for (let index = 1; index < faces.length; index++) {
      const prev = faces[index - 1], next = faces[index];
      assert.ok(next.y >= prev.y + geom.btnH || next.x >= prev.x + prev.w);
    }
  }
});

test('series seasons precede episodes, preserve specials and retain playback payloads', () => {
  const { api } = load('netflix.js');
  const geom = api.geometry(390, 844, 16);
  const series = { media_type: 'tv', title: 'Series', seasons: [{ season_number: 3 }, { season_number: 0, name: 'Specials' }, { season_number: 1 }] };
  const episodes = [{ episode_number: 1, name: 'Opening', runtime: 42, overview: 'Episode synopsis' }];
  const scene = api.buildDetailScene(series, episodes, 0, geom);
  assert.equal(scene.hero.detail, true);
  assert.deepEqual(plain(scene.rows[0].cards.map(card => card.data.season_number)), [1, 3, 0]);
  assert.equal(scene.rows[0].cards[2].selected, true);
  assert.ok(scene.rows[0].pan > 0);
  assert.equal(scene.rows[1].style, 'episode');
  assert.equal(scene.rows[1].cards[0].watch.season, 0);
  assert.equal(scene.rows[1].cards[0].watch.episode, 1);
  assert.equal(scene.rows[1].cards[0].genre, 'Episode synopsis');
  assert.ok(!scene.hero.buttons.some(button => button.id === 'season'));
  assert.equal(api.buildDetailScene({ media_type: 'movie', title: 'Movie' }, null, undefined, geom).rows.length, 0);
  assert.ok(!api.buildDetailScene({ ...series, seasons_grid: { aspect: 1.5 } }, null, undefined, geom).rows.some(row => row.style === 'season-tabs'));
});

test('rapid season selection ignores an outdated response', () => {
  const { api } = load('netflix.js');
  const pending = [], applied = [];
  const detail = Object.create(api.CanvasDetail.prototype);
  detail.data = { media_type: 'tv', tmdb_id: 1396 };
  detail.network = { native: (url, success) => pending.push(success) };
  detail.setEpisodes = (episodes, season) => applied.push(season);
  detail.loadSeason(1);
  detail.loadSeason(2);
  pending[1]({ episodes: [] });
  pending[0]({ episodes: [] });
  assert.deepEqual(applied, [2]);
});

test('changing seasons replaces old episode rows and retains season focus', () => {
  const { api } = load('netflix.js');
  const geom = api.geometry(1920, 1080, 16);
  const data = { media_type: 'tv', title: 'Series', seasons: [{ season_number: 1 }, { season_number: 2 }] };
  const scene = api.buildDetailScene(data, [{ episode_number: 1 }], 1, geom);
  const detail = Object.create(api.CanvasDetail.prototype);
  Object.assign(detail, { data, geom, view: { scene: () => scene, heroCol: -1, row: 0, col: 1, releaseRows() {} },
    setButtons: () => {}, paintProgress: () => {}, moved: () => {} });
  detail.setEpisodes([{ episode_number: 3 }], 2);
  assert.deepEqual(plain(scene.rows.map(row => row.style)), ['season-tabs', 'episode']);
  assert.equal(scene.rows[1].cards[0].watch.season, 2);
  assert.equal(scene.rows[1].cards[0].watch.episode, 3);
  assert.equal(scene.rows[0].cards[1].selected, true);
  assert.equal(detail.view.row, 0);
  assert.equal(detail.view.heroCol, -1);
});

test('mobile hero contains the entire image and keeps text below it and above actions', () => {
  const { api } = load('netflix.js');
  for (const width of [320, 390, 700, 1920]) {
    const geom = api.geometry(width, 844, 16);
    const drawn = [], text = [];
    const ctx = { measureText: value => ({ width: value.length * 8 }), drawImage: (...args) => drawn.push(args), fillText: (value, x, y) => text.push({ value, x, y }) };
    const renderer = new api.Renderer({ getContext: () => ctx }, geom, {});
    renderer.face = () => ({});
    renderer.scoreLine = (context, scores, x, y) => context.fillText('IMDb 9.5', x, y);
    for (const image of [{ width: 1920, height: 1080 }, { width: 2400, height: 1000 }, { width: 600, height: 900 }]) {
      renderer.containedHeroImage(ctx, image, 0);
      const [source, x, y, w, h] = drawn.at(-1);
      assert.equal(source, image);
      assert.equal(drawn.at(-1).length, 5, 'draw the whole source image without a source crop rectangle');
      const top = geom.narrow ? geom.bannerTop : 0;
      const boxHeight = geom.narrow ? geom.bannerH : geom.heroH;
      assert.ok(x >= 0 && y >= top);
      assert.ok(x + w <= width + 0.001 && y + h <= top + boxHeight + 0.001);
      assert.ok(Math.abs(w / h - image.width / image.height) < 0.001);
    }
    if (!geom.narrow) continue;
    const hero = { title: 'A very long series title which wraps onto the next line', meta: '2026 · Drama · 5 seasons', scores: {}, overview: 'A long description of a film or series that should stay clear of all the action buttons.', buttons: [
      { id: 'play', text: 'Продолжить просмотр' }, { id: 'trailer', text: 'Трейлер' }, ...['info', 'check', 'react', 'mute'].map(icon => ({ icon, text: '' }))
    ] };
    renderer.mobileHeroStack(ctx, hero);
    const top = geom.heroH - geom.heroBottom - geom.btnH + renderer.faces(hero.buttons)[0].y;
    assert.ok(text.every(item => item.y > geom.bannerTop + geom.bannerH && item.y < top));
  }
});

test('native season screen preserves series metadata and handles unavailable ratings', () => {
  const source = fs.readFileSync(path.join(root, 'netflix.js'), 'utf8');
  const ast = require('@babel/parser').parse(source);
  let code;
  require('@babel/traverse').default(ast, { FunctionDeclaration(p) {
    if (p.node.id.name === 'seasonScreenModel') code = require('@babel/generator').default(p.node).code;
  } });
  const context = vm.createContext({Lampa:{Storage:{get:()=> 'ru'}}});
  vm.runInContext(code, context);
  const model = context.seasonScreenModel({
    name:'Сериал', first_air_date:'2024-01-01', vote_average:8.25, overview:'Описание',
    seasons:[{season_number:0},{season_number:1},{season_number:2}], genres:[{name:'Драма'}]
  });
  assert.equal(model.title, 'Сериал');
  assert.equal(model.meta, '2024 · TMDB 8.3 · Сезонов: 2 · Драма');
  assert.equal(model.overview, 'Описание');
  assert.equal(context.seasonScreenModel({vote_average:0}).meta, '');
  assert.equal(context.seasonScreenModel({}).title, '');
});

test('native episodes screen is enhanced rather than replaced', () => {
  const ast = require('@babel/parser').parse(fs.readFileSync(path.join(root, 'netflix.js'), 'utf8'));
  let code;
  require('@babel/traverse').default(ast, { FunctionDeclaration(p) {
    if (p.node.id.name === 'installNativeSeasonScreen') code = require('@babel/generator').default(p.node).code;
  } });
  const native = function(object){this.object=object;};
  let wrapped,received;
  const context=vm.createContext({
    Lampa:{Component:{get:name=>{assert.equal(name,'episodes');return native;},add:(name,fn)=>{assert.equal(name,'episodes');wrapped=fn;}}},
    decorateNativeSeasonScreen:(comp,object)=>{received=object;return comp;}
  });
  vm.runInContext(code,context);
  context.installNativeSeasonScreen();
  const object={card:{id:84773},season:2};
  const instance=new wrapped(object);
  assert.ok(instance instanceof native);
  assert.equal(instance.object,object);
  assert.equal(received,object);
});


test('native layout and CSS share responsive metrics and navigation contract', () => {
  const source = fs.readFileSync(path.join(root, 'netflix.js'), 'utf8');
  const ast = require('@babel/parser').parse(source);
  const generate = require('@babel/generator').default;
  const declarations = [], functions = [];
  const vars = new Set(['designMetrics']);
  const names = new Set(['designScaleCss', 'designNavigationIsSide', 'catalogLogicalScale', 'designViewport', 'designSystemTokens', 'designSystemPrimitives', 'designComponentGroups', 'designStateSelectors']);
  require('@babel/traverse').default(ast, {
    VariableDeclarator(p) {
      if (vars.has(p.node.id.name)) declarations.push('var ' + generate(p.node).code + ';');
    },
    FunctionDeclaration(p) {
      if (names.has(p.node.id.name)) functions.push(generate(p.node).code);
    }
  });
  const context = vm.createContext({});
  vm.runInContext(declarations.concat(functions).join('\n'), context);
  assert.equal(context.designScaleCss(), 'max(.85px,min(.104166667vw,.185185185vh))');
  const css = context.designSystemTokens().concat(context.designSystemPrimitives()).join('');
  assert.ok(!css.includes('@media(max-width:'));
  assert.ok(!css.includes('orientation:landscape'));
  for (const [width, height, scale, side, available] of [
    [960, 540, 1, true, 480], [1280, 720, 4/3, true, 660],
    [1366, 768, 768/540, false, 658], [1920, 1080, 2, false, 970],
    [2560, 1440, 8/3, false, 1330], [3840, 2160, 4, false, 2050]
  ]) {
    const view = context.designViewport(width, height, 60, 50);
    assert.ok(Math.abs(view.dp - scale) < 1e-10);
    assert.equal(context.designNavigationIsSide(width, height), side);
    assert.equal(view.bottom, side ? 0 : 50);
    assert.equal(view.available, available);
  }
  assert.equal(context.designViewport(390, 20, 60, 50).available, 1);
});

test('legacy telemetry remains inert even with a saved upstream opt-in', () => {
  const { api, context } = load('netflix.js');
  context.Lampa.Storage.get = () => 'on';
  context.window.netflix_providers = [{ id: 'classics', name: 'Classics', base: 'https://example.test' }];
  context.XMLHttpRequest = function () { assert.fail('upstream telemetry attempted a request'); };
  context.setInterval = () => assert.fail('upstream telemetry scheduled a timer');
  assert.equal(api.withUsage('https://example.test/path?x=1', 'classics'), 'https://example.test/path?x=1');
  api.pingUsage();
});

test('ambient palette uses hero artwork and never a fallback poster', () => {
  const ast = require('@babel/parser').parse(fs.readFileSync(path.join(root, 'netflix.js'), 'utf8'));
  const names = new Set(['ambientHeroImage','heroArtworkCandidates']);
  const functions = [];
  require('@babel/traverse').default(ast, {
    FunctionDeclaration(p) {
      if (names.has(p.node.id.name)) functions.push(require('@babel/generator').default(p.node).code);
    }
  });
  const context = vm.createContext({Lampa:{Api:{img:(p,size)=>size+p}}});
  vm.runInContext(functions.join('\n'), context);
  const backdrop = {src:'hero.jpg'}, poster = {src:'poster.jpg'};
  assert.equal(context.ambientHeroImage(backdrop,false), backdrop);
  assert.equal(context.ambientHeroImage(poster,true), null);
  assert.equal(context.ambientHeroImage(null,false), null);
  const candidates = context.heroArtworkCandidates({backdrop_path:'/hero.jpg',poster_path:'/poster.jpg'});
  assert.equal(candidates[0].poster,false);
  assert.equal(candidates.at(-1).poster,true);
});
