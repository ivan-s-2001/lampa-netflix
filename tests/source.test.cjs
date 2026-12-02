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

test('restored bundle preserves public exports and supported initialization registrations', () => {
  const original = load('upstream/netflix.obfuscated.js', false);
  const restored = load('netflix.js', false);
  assert.deepEqual(Object.keys(restored.api), Object.keys(original.api));
  const behaviorRegistrations = calls => plain(calls.filter(call => !(call[0] === 'template' && call[1] === 'nflx_style') && !(call[0] === 'listener' && ['full', 'activity'].includes(call[1])) && !(call[0] === 'component' && ['netflix', 'netflix_genre'].includes(call[1])) && !(call[0] === 'param' && call[1].param.name === 'netflix_home'))).map(call => {
    if (call[0] === 'settings') delete call[1].icon;
    if (call[0] === 'language') { delete call[1].nflx_home; delete call[1].nflx_home_d; }
    if (call[0] === 'param' && call[1].param.name === 'netflix_card_radius') delete call[1].param.default;
    return call;
  });
  assert.deepEqual(behaviorRegistrations(restored.calls), behaviorRegistrations(original.calls));
  assert.deepEqual(restored.calls.filter(call => call[0] === 'component'), [['component', 'netflix_detail']]);
  assert.ok(!restored.calls.some(call => call[0] === 'param' && call[1].param.name === 'netflix_home'));
  assert.equal(restored.calls.filter(call => call[0] === 'listener' && call[1] === 'activity').length, 1);
  assert.ok(restored.calls.some(call => call[0] === 'listener' && call[1] === 'full'));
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
