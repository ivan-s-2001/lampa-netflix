// Download public sources for inspection. Never executes downloaded plugins.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const urls = [
  ['online-mod', 'https://nb557.github.io/plugins/online_mod.js'],
  ['free', 'https://nb557.github.io/plugins/free.js'],
  ['cinema', 'https://bylampa.github.io/cinema.js'],
  ['synology', 'https://and7ey.github.io/lampa/synology_nas.js'],
  ['torrent-download', 'https://lampame.github.io/main/td.js'],
  ['ts-preload', 'https://plugin.rootu.top/ts-preload.js'],
  ['trailers', 'https://plugin.rootu.top/trailers.js'],
  ['cub-rating', 'https://plugin.rootu.top/cub-rating.js'],
  ['tmdb-proxy', 'https://plugin.rootu.top/tmdb.js'],
  ['rutube', 'https://tvigl.github.io/plugins/rutube.js'],
  ['rootu-rutube', 'https://plugin.rootu.top/rutube.js'],
  ['youtube', 'https://raw.githubusercontent.com/levende/lampa-plugins/master/youtube.js'],
  ['torrent-manager-source', 'https://lampame.github.io/main/torrentmanager/torrentmanager.js'],
  ['trakt-source', 'https://lampame.github.io/main/TraktTV/TraktTV.js'],
  ['rating-omdb', 'https://tvigl.github.io/plugins/rating_omdb.js'],
  ['maxsm-ratings', 'https://tvigl.github.io/plugins/maxsm_ratings.js'],
  ['rating', 'https://nb557.github.io/plugins/rating.js'],
  ['card-buttons-editor', 'https://bylampa.github.io/card_buttons_editor.js'],
  ['logo', 'https://lampaplugins.github.io/store/logo.js'],
  ['seasons-episodes', 'https://bylampa.github.io/seas_and_eps.js'],
  ['color-vote', 'https://bylampa.github.io/color_vote.js'],
  ['interface', 'https://bylampa.github.io/interface.js'],
  ['collections', 'https://cub.red/plugin/collections'],
  ['trakt', 'https://lampame.github.io/main/trakttv.js'],
  ['ts-bridge', 'https://zgoly.github.io/lampa-plugins/ts-bridge.js']
];
const dir = path.resolve(__dirname, '../.plugin-audit');
fs.mkdirSync(dir, { recursive: true });
const findings = [];
async function worker() {
  while (urls.length) {
    const [id, url] = urls.shift();
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
      const source = await response.text();
      const entry = { id, url, finalUrl: response.url, status: response.status, bytes: Buffer.byteLength(source) };
      if (response.ok && !/^\s*(<!doctype|<html)/i.test(source)) {
        fs.writeFileSync(path.join(dir, id + '.js'), source);
        entry.sha256 = crypto.createHash('sha256').update(source).digest('hex');
        entry.signals = ['complite', 'full-start__button', 'buttons--container', 'full-start-new', 'Activity.active', 'hover:enter', 'MutationObserver', 'Component.add', 'Template.add', 'Player.listener'].filter(token => source.includes(token));
      }
      findings.push(entry);
    } catch (error) { findings.push({ id, url, error: error.message }); }
  }
}
Promise.all([worker(), worker(), worker(), worker()]).then(() => {
  findings.sort((a, b) => a.id.localeCompare(b.id));
  fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify(findings, null, 2));
  console.log(JSON.stringify(findings.map(({ id, status, bytes, signals, error }) => ({ id, status, bytes, signals, error })), null, 2));
});
