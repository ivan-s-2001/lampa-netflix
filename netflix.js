// GENERATED from src/bundle-order.json; edit src/, then run npm run build.
/* lampa-netflix: restored readable source. Upstream: https://github.com/adambenhassen/lampa-netflix */
'use strict';

(function () {
  var a = {
    en: true,
    uk: true,
    ru: true,
    fr: true
  };
  // One source of truth for the native DOM layout and its CSS media queries.
  // The navigation breakpoint is Lampa's own contract, not the phone scale.
  var designMetrics = {
    logicalWidth: 960, logicalHeight: 540, minScale: .85,
    phoneWidth: 760, landscapeWidth: 1000, landscapeHeight: 500,
    navigationSideHeight: 768
  };
  var designMedia = {
    phone: "@media(max-width:"+designMetrics.phoneWidth+"px)",
    landscape: "@media(max-height:"+designMetrics.landscapeHeight+"px) and (orientation:landscape) and (max-width:"+designMetrics.landscapeWidth+"px)"
  };
  function designScaleCss(){
    function decimal(value){return String(value).replace(/^0\./,".");}
    return "max("+decimal(designMetrics.minScale)+"px,min("+decimal((100/designMetrics.logicalWidth).toFixed(9))+"vw,"+decimal((100/designMetrics.logicalHeight).toFixed(9))+"vh))";
  }
  function designNavigationIsSide(width,height){
    return width>height && height<designMetrics.navigationSideHeight;
  }
  function tr(cZ) {
    var d0 = Lampa.Storage.get("language", "en");
    return Lampa.Lang.translate(cZ, a[d0] ? d0 : "en");
  }
  function geometry(cZ, d0, d1, d2) {
    var d3 = cZ <= 700 * (d2 && d2.dpr || 1),
      d4 = d0 < 42 * d1,
      d5 = d2 && d2.rowGap !== void 0 && d2.rowGap >= 0 ? d2.rowGap : 0.8,
      d6 = d2 && d2.radius !== void 0 && d2.radius >= 0 ? d2.radius : 0.6,
      d7 = Math.round(d3 ? Math.min(cZ * 0.72, 21 * d1) : 18 * d1),
      d8 = Math.round((d3 ? 9 : 11) * d1),
      d9 = Math.round((d3 ? 16 : 19) * d1),
      da = Math.round(1.35 * d1),
      db = Math.round(1.15 * d1),
      dc = Math.round(0.95 * d1),
      dd = Math.round(db * 1.25),
      df = 2,
      dg = Math.round(dc * 1.2),
      dh = {
        w: cZ,
        h: d0,
        em: d1,
        narrow: d3,
        bannerH: Math.round(cZ * 9 / 16),
        bannerTop: Math.round(3 * d1),
        short: d4,
        cardText: !(d2 && d2.cardText === false),
        pad: Math.round((d3 ? 1.15 : 2.5) * d1),
        gap: Math.round(0.85 * d1),
        topGap: Math.round((d3 ? 1 : 0.8) * d1),
        radius: Math.round(d6 * d1),
        cardW: d7,
        topW: d8,
        epW: d9,
        titleSize: da,
        metaSize: db,
        metaYearSize: dc,
        metaX: Math.round(0.35 * d1),
        rowGap: Math.round(d5 * d1),
        fadeH: Math.round(3 * d1),
        heroH: d3 ? Math.round(cZ * 9 / 16 + 21 * d1) : d4 ? Math.round(d0 * 0.96) : Math.max(Math.round(d0 * 0.62), Math.round(24 * d1)),
        heroOverlap: Math.round((d4 || d3 ? 0 : 2) * d1),
        heroLeft: Math.round((d3 ? 1.15 : 2.5) * d1),
        heroBottom: Math.round((d3 ? 1 : d4 ? 1.5 : 4) * d1),
        btnH: Math.max(Math.round(3 * d1), Math.round(48 * (d2 && d2.dpr || 1))),
        btnGap: Math.round(0.6 * d1),
        btnPadX: Math.round((d3 ? 0.9 : 1.5) * d1),
        btnSize: Math.round(1 * d1),
        cardH: Math.round(d7 * 9 / 16),
        topH: Math.round(d8 * 3 / 2),
        epH: Math.round(d9 * 9 / 16),
        titleH: Math.round(da * 1.2 + 1.05 * d1),
        metaLine: dd,
        metaLines: df,
        metaSubLine: dg,
        metaH: Math.round(0.9 * d1) + df * dd + 2 * dg,
        tileW: Math.round((d3 ? 12 : 20) * d1),
        tileH: Math.round(6 * d1),
        stripW: Math.round(7 * d1),
        stripH: Math.round(2.4 * d1),
        headH: Math.round(4.8 * d1),
        cardHeight: function (di) {
          if (di === "season-tabs") return dh.btnH;
          return di === "top10" || di === "person" || di === "grid" ? dh.topH : di === "episode" ? dh.epH : di === "tile" ? dh.tileH : di === "providers" ? dh.stripH : dh.cardH;
        },
        cardWidth: function (di) {
          if (di === "season-tabs") return Math.round(9 * d1);
          return di === "top10" || di === "person" || di === "grid" ? dh.topW : di === "episode" ? dh.epW : di === "tile" ? dh.tileW : di === "providers" ? dh.stripW : dh.cardW;
        },
        cardGap: function (di) {
          return di === "top10" || di === "person" || di === "grid" ? dh.topGap : di === "providers" ? Math.round(0.5 * d1) : dh.gap;
        },
        pitch: function (di) {
          return dh.cardHeight(di) + dh.titleH + a9({
            style: di
          }, dh) + dh.rowGap;
        }
      };
    return dh;
  }
  function homeButtons(cZ, d0, d1) {
    var d2 = [{
      id: "play",
      text: t(d0)
    }, {
      id: "info",
      text: "\u24D8\uFE0E  " + tr("nflx_more_info")
    }];
    return d1 !== false && d2.push({
      id: "trailer",
      text: tr("nflx_trailer")
    }), d2.push({
      id: "mute",
      text: "",
      icon: cZ ? "mute" : "sound"
    }), d2;
  }
  var f = {
    SERIES: "nflx_kind_series",
    "LIMITED SERIES": "nflx_kind_limited",
    FILM: "nflx_kind_film",
    DOCUMENTARY: "nflx_kind_doc"
  };
  function g(cZ) {
    return f[cZ] ? tr(f[cZ]) : cZ;
  }
  function heroFrom(cZ, d0) {
    return {
      art: cZ.hero || cZ.backdrop || cZ.boxart || cZ.poster || null,
      logo: cZ.logo || null,
      title: cZ.title || "",
      overview: cZ.overview || "",
      type: cZ.original && (!cZ.provider || cZ.provider === "netflix") ? g(cZ.kind || (cZ.media_type === "tv" ? "SERIES" : "FILM")) : null,
      rating: cZ.rating || null,
      tagline: cZ.taglines && cZ.taglines[0] || null,
      scores: null,
      reactions: null,
      meta: null,
      people: [],
      buttons: d0 || homeButtons(false),
      focus: cZ.focus && cZ.focus.hero || null,
      data: cZ
    };
  }
  function bareArt(cZ) {
    return cZ ? cZ.indexOf("image.tmdb.org/") >= 0 ? true : /^\/img\/(?:fit\/\d+|w\d+|original)\/(?!nfx-)[^/]+$/.test(cZ.split("?")[0]) : false;
  }
  function blurOf(cZ, d0) {
    var d1 = cZ.blur;
    return !d1 || !d0 ? null : (d0 === cZ.hero ? d1.hero : d0 === cZ.backdrop ? d1.backdrop : d0 === cZ.boxart ? d1.boxart : d0 === cZ.poster ? d1.poster : null) || null;
  }
  var HERO_LOW = 320;
  function swipeQualifies(cZ, d0, d1) {
    return Math.abs(cZ) >= 3 * d1 || Math.abs(d0) > 0.3;
  }
  var o = 96;
  function heroLogoWidth(cZ) {
    return Math.round(Math.min(20 * cZ.em, cZ.w - cZ.heroLeft * 2));
  }
  function cardLogoWidth(cZ, d0) {
    return Math.round(cZ * (d0 === "top10" ? 0.7 : 0.55));
  }
  function detailHero(cZ, d0) {
    var d1 = heroFrom(cZ, detailButtons(cZ, d0)),
      d2 = cZ.media_type === "tv",
      d3 = cZ.ratings,
      d4 = {
        tmdb: cZ.vote ? cZ.vote : null,
        imdb: d3 ? d3.imdb : null,
        tomatometer: d3 ? d3.tomatometer : null,
        audience: d3 ? d3.audience : null
      };
    d1.detail = true;
    d1.scores = d4.tmdb !== null || d4.imdb !== null || d4.tomatometer !== null || d4.audience !== null ? d4 : null;
    var d5 = [];
    cZ.year && d5.push(String(cZ.year)), d2 && cZ.seasons && cZ.seasons.length ? d5.push(cZ.seasons_label || cZ.seasons.length + " " + tr(cZ.seasons.length === 1 ? "nflx_season_one" : "nflx_season_many")) : cZ.runtime && d5.push(cZ.runtime + " " + tr("nflx_min")), cZ.genres && cZ.genres.length && d5.push(cZ.genres.slice(0, 3).join(", ")), d1.meta = d5.join(" \u2022 ") || null;
    var d6 = function (d7, d8) {
      d8 && d8.length && d1.people.push({
        label: d7 + ": ",
        names: d8.slice(0, 4).join(", ")
      });
    };
    return d6(tr("nflx_produced"), cZ.producers), d6(tr("nflx_starring"), cZ.cast), d6(tr(d2 ? "nflx_created" : "nflx_directed"), d2 ? cZ.creators : cZ.directors), d6(tr(d2 ? "nflx_show_is" : "nflx_film_is"), cZ.tags), d1;
  }
  function s(cZ) {
    return cZ.youtube_trailer ? "youtube" : cZ.trailer ? "trailer" : cZ.clips && cZ.clips.length || cZ.promo ? "clips" : null;
  }
  function t(cZ) {
    return "\u25B6\uFE0E  " + (cZ ? tr("nflx_continue") + (cZ.label ? " \xB7 " + cZ.label : "") : tr("nflx_play"));
  }
  function detailButtons(cZ, d0, d1) {
    var d2 = [{
        id: "play",
        text: t(d1 && d1.watched)
      }],
      d3 = s(cZ);
    return d3 && d2.push({
      id: "trailer",
      text: tr(d3 === "clips" ? "nflx_clips" : "nflx_trailer")
    }), d2.push({
      id: "full",
      text: "",
      icon: "info"
    }), d1 && d1.seen !== void 0 && d2.push({
      id: "watched",
      text: "",
      icon: d1.seen ? "checked" : "check"
    }), d1 && d1.reactions && d2.push({
      id: "react",
      text: "",
      icon: "react"
    }), d1 && d1.muted !== void 0 && d2.push({
      id: "mute",
      text: "",
      icon: d1.muted ? "mute" : "sound"
    }), d2;
  }
  var ALL_TAB = "all",
    ALL_TAB_SHOWN = true,
    STRIP_HINT = false,
    HINT_BOB_MS = 12000,
    A = 1100;
  function stripHint(cZ, d0, d1, d2) {
    if (!STRIP_HINT || d2) return null;
    var d3 = cZ.rows[0];
    if (!d3 || d3.style !== "providers") return null;
    var d4 = d1 < HINT_BOB_MS,
      d5 = d4 ? 0.5 + 0.5 * Math.sin(2 * Math.PI * d1 / A) : 0,
      d6 = d3.y + rowTitleH(d3, d0),
      d7 = d3.cards[d3.cards.length - 1];
    return {
      right: d3.cards[0].x - Math.round(0.6 * d0.em),
      top: d6,
      h: d3.cardH,
      text: tr("nflx_tabs_hint"),
      pulse: d5,
      ring: d4 && d7 ? {
        x: d7.x,
        y: d6,
        w: d3.cardW,
        h: d3.cardH
      } : null
    };
  }
  function providerRow(cZ, d0, d1, d2) {
    for (var d3 = d1.cardGap("providers"), d4 = {
        id: ALL_TAB,
        name: tr("nflx_all"),
        color: "#ffffff",
        logo: ""
      }, d5 = (ALL_TAB_SHOWN ? [d4] : []).concat(cZ), d6 = 0, d7 = 0; d7 < d5.length; d7++) d6 = Math.max(d6, d5[d7].name.length);
    var d8 = d2 ? d1.cardHeight("providers") : Math.max(d1.cardWidth("providers"), Math.round((0.85 * d6 + 2) * d1.em)),
      d9 = d1.w - 2 * d1.pad - (d5.length - 1) * d3;
    d8 * d5.length > d9 && (d8 = Math.max(1, Math.floor(d9 / d5.length)));
    for (var da = [], db = Math.max(d1.pad, d1.w - d1.pad - d5.length * (d8 + d3) + d3), d7 = 0; d7 < d5.length; d7++) {
      var dc = d5[d7];
      da.push({
        art: null,
        logo: null,
        title: dc.name,
        year: null,
        genre: "",
        rating: null,
        rank: null,
        progress: null,
        progressLabel: null,
        plate: dc.name,
        brand: dc.color,
        active: dc.id === d0,
        focus: null,
        data: {
          provider_tab: dc.id,
          title: dc.name,
          logo: dc.logo || void 0
        },
        x: db + d7 * (d8 + d3)
      });
    }
    var dd = a3("", "providers", da, d8, d3, d1);
    return dd.id = "providers", dd;
  }
  function heroRowIndex(cZ) {
    return cZ.rows.length && cZ.rows[0].style === "providers" ? 1 : 0;
  }
  function buildScene(cZ, d0, d1) {
    var d2 = {
      hero: null,
      rows: [],
      height: 0
    };
    cZ.billboard && (d2.hero = heroFrom(cZ.billboard)), d1 && d2.rows.push(providerRow(d1.list, d1.active, d0, d1.icons));
    for (var d3 = cZ.rows || [], d4 = 0; d4 < d3.length; d4++) {
      var d5 = d3[d4],
        d6 = d5.items || [];
      if (d6.length) {
        for (var d7 = payloadRows(d5, d0), d8 = 0; d8 < d7.length; d8++) d2.rows.push(d7[d8]);
      }
    }
    return layoutRows(d2, d0), d2;
  }
  function buildDetailScene(cZ, d0, d1, d2, d3) {
    var d4 = {
      hero: detailHero(cZ, d1),
      rows: [],
      height: 0
    };
    var tabs = seasonTabsRow(cZ, d1, d2);
    if (tabs) d4.rows.push(tabs);
    if (d0 && d0.length) {
      for (var d5 = episodeRows(d0, cZ, d2, d1), d6 = 0; d6 < d5.length; d6++) d4.rows.push(d5[d6]);
    } else d3 && d3.episodes && d4.rows.push(skeletonRow(tr("nflx_episodes"), "episode", d2));
    if (cZ.seasons_grid && cZ.seasons && cZ.seasons.length) {
      for (var d7 = seasonRows(cZ.seasons, cZ.seasons_grid, tr("nflx_seasons"), d2), d6 = 0; d6 < d7.length; d6++) d4.rows.push(d7[d6]);
    }
    return cZ.similar && cZ.similar.length ? d4.rows.push(payloadRow(null, tr("nflx_more_like"), "standard", cZ.similar, d2)) : d3 && d3.similar && d4.rows.push(skeletonRow(tr("nflx_more_like"), "standard", d2)), cZ.people && cZ.people.length && d4.rows.push(personRow(cZ.people, d2)), layoutRows(d4, d2), d4;
  }
  function seasonTabsRow(data, selected, geom) {
    if (data.media_type !== "tv" || data.seasons_grid || !data.seasons || !data.seasons.length) return null;
    var seasons = data.seasons.slice().sort(function (a, b) {
      return (a.season_number === 0 ? Infinity : a.season_number) - (b.season_number === 0 ? Infinity : b.season_number);
    });
    var active = selected === void 0 ? defaultSeason(data) : selected;
    var width = geom.cardWidth("season-tabs"), gap = geom.cardGap("season-tabs");
    var cards = seasons.map(function (season, index) {
      var label = season.name && !/^season\s+\d+$/i.test(season.name) ? season.name : tr("nflx_season") + " " + season.season_number;
      return { title: label, plate: label, selected: season.season_number === active,
        data: { season_number: season.season_number }, x: geom.pad + index * (width + gap) };
    });
    var row = a3(tr("nflx_seasons"), "season-tabs", cards, width, gap, geom);
    row.id = "season-tabs";
    row.noText = true;
    row.focus = Math.max(0, seasons.map(function (season) { return season.season_number; }).indexOf(active));
    // Keep the selected season visible when many seasons extend beyond the viewport.
    row.pan = Math.max(0, Math.min(cards[row.focus].x - geom.pad, row.width - geom.w));
    return row;
  }
  function M(cZ) {
    return typeof cZ == "number" && cZ > 0 && isFinite(cZ) ? cZ : 0;
  }
  function episodeRows(cZ, d0, d1, d2, d3) {
    var d4 = episodeRow(cZ, d0, d1, d2);
    d2 !== void 0 && (d4.title = tr("nflx_episodes") + " \u00b7 " + seasonTitle(d0, d2, d3));
    var d5 = d0.episodes_grid;
    if (!d5) return [d4];
    d4.id = "episodes";
    var d6 = M(d5.aspect);
    d6 && (d4.cardW = d1.cardWidth("grid"), d4.cardH = Math.round(d4.cardW * d6));
    var d7 = wrapRow(d4, d1, d6 ? d1.cardGap("grid") : void 0);
    if (d5.notext === true) {
      for (var d8 = 0; d8 < d7.length; d8++) d7[d8].noText = true;
    }
    return d7;
  }
  function seasonTitle(cZ, d0, d1) {
    var d2 = (cZ.seasons || []).filter(function (d3) {
      return d3.season_number === d0;
    })[0];
    var title = d1 || d2 && d2.name;
    return title && !/^season\s+\d+$/i.test(title) ? title : tr("nflx_season") + " " + d0;
  }
  function seasonRows(cZ, d0, d1, d2) {
    for (var d3 = [], d4 = 0; d4 < cZ.length; d4++) {
      var d5 = cZ[d4];
      d3.push({
        title: d5.name || "",
        poster: d5.poster || null,
        season_number: d5.season_number
      });
    }
    return payloadRows({
      id: "seasons",
      title: d1,
      style: "grid",
      aspect: d0.aspect,
      notext: d0.notext,
      items: d3
    }, d2);
  }
  function defaultSeason(cZ) {
    if (cZ.first_season) return cZ.first_season.season_number;
    for (var d0 = cZ.seasons || [], d1 = 0; d1 < d0.length; d1++) if (d0[d1].season_number > 0) return d0[d1].season_number;
    return d0.length ? d0[0].season_number : void 0;
  }
  function personRow(cZ, d0) {
    for (var d1 = d0.cardWidth("person"), d2 = d0.cardGap("person"), d3 = [], d4 = 0; d4 < cZ.length; d4++) {
      var d5 = cZ[d4];
      d3.push({
        art: d5.photo || null,
        blur: d5.blur || null,
        logo: null,
        title: d5.name,
        year: null,
        genre: d5.character,
        rating: null,
        rank: null,
        progress: null,
        progressLabel: null,
        plate: null,
        focus: {
          x: 0.5,
          y: 0.25
        },
        data: {
          person: d5,
          title: d5.name
        },
        x: d0.pad + d4 * (d1 + d2)
      });
    }
    return a3(tr("nflx_cast"), "person", d3, d1, d2, d0);
  }
  function episodeRow(cZ, d0, d1, d2) {
    for (var d3 = d1.cardWidth("episode"), d4 = d1.cardGap("episode"), d5 = [], d6 = cZ.map(function (da) {
        return {
          number: da.episode_number,
          name: da.name || ""
        };
      }), d7 = 0; d7 < cZ.length; d7++) {
      var d8 = cZ[d7],
        d9 = d2 !== void 0 ? {
          season: d2,
          episode: d8.episode_number,
          title: d8.episode_number + ". " + (d8.name || ""),
          episodes: d6
        } : void 0;
      d5.push({
        art: d8.still || null,
        blur: d8.blur || null,
        logo: null,
        title: d8.episode_number + ". " + (d8.name || ""),
        year: d8.runtime ? d8.runtime + " " + tr("nflx_min") : null,
        genre: d8.overview || "",
        rating: null,
        rank: d8.episode_number || null,
        progress: null,
        progressLabel: null,
        plate: null,
        focus: null,
        data: d0,
        watch: d9,
        x: d1.pad + d7 * (d3 + d4)
      });
    }
    return a3(tr("nflx_episodes"), "episode", d5, d3, d4, d1);
  }
  function skeletonRow(cZ, d0, d1) {
    d0 === "standard" && d1.narrow && (d0 = "top10");
    for (var d2 = d1.cardWidth(d0), d3 = d1.cardGap(d0), d4 = Math.ceil(d1.w / (d2 + d3)) + 1, d5 = [], d6 = 0; d6 < d4; d6++) d5.push({
      art: null,
      logo: null,
      title: "",
      year: null,
      genre: "",
      rating: null,
      rank: null,
      progress: null,
      progressLabel: null,
      plate: null,
      focus: null,
      data: {},
      x: d1.pad + d6 * (d2 + d3)
    });
    var d7 = a3(cZ, d0, d5, d2, d3, d1);
    return d7.skeleton = true, d7;
  }
  function payloadRow(cZ, d0, d1, d2, d3) {
    d1 === "standard" && (d1 = "top10");
    for (var d4 = d1 === "top10", d5 = d3.cardWidth(d1), d6 = d3.cardGap(d1), d7 = [], d8 = 0; d8 < d2.length; d8++) {
      var d9 = d2[d8],
        da = d4 ? d9.poster || d9.boxart || d9.backdrop || null : d9.backdrop || d9.boxart || d9.poster || null;
      d7.push({
        art: da,
        blur: blurOf(d9, da),
        logo: d4 && !d9.poster_logo ? null : d9.logo || null,
        title: d9.title || "",
        year: d9.year || null,
        genre: (d9.genres || []).slice(0, 2).join(" \u2022 "),
        rating: d9.rating || null,
        rank: d4 && d9.rank ? d9.rank : null,
        progress: typeof d9.progress == "number" && d9.progress > 0 ? Math.min(100, d9.progress) : null,
        progressLabel: d9.progress_label || null,
        plate: null,
        focus: d9.focus && (d4 ? d9.focus.poster : d9.focus.backdrop) || null,
        data: d9,
        x: d3.pad + d8 * (d5 + d6)
      });
    }
    var db = a3(d0, d1, d7, d5, d6, d3);
    return cZ && (db.id = cZ), db;
  }
  function a3(cZ, d0, d1, d2, d3, d4) {
    return {
      title: cZ,
      style: d0,
      cardW: d2,
      cardH: d4.cardHeight(d0),
      y: 0,
      pan: 0,
      focus: 0,
      width: d4.pad * 2 + d1.length * (d2 + d3) - d3,
      cards: d1
    };
  }
  function insertAt(cZ) {
    var d0 = heroRowIndex(cZ),
      d1 = cZ.rows.length > d0 ? cZ.rows[d0].id : "";
    return d1 === "trending" || d1 === "all-watching-now" || d1 === "all-trending" ? d0 + 1 : d0;
  }
  function insertRow(cZ, d0, d1, d2) {
    var d3 = cZ.rows[d0],
      d4 = d3 ? d3.y : cZ.height;
    return cZ.rows.splice(d0, 0, d1), layoutRows(cZ, d2), (d3 ? d3.y : cZ.height) - d4;
  }
  function rowTitleH(cZ, d0) {
    return (cZ.style === "grid" || cZ.wrapped) && !cZ.title || cZ.style === "providers" ? 0 : d0.titleH;
  }
  function rowMetaH(cZ, d0) {
    return a9(cZ, d0);
  }
  function rowShowsText(cZ, d0) {
    return !cZ.noText && (d0.cardText || cZ.style === "episode" || cZ.style === "person");
  }
  function a9(cZ, d0) {
    return cZ.style === "tile" || cZ.style === "providers" || cZ.style === "season-tabs" ? 0 : rowShowsText(cZ, d0) ? d0.metaH : Math.round(0.9 * d0.em);
  }
  function rowPitch(cZ, d0) {
    return rowTitleH(cZ, d0) + cZ.cardH + rowMetaH(cZ, d0) + d0.rowGap;
  }
  function layoutRows(cZ, d0) {
    for (var d1 = cZ.hero ? d0.heroH - d0.heroOverlap : d0.headH, d2 = 0; d2 < cZ.rows.length; d2++) {
      if (d2 === 0 && cZ.hero && cZ.rows[0].style === "providers") {
        if (d0.narrow) {
          cZ.rows[0].y = d1, d1 += rowPitch(cZ.rows[0], d0);
        } else cZ.rows[0].y = d0.headH;
        continue;
      }
      cZ.rows[d2].y = d1, d1 += rowPitch(cZ.rows[d2], d0);
    }
    cZ.height = d1 + d0.rowGap + (d0.narrow ? Math.round(8 * d0.em) : 0);
  }
  function buildGridScene(cZ, d0, d1, d2) {
    var d3 = M(d2),
      d4 = d3 > 0 && d3 < 1,
      d5 = d4 ? aj("grid", cZ, d0, d1, ag(d1.cardWidth("grid"), d1.cardGap("grid"), d1)) : aj("grid", cZ, d0, d1);
    if (d3) {
      for (var d6 = 0; d6 < d5.length; d6++) d5[d6].cardH = Math.round(d5[d6].cardW * d3);
    }
    var d7 = {
      hero: null,
      rows: d5,
      height: 0
    };
    return layoutRows(d7, d1), d7;
  }
  function payloadRows(cZ, d0) {
    var d1 = af(cZ, d0);
    if (cZ.notext === true) {
      for (var d2 = 0; d2 < d1.length; d2++) d1[d2].noText = true;
    }
    return d1;
  }
  function af(cZ, d0) {
    var d1 = cZ.items || [];
    if (cZ.style === "genres") {
      var d2 = tileRow(d1.map(function (d7) {
        return {
          id: d7.genre_id || "",
          title: d7.title || ""
        };
      }), d0);
      return d2.title = cZ.title || d2.title, cZ.id && (d2.id = cZ.id), [d2];
    }
    if (cZ.style !== "grid") return [payloadRow(cZ.id || null, cZ.title || "", cZ.style || "standard", d1, d0)];
    for (var d3 = aj(cZ.id || "grid", cZ.title || "", d1, d0), d4 = M(cZ.aspect), d5 = d4 && d3.length ? Math.round(d3[0].cardW * d4) : 0, d6 = 0; d6 < d3.length; d6++) d6 && (d3[d6].id = d3[0].id + "-" + d6), d5 && (d3[d6].cardH = d5);
    return d3;
  }
  function ag(cZ, d0, d1) {
    var d2 = d1.w - 2 * d1.pad,
      d3 = Math.max(1, Math.floor((d2 + d0) / (cZ + d0)));
    return Math.floor((d2 - d0 * (d3 - 1)) / d3);
  }
  function ah(cZ, d0, d1) {
    var d2 = Math.max(1, Math.floor((d1.w - 2 * d1.pad + d0) / (cZ + d0)));
    return {
      perRow: d2,
      gap: d2 > 1 ? Math.floor((d1.w - 2 * d1.pad - d2 * cZ) / (d2 - 1)) : d0
    };
  }
  function wrapRow(cZ, d0, d1) {
    for (var d2 = d1 === void 0 ? d0.cardGap(cZ.style) : d1, d3 = d0.w - 2 * d0.pad, d4 = Math.max(1, Math.round((d3 + d2) / (cZ.cardW + d2))), d5 = Math.floor((d3 - (d4 - 1) * d2) / d4), d6 = Math.round(cZ.cardH * d5 / cZ.cardW), d7 = cZ.id || cZ.style, d8 = [], d9 = 0; d9 < cZ.cards.length; d9 += d4) {
      for (var da = cZ.cards.slice(d9, d9 + d4), db = 0; db < da.length; db++) da[db].x = d0.pad + db * (d5 + d2);
      var dc = a3(d9 ? "" : cZ.title, cZ.style, da, d5, d2, d0);
      dc.cardH = d6, dc.id = d9 ? d7 + "-" + d9 / d4 : d7, dc.wrapped = true, d8.push(dc);
    }
    return d8;
  }
  function aj(cZ, d0, d1, d2, d3, d4) {
    for (var d5 = [], d6 = d3 || d2.cardWidth("grid"), d7 = ah(d6, d4 || d2.cardGap("grid"), d2), d8 = d7.perRow, d9 = d7.gap, da = 0; da < d1.length; da += d8) {
      for (var db = [], dc = 0; dc < d8 && da + dc < d1.length; dc++) {
        var dd = d1[da + dc];
        db.push({
          art: dd.poster || dd.boxart || dd.backdrop || null,
          logo: null,
          title: dd.title || "",
          year: dd.year || null,
          genre: (dd.genres || []).slice(0, 2).join(" \u2022 "),
          rating: dd.rating || null,
          rank: null,
          progress: null,
          progressLabel: null,
          plate: null,
          focus: dd.focus && dd.focus.poster || null,
          data: dd,
          x: d2.pad + dc * (d6 + d9)
        });
      }
      var df = a3(da === 0 ? d0 : "", "grid", db, d6, d9, d2);
      df.id = cZ, d5.push(df);
    }
    return d5;
  }
  function ak(cZ, d0, d1, d2) {
    return {
      art: null,
      logo: null,
      title: d1,
      year: null,
      genre: "",
      rating: null,
      rank: null,
      progress: null,
      progressLabel: null,
      plate: cZ,
      focus: null,
      data: {
        genre_id: d0,
        title: d1
      },
      x: d2
    };
  }
  function tileRow(cZ, d0) {
    for (var d1 = d0.cardWidth("tile"), d2 = d0.cardGap("tile"), d3 = [], d4 = 0; d4 < cZ.length; d4++) d3.push(ak(cZ[d4].title, cZ[d4].id, cZ[d4].title, d0.pad + d4 * (d1 + d2)));
    var d5 = a3(tr("nflx_browse"), "tile", d3, d1, d2, d0);
    return d5.id = "browse", d5;
  }
  function seeAllCard(cZ, d0, d1, d2) {
    var d3 = d2.cardGap(cZ.style);
    cZ.cards.push(ak(tr("nflx_see_all") + " \u2192\uFE0E", d0, d1, d2.pad + cZ.cards.length * (cZ.cardW + d3))), cZ.width += cZ.cardW + d3;
  }
  var ao = 30;
  function ap(cZ) {
    return !!(cZ.original_name || cZ.first_air_date || cZ.number_of_seasons);
  }
  function aq(cZ) {
    if (!(cZ.duration > 0) || !(cZ.time >= 0)) return "";
    var d0 = Math.max(0, Math.round((cZ.duration - cZ.time) / 60)),
      d1 = Math.floor(d0 / 60),
      d2 = d0 % 60,
      d3 = (d1 ? d1 + tr("nflx_hour_short") + " " : "") + d2 + tr("nflx_min_short");
    return tr("nflx_time_left").replace("{time}", d3);
  }
  function as(cZ) {
    var d0 = Lampa.Timeline;
    if (ap(cZ)) {
      var d1 = (Lampa.Storage.get("online_watched_last", "{}") || {})[Lampa.Utils.hash(cZ.original_title || cZ.original_name || "")];
      if (d1 && d1.episode) {
        var d2 = d0.view(Lampa.Utils.hash([d1.season, d1.season > 10 ? ":" : "", d1.episode, cZ.original_title || cZ.original_name].join("")));
        return {
          percent: d2.percent || 0,
          label: "S" + d1.season + ":E" + d1.episode,
          view: d2,
          season: d1.season,
          episode: d1.episode
        };
      }
      var d3 = d0.watched(cZ, true) || [],
        d4 = d3.length ? d3[d3.length - 1] : null;
      return d4 ? {
        percent: d4.view.percent || 0,
        label: "E" + d4.ep,
        view: d4.view,
        season: 1,
        episode: d4.ep
      } : {
        percent: 0,
        label: ""
      };
    }
    var d5 = d0.watched(cZ, true) || {
      percent: 0,
      time: 0,
      duration: 0
    };
    return {
      percent: d5.percent || 0,
      label: d5.percent ? aq(d5) : "",
      view: d5
    };
  }
  var au = {};
  function av(cZ, d0) {
    var d1 = cZ.tmdb_id;
    if (d1) {
      if (cZ.original_title) return d0(cZ.original_title);
      if (au[d1]) return d0(au[d1]);
      var d2 = cZ.media_type === "tv" ? "tv" : "movie";
      Lampa.Api.sources.tmdb.get(d2 + "/" + d1, {}, function (d3) {
        var d4 = d3.original_name || d3.original_title || "";
        d4 && (au[d1] = d4, d0(d4));
      }, function () {});
    }
  }
  function aw(cZ, d0, d1) {
    return Lampa.Utils.hash([d0, d0 > 10 ? ":" : "", d1, cZ].join(""));
  }
  function ax(cZ, d0, d1) {
    var d2 = Lampa.Timeline.view(aw(cZ, d0, d1));
    return d2.percent || 0;
  }
  function ay(cZ, d0, d1, d2) {
    var d3 = Lampa.Timeline.view(aw(cZ, d0, d1));
    d3.percent = d2 ? 95 : 0, d3.time = d2 && typeof d3.duration == "number" ? d3.duration * 0.95 : 0, Lampa.Timeline.update(d3);
  }
  function az(cZ) {
    return Lampa.Timeline.view(Lampa.Utils.hash(cZ));
  }
  function aA(cZ, d0) {
    if (d0.media_type !== "tv") return (az(cZ).percent || 0) >= 90;
    for (var d1 = d0.seasons || [], d2 = false, d3 = 0; d3 < d1.length; d3++) for (var d4 = 1; d4 <= (d1[d3].episode_count || 0); d4++) if (d2 = true, !ax(cZ, d1[d3].season_number, d4)) return false;
    return d2;
  }
  function aB(cZ, d0, d1) {
    if (d0.media_type !== "tv") {
      var d2 = az(cZ);
      d2.percent = d1 ? 95 : 0, d2.time = d1 && typeof d2.duration == "number" ? d2.duration * 0.95 : 0, Lampa.Timeline.update(d2);
      return;
    }
    for (var d3 = d0.seasons || [], d4 = 0; d4 < d3.length; d4++) for (var d5 = 1; d5 <= (d3[d4].episode_count || 0); d5++) ay(cZ, d3[d4].season_number, d5, d1);
  }
  function aC(cZ) {
    var d0 = cZ.view;
    !d0 || !d0.hash || (d0.percent = 0, d0.time = 0, Lampa.Timeline.update(d0));
  }
  function aD(cZ, d0, d1) {
    for (var d2 = 0; d2 < cZ.length; d2++) if (cZ[d2].season_number === d0) {
      if (d1 < (cZ[d2].episode_count || 0)) return {
        season: d0,
        episode: d1 + 1
      };
      var d3 = cZ[d2 + 1];
      return d3 && d3.season_number > 0 && (d3.episode_count || 0) > 0 ? {
        season: d3.season_number,
        episode: 1
      } : null;
    }
    return null;
  }
  function aE(cZ) {
    var d0 = Lampa.Favorite;
    if (!cZ.tmdb_id || !d0 || !d0.continues || !Lampa.Timeline) return null;
    for (var d1 = cZ.media_type === "tv" ? ["tv", "anime"] : ["movie", "anime"], d2 = 0; d2 < d1.length; d2++) for (var d3 = d0.continues(d1[d2]) || [], d4 = 0; d4 < d3.length; d4++) if (d3[d4].id === cZ.tmdb_id) {
      var d5 = as(d3[d4]);
      if (!d5.percent) return null;
      if (cZ.media_type !== "tv") return d5.percent >= 90 ? null : d5;
      if (d5.percent >= 90 && d5.season && d5.episode && cZ.seasons) {
        var d6 = aD(cZ.seasons, d5.season, d5.episode);
        if (d6) return {
          percent: 0,
          label: "S" + d6.season + ":E" + d6.episode,
          season: d6.season,
          episode: d6.episode
        };
      }
      return d5;
    }
    return null;
  }
  function continueQuery() {
    var cZ = Lampa.Favorite;
    if (!cZ || !cZ.continues || !Lampa.Timeline) return "";
    for (var d0 = {}, d1 = [], d2 = ["tv", "movie", "anime"], d3 = 0; d3 < d2.length && d1.length < ao; d3++) for (var d4 = cZ.continues(d2[d3]) || [], d5 = 0; d5 < d4.length && d1.length < ao; d5++) {
      var d6 = d4[d5];
      if (!(!d6 || !d6.id)) {
        var d7 = ap(d6) ? "tv" : "movie",
          d8 = d7 + ":" + d6.id;
        if (!d0[d8]) {
          d0[d8] = true;
          var d9 = as(d6);
          d1.push(d8 + ":" + Math.round(d9.percent) + ":" + encodeURIComponent(d9.label));
        }
      }
    }
    return d1.join(",");
  }
  var aG = "https://lampa-netflix.adambh.dev",
    aH = "https://frfx.adambh.dev/usage/ping";
  function serverBaseUrl() {
    var cZ = Lampa.Storage.get("netflix_server", "");
    return String(cZ || aG).replace(/\/+$/, "");
  }
  function countryLanguageQuery() {
    var cZ = Lampa.Storage.get("netflix_country", "auto"),
      d0 = String(Lampa.Storage.get("language", "en") || "en").slice(0, 2);
    return (cZ && cZ !== "auto" ? "country=" + cZ + "&" : "") + "lang=" + d0;
  }
  function providerOf(cZ) {
    return cZ && cZ.provider || "netflix";
  }
  function providerStripStyle() {
    var cZ = String(Lampa.Storage.get("netflix_strip", "icons"));
    return cZ === "wordmarks" || cZ === "pills" || cZ === "tiles" ? cZ : "icons";
  }
  function sourceIdOf(cZ) {
    var d0 = cZ.source_id || cZ.netflix_id;
    return d0 ? String(d0) : "";
  }
  function registeredProviders() {
    var cZ = window.netflix_providers;
    if (!cZ || !cZ.length) return [];
    for (var d0 = [], d1 = 0; d1 < cZ.length; d1++) {
      var d2 = cZ[d1];
      d2 && typeof d2.id == "string" && d2.id && typeof d2.name == "string" && d2.name && typeof d2.base == "string" && d2.base && d0.push(d2);
    }
    return d0;
  }
  function mergeProviders(cZ) {
    for (var d0 = cZ.slice(), d1 = registeredProviders(), d2 = function (d4) {
        d0.filter(function (d5) {
          return d5.id === d1[d4].id;
        }).length || d0.push(d1[d4]);
      }, d3 = 0; d3 < d1.length; d3++) d2(d3);
    return d0;
  }
  var aP = [];
  function setServerProviders(cZ) {
    for (var d0 = [], d1 = 0; d1 < cZ.length; d1++) cZ[d1] && cZ[d1].id && d0.push(cZ[d1].id);
    aP = d0;
  }
  function registeredTab(cZ) {
    return aP.indexOf(cZ) < 0 && registeredProviders().some(function (d0) {
      return d0.id === cZ;
    });
  }
  function providerBaseUrl(cZ) {
    if (registeredTab(cZ)) {
      var d0 = registeredProviders().filter(function (d1) {
        return d1.id === cZ;
      })[0];
      return String(d0.base).replace(/\/+$/, "");
    }
    return serverBaseUrl() + "/api/" + cZ;
  }
  function usageQuery() {
    var cZ = "";
    try {
      cZ = String(Lampa.Storage.get("lampa_uid", "") || "");
    } catch (d0) {
      cZ = "";
    }
    return (cZ ? "d=" + encodeURIComponent(cZ) + "&" : "") + "p=netflix&v=" + encodeURIComponent("e4ef5b2");
  }
  var aU = ["simpsonsua", "streamed", "classics"];
  function withUsage(cZ, d0) {
    if (String(Lampa.Storage.get("nflx_telemetry","off"))!=="on" || aU.indexOf(d0) < 0 || !registeredTab(d0)) return cZ;
    var d1 = cZ.indexOf("#"),
      d2 = d1 < 0 ? "" : cZ.slice(d1),
      d3 = d1 < 0 ? cZ : cZ.slice(0, d1);
    return d3 + (d3.indexOf("?") < 0 ? "?" : "&") + usageQuery() + d2;
  }
  function pingUsage() {
    var cZ = function () {
      try {
        if(String(Lampa.Storage.get("nflx_telemetry","off"))!=="on")return;
        var d0 = new XMLHttpRequest();
        d0.open("GET", aH + "?" + usageQuery(), true), d0.send();
      } catch (d1) {}
    };
    cZ();
    try {
      setInterval(cZ, 300000);
    } catch (d0) {}
  }
  function titleUrl(cZ, d0) {
    var d1 = sourceIdOf(cZ);
    return withUsage(providerBaseUrl(providerOf(cZ)) + "/title/" + (cZ.media_type === "tv" ? "tv" : "movie") + "/" + cZ.tmdb_id + (d0 || "") + "?" + countryLanguageQuery() + (d1 ? "&sid=" + encodeURIComponent(d1) : ""), providerOf(cZ));
  }
  function previewUrl(cZ) {
    return withUsage(providerBaseUrl(providerOf(cZ)) + "/preview/" + encodeURIComponent(sourceIdOf(cZ)) + "?" + countryLanguageQuery(), providerOf(cZ));
  }
  function aZ(cZ) {
    Lampa.Activity.push({
      url: "",
      component: "full",
      id: cZ.tmdb_id,
      method: cZ.media_type === "tv" ? "tv" : "movie",
      card: {
        id: cZ.tmdb_id,
        title: cZ.title,
        name: cZ.title,
        overview: cZ.overview,
        vote_average: cZ.vote,
        source: "tmdb"
      },
      source: "tmdb"
    });
  }
  function b0(cZ, d0) {
    var d1 = cZ.media_type === "tv" ? "tv" : "movie",
      d2 = Lampa.Activity.active(),
      d3 = function (d4) {
        d2 && d2.activity && d2.activity.loader(d4);
      };
    d3(true), Lampa.Api.sources.tmdb.get(d1 + "/" + cZ.tmdb_id, {}, function (d4) {
      d4.source = "tmdb", Lampa.Arrays.extend(d4, {
        title: d4.name,
        original_title: d4.original_name,
        release_date: d4.first_air_date,
        runtime: 0,
        img: d4.poster_path ? Lampa.Api.img(d4.poster_path, "w500") : "./img/img_broken.svg"
      });
      var d5 = $("<div class=\"full-start-new__buttons\"><div class=\"buttons--container\"><div class=\"full-start__button view--torrent hide\"><svg><use xlink:href=\"#sprite-torrent\"></use></svg><span>" + Lampa.Lang.translate("full_torrents") + "</span></div></div></div>");
      window.lampa_settings && window.lampa_settings.torrents_use && Lampa.Storage.field("parser_use") && d5.find(".view--torrent").removeClass("hide").on("hover:enter", function () {
        var da = ((d4.first_air_date || d4.release_date || "0000") + "").slice(0, 4),
          db = {
            df: d4.original_title,
            df_year: d4.original_title + " " + da,
            df_lg: d4.original_title + " " + d4.title,
            df_lg_year: d4.original_title + " " + d4.title + " " + da,
            lg: d4.title,
            lg_year: d4.title + " " + da,
            lg_df: d4.title + " " + d4.original_title,
            lg_df_year: d4.title + " " + d4.original_title + " " + da
          };
        Lampa.Activity.push({
          url: "",
          title: Lampa.Lang.translate("title_torrents"),
          component: "torrents",
          search: db[Lampa.Storage.field("parse_lang")] || d4.title,
          search_one: d4.title,
          search_two: d4.original_title,
          movie: d4,
          page: 1
        });
      });
      var d6 = {
          render: function () {
            return d5;
          },
          loader: function () {},
          toggle: function () {
            Lampa.Controller.toggle("content");
          }
        },
        d7 = {
          url: "",
          id: cZ.tmdb_id,
          method: d1,
          source: "tmdb",
          card: d4,
          activity: d6
        };
      d0 && (d7.watch = d0), Lampa.Listener.send("full", {
        type: "complite",
        link: {},
        object: d7,
        data: {
          movie: d4
        },
        body: d5
      });
      var d8 = 8,
        d9 = function () {
          var da = d5.find(".buttons--container > .full-start__button").not(".hide").not(".shots-view-button");
          if (!da.length) return --d8 > 0 ? void setTimeout(d9, 150) : (d3(false), Lampa.Noty.show(tr("nflx_no_sources")));
          if (da.length === 1) {
            da.trigger("hover:enter"), setTimeout(function () {
              d3(false);
            }, 5000);
            return;
          }
          d3(false);
          var db = [];
          da.each(function () {
            var dc = $(this).find("svg").prop("outerHTML");
            db.push({
              title: $(this).text(),
              subtitle: $(this).data("subtitle"),
              template: dc ? "selectbox_icon" : "selectbox_item",
              icon: dc,
              btn: $(this)
            });
          }), Lampa.Select.show({
            title: Lampa.Lang.translate("settings_rest_source"),
            items: db,
            onSelect: function (dc) {
              dc.btn.trigger("hover:enter");
            },
            onBack: function () {
              Lampa.Controller.toggle("content");
            }
          });
        };
      d9();
    }, function () {
      d3(false), Lampa.Noty.show(tr("nflx_err_title"));
    });
  }
  function b1(cZ) {
    if (cZ.tmdb_id && !cZ.seasons_grid && !cZ.episodes_grid && !registeredTab(providerOf(cZ))) return aZ(cZ);
    Lampa.Activity.push({
      url: "",
      title: cZ.title,
      component: "netflix_detail",
      card: cZ,
      tmdb_id: cZ.tmdb_id,
      media: cZ.media_type === "tv" ? "tv" : "movie",
      nid: cZ.netflix_id ? String(cZ.netflix_id) : "",
      provider: providerOf(cZ),
      sid: sourceIdOf(cZ),
      page: 1
    });
  }
  function openerOf(cZ) {
    var d0 = providerOf(cZ);
    if (!registeredTab(d0)) return null;
    var d1 = registeredProviders().filter(function (d2) {
      return d2.id === d0;
    })[0];
    return d1 && typeof d1.open == "function" ? d1.open : null;
  }
  function playerOf(cZ) {
    var d0 = providerOf(cZ);
    if (!registeredTab(d0)) return null;
    var d1 = registeredProviders().filter(function (d2) {
      return d2.id === d0;
    })[0];
    return d1 && typeof d1.play == "function" ? d1.play : null;
  }
  function continueUrl(cZ) {
    var d0 = registeredTab(cZ);
    if (cZ !== "netflix" && cZ !== ALL_TAB && !d0) return "";
    if (!d0) return serverBaseUrl() + "/api/continue?";
    var d1 = registeredProviders().filter(function (d2) {
      return d2.id === cZ;
    })[0];
    return typeof d1.open == "function" ? "" : providerBaseUrl(cZ) + "/continue?";
  }
  function openCard(cZ) {
    var d0 = openerOf(cZ);
    if (!d0) return playerOf(cZ) ? playCard(cZ) : b1(cZ);
    try {
      d0(cZ);
    } catch (d1) {
      console.error("netflix: provider open failed", d1), Lampa.Noty.show(tr("nflx_err_title"));
    }
  }
  function playCard(cZ) {
    var d0 = playerOf(cZ);
    if (!d0) return openCard(cZ);
    try {
      d0(cZ);
    } catch (d1) {
      console.error("netflix: provider play failed", d1), Lampa.Noty.show(tr("nflx_err_title"));
    }
  }
  function b7(cZ) {
    Lampa.Activity.push({
      url: "",
      title: Lampa.Lang.translate("title_person"),
      component: "actor",
      id: cZ.id,
      source: "tmdb"
    });
  }
  function b8() {
    Lampa.Activity.push({
      url: "",
      title: Lampa.Lang.translate("title_main"),
      component: "main",
      source: Lampa.Storage.field("source"),
      page: 1
    });
  }
  function b9(cZ, d0, d1) {
    Lampa.Activity.push({
      url: "",
      title: d0,
      component: "netflix_genre",
      genre_id: cZ,
      provider: d1,
      page: 1
    });
  }
  function offersTrailer(cZ) {
    return !registeredTab(providerOf(cZ)) || !!s(cZ);
  }
  function bb(cZ, d0) {
    var d1 = s(cZ);
    if (d1 === "youtube") return bc(cZ);
    if (!d1 || !sourceIdOf(cZ)) return Lampa.Noty.show(tr("nflx_err_play"));
    d0.native(previewUrl(cZ), function (d2) {
      var d3 = d2 && d2.clips || [],
        d4 = d1 === "trailer" ? d3.filter(function (d6) {
          return d6.kind === "trailer";
        }) : d3.filter(function (d6) {
          return d6.kind !== "promo";
        });
      if (d4.length || (d4 = d3), !d4.length) return Lampa.Noty.show(tr("nflx_err_play"));
      var d5 = d4.map(function (d6) {
        return {
          title: cZ.title + (d6.name ? " \u2014 " + d6.name : ""),
          url: d6.url
        };
      });
      Lampa.Player.play(d5[0]), Lampa.Player.playlist(d5);
    }, function () {
      Lampa.Noty.show(tr("nflx_err_trailer"));
    });
  }
  function bc(cZ) {
    var d0 = {
      title: cZ.title + " \u2014 Trailer",
      url: "https://www.youtube.com/watch?v=" + cZ.youtube_trailer,
      youtube: true,
      icon: "<img class=\"size-youtube\" src=\"https://img.youtube.com/vi/" + cZ.youtube_trailer + "/default.jpg\" />"
    };
    Lampa.Player.play(d0), Lampa.Player.playlist([d0]);
  }
  function bd(cZ, d0, d1, d2) {
    var d3 = aE(cZ);
    if (!d3) return b0(cZ, firstEpisode(cZ, d1, d2));
    var d4;
    if (d3.season && d3.episode) {
      var d5 = d1 ? d1(d3.season) : [],
        d6 = d5.filter(function (d7) {
          return d7.number === d3.episode;
        })[0];
      d4 = {
        season: d3.season,
        episode: d3.episode,
        title: d3.episode + ". " + (d6 ? d6.name : ""),
        episodes: d5
      };
    }
    Lampa.Select.show({
      title: cZ.title || "",
      items: [{
        title: tr("nflx_continue") + (d3.label ? " \xB7 " + d3.label : ""),
        again: false
      }, {
        title: tr("nflx_play_start"),
        again: true
      }],
      onSelect: function (d7) {
        d7.again && (aC(d3), d0()), Lampa.Controller.toggle("content"), b0(cZ, d4);
      },
      onBack: function () {
        Lampa.Controller.toggle("content");
      }
    });
  }
  function firstEpisode(cZ, d0, d1) {
    if (cZ.media_type === "tv") {
      var d2 = (cZ.seasons || []).map(function (d7) {
          return d7.season_number;
        }).filter(function (d7) {
          return d7 > 0;
        }),
        d3 = d1 !== void 0 ? d1 : d2.length ? Math.min.apply(null, d2) : 1,
        d4 = d0 ? d0(d3) : [],
        d5 = d4[0],
        d6 = d5 ? d5.number : 1;
      return {
        season: d3,
        episode: d6,
        title: d6 + ". " + (d5 ? d5.name : ""),
        episodes: d4
      };
    }
  }
  var bg = 0,
    bh = 1,
    bi = 12000;
  function bj() {
    return Lampa.Storage.get("netflix_trailer_preview", "on") === "on";
  }
  var bk = /\.m3u8(\?|$)/i;
  function useHls(cZ, d0, d1) {
    return bk.test(cZ) && !d0 && !!d1 && typeof d1.isSupported == "function" && d1.isSupported();
  }
  var Preview = function () {
      function cZ(d0) {
        var d1 = this;
        this.opts = d0, this.video = null, this.hls = null, this.timer = null, this.queue = [], this.playing = null, this.network = new Lampa.Reguest(), this.stripH = 0, this.frame = null, this.frameTimer = null, this.listening = false, this.fit = function () {
          d1.video && d1.cover(d1.video, d1.video.videoWidth, d1.video.videoHeight), d1.frame && d1.cover(d1.frame, 16, 9, true);
        }, this.next = function () {
          if (d1.playing) {
            var d2 = d1.queue.shift();
            if (!d2) return d1.stop();
            var d3 = d1.ensure();
            d3.muted = d1.mode() === "muted", d3.style.display = "block", d1.teardownHls();
            var d4 = !!(Lampa.Platform && Lampa.Platform.tv && Lampa.Platform.tv()),
              d5 = window.Hls;
            if (useHls(d2.url, d4, d5)) {
              var d6 = new d5({
                capLevelToPlayerSize: true,
                maxBufferLength: 10,
                maxMaxBufferLength: 15
              });
              d1.hls = d6, d6.on(d5.Events.MANIFEST_PARSED, function () {
                var d8 = d3.play();
                d8 && d8["catch"] && d8["catch"](function () {
                  d1.next();
                });
              }), d6.on(d5.Events.ERROR, function (d8, d9) {
                d9 && d9.fatal && d1.next();
              }), d6.loadSource(d2.url), d6.attachMedia(d3);
            } else {
              d3.src = d2.url;
              var d7 = d3.play();
              d7 && d7["catch"] && d7["catch"](function () {
                d1.next();
              });
            }
          }
        }, this.onMessage = function (d2) {
          var d3 = d1.frame;
          if (!(!d3 || !d3.contentWindow || d2.source !== d3.contentWindow || typeof d2.data != "string")) {
            var d4 = null;
            try {
              d4 = JSON.parse(d2.data);
            } catch (d6) {
              return;
            }
            var d5 = d4 && d4.info && typeof d4.info.playerState == "number" ? d4.info.playerState : -1;
            d5 === bh && d3.style.visibility !== "visible" ? (d1.frameTimer && (clearTimeout(d1.frameTimer), d1.frameTimer = null), d1.mode() === "on" && d1.command("unMute"), d3.style.visibility = "visible", d1.opts.onPlaying && d1.opts.onPlaying()) : d5 === bg && d1.stop();
          }
        };
      }
      return cZ.prototype.mode = function () {
        return Lampa.Storage.get("netflix_preview", "on");
      }, cZ.prototype.active = function () {
        return this.playing !== null;
      }, cZ.prototype.muted = function () {
        return this.mode() !== "on";
      }, cZ.prototype.setMuted = function (d0) {
        Lampa.Storage.set("netflix_preview", d0 ? "muted" : "on"), this.video && (this.video.muted = d0), this.command(d0 ? "mute" : "unMute");
      }, cZ.prototype.cover = function (d0, d1, d2, d3) {
        var d4 = this.opts.box();
        if (this.stripH && (d4 = {
          w: d4.w,
          h: Math.min(d4.h, this.stripH),
          top: d4.top,
          contain: d4.contain
        }), !(!d1 || !d2 || !d4.w || !d4.h)) {
          var d5 = d4.w,
            d6 = Math.round(d5 * d2 / d1);
          (d4.contain ? d6 > d4.h : d6 < d4.h) && (d6 = d4.h, d5 = Math.round(d6 * d1 / d2)), d0.style.width = d5 + "px", d0.style.height = d6 + "px", d0.style.left = Math.round((d4.w - d5) / 2) + "px", d0.style.top = ((d4.top || 0) + (d3 || d4.contain ? Math.round((d4.h - d6) / 2) : 0)) + "px";
        }
      }, cZ.prototype.ensure = function () {
        var d0 = this;
        if (this.video) return this.video;
        var d1 = document.createElement("video");
        d1.className = "nflx-preview", d1.setAttribute("playsinline", ""), d1.preload = "auto";
        var d2 = this.opts.box();
        return d1.style.width = d2.w + "px", d1.style.height = d2.h + "px", d1.addEventListener("loadedmetadata", this.fit), d1.addEventListener("playing", function () {
          d0.opts.onPlaying && d0.opts.onPlaying();
        }), d1.addEventListener("ended", this.next), d1.addEventListener("error", this.next), this.video = d1, this.opts.mount(d1), d1;
      }, cZ.prototype.teardownHls = function () {
        this.hls && (this.hls.destroy(), this.hls = null);
      }, cZ.prototype.arm = function (d0, d1) {
        var d2 = this,
          d3 = d0 ? sourceIdOf(d0) : "",
          d4 = d0 && !d3 && bj() && d0.youtube_trailer || "",
          d5 = d3 ? providerOf(d0) + ":" + d3 : "yt:" + d4;
        if (this.mode() === "off" || !d0 || !d3 && !d4) {
          this.playing && this.stop();
          return;
        }
        if (this.playing === d5) {
          this.wanted = d1;
          return;
        }
        this.stop(), this.playing = d5, this.wanted = d1;
        var d6 = Date.now(),
          d7 = !!d0.preview_now,
          d8 = function () {
            if (d2.timer = null, !d7 && d2.opts.busy && d2.opts.busy() && Date.now() - d6 < 12000) {
              d2.timer = setTimeout(d8, 1000);
              return;
            }
            if (d4) {
              d2.playing === d5 && (!d2.wanted || d2.wanted()) && d2.youtube(d4);
              return;
            }
            d2.network.native(previewUrl(d0), function (d9) {
              d2.playing !== d5 || d2.wanted && !d2.wanted() || (d2.queue = d9 && d9.clips || [], d2.next());
            }, function () {
              d2.playing = null;
            });
          };
        d7 ? d8() : this.timer = setTimeout(d8, 2500);
      }, cZ.prototype.strip = function (d0) {
        d0 = Math.max(0, Math.round(d0)), !(d0 === this.stripH || !this.video && !this.frame) && (this.stripH = d0, this.fit());
      }, cZ.prototype.youtube = function (d0) {
        var d1 = this,
          d2 = this.ensureFrame();
        d2.style.visibility = "hidden", d2.style.display = "block", this.fit();
        var d3 = location.protocol + "//" + location.host;
        d2.src = "https://www.youtube-nocookie.com/embed/" + d0 + "?autoplay=1&mute=1&controls=0&disablekb=1&fs=0&iv_load_policy=3&modestbranding=1&playsinline=1&rel=0&enablejsapi=1&origin=" + encodeURIComponent(d3), this.frameTimer = setTimeout(function () {
          d1.frameTimer = null, d1.stop();
        }, bi);
      }, cZ.prototype.ensureFrame = function () {
        var d0 = this;
        if (this.frame) return this.frame;
        var d1 = document.createElement("iframe");
        return d1.className = "nflx-preview", d1.setAttribute("allow", "autoplay; encrypted-media"), d1.setAttribute("referrerpolicy", "strict-origin-when-cross-origin"), d1.setAttribute("tabindex", "-1"), d1.style.border = "0", d1.style.pointerEvents = "none", d1.addEventListener("load", function () {
          return d0.post({
            event: "listening"
          });
        }), this.listening || (window.addEventListener("message", this.onMessage), this.listening = true), this.frame = d1, this.opts.mount(d1), d1;
      }, cZ.prototype.post = function (d0) {
        var d1 = this.frame && this.frame.contentWindow;
        d1 && d1.postMessage(JSON.stringify(d0), "*");
      }, cZ.prototype.command = function (d0) {
        this.frame && this.frame.style.display === "block" && this.post({
          event: "command",
          func: d0,
          args: []
        });
      }, cZ.prototype.stop = function () {
        this.timer && (clearTimeout(this.timer), this.timer = null), this.frameTimer && (clearTimeout(this.frameTimer), this.frameTimer = null), this.frame && (this.frame.src = "about:blank", this.frame.style.display = "none", this.frame.style.visibility = "hidden"), this.queue = [], this.playing = null, this.wanted = void 0, this.teardownHls(), this.video && (this.video.pause(), this.video.removeAttribute("src"), this.video.load(), this.video.style.display = "none"), this.stripH = 0, this.opts.onStop && this.opts.onStop();
      }, cZ.prototype.destroy = function () {
        this.stop(), this.network.clear(), this.video && this.video.parentNode && this.video.parentNode.removeChild(this.video), this.video = null, this.frame && this.frame.parentNode && this.frame.parentNode.removeChild(this.frame), this.frame = null, this.listening && (window.removeEventListener("message", this.onMessage), this.listening = false);
      }, cZ;
    }(),
    LATE_MS = 80,
    bp = 16 * 1024 * 1024,
    bq = 2 * 1024 * 1024,
    bs = [],
    bu = 0;
  function bv(cZ) {
    for (var d0 = 0; d0 < bs.length; d0++) if (bs[d0].url === cZ) {
      var d1 = bs[d0];
      return bs.splice(d0, 1), bs.push(d1), d1.img;
    }
    return null;
  }
  function bw(cZ, d0) {
    var d1 = (d0.naturalWidth || 0) * (d0.naturalHeight || 0) * 4;
    if (!(!d1 || d1 > bq)) {
      for (bs.push({
        url: cZ,
        img: d0,
        bytes: d1
      }), bu += d1; bu > bp;) bu -= bs.shift().bytes;
    }
  }
  function bx() {
    return {
      n: bs.length,
      mb: Math.round(bu / 1048576)
    };
  }
  var Art = function () {
      function cZ(d0, d1) {
        d1 === void 0 && (d1 = false), this.base = d0, this.webp = d1, this.onload = function () {}, this.cache = {}, this.queue = [];
      }
      return cZ.prototype.url = function (d0, d1, d2) {
        if (d0.charAt(0) !== "/") return d0;
        var d3;
        if (!d1 || d0.indexOf("/img/") !== 0) d3 = this.base + d0;else {
          var d4 = d0.split("?")[0];
          d3 = this.base + "/img/fit/" + d1 + "/" + d4.slice(d4.lastIndexOf("/") + 1);
        }
        return d0.indexOf("/img/") === 0 && d0.indexOf(".svg") < 0 && (d3 += (d3.indexOf("?") >= 0 ? "&" : "?") + (this.webp ? "f=webp" : "f=jpeg")), d2 && (d3 += (d3.indexOf("?") >= 0 ? "&" : "?") + "s=1"), d3;
      }, cZ.prototype.get = function (d0, d1, d2) {
        return d0 ? this.want(this.url(d0, d1, d2), d2) : null;
      }, cZ.prototype.keyFor = function (d0, d1, d2) {
        return this.url(d0, d1, d2);
      }, cZ.prototype.want = function (d0, d1) {
        var d2 = this.cache[d0];
        if (d2) return d2.img;
        var d3 = bv(d0);
        return this.cache[d0] = {
          img: d3,
          failed: false,
          asked: Date.now()
        }, d3 || (d1 ? this.queue.unshift(d0) : this.queue.push(d0)), d3;
      }, cZ.prototype.tick = function (d0, d1, d2) {
        if (!this.queue.length || d2 === false) return false;
        for (var d3 = d0 < d1 ? 1 : 4, d4 = false; d3-- && this.queue.length;) {
          var d5 = this.queue.shift(),
            d6 = this.cache[d5];
          !d6 || d6.img || (d4 = true, this.load(d5, d6));
        }
        return d4;
      }, cZ.prototype.load = function (d0, d1) {
        var d2 = this,
          d3 = new Image();
        d3.onload = function () {
          d3.decode ? d3.decode().then(d4, d4) : d4();
        }, d3.onerror = function () {
          d1.failed = true;
        };
        function d4() {
          d1.img || (d1.img = d3, bw(d0, d3), d2.onload());
        }
        d3.src = d0;
      }, cZ.prototype.held = function () {
        var d0 = 0,
          d1 = 0;
        for (var d2 in this.cache) {
          var d3 = this.cache[d2].img;
          d3 && (d0++, d1 += (d3.naturalWidth || 0) * (d3.naturalHeight || 0) * 4);
        }
        return {
          n: d0,
          mb: Math.round(d1 / 1048576)
        };
      }, cZ.prototype.pending = function () {
        return this.queue.length;
      }, cZ.prototype.pendingSince = function (d0, d1) {
        var d2 = this.cache[this.url(d0, d1)];
        return d2 && !d2.img && !d2.failed ? d2.asked : -1;
      }, cZ.prototype.failed = function (d0, d1) {
        var d2 = this.cache[this.url(d0, d1)];
        return !!(d2 && d2.failed);
      }, cZ.prototype.done = function (d0, d1, d2) {
        delete this.cache[this.url(d0, d1, d2)];
      }, cZ.prototype.keep = function (d0) {
        var d1 = {},
          d2;
        for (d2 = 0; d2 < d0.length; d2++) d0[d2] && (d1[d0[d2]] = true);
        for (var d3 in this.cache) d1[d3] || delete this.cache[d3];
        var d4 = [];
        for (d2 = 0; d2 < this.queue.length; d2++) d1[this.queue[d2]] && d4.push(this.queue[d2]);
        this.queue = d4;
      }, cZ;
    }(),
    bz = 0,
    bA = 0;
  function bB(cZ, d0) {
    var d1 = document.createElement("canvas");
    return d1.width = cZ, d1.height = d0, bz++, bA += cZ * d0 * 4, d1;
  }
  function bC(cZ) {
    return cZ && cZ.width && (bz--, bA -= cZ.width * cZ.height * 4, cZ.width = 0), null;
  }
  function surfaceStats() {
    return {
      n: bz,
      mb: Math.round(bA / 1048576)
    };
  }
  function bE(cZ, d0, d1, d2, d3, d4, d5) {
    var d6 = d0.naturalWidth || d0.width,
      d7 = d0.naturalHeight || d0.height;
    if (!(!d6 || !d7 || d1 <= 0 || d2 <= 0)) {
      var d8 = d6,
        d9 = d7;
      d6 / d7 > d1 / d2 ? d8 = d7 * d1 / d2 : d9 = d6 * d2 / d1;
      var da = d3 ? d3.x : 0.5,
        db = d3 ? d3.y : 0.5,
        dc = Math.max(0, Math.min(d6 - d8, da * d6 - d8 / 2)),
        dd = Math.max(0, Math.min(d7 - d9, db * d7 - d9 / 2));
      cZ.drawImage(d0, dc, dd, d8, d9, d4 || 0, d5 || 0, d1, d2);
    }
  }
  function bF(cZ, d0, d1, d2, d3, d4) {
    cZ.beginPath(), cZ.moveTo(d0 + d4, d1), cZ.arcTo(d0 + d2, d1, d0 + d2, d1 + d3, d4), cZ.arcTo(d0 + d2, d1 + d3, d0, d1 + d3, d4), cZ.arcTo(d0, d1 + d3, d0, d1, d4), cZ.arcTo(d0, d1, d0 + d2, d1, d4), cZ.closePath();
  }
  function bG(cZ, d0, d1) {
    if (cZ.measureText(d0).width <= d1) return d0;
    for (var d2 = d0; d2.length > 1 && cZ.measureText(d2 + "\u2026").width > d1;) d2 = d2.slice(0, -1);
    return d2 + "\u2026";
  }
  function bH(cZ, d0, d1, d2, d3) {
    for (var d4 = d1, d5 = 0; d5 < d0.length; d5++) cZ.fillText(d0[d5], d4, d2), d4 += cZ.measureText(d0[d5]).width + d3;
  }
  function bI(cZ, d0, d1, d2) {
    for (var d3 = String(d0).split(" "), d4 = "", d5 = [], d6 = 0; d6 < d3.length && d5.length < d2; d6++) {
      var d7 = d4 ? d4 + " " + d3[d6] : d3[d6];
      cZ.measureText(d7).width > d1 && d4 ? (d5.push(d4), d4 = d3[d6]) : d4 = d7;
    }
    return d5.length < d2 && d4 ? d5.push(d4) : d4 && (d5[d5.length - 1] = bG(cZ, d5[d5.length - 1] + " " + d4, d1)), d5;
  }
  function bJ(cZ) {
    return cZ >= 1000000 ? Math.round(cZ / 100000) / 10 + "M" : cZ >= 1000 ? Math.round(cZ / 100) / 10 + "K" : String(cZ);
  }
  var bK = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz#$%*+,-.:;=?@[]^_{|}~",
    bL = 12;
  function bM(cZ, d0, d1) {
    for (var d2 = 0, d3 = d0; d3 < d1; d3++) {
      var d4 = bK.indexOf(cZ.charAt(d3));
      if (d4 < 0) return -1;
      d2 = d2 * 83 + d4;
    }
    return d2;
  }
  function bN(cZ) {
    var d0 = cZ / 255;
    return d0 <= 0.04045 ? d0 / 12.92 : Math.pow((d0 + 0.055) / 1.055, 2.4);
  }
  function bO(cZ) {
    var d0 = cZ < 0 ? 0 : cZ > 1 ? 1 : cZ;
    return Math.round((d0 <= 0.0031308 ? d0 * 12.92 : 1.055 * Math.pow(d0, 1 / 2.4) - 0.055) * 255);
  }
  function blur(cZ) {
    if (!cZ || cZ.length < 6) return null;
    var d0 = bM(cZ, 0, 1);
    if (d0 < 0) return null;
    var d1 = d0 % 9 + 1,
      d2 = Math.floor(d0 / 9) + 1;
    if (cZ.length !== 4 + 2 * d1 * d2) return null;
    var d3 = bM(cZ, 1, 2),
      d4 = bM(cZ, 2, 6);
    if (d3 < 0 || d4 < 0) return null;
    for (var d5 = (d3 + 1) / 166, d6 = [[bN(d4 >> 16 & 255), bN(d4 >> 8 & 255), bN(d4 & 255)]], d7 = 1; d7 < d1 * d2; d7++) {
      var d8 = bM(cZ, 4 + d7 * 2, 6 + d7 * 2);
      if (d8 < 0) return null;
      for (var d9 = [Math.floor(d8 / 361), Math.floor(d8 / 19) % 19, d8 % 19], da = [], db = 0; db < 3; db++) {
        var dc = (d9[db] - 9) / 9;
        da.push(dc * dc * (dc < 0 ? -1 : 1) * d5);
      }
      d6.push(da);
    }
    for (var dd = bB(bL, bL), df = dd.getContext("2d"), dg = df.createImageData(bL, bL), dh = [], di = [], d7 = 0; d7 < d1; d7++) for (var dj = 0; dj < bL; dj++) dh[d7 * bL + dj] = Math.cos(Math.PI * dj * d7 / bL);
    for (var db = 0; db < d2; db++) for (var dk = 0; dk < bL; dk++) di[db * bL + dk] = Math.cos(Math.PI * dk * db / bL);
    for (var dl = [], dm = [], dp = [], dk = 0; dk < bL; dk++) {
      for (var d7 = 0; d7 < d1; d7++) {
        for (var dq = 0, ds = 0, du = 0, db = 0; db < d2; db++) {
          var da = d6[db * d1 + d7],
            dv = di[db * bL + dk];
          dq += da[0] * dv, ds += da[1] * dv, du += da[2] * dv;
        }
        dl[d7] = dq, dm[d7] = ds, dp[d7] = du;
      }
      for (var dj = 0; dj < bL; dj++) {
        for (var dw = 0, dx = 0, dy = 0, d7 = 0; d7 < d1; d7++) {
          var dz = dh[d7 * bL + dj];
          dw += dl[d7] * dz, dx += dm[d7] * dz, dy += dp[d7] * dz;
        }
        var dA = (dk * bL + dj) * 4;
        dg.data[dA] = bO(dw), dg.data[dA + 1] = bO(dx), dg.data[dA + 2] = bO(dy), dg.data[dA + 3] = 255;
      }
    }
    return df.putImageData(dg, 0, 0), dd;
  }
  var bQ = null,
    bR = "Roboto,Arial,sans-serif";
  function bS(cZ, d0, d1) {
    var d2 = Math.round(d1 * 0.5),
      d3 = cZ.createLinearGradient(0, d1 - d2, 0, d1);
    d3.addColorStop(0, "rgba(0,0,0,0)"), d3.addColorStop(0.45, "rgba(0,0,0,.45)"), d3.addColorStop(1, "rgba(0,0,0,.8)"), cZ.fillStyle = d3, cZ.fillRect(0, d1 - d2, d0, d2);
  }
  function bT(cZ, d0) {
    if (!/^#[0-9a-fA-F]{6}$/.test(cZ)) return "#232323";
    var d1 = parseInt(cZ.slice(1), 16);
    return "rgba(" + (d1 >> 16 & 255) + "," + (d1 >> 8 & 255) + "," + (d1 & 255) + "," + d0 + ")";
  }
  var bU = {},
    bV = {};
  function badgeSrc(cZ) {
    return /^((https?:)?\/\/|data:)/.test(cZ) ? cZ : serverBaseUrl() + cZ;
  }
  function bX(cZ, d0) {
    var d1 = bU[cZ];
    if (d1 !== void 0) {
      if (d1 === null) {
        var d2 = bV[cZ];
        d2.indexOf(d0) < 0 && d2.push(d0);
      }
      return d1;
    }
    bU[cZ] = null, bV[cZ] = [d0];
    var d3 = new Image(),
      d4 = function (d5) {
        bU[cZ] = d5, d3.onload = d3.onerror = null;
        var d6 = bV[cZ];
        bV[cZ] = [];
        for (var d7 = 0; d7 < d6.length; d7++) d6[d7].onload();
      };
    return d3.onload = function () {
      var d5 = function () {
        d4(d3);
      };
      d3.decode ? d3.decode().then(d5, d5) : d5();
    }, d3.onerror = function () {
      d4(false);
    }, d3.src = badgeSrc(cZ), null;
  }
  function bY(cZ) {
    if (cZ) {
      for (var d0 = 0; d0 < cZ.length; d0++) bC(cZ[d0].off), bC(cZ[d0].focus);
    }
  }
  function bZ(cZ) {
    cZ.bmp && (bC(cZ.bmp), cZ.bmp = null), cZ.meta && (bC(cZ.meta), cZ.meta = null), cZ.blurBmp && (bC(cZ.blurBmp), cZ.blurBmp = void 0);
  }
  var Renderer = function () {
    function cZ(d0, d1, d2) {
      this.geom = d1, this.art = d2, this.row = 0, this.col = 0, this.heroCol = -1, this.scrollY = 0, this.panX = 0, this.live = false, this.fadeBottom = true, this.showFocus = true, this.glass = false, this.stripStyle = "icons", this.sceneData = {
        hero: null,
        rows: [],
        height: 0
      }, this.heroBmp = null, this.hintBmp = null, this.ringBmp = null, this.openedAt = 0, this.cardArtStages = false, this.hideSynopsis = false, this.heroStage = "", this.now = 0, this.waiting = false, this.heroBlurBmp = null, this.heroBlurKey = "", this.heroKey = "", this.heroBtns = null, this.heroBtnKey = "", this.bottomFade = null, this.budget = 0, this.starved = false, this.hintSeen = false, this.ctx = d0.getContext("2d"), this.titleFont = "700 " + d1.titleSize + "px " + bR, this.metaFont = d1.metaSize + "px " + bR, this.yearFont = d1.metaYearSize + "px " + bR;
    }
    return cZ.prototype.heroCount = function () {
      return this.sceneData.hero ? this.sceneData.hero.buttons.length : 0;
    }, cZ.prototype.heroButton = function () {
      var d0 = this.sceneData.hero;
      return d0 && this.heroCol >= 0 && d0.buttons[this.heroCol] || null;
    }, cZ.prototype.hitTest = function (d0, d1) {
      var d2 = this.geom,
        d3 = this.sceneData.hero;
      if (d3 && d3.buttons.length) {
        var d4 = Math.round(-this.scrollY) + d2.heroH - d2.heroBottom - d2.btnH;
        {
          for (var d5 = this.faces(d3.buttons), d6 = 0; d6 < d5.length; d6++) if (d1 >= d4 + d5[d6].y && d1 <= d4 + d5[d6].y + d2.btnH && d0 >= d5[d6].x && d0 <= d5[d6].x + d5[d6].w) return {
            button: d6
          };
        }
      }
      var d7 = this.rowAt(d1);
      if (d7 < 0) return null;
      var d8 = this.sceneData.rows[d7],
        d9 = Math.round(d8.y - this.scrollY) + rowTitleH(d8, d2);
      if (d1 < d9) return null;
      for (var da = d0 + (d7 === this.row ? this.panX : d8.pan), db = 0; db < d8.cards.length; db++) if (da >= d8.cards[db].x && da <= d8.cards[db].x + d8.cardW) return {
        row: d7,
        col: db
      };
      return null;
    }, cZ.prototype.composed = function () {
      for (var d0 = 0, d1 = this.sceneData.rows, d2 = 0; d2 < d1.length; d2++) for (var d3 = 0; d3 < d1[d2].cards.length; d3++) d1[d2].cards[d3].bmp && d0++;
      return d0;
    }, cZ.prototype.hud = function (d0, d1) {
      var d2 = this.ctx,
        d3 = this.geom,
        d4 = Math.round(1.2 * d3.em),
        d5 = Math.min(d3.w, Math.round((d1 ? 26 : 19) * d3.em)),
        d6 = d3.narrow ? Math.round(d3.headH) : d3.h - d4;
      if (d2.fillStyle = "rgba(0,0,0,0.65)", d2.fillRect(d3.w - d5, d6, d5, d4), d2.fillStyle = "#3f6", d2.font = Math.round(0.55 * d3.em) + "px monospace", d2.textAlign = "left", d2.textBaseline = "middle", d2.fillText(d0, d3.w - d5 + Math.round(0.4 * d3.em), d6 + Math.round(d4 / 2)), d1) {
        var d7 = d3.narrow ? d6 + d4 : d6 - d4;
        d2.fillStyle = "rgba(0,0,0,0.65)", d2.fillRect(d3.w - d5, d7, d5, d4), d2.fillStyle = "#fc3", d2.fillText(d1, d3.w - d5 + Math.round(0.4 * d3.em), d7 + Math.round(d4 / 2));
      }
      d2.textBaseline = "alphabetic";
    }, cZ.prototype.rowAt = function (d0) {
      for (var d1 = this.geom, d2 = this.sceneData.rows, d3 = 0; d3 < d2.length; d3++) {
        var d4 = d2[d3];
        if (!d4.skeleton) {
          var d5 = Math.round(d4.y - this.scrollY);
          if (d0 >= d5 && d0 <= d5 + rowTitleH(d4, d1) + d4.cardH + rowMetaH(d4, d1)) return d3;
        }
      }
      return -1;
    }, cZ.prototype.setScene = function (d0) {
      this.sceneData = d0, this.heroBmp = bC(this.heroBmp), this.heroKey = "", this.hintBmp = bC(this.hintBmp), this.ringBmp = bC(this.ringBmp), this.openedAt = Date.now();
    }, cZ.prototype.setLive = function (d0) {
      this.live = !!d0;
    }, cZ.prototype.scene = function () {
      return this.sceneData;
    }, cZ.prototype.setHero = function (d0) {
      this.sceneData.hero = d0, this.heroBmp = bC(this.heroBmp), this.heroKey = "";
    }, cZ.prototype.draw = function (d0, d1) {
      var d2 = this.ctx,
        d3 = this.geom,
        d4 = this.sceneData;
      this.budget = d0 === false ? 0 : d1 || 1, this.starved = false, this.waiting = false, this.now = Date.now(), d2.fillStyle = "#000000", d2.fillRect(0, 0, d3.w, d3.h), this.live && d4.hero && d2.clearRect(0, 0, d3.w, Math.max(0, (d3.narrow ? d3.bannerTop + d3.bannerH : d3.heroH) - Math.round(this.scrollY))), d4.hero && this.hero(d4.hero);
      for (var d5 = 0; d5 < d4.rows.length; d5++) this.paintRow(d4.rows[d5], d5);
      return this.stripHintBubble(), this.fadeOut(), this.starved || this.waiting;
    }, cZ.prototype.late = function (d0, d1) {
      var d2 = this.art.pendingSince(d0, d1);
      return d2 < 0 || this.now - d2 >= LATE_MS ? true : (this.waiting = true, false);
    }, cZ.prototype.fadeOut = function () {
      var d0 = this.ctx,
        d1 = this.geom,
        d2 = this.sceneData;
      if (!(!this.fadeBottom || d2.height - d1.h - this.scrollY < 1)) {
        var d3 = d2.rows[1];
        d3 && d3.y - this.scrollY >= d1.h || (this.bottomFade || (this.bottomFade = d0.createLinearGradient(0, d1.h - d1.fadeH, 0, d1.h), this.bottomFade.addColorStop(0, "rgba(0,0,0,0)"), this.bottomFade.addColorStop(1, "#000000")), d0.fillStyle = this.bottomFade, d0.fillRect(0, d1.h - d1.fadeH, d1.w, d1.fadeH));
      }
    }, cZ.prototype.hintBox = function () {
      return stripHint(this.sceneData, this.geom, this.now - this.openedAt, this.hintSeen || this.showFocus && this.heroCol < 0 && this.row === 0);
    }, cZ.prototype.hintBobbing = function () {
      return !!this.hintBox() && this.now - this.openedAt < HINT_BOB_MS;
    }, cZ.prototype.stripHintBubble = function () {
      var d0 = this.hintBox();
      if (d0) {
        var d1 = this.ctx,
          d2 = Math.round(d0.top - this.scrollY);
        if (!(d2 + d0.h < 0)) {
          if (d0.ring) {
            this.ringBmp || (this.ringBmp = this.composeRing(d0.ring));
            var d3 = this.ringBmp,
              d4 = Math.round((d3.width - d0.ring.w) / 2);
            d1.globalAlpha = 0.35 + 0.65 * d0.pulse, d1.drawImage(d3, d0.ring.x - d4, d2 - d4), d1.globalAlpha = 1;
          }
          this.hintBmp || (this.hintBmp = this.composeHint(d0));
          var d5 = this.hintBmp,
            d6 = 1 + 0.05 * d0.pulse,
            d7 = Math.round(d5.width * d6),
            d8 = Math.round(d5.height * d6);
          d1.drawImage(d5, Math.round(d0.right) - d7, d2 + Math.round((d5.height - d8) / 2), d7, d8);
        }
      }
    }, cZ.prototype.composeRing = function (d0) {
      var d1 = this.em(0.25),
        d2 = this.em(0.15),
        d3 = d1 + d2,
        d4 = bB(d0.w + 2 * d3, d0.h + 2 * d3),
        d5 = d4.getContext("2d");
      return bF(d5, d2 / 2, d2 / 2, d4.width - d2, d4.height - d2, this.em(0.3) + d1 + d2 / 2), d5.lineWidth = d2, d5.strokeStyle = "#34c759", d5.stroke(), d4;
    }, cZ.prototype.composeHint = function (d0) {
      var d1 = "700 " + this.em(0.85) + "px " + bR,
        d2 = "800 " + this.em(0.7) + "px " + bR,
        d3 = this.em(0.8),
        d4 = this.em(0.35),
        d5 = this.em(0.06),
        d6 = this.em(0.5),
        d7 = this.em(0.45),
        d8 = this.em(0.3),
        d9 = tr("nflx_new"),
        da = this.ctx;
      da.font = d1;
      var db = Math.round(da.measureText(d0.text).width);
      da.font = d2;
      var dc = Math.round(da.measureText(d9).width + d5 * (d9.length - 1)),
        dd = dc + 2 * d4,
        df = this.em(0.7) + 2 * d4,
        dg = d3 + dd + d6 + db + d3,
        dh = bB(dg + d7, d0.h),
        di = dh.getContext("2d"),
        dj = Math.round(d0.h / 2);
      bF(di, 0, 0, dg, d0.h, d8), di.moveTo(dg, dj - d7), di.lineTo(dg + d7, dj), di.lineTo(dg, dj + d7), di.closePath(), di.fillStyle = "rgba(255,255,255,0.94)", di.fill();
      var dk = dj - Math.round(df / 2),
        dl = di.createLinearGradient(d3, dk, d3 + dd, dk + df);
      return dl.addColorStop(0, "#34c759"), dl.addColorStop(1, "#1db954"), bF(di, d3, dk, dd, df, Math.round(df / 2.6)), di.fillStyle = dl, di.fill(), di.textAlign = "left", di.textBaseline = "middle", di.font = d2, di.fillStyle = "#ffffff", bH(di, d9, d3 + d4, dj, d5), di.font = d1, di.fillStyle = "#000000", di.fillText(d0.text, d3 + dd + d6, dj), dh;
    }, cZ.prototype.hero = function (d0) {
      var d1 = this.ctx,
        d2 = this.geom,
        d3 = Math.round(-this.scrollY);
      if (!(d3 + d2.heroH <= 0)) {
        var d4 = this.art.get(d0.art, 0),
          d5 = d0.focus,
          d6 = false,
          d7 = d0.data ? String(d0.data.netflix_id || d0.data.tmdb_id || "") : "";
        !d4 && bQ && (bQ.url === d0.art || d7 && bQ.id === d7) ? (d4 = bQ.img, d5 = bQ.focus, d6 = true) : d4 && d0.art && (bQ = {
          url: d0.art,
          id: d7,
          img: d4,
          focus: d0.focus
        });
        var d8 = !d4 && !!d0.art && this.late(d0.art, 0),
          d9 = d4 || !d8 ? null : this.art.get(d0.art, HERO_LOW, true),
          da = d4 || d9 || !d8 ? null : this.heroBlur(d0);
        this.heroStage = this.live ? "live" : d4 ? d6 ? "held" : "art" : d9 ? "standin" : da ? "hash" : "none";
        var db = d0.logo ? this.art.get(d0.logo, heroLogoWidth(d2)) : null,
          dc = !!d0.logo && !db && !this.art.failed(d0.logo, heroLogoWidth(d2)),
          dd = (d4 ? "1" : "0") + (db ? "1" : "0") + (dc ? "1" : "0");
        if (d0.reactions) for (var df = 0; df < d0.reactions.length; df++) {
          var dg = d0.reactions[df];
          dd += "|" + dg.type + ":" + dg.count + (dg.mine ? "*" : "") + (dg.icon ? "+" : "-");
        }
        (!this.heroBmp || this.heroKey !== dd) && (bC(this.heroBmp), this.heroBmp = this.composeHero(d0, db, dc), this.heroKey = dd);
        var dh = Math.max(0, -d3),
          di = Math.min(d2.heroH - dh, d2.h - Math.max(0, d3));
        if (!(di <= 0)) {
          if (!this.live) {
            var dj = d4 || d9;
            var picture = dj || da;
            if (picture) {
              var bounds = this.containedHeroImage(d1, picture, d3);
              // Fade to the scene color at the actual image edge, not the hero container.
              if (d2.narrow || bounds.y + bounds.height < d3 + d2.heroH - 1) {
                var bottom = bounds.y + bounds.height;
                var fade = d1.createLinearGradient(0, bounds.y + bounds.height * 0.38, 0, bottom);
                [0, 0.05, 0.18, 0.38, 0.60, 0.78, 0.91, 0.97, 1].forEach(function (alpha, index) {
                  fade.addColorStop([0, 0.1, 0.22, 0.36, 0.52, 0.66, 0.78, 0.9, 1][index], "rgba(0,0,0," + alpha + ")");
                });
                d1.fillStyle = fade;
                d1.fillRect(bounds.x, bounds.y, bounds.width, bounds.height);
              }
            }
          }
          d1.drawImage(this.heroBmp, 0, dh, d2.w, di, 0, d3 + dh, d2.w, di), this.heroButtons(d3, d0);
        }
      }
    }, cZ.prototype.containedHeroImage = function (ctx, image, offset) {
      var geom = this.geom, boxHeight = geom.narrow ? geom.bannerH : geom.heroH;
      var top = geom.narrow ? geom.bannerTop : 0;
      var scale = Math.min(geom.w / image.width, boxHeight / image.height);
      var width = image.width * scale, height = image.height * scale;
      var x = (geom.w - width) / 2, y = offset + top + (boxHeight - height) / 2;
      ctx.drawImage(image, x, y, width, height);
      return { x: x, y: y, width: width, height: height };
    }, cZ.prototype.wordmark = function (d0, d1, d2, d3) {
      for (var d4 = Math.round(d2 * 0.7), d5 = Math.round(d3 * 0.34), d6 = Math.max(this.em(0.8), Math.round(d3 * 0.09)), d7 = Math.round(d3 * 0.17), d8 = [];;) {
        d0.font = "900 " + d7 + "px " + bR, d8 = bI(d0, d1, d4, 2);
        for (var d9 = d8.join(" ") === d1 && d8.length * d7 * 1.05 <= d5, da = 0; d9 && da < d8.length; da++) d9 = d0.measureText(d8[da]).width <= d4;
        if (d9 || d7 <= d6) break;
        d7 = Math.max(d6, Math.round(d7 * 0.9));
      }
      d0.fillStyle = "#fff", d0.textAlign = "left", d0.textBaseline = "alphabetic";
      for (var db = Math.round(d7 * 1.05), dc = d3 - this.em(0.6), da = 0; da < d8.length; da++) d0.fillText(bG(d0, d8[da], d4), this.em(0.5), dc - (d8.length - 1 - da) * db);
    }, cZ.prototype.cornerBadges = function (d0, d1, d2) {
      var d3 = this.em(0.35),
        d4 = this.em(1.15),
        d5 = Math.round(d4 * 0.32),
        d6 = Math.round(d4 * 0.46),
        d7 = Math.round(d4 * 0.28),
        d8 = {
          tl: d3,
          tr: d3
        };
      d0.font = "700 " + this.em(0.7) + "px " + bR, d0.textBaseline = "middle", d0.textAlign = "left";
      for (var d9 = 0; d9 < d1.length; d9++) {
        var da = d1[d9],
          db = Math.round(d0.measureText(da.text).width),
          dc = da.icon ? d6 + d7 : 0,
          dd = d5 * 2 + dc + db,
          df = d8[da.corner],
          dg = da.corner === "tl" ? d3 : d2 - d3 - dd;
        bF(d0, dg, df, dd, d4, Math.round(d4 / 2)), d0.fillStyle = da.bg, d0.fill();
        var dh = dg + d5;
        da.icon === "eye" && (this.eyeGlyph(d0, dh + d6 / 2, df + d4 / 2, d6), dh += dc), d0.fillStyle = "#fff", d0.fillText(da.text, dh, df + d4 / 2 + 1), d8[da.corner] = df + d4 + Math.round(0.3 * this.geom.em);
      }
    }, cZ.prototype.eyeGlyph = function (d0, d1, d2, d3) {
      var d4 = d3 / 2,
        d5 = d3 * 0.3;
      d0.strokeStyle = "#fff", d0.lineWidth = Math.max(1, Math.round(d3 * 0.16)), d0.lineCap = "round", d0.beginPath(), d0.arc(d1, d2 + d5, d4, Math.PI * 1.2, Math.PI * 1.8), d0.stroke(), d0.beginPath(), d0.arc(d1, d2 - d5, d4, Math.PI * 0.2, Math.PI * 0.8), d0.stroke(), d0.fillStyle = "#fff", d0.beginPath(), d0.arc(d1, d2, Math.max(1, d3 * 0.15), 0, Math.PI * 2), d0.fill();
    }, cZ.prototype.heroBlur = function (d0) {
      var d1 = d0.data ? blurOf(d0.data, d0.art) : null;
      return d1 ? (this.heroBlurKey !== d1 && (bC(this.heroBlurBmp), this.heroBlurBmp = blur(d1), this.heroBlurKey = d1), this.heroBlurBmp) : null;
    }, cZ.prototype.heroButtons = function (d0, d1) {
      var d2 = this.ctx,
        d3 = this.geom,
        d4 = this.faces(d1.buttons),
        d5 = d0 + d3.heroH - d3.heroBottom - d3.btnH;
      if (!(d5 + d3.btnH < 0 || d5 > d3.h)) for (var d6 = 0; d6 < d4.length; d6++) {
        var d7 = d4[d6];
        if (this.heroCol !== d6 || !this.showFocus) {
          d2.drawImage(d7.off, d7.x, d5 + d7.y);
          continue;
        }
        var d8 = Math.round(d7.w * 1.03),
          d9 = Math.round(d3.btnH * 1.03);
        d2.drawImage(d7.focus, d7.x - Math.round((d8 - d7.w) / 2), d5 + d7.y - Math.round((d9 - d3.btnH) / 2), d8, d9);
        d2.strokeStyle = "#fff", d2.lineWidth = Math.max(2, Math.round(0.12 * d3.em));
        bF(d2, d7.x - 4, d5 + d7.y - 4, d7.w + 8, d3.btnH + 8, d3.radius + 4), d2.stroke();
      }
    }, cZ.prototype.faces = function (d0) {
      for (var d1 = this.glass ? "glass\n" : "", d2 = 0; d2 < d0.length; d2++) d1 += (d0[d2].icon || "") + d0[d2].text + "\n";
      if (this.heroBtns && this.heroBtnKey === d1) return this.heroBtns;
      bY(this.heroBtns);
      var d3 = this.geom,
        d4 = "700 " + d3.btnSize + "px " + bR;
      this.ctx.font = d4;
      var row = 0, available = d3.w - d3.heroLeft * 2;
      for (var d5 = d3.heroLeft, d6 = [], d7 = 0; d7 < d0.length; d7++) {
        var d8 = Math.min(available, d0[d7].icon ? d3.btnH : Math.round(this.ctx.measureText(d0[d7].text).width) + d3.btnPadX * 2);
        if (d5 > d3.heroLeft && d5 + d8 > d3.w - d3.heroLeft) {
          row++, d5 = d3.heroLeft;
        }
        d6.push({
          x: d5,
          y: row * (d3.btnH + d3.btnGap),
          w: d8,
          off: this.face(d0[d7], d8, d4, false),
          focus: this.face(d0[d7], d8, d4, true)
        }), d5 += d8 + d3.btnGap;
      }
      for (var index = 0; index < d6.length; index++) d6[index].y -= row * (d3.btnH + d3.btnGap);
      return this.heroBtns = d6, this.heroBtnKey = d1, d6;
    }, cZ.prototype.face = function (d0, d1, d2, d3) {
      var d4 = this.geom,
        d5 = bB(d1, d4.btnH),
        d6 = d5.getContext("2d"),
        d7 = d0.icon ? d4.btnH / 2 : this.glass ? Math.round(0.7 * d4.em) : d4.radius;
      if (bF(d6, 0, 0, d1, d4.btnH, d7), d6.clip(), this.glass ? (d6.fillStyle = d3 ? "rgba(255,255,255,.9)" : "rgba(255,255,255,.16)", d6.fillRect(0, 0, d1, d4.btnH), bF(d6, 0.75, 0.75, d1 - 1.5, d4.btnH - 1.5, d7 - 0.75), d6.strokeStyle = d3 ? "rgba(255,255,255,.4)" : "rgba(255,255,255,.28)", d6.lineWidth = 1.5, d6.stroke()) : (d6.fillStyle = d3 || d0.id === "play" ? "#f1f1f1" : "#242424", d6.fillRect(0, 0, d1, d4.btnH)), d6.fillStyle = d3 || d0.id === "play" ? "#000000" : "#f1f1f1", d6.textAlign = "center", d6.textBaseline = "middle", d0.icon) {
        var d8 = d1 / 2,
          d9 = d4.btnH / 2,
          da = d4.btnH * 0.28;
        if (d6.strokeStyle = d6.fillStyle, d6.lineWidth = Math.max(1.5, d4.btnH * 0.06), d0.icon === "info") return d6.beginPath(), d6.arc(d8, d9, da, 0, Math.PI * 2), d6.stroke(), d6.font = "800 " + Math.round(da * 1.5) + "px " + bR, d6.fillText("i", d8, d9 + da * 0.08), d5;
        if (d0.icon === "check" || d0.icon === "checked") return d6.beginPath(), d6.arc(d8, d9, da, 0, Math.PI * 2), d0.icon === "checked" ? (d6.fill(), d6.strokeStyle = d3 || d0.id === "play" ? "#fff" : this.glass ? "rgba(0,0,0,.6)" : "#000") : d6.stroke(), d6.lineCap = "round", d6.lineJoin = "round", d6.lineWidth = Math.max(2, d4.btnH * 0.08), d6.beginPath(), d6.moveTo(d8 - da * 0.45, d9 + da * 0.02), d6.lineTo(d8 - da * 0.12, d9 + da * 0.38), d6.lineTo(d8 + da * 0.5, d9 - da * 0.35), d6.stroke(), d5;
        if (d0.icon === "react") return d6.beginPath(), d6.arc(d8, d9, da, 0, Math.PI * 2), d6.stroke(), d6.beginPath(), d6.arc(d8 - da * 0.35, d9 - da * 0.25, da * 0.12, 0, Math.PI * 2), d6.arc(d8 + da * 0.35, d9 - da * 0.25, da * 0.12, 0, Math.PI * 2), d6.fill(), d6.beginPath(), d6.arc(d8, d9 + da * 0.05, da * 0.55, Math.PI * 0.15, Math.PI * 0.85), d6.stroke(), d5;
        var db = da * 0.9;
        return d6.beginPath(), d6.moveTo(d8 - db * 0.9, d9 - db * 0.35), d6.lineTo(d8 - db * 0.45, d9 - db * 0.35), d6.lineTo(d8 + db * 0.05, d9 - db * 0.8), d6.lineTo(d8 + db * 0.05, d9 + db * 0.8), d6.lineTo(d8 - db * 0.45, d9 + db * 0.35), d6.lineTo(d8 - db * 0.9, d9 + db * 0.35), d6.closePath(), d6.fill(), d6.lineCap = "round", d0.icon === "sound" ? (d6.beginPath(), d6.arc(d8 + db * 0.1, d9, db * 0.5, -Math.PI / 4, Math.PI / 4), d6.stroke(), d6.beginPath(), d6.arc(d8 + db * 0.1, d9, db * 0.9, -Math.PI / 4, Math.PI / 4), d6.stroke()) : (d6.beginPath(), d6.moveTo(d8 + db * 0.3, d9 - db * 0.4), d6.lineTo(d8 + db * 1, d9 + db * 0.4), d6.moveTo(d8 + db * 1, d9 - db * 0.4), d6.lineTo(d8 + db * 0.3, d9 + db * 0.4), d6.stroke()), d5;
      }
      return d6.font = d2, d6.fillText(bG(d6, d0.text, d1 - d4.btnPadX), Math.round(d1 / 2), Math.round(d4.btnH / 2)), d5;
    }, cZ.prototype.scoreLine = function (d0, d1, d2, d3) {
      var d4 = this.geom.em,
        d5 = Math.round(1.1 * d4),
        d6 = d3 - 0.36 * d4,
        d7 = 0.95 * d4;
      d0.font = "700 " + Math.round(1 * d4) + "px " + bR, d0.textBaseline = "alphabetic";
      var d8 = function (du) {
          d0.fillStyle = "#fff", d0.fillText(du, d2, d3), d2 += Math.round(d0.measureText(du).width) + d5;
        },
        d9 = function (du, dv, dw) {
          d0.save(), d0.font = "800 " + Math.round(0.62 * d4) + "px " + bR;
          var dx = Math.round(d0.measureText(du).width) + Math.round(0.5 * d4),
            dy = Math.round(0.8 * d4),
            dz = Math.round(d6 - dy / 2);
          d0.fillStyle = dv, bF(d0, d2, dz, dx, dy, Math.round(0.15 * d4)), d0.fill(), d0.fillStyle = dw, d0.textAlign = "center", d0.textBaseline = "middle", d0.fillText(du, d2 + dx / 2, dz + dy / 2 + 1), d0.restore(), d0.font = "700 " + Math.round(1 * d4) + "px " + bR, d0.textAlign = "left", d0.textBaseline = "alphabetic", d2 += dx + Math.round(0.45 * d4);
        };
      if (d1.imdb !== null && (d9("IMDb", "#f5c518", "#000"), d8(d1.imdb.toFixed(1))), d1.tmdb !== null && (d9("TMDB", "#01b4e4", "#0d253f"), d8(d1.tmdb.toFixed(1))), d1.tomatometer !== null && !this.geom.narrow) {
        var da = d1.tomatometer >= 60,
          db = d7 * 0.48,
          dc = d2 + d7 / 2,
          dd = da ? d6 + db * 0.2 : d6;
        if (d0.fillStyle = da ? "#fa320a" : "#0ac855", d0.beginPath(), da) d0.arc(dc, dd, db, 0, Math.PI * 2);else {
          for (var df = 0; df < 12; df++) {
            var dg = df / 12 * Math.PI * 2,
              dh = db * (df % 2 ? 1.05 : 0.7),
              di = dc + Math.cos(dg) * dh,
              dj = dd + Math.sin(dg) * dh;
            df ? d0.lineTo(di, dj) : d0.moveTo(di, dj);
          }
          d0.closePath();
        }
        d0.fill(), da && (d0.fillStyle = "#0ac855", d0.beginPath(), d0.ellipse(dc + db * 0.25, dd - db * 0.95, db * 0.55, db * 0.25, -0.5, 0, Math.PI * 2), d0.fill()), d2 += Math.round(d7) + Math.round(0.4 * d4), d8(d1.tomatometer + "%");
      }
      if (d1.audience !== null && !this.geom.narrow) {
        var da = d1.audience >= 60,
          dk = d7 * 0.8,
          dl = d2 + (d7 - dk) / 2,
          dm = d6 - d7 / 2,
          dp = d7 * 0.62,
          dq = d6 + d7 / 2 - dp;
        d0.save(), d0.beginPath(), d0.moveTo(dl, dq), d0.lineTo(dl + dk, dq), d0.lineTo(dl + dk * 0.85, dq + dp), d0.lineTo(dl + dk * 0.15, dq + dp), d0.closePath(), d0.clip(), d0.fillStyle = "#fff", d0.fillRect(dl, dq, dk, dp), d0.fillStyle = da ? "#fa320a" : "#0ac855";
        for (var ds = dk / 5, df = 0; df < 5; df += 2) d0.fillRect(dl + df * ds, dq, ds, dp);
        d0.restore(), d0.fillStyle = da ? "#ffd166" : "#a7e9b8", d0.beginPath(), d0.arc(dl + dk * 0.28, dq, dk * 0.22, 0, Math.PI * 2), d0.arc(dl + dk * 0.5, dm + dk * 0.22, dk * 0.24, 0, Math.PI * 2), d0.arc(dl + dk * 0.74, dq, dk * 0.22, 0, Math.PI * 2), d0.fill(), d2 += Math.round(d7) + Math.round(0.4 * d4), d8(d1.audience + "%");
      }
      return d2;
    }, cZ.prototype.reactionLine = function (d0, d1, d2, d3) {
      var d4 = this.geom.em,
        d5 = Math.round(1.5 * d4),
        d6 = Math.round(d3 - 0.36 * d4 - d5 / 2),
        d7 = Math.round(1.05 * d4);
      d0.font = "600 " + Math.round(0.9 * d4) + "px " + bR, d0.textAlign = "left", d0.textBaseline = "alphabetic";
      for (var d8 = 0; d8 < d1.length; d8++) {
        var d9 = d1[d8],
          da = bJ(d9.count),
          db = Math.round(d0.measureText(da).width),
          dc = Math.round(0.45 * d4) + d7 + Math.round(0.4 * d4) + db + Math.round(0.6 * d4);
        if (d2 + dc > this.geom.w - this.geom.heroLeft) break;
        d0.fillStyle = d9.mine ? "rgba(255,255,255,.3)" : "rgba(0,0,0,.35)", bF(d0, d2, d6, dc, d5, d5 / 2), d0.fill(), d9.icon && d0.drawImage(d9.icon, d2 + Math.round(0.45 * d4), d6 + Math.round((d5 - d7) / 2), d7, d7), d0.fillStyle = "#fff", d0.fillText(da, d2 + Math.round(0.45 * d4) + d7 + Math.round(0.4 * d4), d3), d2 += dc + Math.round(0.4 * d4);
      }
    }, cZ.prototype.composeHero = function (d0, d1, d2) {
      if (this.geom.narrow) {
        var mobile = bB(this.geom.w, this.geom.heroH), context = mobile.getContext("2d");
        context.fillStyle = "#000000";
        context.fillRect(0, this.geom.bannerTop + this.geom.bannerH, this.geom.w, this.geom.heroH);
        this.mobileHeroStack(context, d0);
        return mobile;
      }
      for (var d3 = this.geom, d4 = 0;; d4++) {
        for (var d5 = bB(d3.w, d3.heroH), d6 = d5.getContext("2d"), d7 = this.sceneData.rows, d8 = d7.length > 0 && d7[0].style === "providers", d9 = [[d6.createLinearGradient(0, 0, 0, d3.heroH * (d8 ? 0.3 : 0.16)), d8 ? "rgba(0,0,0,.7)" : "rgba(0,0,0,.45)", "rgba(0,0,0,0)"], [d6.createLinearGradient(0, d3.heroH * 0.65, 0, d3.heroH), "rgba(0,0,0,0)", "#000000"], [d6.createLinearGradient(0, d0.detail ? 0 : d3.heroH, d3.w * (d0.detail ? 0.78 : 0.6), 0), d0.detail ? "rgba(0,0,0,.98)" : "rgba(0,0,0,.85)", "rgba(0,0,0,0)"]], da = 0; da < d9.length; da++) d9[da][0].addColorStop(0, d9[da][1]), d9[da][0].addColorStop(1, d9[da][2]), d6.fillStyle = d9[da][0], d6.fillRect(0, 0, d3.w, d3.heroH);
        if (d0.detail && d3.narrow) {
          var detailScrim = d6.createLinearGradient(0, 0, 0, d3.heroH);
          detailScrim.addColorStop(0, "rgba(0,0,0,0)"), detailScrim.addColorStop(0.35, "rgba(0,0,0,.65)"), detailScrim.addColorStop(1, "rgba(0,0,0,.9)");
          d6.fillStyle = detailScrim, d6.fillRect(0, 0, d3.w, d3.heroH);
        }
        var db = this.heroStack(d6, d0, d1, d2, d4);
        if (db >= 0 || d4 >= 4) return d5;
        bC(d5);
      }
    }, cZ.prototype.mobileHeroStack = function (ctx, hero) {
      var geom = this.geom, em = geom.em, left = geom.heroLeft, width = geom.w - left * 2;
      var cursor = geom.bannerTop + geom.bannerH + 1.8 * em;
      ctx.textAlign = "left", ctx.textBaseline = "alphabetic", ctx.fillStyle = "#f1f1f1";
      ctx.font = "700 " + Math.round(1.6 * em) + "px " + bR;
      var titles = bI(ctx, hero.title, width, 2);
      for (var index = 0; index < titles.length; index++) {
        ctx.fillText(titles[index], left, cursor), cursor += Math.round(1.85 * em);
      }
      if (hero.meta) {
        ctx.fillStyle = "#b3b3b3", ctx.font = Math.round(0.9 * em) + "px " + bR;
        ctx.fillText(bG(ctx, hero.meta, width), left, cursor), cursor += Math.round(1.65 * em);
      }
      if (hero.scores) this.scoreLine(ctx, hero.scores, left, cursor), cursor += Math.round(1.65 * em);
      var firstButton = this.faces(hero.buttons)[0] || { y: 0 };
      var buttonTop = geom.heroH - geom.heroBottom - geom.btnH + firstButton.y;
      var lineHeight = Math.round(1.4 * em), count = Math.max(0, Math.min(2, Math.floor((buttonTop - cursor - em * 0.4) / lineHeight)));
      ctx.fillStyle = "#b3b3b3", ctx.font = Math.round(1 * em) + "px " + bR;
      var lines = this.hideSynopsis || !count ? [] : bI(ctx, hero.overview, width, count);
      for (var line = 0; line < lines.length; line++) ctx.fillText(lines[line], left, cursor + line * lineHeight);
    }, cZ.prototype.detailStack = function (ctx, hero, logo, level) {
      var geom = this.geom, em = geom.em, left = geom.heroLeft;
      var width = geom.narrow ? geom.w - left * 2 : geom.w * (geom.short ? 0.62 : 0.44);
      var firstButton = this.faces(hero.buttons)[0] || { y: 0 };
      var bottom = geom.heroH - geom.heroBottom - geom.btnH + firstButton.y - em;
      var lineHeight = Math.round(1.5 * em);
      ctx.textAlign = "left", ctx.textBaseline = "alphabetic";
      ctx.font = Math.round(1.05 * em) + "px " + bR;
      var lines = this.hideSynopsis ? [] : bI(ctx, hero.overview, width, level > 1 ? 1 : geom.short ? 2 : 3);
      ctx.fillStyle = "#e0e0e0";
      for (var index = lines.length - 1; index >= 0; index--) {
        ctx.fillText(lines[index], left, bottom), bottom -= lineHeight;
      }
      if (lines.length) bottom -= Math.round(0.35 * em);
      // Detail summaries stay compact; all reaction actions remain available below.
      if (hero.scores && level < 3) {
        this.scoreLine(ctx, hero.scores, left, bottom), bottom -= Math.round(1.9 * em);
      }
      if (hero.meta) {
        ctx.font = Math.round(0.95 * em) + "px " + bR, ctx.fillStyle = "#b3b3b3";
        ctx.fillText(bG(ctx, hero.meta, width), left, bottom), bottom -= Math.round(1.5 * em);
      }
      if (logo && logo.width) {
        var logoHeight = Math.min(4.5 * em, logo.height * Math.min(22 * em, width) / logo.width);
        var logoWidth = logo.width * logoHeight / logo.height;
        ctx.drawImage(logo, left, bottom - logoHeight, logoWidth, logoHeight);
        return bottom - logoHeight - em;
      }
      ctx.fillStyle = "#f1f1f1", ctx.font = "700 " + Math.round((geom.narrow ? 2 : 2.6) * em) + "px " + bR;
      var titleLines = bI(ctx, hero.title, width, 2), titleHeight = Math.round((geom.narrow ? 2.3 : 2.9) * em);
      for (var titleIndex = titleLines.length - 1; titleIndex >= 0; titleIndex--) {
        ctx.fillText(titleLines[titleIndex], left, bottom), bottom -= titleHeight;
      }
      return bottom;
    }, cZ.prototype.heroStack = function (d0, d1, d2, d3, d4) {
      if (d1.detail) return this.detailStack(d0, d1, d2, d4);
      var d5 = this.geom,
        d6 = d5.heroLeft,
        d7 = d5.em,
        d8 = d5.heroH - d5.heroBottom - d5.btnH - Math.round(1.2 * d7) + (this.faces(d1.buttons)[0] || { y: 0 }).y,
        d9 = d5.narrow ? d5.w - d5.heroLeft * 2 : d5.w * (d5.short ? 0.6 : 0.4);
      if (d0.textBaseline = "alphabetic", d4 < 1 && (d1.scores || d1.reactions && d1.reactions.length)) {
        d8 -= Math.round(0.2 * d7);
        var da = d6;
        d1.scores && (da = this.scoreLine(d0, d1.scores, d6, d8)), d1.reactions && d1.reactions.length && this.reactionLine(d0, d1.reactions, da, d8), d8 -= Math.round(1.7 * d7);
      }
      if (d4 < 2 && d1.people.length && !this.hideSynopsis) {
        var db = Math.round(1.3 * d7);
        d0.font = Math.round(0.9 * d7) + "px " + bR;
        for (var dc = d1.people.length - 1; dc >= 0; dc--) {
          var dd = d1.people[dc].label,
            df = d0.measureText(dd).width;
          d0.fillStyle = "#777", d0.fillText(dd, d6, d8), d0.fillStyle = "#bcbcbc", d0.fillText(bG(d0, d1.people[dc].names, d9 - df), d6 + df, d8), d8 -= db;
        }
        d8 -= Math.round(0.4 * d7);
      }
      var dg = Math.round(1.54 * d7);
      d0.font = Math.round(1.1 * d7) + "px " + bR;
      var dh = this.hideSynopsis ? [] : bI(d0, d1.overview, d9, d4 >= 4 ? 1 : d4 >= 3 ? 2 : 3),
        di = d8 - (dh.length - 1) * dg - Math.round(0.9 * d7);
      d0.fillStyle = "#fff";
      for (var dj = 0; dj < dh.length; dj++) d0.fillText(dh[dj], d6, d8 - (dh.length - 1 - dj) * dg);
      dh.length || (di = d8 + Math.round(0.4 * d7));
      var dk = di;
      if (d1.rating || d1.tagline) {
        var dl = di - Math.round(0.6 * d7),
          dm = d6;
        if (d0.font = "700 " + Math.round(0.85 * d7) + "px " + bR, d1.rating) {
          var dp = Math.round(d0.measureText(d1.rating).width) + Math.round(0.8 * d7),
            dq = Math.round(1.3 * d7);
          d0.strokeStyle = "rgba(255,255,255,.7)", d0.lineWidth = Math.max(1, Math.round(0.08 * d7)), d0.strokeRect(dm + 0.5, dl - dq + Math.round(0.3 * d7) + 0.5, dp, dq), d0.fillStyle = "#fff", d0.fillText(d1.rating, dm + Math.round(0.4 * d7), dl), dm += dp + Math.round(0.8 * d7);
        }
        d1.tagline && (d0.fillStyle = "#e5e5e5", d0.font = Math.round(0.95 * d7) + "px " + bR, d0.fillText(bG(d0, d1.tagline, d9 - (dm - d6)), dm, dl)), dk = dl - Math.round(1.4 * d7);
      }
      if (d1.meta) {
        var ds = dk - Math.round(0.4 * d7);
        d0.font = Math.round(1 * d7) + "px " + bR, d0.fillStyle = "#bcbcbc", d0.fillText(bG(d0, d1.meta, d9), d6, ds), dk = ds - Math.round(1.4 * d7);
      }
      var du = Math.round(5 * d7),
        dv = dk - Math.round(0.9 * d7),
        dw = dv - du;
      if (d2 && d2.width) {
        var dx = Math.min(du, d2.height * Math.min(20 * d7, d9) / d2.width),
          df = d2.width * dx / d2.height;
        d0.drawImage(d2, d6, dv - dx, df, dx);
      } else {
        if (!d3) {
          var dy = d5.narrow ? d9 : d5.w * 0.44;
          d0.fillStyle = "#fff";
          var dz = 3.2;
          for (d0.font = "900 " + Math.round(dz * d7) + "px " + bR; dz > 2 && d0.measureText(d1.title).width > dy;) dz -= 0.2, d0.font = "900 " + Math.round(dz * d7) + "px " + bR;
          for (var dA = bI(d0, d1.title, dy, 2), dx = Math.round(dz * d7 * 1.05), dB = 0; dB < dA.length; dB++) d0.fillText(dA[dB], d6, dv - (dA.length - 1 - dB) * dx);
        }
      }
      if (!d1.type) return dw;
      var dC = dw - Math.round(0.8 * d7),
        dD = Math.round(1.5 * d7),
        dE = Math.round(0.8 * d7);
      d0.fillStyle = "#b9b9b9", d0.font = "700 " + dE + "px " + bR;
      var dF = dC - Math.round((dD - dE) * 0.72 / 2);
      return dC - dD;
    }, cZ.prototype.paintRow = function (d0, d1) {
      var d2 = this.ctx,
        d3 = this.geom,
        d4 = Math.round(d0.y - this.scrollY);
      if (!(d4 + rowTitleH(d0, d3) + d0.cardH + d3.metaH < 0 || d4 > d3.h)) {
        if (d0.skeleton) return this.skeleton(d0, d4);
        d2.fillStyle = "#e5e5e5", d2.font = this.titleFont, d2.textBaseline = "alphabetic", d0.title && d2.fillText(d0.title, d3.pad, d4 + d3.titleSize);
        for (var d5 = d4 + rowTitleH(d0, d3), d6 = d1 === this.row ? this.panX : d0.pan, d7 = -1, d8 = 0; d8 < d0.cards.length; d8++) {
          if (this.showFocus && this.heroCol < 0 && d1 === this.row && d8 === this.col) {
            d7 = d8;
            continue;
          }
          this.card(d0, d0.cards[d8], d5, d6, false);
        }
        if (d7 >= 0 && this.card(d0, d0.cards[d7], d5, d6, true), d0.style !== "tile" && rowShowsText(d0, d3)) for (var d9 = 0; d9 < d0.cards.length; d9++) {
          var da = Math.round(d0.cards[d9].x - d6);
          if (!(da + d0.cardW < 0 || da > d3.w)) {
            var db = this.meta(d0, d0.cards[d9]);
            db && d2.drawImage(db, da + d3.metaX, d5 + d0.cardH);
          }
        }
      }
    }, cZ.prototype.skeleton = function (d0, d1) {
      var d2 = this.ctx,
        d3 = this.geom;
      d2.fillStyle = "#5a5a5a", d2.font = this.titleFont, d2.textBaseline = "alphabetic", d2.fillText(d0.title, d3.pad, d1 + d3.titleSize);
      for (var d4 = d1 + d3.titleH, d5 = d4 + d0.cardH + this.em(0.9), d6 = 0; d6 < d0.cards.length; d6++) {
        var d7 = d0.cards[d6].x;
        if (d7 > d3.w) break;
        d2.fillStyle = "#2a2a2a", bF(d2, d7, d4, d0.cardW, d0.cardH, d3.radius), d2.fill(), rowShowsText(d0, d3) && (d2.fillStyle = "#242424", d2.fillRect(d7 + d3.metaX, d5, Math.round(d0.cardW * 0.55), Math.round(d3.metaSize * 0.8)), d2.fillRect(d7 + d3.metaX, d5 + d3.metaLine, Math.round(d0.cardW * 0.25), Math.round(d3.metaYearSize * 0.8)));
      }
    }, cZ.prototype.card = function (d0, d1, d2, d3, d4) {
      var d5 = this.ctx,
        d6 = this.geom,
        d7 = Math.round(d1.x - d3);
      if (!(d7 + d0.cardW < 0 || d7 > d6.w)) {
        var d8 = this.bitmap(d0, d1);
        if (!d4) {
          d8 ? d5.drawImage(d8, d7, d2) : this.plate(d1, d7, d2, d0.cardW, d0.cardH, this.cardLate(d1, d0));
          return;
        }
        var d9 = Math.round(d0.cardW * 1.035),
          da = Math.round(d0.cardH * 1.035),
          db = d7 - Math.round((d9 - d0.cardW) / 2),
          dc = d2 - Math.round((da - d0.cardH) / 2);
        d8 ? d5.drawImage(d8, db, dc, d9, da) : this.plate(d1, db, dc, d9, da, this.cardLate(d1, d0)), d5.strokeStyle = "#fff", d5.lineWidth = Math.max(2, Math.round(0.15 * d6.em)), bF(d5, db, dc, d9, da, d6.radius), d5.stroke();
      }
    }, cZ.prototype.cardLate = function (d0, d1) {
      return this.cardArtStages && !!d0.art && this.late(d0.art, d1.cardW);
    }, cZ.prototype.plate = function (d0, d1, d2, d3, d4, d5) {
      var d6 = this.ctx;
      if (d5) {
        var d7 = d0.lowImg;
        if (!d7 && d0.art && (d0.lowKey === void 0 && (d0.lowKey = this.art.keyFor(d0.art, o, true)), d7 = d0.lowImg = this.art.want(d0.lowKey, true)), d7) return bE(d6, d7, d3, d4, d0.focus, d1, d2);
        if (d0.blur && d0.blurBmp === void 0 && (d0.blurBmp = blur(d0.blur)), d0.blurBmp) return void d6.drawImage(d0.blurBmp, d1, d2, d3, d4);
      }
      d6.fillStyle = "#2f2f2f", d6.fillRect(d1, d2, d3, d4);
    }, cZ.prototype.bitmap = function (d0, d1) {
      if (d1.bmp && d1.bmpW === d0.cardW) return d1.bmp;
      var d2 = this.geom;
      if (d0.style === "providers") {
        var d3 = this.stripStyle,
          d4 = null;
        if (d3 === "icons" && d1.data.logo) {
          var d5 = bX(d1.data.logo, this.art);
          if (d5 === null) return null;
          d5 && (d4 = d5);
        }
        if (this.budget <= 0) return this.starved = true, null;
        this.budget--;
        var d6 = bB(d0.cardW, d0.cardH),
          d7 = d6.getContext("2d"),
          d8 = d1.brand || "#fff",
          d9 = d1.plate || d1.title;
        if (d7.textAlign = "center", d7.textBaseline = "middle", d3 === "icons") {
          var da = Math.round(0.45 * d2.em);
          if (bF(d7, 0, 0, d0.cardW, d0.cardH, Math.round(0.3 * d2.em)), d7.fillStyle = d1.active ? "rgba(255,255,255,.18)" : "rgba(0,0,0,.35)", d7.fill(), d7.globalAlpha = d1.active ? 1 : 0.55, d4) d7.drawImage(d4, da, da, d0.cardW - 2 * da, d0.cardH - 2 * da);else {
            var db = Math.round((d0.cardW - 2 * da) * 0.42),
              dc = d0.cardW - 2 * da - 2 * db;
            d7.fillStyle = "#fff";
            for (var dd = 0; dd < 4; dd++) {
              var df = da + dd % 2 * (db + dc),
                dg = da + Math.floor(dd / 2) * (db + dc);
              bF(d7, df, dg, db, db, Math.round(0.1 * d2.em)), d7.fill();
            }
          }
          return d7.globalAlpha = 1, d1.bmp = d6, d1.bmpW = d0.cardW, d6;
        }
        d3 === "tiles" ? (bF(d7, 0, 0, d0.cardW, d0.cardH, d2.radius), d7.fillStyle = bT(d8, 0.22), d7.fill(), d7.strokeStyle = d1.active ? "#fff" : "rgba(255,255,255,.18)", d7.lineWidth = 1, bF(d7, 0.5, 0.5, d0.cardW - 1, d0.cardH - 1, d2.radius), d7.stroke(), d7.fillStyle = "#fff") : d3 === "pills" ? (bF(d7, 0, 0, d0.cardW, d0.cardH, Math.round(d0.cardH / 2)), d7.fillStyle = d1.active ? "#fff" : "rgba(255,255,255,.1)", d7.fill(), d7.fillStyle = d1.active ? "#111" : "rgba(255,255,255,.7)") : d1.active ? (d7.fillStyle = "#fff", d7.fillRect(Math.round(d0.cardW * 0.15), d0.cardH - Math.max(2, Math.round(0.12 * d2.em)), Math.round(d0.cardW * 0.7), Math.max(2, Math.round(0.12 * d2.em))), d7.fillStyle = d8) : d7.fillStyle = "rgba(255,255,255,.45)", d7.font = "800 " + this.em(1) + "px " + bR;
        var dh = bG(d7, d9, d0.cardW - this.em(1));
        return d3 === "wordmarks" && (d7.strokeStyle = "rgba(0,0,0,.6)", d7.lineWidth = Math.max(2, Math.round(0.15 * d2.em)), d7.lineJoin = "round", d7.strokeText(dh, Math.round(d0.cardW / 2), Math.round(d0.cardH / 2))), d7.fillText(dh, Math.round(d0.cardW / 2), Math.round(d0.cardH / 2)), d1.bmp = d6, d1.bmpW = d0.cardW, d6;
      }
      if (d1.plate) {
        if (this.budget <= 0) return this.starved = true, null;
        this.budget--;
        var di = bB(d0.cardW, d0.cardH),
          dj = di.getContext("2d");
        return bF(dj, 0, 0, d0.cardW, d0.cardH, d2.radius), dj.fillStyle = d1.selected ? "#f1f1f1" : "#242424", dj.fill(), dj.strokeStyle = d1.selected ? "#f1f1f1" : "#3a3a3a", dj.lineWidth = 1, bF(dj, 0.5, 0.5, d0.cardW - 1, d0.cardH - 1, d2.radius), dj.stroke(), dj.fillStyle = d1.selected ? "#000000" : "#f1f1f1", dj.font = "700 " + this.em(d0.style === "season-tabs" ? 1 : 1.3) + "px " + bR, dj.textAlign = "center", dj.textBaseline = "middle", dj.fillText(bG(dj, d1.plate, d0.cardW - this.em(1.5)), Math.round(d0.cardW / 2), Math.round(d0.cardH / 2)), d1.bmp = di, d1.bmpW = d0.cardW, di;
      }
      if (d1.rank && (!d1.art || this.art.failed(d1.art, d0.cardW))) {
        if (this.budget <= 0) return this.starved = true, null;
        this.budget--;
        var dk = bB(d0.cardW, d0.cardH),
          dl = dk.getContext("2d");
        return bF(dl, 0, 0, d0.cardW, d0.cardH, d2.radius), dl.fillStyle = "#232323", dl.fill(), dl.fillStyle = "rgba(255,255,255,.35)", dl.font = "900 " + Math.round(d0.cardH * 0.5) + "px " + bR, dl.textAlign = "center", dl.textBaseline = "middle", dl.fillText(String(d1.rank), Math.round(d0.cardW / 2), Math.round(d0.cardH / 2)), d1.bmp = dk, d1.bmpW = d0.cardW, dk;
      }
      var dm = d1.art ? this.art.get(d1.art, d0.cardW) : null;
      if (!dm) return null;
      if (this.budget <= 0) return this.starved = true, null;
      var dp = null;
      if (d1.logo && (dp = this.art.get(d1.logo, cardLogoWidth(d0.cardW, d0.style)), !dp && !this.art.failed(d1.logo, cardLogoWidth(d0.cardW, d0.style)))) return null;
      var dq = null;
      if (d1.badge) {
        var ds = bX(d1.badge, this.art);
        if (ds === null) return null;
        ds && (dq = ds);
      }
      this.budget--;
      var du = bB(d0.cardW, d0.cardH),
        dv = du.getContext("2d");
      bF(dv, 0, 0, d0.cardW, d0.cardH, d2.radius), dv.clip(), bE(dv, dm, d0.cardW, d0.cardH, d1.focus);
      var dw = this.em(2.4);
      if (d1.rank && !d0.noText) {
        var dx = String(d1.rank);
        dv.font = "900 " + this.em(1.8) + "px " + bR;
        var dy = Math.round(dv.measureText(dx).width) + this.em(0.9);
        dv.fillStyle = "rgba(0,0,0,.75)", bF(dv, 0, d0.cardH - dw, dy + d2.radius, dw + d2.radius, d2.radius), dv.fill(), dv.fillStyle = "#fff", dv.textBaseline = "alphabetic", dv.fillText(dx, this.em(0.45), d0.cardH - this.em(0.55));
      }
      if (dp && dp.width) {
        if (bS(dv, d0.cardW, d0.cardH), d0.style === "top10") {
          var dz = Math.min(Math.round(d0.cardH * 0.22), dp.height * Math.round(d0.cardW * 0.7) / dp.width),
            dA = dp.width * dz / dp.height,
            dB = d1.rank ? dw + this.em(0.4) : this.em(0.6);
          dv.drawImage(dp, Math.round((d0.cardW - dA) / 2), d0.cardH - dB - dz, dA, dz);
        } else {
          var dz = Math.min(Math.round(d0.cardH * 0.3), dp.height * Math.round(d0.cardW * 0.55) / dp.width),
            dA = dp.width * dz / dp.height;
          dv.drawImage(dp, this.em(0.5), d0.cardH - this.em(0.5) - dz, dA, dz);
        }
      } else d0.style === "standard" && d1.title && bareArt(d1.art) && !d1.data.art_text && (bS(dv, d0.cardW, d0.cardH), this.wordmark(dv, d1.title, d0.cardW, d0.cardH));
      if (d1.progress) {
        var dC = Math.max(2, this.em(0.25));
        dv.fillStyle = "rgba(255,255,255,.3)", dv.fillRect(0, d0.cardH - dC, d0.cardW, dC), dv.fillStyle = "#f1f1f1", dv.fillRect(0, d0.cardH - dC, Math.round(d0.cardW * d1.progress / 100), dC);
      }
      if (dq) {
        var dD = Math.round(1.6 * d2.em),
          dE = d0.cardW - dD - Math.round(0.4 * d2.em),
          dF = d0.cardH - dD - Math.round(0.4 * d2.em);
        dv.fillStyle = "rgba(0,0,0,.55)", bF(dv, dE, dF, dD, dD, Math.round(0.2 * d2.em)), dv.fill(), dv.drawImage(dq, dE, dF, dD, dD);
      }
      return d1.data.badges && d1.data.badges.length && this.cornerBadges(dv, d1.data.badges, d0.cardW), d1.bmp = du, d1.bmpW = d0.cardW, d1.art && this.art.done(d1.art, d0.cardW), d1.art && this.cardArtStages && (this.art.done(d1.art, o, true), d1.lowImg = null), d1.logo && this.art.done(d1.logo, cardLogoWidth(d0.cardW, d0.style)), du;
    }, cZ.prototype.release = function () {
      this.heroBmp = bC(this.heroBmp), this.heroKey = "", this.hintBmp = bC(this.hintBmp), this.ringBmp = bC(this.ringBmp), this.heroBlurBmp = bC(this.heroBlurBmp), this.heroBlurKey = "", bY(this.heroBtns), this.heroBtns = null, this.heroBtnKey = "";
      for (var d0 = this.sceneData.rows, d1 = 0; d1 < d0.length; d1++) for (var d2 = d0[d1].cards, d3 = 0; d3 < d2.length; d3++) bZ(d2[d3]);
    }, cZ.prototype.releaseRows = function (d0) {
      for (var d1 = 0; d1 < d0.length; d1++) for (var d2 = d0[d1].cards, d3 = 0; d3 < d2.length; d3++) bZ(d2[d3]);
    }, cZ.prototype.trim = function (d0) {
      for (var d1 = this.sceneData.rows, d2 = this.heroCol >= 0 ? 0 : this.row, d3 = [], d4 = 0; d4 < d1.length; d4++) for (var d5 = d1[d4].cards, d6 = 0; d6 < d5.length; d6++) {
        var d7 = d5[d6];
        !d7.bmp && !d7.meta || d3.push({
          c: d7,
          d: Math.max(Math.abs(d4 - d2) * 3, Math.abs(d6 - this.col))
        });
      }
      if (!(d3.length <= d0)) {
        d3.sort(function (d8, d9) {
          return d8.d - d9.d;
        });
        for (var d6 = d0; d6 < d3.length; d6++) bZ(d3[d6].c);
      }
    }, cZ.prototype.meta = function (d0, d1) {
      if (d1.plate) return null;
      if (d1.meta && d1.metaW === d0.cardW) return d1.meta;
      if (this.budget <= 0) return this.starved = true, null;
      this.budget--;
      var d2 = this.ctx,
        d3 = this.geom,
        d4 = d0.cardW - d3.metaX,
        d5;
      d2.font = this.metaFont;
      var d6 = bI(d2, d1.title, d4, d3.metaLines),
        d7 = 0;
      for (d5 = 0; d5 < d6.length; d5++) d7 = Math.max(d7, Math.round(d2.measureText(d6[d5]).width));
      var d8 = d1.year ? String(d1.year) : "",
        d9 = d1.progressLabel ? d1.progressLabel : [d1.rating, d1.genre].filter(Boolean).join(" \u2022 ");
      d9 = d9 ? bG(d2, d9, d4) : "", d2.font = this.yearFont, d9 && (d7 = Math.max(d7, Math.round(d2.measureText(d9).width))), d8 && (d7 = Math.max(d7, Math.round(d2.measureText(d8).width)));
      var da = bB(Math.max(1, d7), d3.metaH),
        db = da.getContext("2d");
      db.textBaseline = "alphabetic", db.font = this.metaFont, db.fillStyle = "#e5e5e5";
      var dc = this.em(0.9) + d3.metaSize;
      for (d5 = 0; d5 < d6.length; d5++) db.fillText(d6[d5], 0, dc + d5 * d3.metaLine);
      return dc += (d6.length - 1) * d3.metaLine, db.font = this.yearFont, db.fillStyle = "#8c8c8c", d9 && (dc += d3.metaSubLine, db.fillText(d9, 0, dc)), d8 && db.fillText(d8, 0, dc + d3.metaSubLine), d1.meta = da, d1.metaW = d0.cardW, da;
    }, cZ.prototype.em = function (d0) {
      return Math.round(d0 * this.geom.em);
    }, cZ;
  }();
  function c1(cZ, d0, d1) {
    return cZ < d0 ? d0 : cZ > d1 ? d1 : cZ;
  }
  var c2 = true,
    c3 = [],
    c4 = 0,
    c5 = 0,
    c6 = 5000,
    c7 = 36;
  function c8(cZ) {
    var d0 = c3.indexOf(cZ);
    d0 >= 0 && c3.splice(d0, 1);
  }
  // Match Lampa Layer.frameUpdate; do not assume a sidebar is always visible.
  function nativeContentWidth() {
    var menu = document.querySelector(".wrap__left"), nav = document.querySelector(".navigation-bar");
    var rect = menu && menu.getBoundingClientRect();
    var menuWidth = rect ? rect.width : 0;
    var menuOffset = document.body.classList.contains("menu--always") || (rect && rect.left === 0 && Lampa.Platform.screen("light")) ? menuWidth : 0;
    var landscape = designNavigationIsSide(window.innerWidth,window.innerHeight);
    var navWidth = landscape && nav ? nav.getBoundingClientRect().width : 0;
    return Math.max(1,window.innerWidth - menuOffset - navWidth);
  }
  var c9 = function () {
      function cZ(d0) {
        var d1 = this;
        this.resume = null, this.network = new Lampa.Reguest(), this.html = $("<div class=\"nflx-canvas\"></div>"), this.canvas = document.createElement("canvas"), this.dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 1920 / window.innerWidth)), this.em = Math.max(window.innerWidth < 1000 ? 16 : 0, parseFloat(window.getComputedStyle(document.body).fontSize) || 16) * this.dpr, this.geom = geometry(Math.round(nativeContentWidth() * this.dpr), Math.round(window.innerHeight * this.dpr), this.em, {
          rowGap: parseFloat(Lampa.Storage.get("netflix_row_gap", "0.8")),
          radius: parseFloat(Lampa.Storage.get("netflix_card_radius", "0.6")),
          cardText: Lampa.Storage.get("netflix_card_text", "on") !== "off",
          dpr: this.dpr
        }), this.art = new Art(serverBaseUrl(), Lampa.Storage.get("netflix_webp", "on") === "on"), this.view = null, this.fadeBottom = true, this.cardArtStages = false, this.dirty = true, this.running = false, this.movingUntil = 0, this.wheelTimer = null, this.hudOn = false, this.hudAt = 0, this.hintAt = 0, this.hudFrames = 0, this.hudWorst = 0, this.hudLine = "", this.hudSub = "", this.lastFrame = 0, this.targetY = 0, this.targetX = 0, this.flingV = 0, this.flingRow = -1, this.resizeTimer = null, this.onResize = function () {
          d1.resizeTimer && clearTimeout(d1.resizeTimer), d1.resizeTimer = setTimeout(function () {
            d1.resizeTimer = null;
            var d3 = Lampa.Activity.active();
            d3 && d3.activity === d1.activity && d1.viewportStale() && d1.replaceSelf();
          }, 300);
        }, this.preview = new Preview({
          mount: function (d3) {
            if (d1.geom.narrow) d3.style.top = d1.geom.bannerTop / d1.dpr + "px";
            d1.html.prepend(d3);
          },
          box: function () {
            return {
              w: d1.geom.w / d1.dpr,
              h: (d1.geom.narrow ? d1.geom.bannerH : d1.geom.heroH) / d1.dpr,
              top: d1.geom.narrow ? d1.geom.bannerTop / d1.dpr : 0,
              contain: true
            };
          },
          busy: function () {
            return d1.art.pending() > 0;
          },
          onPlaying: function () {
            d1.view && (d1.view.setLive(true), d1.dirty = true);
          },
          onStop: function () {
            d1.view && d1.view.live && (d1.view.setLive(false), d1.dirty = true);
          }
        }), this.frame = function () {
          if (d1.running) {
            requestAnimationFrame(d1.frame);
            var d3 = d1.view,
              d4 = Date.now(),
              d5 = d1.lastFrame ? d4 - d1.lastFrame : 16;
            d1.lastFrame = d4;
            var d6 = d5 < 24;
            if (d1.flingV) {
              var d7 = d1.flingRow >= 0 ? d3.scene().rows[d1.flingRow] : null;
              d7 ? (d1.panRow(d1.flingRow, d7.pan + d1.flingV * d5), d1.flingRow === d3.row && (d3.panX = d1.targetX)) : (d1.targetY = c1(d1.targetY + d1.flingV * d5, 0, Math.max(0, d3.scene().height - d1.geom.h)), d3.scrollY = d1.targetY), d1.flingV *= Math.exp(-d5 / 325), d1.movingUntil = d4 + 150;
              var d8 = d7 ? d7.pan <= 0 || d7.pan >= Math.max(0, d7.width - d1.geom.w) : d1.targetY <= 0 || d1.targetY >= Math.max(0, d3.scene().height - d1.geom.h);
              if (d8 || Math.abs(d1.flingV) < 0.02) {
                var d9 = d1.flingRow;
                d1.flingV = 0, d1.flingRow = -1, d1.settleFocus(d9);
              }
              d1.dirty = true;
            }
            var da = false;
            Math.abs(d1.targetY - d3.scrollY) > 0.5 ? (d3.scrollY += (d1.targetY - d3.scrollY) * 0.24, da = true) : d3.scrollY = d1.targetY, Math.abs(d1.targetX - d3.panX) > 0.5 ? (d3.panX += (d1.targetX - d3.panX) * 0.3, da = true) : d3.panX = d1.targetX, d1.art.tick(d4, d1.movingUntil, d6) && (d1.dirty = true);
            var db = d1.geom.heroH - d3.scrollY;
            if (db <= 0 ? d1.preview.active() && d1.stopPreview() : d3.live && d1.preview.strip(db / d1.dpr), d1.hudFrames++, d5 > d1.hudWorst && (d1.hudWorst = d5), d4 - d1.hudAt >= 1000) {
              if (d1.hudOn = Lampa.Storage.get("netflix_debug", "off") === "on", d1.hudOn) {
                var dc = performance.memory,
                  dd = d1.canvas.getBoundingClientRect(),
                  df = dd.width ? " s" + (dd.width * d1.dpr / d1.geom.w).toFixed(2) + "/" + (dd.height * d1.dpr / d1.geom.h).toFixed(2) : "";
                d1.hudLine = d1.hudFrames + "fps " + Math.round(d1.hudWorst) + "ms art:" + d1.art.pending() + " cards:" + d3.composed() + " bb:" + d3.heroStage + (dc ? " " + Math.round(dc.usedJSHeapSize / 1048576) + "M" : "") + df + " e4ef5b2";
                var dg = surfaceStats(),
                  dh = d1.art.held(),
                  di = bx(),
                  dj = Lampa.Activity.all ? Lampa.Activity.all().length : 0;
                d1.hudSub = "bmp:" + dg.n + "/" + dg.mb + "M img:" + dh.n + "/" + dh.mb + "M pool:" + di.n + "/" + di.mb + "M scr:" + c4 + " loop:" + c5 + " act:" + dj + " vid:" + document.getElementsByTagName("video").length, d1.dirty = true;
              }
              d1.hudFrames = 0, d1.hudWorst = 0, d1.hudAt = d4;
            }
            d3.hintBobbing() && d4 - d1.hintAt >= 66 && (d1.dirty = true, d1.hintAt = d4), !(!d1.dirty && !da) && (d1.dirty = false, d3.draw(d6, da || d4 < d1.movingUntil ? 1 : 4) && (d1.dirty = true), d1.hudOn && d1.hudLine && d3.hud(d1.hudLine, d1.hudSub));
          }
        }, this.prefetchTimer = null, this.prefetched = {}, this.pollTimer = null, this.polls = 0;
        var d2 = d0;
        this.resume = d2 && d2.netflix_resume || null, c4++;
      }
      return cZ.prototype.viewportStale = function () {
        return Math.abs(nativeContentWidth() - this.geom.w / this.dpr) > 1 || Math.abs(window.innerHeight - this.geom.h / this.dpr) > 1;
      }, cZ.prototype.replaceSelf = function () {
        var d0 = Lampa.Activity.active();
        if (!(!d0 || d0.activity !== this.activity)) {
          var d1 = {};
          for (var d2 in d0) d2 !== "activity" && (d1[d2] = d0[d2]);
          var d3 = this.resumeState();
          d3 && (d1.netflix_resume = d3), Lampa.Activity.replace(d1, true);
        }
      }, cZ.prototype.resumeState = function () {
        var d0 = this.view;
        if (!d0) return null;
        for (var d1 = d0.scene().rows, d2 = d0.col, d3 = 0; d3 < d0.row && d3 < d1.length; d3++) d2 += d1[d3].cards.length;
        var d4 = d1[d0.row];
        return {
          rowId: d4 && d4.id || null,
          row: d0.row,
          col: d0.col,
          heroCol: d0.heroCol,
          flat: d2
        };
      }, cZ.prototype.retryResume = function () {
        var d0 = this.view,
          d1 = this.resume;
        if (!(!d0 || !d1)) {
          if (d1.heroCol >= 0) {
            this.resume = null, d0.heroCol = Math.min(d1.heroCol, Math.max(0, d0.heroCount() - 1)), this.moved();
            return;
          }
          var d2 = d0.scene().rows,
            d3 = -1;
          if (d1.rowId) {
            for (var d4 = 0; d4 < d2.length; d4++) if (d2[d4].id === d1.rowId) {
              d3 = d4;
              break;
            }
          }
          if (d3 < 0) {
            if (d1.rowId) return;
            if (d2.length && d2[0].style === "grid") {
              var d5 = Math.max(0, d1.flat);
              for (d3 = 0; d3 < d2.length - 1 && d5 >= d2[d3].cards.length;) d5 -= d2[d3].cards.length, d3++;
              d1.col = d5;
            } else d3 = Math.min(Math.max(0, d1.row), d2.length - 1);
          }
          var d6 = d2[d3];
          !d6 || d6.skeleton || !d6.cards.length || (this.resume = null, d0.heroCol = -1, d0.row = d3, d0.col = Math.min(Math.max(0, d1.col), d6.cards.length - 1), d6.focus = d0.col, this.moved());
        }
      }, cZ.prototype.onLong = function (d0, d1) {}, cZ.prototype.onFocus = function () {}, cZ.prototype.create = function () {
        return this.canvas.width = this.geom.w, this.canvas.height = this.geom.h, this.canvas.style.width = Math.round(this.geom.w / this.dpr) + "px", this.canvas.style.height = Math.round(this.geom.h / this.dpr) + "px", this.html.append(this.canvas), this.bindPointer(), window.addEventListener("resize", this.onResize), this.load(), this.render();
      }, cZ.prototype.activate = function () {
        var d0 = this.view;
        if (d0) {
          var d1 = d0.heroButton();
          if (d1) {
            d1.id !== "mute" && d1.id !== "react" && this.stopPreview(), this.onButton(d1);
            return;
          }
          if (!(d0.heroCol >= 0)) {
            var d2 = d0.scene().rows[d0.row];
            d2 && d2.cards[d0.col] && this.onCard(d2, d2.cards[d0.col]);
          }
        }
      }, cZ.prototype.show = function (d0) {
        var d1 = this;
        this.view && this.view.release();
        var d2 = new Renderer(this.canvas, this.geom, this.art);
        this.view = d2, d2.setScene(d0), d2.fadeBottom = this.fadeBottom, d2.cardArtStages = this.cardArtStages, d2.showFocus = c2, d2.glass = Lampa.Storage.get("netflix_glass", "off") === "on", d2.hideSynopsis = Lampa.Storage.get("netflix_synopsis", "on") === "off", d2.stripStyle = providerStripStyle(), d2.hintSeen = Lampa.Storage.get("netflix_strip_hint", "") === "seen", this.art.onload = function () {
          d1.dirty = true;
        }, d2.heroCol = d2.heroCount() ? 0 : -1, this.moved(), this.retryResume(), this.armPreview(), this.activity.loader(false), this.activity.toggle(), this.running || (this.running = true, c5++, requestAnimationFrame(this.frame));
      }, cZ.prototype.billboardShowing = function () {
        var d0 = this.view;
        return !!d0 && (d0.heroCol >= 0 || d0.row <= heroRowIndex(d0.scene())) && this.geom.heroH - d0.scrollY > 0;
      }, cZ.prototype.armPreview = function () {
        var d0 = this;
        if (this.billboardShowing()) {
          var d1 = this.view.scene().hero;
          if (!(!d1 || !d1.data)) {
            var d2 = d1.data;
            this.preview.arm(d2, function () {
              var d3 = d0.view && d0.view.scene().hero;
              return d0.billboardShowing() && !!d3 && d3.data === d2;
            });
          }
        }
      }, cZ.prototype.stopPreview = function () {
        this.preview.stop();
      }, cZ.prototype.moved = function () {
        var d0 = this.view,
          d1 = this.geom,
          d2 = d0.scene();
        if (d0.heroCol >= 0) {
          this.targetY = 0, this.movingUntil = Date.now() + 150, this.dirty = true;
          return;
        }
        var d3 = d2.rows[d0.row];
        if (d3) {
          d0.col >= d3.cards.length && (d0.col = d3.cards.length - 1), d0.col < 0 && (d0.col = 0);
          var d4 = rowTitleH(d3, d1) + d3.cardH + rowMetaH(d3, d1),
            d5 = d0.row <= heroRowIndex(d2) ? Math.max(0, d3.y + d4 - d1.rowGap - d1.h) : d3.y - Math.round((d1.h - d4) / 2);
          this.targetY = c1(d5, 0, Math.max(0, d2.height - d1.h));
          var d6 = d3.cards[d0.col];
          this.targetX = c1(d6.x + d3.cardW / 2 - d1.w / 2, 0, Math.max(0, d3.width - d1.w)), d3.pan = this.targetX, d3.focus = d0.col, this.movingUntil = Date.now() + 150, d0.trim(parseInt(Lampa.Storage.get("netflix_card_cache", "80"), 10) || 80), this.dirty = true, this.onFocus(), this.prefetch();
        }
      }, cZ.prototype.preparing = function (d0, d1, d2) {
        return this.stopPolling(), !d0 || !d0.preparing ? (this.polls = 0, false) : (this.polls === 0 && Lampa.Noty.show(tr(d0.rows ? "nflx_standin" : "nflx_preparing")), ++this.polls > c7 ? (this.polls = 0, d2(), true) : (this.pollTimer = setTimeout(d1, c6), true));
      }, cZ.prototype.stopPolling = function () {
        this.pollTimer && (clearTimeout(this.pollTimer), this.pollTimer = null);
      }, cZ.prototype.prefetch = function () {
        var d0 = this;
        this.prefetchTimer && (clearTimeout(this.prefetchTimer), this.prefetchTimer = null);
        var d1 = this.view;
        if (!(!d1 || d1.heroCol >= 0)) {
          var d2 = d1.scene().rows[d1.row],
            d3 = d2 && d2.cards[d1.col];
          if (!(!d3 || d3.plate || d2.style === "person")) {
            var d4 = d3.data;
            if (!(!d4 || !d4.tmdb_id)) {
              var d5 = (d4.media_type || "") + ":" + d4.tmdb_id;
              this.prefetched[d5] || (this.prefetchTimer = setTimeout(function () {
                d0.prefetchTimer = null, d0.prefetched[d5] = true, d0.network.native(titleUrl(d4), function () {}, function () {});
              }, 350));
            }
          }
        }
      }, cZ.prototype.bindPointer = function () {
        var d0 = this,
          d1 = this.canvas,
          d2 = Math.round(0.5 * this.em),
          d3 = 0,
          d4 = 0,
          d5 = 0,
          d6 = 0,
          d7 = "",
          d8 = -1,
          d9 = 0,
          da = 0,
          db = 0,
          dc = 0,
          dd = 0,
          df = function (dk) {
            var dl = d1.getBoundingClientRect();
            return {
              x: (dk.clientX - dl.left) * (dl.width ? d1.width / dl.width : 1),
              y: (dk.clientY - dl.top) * (dl.height ? d1.height / dl.height : 1)
            };
          },
          dg = function (dk, dl) {
            d7 = "", d8 = -1, d3 = d9 = dk, d4 = da = dl, db = Date.now(), dc = dd = 0, d0.flingV = 0, d0.flingRow = -1, d0.view && (d0.targetY = d0.view.scrollY), d5 = d0.targetY;
          },
          dh = function (dk, dl) {
            var dm = d0.view;
            if (!dm) return false;
            if (!d7) {
              var dp = dk - d3,
                dq = dl - d4;
              if (Math.abs(dp) < d2 && Math.abs(dq) < d2) return false;
              if (Math.abs(dq) >= Math.abs(dp)) d7 = "v";else {
                if (d4 < d0.geom.heroH - dm.scrollY) d7 = "hero";else {
                  d7 = "h", d8 = dm.rowAt(d4);
                  var ds = dm.scene().rows[d8];
                  d8 === dm.row && (d0.targetX = dm.panX, ds.pan = dm.panX), d6 = d8 < 0 ? 0 : ds.pan;
                }
              }
              dm.heroCol = -1;
            }
            var du = Date.now();
            return du > db && (dc = (d9 - dk) / (du - db), dd = (da - dl) / (du - db)), d9 = dk, da = dl, db = du, d0.movingUntil = du + 150, d7 === "v" ? (d0.targetY = c1(d5 + (d4 - dl), 0, Math.max(0, dm.scene().height - d0.geom.h)), dm.scrollY = d0.targetY) : d8 >= 0 && (d0.panRow(d8, d6 + (d3 - dk)), d8 === dm.row && (dm.panX = d0.targetX)), d0.dirty = true, true;
          },
          di = function () {
            var dk = d0.view;
            if (dk && d7) {
              if (Date.now() - db > 100 && (dc = dd = 0), d7 === "hero") {
                var dl = d9 - d3;
                swipeQualifies(dl, dc, d0.em) && d0.swipeHero(dl < 0 ? 1 : -1);
              } else d7 === "v" && Math.abs(dd) > 0.05 ? (d0.flingV = dd, d0.flingRow = -1) : d7 === "h" && d8 >= 0 && Math.abs(dc) > 0.05 ? (d0.flingV = dc, d0.flingRow = d8) : d0.settleFocus(d7 === "h" ? d8 : -1);
            }
            d7 = "", d8 = -1;
          };
        d1.addEventListener("touchstart", function (dk) {
          if (d0.pointerFocus(false), dk.touches[0]) {
            var dl = df(dk.touches[0]);
            dg(dl.x, dl.y);
          }
        }, {
          passive: true
        }), d1.addEventListener("touchmove", function (dk) {
          if (dk.touches[0]) {
            var dl = df(dk.touches[0]);
            dh(dl.x, dl.y) && dk.preventDefault();
          }
        }, {
          passive: false
        }), d1.addEventListener("touchend", function (dk) {
          if (dk.preventDefault(), d7) return di();
          if (dk.changedTouches[0]) {
            var dl = df(dk.changedTouches[0]);
            d0.tap(dl.x, dl.y);
          }
        }), d1.addEventListener("touchcancel", function () {
          d7 = "", d8 = -1;
        }), d1.addEventListener("click", function (dk) {
          var dl = df(dk);
          d0.tap(dl.x, dl.y);
        }), d1.addEventListener("mousemove", function (dk) {
          var dl = df(dk);
          d0.hover(dl.x, dl.y);
        });
        var dj = -1;
        d1.addEventListener("wheel", function (dk) {
          var dl = d0.view;
          if (dl) {
            if (dk.preventDefault(), Math.abs(dk.deltaX) > Math.abs(dk.deltaY)) {
              var dm = dl.rowAt(df(dk).y);
              if (dm < 0) return;
              dj = dm, d0.panRow(dm, dl.scene().rows[dm].pan + dk.deltaX);
            } else dj = -1, dl.heroCol = -1, d0.targetY = c1(d0.targetY + dk.deltaY, 0, Math.max(0, dl.scene().height - d0.geom.h));
            d0.movingUntil = Date.now() + 150, d0.dirty = true, d0.wheelTimer && clearTimeout(d0.wheelTimer), d0.wheelTimer = setTimeout(function () {
              d0.wheelTimer = null, d0.settleFocus(dj);
            }, 200);
          }
        }, {
          passive: false
        });
      }, cZ.prototype.panRow = function (d0, d1) {
        var d2 = this.view,
          d3 = d2.scene().rows[d0];
        if (d3) {
          var d4 = c1(d1, 0, Math.max(0, d3.width - this.geom.w));
          d3.pan = d4, d0 === d2.row && (this.targetX = d4), this.dirty = true;
        }
      }, cZ.prototype.settleFocus = function (d0) {
        var d1 = this.view;
        if (d1) {
          var d2 = d1.scene(),
            d3 = d0;
          if (d3 < 0) for (var d4 = this.targetY + this.geom.h / 2, d5 = 1 / 0, d6 = 0; d6 < d2.rows.length; d6++) {
            var d7 = d2.rows[d6];
            if (!d7.skeleton) {
              var d8 = d7.y + (rowTitleH(d7, this.geom) + d7.cardH + rowMetaH(d7, this.geom)) / 2,
                d9 = Math.abs(d8 - d4);
              d9 < d5 && (d5 = d9, d3 = d6);
            }
          }
          var da = d2.rows[d3];
          if (da) {
            for (var db = da.focus, dc = 0; dc < da.cards.length; dc++) if (da.cards[dc].x >= da.pan - 1) {
              db = dc;
              break;
            }
            da.focus = db, d1.row !== d3 && (d1.row = d3, d1.panX = da.pan, this.targetX = da.pan), d1.col = db, d1.trim(parseInt(Lampa.Storage.get("netflix_card_cache", "80"), 10) || 80), this.billboardShowing() ? this.armPreview() : this.stopPreview(), this.dirty = true;
          }
        }
      }, cZ.prototype.hover = function (d0, d1) {
        var d2 = this.view;
        if (d2) {
          this.pointerFocus(true);
          var d3 = d2.hitTest(d0, d1);
          if (d3 && "button" in d3) d2.heroCol !== d3.button && (d2.heroCol = d3.button, this.dirty = true);else {
            if (d3 && (d2.heroCol >= 0 || d2.row !== d3.row || d2.col !== d3.col)) {
              var d4 = d2.scene().rows[d3.row];
              d2.heroCol = -1, d2.row !== d3.row && (d2.panX = d4.pan, this.targetX = d4.pan), d2.row = d3.row, d2.col = d3.col, d4.focus = d3.col, this.dirty = true, this.onFocus();
            }
          }
          this.canvas.style.cursor = d3 ? "pointer" : "";
        }
      }, cZ.prototype.pointerFocus = function (d0) {
        c2 = d0;
        var d1 = this.view;
        d1 && d1.showFocus !== d0 && (d1.showFocus = d0, this.dirty = true);
      }, cZ.prototype.tap = function (d0, d1) {
        var d2 = this.view;
        if (d2) {
          var d3 = d2.hitTest(d0, d1);
          if (d3) {
            if ("button" in d3) d2.heroCol = d3.button;else {
              var d4 = d2.scene().rows[d3.row];
              d2.heroCol = -1, d2.row = d3.row, d2.col = d3.col, d4.focus = d3.col, d2.panX = d4.pan, this.targetX = d4.pan;
            }
            this.dirty = true, this.activate();
          }
        }
      }, cZ.prototype.stops = function () {
        var d0 = this.view,
          d1 = d0.scene(),
          d2 = heroRowIndex(d1),
          d3 = [];
        d2 > 0 && d3.push(0), d0.heroCount() && d3.push(-1);
        for (var d4 = d2; d4 < d1.rows.length; d4++) d1.rows[d4].skeleton || d3.push(d4);
        return d3;
      }, cZ.prototype.nextStop = function (d0) {
        var d1 = this.view,
          d2 = this.stops(),
          d3 = d2.indexOf(d1.heroCol >= 0 ? -1 : d1.row);
        if (d3 >= 0) return d2[d3 + d0];
        var d4 = d2.filter(function (d5) {
          return d0 > 0 ? d5 > d1.row : d5 >= 0 && d5 < d1.row;
        });
        return d4.length ? d0 > 0 ? d4[0] : d4[d4.length - 1] : d0 > 0 ? void 0 : d2[0];
      }, cZ.prototype.toStop = function (d0) {
        d0 < 0 ? this.toHero() : this.toRow(d0);
      }, cZ.prototype.toRow = function (d0) {
        var d1 = this.view,
          d2 = d1.scene().rows,
          d3 = d2[d0];
        if (!(!d3 || d3.skeleton)) {
          d0 > heroRowIndex(d1.scene()) && this.stopPreview();
          var d4 = d1.heroCol < 0 ? d2[d1.row] : null;
          d1.heroCol = -1, d1.row = d0;
          var d5 = d4 && (d4.style === "grid" && d3.style === "grid" || d4.wrapped && d3.wrapped && d4.style === d3.style);
          d1.col = d5 ? Math.min(d1.col, d3.cards.length - 1) : d3.focus, d1.panX = d3.pan, this.moved();
        }
      }, cZ.prototype.swipeHero = function (d0) {}, cZ.prototype.toHero = function () {
        this.view.heroCol = 0, this.moved(), this.armPreview();
      }, cZ.prototype.start = function () {
        var d0 = this;
        if (Lampa.Activity.active().activity === this.activity) {
          if (this.viewportStale()) return this.replaceSelf();
          if (c8(this), this.view && this.activity.loader(false), this.view) {
            var d1 = Lampa.Storage.get("netflix_glass", "off") === "on";
            d1 !== this.view.glass && (this.view.glass = d1);
          }
          this.dirty = true, Lampa.Controller.add("content", {
            toggle: function () {
              Lampa.Controller.collectionSet(d0.html), Lampa.Controller.collectionFocus(false, d0.html);
            },
            up: function () {
              d0.pointerFocus(true);
              var d2 = d0.nextStop(-1);
              d2 === void 0 ? Lampa.Controller.toggle("head") : d0.toStop(d2);
            },
            down: function () {
              d0.pointerFocus(true);
              var d2 = d0.nextStop(1);
              d2 !== void 0 && d0.toStop(d2);
            },
            left: function () {
              d0.pointerFocus(true);
              var d2 = d0.view;
              d2 && d2.heroCol > 0 ? (d2.heroCol--, d0.dirty = true) : d2 && d2.heroCol < 0 && d2.col > 0 ? (d2.col--, d0.moved()) : Lampa.Controller.toggle("menu");
            },
            right: function () {
              d0.pointerFocus(true);
              var d2 = d0.view;
              if (d2) {
                if (d2.heroCol >= 0) {
                  d2.heroCol < d2.heroCount() - 1 && (d2.heroCol++, d0.dirty = true);
                  return;
                }
                var d3 = d2.scene().rows[d2.row];
                d3 && d2.col < d3.cards.length - 1 && (d2.col++, d0.moved());
              }
            },
            enter: function () {
              d0.pointerFocus(true), d0.activate();
            },
            long: function () {
              var d2 = d0.view;
              if (!(!d2 || d2.heroCol >= 0)) {
                var d3 = d2.scene().rows[d2.row];
                d3 && d3.cards[d2.col] && d0.onLong(d3, d3.cards[d2.col]);
              }
            },
            back: function () {
              d0.stopPreview(), d0.onBack();
            }
          }), Lampa.Controller.toggle("content"), this.armPreview();
        }
      }, cZ.prototype.pause = function () {
        this.stopPreview(), this.cover();
      }, cZ.prototype.stop = function () {
        this.stopPreview(), this.cover();
      }, cZ.prototype.render = function () {
        return this.html;
      }, cZ.prototype.cover = function () {
        for (c8(this), c3.push(this); c3.length > cZ.KEEP;) c3.shift().release();
      }, cZ.prototype.release = function () {
        this.view && this.view.release(), this.art.keep([]);
      }, cZ.prototype.destroy = function () {
        c8(this), window.removeEventListener("resize", this.onResize), this.resizeTimer && clearTimeout(this.resizeTimer), this.prefetchTimer && clearTimeout(this.prefetchTimer), this.stopPolling(), this.preview.destroy(), this.running && c5--, this.running = false, c4--, this.network.clear(), this.release(), this.html.remove(), this.canvas.width = 0, this.network = null, this.view = null;
      }, cZ.KEEP = 1, cZ;
    }(),
    ca = ["fire", "nice", "think", "bore", "shit"];
  function cb() {
    var cZ = window.lampa_settings && window.lampa_settings.disable_features && window.lampa_settings.disable_features.reactions;
    return !cZ && !!Lampa.Storage.field("card_interfice_reactions");
  }
  function cc(cZ) {
    return serverBaseUrl() + "/img/reactions/" + cZ + ".svg";
  }
  var cd = {},
    cf = function () {};
  function cg() {
    for (var cZ = function (d1) {
        var d2 = ca[d1];
        if (cd[d2] !== void 0) return "continue";
        cd[d2] = null;
        var d3 = new Image();
        d3.onload = function () {
          var d4 = function () {
            cd[d2] = d3, cf();
          };
          d3.decode ? d3.decode().then(d4, d4) : d4();
        }, d3.onerror = function () {
          delete cd[d2];
        }, d3.src = cc(d2);
      }, d0 = 0; d0 < ca.length; d0++) cZ(d0);
  }
  function ch(cZ) {
    cf = cZ;
  }
  function ci(cZ) {
    return {
      method: cZ.media_type === "tv" ? "tv" : "movie",
      id: cZ.tmdb_id
    };
  }
  function cj(cZ) {
    var d0 = ci(cZ),
      d1 = Lampa.Storage.get("mine_reactions", {}) || {};
    return d1[d0.method + "_" + d0.id] || [];
  }
  function ck(cZ, d0) {
    var d1 = ci(cZ),
      d2 = Lampa.Storage.get("mine_reactions", {}) || {},
      d3 = d1.method + "_" + d1.id;
    d2[d3] || (d2[d3] = []), d2[d3].indexOf(d0) < 0 && d2[d3].push(d0), Lampa.Storage.set("mine_reactions", d2);
  }
  function cl(cZ, d0) {
    var d1 = cj(cZ);
    return d0.filter(function (d2) {
      return d2 && d2.counter > 0;
    }).sort(function (d2, d3) {
      return d3.counter - d2.counter;
    }).map(function (d2) {
      return {
        type: d2.type,
        icon: cd[d2.type] || null,
        count: d2.counter,
        mine: d1.indexOf(d2.type) >= 0
      };
    });
  }
  function cm(cZ, d0) {
    cg();
    var d1 = function (d2) {
      Lampa.Api.sources.cub.reactionsGet(ci(cZ), function (d3) {
        var d4 = cl(cZ, d3 && d3.result || []);
        if (!d4.length && d2) return d1(false);
        d0(d4);
      });
    };
    d1(true);
  }
  function co(cZ) {
    return cZ.map(function (d0) {
      return {
        type: d0.type,
        icon: cd[d0.type] || null,
        count: d0.count,
        mine: d0.mine
      };
    });
  }
  function cp(cZ, d0, d1) {
    var d2 = cj(cZ),
      d3 = ca.map(function (d4) {
        return {
          type: d4,
          template: "selectbox_icon",
          icon: "<img src=\"" + cc(d4) + "\" />",
          ghost: d2.indexOf(d4) >= 0,
          noenter: d2.indexOf(d4) >= 0,
          title: Lampa.Lang.translate("reactions_" + d4)
        };
      });
    Lampa.Select.show({
      title: Lampa.Lang.translate("title_reactions"),
      items: d3,
      onSelect: function (d4) {
        Lampa.Controller.toggle("content");
        var d5 = ci(cZ);
        Lampa.Api.sources.cub.reactionsAdd({
          method: d5.method,
          id: d5.id,
          type: d4.type
        }, function () {
          ck(cZ, d4.type);
          var d6 = d0.map(function (d8) {
              return {
                type: d8.type,
                counter: d8.count
              };
            }),
            d7 = d6.filter(function (d8) {
              return d8.type === d4.type;
            })[0];
          d7 ? d7.counter++ : d6.push({
            type: d4.type,
            counter: 1
          }), d1(cl(cZ, d6));
        }, function () {
          Lampa.Noty.show(Lampa.Lang.translate("reactions_ready"));
        });
      },
      onBack: function () {
        Lampa.Controller.toggle("content");
      }
    });
  }
  var cq = function () {
      var cZ = function (d0, d1) {
        return cZ = Object.setPrototypeOf || {
          __proto__: []
        } instanceof Array && function (d2, d3) {
          d2.__proto__ = d3;
        } || function (d2, d3) {
          for (var d4 in d3) Object.prototype.hasOwnProperty.call(d3, d4) && (d2[d4] = d3[d4]);
        }, cZ(d0, d1);
      };
      return function (d0, d1) {
        if (typeof d1 != "function" && d1 !== null) throw new TypeError("Class extends value " + String(d1) + " is not a constructor or null");
        cZ(d0, d1);
        function d2() {
          this.constructor = d0;
        }
        d0.prototype = d1 === null ? Object.create(d1) : (d2.prototype = d1.prototype, new d2());
      };
    }(),
    cs = 1500,
    cu = 4000,
    cv = 5;
  function cw(cZ) {
    if (cZ.tmdb_id) {
      var d0 = Lampa.Storage.get("netflix_season", {}) || {},
        d1 = d0[cZ.tmdb_id];
      return typeof d1 == "number" ? d1 : void 0;
    }
  }
  function cx(cZ, d0) {
    if (cZ.tmdb_id) {
      var d1 = Lampa.Storage.get("netflix_season", {}) || {};
      d1[cZ.tmdb_id] = d0, Lampa.Storage.set("netflix_season", d1);
    }
  }
  var CanvasDetail = function (cZ) {
      cq(d0, cZ);
      function d0(d1) {
        var d2 = cZ.call(this, d1) || this;
        return d2.data = null, d2.fadeBottom = false, d2.cardArtStages = true, d2.pendingTimer = null, d2.pendingPolls = 0, d2.reactions = null, d2.eps = [], d2.tiles = {
          title: "",
          seasons: []
        }, d2.levels = [], d2.original = "", d2.card = d1.card, !d2.card && d1.tmdb_id && (d2.card = {
          tmdb_id: Number(d1.tmdb_id),
          media_type: d1.media === "tv" ? "tv" : "movie",
          title: d1.title || "",
          netflix_id: d1.nid || void 0,
          provider: d1.provider || "netflix",
          source_id: d1.sid || d1.nid || void 0
        }), d2;
      }
      return d0.prototype.load = function () {
        var d1 = this,
          d2 = this.card;
        if (!d2 || !d2.tmdb_id) {
          this.activity.loader(false), setTimeout(b8, 0);
          return;
        }
        this.data = d2;
        var d3 = buildDetailScene(d2, null, void 0, this.geom, {
          episodes: d2.media_type === "tv",
          similar: true
        });
        this.setButtons(d3, d2), this.show(d3), cb() && (cm(d2, function (d4) {
          return d1.setReactions(d4);
        }), ch(function () {
          d1.reactions && d1.setReactions(co(d1.reactions));
        })), this.network.native(titleUrl(d2), function (d4) {
          return d1.fill(d4);
        }, function () {
          Lampa.Noty.show(tr("nflx_err_title"));
          var d4 = d1.view;
          if (d4) {
            var d5 = d4.scene();
            d5.rows = d5.rows.filter(function (d6) {
              return !d6.skeleton;
            }), layoutRows(d5, d1.geom), d1.dirty = true;
          }
        });
      }, d0.prototype.refill = function (d1) {
        var d2 = this;
        if (!(!d1.pending || this.pendingPolls >= cv)) {
          var d3 = this.pendingPolls === 0 ? cs : cu;
          this.pendingPolls++, this.pendingTimer = setTimeout(function () {
            d2.pendingTimer = null, !(d2.data !== d1 || !d2.view || !d2.network) && d2.network.native(titleUrl(d1), function (d4) {
              d2.data === d1 && d2.fill(d4);
            }, function () {});
          }, d3);
        }
      }, d0.prototype.overCard = function (d1) {
        var d2 = this.card;
        if (!d1.pending || !d2) return d1;
        var d3 = {},
          d4 = d2,
          d5 = d1;
        for (var d6 in d4) Object.prototype.hasOwnProperty.call(d4, d6) && (d3[d6] = d4[d6]);
        for (var d6 in d5) if (Object.prototype.hasOwnProperty.call(d5, d6)) {
          var d7 = d5[d6];
          d7 == null || d7 === "" || (d3[d6] = d7);
        }
        return d3;
      }, d0.prototype.destroy = function () {
        this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null), cZ.prototype.destroy.call(this);
      }, d0.prototype.fill = function (d1) {
        var d2 = this,
          d3 = this.view;
        if (d3) {
          d1 = this.overCard(d1), this.data = d1, this.original = d1.original_title || "", this.original || av(d1, function (db) {
            d2.data === d1 && (d2.original = db, d2.refreshMarks());
          }), this.refill(d1);
          var d4 = !!(d1.media_type === "tv" && d1.seasons && d1.seasons.length),
            d5 = buildDetailScene(d1, null, void 0, this.geom, {
              episodes: d4
            });
          this.setButtons(d5, d1), d3.setHero(d5.hero);
          var d6 = d3.scene();
          if (d3.releaseRows(d6.rows), d6.rows = d5.rows, d6.height = d5.height, d3.heroCol = Math.max(0, d3.heroCol), this.moved(), this.armPreview(), this.levels = [], this.tiles = {
            title: tr("nflx_seasons"),
            seasons: d1.seasons || []
          }, d4) {
            var d7 = d1.seasons,
              d8 = cw(d1),
              d9 = d7.some(function (db) {
                return db.season_number === d8;
              }) ? d8 : defaultSeason(d1),
              da = d1.first_season;
            da && da.episodes && da.episodes.length && da.season_number === d9 ? this.setEpisodes(da.episodes, d9) : this.loadSeason(d9);
          }
        }
      }, d0.prototype.loadSeason = function (d1) {
        var d2 = this,
          d3 = this.data,
          request = this.seasonRequest = (this.seasonRequest || 0) + 1;
        this.network.native(titleUrl(d3, "/season/" + d1), function (d4) {
          d2.data === d3 && d2.seasonRequest === request && d2.setEpisodes(d4.episodes || [], d1, false, d4.name);
        }, function () {
          if (d2.data === d3 && d2.seasonRequest === request) Lampa.Noty.show(tr("nflx_err_season") + " " + d1);
        });
      }, d0.prototype.setEpisodes = function (d1, d2, d3, d4) {
        var d5 = this.view;
        if (d5) {
          this.eps = d1;
          for (var d6 = this.data, d7 = d5.scene(), d8 = d5.heroCol < 0 ? d7.rows[d5.row] : null, d9 = 0; d9 < d7.rows.length && (d7.rows[d9].style === "episode" || d7.rows[d9].style === "season-tabs");) d9++;
          d9 && d5.releaseRows(d7.rows.slice(0, d9));
          var da = d1.length ? episodeRows(d1, d6, this.geom, d2, d4) : [];
          var tabs = seasonTabsRow(d6, d2, this.geom);
          if (tabs) da.unshift(tabs);
          d7.rows = da.concat(d7.rows.slice(d9));
          for (var db = 0; db < da.length; db++) this.paintProgress(da[db]);
          if (layoutRows(d7, this.geom), this.setButtons(d7, d6, d2), d3 && d1.length) d5.heroCol = -1, d5.row = tabs ? 1 : 0, d5.col = 0, d7.rows[d5.row].focus = 0, this.moved();else {
            if (d8) {
              var dc = d7.rows.indexOf(d8);
              if (dc < 0 && d8.style === "season-tabs" && tabs) dc = 0;
              dc < 0 && d8.style === "episode" && d1.length && (dc = tabs ? 1 : 0), dc < 0 ? d5.heroCol = 0 : d5.row = dc, this.moved();
            } else this.dirty = true;
          }
        }
      }, d0.prototype.paintProgress = function (d1) {
        var d2 = this.view;
        if (!(!d2 || !this.original)) {
          for (var d3 = false, d4 = 0; d4 < d1.cards.length; d4++) {
            var d5 = d1.cards[d4];
            if (d5.watch) {
              var d6 = ax(this.original, d5.watch.season, d5.watch.episode) || null;
              d6 !== d5.progress && (d5.progress = d6, d5.bmp && d2.releaseRows([{
                cards: [d5]
              }]), d3 = true);
            }
          }
          d3 && (this.dirty = true);
        }
      }, d0.prototype.start = function () {
        cZ.prototype.start.call(this), this.refreshMarks();
      }, d0.prototype.refreshMarks = function () {
        var d1 = this.view;
        if (!(!d1 || !this.data)) {
          var d2 = d1.scene();
          this.setButtons(d2, this.data, this.season);
          for (var d3 = 0; d3 < d2.rows.length; d3++) if (d2.rows[d3].style === "episode") this.paintProgress(d2.rows[d3]);
          this.dirty = true;
        }
      }, d0.prototype.onLong = function (d1, d2) {
        var d3 = this;
        if (!(d1.style !== "episode" || !d2.watch || !this.original)) {
          var d4 = d2.watch,
            d5 = this.original,
            d6 = ax(d5, d4.season, d4.episode) > 0,
            d7 = d4.episodes.map(function (d9) {
              return d9.number;
            }),
            d8 = d7.every(function (d9) {
              return ax(d5, d4.season, d9) > 0;
            });
          Lampa.Select.show({
            title: d2.title,
            items: [{
              title: tr(d6 ? "nflx_mark_unwatched" : "nflx_mark_watched"),
              season: false
            }, {
              title: tr(d8 ? "nflx_unmark_season" : "nflx_mark_season"),
              season: true
            }],
            onSelect: function (d9) {
              if (d9.season) {
                for (var da = 0; da < d7.length; da++) ay(d5, d4.season, d7[da], !d8);
              } else ay(d5, d4.season, d4.episode, !d6);
              d3.refreshMarks(), Lampa.Controller.toggle("content");
            },
            onBack: function () {
              Lampa.Controller.toggle("content");
            }
          });
        }
      }, d0.prototype.pickSeason = function () {
        var d1 = this,
          d2 = this.data,
          d3 = (d2.seasons || []).filter(function (d4) {
            return d4.season_number > 0;
          });
        Lampa.Select.show({
          title: tr("nflx_season"),
          items: d3.map(function (d4) {
            return {
              title: d4.name || tr("nflx_season") + " " + d4.season_number,
              season_number: d4.season_number
            };
          }),
          onSelect: function (d4) {
            cx(d2, d4.season_number), d1.loadSeason(d4.season_number), Lampa.Controller.toggle("content");
          },
          onBack: function () {
            Lampa.Controller.toggle("content");
          }
        });
      }, d0.prototype.setButtons = function (d1, d2, d3) {
        d1.hero && (this.season = d3, d1.hero.buttons = detailButtons(d2, d3, {
          muted: this.preview.muted(),
          reactions: cb(),
          watched: aE(d2),
          seen: this.original ? aA(this.original, d2) : void 0
        }), d1.hero.reactions = this.reactions);
      }, d0.prototype.setReactions = function (d1) {
        this.reactions = d1;
        var d2 = this.view;
        if (d2) {
          var d3 = d2.scene().hero;
          d3 && (d3.reactions = d1), this.dirty = true;
        }
      }, d0.prototype.onButton = function (d1) {
        var d2 = this,
          d3 = this.data;
        if (d3) {
          if (d1.id === "mute") {
            this.preview.setMuted(!this.preview.muted()), d1.icon = this.preview.muted() ? "mute" : "sound", this.dirty = true;
            return;
          }
          if (d1.id === "watched") {
            if (!this.original) return;
            var d4 = this.original,
              d5 = aA(d4, d3);
            Lampa.Select.show({
              title: (d3.title || "") + " \u2014 " + tr(d5 ? "nflx_unmark_title" : "nflx_mark_title"),
              items: [{
                title: tr("nflx_yes"),
                yes: true
              }, {
                title: tr("nflx_no"),
                yes: false
              }],
              onSelect: function (d6) {
                d6.yes && (aB(d4, d3, !d5), d2.refreshMarks()), Lampa.Controller.toggle("content");
              },
              onBack: function () {
                Lampa.Controller.toggle("content");
              }
            });
            return;
          }
          if (d1.id === "react") return cp(d3, this.reactions || [], function (d6) {
            return d2.setReactions(d6);
          });
          d1.id === "play" ? this.play(d3) : d1.id === "full" ? aZ(d3) : d1.id === "trailer" ? bb(d3, this.network) : d1.id === "season" && this.pickSeason();
        }
      }, d0.prototype.openTile = function (d1, d2) {
        var d3 = this,
          d4 = this.data;
        this.network.native(titleUrl(d4, "/season/" + d1), function (d5) {
          if (d3.data === d4) {
            if (d5.seasons && d5.seasons.length) {
              d3.levels.push(d3.tiles), d3.showTiles({
                title: d5.name || d2,
                seasons: d5.seasons
              });
              return;
            }
            cx(d4, d1), d3.setEpisodes(d5.episodes || [], d1, true, d5.name);
          }
        }, function () {
          Lampa.Noty.show(tr("nflx_err_season") + " " + (d2 || d1));
        });
      }, d0.prototype.showTiles = function (d1) {
        var d2 = this.view,
          d3 = this.data;
        if (!(!d2 || !d3 || !d3.seasons_grid)) {
          this.tiles = d1;
          for (var d4 = d2.scene(), d5 = -1, d6 = 0, d7 = 0; d7 < d4.rows.length; d7++) /^seasons(-\d+)?$/.test(d4.rows[d7].id || "") && (d5 < 0 && (d5 = d7), d6++);
          if (!(d5 < 0)) {
            d2.releaseRows(d4.rows.slice(d5, d5 + d6));
            var d8 = seasonRows(d1.seasons, d3.seasons_grid, d1.title, this.geom);
            d4.rows = d4.rows.slice(0, d5).concat(d8, d4.rows.slice(d5 + d6)), layoutRows(d4, this.geom), d2.heroCol = -1, d2.row = d5, d2.col = 0, d4.rows[d5].focus = 0, this.moved();
          }
        }
      }, d0.prototype.onCard = function (d1, d2) {
        if (d1.style === "season-tabs") {
          if (d2.data.season_number !== this.season) { cx(this.data, d2.data.season_number); this.loadSeason(d2.data.season_number); }
          return;
        }
        if (typeof d2.data.season_number == "number" && /^seasons(-\d+)?$/.test(d1.id || "")) return this.openTile(d2.data.season_number, d2.data.title || "");
        d1.style === "episode" ? b0(d2.data, d2.watch) : d1.style === "person" && d2.data.person ? b7(d2.data.person) : b1(d2.data);
      }, d0.prototype.play = function (d1) {
        var d2 = this;
        bd(d1, function () {
          return d2.refreshMarks();
        }, function (d3) {
          return d3 !== d2.season ? [] : d2.eps.map(function (d4) {
            return {
              number: d4.episode_number,
              name: d4.name || ""
            };
          });
        }, this.season);
      }, d0.prototype.onBack = function () {
        var d1 = this.view,
          d2 = d1 && d1.heroCol < 0 ? d1.scene().rows[d1.row] : null,
          d3 = this.levels.length && d2 && /^seasons(-\d+)?$/.test(d2.id || "") ? this.levels.pop() : void 0;
        if (d3) return this.showTiles(d3);
        Lampa.Activity.backward();
      }, d0;
    }(c9),
    cz = "https://frfx.adambh.dev/classics",
    cA = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"6 6 52 52\"><circle cx=\"32\" cy=\"32\" r=\"25\" fill=\"#8C7B63\"/><circle cx=\"32\" cy=\"32\" r=\"10\" fill=\"#000000\"/><g fill=\"#000000\"><circle cx=\"32\" cy=\"16\" r=\"5\"/><circle cx=\"32\" cy=\"48\" r=\"5\"/><circle cx=\"16\" cy=\"32\" r=\"5\"/><circle cx=\"48\" cy=\"32\" r=\"5\"/><circle cx=\"20.7\" cy=\"20.7\" r=\"4\"/><circle cx=\"43.3\" cy=\"20.7\" r=\"4\"/><circle cx=\"20.7\" cy=\"43.3\" r=\"4\"/><circle cx=\"43.3\" cy=\"43.3\" r=\"4\"/></g><circle cx=\"32\" cy=\"32\" r=\"3\" fill=\"#C9B79C\"/></svg>";
  function cB() {
    return Lampa.Storage.get("netflix_classics", "on") === "on";
  }
  function cC() {
    try {
      var cZ = window.netflix_providers = window.netflix_providers || [],
        d0 = cZ.map(function (d1) {
          return d1.id;
        }).indexOf("classics");
      return cB() ? (d0 >= 0 || cZ.push({
        id: "classics",
        name: tr("nflx_classics_name"),
        color: "#C9B79C",
        logo: "data:image/svg+xml," + encodeURIComponent(cA),
        base: cz,
        play: cJ
      }), true) : (d0 >= 0 && cZ.splice(d0, 1), false);
    } catch (d1) {
      return console.error("netflix: cannot register the classics tab", d1), false;
    }
  }
  var cD = "video.player-video__video",
    cE = null;
  function cF(cZ) {
    if (cZ.hasAttribute("crossorigin") && (cZ.removeAttribute("crossorigin"), !!/^https?:/i.test(cZ.getAttribute("src") || ""))) {
      cZ.load();
      var d0 = cZ.play();
      d0 && typeof d0["catch"] == "function" && d0["catch"](function () {});
    }
  }
  function cG(cZ) {
    if (!(!cZ || !cZ.querySelectorAll)) {
      var d0 = cZ;
      typeof d0.matches == "function" && d0.matches(cD) && cF(cZ);
      for (var d1 = cZ.querySelectorAll(cD), d2 = 0; d2 < d1.length; d2++) cF(d1[d2]);
    }
  }
  function cH() {
    cG(document), !cE && (cE = new MutationObserver(function (cZ) {
      for (var d0 = 0; d0 < cZ.length; d0++) for (var d1 = cZ[d0].addedNodes, d2 = 0; d2 < d1.length; d2++) {
        var d3 = d1[d2];
        d3.nodeType === 1 && cG(d3);
      }
    }), cE.observe(document.body, {
      childList: true,
      subtree: true
    }));
  }
  function cI() {
    cE && (cE.disconnect(), cE = null);
  }
  function cJ(cZ) {
    var d0 = sourceIdOf(cZ);
    if (!d0) return Lampa.Noty.show(tr("nflx_err_play"));
    var d1 = new XMLHttpRequest();
    d1.open("GET", withUsage(cz + "/play?item=" + encodeURIComponent(d0), "classics"), true), d1.timeout = 15000, d1.onload = function () {
      var d2 = "";
      try {
        d2 = String(JSON.parse(d1.responseText).url || "");
      } catch (d4) {
        d2 = "";
      }
      if (d1.status !== 200 || !/^https?:/i.test(d2)) return console.error("netflix: classics play answered", d1.status), Lampa.Noty.show(tr("nflx_err_play"));
      Lampa.Listener.follow("player", function (d5) {
        return d5.type === "destroy" ? (cI(), false) : true;
      }), cH();
      var d3 = {
        title: cZ.title || "",
        url: d2,
        type: "movie"
      };
      Lampa.Player.play(d3), Lampa.Player.playlist([d3]);
    }, d1.onerror = d1.ontimeout = function () {
      console.error("netflix: classics play fetch failed"), Lampa.Noty.show(tr("nflx_err_play"));
    }, d1.send();
  }
  var cK = function () {
    var cZ = function (d0, d1) {
      return cZ = Object.setPrototypeOf || {
        __proto__: []
      } instanceof Array && function (d2, d3) {
        d2.__proto__ = d3;
      } || function (d2, d3) {
        for (var d4 in d3) Object.prototype.hasOwnProperty.call(d3, d4) && (d2[d4] = d3[d4]);
      }, cZ(d0, d1);
    };
    return function (d0, d1) {
      if (typeof d1 != "function" && d1 !== null) throw new TypeError("Class extends value " + String(d1) + " is not a constructor or null");
      cZ(d0, d1);
      function d2() {
        this.constructor = d0;
      }
      d0.prototype = d1 === null ? Object.create(d1) : (d2.prototype = d1.prototype, new d2());
    };
  }();
  function openingTab() {
    return cM() && ALL_TAB_SHOWN ? ALL_TAB : "netflix";
  }
  function cM() {
    return Lampa.Storage.get("netflix_providers", "on") === "on";
  }
  var cN = {
    id: "netflix",
    name: "Netflix",
    color: "#E50914",
    logo: "/img/providers/netflix.svg"
  };
  function cO(cZ, d0) {
    return !!(cZ && d0 && (cZ === d0 || cZ.netflix_id && cZ.netflix_id === d0.netflix_id));
  }
  var CanvasHome = function (cZ) {
      cK(d0, cZ);
      function d0(d1) {
        var d2 = cZ.call(this, d1) || this;
        return d2.heroTimer = null, d2.onSetting = function (d3) {
          if (!(!d3 || !d2.view)) {
            if (d3.name === "netflix_country" || d3.name === "language" || d3.name === "netflix_continue") return d2.load();
            if (d3.name === "netflix_card_radius") {
              var d4 = parseFloat(String(d3.value));
              return d4 >= 0 ? (d2.geom.radius = Math.round(d4 * d2.em), d2.load()) : void 0;
            }
            if (d3.name === "netflix_strip") return d2.load();
            if (d3.name === "netflix_providers") return d2.tab = openingTab(), d2.load();
            if (d3.name === "netflix_classics") return cC(), d2.load();
            if (d3.name === "netflix_card_text") return d2.geom.cardText = d3.value !== "off", layoutRows(d2.view.scene(), d2.geom), d2.moved();
            if (d3.name === "netflix_row_gap") {
              var d5 = parseFloat(String(d3.value));
              d5 >= 0 && (d2.geom.rowGap = Math.round(d5 * d2.em), layoutRows(d2.view.scene(), d2.geom), d2.moved());
            }
          }
        }, d2.standIn = false, d2.tab = openingTab(), d2.shown = d2.tab, d2.providers = [], d2.heads = {}, d2.headsTimer = null, d2.headsRun = 0, Lampa.Storage.listener.follow("change", d2.onSetting), d2;
      }
      return d0.prototype.swapHero = function (d1) {
        var d2 = this.view,
          d3 = d2.scene().hero;
        if (!(d3 && cO(d3.data, d1))) {
          var d4 = heroFrom(d1, this.buttons(d1));
          d2.setHero(d4), d3 && (d3.art && d3.art !== d4.art && (this.art.done(d3.art, 0), this.art.done(d3.art, HERO_LOW, true)), d3.logo && d3.logo !== d4.logo && this.art.done(d3.logo, 0)), this.dirty = true, this.armPreview();
        }
      }, d0.prototype.swipeHero = function (d1) {
        var d2 = this.view;
        if (d2) {
          var d3 = heroRowIndex(d2.scene()),
            d4 = d2.scene().rows[d3];
          if (!(!d4 || d4.skeleton)) {
            var d5 = Math.max(0, Math.min(d4.cards.length - 1, (d2.row === d3 ? d2.col : 0) + d1));
            if (!(d2.row === d3 && d2.heroCol < 0 && d5 === d2.col)) {
              d2.heroCol = -1, d2.row = d3, d2.col = d5, this.moved(), this.heroTimer && (clearTimeout(this.heroTimer), this.heroTimer = null);
              var d6 = d4.cards[d5];
              d6 && d6.data && this.swapHero(d6.data);
            }
          }
        }
      }, d0.prototype.retireHint = function () {
        var d1 = this.view;
        if (!(!d1 || d1.hintSeen || d1.heroCol >= 0 || d1.row !== 0)) {
          var d2 = d1.scene().rows[0];
          !d2 || d2.style !== "providers" || (d1.hintSeen = true, Lampa.Storage.set("netflix_strip_hint", "seen"), this.dirty = true);
        }
      }, d0.prototype.onFocus = function () {
        var d1 = this;
        this.retireHint(), this.heroTimer && (clearTimeout(this.heroTimer), this.heroTimer = null);
        var d2 = this.view;
        if (!(!d2 || d2.heroCol >= 0)) {
          var d3 = heroRowIndex(d2.scene());
          if (d2.row === d3) {
            var d4 = d2.scene().rows[d3],
              d5 = d4 && d4.cards[d2.col];
            !d5 || !d5.data || (this.heroTimer = setTimeout(function () {
              d1.heroTimer = null;
              var d6 = d1.view;
              d6 && d6.heroCol < 0 && d6.row === d3 && d6.scene().rows[d3].cards[d6.col] === d5 && d1.swapHero(d5.data);
            }, 350));
          }
        }
      }, d0.prototype.load = function () {
        var d1 = this;
        if (this.activity.loader(true), this.network.clear(), this.stopPolling(), this.stopPrefetch(), this.standIn = false, this.heads = {}, !cM()) return this.providers = [], this.loadHead();
        this.loadProviders(function () {
          return d1.loadHead();
        });
      }, d0.prototype.strip = function () {
        return cM() ? {
          list: this.providers,
          active: this.tab,
          icons: providerStripStyle() === "icons"
        } : void 0;
      }, d0.prototype.loadProviders = function (d1) {
        var d2 = this;
        if (this.providers.length) return d1();
        this.network.native(serverBaseUrl() + "/api/providers", function (d3) {
          var d4 = d3 && d3.providers || [],
            d5 = d4.length ? d4 : [cN];
          setServerProviders(d5), d2.providers = mergeProviders(d5), d1();
        }, function () {
          setServerProviders([cN]), d2.providers = mergeProviders([cN]), d1();
        });
      }, d0.prototype.homeUrl = function (d1, d2) {
        return withUsage(providerBaseUrl(d1) + "/home?" + countryLanguageQuery() + "&part=" + d2 + (d2 === "head" ? "&nowait=1" : ""), d1);
      }, d0.prototype.loadHead = function () {
        var d1 = this;
        this.network.native(this.homeUrl(this.tab, "head"), function (d2) {
          var d3 = d1.preparing(d2, function () {
            return d1.loadHead();
          }, function () {
            d1.standIn || d1.error();
          });
          if (!(d3 && (!(d2.rows || []).length || d1.standIn))) {
            d1.standIn && d1.network.clear(), d1.standIn = d3;
            var d4 = buildScene(d2, d1.geom, d1.strip());
            d4.hero && (d4.hero.buttons = d1.buttons(d4.hero.data)), d1.tab === ALL_TAB && d1.badgeCards(d4), d1.markGenreRows(d4, d2.rows || [], heroRowIndex(d4)), d1.shown = d1.tab, d1.nameTab(), d1.show(d4), d2.rest ? d1.loadRest() : d1.loadBrowse(), d1.loadContinue(), d1.prefetchHeads();
          }
        }, function () {
          return d1.error();
        });
      }, d0.prototype.markGenreRows = function (d1, d2, d3) {
        for (var d4 = 0; d4 < d2.length; d4++) if ((d2[d4].items || []).length) {
          var d5 = (d2[d4].id || "").match(/^genre-(\d+)$/);
          if (d5) {
            for (var d6 = d3; d6 < d1.rows.length; d6++) d1.rows[d6].id === d2[d4].id && d1.rows[d6].style !== "grid" && seeAllCard(d1.rows[d6], d5[1], d2[d4].title || "", this.geom);
          }
        }
      }, d0.prototype.loadRest = function () {
        var d1 = this,
          d2 = this.view;
        this.network.native(this.homeUrl(this.tab, "rest"), function (d3) {
          if (!(!d2 || d1.view !== d2)) {
            for (var d4 = d2.scene(), d5 = d4.rows.length, d6 = 0, d7 = d3.rows || []; d6 < d7.length; d6++) {
              var d8 = d7[d6];
              if ((d8.items || []).length) for (var d9 = 0, da = payloadRows(d8, d1.geom); d9 < da.length; d9++) {
                var db = da[d9];
                insertRow(d4, d4.rows.length, db, d1.geom);
              }
            }
            d1.markGenreRows(d4, d3.rows || [], d5), d1.dirty = true, d1.retryResume(), d1.loadBrowse();
          }
        }, function () {
          return d1.loadBrowse();
        });
      }, d0.prototype.landRow = function (d1, d2) {
        var d3 = d1.scene(),
          d4 = insertAt(d3),
          d5 = insertRow(d3, d4, d2, this.geom);
        d1.heroCol < 0 && d1.row >= d4 && (d1.row++, d1.scrollY += d5, this.targetY += d5), this.dirty = true;
      }, d0.prototype.loadBrowse = function () {
        var d1 = this;
        if (this.tab !== ALL_TAB) {
          var d2 = this.view;
          this.network.native(withUsage(providerBaseUrl(this.tab) + "/genres", this.tab), function (d3) {
            var d4 = d3 && d3.genres || [];
            if (!(!d4.length || !d2 || d1.view !== d2)) {
              var d5 = d2.scene();
              insertRow(d5, d5.rows.length, tileRow(d4, d1.geom), d1.geom), d1.dirty = true;
            }
          }, function () {});
        }
      }, d0.prototype.loadContinue = function () {
        var d1 = this,
          d2 = continueUrl(this.tab);
        if (d2 && Lampa.Storage.get("netflix_continue", "on") !== "off") {
          var d3 = continueQuery();
          if (d3) {
            var d4 = this.view;
            this.network.native(withUsage(d2 + countryLanguageQuery() + "&items=" + d3, this.tab), function (d5) {
              var d6 = d5 && d5.items || [];
              !d6.length || !d4 || d1.view !== d4 || d1.landRow(d4, payloadRow("continue", tr("nflx_continue"), "standard", d6, d1.geom));
            }, function () {});
          }
        }
      }, d0.prototype.error = function () {
        var d1 = this;
        Lampa.Noty.show(tr("nflx_err_server"));
        var d2 = Lampa.Template.get("nflx_error", {});
        d2.find(".nflx-error__url").text(serverBaseUrl() || tr("nflx_no_url")), d2.find(".nflx-error__btn").on("hover:enter", function () {
          d2.remove(), d1.load();
        }), this.html.append(d2), this.activity.loader(false), this.activity.toggle();
      }, d0.prototype.start = function () {
        cZ.prototype.start.call(this);
        var d1 = this.view && this.view.scene().hero;
        d1 && (d1.buttons = this.buttons(d1.data), this.dirty = true);
      }, d0.prototype.onButton = function (d1) {
        var d2 = this,
          d3 = this.view.scene().hero;
        if (d3) {
          if (d1.id === "play") {
            if (openerOf(d3.data) || playerOf(d3.data)) return playCard(d3.data);
            bd(d3.data, function () {
              d3.buttons = d2.buttons(d3.data), d2.dirty = true;
            });
          } else d1.id === "info" ? openCard(d3.data) : d1.id === "mute" ? (this.preview.setMuted(!this.preview.muted()), d3.buttons = this.buttons(d3.data), this.dirty = true) : this.heroTrailer(d3.data);
        }
      }, d0.prototype.onCard = function (d1, d2) {
        if (d2.data.provider_tab) return this.switchTab(d2.data.provider_tab);
        if (d2.plate && d2.data.genre_id) return b9(d2.data.genre_id, d2.data.title || "", this.shown);
        openCard(d2.data);
      }, d0.prototype.switchTab = function (d1, d2) {
        var d3 = this;
        if (!(!d2 && d1 === this.tab)) {
          this.tab = d1, this.network.clear(), this.stopPolling(), this.stopPrefetch(), this.stopPreview(), d2 || (this.polls = 0, this.standIn = false);
          var d4 = this.heads[d1];
          if (d4) return this.showTab(d4);
          this.activity.loader(true), this.network.native(this.homeUrl(d1, "head"), function (d5) {
            d3.tab === d1 && (d3.preparing(d5, function () {
              return d3.switchTab(d1, true);
            }, function () {
              return d3.tabError();
            }) || d3.showTab(d5));
          }, function () {
            return d3.tabError();
          });
        }
      }, d0.prototype.tabError = function () {
        this.tab = this.shown, Lampa.Noty.show(tr("nflx_err_server")), this.activity.loader(false);
      }, d0.prototype.showTab = function (d1) {
        var d2 = this.view,
          d3 = buildScene(d1, this.geom, this.strip());
        d3.hero && (d3.hero.buttons = this.buttons(d3.hero.data)), this.tab === ALL_TAB && this.badgeCards(d3), this.markGenreRows(d3, d1.rows || [], heroRowIndex(d3));
        var d4 = d2 ? d2.col : 0;
        this.shown = this.tab, this.nameTab(), this.show(d3);
        var d5 = this.view;
        d5.heroCol = -1, d5.row = 0, d5.col = Math.max(0, Math.min(d4, d3.rows[0].cards.length - 1)), this.moved(), d1.rest ? this.loadRest() : this.loadBrowse(), this.loadContinue(), this.prefetchHeads();
      }, d0.prototype.buttons = function (d1) {
        return homeButtons(this.preview.muted(), aE(d1), offersTrailer(d1));
      }, d0.prototype.nameTab = function () {
        var d1 = this,
          d2 = this.providers.filter(function (d5) {
            return d5.id === d1.tab;
          })[0],
          d3 = this.tab === ALL_TAB ? tr("nflx_all") : d2 ? d2.name : "Netflix",
          d4 = Lampa.Activity.active();
        d4 && d4.activity === this.activity && (d4.title = d3), Lampa.Head.title(d3);
      }, d0.prototype.badgeCards = function (d1) {
        for (var d2 = {}, d3 = 0, d4 = this.providers; d3 < d4.length; d3++) {
          var d5 = d4[d3];
          d2[d5.id] = d5.logo;
        }
        for (var d6 = heroRowIndex(d1); d6 < d1.rows.length; d6++) for (var d7 = 0, d8 = d1.rows[d6].cards; d7 < d8.length; d7++) {
          var d9 = d8[d7];
          d9.data.provider && d2[d9.data.provider] && (d9.badge = d2[d9.data.provider]);
        }
      }, d0.prototype.prefetchHeads = function () {
        var d1 = this;
        if (this.stopPrefetch(), !!cM()) {
          var d2 = this.headsRun,
            d3 = (ALL_TAB_SHOWN ? [ALL_TAB] : []).concat(this.providers.map(function (d5) {
              return d5.id;
            })).filter(function (d5) {
              return d5 !== d1.tab && !d1.heads[d5];
            }),
            d4 = function () {
              if (d1.headsTimer = null, !(d2 !== d1.headsRun || !d1.network)) {
                var d5 = d3.shift();
                if (d5) {
                  var d6 = function () {
                    d2 === d1.headsRun && (d1.headsTimer = setTimeout(d4, 500));
                  };
                  d1.network.native(d1.homeUrl(d5, "head"), function (d7) {
                    d7 && !d7.preparing && (d7.rows || []).length && (d1.heads[d5] = d7), d6();
                  }, d6);
                }
              }
            };
          this.headsTimer = setTimeout(d4, 1500);
        }
      }, d0.prototype.stopPrefetch = function () {
        this.headsRun++, this.headsTimer && (clearTimeout(this.headsTimer), this.headsTimer = null);
      }, d0.prototype.onBack = function () {
        Lampa.Controller.toggle("menu");
      }, d0.prototype.heroTrailer = function (d1) {
        var d2 = this;
        this.network.native(titleUrl(d1), function (d3) {
          bb(d3, d2.network);
        }, function () {
          Lampa.Noty.show(tr("nflx_err_trailer"));
        });
      }, d0.prototype.destroy = function () {
        this.heroTimer && clearTimeout(this.heroTimer), this.stopPrefetch(), Lampa.Storage.listener.remove("change", this.onSetting), cZ.prototype.destroy.call(this);
      }, d0;
    }(c9),
    cQ = function () {
      var cZ = function (d0, d1) {
        return cZ = Object.setPrototypeOf || {
          __proto__: []
        } instanceof Array && function (d2, d3) {
          d2.__proto__ = d3;
        } || function (d2, d3) {
          for (var d4 in d3) Object.prototype.hasOwnProperty.call(d3, d4) && (d2[d4] = d3[d4]);
        }, cZ(d0, d1);
      };
      return function (d0, d1) {
        if (typeof d1 != "function" && d1 !== null) throw new TypeError("Class extends value " + String(d1) + " is not a constructor or null");
        cZ(d0, d1);
        function d2() {
          this.constructor = d0;
        }
        d0.prototype = d1 === null ? Object.create(d1) : (d2.prototype = d1.prototype, new d2());
      };
    }(),
    CanvasGrid = function (cZ) {
      cQ(d0, cZ);
      function d0(d1) {
        var d2 = cZ.call(this, d1) || this;
        return d2.fadeBottom = false, d2.genreId = d1.genre_id, d2.provider = d1.provider || "netflix", d2;
      }
      return d0.prototype.load = function () {
        var d1 = this;
        if (!this.genreId) {
          this.activity.loader(false), setTimeout(b8, 0);
          return;
        }
        this.activity.loader(true), this.network.clear(), this.stopPolling(), this.network.native(withUsage(providerBaseUrl(this.provider) + "/genre/" + this.genreId + "?" + countryLanguageQuery() + "&nowait=1", this.provider), function (d2) {
          d1.preparing(d2, function () {
            return d1.load();
          }, function () {
            return d1.error();
          }) || d1.show(buildGridScene("", d2 && d2.items || [], d1.geom, d2 && d2.aspect));
        }, function () {
          return d1.error();
        });
      }, d0.prototype.error = function () {
        var d1 = this;
        Lampa.Noty.show(tr("nflx_err_genre"));
        var d2 = Lampa.Template.get("nflx_error", {});
        d2.find(".nflx-error__url").text(serverBaseUrl()), d2.find(".nflx-error__btn").on("hover:enter", function () {
          d2.remove(), d1.load();
        }), this.html.append(d2), this.activity.loader(false), this.activity.toggle();
      }, d0.prototype.onButton = function (d1) {}, d0.prototype.onCard = function (d1, d2) {
        openCard(d2.data);
      }, d0.prototype.onBack = function () {
        Lampa.Activity.backward();
      }, d0;
    }(c9),
    cS = {
      nflx_on: {
        en: "On",
        uk: "\u0423\u0432\u0456\u043C\u043A\u043D\u0435\u043D\u043E",
        ru: "\u0412\u043A\u043B\u044E\u0447\u0435\u043D\u043E",
        fr: "Activ\xE9"
      },
      nflx_off: {
        en: "Off",
        uk: "\u0412\u0438\u043C\u043A\u043D\u0435\u043D\u043E",
        ru: "\u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u043E",
        fr: "D\xE9sactiv\xE9"
      },
      nflx_muted: {
        en: "Muted",
        uk: "\u0411\u0435\u0437 \u0437\u0432\u0443\u043A\u0443",
        ru: "\u0411\u0435\u0437 \u0437\u0432\u0443\u043A\u0430",
        fr: "Sans le son"
      },
      nflx_auto: {
        en: "Automatic",
        uk: "\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u043E",
        ru: "\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438",
        fr: "Automatique"
      },
      nflx_country: {
        en: "Country",
        uk: "\u041A\u0440\u0430\u0457\u043D\u0430",
        ru: "\u0421\u0442\u0440\u0430\u043D\u0430",
        fr: "Pays"
      },
      nflx_country_d: {
        en: "Whose Netflix the home shows: Top 10 charts, trending, titles. Automatic follows your location.",
        uk: "\u0427\u0438\u0439 Netflix \u043F\u043E\u043A\u0430\u0437\u0443\u0454 \u0433\u043E\u043B\u043E\u0432\u043D\u0438\u0439 \u0435\u043A\u0440\u0430\u043D: \u0447\u0430\u0440\u0442\u0438 \u0422\u043E\u043F-10, \u043F\u043E\u043F\u0443\u043B\u044F\u0440\u043D\u0435, \u0442\u0430\u0439\u0442\u043B\u0438. \xAB\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u043D\u043E\xBB \u2014 \u0437\u0430 \u0432\u0430\u0448\u0438\u043C \u0440\u043E\u0437\u0442\u0430\u0448\u0443\u0432\u0430\u043D\u043D\u044F\u043C.",
        ru: "\u0427\u0435\u0439 Netflix \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u0433\u043B\u0430\u0432\u043D\u044B\u0439 \u044D\u043A\u0440\u0430\u043D: \u0447\u0430\u0440\u0442\u044B \u0422\u043E\u043F-10, \u043F\u043E\u043F\u0443\u043B\u044F\u0440\u043D\u043E\u0435, \u0442\u0430\u0439\u0442\u043B\u044B. \xAB\u0410\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\xBB \u2014 \u043F\u043E \u0432\u0430\u0448\u0435\u043C\u0443 \u043C\u0435\u0441\u0442\u043E\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u044E.",
        fr: "Le Netflix de quel pays affiche l'accueil : classements Top 10, tendances, titres. Automatique suit votre position."
      },
      nflx_server: {
        en: "Server URL",
        uk: "\u0410\u0434\u0440\u0435\u0441\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430",
        ru: "\u0410\u0434\u0440\u0435\u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u0430",
        fr: "URL du serveur"
      },
      nflx_server_d: {
        en: "Companion server address. Empty = the built-in default.",
        uk: "\u0410\u0434\u0440\u0435\u0441\u0430 \u0441\u0443\u043F\u0443\u0442\u043D\u044C\u043E\u0433\u043E \u0441\u0435\u0440\u0432\u0435\u0440\u0430. \u041F\u043E\u0440\u043E\u0436\u043D\u044C\u043E \u2014 \u0432\u0431\u0443\u0434\u043E\u0432\u0430\u043D\u0430 \u0437\u0430 \u0437\u0430\u043C\u043E\u0432\u0447\u0443\u0432\u0430\u043D\u043D\u044F\u043C.",
        ru: "\u0410\u0434\u0440\u0435\u0441 \u0441\u043E\u043F\u0443\u0442\u0441\u0442\u0432\u0443\u044E\u0449\u0435\u0433\u043E \u0441\u0435\u0440\u0432\u0435\u0440\u0430. \u041F\u0443\u0441\u0442\u043E \u2014 \u0432\u0441\u0442\u0440\u043E\u0435\u043D\u043D\u044B\u0439 \u043F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E.",
        fr: "Adresse du serveur compagnon. Vide = celle int\xE9gr\xE9e par d\xE9faut."
      },
      nflx_default: {
        en: "Default",
        uk: "\u0417\u0430 \u0437\u0430\u043C\u043E\u0432\u0447\u0443\u0432\u0430\u043D\u043D\u044F\u043C",
        ru: "\u041F\u043E \u0443\u043C\u043E\u043B\u0447\u0430\u043D\u0438\u044E",
        fr: "Par d\xE9faut"
      },
      nflx_preview: {
        en: "Billboard preview",
        uk: "\u041F\u0440\u0435\u0432'\u044E \u043D\u0430 \u0431\u0456\u043B\u0431\u043E\u0440\u0434\u0456",
        ru: "\u041F\u0440\u0435\u0432\u044C\u044E \u043D\u0430 \u0431\u0438\u043B\u0431\u043E\u0440\u0434\u0435",
        fr: "Aper\xE7u sur la banni\xE8re"
      },
      nflx_preview_d: {
        en: "Play the title's clips over the billboard while it has focus.",
        uk: "\u041F\u0440\u043E\u0433\u0440\u0430\u0432\u0430\u0442\u0438 \u043A\u043B\u0456\u043F\u0438 \u0442\u0430\u0439\u0442\u043B\u0443 \u043F\u043E\u0432\u0435\u0440\u0445 \u0431\u0456\u043B\u0431\u043E\u0440\u0434\u0430, \u043F\u043E\u043A\u0438 \u0432\u0456\u043D \u0443 \u0444\u043E\u043A\u0443\u0441\u0456.",
        ru: "\u041F\u0440\u043E\u0438\u0433\u0440\u044B\u0432\u0430\u0442\u044C \u043A\u043B\u0438\u043F\u044B \u0442\u0430\u0439\u0442\u043B\u0430 \u043F\u043E\u0432\u0435\u0440\u0445 \u0431\u0438\u043B\u0431\u043E\u0440\u0434\u0430, \u043F\u043E\u043A\u0430 \u043E\u043D \u0432 \u0444\u043E\u043A\u0443\u0441\u0435.",
        fr: "Lire les extraits du titre sur la banni\xE8re tant qu'elle a le focus."
      },
      nflx_trailer_preview: {
        en: "Trailer previews",
        uk: "\u0422\u0440\u0435\u0439\u043B\u0435\u0440\u0438 \u043D\u0430 \u0431\u0456\u043B\u0431\u043E\u0440\u0434\u0456",
        ru: "\u0422\u0440\u0435\u0439\u043B\u0435\u0440\u044B \u043D\u0430 \u0431\u0438\u043B\u0431\u043E\u0440\u0434\u0435",
        fr: "Bandes-annonces sur la banni\xE8re"
      },
      nflx_trailer_preview_d: {
        en: "For a title no service can preview, play its YouTube trailer on the billboard (beta).",
        uk: "\u0414\u043B\u044F \u0442\u0430\u0439\u0442\u043B\u0443 \u0431\u0435\u0437 \u043F\u0440\u0435\u0432'\u044E \u0441\u0435\u0440\u0432\u0456\u0441\u0443 \u043F\u0440\u043E\u0433\u0440\u0430\u0432\u0430\u0442\u0438 \u0439\u043E\u0433\u043E \u0442\u0440\u0435\u0439\u043B\u0435\u0440 \u0437 YouTube \u043D\u0430 \u0431\u0456\u043B\u0431\u043E\u0440\u0434\u0456 (\u0431\u0435\u0442\u0430).",
        ru: "\u0414\u043B\u044F \u0442\u0430\u0439\u0442\u043B\u0430 \u0431\u0435\u0437 \u043F\u0440\u0435\u0432\u044C\u044E \u0441\u0435\u0440\u0432\u0438\u0441\u0430 \u043F\u0440\u043E\u0438\u0433\u0440\u044B\u0432\u0430\u0442\u044C \u0435\u0433\u043E \u0442\u0440\u0435\u0439\u043B\u0435\u0440 \u0441 YouTube \u043D\u0430 \u0431\u0438\u043B\u0431\u043E\u0440\u0434\u0435 (\u0431\u0435\u0442\u0430).",
        fr: "Pour un titre sans aper\xE7u d'un service, lire sa bande-annonce YouTube sur la banni\xE8re (b\xEAta)."
      },
      nflx_continue: {
        en: "Continue Watching",
        uk: "\u041F\u0440\u043E\u0434\u043E\u0432\u0436\u0438\u0442\u0438 \u043F\u0435\u0440\u0435\u0433\u043B\u044F\u0434",
        ru: "\u041F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u044C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440",
        fr: "Reprendre la lecture"
      },
      nflx_continue_d: {
        en: "A row of what you've started, from Lampa's history \u2014 Netflix titles only.",
        uk: "\u0420\u044F\u0434 \u0440\u043E\u0437\u043F\u043E\u0447\u0430\u0442\u043E\u0433\u043E \u0437 \u0456\u0441\u0442\u043E\u0440\u0456\u0457 Lampa \u2014 \u043B\u0438\u0448\u0435 \u0442\u0430\u0439\u0442\u043B\u0438 Netflix.",
        ru: "\u0420\u044F\u0434 \u043D\u0430\u0447\u0430\u0442\u043E\u0433\u043E \u0438\u0437 \u0438\u0441\u0442\u043E\u0440\u0438\u0438 Lampa \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u0430\u0439\u0442\u043B\u044B Netflix.",
        fr: "Une rang\xE9e de ce que vous avez commenc\xE9, d'apr\xE8s l'historique de Lampa \u2014 titres Netflix uniquement."
      },
      nflx_glass: {
        en: "Liquid glass buttons",
        uk: "\u0421\u043A\u043B\u044F\u043D\u0456 \u043A\u043D\u043E\u043F\u043A\u0438",
        ru: "\u0421\u0442\u0435\u043A\u043B\u044F\u043D\u043D\u044B\u0435 \u043A\u043D\u043E\u043F\u043A\u0438",
        fr: "Boutons en verre"
      },
      nflx_glass_d: {
        en: "Frosted, translucent billboard buttons \u2014 and the phone's navigation bar on Netflix screens. Applies when you return to a screen.",
        uk: "\u041C\u0430\u0442\u043E\u0432\u0456 \u043D\u0430\u043F\u0456\u0432\u043F\u0440\u043E\u0437\u043E\u0440\u0456 \u043A\u043D\u043E\u043F\u043A\u0438 \u0431\u0456\u043B\u0431\u043E\u0440\u0434\u0430, \u0430 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0456 \u0439 \u043F\u0430\u043D\u0435\u043B\u044C \u043D\u0430\u0432\u0456\u0433\u0430\u0446\u0456\u0457 \u043D\u0430 \u0435\u043A\u0440\u0430\u043D\u0430\u0445 Netflix. \u0414\u0456\u0454 \u043F\u0456\u0441\u043B\u044F \u043F\u043E\u0432\u0435\u0440\u043D\u0435\u043D\u043D\u044F \u043D\u0430 \u0435\u043A\u0440\u0430\u043D.",
        ru: "\u041C\u0430\u0442\u043E\u0432\u044B\u0435 \u043F\u043E\u043B\u0443\u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u0435 \u043A\u043D\u043E\u043F\u043A\u0438 \u0431\u0438\u043B\u0431\u043E\u0440\u0434\u0430, \u0430 \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435 \u0438 \u043F\u0430\u043D\u0435\u043B\u044C \u043D\u0430\u0432\u0438\u0433\u0430\u0446\u0438\u0438 \u043D\u0430 \u044D\u043A\u0440\u0430\u043D\u0430\u0445 Netflix. \u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u043F\u043E\u0441\u043B\u0435 \u0432\u043E\u0437\u0432\u0440\u0430\u0442\u0430 \u043D\u0430 \u044D\u043A\u0440\u0430\u043D.",
        fr: "Boutons de banni\xE8re givr\xE9s et translucides, et la barre de navigation du t\xE9l\xE9phone sur les \xE9crans Netflix. S'applique au retour sur un \xE9cran."
      },
      nflx_row_gap: {
        en: "Row spacing",
        uk: "\u0412\u0456\u0434\u0441\u0442\u0430\u043D\u044C \u043C\u0456\u0436 \u0440\u044F\u0434\u0430\u043C\u0438",
        ru: "\u0420\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043C\u0435\u0436\u0434\u0443 \u0440\u044F\u0434\u0430\u043C\u0438",
        fr: "Espacement des rang\xE9es"
      },
      nflx_row_gap_d: {
        en: "Vertical space between rows on the home screen.",
        uk: "\u0412\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u0438\u0439 \u043F\u0440\u043E\u0441\u0442\u0456\u0440 \u043C\u0456\u0436 \u0440\u044F\u0434\u0430\u043C\u0438 \u043D\u0430 \u0433\u043E\u043B\u043E\u0432\u043D\u043E\u043C\u0443 \u0435\u043A\u0440\u0430\u043D\u0456.",
        ru: "\u0412\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E\u0435 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u0435 \u043C\u0435\u0436\u0434\u0443 \u0440\u044F\u0434\u0430\u043C\u0438 \u043D\u0430 \u0433\u043B\u0430\u0432\u043D\u043E\u043C \u044D\u043A\u0440\u0430\u043D\u0435.",
        fr: "Espace vertical entre les rang\xE9es de l'accueil."
      },
      nflx_compact: {
        en: "Compact",
        uk: "\u0429\u0456\u043B\u044C\u043D\u043E",
        ru: "\u041F\u043B\u043E\u0442\u043D\u043E",
        fr: "Serr\xE9"
      },
      nflx_normal: {
        en: "Normal",
        uk: "\u0417\u0432\u0438\u0447\u0430\u0439\u043D\u043E",
        ru: "\u041E\u0431\u044B\u0447\u043D\u043E",
        fr: "Normal"
      },
      nflx_roomy: {
        en: "Roomy",
        uk: "\u041F\u0440\u043E\u0441\u0442\u043E\u0440\u043E",
        ru: "\u041F\u0440\u043E\u0441\u0442\u043E\u0440\u043D\u043E",
        fr: "A\xE9r\xE9"
      },
      nflx_corners: {
        en: "Card corners",
        uk: "\u041A\u0443\u0442\u0438 \u043A\u0430\u0440\u0442\u043E\u043A",
        ru: "\u0423\u0433\u043B\u044B \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A",
        fr: "Coins des cartes"
      },
      nflx_corners_d: {
        en: "How rounded the cards are.",
        uk: "\u041D\u0430\u0441\u043A\u0456\u043B\u044C\u043A\u0438 \u0437\u0430\u043E\u043A\u0440\u0443\u0433\u043B\u0435\u043D\u0456 \u043A\u0430\u0440\u0442\u043A\u0438.",
        ru: "\u041D\u0430\u0441\u043A\u043E\u043B\u044C\u043A\u043E \u0441\u043A\u0440\u0443\u0433\u043B\u0435\u043D\u044B \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438.",
        fr: "L'arrondi des cartes."
      },
      nflx_rounded: {
        en: "Rounded",
        uk: "\u0417\u0430\u043E\u043A\u0440\u0443\u0433\u043B\u0435\u043D\u0456",
        ru: "\u0421\u043A\u0440\u0443\u0433\u043B\u0451\u043D\u043D\u044B\u0435",
        fr: "Arrondis"
      },
      nflx_round: {
        en: "Round",
        uk: "\u041A\u0440\u0443\u0433\u043B\u0456",
        ru: "\u041A\u0440\u0443\u0433\u043B\u044B\u0435",
        fr: "Ronds"
      },
      nflx_synopsis: {
        en: "Synopsis",
        uk: "\u041E\u043F\u0438\u0441",
        ru: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435",
        fr: "Synopsis"
      },
      nflx_synopsis_d: {
        en: "The description under the title, and the cast and maker lines on the detail page. Off leaves the name, the year and genres, the rating and netflix's own tagline.",
        uk: "\u041E\u043F\u0438\u0441 \u043F\u0456\u0434 \u043D\u0430\u0437\u0432\u043E\u044E, \u0430 \u043D\u0430 \u0441\u0442\u043E\u0440\u0456\u043D\u0446\u0456 \u0444\u0456\u043B\u044C\u043C\u0443 \u2014 \u0440\u044F\u0434\u043A\u0438 \u0430\u043A\u0442\u043E\u0440\u0456\u0432 \u0456 \u0442\u0432\u043E\u0440\u0446\u0456\u0432. \u0412\u0438\u043C\u043A\u043D\u0435\u043D\u043E \u2014 \u043B\u0438\u0448\u0430\u044E\u0442\u044C\u0441\u044F \u043D\u0430\u0437\u0432\u0430, \u0440\u0456\u043A \u0456 \u0436\u0430\u043D\u0440\u0438, \u0440\u0435\u0439\u0442\u0438\u043D\u0433 \u0442\u0430 \u0432\u043B\u0430\u0441\u043D\u0438\u0439 \u043F\u0456\u0434\u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A netflix.",
        ru: "\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043F\u043E\u0434 \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435\u043C, \u0430 \u043D\u0430 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0435 \u0444\u0438\u043B\u044C\u043C\u0430 \u2014 \u0441\u0442\u0440\u043E\u043A\u0438 \u0430\u043A\u0442\u0451\u0440\u043E\u0432 \u0438 \u0441\u043E\u0437\u0434\u0430\u0442\u0435\u043B\u0435\u0439. \u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u043E \u2014 \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435, \u0433\u043E\u0434 \u0438 \u0436\u0430\u043D\u0440\u044B, \u0440\u0435\u0439\u0442\u0438\u043D\u0433 \u0438 \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u043F\u043E\u0434\u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A netflix.",
        fr: "La description sous le titre, et les lignes de la distribution et des cr\xE9ateurs sur la page du titre. D\xE9sactiv\xE9 : restent le nom, l'ann\xE9e et les genres, la note et l'accroche de netflix."
      },
      nflx_card_text: {
        en: "Text under cards",
        uk: "\u0422\u0435\u043A\u0441\u0442 \u043F\u0456\u0434 \u043A\u0430\u0440\u0442\u043A\u0430\u043C\u0438",
        ru: "\u0422\u0435\u043A\u0441\u0442 \u043F\u043E\u0434 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0430\u043C\u0438",
        fr: "Texte sous les cartes"
      },
      nflx_card_text_d: {
        en: "The name, genre and year under each card. Off shows artwork only; episode and cast names stay.",
        uk: "\u041D\u0430\u0437\u0432\u0430, \u0436\u0430\u043D\u0440 \u0456 \u0440\u0456\u043A \u043F\u0456\u0434 \u043A\u043E\u0436\u043D\u043E\u044E \u043A\u0430\u0440\u0442\u043A\u043E\u044E. \u0412\u0438\u043C\u043A\u043D\u0435\u043D\u043E \u2014 \u043B\u0438\u0448\u0435 \u043E\u0431\u043A\u043B\u0430\u0434\u0438\u043D\u043A\u0438; \u043D\u0430\u0437\u0432\u0438 \u0435\u043F\u0456\u0437\u043E\u0434\u0456\u0432 \u0442\u0430 \u0430\u043A\u0442\u043E\u0440\u0456\u0432 \u043B\u0438\u0448\u0430\u044E\u0442\u044C\u0441\u044F.",
        ru: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435, \u0436\u0430\u043D\u0440 \u0438 \u0433\u043E\u0434 \u043F\u043E\u0434 \u043A\u0430\u0436\u0434\u043E\u0439 \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u043E\u0439. \u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u043E \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0431\u043B\u043E\u0436\u043A\u0438; \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u044F \u044D\u043F\u0438\u0437\u043E\u0434\u043E\u0432 \u0438 \u0430\u043A\u0442\u0451\u0440\u043E\u0432 \u043E\u0441\u0442\u0430\u044E\u0442\u0441\u044F.",
        fr: "Le nom, le genre et l'ann\xE9e sous chaque carte. D\xE9sactiv\xE9 : visuels seuls ; les noms des \xE9pisodes et des acteurs restent."
      },
      nflx_providers: {
        en: "Provider tabs (beta)",
        uk: "\u0412\u043A\u043B\u0430\u0434\u043A\u0438 \u0441\u0435\u0440\u0432\u0456\u0441\u0456\u0432 (\u0431\u0435\u0442\u0430)",
        ru: "\u0412\u043A\u043B\u0430\u0434\u043A\u0438 \u0441\u0435\u0440\u0432\u0438\u0441\u043E\u0432 (\u0431\u0435\u0442\u0430)",
        fr: "Onglets des services (b\xEAta)"
      },
      nflx_providers_d: {
        en: "A row of streaming services at the top of the home \u2014 All, Netflix and the others the server offers. Off: the Netflix home alone.",
        uk: "\u0420\u044F\u0434 \u0441\u0442\u0440\u0456\u043C\u0456\u043D\u0433\u043E\u0432\u0438\u0445 \u0441\u0435\u0440\u0432\u0456\u0441\u0456\u0432 \u0443\u0433\u043E\u0440\u0456 \u0433\u043E\u043B\u043E\u0432\u043D\u043E\u0457 \u2014 \u0423\u0441\u0456, Netflix \u0442\u0430 \u0456\u043D\u0448\u0456, \u0449\u043E \u043F\u0440\u043E\u043F\u043E\u043D\u0443\u0454 \u0441\u0435\u0440\u0432\u0435\u0440. \u0412\u0438\u043C\u043A\u043D\u0435\u043D\u043E: \u043B\u0438\u0448\u0435 \u0433\u043E\u043B\u043E\u0432\u043D\u0430 Netflix.",
        ru: "\u0420\u044F\u0434 \u0441\u0442\u0440\u0438\u043C\u0438\u043D\u0433\u043E\u0432\u044B\u0445 \u0441\u0435\u0440\u0432\u0438\u0441\u043E\u0432 \u0432\u0432\u0435\u0440\u0445\u0443 \u0433\u043B\u0430\u0432\u043D\u043E\u0439 \u2014 \u0412\u0441\u0435, Netflix \u0438 \u0434\u0440\u0443\u0433\u0438\u0435, \u0447\u0442\u043E \u043F\u0440\u0435\u0434\u043B\u0430\u0433\u0430\u0435\u0442 \u0441\u0435\u0440\u0432\u0435\u0440. \u0412\u044B\u043A\u043B\u044E\u0447\u0435\u043D\u043E: \u0442\u043E\u043B\u044C\u043A\u043E \u0433\u043B\u0430\u0432\u043D\u0430\u044F Netflix.",
        fr: "Une rang\xE9e de services en haut de l'accueil \u2014 Tous, Netflix et les autres propos\xE9s par le serveur. D\xE9sactiv\xE9 : l'accueil Netflix seul."
      },
      nflx_classics: {
        en: "Classics tab",
        uk: "\u0412\u043A\u043B\u0430\u0434\u043A\u0430 \xAB\u041A\u043B\u0430\u0441\u0438\u043A\u0430\xBB",
        ru: "\u0412\u043A\u043B\u0430\u0434\u043A\u0430 \xAB\u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430\xBB",
        fr: "Onglet Classiques"
      },
      nflx_classics_name: {
        en: "Classics",
        uk: "\u041A\u043B\u0430\u0441\u0438\u043A\u0430",
        ru: "\u041A\u043B\u0430\u0441\u0441\u0438\u043A\u0430",
        fr: "Classiques"
      },
      nflx_classics_d: {
        en: "Public-domain films from archive.org as a tab on the provider strip \u2014 silent classics, noir, horror, sci-fi, comedy and westerns; they play from archive.org itself.",
        uk: "\u0424\u0456\u043B\u044C\u043C\u0438 \u0437 \u0432\u0456\u0434\u043A\u0440\u0438\u0442\u043E\u0433\u043E \u0444\u043E\u043D\u0434\u0443 archive.org \u0432\u043A\u043B\u0430\u0434\u043A\u043E\u044E \u043D\u0430 \u043F\u0430\u043D\u0435\u043B\u0456 \u0441\u0435\u0440\u0432\u0456\u0441\u0456\u0432 \u2014 \u043D\u0456\u043C\u0435 \u043A\u0456\u043D\u043E, \u043D\u0443\u0430\u0440, \u0436\u0430\u0445\u0438, \u0444\u0430\u043D\u0442\u0430\u0441\u0442\u0438\u043A\u0430, \u043A\u043E\u043C\u0435\u0434\u0456\u0457 \u0442\u0430 \u0432\u0435\u0441\u0442\u0435\u0440\u043D\u0438; \u0432\u0456\u0434\u0442\u0432\u043E\u0440\u044E\u044E\u0442\u044C\u0441\u044F \u0431\u0435\u0437\u043F\u043E\u0441\u0435\u0440\u0435\u0434\u043D\u044C\u043E \u0437 archive.org.",
        ru: "\u0424\u0438\u043B\u044C\u043C\u044B \u0438\u0437 \u043E\u0442\u043A\u0440\u044B\u0442\u043E\u0433\u043E \u0444\u043E\u043D\u0434\u0430 archive.org \u0432\u043A\u043B\u0430\u0434\u043A\u043E\u0439 \u043D\u0430 \u043F\u0430\u043D\u0435\u043B\u0438 \u0441\u0435\u0440\u0432\u0438\u0441\u043E\u0432 \u2014 \u043D\u0435\u043C\u043E\u0435 \u043A\u0438\u043D\u043E, \u043D\u0443\u0430\u0440, \u0443\u0436\u0430\u0441\u044B, \u0444\u0430\u043D\u0442\u0430\u0441\u0442\u0438\u043A\u0430, \u043A\u043E\u043C\u0435\u0434\u0438\u0438 \u0438 \u0432\u0435\u0441\u0442\u0435\u0440\u043D\u044B; \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u043E\u0434\u044F\u0442\u0441\u044F \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E \u0441 archive.org.",
        fr: "Les films du domaine public d'archive.org dans un onglet de la barre des services \u2014 muets, noir, horreur, science-fiction, com\xE9die et westerns ; lus directement depuis archive.org."
      },
      nflx_strip: {
        en: "Provider strip",
        uk: "\u041F\u0430\u043D\u0435\u043B\u044C \u0441\u0435\u0440\u0432\u0456\u0441\u0456\u0432",
        ru: "\u041F\u0430\u043D\u0435\u043B\u044C \u0441\u0435\u0440\u0432\u0438\u0441\u043E\u0432",
        fr: "Barre des services"
      },
      nflx_strip_d: {
        en: "How the row of streaming services at the top of the home is drawn",
        uk: "\u042F\u043A \u043C\u0430\u043B\u044E\u0454\u0442\u044C\u0441\u044F \u0440\u044F\u0434 \u0441\u0442\u0440\u0456\u043C\u0456\u043D\u0433\u043E\u0432\u0438\u0445 \u0441\u0435\u0440\u0432\u0456\u0441\u0456\u0432 \u0443\u0433\u043E\u0440\u0456 \u0433\u043E\u043B\u043E\u0432\u043D\u043E\u0457",
        ru: "\u041A\u0430\u043A \u0440\u0438\u0441\u0443\u0435\u0442\u0441\u044F \u0440\u044F\u0434 \u0441\u0442\u0440\u0438\u043C\u0438\u043D\u0433\u043E\u0432\u044B\u0445 \u0441\u0435\u0440\u0432\u0438\u0441\u043E\u0432 \u0432\u0432\u0435\u0440\u0445\u0443 \u0433\u043B\u0430\u0432\u043D\u043E\u0439",
        fr: "Comment la rang\xE9e des services est dessin\xE9e en haut de l'accueil"
      },
      nflx_strip_icons: {
        en: "Icons",
        uk: "\u0406\u043A\u043E\u043D\u043A\u0438",
        ru: "\u0418\u043A\u043E\u043D\u043A\u0438",
        fr: "Ic\xF4nes"
      },
      nflx_strip_wordmarks: {
        en: "Wordmarks",
        uk: "\u041D\u0430\u0437\u0432\u0438",
        ru: "\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u044F",
        fr: "Noms"
      },
      nflx_strip_pills: {
        en: "Pills",
        uk: "\u041F\u0456\u0433\u0443\u043B\u043A\u0438",
        ru: "\u041A\u0430\u043F\u0441\u0443\u043B\u044B",
        fr: "Pastilles"
      },
      nflx_strip_tiles: {
        en: "Tiles",
        uk: "\u041F\u043B\u0438\u0442\u043A\u0438",
        ru: "\u041F\u043B\u0438\u0442\u043A\u0438",
        fr: "Tuiles"
      },
      nflx_cache: {
        en: "Card cache",
        uk: "\u041A\u0435\u0448 \u043A\u0430\u0440\u0442\u043E\u043A",
        ru: "\u041A\u0435\u0448 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A",
        fr: "Cache des cartes"
      },
      nflx_cache_d: {
        en: "How many drawn cards stay in memory. Smaller if the app restarts itself while browsing; larger for smoother scrolling back.",
        uk: "\u0421\u043A\u0456\u043B\u044C\u043A\u0438 \u043D\u0430\u043C\u0430\u043B\u044C\u043E\u0432\u0430\u043D\u0438\u0445 \u043A\u0430\u0440\u0442\u043E\u043A \u043B\u0438\u0448\u0430\u0454\u0442\u044C\u0441\u044F \u0432 \u043F\u0430\u043C'\u044F\u0442\u0456. \u041C\u0435\u043D\u0448\u0435 \u2014 \u044F\u043A\u0449\u043E \u0437\u0430\u0441\u0442\u043E\u0441\u0443\u043D\u043E\u043A \u0441\u0430\u043C \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0454\u0442\u044C\u0441\u044F \u043F\u0456\u0434 \u0447\u0430\u0441 \u043F\u0435\u0440\u0435\u0433\u043B\u044F\u0434\u0443; \u0431\u0456\u043B\u044C\u0448\u0435 \u2014 \u043F\u043B\u0430\u0432\u043D\u0456\u0448\u0435 \u0433\u043E\u0440\u0442\u0430\u0442\u0438 \u043D\u0430\u0437\u0430\u0434.",
        ru: "\u0421\u043A\u043E\u043B\u044C\u043A\u043E \u043E\u0442\u0440\u0438\u0441\u043E\u0432\u0430\u043D\u043D\u044B\u0445 \u043A\u0430\u0440\u0442\u043E\u0447\u0435\u043A \u043E\u0441\u0442\u0430\u0451\u0442\u0441\u044F \u0432 \u043F\u0430\u043C\u044F\u0442\u0438. \u041C\u0435\u043D\u044C\u0448\u0435 \u2014 \u0435\u0441\u043B\u0438 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u0441\u0430\u043C\u043E \u043F\u0435\u0440\u0435\u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0435; \u0431\u043E\u043B\u044C\u0448\u0435 \u2014 \u043F\u043B\u0430\u0432\u043D\u0435\u0435 \u043B\u0438\u0441\u0442\u0430\u0442\u044C \u043D\u0430\u0437\u0430\u0434.",
        fr: "Combien de cartes dessin\xE9es restent en m\xE9moire. Moins si l'application red\xE9marre seule en naviguant ; plus pour un retour arri\xE8re plus fluide."
      },
      nflx_size_tiny: {
        en: "Tiny",
        uk: "\u041A\u0440\u0438\u0445\u0456\u0442\u043D\u0438\u0439",
        ru: "\u041A\u0440\u043E\u0448\u0435\u0447\u043D\u044B\u0439",
        fr: "Minuscule"
      },
      nflx_size_small: {
        en: "Small",
        uk: "\u041C\u0430\u043B\u0438\u0439",
        ru: "\u041C\u0430\u043B\u0435\u043D\u044C\u043A\u0438\u0439",
        fr: "Petit"
      },
      nflx_size_normal: {
        en: "Normal",
        uk: "\u0417\u0432\u0438\u0447\u0430\u0439\u043D\u0438\u0439",
        ru: "\u041E\u0431\u044B\u0447\u043D\u044B\u0439",
        fr: "Normal"
      },
      nflx_size_large: {
        en: "Large",
        uk: "\u0412\u0435\u043B\u0438\u043A\u0438\u0439",
        ru: "\u0411\u043E\u043B\u044C\u0448\u043E\u0439",
        fr: "Grand"
      },
      nflx_webp: {
        en: "WebP images",
        uk: "\u0417\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u043D\u044F WebP",
        ru: "\u0418\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u044F WebP",
        fr: "Images WebP"
      },
      nflx_webp_d: {
        en: "Smaller image downloads, same quality. Turn off for JPEG if your device shows no artwork; applies to newly opened screens.",
        uk: "\u041C\u0435\u043D\u0448\u0456 \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0435\u043D\u043D\u044F, \u0442\u0430 \u0441\u0430\u043C\u0430 \u044F\u043A\u0456\u0441\u0442\u044C. \u0412\u0438\u043C\u043A\u043D\u0456\u0442\u044C \u0434\u043B\u044F JPEG, \u044F\u043A\u0449\u043E \u043F\u0440\u0438\u0441\u0442\u0440\u0456\u0439 \u043D\u0435 \u043F\u043E\u043A\u0430\u0437\u0443\u0454 \u043E\u0431\u043A\u043B\u0430\u0434\u0438\u043D\u043A\u0438; \u0434\u0456\u0454 \u0434\u043B\u044F \u043D\u043E\u0432\u0438\u0445 \u0435\u043A\u0440\u0430\u043D\u0456\u0432.",
        ru: "\u041C\u0435\u043D\u044C\u0448\u0435 \u0442\u0440\u0430\u0444\u0438\u043A\u0430, \u0442\u043E \u0436\u0435 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u043E. \u0412\u044B\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0434\u043B\u044F JPEG, \u0435\u0441\u043B\u0438 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u043E \u043D\u0435 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u0442 \u043E\u0431\u043B\u043E\u0436\u043A\u0438; \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0434\u043B\u044F \u043D\u043E\u0432\u044B\u0445 \u044D\u043A\u0440\u0430\u043D\u043E\u0432.",
        fr: "Images plus l\xE9g\xE8res, m\xEAme qualit\xE9. D\xE9sactivez pour du JPEG si l'appareil n'affiche aucun visuel ; s'applique aux \xE9crans ouverts ensuite."
      },
      nflx_debug: {
        en: "Debug overlay",
        uk: "\u0414\u0456\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u0447\u043D\u0438\u0439 \u043E\u0432\u0435\u0440\u043B\u0435\u0439",
        ru: "\u0414\u0438\u0430\u0433\u043D\u043E\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043E\u0432\u0435\u0440\u043B\u0435\u0439",
        fr: "Superposition de d\xE9bogage"
      },
      nflx_debug_d: {
        en: "FPS, worst frame time, image queue, drawn cards and memory in the corner \u2014 for hunting stutters on the device.",
        uk: "FPS, \u043D\u0430\u0439\u0433\u0456\u0440\u0448\u0438\u0439 \u043A\u0430\u0434\u0440, \u0447\u0435\u0440\u0433\u0430 \u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u044C, \u043A\u0430\u0440\u0442\u043A\u0438 \u0442\u0430 \u043F\u0430\u043C'\u044F\u0442\u044C \u0443 \u043A\u0443\u0442\u043A\u0443 \u2014 \u0434\u043B\u044F \u043F\u043E\u0448\u0443\u043A\u0443 \u043F\u0456\u0434\u043B\u0430\u0433\u0443\u0432\u0430\u043D\u044C \u043D\u0430 \u043F\u0440\u0438\u0441\u0442\u0440\u043E\u0457.",
        ru: "FPS, \u0445\u0443\u0434\u0448\u0438\u0439 \u043A\u0430\u0434\u0440, \u043E\u0447\u0435\u0440\u0435\u0434\u044C \u0438\u0437\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u0438\u0439, \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438 \u0438 \u043F\u0430\u043C\u044F\u0442\u044C \u0432 \u0443\u0433\u043B\u0443 \u2014 \u0434\u043B\u044F \u043F\u043E\u0438\u0441\u043A\u0430 \u043F\u043E\u0434\u0442\u043E\u0440\u043C\u0430\u0436\u0438\u0432\u0430\u043D\u0438\u0439 \u043D\u0430 \u0443\u0441\u0442\u0440\u043E\u0439\u0441\u0442\u0432\u0435.",
        fr: "FPS, pire dur\xE9e d'image, file d'images, cartes dessin\xE9es et m\xE9moire dans le coin \u2014 pour traquer les saccades sur l'appareil."
      },
      nflx_play: {
        en: "Play",
        uk: "\u0414\u0438\u0432\u0438\u0442\u0438\u0441\u044F",
        ru: "\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C",
        fr: "Regarder"
      },
      nflx_mark_watched: {
        en: "Mark as watched",
        uk: "\u041F\u043E\u0437\u043D\u0430\u0447\u0438\u0442\u0438 \u044F\u043A \u043F\u0435\u0440\u0435\u0433\u043B\u044F\u043D\u0443\u0442\u0435",
        ru: "\u041E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043D\u044B\u043C",
        fr: "Marquer comme vu"
      },
      nflx_mark_unwatched: {
        en: "Mark as unwatched",
        uk: "\u041F\u043E\u0437\u043D\u0430\u0447\u0438\u0442\u0438 \u044F\u043A \u043D\u0435\u043F\u0435\u0440\u0435\u0433\u043B\u044F\u043D\u0443\u0442\u0435",
        ru: "\u041E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u043D\u0435\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043D\u044B\u043C",
        fr: "Marquer comme non vu"
      },
      nflx_mark_title: {
        en: "Mark as watched?",
        uk: "\u041F\u043E\u0437\u043D\u0430\u0447\u0438\u0442\u0438 \u044F\u043A \u043F\u0435\u0440\u0435\u0433\u043B\u044F\u043D\u0443\u0442\u0435?",
        ru: "\u041E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043D\u044B\u043C?",
        fr: "Marquer comme vu ?"
      },
      nflx_unmark_title: {
        en: "Mark as unwatched?",
        uk: "\u041F\u043E\u0437\u043D\u0430\u0447\u0438\u0442\u0438 \u044F\u043A \u043D\u0435\u043F\u0435\u0440\u0435\u0433\u043B\u044F\u043D\u0443\u0442\u0435?",
        ru: "\u041E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u043D\u0435\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043D\u044B\u043C?",
        fr: "Marquer comme non vu ?"
      },
      nflx_yes: {
        en: "Yes",
        uk: "\u0422\u0430\u043A",
        ru: "\u0414\u0430",
        fr: "Oui"
      },
      nflx_no: {
        en: "No",
        uk: "\u041D\u0456",
        ru: "\u041D\u0435\u0442",
        fr: "Non"
      },
      nflx_mark_season: {
        en: "Mark season as watched",
        uk: "\u041F\u043E\u0437\u043D\u0430\u0447\u0438\u0442\u0438 \u0441\u0435\u0437\u043E\u043D \u044F\u043A \u043F\u0435\u0440\u0435\u0433\u043B\u044F\u043D\u0443\u0442\u0438\u0439",
        ru: "\u041E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u0441\u0435\u0437\u043E\u043D \u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043D\u044B\u043C",
        fr: "Marquer la saison comme vue"
      },
      nflx_unmark_season: {
        en: "Mark season as unwatched",
        uk: "\u041F\u043E\u0437\u043D\u0430\u0447\u0438\u0442\u0438 \u0441\u0435\u0437\u043E\u043D \u044F\u043A \u043D\u0435\u043F\u0435\u0440\u0435\u0433\u043B\u044F\u043D\u0443\u0442\u0438\u0439",
        ru: "\u041E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u0441\u0435\u0437\u043E\u043D \u043D\u0435\u043F\u0440\u043E\u0441\u043C\u043E\u0442\u0440\u0435\u043D\u043D\u044B\u043C",
        fr: "Marquer la saison comme non vue"
      },
      nflx_play_start: {
        en: "Play from start",
        uk: "\u0414\u0438\u0432\u0438\u0442\u0438\u0441\u044F \u0441\u043F\u043E\u0447\u0430\u0442\u043A\u0443",
        ru: "\u0421\u043C\u043E\u0442\u0440\u0435\u0442\u044C \u0441\u043D\u0430\u0447\u0430\u043B\u0430",
        fr: "Lire depuis le d\xE9but"
      },
      nflx_more_info: {
        en: "More Info",
        uk: "\u0414\u043E\u043A\u043B\u0430\u0434\u043D\u0456\u0448\u0435",
        ru: "\u041F\u043E\u0434\u0440\u043E\u0431\u043D\u0435\u0435",
        fr: "Plus d'infos"
      },
      nflx_trailer: {
        en: "Trailer",
        uk: "\u0422\u0440\u0435\u0439\u043B\u0435\u0440",
        ru: "\u0422\u0440\u0435\u0439\u043B\u0435\u0440",
        fr: "Bande-annonce"
      },
      nflx_clips: {
        en: "Clips",
        uk: "\u041A\u043B\u0456\u043F\u0438",
        ru: "\u041A\u043B\u0438\u043F\u044B",
        fr: "Extraits"
      },
      nflx_season: {
        en: "Season",
        uk: "\u0421\u0435\u0437\u043E\u043D",
        ru: "\u0421\u0435\u0437\u043E\u043D",
        fr: "Saison"
      },
      nflx_seasons: {
        en: "Seasons",
        uk: "\u0421\u0435\u0437\u043E\u043D\u0438",
        ru: "\u0421\u0435\u0437\u043E\u043D\u044B",
        fr: "Saisons"
      },
      nflx_season_one: {
        en: "Season",
        uk: "\u0441\u0435\u0437\u043E\u043D",
        ru: "\u0441\u0435\u0437\u043E\u043D",
        fr: "saison"
      },
      nflx_season_many: {
        en: "Seasons",
        uk: "\u0441\u0435\u0437\u043E\u043D\u0456\u0432",
        ru: "\u0441\u0435\u0437\u043E\u043D\u043E\u0432",
        fr: "saisons"
      },
      nflx_min: {
        en: "min",
        uk: "\u0445\u0432",
        ru: "\u043C\u0438\u043D",
        fr: "min"
      },
      nflx_episodes: {
        en: "Episodes",
        uk: "\u0415\u043F\u0456\u0437\u043E\u0434\u0438",
        ru: "\u042D\u043F\u0438\u0437\u043E\u0434\u044B",
        fr: "\xC9pisodes"
      },
      nflx_more_like: {
        en: "More Like This",
        uk: "\u0421\u0445\u043E\u0436\u0456",
        ru: "\u041F\u043E\u0445\u043E\u0436\u0438\u0435",
        fr: "Titres similaires"
      },
      nflx_cast: {
        en: "Cast",
        uk: "\u0410\u043A\u0442\u043E\u0440\u0438",
        ru: "\u0410\u043A\u0442\u0451\u0440\u044B",
        fr: "Distribution"
      },
      nflx_browse: {
        en: "Browse",
        uk: "\u041E\u0433\u043B\u044F\u0434",
        ru: "\u041E\u0431\u0437\u043E\u0440",
        fr: "Parcourir"
      },
      nflx_all: {
        en: "All",
        uk: "\u0423\u0441\u0456",
        ru: "\u0412\u0441\u0435",
        fr: "Tout"
      },
      nflx_tabs_hint: {
        en: "Apple TV+ was added",
        uk: "\u0414\u043E\u0434\u0430\u043D\u043E Apple TV+",
        ru: "\u0414\u043E\u0431\u0430\u0432\u043B\u0435\u043D Apple TV+",
        fr: "Apple TV+ a \xE9t\xE9 ajout\xE9"
      },
      nflx_new: {
        en: "NEW",
        uk: "\u041D\u041E\u0412\u0415",
        ru: "\u041D\u041E\u0412\u041E\u0415",
        fr: "NOUVEAU"
      },
      nflx_see_all: {
        en: "See all",
        uk: "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u0438 \u0432\u0441\u0456",
        ru: "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u0432\u0441\u0435",
        fr: "Tout voir"
      },
      nflx_produced: {
        en: "Produced by",
        uk: "\u041F\u0440\u043E\u0434\u044E\u0441\u0435\u0440\u0438",
        ru: "\u041F\u0440\u043E\u0434\u044E\u0441\u0435\u0440\u044B",
        fr: "Production"
      },
      nflx_starring: {
        en: "Starring",
        uk: "\u0423 \u0440\u043E\u043B\u044F\u0445",
        ru: "\u0412 \u0440\u043E\u043B\u044F\u0445",
        fr: "Avec"
      },
      nflx_created: {
        en: "Created by",
        uk: "\u0422\u0432\u043E\u0440\u0446\u0456",
        ru: "\u0421\u043E\u0437\u0434\u0430\u0442\u0435\u043B\u0438",
        fr: "Cr\xE9ation"
      },
      nflx_directed: {
        en: "Directed by",
        uk: "\u0420\u0435\u0436\u0438\u0441\u0435\u0440",
        ru: "\u0420\u0435\u0436\u0438\u0441\u0441\u0451\u0440",
        fr: "R\xE9alisation"
      },
      nflx_show_is: {
        en: "This show is",
        uk: "\u0426\u0435\u0439 \u0441\u0435\u0440\u0456\u0430\u043B",
        ru: "\u042D\u0442\u043E\u0442 \u0441\u0435\u0440\u0438\u0430\u043B",
        fr: "Cette s\xE9rie est"
      },
      nflx_film_is: {
        en: "This film is",
        uk: "\u0426\u0435\u0439 \u0444\u0456\u043B\u044C\u043C",
        ru: "\u042D\u0442\u043E\u0442 \u0444\u0438\u043B\u044C\u043C",
        fr: "Ce film est"
      },
      nflx_kind_series: {
        en: "SERIES",
        uk: "\u0421\u0415\u0420\u0406\u0410\u041B",
        ru: "\u0421\u0415\u0420\u0418\u0410\u041B",
        fr: "S\xC9RIE"
      },
      nflx_kind_limited: {
        en: "LIMITED SERIES",
        uk: "\u041C\u0406\u041D\u0406\u0421\u0415\u0420\u0406\u0410\u041B",
        ru: "\u041C\u0418\u041D\u0418\u0421\u0415\u0420\u0418\u0410\u041B",
        fr: "MINI-S\xC9RIE"
      },
      nflx_kind_film: {
        en: "FILM",
        uk: "\u0424\u0406\u041B\u042C\u041C",
        ru: "\u0424\u0418\u041B\u042C\u041C",
        fr: "FILM"
      },
      nflx_kind_doc: {
        en: "DOCUMENTARY",
        uk: "\u0414\u041E\u041A\u0423\u041C\u0415\u041D\u0422\u0410\u041B\u042C\u041D\u0418\u0419",
        ru: "\u0414\u041E\u041A\u0423\u041C\u0415\u041D\u0422\u0410\u041B\u042C\u041D\u042B\u0419",
        fr: "DOCUMENTAIRE"
      },
      nflx_time_left: {
        en: "{time} left",
        uk: "\u0437\u0430\u043B\u0438\u0448\u0438\u043B\u043E\u0441\u044C {time}",
        ru: "\u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C {time}",
        fr: "il reste {time}"
      },
      nflx_hour_short: {
        en: "h",
        uk: " \u0433\u043E\u0434",
        ru: " \u0447",
        fr: " h"
      },
      nflx_min_short: {
        en: "m",
        uk: " \u0445\u0432",
        ru: " \u043C\u0438\u043D",
        fr: " min"
      },
      nflx_no_sources: {
        en: "Netflix: no sources installed",
        uk: "Netflix: \u0434\u0436\u0435\u0440\u0435\u043B \u043D\u0435 \u0432\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u043E",
        ru: "Netflix: \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A\u0438 \u043D\u0435 \u0443\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u044B",
        fr: "Netflix : aucune source install\xE9e"
      },
      nflx_err_title: {
        en: "Netflix: could not load the title",
        uk: "Netflix: \u043D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u0442\u0430\u0439\u0442\u043B",
        ru: "Netflix: \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0442\u0430\u0439\u0442\u043B",
        fr: "Netflix : impossible de charger le titre"
      },
      nflx_err_play: {
        en: "Netflix: nothing to play for this title",
        uk: "Netflix: \u043D\u0435\u043C\u0430\u0454 \u0449\u043E \u0432\u0456\u0434\u0442\u0432\u043E\u0440\u0438\u0442\u0438 \u0434\u043B\u044F \u0446\u044C\u043E\u0433\u043E \u0442\u0430\u0439\u0442\u043B\u0443",
        ru: "Netflix: \u0434\u043B\u044F \u044D\u0442\u043E\u0433\u043E \u0442\u0430\u0439\u0442\u043B\u0430 \u043D\u0435\u0447\u0435\u0433\u043E \u0432\u043E\u0441\u043F\u0440\u043E\u0438\u0437\u0432\u0435\u0441\u0442\u0438",
        fr: "Netflix : rien \xE0 lire pour ce titre"
      },
      nflx_err_trailer: {
        en: "Netflix: could not load the trailer",
        uk: "Netflix: \u043D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u0442\u0440\u0435\u0439\u043B\u0435\u0440",
        ru: "Netflix: \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0442\u0440\u0435\u0439\u043B\u0435\u0440",
        fr: "Netflix : impossible de charger la bande-annonce"
      },
      nflx_err_genre: {
        en: "Netflix: could not load the genre",
        uk: "Netflix: \u043D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u0436\u0430\u043D\u0440",
        ru: "Netflix: \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0436\u0430\u043D\u0440",
        fr: "Netflix : impossible de charger le genre"
      },
      nflx_err_season: {
        en: "Netflix: could not load season",
        uk: "Netflix: \u043D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437\u0430\u0432\u0430\u043D\u0442\u0430\u0436\u0438\u0442\u0438 \u0441\u0435\u0437\u043E\u043D",
        ru: "Netflix: \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u0441\u0435\u0437\u043E\u043D",
        fr: "Netflix : impossible de charger la saison"
      },
      nflx_preparing: {
        en: "Netflix: building this country's home for the first time, about a minute\u2026",
        uk: "Netflix: \u0433\u043E\u043B\u043E\u0432\u043D\u0430 \u0434\u043B\u044F \u0446\u0456\u0454\u0457 \u043A\u0440\u0430\u0457\u043D\u0438 \u0437\u0431\u0438\u0440\u0430\u0454\u0442\u044C\u0441\u044F \u0432\u043F\u0435\u0440\u0448\u0435, \u0431\u043B\u0438\u0437\u044C\u043A\u043E \u0445\u0432\u0438\u043B\u0438\u043D\u0438\u2026",
        ru: "Netflix: \u0433\u043B\u0430\u0432\u043D\u0430\u044F \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0441\u0442\u0440\u0430\u043D\u044B \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u0432\u043F\u0435\u0440\u0432\u044B\u0435, \u043E\u043A\u043E\u043B\u043E \u043C\u0438\u043D\u0443\u0442\u044B\u2026",
        fr: "Netflix : l'accueil de ce pays se construit pour la premi\xE8re fois, environ une minute\u2026"
      },
      nflx_standin: {
        en: "Netflix: showing the US home while this country's is built for the first time, about a minute\u2026",
        uk: "Netflix: \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u043E \u0433\u043E\u043B\u043E\u0432\u043D\u0443 \u0421\u0428\u0410, \u043F\u043E\u043A\u0438 \u0434\u043B\u044F \u0446\u0456\u0454\u0457 \u043A\u0440\u0430\u0457\u043D\u0438 \u0437\u0431\u0438\u0440\u0430\u0454\u0442\u044C\u0441\u044F \u043F\u0435\u0440\u0448\u0430, \u0431\u043B\u0438\u0437\u044C\u043A\u043E \u0445\u0432\u0438\u043B\u0438\u043D\u0438\u2026",
        ru: "Netflix: \u043F\u043E\u043A\u0430\u0437\u0430\u043D\u0430 \u0433\u043B\u0430\u0432\u043D\u0430\u044F \u0421\u0428\u0410, \u043F\u043E\u043A\u0430 \u0434\u043B\u044F \u044D\u0442\u043E\u0439 \u0441\u0442\u0440\u0430\u043D\u044B \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0442\u0441\u044F \u043F\u0435\u0440\u0432\u0430\u044F, \u043E\u043A\u043E\u043B\u043E \u043C\u0438\u043D\u0443\u0442\u044B\u2026",
        fr: "Netflix : accueil des \xC9tats-Unis affich\xE9 pendant que celui de ce pays se construit pour la premi\xE8re fois, environ une minute\u2026"
      },
      nflx_err_server: {
        en: "Netflix: server unreachable",
        uk: "Netflix: \u0441\u0435\u0440\u0432\u0435\u0440 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0438\u0439",
        ru: "Netflix: \u0441\u0435\u0440\u0432\u0435\u0440 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D",
        fr: "Netflix : serveur injoignable"
      },
      nflx_err_reach: {
        en: "Could not reach the Netflix companion server",
        uk: "\u041D\u0435 \u0432\u0434\u0430\u043B\u043E\u0441\u044F \u0437'\u0454\u0434\u043D\u0430\u0442\u0438\u0441\u044F \u0456\u0437 \u0441\u0435\u0440\u0432\u0435\u0440\u043E\u043C Netflix",
        ru: "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F \u043A \u0441\u0435\u0440\u0432\u0435\u0440\u0443 Netflix",
        fr: "Impossible de joindre le serveur compagnon Netflix"
      },
      nflx_retry: {
        en: "Try again",
        uk: "\u0421\u043F\u0440\u043E\u0431\u0443\u0432\u0430\u0442\u0438 \u0449\u0435 \u0440\u0430\u0437",
        ru: "\u041F\u043E\u0432\u0442\u043E\u0440\u0438\u0442\u044C",
        fr: "R\xE9essayer"
      },
      nflx_no_url: {
        en: "no server url",
        uk: "\u0430\u0434\u0440\u0435\u0441\u0443 \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u043D\u0435 \u0437\u0430\u0434\u0430\u043D\u043E",
        ru: "\u0430\u0434\u0440\u0435\u0441 \u0441\u0435\u0440\u0432\u0435\u0440\u0430 \u043D\u0435 \u0437\u0430\u0434\u0430\u043D",
        fr: "aucune URL de serveur"
      }
    };
  function cT() {
    var cZ = function (d0) {
      Lampa.SettingsApi.addParam({
        component: "netflix",
        param: {
          name: "netflix_country",
          type: "select",
          values: d0,
          "default": "auto"
        },
        field: {
          name: tr("nflx_country"),
          description: tr("nflx_country_d")
        }
      });
    };
    new Lampa.Reguest().native(serverBaseUrl() + "/api/countries", function (d0) {
      for (var d1 = {
          auto: tr("nflx_auto")
        }, d2 = 0, d3 = d0 && d0.countries || []; d2 < d3.length; d2++) {
        var d4 = d3[d2];
        d1[d4.code] = d4.name;
      }
      cZ(d1);
    }, function () {
      return cZ({
        auto: tr("nflx_auto")
      });
    });
  }
  function registerSettings() {
    Lampa.Lang.add(cS), Lampa.SettingsApi.addComponent({
      component: "netflix",
      name: "Netflix",
      icon: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M4 3h16v18H4zM7 6v12h10V6z\"/></svg>"
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_server",
        type: "input",
        values: "",
        "default": "",
        placeholder: tr("nflx_default")
      },
      field: {
        name: tr("nflx_server"),
        description: tr("nflx_server_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_preview",
        type: "select",
        values: {
          on: tr("nflx_on"),
          muted: tr("nflx_muted"),
          off: tr("nflx_off")
        },
        "default": "on"
      },
      field: {
        name: tr("nflx_preview"),
        description: tr("nflx_preview_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_trailer_preview",
        type: "select",
        values: {
          on: tr("nflx_on"),
          off: tr("nflx_off")
        },
        "default": "on"
      },
      field: {
        name: tr("nflx_trailer_preview"),
        description: tr("nflx_trailer_preview_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_continue",
        type: "select",
        values: {
          on: tr("nflx_on"),
          off: tr("nflx_off")
        },
        "default": "on"
      },
      field: {
        name: tr("nflx_continue"),
        description: tr("nflx_continue_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_glass",
        type: "select",
        values: {
          off: tr("nflx_off"),
          on: tr("nflx_on")
        },
        "default": "off"
      },
      field: {
        name: tr("nflx_glass"),
        description: tr("nflx_glass_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_row_gap",
        type: "select",
        values: {
          "0.4": tr("nflx_compact"),
          "0.8": tr("nflx_normal"),
          "1.6": tr("nflx_roomy")
        },
        "default": "0.8"
      },
      field: {
        name: tr("nflx_row_gap"),
        description: tr("nflx_row_gap_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_card_radius",
        type: "select",
        values: {
          "0.25": tr("nflx_default"),
          "0.6": tr("nflx_rounded"),
          "1.2": tr("nflx_round")
        },
        "default": "0.25"
      },
      field: {
        name: tr("nflx_corners"),
        description: tr("nflx_corners_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_synopsis",
        type: "select",
        values: {
          on: tr("nflx_on"),
          off: tr("nflx_off")
        },
        "default": "on"
      },
      field: {
        name: tr("nflx_synopsis"),
        description: tr("nflx_synopsis_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_card_text",
        type: "select",
        values: {
          on: tr("nflx_on"),
          off: tr("nflx_off")
        },
        "default": "on"
      },
      field: {
        name: tr("nflx_card_text"),
        description: tr("nflx_card_text_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_providers",
        type: "select",
        values: {
          off: tr("nflx_off"),
          on: tr("nflx_on")
        },
        "default": "on"
      },
      field: {
        name: tr("nflx_providers"),
        description: tr("nflx_providers_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_classics",
        type: "select",
        values: {
          off: tr("nflx_off"),
          on: tr("nflx_on")
        },
        "default": "on"
      },
      field: {
        name: tr("nflx_classics"),
        description: tr("nflx_classics_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_strip",
        type: "select",
        values: {
          icons: tr("nflx_strip_icons"),
          wordmarks: tr("nflx_strip_wordmarks"),
          pills: tr("nflx_strip_pills"),
          tiles: tr("nflx_strip_tiles")
        },
        "default": "icons"
      },
      field: {
        name: tr("nflx_strip"),
        description: tr("nflx_strip_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_card_cache",
        type: "select",
        values: {
          24: tr("nflx_size_tiny"),
          40: tr("nflx_size_small"),
          80: tr("nflx_size_normal"),
          160: tr("nflx_size_large")
        },
        "default": "80"
      },
      field: {
        name: tr("nflx_cache"),
        description: tr("nflx_cache_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_webp",
        type: "select",
        values: {
          on: tr("nflx_on"),
          off: tr("nflx_off")
        },
        "default": "on"
      },
      field: {
        name: tr("nflx_webp"),
        description: tr("nflx_webp_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_debug",
        type: "select",
        values: {
          off: tr("nflx_off"),
          on: tr("nflx_on")
        },
        "default": "off"
      },
      field: {
        name: tr("nflx_debug"),
        description: tr("nflx_debug_d")
      }
    });
  }
  // Generate scoped related-title selectors from the same catalog rules.
  // Derive responsive rules as well as base rules from the actual catalog.
  // One responsive token sheet. Screen scopes consume the same geometry;
  // layout-specific dimensions remain on the component that owns them.
  function designSystemTokens(){
    return [
      "body.nflx-unified-shell {--nflx-dp:"+designScaleCss()+";--nflx-catalog-dp:var(--nflx-dp);--nflx-detail-dp:var(--nflx-dp);--nflx-page-dp:var(--nflx-dp);--nflx-reader-dp:var(--nflx-dp);--nflx-feed-dp:var(--nflx-dp);--nflx-screen-inset:calc(52 * var(--nflx-dp));--nflx-poster-width:calc(126 * .84 * 1.08 * var(--nflx-dp));--nflx-wide-width:calc(126 * 1.24 * 1.34 * var(--nflx-dp));--nflx-poster-radius:calc(12 * var(--nflx-dp));--nflx-card-gap:calc(12 * var(--nflx-dp));--nflx-row-gap:calc(24 * var(--nflx-dp));--nflx-focus-width:calc(2 * var(--nflx-dp));--nflx-header-gap:calc(4 * var(--nflx-dp));--nflx-logo-max:calc(100 * var(--nflx-dp));--nflx-meta-size:calc(12 * var(--nflx-dp));--nflx-color-bg:#000;--nflx-color-text:#fff;--nflx-color-muted:#b3b3b3;--nflx-color-surface:#191919;--nflx-color-raised:#292929;--nflx-color-selected:#fff;--nflx-color-on-selected:#111;--nflx-detail-dim:rgba(0,0,0,.90);--nflx-layer-art:0;--nflx-layer-scrim:1;--nflx-layer-content:2;--nflx-layer-control:3;--nflx-layer-underlay:-1;--nflx-layer-header:15;--nflx-chip-radius:calc(24 * var(--nflx-dp));--nflx-chip-height:calc(38 * var(--nflx-dp));--nflx-chip-padding:calc(8 * var(--nflx-dp)) calc(14 * var(--nflx-dp))}",
      designMedia.phone+"{body.nflx-unified-shell {--nflx-dp:1px;--nflx-screen-inset:16px;--nflx-poster-width:clamp(112px,32vw,160px);--nflx-wide-width:clamp(170px,55vw,250px);--nflx-poster-radius:8px;--nflx-logo-max:80px;--nflx-meta-size:13px;--nflx-chip-height:44px}}",
      designMedia.landscape+"{body.nflx-unified-shell {--nflx-dp:1px;--nflx-screen-inset:16px;--nflx-poster-width:112px;--nflx-wide-width:200px;--nflx-logo-max:58px;--nflx-poster-radius:8px}}"
    ];
  }
  // Shared control states. Use native selectors instead of inserting another
  // component or replacing its event handlers. Selection and focus are distinct.
  function designSystemPrimitives(){
    var controls=[
      "body.nflx--catalog .nflx-library-overview .nflx-library-registers .register--line",
      "body.nflx--catalog .nflx-friend-screen .navigation-tabs__button",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__registers .register",
      "body.nflx-unified-shell .nflx-torrent-screen .torrent-filter .simple-button"
    ];
    var selected=[controls[0]+".nflx-library-selected",controls[1]+".active",controls[2]+".active"];
    var focus=controls.reduce(function(list,selector){return list.concat(selector+".focus",selector+".hover");},[]);
    return [
      controls.join(",")+" {box-sizing:border-box;min-height:var(--nflx-chip-height);padding:var(--nflx-chip-padding);border-radius:var(--nflx-chip-radius);background:var(--nflx-color-raised);color:var(--nflx-color-text);font-size:var(--nflx-meta-size)}",
      focus.join(",")+" {outline:var(--nflx-focus-width) solid var(--nflx-color-selected);outline-offset:2px}",
      selected.join(",")+" {background:var(--nflx-color-selected);color:var(--nflx-color-on-selected)}",
      controls[3]+".focus,"+controls[3]+".hover {background:var(--nflx-color-selected)!important;color:var(--nflx-color-on-selected)}",
      designMedia.phone+"{body.nflx--catalog-grid {--nflx-screen-inset:16px;--nflx-poster-width:clamp(112px,32vw,160px)}}",
      designMedia.landscape+"{body.nflx--catalog-grid {--nflx-screen-inset:16px;--nflx-poster-width:112px}}"
    ];
  }
  // Split lists without splitting commas inside functions or attributes.
  function splitCatalogSelectors(value){
    var out=[],start=0,depth=0,quote="",escaped=false;
    for(var i=0;i<value.length;i++){
      var ch=value[i];
      if(escaped){escaped=false;continue;}
      if(ch==="\\"){escaped=true;continue;}
      if(quote){if(ch===quote)quote="";continue;}
      if(ch==="'" || ch==='"'){quote=ch;continue;}
      if(ch==="(" || ch==="[")depth++;
      else if(ch===")" || ch==="]")depth--;
      else if(ch==="," && depth===0){out.push(value.slice(start,i).trim());start=i+1;}
    }
    out.push(value.slice(start).trim());
    return out.filter(Boolean);
  }
  function catalogScopedStyles(rules,catalogRules) {
    var related="body.nflx--detail .nflx-native-root .nflx-related-scope";
    var person="body.nflx-unified-shell .nflx-person-screen";
    var season="body.nflx-unified-shell .nflx-season-screen";
    var torrent="body.nflx-unified-shell .nflx-torrent-screen";
    var prefix="body.nflx--catalog ";
    var groups={related:[],person:[],explorer:[]};
    function scoped(selector,scope,scene,rail){
      var tail=selector.slice(prefix.length);
      if(tail.indexOf(".nflx-catalog-scene")===0)return (scene || scope+" .nflx-catalog-scene")+tail.slice(".nflx-catalog-scene".length);
      if(tail.indexOf(".nflx-uniform-rail")===0)return (rail || scope+" .nflx-uniform-rail")+tail.slice(".nflx-uniform-rail".length);
      return scope+" "+tail;
    }
    function variants(rule){
      var at=rule.indexOf("{"),out={},mapped={related:[],person:[],explorer:[]};
      if(at<0 || !rule.endsWith("}"))return out;
      var declarations=rule.slice(at);
      splitCatalogSelectors(rule.slice(0,at)).forEach(function(selector){
        if(selector.indexOf(prefix)!==0)return;
        var tail=selector.slice(prefix.length);
        // Only shared component roots are eligible. Screen-specific styles,
        // grid, loaders and neighboring scrolls remain with their owners.
        if(!/^\.(?:nflx-catalog-hero(?:__[\w-]+)?|nflx-catalog-scene|nflx-uniform-rail(?:--[\w-]+)?|items-line(?:__[\w-]+)?|card(?:-more)?)(?=$|[\s.:[>+~])/.test(tail) ||
           tail.indexOf(".nflx-catalog-preparing")>=0 || /\+\s*\.scroll\b/.test(tail))return;
        var hero=/\.nflx-catalog-hero(?:\b|__)|\.nflx-catalog-scene\b/.test(tail);
        var rail=/\.nflx-uniform-rail\b|\.card \.card__|\.card\.focus|\.card\.hover|\.card-more\b/.test(tail);
        if((hero || rail) && (tail.indexOf(".nflx-catalog-scene")<0 || tail.indexOf(".nflx-catalog-scene > .nflx-catalog-hero__art")===0)){
          mapped.related.push(scoped(selector,related,related,related+".nflx-uniform-rail"));
        }
        if(tail.indexOf(".items-line__more")<0 && /\.items-line__|\.nflx-uniform-rail\b|\.card(?:\b|__)|\.nflx-catalog-hero(?:\b|__)|\.nflx-catalog-scene\b/.test(tail)){
          mapped.person.push(scoped(selector,person,person+" .nflx-person-credits"));
        }
        if(hero)mapped.explorer.push(scoped(selector,season),scoped(selector,torrent));
      });
      Object.keys(mapped).forEach(function(key){
        if(mapped[key].length)out[key]=mapped[key].filter(function(selector,index,all){return all.indexOf(selector)===index;}).join(",")+declarations;
      });
      return out;
    }
    // Never derive from the complete screen stylesheet.
    catalogRules.forEach(function(rule){
      if(rule.indexOf("@media")===0 && rule.endsWith("}")){
        var at=rule.indexOf("{"),inner=rule.slice(at+1,-1),variantsByScope={related:[],person:[],explorer:[]};
        (inner.match(/[^{}]+\{[^{}]*\}/g)||[]).forEach(function(part){var v=variants(part);Object.keys(v).forEach(function(key){variantsByScope[key].push(v[key]);});});
        Object.keys(groups).forEach(function(key){if(variantsByScope[key].length)groups[key].push(rule.slice(0,at+1)+variantsByScope[key].join("")+"}");});
      }else{
        var v=variants(rule);Object.keys(v).forEach(function(key){groups[key].push(v[key]);});
      }
    });
    function insert(marker,styles,remove){
      var at=rules.indexOf(marker);
      if(at<0 || rules.lastIndexOf(marker)!==at)throw new Error("Missing or repeated catalog scope marker: "+marker);
      rules.splice.apply(rules,[at,remove?1:0].concat(styles));
    }
    rules=rules.slice();
    insert("/* NFLX_NATIVE_SEASON_SCREEN */",groups.explorer,false);
    insert("/* NFLX_NATIVE_PERSON_SCREEN */",groups.person,false);
    insert("/* NFLX_SHARED_CATALOG_SCOPE */",groups.related,true);
    return designSystemTokens().concat(rules,designSystemPrimitives());
  }
  function styleShell(){
    return [
      ".nflx-canvas { position:relative; width:100%; height:100vh; height:100dvh; overflow:hidden; background:#000000; font-family:Roboto,Arial,sans-serif; }",
      ".nflx-canvas canvas { position:relative; display:block; width:100%; height:100%; touch-action:none; }",
      ".nflx-preview { position:absolute; top:0; left:0; width:100%; max-width:none; object-fit:cover; background:#000; display:none; }",
      ".nflx-preview { -webkit-mask-image:linear-gradient(to bottom,#000 38%,rgba(0,0,0,.95) 44.2%,rgba(0,0,0,.82) 51.64%,rgba(0,0,0,.62) 60.32%,rgba(0,0,0,.4) 70.24%,rgba(0,0,0,.22) 78.92%,rgba(0,0,0,.09) 86.36%,rgba(0,0,0,.03) 93.8%,transparent 100%); mask-image:linear-gradient(to bottom,#000 38%,rgba(0,0,0,.95) 44.2%,rgba(0,0,0,.82) 51.64%,rgba(0,0,0,.62) 60.32%,rgba(0,0,0,.4) 70.24%,rgba(0,0,0,.22) 78.92%,rgba(0,0,0,.09) 86.36%,rgba(0,0,0,.03) 93.8%,transparent 100%); }",
      ".nflx-btn { display:inline-flex; align-items:center; justify-content:center; min-height:48px; padding:.6em 1.5em; border-radius:.6em; background:#242424; color:#f1f1f1; font-weight:700; }",
      ".nflx-btn.focus, .nflx-btn:focus-visible { background:#f1f1f1; color:#000000; outline:3px solid #fff; outline-offset:3px; }",
      ".nflx-error { position:relative; padding:6em 1.5em; text-align:center; }",
      ".nflx-error__text { font-size:1.4em; margin-bottom:.75em; }",
      ".nflx-error__url { color:#b3b3b3; margin-bottom:1.5em; overflow-wrap:anywhere; }",
      "body.nflx--active { background:#000000; color:#f1f1f1; }",
      "body.nflx--canvas-detail .wrap__content { padding-top:0; }",
      ".nflx-headnav { display:none; }",
      "body.true--mobile.nflx--headnav .navigation-bar { display:none; }",
      "body.true--mobile.nflx--headnav .head__action.open--search, body.true--mobile.nflx--headnav .head__action.open--settings, body.true--mobile.nflx--headnav .nflx-headnav { display:flex; }",
      "body.true--mobile.nflx--headnav .nflx-headnav { margin-left:0; margin-right:.6em; }",
      "body.nflx--active ::selection { background:#f1f1f1; color:#000000; }",
      "@media (max-width:999px) {",
      "  body.nflx--active .nflx-canvas { padding-bottom:env(safe-area-inset-bottom,0px); box-sizing:border-box; }",
      "  body.nflx--active .head__body { padding-top:env(safe-area-inset-top,0px); }",
      "}"
    ];
  }
  function styleDetailBase(){
    return [
      "body.nflx--detail .nflx-native-root .background, body.nflx--detail .nflx-native-root .full-start__background { display:none; }",
      "body.nflx--detail .nflx-native-root .nflx-detail-scroll { -webkit-mask-image:none; mask-image:none; }",
      "body.nflx--detail .nflx-native-root .nflx-detail-scroll > .scroll__content { padding-top:0; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__tagline { font-size:1.05em; line-height:1.4; color:#b3b3b3; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__tagline:empty { display:none; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__reactions { display:none; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__buttons > .button--play span { display:inline; }",
      "body.nflx--detail .nflx-native-root { background:#000000; }",
      "body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero { position:relative; isolation:isolate; padding:3vh 2.5em 2.5em; min-height:58vh; box-sizing:border-box; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__left { display:none; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__right { min-width:0; max-width:58em; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__head { font-size:.95em; line-height:1.4; margin:0 0 .4em; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__tagline { margin:.4em 0; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__rate-line { margin:.75em 0; min-height:0; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__details { margin:.6em 0; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__reactions { margin:.75em 0; min-height:0; font-size:.9em; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__buttons { margin-top:.75em; font-size:.9em; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__buttons > .full-start__button > svg { width:1.4em; height:1.4em; }",
      "body.nflx--detail .nflx-native-root .full-descr { background:#000000; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__title { font-family:Roboto,Arial,sans-serif; font-size:2.6em; line-height:1.12; font-weight:700; margin-bottom:.35em; }",
      "body.nflx--detail .nflx-native-root .nflx-native-title-logo {display:block;width:auto;height:auto;max-width:100%;max-height:3em;object-fit:contain;object-position:left center}",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__rate-line { flex-wrap:wrap; gap:.5em; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__details { color:#b3b3b3; line-height:1.5; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__buttons { display:flex; flex-wrap:wrap; gap:.6em; height:auto; overflow:visible; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__buttons > .full-start__button { margin:0; min-height:48px; min-width:48px; max-width:100%; white-space:normal; box-sizing:border-box; padding:.75em 1.2em; border-radius:.6em; background:#242424; color:#f1f1f1; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__buttons > .full-start__button.focus { background:#f1f1f1; color:#000000; outline:2px solid #fff; outline-offset:3px; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__buttons .full-start__button span { white-space:normal; overflow-wrap:anywhere; line-height:1.3; }",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__buttons > .button--play { background:#f1f1f1; color:#000000; }",
      "body.nflx--detail .nflx-native-root .nflx-detail-banner { display:block; position:absolute; inset:0; width:100%; max-width:none; height:100%; object-fit:contain; object-position:center; opacity:1; z-index:var(--nflx-layer-art); pointer-events:none; }",
      "@media (min-width:701px) {",
      "  body.nflx--detail .nflx-native-root .nflx-detail-banner { grid-area:1 / 1; position:static; inset:auto; width:100%; height:auto; max-height:100%; object-fit:cover; object-position:top center; aspect-ratio:auto; align-self:start; margin:0; }",
      "  body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero { display:grid; grid-template-columns:minmax(0,1fr); grid-template-rows:minmax(0,1fr); padding:0; height:calc(100vh - 4em); height:calc(100dvh - 4em); min-height:0; overflow:hidden; }",
      "  body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__body { grid-area:1 / 1; align-self:end; position:relative; z-index:var(--nflx-layer-content); min-height:0; width:100%; box-sizing:border-box; padding:3vh 2.5em 1.25em; align-items:flex-end; }",
      "  body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero::after { content:\"\"; position:absolute; inset:0; z-index:var(--nflx-layer-scrim); pointer-events:none; background:linear-gradient(90deg,rgba(0,0,0,1) 0%,rgba(0,0,0,0.95) 7.8%,rgba(0,0,0,0.84) 17.16%,rgba(0,0,0,0.7) 28.08%,rgba(0,0,0,0.52) 40.56%,rgba(0,0,0,0.34) 51.48%,rgba(0,0,0,0.18) 60.84%,rgba(0,0,0,0.07) 70.2%,rgba(0,0,0,0) 78%); }",
      "  body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero { background:linear-gradient(90deg,rgba(0,0,0,.92),rgba(0,0,0,.55) 60%,transparent); }",
      "}",
      "@media (max-width:700px) {",
      "  body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero { padding:0 16px 24px; min-height:0; font-size:16px; background:#000000; }",
      "  body.nflx--detail .nflx-native-root .nflx-detail-banner { display:block; position:static; inset:auto; opacity:1; z-index:var(--nflx-layer-art); width:calc(100% + 32px); max-width:none; height:auto; aspect-ratio:auto; object-fit:contain; object-position:center; margin:0 -16px 18px; background:#000000; }",
      "  body.nflx--detail .nflx-native-root .background, body.nflx--detail .nflx-native-root .full-start__background { display:none; }",
      "  body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__body { display:block; }",
      "  body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__right { margin:0; padding:0; background:none; border-radius:0; overflow:visible; }",
      "  body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__title { font-size:1.65em; }",
      "  body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__details, body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__rate-line { font-size:.9em; }",
      "  body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__reactions { margin-top:.75em; }",
      "  body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__buttons > .full-start__button { flex-shrink:0; }",
      "}",
      "@media (max-width:700px) {",
      "  body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero { display:grid; grid-template-columns:minmax(0,1fr); grid-template-rows:minmax(0,1fr) min-content min-content min-content; }",
      "  body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__body, body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__right { display:contents; }",
      "  body.nflx--detail .nflx-native-root .nflx-detail-banner { grid-column:1; grid-row:1 / 5; margin:0 -16px; filter:none; align-self:start; }",
      "  body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero::after { content:\"\"; grid-column:1; grid-row:1 / 5; margin:0 -16px; z-index:var(--nflx-layer-scrim); pointer-events:none; background:linear-gradient(90deg,rgba(0,0,0,1) 0%,rgba(0,0,0,0.95) 7.8%,rgba(0,0,0,0.84) 17.16%,rgba(0,0,0,0.7) 28.08%,rgba(0,0,0,0.52) 40.56%,rgba(0,0,0,0.34) 51.48%,rgba(0,0,0,0.18) 60.84%,rgba(0,0,0,0.07) 70.2%,rgba(0,0,0,0) 78%); }",
      "  body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__head, body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__title, body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__tagline { position:relative; z-index:var(--nflx-layer-content); grid-column:1; margin:0; color:#f1f1f1; }",
      "  body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__head { grid-row:2; font-size:.85em; padding-bottom:.3em; }",
      "  body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__title { grid-row:3; padding-bottom:.2em; }",
      "  body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__tagline { grid-row:4; font-size:.95em; padding-bottom:8px; }",
      "  body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__title img { max-width:100%; max-height:72px !important; object-fit:contain; object-position:left center; }",
      "}"
    ];
  }
  function styleFeed(){
    return [
      "body.nflx--feed {background:var(--nflx-color-bg,#000);color:#f1f1f1}",
      "body.nflx--feed .background {display:none}",
      "body.nflx--feed .feed.nflx-feed {position:relative;padding:0;background:var(--nflx-color-bg,#000);color:#f1f1f1;font-family:Roboto,Arial,sans-serif;--nflx-feed-height:calc(100vh - 4em)}",
      ".nflx-feed > .scroll {mask-image:none;-webkit-mask-image:none;scroll-snap-type:y mandatory}",
      ".nflx-feed > .scroll > .scroll__body {width:100%}",
      ".nflx-feed > .scroll .scroll__content {padding:0}",
      ".nflx-feed > .feed-head.nflx-feed-masthead {position:absolute;top:0;left:0;right:0;z-index:5;display:block;text-align:center;padding:.5em 1em .75em;pointer-events:none;background:linear-gradient(to bottom,rgba(0,0,0,.85),transparent);box-sizing:border-box}",
      ".nflx-feed .nflx-feed-masthead .feed-head__icon {display:none!important}",
      ".nflx-feed .nflx-feed-masthead .feed-head__body {width:100%;min-width:0;line-height:1.15}",
      ".nflx-feed .nflx-feed-masthead .feed-head__title,.nflx-feed .nflx-feed-masthead .feed-head__info {display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0;padding:0}",
      ".nflx-feed .nflx-feed-masthead .feed-head__title {font-size:1.1em;font-weight:700;line-height:1.25}",
      ".nflx-feed .nflx-feed-masthead .feed-head__info {font-size:.8em;font-weight:400;color:#ddd;line-height:1.25}",
      ".nflx-feed .feed-item.nflx-feed-hero {position:relative;isolation:isolate;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;height:var(--nflx-feed-height);min-height:0;max-height:none;box-sizing:border-box;margin:0;padding:4em 4em 2.5em;background:#000000;overflow:hidden;scroll-snap-align:start;scroll-snap-stop:always}",
      ".nflx-feed .feed-item.nflx-feed-hero + .feed-item.nflx-feed-hero {margin:0}",
      ".nflx-feed .feed-item.nflx-feed-hero::after {display:none}",
      ".nflx-feed .feed-item.nflx-feed-hero.nflx-feed-hero--right {align-items:flex-end;text-align:right}",
      ".nflx-feed .nflx-feed-art {position:absolute;inset:0;z-index:var(--nflx-layer-art);pointer-events:none;background:#000000}",
      ".nflx-feed .nflx-feed-art img {display:block;width:100%;height:100%;object-fit:cover;object-position:center;-webkit-mask-image:linear-gradient(to bottom,#000 38%,rgba(0,0,0,.82) 52%,rgba(0,0,0,.4) 70%,rgba(0,0,0,.09) 86%,transparent 100%);mask-image:linear-gradient(to bottom,#000 38%,rgba(0,0,0,.82) 52%,rgba(0,0,0,.4) 70%,rgba(0,0,0,.09) 86%,transparent 100%)}",
      ".nflx-feed .nflx-feed-art--poster img {width:52%;margin-left:auto;object-fit:contain;object-position:right top}",
      ".nflx-feed .nflx-feed-art::after {content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.98),rgba(0,0,0,.85) 18%,rgba(0,0,0,.4) 48%,transparent 84%)}",
      ".nflx-feed .nflx-feed-hero--right .nflx-feed-art::after {background:linear-gradient(270deg,rgba(0,0,0,.98),rgba(0,0,0,.85) 18%,rgba(0,0,0,.4) 48%,transparent 84%)}",
      ".nflx-feed .nflx-feed-hero--right .nflx-feed-art--poster img {margin-left:0;margin-right:auto;object-position:left top}",
      ".nflx-feed .nflx-feed-hero > .feed-item__head,.nflx-feed .nflx-feed-hero > .feed-item__right,.nflx-feed .nflx-feed-hero > .feed-item__body {display:none!important}",
      ".nflx-feed .nflx-feed-meta {position:relative;z-index:var(--nflx-layer-content);display:flex;flex-direction:column;align-items:flex-start;gap:.55em;width:65%;max-width:48em;max-height:100%;min-height:0;min-width:0;box-sizing:border-box;line-height:1.4}",
      ".nflx-feed .nflx-feed-hero--right .nflx-feed-meta {align-items:flex-end}",
      ".nflx-feed .nflx-feed-meta > * {position:static;float:none;max-width:100%;min-width:0;margin:0;flex:0 0 auto;box-sizing:border-box}",
      ".nflx-feed .nflx-feed-meta > :empty {display:none}",
      ".nflx-feed .nflx-feed-meta .feed-item__label {background:rgba(36,36,36,.9);color:#f1f1f1;font-size:.85em;border-radius:.35em}",
      ".nflx-feed .nflx-feed-meta .feed-item__title {font-size:2.6em;line-height:1.12;font-weight:700;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere}",
      ".nflx-feed .nflx-feed-meta .feed-item__info,.nflx-feed .nflx-feed-meta .feed-item__tags {color:#b3b3b3;opacity:1;font-size:.95em;line-height:1.35;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}",
      ".nflx-feed .nflx-feed-meta .feed-item__tags::before {display:none}",
      ".nflx-feed .nflx-feed-meta .feed-item__descr {flex:0 1 auto;min-height:0;line-height:1.5;font-size:1.1em;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}",
      ".nflx-feed .nflx-feed-meta .feed-item__buttons {display:flex;flex-wrap:wrap;gap:.5em;margin-top:.35em;justify-content:flex-start}",
      ".nflx-feed .nflx-feed-hero--right .feed-item__buttons {justify-content:flex-end}",
      ".nflx-feed .nflx-feed-meta .feed-item__buttons .simple-button {background:#f1f1f1;color:#000000;border-radius:.6em;min-height:48px;display:inline-flex;align-items:center;box-sizing:border-box;margin:0}",
      ".nflx-feed .nflx-feed-meta .feed-item__buttons .simple-button.focus {outline:3px solid #fff;outline-offset:3px}",
      ".nflx-feed .nflx-feed-nav {position:absolute;right:3em;top:50%;transform:translateY(-50%);z-index:var(--nflx-layer-control);display:flex;flex-direction:column;gap:.8em}",
      ".nflx-feed .nflx-feed-hero--right .nflx-feed-nav {right:auto;left:3em}",
      ".nflx-feed .nflx-feed-nav button {display:flex;align-items:center;justify-content:center;width:3em;height:3em;min-width:44px;min-height:44px;padding:.65em;color:#f1f1f1;background:rgba(0,0,0,.65);border:1px solid rgba(255,255,255,.25);border-radius:50%;cursor:pointer}",
      ".nflx-feed .nflx-feed-nav button[hidden] {display:none}",
      ".nflx-feed .nflx-feed-nav button:hover,.nflx-feed .nflx-feed-nav button:focus-visible {background:#f1f1f1;color:#000000;outline:2px solid #fff;outline-offset:2px}",
      ".nflx-feed .nflx-feed-nav svg {width:100%;height:100%;pointer-events:none}",
      "@media(max-width:700px){",
      ".nflx-feed > .feed-head.nflx-feed-masthead {padding:.4em 12px .65em}",
      ".nflx-feed .nflx-feed-masthead .feed-head__title {font-size:1em}",
      ".nflx-feed .nflx-feed-masthead .feed-head__info {font-size:.72em}",
      ".nflx-feed .feed-item.nflx-feed-hero {padding:3.5em 16px 1.5em}",
      ".nflx-feed .nflx-feed-meta {width:calc(100% - 58px);gap:.45em}",
      ".nflx-feed .nflx-feed-meta .feed-item__title {font-size:1.65em}",
      ".nflx-feed .nflx-feed-meta .feed-item__descr {font-size:1em;-webkit-line-clamp:4}",
      ".nflx-feed .nflx-feed-nav {right:10px;top:55%}",
      ".nflx-feed .nflx-feed-hero--right .nflx-feed-nav {left:10px;right:auto}",
      "}",
      ".nflx-feed.nflx-feed--compact .feed-item.nflx-feed-hero {padding-top:3em;padding-bottom:1em}",
      ".nflx-feed.nflx-feed--compact .nflx-feed-meta {gap:.25em}",
      ".nflx-feed.nflx-feed--compact .nflx-feed-meta .feed-item__title {font-size:1.5em}",
      ".nflx-feed.nflx-feed--compact .nflx-feed-meta .feed-item__descr {font-size:.9em;-webkit-line-clamp:2}",
      ".nflx-feed.nflx-feed--compact .nflx-feed-meta .feed-item__tags {-webkit-line-clamp:1}",
      ".nflx-feed.nflx-feed--tiny .nflx-feed-meta .feed-item__descr,.nflx-feed.nflx-feed--tiny .nflx-feed-meta .feed-item__tags {display:none}",
      ".nflx-feed.nflx-feed--tiny .nflx-feed-meta .feed-item__title {font-size:1.25em}",
      ".nflx-feed.nflx-feed--tiny .nflx-feed-meta .feed-item__buttons .simple-button {min-height:40px}",
      ".nflx-feed .nflx-feed-meta.nflx-feed-meta--poster {display:grid;grid-template-columns:clamp(7em,11vw,12em) minmax(0,1fr);grid-template-rows:auto auto auto auto minmax(0,auto) auto;align-items:end;column-gap:1.25em;width:76%;max-width:60em}",
      ".nflx-feed .nflx-feed-hero--right .nflx-feed-meta.nflx-feed-meta--poster {grid-template-columns:minmax(0,1fr) clamp(7em,11vw,12em)}",
      ".nflx-feed .nflx-feed-meta--poster > :not(.nflx-feed-poster) {grid-column:2;justify-self:start}",
      ".nflx-feed .nflx-feed-hero--right .nflx-feed-meta--poster > :not(.nflx-feed-poster) {grid-column:1;justify-self:end}",
      ".nflx-feed .nflx-feed-meta--poster > .feed-item__label {grid-row:1}",
      ".nflx-feed .nflx-feed-meta--poster > .feed-item__title {grid-row:2}",
      ".nflx-feed .nflx-feed-meta--poster > .feed-item__info {grid-row:3}",
      ".nflx-feed .nflx-feed-meta--poster > .feed-item__tags {grid-row:4}",
      ".nflx-feed .nflx-feed-meta--poster > .feed-item__descr {grid-row:5}",
      ".nflx-feed .nflx-feed-meta--poster > .feed-item__buttons {grid-row:6}",
      ".nflx-feed .nflx-feed-meta > .nflx-feed-poster {grid-column:1;grid-row:1 / 7;align-self:end;position:relative;width:100%;height:auto;aspect-ratio:2 / 3;padding:0;margin:0;overflow:hidden;border-radius:.65em;background:#242424;box-shadow:0 .4em 1.5em rgba(0,0,0,.4)}",
      ".nflx-feed .nflx-feed-hero--right .nflx-feed-meta > .nflx-feed-poster {grid-column:2}",
      ".nflx-feed .nflx-feed-meta > .nflx-feed-poster img {position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:inherit}",
      ".nflx-feed .nflx-feed-meta > .nflx-feed-poster.loaded {border-radius:.65em}",
      ".nflx-feed .nflx-feed-hero--has-poster .nflx-feed-art--poster img {width:100%;object-fit:cover;filter:blur(16px);opacity:.28;transform:scale(1.05);margin:0}",
      "@media(max-width:700px){",
      ".nflx-feed .nflx-feed-meta.nflx-feed-meta--poster {width:calc(100% - 58px);grid-template-columns:clamp(3.5em,17vw,6em) minmax(0,1fr);column-gap:.7em}",
      ".nflx-feed .nflx-feed-hero--right .nflx-feed-meta.nflx-feed-meta--poster {grid-template-columns:minmax(0,1fr) clamp(3.5em,17vw,6em)}",
      ".nflx-feed .nflx-feed-meta > .nflx-feed-poster {grid-row:1 / 4;align-self:center}",
      ".nflx-feed .nflx-feed-meta--poster > .feed-item__tags,.nflx-feed .nflx-feed-meta--poster > .feed-item__descr,.nflx-feed .nflx-feed-meta--poster > .feed-item__buttons,.nflx-feed .nflx-feed-hero--right .nflx-feed-meta--poster > .feed-item__tags,.nflx-feed .nflx-feed-hero--right .nflx-feed-meta--poster > .feed-item__descr,.nflx-feed .nflx-feed-hero--right .nflx-feed-meta--poster > .feed-item__buttons {grid-column:1 / -1}",
      "}",
      ".nflx-feed.nflx-feed--compact .nflx-feed-meta.nflx-feed-meta--poster {grid-template-columns:clamp(3em,9vh,6em) minmax(0,1fr)}",
      ".nflx-feed.nflx-feed--compact .nflx-feed-hero--right .nflx-feed-meta.nflx-feed-meta--poster {grid-template-columns:minmax(0,1fr) clamp(3em,9vh,6em)}",
      ".nflx-feed.nflx-feed--mobile > .scroll {overflow-x:hidden;overflow-y:auto;scroll-snap-type:y mandatory;overscroll-behavior-y:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;scrollbar-width:none}",
      ".nflx-feed.nflx-feed--mobile > .scroll::-webkit-scrollbar {display:none}",
      ".nflx-feed.nflx-feed--portrait .feed-item.nflx-feed-hero {display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch;text-align:left;height:var(--nflx-feed-height);min-height:var(--nflx-feed-height);max-height:var(--nflx-feed-height);padding:48px 0 0;margin:0;scroll-snap-align:start;scroll-snap-stop:always}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-art {position:relative;inset:auto;z-index:var(--nflx-layer-art);display:flex;justify-content:center;align-items:flex-start;flex:0 0 auto;width:100%;height:auto;min-height:0;background:#000000}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-art img {display:block;width:auto;height:auto;max-width:100%;max-height:min(calc(var(--nflx-feed-height) * .43),max(64px,calc(var(--nflx-feed-height) - 330px)));margin:0;object-fit:contain;object-position:center top;-webkit-mask-image:linear-gradient(to bottom,#000 65%,rgba(0,0,0,.95) 74%,rgba(0,0,0,.65) 85%,rgba(0,0,0,.2) 95%,transparent 100%);mask-image:linear-gradient(to bottom,#000 65%,rgba(0,0,0,.95) 74%,rgba(0,0,0,.65) 85%,rgba(0,0,0,.2) 95%,transparent 100%)}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-art::after {display:none}",
      ".nflx-feed.nflx-feed--mobile .nflx-feed-nav {display:none!important}",
      ".nflx-feed.nflx-feed--portrait > .feed-head.nflx-feed-masthead {padding:6px 12px 7px}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-masthead .feed-head__title {font-size:15px;line-height:19px}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-masthead .feed-head__info {font-size:12px;line-height:16px}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta {display:flex;flex:1 1 auto;flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:7px;width:100%;max-width:none;min-height:0;max-height:none;padding:6px 16px calc(12px + env(safe-area-inset-bottom,0px));background:#000000;box-sizing:border-box;font-size:clamp(14px,4vw,16px);line-height:1.4}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta.nflx-feed-meta--poster {display:grid;grid-template-columns:clamp(68px,22vw,104px) minmax(0,1fr);grid-template-rows:auto auto auto auto minmax(0,auto) auto;align-content:start;align-items:start;gap:7px 12px;width:100%;max-width:none}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta > * {justify-self:start;max-width:100%;min-width:0}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta > .nflx-feed-poster {grid-column:1;grid-row:1 / 4;align-self:start;width:100%;border-radius:8px}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta--poster > .feed-item__label,.nflx-feed.nflx-feed--portrait .nflx-feed-meta--poster > .feed-item__title,.nflx-feed.nflx-feed--portrait .nflx-feed-meta--poster > .feed-item__info {grid-column:2}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta--poster > .feed-item__tags,.nflx-feed.nflx-feed--portrait .nflx-feed-meta--poster > .feed-item__descr,.nflx-feed.nflx-feed--portrait .nflx-feed-meta--poster > .feed-item__buttons {grid-column:1 / -1}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta .feed-item__title {font-size:clamp(19px,5.6vw,27px);line-height:1.15;-webkit-line-clamp:2}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta .feed-item__info,.nflx-feed.nflx-feed--portrait .nflx-feed-meta .feed-item__tags {font-size:clamp(13px,3.7vw,15px);line-height:1.4}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta .feed-item__descr {font-size:clamp(14px,4vw,17px);line-height:1.45;-webkit-line-clamp:4;min-height:0}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta .feed-item__buttons {width:100%;justify-content:flex-start;margin-top:4px}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta .feed-item__buttons .simple-button {width:100%;justify-content:center;min-height:48px;font-size:16px}",
      ".nflx-feed.nflx-feed--portrait.nflx-feed--compact .nflx-feed-art {height:auto}",
      ".nflx-feed.nflx-feed--portrait.nflx-feed--compact .nflx-feed-meta.nflx-feed-meta--poster {grid-template-columns:clamp(40px,11vh,64px) minmax(0,1fr);gap:3px 10px}",
      ".nflx-feed.nflx-feed--portrait.nflx-feed--compact .nflx-feed-meta {gap:3px;padding:4px 16px 8px}",
      ".nflx-feed.nflx-feed--portrait.nflx-feed--compact .nflx-feed-meta .feed-item__title {font-size:19px}",
      ".nflx-feed.nflx-feed--portrait.nflx-feed--compact .nflx-feed-meta .feed-item__descr {-webkit-line-clamp:2;font-size:14px}",
      ".nflx-feed.nflx-feed--portrait.nflx-feed--tiny .nflx-feed-meta .feed-item__descr,.nflx-feed.nflx-feed--portrait.nflx-feed--tiny .nflx-feed-meta .feed-item__tags {display:none}",
      ".nflx-feed.nflx-feed--portrait.nflx-feed--tiny .nflx-feed-meta .feed-item__buttons .simple-button {min-height:40px}",
      ".nflx-feed.nflx-feed--mobile.nflx-feed--transform > .scroll {overflow:hidden;scroll-snap-type:none;touch-action:none}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .feed-item.nflx-feed-hero {padding:42px clamp(16px,4vw,36px) 12px;text-align:left}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .feed-item.nflx-feed-hero.nflx-feed-hero--right {text-align:right}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .nflx-feed-meta {width:75%;max-width:720px;gap:4px;font-size:clamp(14px,3.8vh,17px);line-height:1.3}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .nflx-feed-meta.nflx-feed-meta--poster {width:85%;max-width:56em;grid-template-columns:clamp(54px,calc(var(--nflx-feed-height) * .28),144px) minmax(0,1fr);column-gap:1em}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .nflx-feed-hero--right .nflx-feed-meta.nflx-feed-meta--poster {grid-template-columns:minmax(0,1fr) clamp(54px,calc(var(--nflx-feed-height) * .28),144px)}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .nflx-feed-meta > .nflx-feed-poster {grid-row:1 / 7;align-self:end}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .nflx-feed-meta--poster > :not(.nflx-feed-poster) {grid-column:2;justify-self:start}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .nflx-feed-hero--right .nflx-feed-meta--poster > :not(.nflx-feed-poster) {grid-column:1;justify-self:end}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .nflx-feed-meta .feed-item__title {font-size:clamp(19px,5.6vh,28px);line-height:1.12}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .nflx-feed-meta .feed-item__descr {font-size:clamp(14px,3.8vh,17px);line-height:1.35;-webkit-line-clamp:3}",
      ".nflx-feed.nflx-feed--mobile.nflx-feed--compact:not(.nflx-feed--portrait) .nflx-feed-meta .feed-item__descr {-webkit-line-clamp:2}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .nflx-feed-meta .feed-item__buttons .simple-button {min-height:44px;font-size:15px}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) > .feed-head.nflx-feed-masthead {padding:4px 12px 6px}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-hero--has-poster .nflx-feed-art--poster img {width:auto;object-fit:contain;filter:none;opacity:1;transform:none;margin:0}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta .feed-item__label {font-size:12px;line-height:1.3}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta .feed-item__buttons {margin-top:auto}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta--poster .feed-item__buttons {align-self:end;margin-top:3px}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .nflx-feed-meta .feed-item__label {font-size:12px}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .nflx-feed-meta .feed-item__info,.nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .nflx-feed-meta .feed-item__tags {font-size:clamp(12px,3.4vh,15px);line-height:1.3}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .nflx-feed-masthead .feed-head__title {font-size:14px;line-height:17px}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .nflx-feed-masthead .feed-head__info {font-size:12px;line-height:15px}",
      ".nflx-feed.nflx-feed--mobile.nflx-feed--compact:not(.nflx-feed--portrait) .nflx-feed-meta .feed-item__title {font-size:clamp(18px,5vh,23px)}",
      ".nflx-feed.nflx-feed--mobile.nflx-feed--compact:not(.nflx-feed--portrait) .nflx-feed-meta .feed-item__tags {-webkit-line-clamp:1}",
      ".nflx-feed .nflx-feed-meta .feed-item__title.nflx-feed-title--logo {display:block;width:fit-content;max-width:100%;overflow:visible;line-height:1}",
      ".nflx-feed .nflx-feed-title--logo > .nflx-feed-title-text {display:none}",
      ".nflx-feed .nflx-feed-title-logo {display:block;width:auto;height:auto;max-width:100%;max-height:3em;object-fit:contain;object-position:left center}",
      ".nflx-feed .nflx-feed-hero--right .nflx-feed-title-logo {margin-left:auto;object-position:right center}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-title-logo {max-height:clamp(54px,18vw,90px)}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .nflx-feed-title-logo {max-height:clamp(42px,18vh,90px)}",
      ".nflx-feed.nflx-feed--compact .nflx-feed-title-logo {max-height:2.5em}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta .feed-item__buttons {align-self:stretch}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta--poster > .feed-item__buttons {justify-self:stretch}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta .feed-item__buttons .simple-button {flex:1}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta .feed-item__buttons .simple-button.focus {outline-offset:1px}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta .feed-item__title.nflx-feed-title--logo {width:100%;max-width:100%}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-title-logo {max-width:100%;max-height:clamp(54px,18vw,90px)}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta {flex:0 1 auto}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta .feed-item__descr {color:#eee}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta .feed-item__info,.nflx-feed.nflx-feed--portrait .nflx-feed-meta .feed-item__tags {color:#ccc}",
      ".nflx-feed.nflx-feed--mobile > .scroll {scroll-snap-type:none;scroll-behavior:auto}",
      ".nflx-feed.nflx-feed--mobile .feed-item.nflx-feed-hero {height:auto;min-height:0;max-height:none;scroll-snap-align:none;scroll-snap-stop:normal}",
      ".nflx-feed.nflx-feed--mobile .feed-item.nflx-feed-hero + .feed-item.nflx-feed-hero {border-top:1px solid rgba(255,255,255,.16);margin:0}",
      ".nflx-feed.nflx-feed--portrait .feed-item.nflx-feed-hero {padding:0 0 12px;overflow:visible}",
      ".nflx-feed.nflx-feed--mobile .feed-item.nflx-feed-hero:first-child {margin-top:48px}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-art {overflow:hidden;height:auto;flex:none}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-art img {width:100%;height:auto;max-height:none;object-fit:contain}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-hero--has-poster .nflx-feed-art--poster img {width:auto;max-height:240px;max-width:100%}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta,.nflx-feed.nflx-feed--portrait.nflx-feed--compact .nflx-feed-meta {padding:6px 16px 8px;gap:8px;max-height:none;flex:none}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta.nflx-feed-meta--poster {grid-template-rows:auto auto auto auto auto auto;gap:8px 12px;align-content:start}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta .feed-item__descr,.nflx-feed.nflx-feed--portrait.nflx-feed--compact .nflx-feed-meta .feed-item__descr,.nflx-feed.nflx-feed--portrait.nflx-feed--tiny .nflx-feed-meta .feed-item__descr {display:block;-webkit-line-clamp:unset;max-height:none;height:auto;overflow:visible;white-space:normal;font-size:clamp(14px,4vw,17px)}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta .feed-item__tags,.nflx-feed.nflx-feed--portrait.nflx-feed--tiny .nflx-feed-meta .feed-item__tags {display:block;-webkit-line-clamp:unset;white-space:normal;overflow:visible}",
      ".nflx-feed.nflx-feed--portrait .nflx-feed-meta .feed-item__buttons {margin-top:8px}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .feed-item.nflx-feed-hero {min-height:clamp(260px,72vh,460px);padding-top:18px;padding-bottom:18px}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .nflx-feed-meta {max-height:none}",
      ".nflx-feed.nflx-feed--mobile:not(.nflx-feed--portrait) .nflx-feed-meta .feed-item__descr {max-height:none}",
      ".nflx-feed.nflx-feed--mobile > .feed-head.nflx-feed-masthead {background:linear-gradient(to bottom,#000000 75%,rgba(0,0,0,.9) 90%,transparent)}"
    ];
  }
  // Explicit shared artwork geometry for embedded variants.
  function catalogArtworkDeclarations(){return "{position:absolute;top:calc(-1 * var(--nflx-catalog-top-inset,0px));right:calc(-56 * var(--nflx-catalog-dp));width:72%;height:var(--nflx-catalog-art-height,0px);overflow:hidden;clip-path:inset(0 calc(56 * var(--nflx-catalog-dp)) 0 0);pointer-events:none;z-index:var(--nflx-layer-art);background:var(--nflx-color-bg,#000);isolation:isolate}";}
  function styleCatalog(){
    return [
      "/* Nuvio Modern Home reference: 9481456ad08ba3c64dfcd1346cd766e7b66b287e.",
      "   Web dp adapter, native Lampa DOM and navigation. */",
      "body.nflx--catalog {background:var(--nflx-color-bg,#000)!important;color:var(--nflx-color-text,#fff)}",
      "body.nflx--catalog-grid {--nflx-screen-inset:calc(48 * var(--nflx-catalog-dp));--nflx-poster-width:calc(126 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .background {display:none!important}",
      "/* Three independent layers, as in ModernHeroScene. */",
      "body.nflx--catalog .nflx-catalog-scene {position:relative;isolation:isolate;background:var(--nflx-color-bg,#000);overflow:visible}",
      "body.nflx--catalog .nflx-catalog-hero {position:relative;z-index:var(--nflx-layer-scrim);width:100%;height:max(0px,calc(var(--nflx-catalog-available,100vh) - var(--nflx-catalog-screen-height,100vh) * .52));box-sizing:border-box;overflow:visible;background:transparent!important;cursor:default}",
      "body.nflx--catalog .nflx-catalog-hero[hidden],body.nflx--catalog .nflx-catalog-hero__art[hidden] {display:none!important}",
      "body.nflx--catalog .nflx-catalog-scene > .nflx-catalog-hero__art "+catalogArtworkDeclarations(),
      "body.nflx--catalog .nflx-catalog-hero__art img {position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;object-position:top right;opacity:0;z-index:var(--nflx-layer-art);transition:opacity 400ms cubic-bezier(.4,0,.2,1)}",
      "body.nflx--catalog .nflx-catalog-hero__art img.nflx-art-ready {opacity:1}",
      "body.nflx--catalog .nflx-catalog-hero__art img.nflx-catalog-hero__poster {object-fit:contain;object-position:top right}",
      "body.nflx--catalog .nflx-catalog-hero__art::after {content:'';position:absolute;inset:0;pointer-events:none;z-index:var(--nflx-layer-scrim);background:var(--nflx-art-fade,linear-gradient(to bottom,rgba(0,0,0,0) 82%,rgba(0,0,0,.25) 89.2%,rgba(0,0,0,.65) 95.5%,#000 100%)),linear-gradient(to right,#000 0%,rgba(0,0,0,.86) 9.9%,rgba(0,0,0,.56) 20.7%,rgba(0,0,0,.16) 34.2%,rgba(0,0,0,0) 45%)}",
      "body.nflx--catalog .nflx-catalog-scene > .nflx-catalog-hero + .scroll {position:relative;z-index:var(--nflx-layer-content);background:transparent!important;mask-image:none!important;-webkit-mask-image:none!important}",
      "body.nflx--catalog .nflx-catalog-scene > .nflx-catalog-hero + .scroll > .scroll__content {padding-top:0;padding-bottom:0}",
      "body.nflx--catalog .nflx-catalog-scene > .nflx-catalog-hero + .scroll > .scroll__content,body.nflx--catalog .nflx-catalog-scene > .nflx-catalog-hero + .scroll > .scroll__content > .scroll__body,body.nflx--catalog .nflx-catalog-scene .items-line,body.nflx--catalog .nflx-catalog-scene .items-line__head,body.nflx--catalog .nflx-catalog-scene .items-line__body {background:transparent!important}",
      "/* HeroTitleContent: title, primary metadata, secondary metadata, description. */",
      "body.nflx--catalog .nflx-catalog-hero .full-start-new {height:100%;min-height:0;display:flex;align-items:flex-end;box-sizing:border-box;padding:0 calc(48 * var(--nflx-catalog-dp)) calc(16 * var(--nflx-catalog-dp)) var(--nflx-screen-inset);overflow:visible;background:transparent!important}",
      "body.nflx--catalog .nflx-catalog-hero .full-start-new__body {display:block;width:42%;max-width:100%;min-width:0;min-height:0;margin:0;padding:0;flex-shrink:0;background:transparent!important}",
      "body.nflx--catalog .nflx-catalog-hero .full-start-new__right {width:100%;min-width:0;min-height:0;margin:0;padding:0;display:flex;flex-direction:column;align-items:flex-start;gap:calc(7.36 * var(--nflx-catalog-dp));overflow:visible;background:transparent!important}",
      "body.nflx--catalog .nflx-catalog-hero .full-start-new__right > * {max-width:100%;min-width:0;flex:none;box-sizing:border-box;pointer-events:none}",
      "body.nflx--catalog .nflx-catalog-hero .full-start-new__right {max-height:100%;overflow:hidden}",
      "body.nflx--catalog .nflx-catalog-hero .full-start-new__left,body.nflx--catalog .nflx-catalog-hero .full-start-new__buttons,body.nflx--catalog .nflx-catalog-hero .buttons--container,body.nflx--catalog .nflx-catalog-hero button,body.nflx--catalog .nflx-catalog-hero [role=button],body.nflx--catalog .nflx-catalog-hero .full-start__button,body.nflx--catalog .nflx-catalog-hero .simple-button {display:none!important}",
      "body.nflx--catalog .nflx-catalog-hero .full-start-new__title {font-size:calc(25.76 * var(--nflx-catalog-dp));font-weight:600;line-height:1.285714;margin:0;max-height:2.571428em;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;overflow:hidden;overflow-wrap:anywhere;order:-2;color:var(--nflx-color-text,#fff)}",
      "body.nflx--catalog .nflx-catalog-hero .full-start-new__title.nflx-catalog-hero__logo {display:block;width:100%;height:auto;max-height:none;overflow:visible}",
      "body.nflx--catalog .nflx-catalog-hero .full-start-new__title.nflx-catalog-hero__logo img,body.nflx--catalog .nflx-catalog-hero .full-start-new__title.nflx-catalog-hero__logo svg {display:block;width:auto!important;height:auto!important;width:min(100%,calc(360 * var(--nflx-catalog-dp)))!important;height:min(var(--nflx-logo-budget,100vh),var(--nflx-logo-max))!important;max-width:100%!important;max-height:none!important;margin:0!important;object-fit:contain;object-position:left center}",
      "body.nflx--catalog .nflx-catalog-hero .nflx-catalog-logo-fallback {display:none}",
      "body.nflx--catalog .nflx-catalog-hero.nflx-fit-text-title .full-start-new__title img,body.nflx--catalog .nflx-catalog-hero.nflx-fit-text-title .full-start-new__title svg {display:none!important}",
      "body.nflx--catalog .nflx-catalog-hero.nflx-fit-text-title .nflx-catalog-logo-fallback {display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere}",
      "body.nflx--catalog .nflx-catalog-hero .nflx-catalog-primary,body.nflx--catalog .nflx-catalog-hero .nflx-catalog-secondary,body.nflx--catalog .nflx-catalog-hero .full-start-new__rate-line,body.nflx--catalog .nflx-catalog-hero__addon-meta,body.nflx--catalog .nflx-catalog-hero__card-labels,body.nflx--catalog .nflx-catalog-hero__snapshot,body.nflx--catalog .nflx-catalog-hero__providers {display:flex;align-items:center;flex-wrap:wrap;gap:calc(8 * var(--nflx-catalog-dp));max-width:100%;min-width:0;margin:0;padding:0;font-size:var(--nflx-meta-size);line-height:1.33333;color:var(--nflx-color-muted,#b3b3b3)}",
      "body.nflx--catalog .nflx-catalog-hero .nflx-catalog-primary[hidden],body.nflx--catalog .nflx-catalog-hero .nflx-catalog-secondary[hidden],body.nflx--catalog .nflx-catalog-hero .full-start-new__rate-line[hidden],body.nflx--catalog .nflx-catalog-hero__addon-meta[hidden],body.nflx--catalog .nflx-catalog-hero__card-labels:empty,body.nflx--catalog .nflx-catalog-hero__snapshot:empty,body.nflx--catalog .nflx-catalog-hero__providers:empty,body.nflx--catalog .nflx-catalog-hero .full-start-new__head:empty,body.nflx--catalog .nflx-catalog-hero .full-start-new__details:empty {display:none!important}",
      "body.nflx--catalog .nflx-catalog-hero .nflx-catalog-primary {order:-1}",
      "body.nflx--catalog .nflx-catalog-hero .nflx-catalog-secondary {order:0}",
      "body.nflx--catalog .nflx-catalog-hero .nflx-catalog-hero__overview {order:2}",
      "body.nflx--catalog .nflx-catalog-hero .full-start-new__head,body.nflx--catalog .nflx-catalog-hero .full-start-new__details,body.nflx--catalog .nflx-catalog-hero .full-start-new__tagline,body.nflx--catalog .nflx-catalog-hero .full-start-new__reactions {font-size:var(--nflx-meta-size);line-height:1.33333;margin:0;padding:0;min-height:0;max-width:100%;color:var(--nflx-color-muted,#b3b3b3);letter-spacing:calc(.5 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .nflx-catalog-hero .full-start-new__details {gap:calc(4 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .nflx-catalog-hero .full-start-new__rate-line > *,body.nflx--catalog .nflx-catalog-hero .full-start-new__details > * {margin:0!important}",
      "body.nflx--catalog .nflx-catalog-hero .full-start__rate {font-size:var(--nflx-meta-size);line-height:1.33333;white-space:nowrap}",
      "body.nflx--catalog .nflx-catalog-hero .full-start__status,body.nflx--catalog .nflx-catalog-hero .full-start__pg {font-size:var(--nflx-meta-size);line-height:1.33333;white-space:nowrap;border-radius:calc(6 * var(--nflx-catalog-dp));padding:calc(4 * var(--nflx-catalog-dp)) calc(8 * var(--nflx-catalog-dp));border-width:calc(1 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .nflx-catalog-hero .full-start__status.surs_quality.camrip {color:red!important}",
      "body.nflx--catalog .nflx-catalog-hero__addon-meta > * {max-width:100%;margin:0}",
      "body.nflx--catalog .nflx-catalog-hero__card-labels > * {position:static!important;inset:auto!important;transform:none!important;margin:0!important;float:none!important;max-width:100%;font-size:var(--nflx-meta-size);line-height:1.33333}",
      "body.nflx--catalog .nflx-catalog-hero__card-labels > span {display:inline-flex;align-items:center;padding:calc(2 * var(--nflx-catalog-dp)) calc(6 * var(--nflx-catalog-dp));border-radius:calc(4 * var(--nflx-catalog-dp));background:#242424;color:var(--nflx-color-text,#fff)}",
      "body.nflx--catalog .nflx-catalog-hero__addon-meta img,body.nflx--catalog .nflx-catalog-hero__card-labels svg {max-height:calc(20 * var(--nflx-catalog-dp));max-width:calc(72 * var(--nflx-catalog-dp));width:auto;object-fit:contain}",
      "body.nflx--catalog .nflx-catalog-hero__card-labels .card__quality {background:#ffe216;color:var(--nflx-color-bg,#000)}",
      "body.nflx--catalog .nflx-catalog-hero__card-labels .card__type {background:var(--nflx-color-text,#fff);color:var(--nflx-color-bg,#000)}",
      "body.nflx--catalog .nflx-catalog-hero .nflx-catalog-hero__overview {font-size:calc(12.6 * var(--nflx-catalog-dp));line-height:1.42857;letter-spacing:calc(.25 * var(--nflx-catalog-dp));color:var(--nflx-color-text,#fff);width:100%;display:-webkit-box;flex:none;min-height:0;margin:0;padding:0;border:0;overflow:hidden;overflow-wrap:break-word;-webkit-box-orient:vertical;-webkit-line-clamp:var(--nflx-overview-lines,4)}",
      "body.nflx--catalog .nflx-catalog-hero .nflx-catalog-hero__overview[hidden] {display:none!important}",
      "body.nflx--catalog .nflx-catalog-hero.nflx-fit-compact .full-start-new__body {width:55%}",
      "body.nflx--catalog .nflx-catalog-hero.nflx-fit-compact .full-start-new__right {gap:calc(4 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .nflx-catalog-hero.nflx-fit-compact {--nflx-logo-max:calc(90 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .nflx-catalog-hero.nflx-fit-compact .nflx-catalog-primary,body.nflx--catalog .nflx-catalog-hero.nflx-fit-compact .nflx-catalog-secondary,body.nflx--catalog .nflx-catalog-hero.nflx-fit-compact .full-start-new__rate-line,body.nflx--catalog .nflx-catalog-hero.nflx-fit-compact .nflx-catalog-hero__addon-meta {gap:calc(4 * var(--nflx-catalog-dp))}",
      "/* Native shelves retain navigation. Artwork metrics are per card type. */",
      "body.nflx--catalog .items-line {padding-bottom:var(--nflx-row-gap)}",
      "body.nflx--catalog .items-line__head {display:flex;align-items:center;gap:calc(12 * var(--nflx-catalog-dp));padding:0 var(--nflx-screen-inset);margin:0 0 var(--nflx-header-gap);min-height:calc(24 * var(--nflx-catalog-dp));height:auto;overflow:visible}",
      "body.nflx--catalog .items-line__title {font-size:calc(16 * var(--nflx-catalog-dp));font-weight:600;line-height:1.5;flex:1 1 auto;min-width:0;max-width:100%;white-space:normal;overflow:visible;overflow-wrap:break-word}",
      "body.nflx--catalog .items-line__head .items-line__more {font-size:var(--nflx-meta-size);color:var(--nflx-color-muted,#b3b3b3);flex:none}",
      "body.nflx--catalog .items-line__title .full-person {display:flex;align-items:center;min-width:0;max-width:100%;padding:0;gap:calc(8 * var(--nflx-catalog-dp));font-size:inherit;line-height:inherit;overflow:visible}",
      "body.nflx--catalog .items-line__title .full-person__photo {flex:0 0 calc(32 * var(--nflx-catalog-dp));width:calc(32 * var(--nflx-catalog-dp));height:calc(32 * var(--nflx-catalog-dp));margin:0;padding:0;display:flex;align-items:center;justify-content:center;overflow:hidden;border-radius:calc(8 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .items-line__title .full-person__photo > img {width:100%;height:100%;object-fit:contain;display:block}",
      "body.nflx--catalog .items-line__title .full-person__photo svg {width:70%!important;height:70%!important;max-width:100%;max-height:100%;flex:none}",
      "body.nflx--catalog .items-line__title .full-person__body {flex:1 1 auto;min-width:0}",
      "body.nflx--catalog .items-line__title .full-person__name {font-size:inherit;line-height:inherit;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
      "body.nflx--catalog .items-line__title > img,body.nflx--catalog .items-line__title > svg {max-height:calc(32 * var(--nflx-catalog-dp));max-width:100%;object-fit:contain;vertical-align:middle}",
      "body.nflx--catalog .items-line__body .scroll__content {padding-left:var(--nflx-screen-inset);padding-right:var(--nflx-screen-inset)}",
      "body.nflx--catalog .nflx-uniform-rail {box-sizing:border-box;height:auto;min-height:0;overflow:visible}",
      "body.nflx--catalog .nflx-uniform-rail .items-line__body {height:auto;min-height:0;overflow:visible}",
      "body.nflx--catalog .nflx-uniform-rail .items-line__body > .scroll {height:auto;min-height:0;mask-image:none;-webkit-mask-image:none}",
      "body.nflx--catalog .nflx-uniform-rail .items-line__body > .scroll > .scroll__content {padding-top:calc(3 * var(--nflx-catalog-dp));padding-bottom:calc(3 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .nflx-uniform-rail .mapping--line {align-items:flex-start}",
      "body.nflx--catalog .nflx-uniform-rail:not(.items-line--type-top) .mapping--line > * + * {margin-left:var(--nflx-card-gap)}",
      "body.nflx--catalog .nflx-uniform-rail .mapping--line > .card {box-sizing:border-box;flex-shrink:0;height:auto;min-height:0;padding-bottom:0;--nflx-card-width:var(--nflx-poster-width);--nflx-card-height:calc(var(--nflx-card-width) * 1.5);width:var(--nflx-card-width)}",
      "body.nflx--catalog .nflx-uniform-rail .mapping--line > .card--wide {--nflx-card-width:var(--nflx-wide-width);--nflx-card-height:calc(var(--nflx-card-width) / 1.77)}",
      "body.nflx--catalog .nflx-uniform-rail .mapping--line > .card--collection {--nflx-card-width:var(--nflx-wide-width);--nflx-card-height:calc(var(--nflx-card-width) * .6)}",
      "body.nflx--catalog .nflx-uniform-rail .card > .card__view {position:relative;box-sizing:border-box;height:var(--nflx-card-height);min-height:0;padding-bottom:0;margin-bottom:calc(8 * var(--nflx-catalog-dp));overflow:visible}",
      "body.nflx--catalog .card .card__view,body.nflx--catalog .card .card__img,body.nflx--catalog .card .card__filter,body.nflx--catalog .card .card__textbox {border-radius:var(--nflx-poster-radius)}",
      "body.nflx--catalog .card .card__view {position:relative;isolation:isolate;background:#242424}",
      "body.nflx--catalog .card .card__img {object-fit:cover}",
      "body.nflx--catalog .nflx-uniform-rail .card--wide .card__img,body.nflx--catalog .nflx-uniform-rail .card--collection .card__img {object-fit:contain}",
      "body.nflx--catalog .card .card__title {font-size:calc(14 * var(--nflx-catalog-dp));font-weight:500;line-height:1.42857;color:var(--nflx-color-text,#fff)}",
      "body.nflx--catalog .nflx-uniform-rail .card > .card__title {height:calc(20 * var(--nflx-catalog-dp));max-height:calc(20 * var(--nflx-catalog-dp));white-space:nowrap;display:block;overflow:hidden;text-overflow:ellipsis}",
      "body.nflx--catalog .card .card__age {color:var(--nflx-color-muted,#b3b3b3);font-size:calc(10 * var(--nflx-catalog-dp));line-height:1.4;margin-top:calc(2 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .card .card__vote {font-size:var(--nflx-meta-size);right:.45em;bottom:.45em;border-radius:calc(4 * var(--nflx-catalog-dp));background:rgba(0,0,0,.85);padding:.25em .5em}",
      "body.nflx--catalog .card .card__quality {left:.5em;bottom:3em;border-radius:calc(4 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .card .card__type {left:.5em;top:.5em;border-radius:calc(4 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .card.focus .card__view::after,body.nflx--catalog .card.hover .card__view::after,body.nflx--catalog .card-more.focus .card-more__box::after {content:'';position:absolute;inset:0;box-sizing:border-box;border:var(--nflx-focus-width) solid var(--nflx-color-selected,#fff);border-radius:var(--nflx-poster-radius);z-index:var(--nflx-layer-control);pointer-events:none}",
      "body.nflx--catalog .card.hover:not(.focus) .card__view::after {border-color:rgba(255,255,255,.55)}",
      "body.nflx--catalog .nflx-uniform-rail .card--wide .card__promo {box-sizing:border-box;max-height:100%;padding:calc(12 * var(--nflx-catalog-dp));overflow:hidden}",
      "body.nflx--catalog .nflx-uniform-rail .card--wide .card__promo-title {font-size:calc(16 * var(--nflx-catalog-dp));line-height:1.25;-webkit-line-clamp:2}",
      "body.nflx--catalog .nflx-uniform-rail .card--wide .card__promo-text {font-size:var(--nflx-meta-size);line-height:1.35;margin-top:calc(4 * var(--nflx-catalog-dp));display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}",
      "body.nflx--catalog .nflx-uniform-rail .card-more {--nflx-more-width:var(--nflx-poster-width);--nflx-more-height:calc(var(--nflx-more-width) * 1.5);width:var(--nflx-more-width)!important;height:auto!important;display:block}",
      "body.nflx--catalog .nflx-uniform-rail--wide .card-more {--nflx-more-width:var(--nflx-wide-width);--nflx-more-height:calc(var(--nflx-more-width) / 1.77)}",
      "body.nflx--catalog .nflx-uniform-rail--collection .card-more {--nflx-more-width:var(--nflx-wide-width);--nflx-more-height:calc(var(--nflx-more-width) * .6)}",
      "body.nflx--catalog .nflx-uniform-rail .card-more__box {position:relative;isolation:isolate;height:var(--nflx-more-height)!important;border-radius:var(--nflx-poster-radius)}",
      "body.nflx--catalog-grid .mapping--grid {padding-left:calc(var(--nflx-screen-inset) - var(--nflx-card-gap) / 2);padding-right:calc(var(--nflx-screen-inset) - var(--nflx-card-gap) / 2)}",
      "body.nflx--catalog-grid .mapping--grid > .card:not(.card--wide):not(.card--collection) {padding:0 calc(var(--nflx-card-gap) / 2) var(--nflx-row-gap)}",
      "body.nflx--catalog-grid .card .card__view {margin-bottom:calc(8 * var(--nflx-catalog-dp));transition:transform 180ms cubic-bezier(.4,0,.2,1)}",
      "body.nflx--catalog-grid .card.focus .card__view {transform:scale(1.02)}",
      designMedia.phone+"{body.nflx--catalog-grid .mapping--grid > .card:not(.card--wide):not(.card--collection) {width:33.3333%}body.nflx--catalog .nflx-catalog-hero {height:clamp(200px,70vw,360px)}body.nflx--catalog .nflx-catalog-hero .full-start-new {padding-right:16px}body.nflx--catalog .nflx-catalog-hero .full-start-new__body {width:90%}body.nflx--catalog .nflx-catalog-hero .full-start-new__title {font-size:clamp(19px,5vw,25px)}body.nflx--catalog .nflx-catalog-hero .nflx-catalog-hero__overview {font-size:14px}body.nflx--catalog .nflx-catalog-hero.nflx-fit-compact .full-start-new__body {width:100%}body.nflx--catalog .nflx-catalog-scene > .nflx-catalog-hero__art {right:0;clip-path:none}}",
      "@media(max-width:600px) and (orientation:portrait){body.nflx--catalog-grid .mapping--grid > .card:not(.card--wide):not(.card--collection) {width:50%}}",
      designMedia.landscape+"{body.nflx--catalog .nflx-catalog-hero {height:48vh}body.nflx--catalog .nflx-catalog-hero .full-start-new {padding-right:16px;padding-bottom:8px}body.nflx--catalog .nflx-catalog-hero .full-start-new__body {width:65%}body.nflx--catalog .nflx-catalog-hero.nflx-fit-compact .full-start-new__body {width:85%}body.nflx--catalog .nflx-catalog-hero .full-start-new__title {font-size:clamp(18px,5vh,24px)}body.nflx--catalog .nflx-catalog-scene > .nflx-catalog-hero__art {right:0;clip-path:none}}",
      "body.nflx--catalog .nflx-catalog-preparing .nflx-catalog-hero__art img {transition:none!important}",
      "@media(prefers-reduced-motion:reduce){body.nflx--catalog .nflx-catalog-hero__art img,body.nflx--catalog-grid .card > .card__view {transition:none!important;transform:none!important}}"
    ];
  }
  function styleDetailSections(){
    return [
      "body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero {height:auto;min-height:calc(100vh - 4em);overflow:visible;display:flex;align-items:flex-end;padding:0;box-sizing:border-box}",
      "body.nflx--detail .nflx-native-root .nflx-detail-banner {position:absolute;inset:0;width:100%;height:100%;max-height:none;object-fit:cover;object-position:top right;margin:0;z-index:var(--nflx-layer-art);opacity:1;pointer-events:none}",
      "body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero::after {position:absolute;inset:0;z-index:var(--nflx-layer-scrim);pointer-events:none;background:linear-gradient(to right,#000000 0%,rgba(0,0,0,.92) 23%,rgba(0,0,0,.48) 56%,transparent 100%),linear-gradient(to top,#000000 0%,rgba(0,0,0,.55) 28%,transparent 80%)}",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__body {display:block;position:relative;width:100%;padding:calc(48 * var(--nflx-detail-dp));box-sizing:border-box;z-index:var(--nflx-layer-content);align-self:flex-end}",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__right {display:flex;flex-direction:column;align-items:flex-start;width:min(78%,calc(660 * var(--nflx-detail-dp)));max-width:100%;gap:calc(8 * var(--nflx-detail-dp));font-size:calc(14 * var(--nflx-detail-dp));margin:0;padding:0;overflow:visible}",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__right > * {max-width:100%;min-width:0;margin:0}",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__title {display:block;width:100%;height:auto;max-height:none;font-size:calc(34 * var(--nflx-detail-dp));line-height:1.15;overflow:visible;order:-3}",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__title img {display:block;width:min(100%,calc(430 * var(--nflx-detail-dp)))!important;height:calc(112 * var(--nflx-detail-dp))!important;max-width:100%!important;max-height:none!important;margin:0!important;object-fit:contain;object-position:left center}",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__head {order:-2;font-size:1em}",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__tagline {font-size:1em}",
      "body.nflx--detail .nflx-native-root .nflx-detail-redundant {display:none!important}",
      "body.nflx--detail .nflx-native-root .nflx-detail-facts {display:flex;flex-wrap:wrap;column-gap:1.6em;row-gap:.4em;font-size:1em;line-height:1.4;color:var(--nflx-color-text,#fff)}",
      "body.nflx--detail .nflx-native-root .nflx-detail-fact {display:flex;flex-wrap:wrap;gap:.45em}",
      "body.nflx--detail .nflx-native-root .nflx-detail-fact-label {color:var(--nflx-color-muted,#b3b3b3)}",
      "body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero > .nflx-detail-reactions {display:none!important}",
      "body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero > .nflx-detail-reactions.nflx-reactions-ready {display:inline-flex!important;position:absolute;top:calc(20 * var(--nflx-detail-dp));right:calc(32 * var(--nflx-detail-dp));z-index:var(--nflx-layer-control);align-items:center;justify-content:flex-end;flex-wrap:wrap;gap:.45em;width:max-content;max-width:48%;min-height:0;margin:0;padding:.48em .65em;box-sizing:border-box;border:1px solid rgba(255,255,255,.09);border-radius:.6em;background:rgba(0,0,0,.75);color:#e0e0e0;font-size:calc(10.5 * var(--nflx-detail-dp));line-height:1.2;pointer-events:none}",
      "body.nflx--detail .nflx-native-root .nflx-detail-reactions > div {margin:0!important;padding:0;flex:0 0 auto}",
      "body.nflx--detail .nflx-native-root .nflx-detail-reactions .reaction {display:flex;align-items:center;gap:.3em;padding:.22em .35em;border-radius:.35em;background:none;box-shadow:none;line-height:1.2}",
      "body.nflx--detail .nflx-native-root .nflx-detail-reactions .reaction__icon {width:1.3em;height:1.3em;flex:none;filter:saturate(.55);object-fit:contain}",
      "body.nflx--detail .nflx-native-root .nflx-detail-reactions .reaction__count {font-size:1em;font-weight:500;line-height:1.2;padding:0;color:inherit;font-variant-numeric:tabular-nums}",
      "body.nflx--detail .nflx-native-root .nflx-detail-reactions .reaction--voted {background:rgba(255,255,255,.13)}",
      designMedia.phone+",(max-width:1000px) and (max-height:500px){body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero > .nflx-detail-reactions.nflx-reactions-ready {position:relative;inset:auto;align-self:flex-start;justify-content:flex-start;max-width:calc(100% - 32px);width:max-content;margin:0 16px 16px;padding:.35em .5em;background:rgba(255,255,255,.06);font-size:12px;gap:.35em}body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero {flex-direction:column;align-items:stretch}}",
      "body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__buttons {width:100%;margin-top:.55em;gap:.55em}",
      "body.nflx--detail .nflx-native-root .nflx-detail-tag-row {display:flex;flex-wrap:nowrap;align-items:center;gap:calc(6 * var(--nflx-detail-dp));width:100%;margin:calc(2 * var(--nflx-detail-dp)) 0 0;padding:3px 2px;box-sizing:border-box;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;font-size:calc(11 * var(--nflx-detail-dp));line-height:1.2}",
      "body.nflx--detail .nflx-native-root .nflx-detail-tag-row > .tag-count {display:flex;align-items:center;justify-content:space-between;gap:.45em;flex:0 0 auto;min-height:2.5em;margin:0;padding:.22em .28em .22em .62em;border:1px solid rgba(255,255,255,.13);border-radius:.5em;background:rgba(255,255,255,.09);color:#e4e4e4;white-space:nowrap;box-sizing:border-box;font-size:inherit;line-height:1.2}",
      "body.nflx--detail .nflx-native-root .nflx-detail-tag-row > .tag-count .tag-count__name {flex:0 1 auto;min-width:0;font-size:1em;font-weight:400;padding:0;line-height:1.2;white-space:nowrap}",
      "body.nflx--detail .nflx-native-root .nflx-detail-tag-row > .tag-count .tag-count__count {flex:0 0 auto;font-size:.95em;font-weight:600;line-height:1.15;min-width:1.65em;text-align:center;padding:.3em .42em;border-radius:.3em;background:rgba(255,255,255,.14);color:inherit;box-sizing:border-box;font-variant-numeric:tabular-nums}",
      "body.nflx--detail .nflx-native-root .nflx-detail-tag-row > .tag-count.focus {background:var(--nflx-color-text,#fff);color:#111;outline:2px solid #fff;outline-offset:1px}",
      "body.nflx--detail .nflx-native-root .nflx-detail-tag-row > .tag-count.focus .tag-count__count {background:rgba(0,0,0,.1);color:#111}",
      "body.nflx--detail .nflx-native-root .nflx-detail-tag-row::-webkit-scrollbar {display:none}",
      designMedia.phone+"{body.nflx--detail .nflx-native-root .nflx-detail-tag-row {font-size:12px;gap:5px}body.nflx--detail .nflx-native-root .nflx-detail-tag-row > .tag-count {padding:.22em .28em .22em .48em;min-height:32px;gap:.32em}body.nflx--detail .nflx-native-root .nflx-detail-tag-row > .tag-count .tag-count__count {padding:.25em .35em}}",
      designMedia.phone+"{body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero {display:block;min-height:0;padding:0;background:var(--nflx-color-bg,#000)}body.nflx--detail .nflx-native-root .nflx-detail-banner {position:absolute;inset:0 0 auto;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;object-position:top center;margin:0;z-index:var(--nflx-layer-art)}body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero::after {inset:0 0 auto;height:56.25vw;margin:0;z-index:var(--nflx-layer-scrim);background:linear-gradient(to bottom,transparent 30%,#000000 100%)}body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__body {padding:35vw 16px 20px}body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__right {width:100%;font-size:14px;gap:8px}body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__title {font-size:26px}body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__title img {height:clamp(72px,23vw,110px)!important;width:min(100%,360px)!important}body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__buttons > .full-start__button {min-height:44px;padding:.65em .8em}body.nflx--detail .nflx-native-root .nflx-detail-tag-row > .tag-count {padding:.22em .28em .22em .48em}}",
      designMedia.landscape+"{body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero {min-height:0}body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__body {padding:22px 24px}body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__right {width:76%;gap:6px}body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__title img {height:76px!important}}",
      "body.nflx--detail .nflx-native-root .nflx-detail-banner--poster {object-fit:contain;object-position:top right}",
      "body.nflx-unified-shell .full-descr__text.nflx-expandable-descr {position:relative;box-sizing:border-box;cursor:pointer;border-radius:.35em;max-height:41vh;overflow:hidden;mask-image:none;-webkit-mask-image:none;outline:2px solid transparent;outline-offset:-2px;padding:.45em .55em}",
      "body.nflx-unified-shell .full-descr__text.nflx-expandable-descr.nflx-descr-clipped {mask-image:linear-gradient(to bottom,#000 0%,#000 85%,transparent 100%);-webkit-mask-image:linear-gradient(to bottom,#000 0%,#000 85%,transparent 100%)}",
      "body.nflx-unified-shell .full-descr__text.nflx-expandable-descr.focus,body.nflx-unified-shell .full-descr__text.nflx-expandable-descr:focus-visible {outline-color:#fff;background:rgba(255,255,255,.07);mask-image:none;-webkit-mask-image:none}",
      "body.nflx-unified-shell .nflx-descr-hint {font-size:.9em;color:#b5b5b5;margin:.5em 0 1em;line-height:1.3}",
      "body.nflx-unified-shell .nflx-descr-hint[hidden] {display:none!important}",
      "body.nflx-unified-shell .nflx-expandable-descr.focus + .nflx-descr-hint {color:var(--nflx-color-text,#fff)}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page {--nflx-page-inset:calc(40 * var(--nflx-page-dp));--nflx-page-height:var(--nflx-detail-hero-height,100vh);position:relative;display:flex;flex-direction:column;justify-content:flex-start;box-sizing:border-box;min-height:var(--nflx-page-height);padding:calc(var(--nflx-detail-top-inset,4em) + 18 * var(--nflx-page-dp)) 0 calc(24 * var(--nflx-page-dp));margin:0;background:var(--nflx-color-bg,#000);isolation:isolate;font-size:calc(14 * var(--nflx-page-dp));overflow:visible}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page > .items-line__head {margin:0 0 calc(16 * var(--nflx-page-dp));padding:0 var(--nflx-page-inset);min-height:calc(32 * var(--nflx-page-dp));gap:1em}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page > .items-line__head .items-line__title {font-size:calc(25 * var(--nflx-page-dp));font-weight:650;line-height:1.2;letter-spacing:-.02em;color:#f5f5f5}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page > .items-line__body {min-width:0;width:100%;margin:0}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page > .items-line__body > .scroll > .scroll__content {padding:calc(8 * var(--nflx-page-dp)) var(--nflx-page-inset) calc(12 * var(--nflx-page-dp));box-sizing:border-box}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page .mapping--line {align-items:stretch}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page .mapping--line > * {margin-right:calc(12 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review,body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review-add {width:calc(248 * var(--nflx-page-dp));min-height:calc(134 * var(--nflx-page-dp));padding:calc(14 * var(--nflx-page-dp));border-radius:calc(10 * var(--nflx-page-dp));background:#151515;border:1px solid #303030;box-sizing:border-box;flex-shrink:0}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review {display:flex;flex-direction:column;justify-content:space-between;gap:1em}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review__text {font-size:1em;line-height:1.45;overflow-wrap:anywhere;white-space:normal;color:inherit}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review__footer {margin-top:auto;font-size:.86em}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review.focus,body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review-add.focus {outline:2px solid #fff;outline-offset:3px;background:#252525;color:var(--nflx-color-text,#fff)}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .full-episode--small {width:calc(204 * var(--nflx-page-dp));flex-shrink:0}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .full-episode__img {border-radius:calc(8 * var(--nflx-page-dp));overflow:hidden;padding-bottom:56.25%}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .full-episode__img img {object-fit:cover;border-radius:inherit}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .full-episode:not(.full-episode--next):not(.full-episode--wath-all) .full-episode__body {position:relative;display:flex;padding:.6em 0 0;background:none;gap:.22em;min-height:3.9em}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .full-episode:not(.full-episode--next):not(.full-episode--wath-all) .full-episode__num {font-size:.8em;margin:0;color:#a8a8a8}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .full-episode__name {font-size:1em;font-weight:600;line-height:1.3}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .full-episode__date {font-size:.8em;color:#aaa;margin:0}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--persons .full-person {width:calc(118 * var(--nflx-page-dp));flex-shrink:0;text-align:left}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--persons .full-person__photo {width:100%;height:auto;aspect-ratio:2/3;border-radius:calc(8 * var(--nflx-page-dp));overflow:hidden;background:#141414}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--persons .full-person__photo img {width:100%;height:100%;object-fit:cover}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--persons .full-person__name {font-size:1em;font-weight:600;line-height:1.3}",
      "body.nflx--detail .nflx-native-root .nflx-section-preview {position:relative;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:calc(7 * var(--nflx-page-dp));padding:calc(12 * var(--nflx-page-dp)) var(--nflx-page-inset);min-height:calc(132 * var(--nflx-page-dp));max-width:100%;isolation:isolate;overflow:hidden;margin:0 0 calc(10 * var(--nflx-page-dp));pointer-events:none}",
      "body.nflx--detail .nflx-native-root .nflx-section-preview[hidden] {display:none!important}",
      "body.nflx--detail .nflx-native-root .nflx-section-preview > [hidden] {display:none!important}",
      "body.nflx--detail .nflx-native-root .nflx-section-preview > *:not(.nflx-section-preview__art) {position:relative;max-width:72%;z-index:1}",
      "body.nflx--detail .nflx-native-root .nflx-section-preview__art {position:absolute;inset:0 0 0 auto;width:58%;height:100%;pointer-events:none;z-index:0;overflow:hidden}",
      "body.nflx--detail .nflx-native-root .nflx-section-preview__art img {width:100%;height:100%;object-fit:cover;object-position:top right;display:block}",
      "body.nflx--detail .nflx-native-root .nflx-section-preview__art::after {content:\"\";position:absolute;inset:0;background:linear-gradient(to right,#000,rgba(0,0,0,.7) 22%,transparent 80%),linear-gradient(to top,#000,transparent 55%);pointer-events:none}",
      "body.nflx--detail .nflx-native-root .nflx-section-preview__title {font-size:calc(24 * var(--nflx-page-dp));font-weight:650;line-height:1.15;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden}",
      "body.nflx--detail .nflx-native-root .nflx-section-preview__meta {font-size:.93em;color:#bcbcbc;line-height:1.4}",
      "body.nflx--detail .nflx-native-root .nflx-section-preview__text {font-size:1em;line-height:1.45;color:#d7d7d7;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;overflow-wrap:anywhere}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .nflx-section-preview {min-height:calc(146 * var(--nflx-page-dp))}",
      designMedia.phone+"{body.nflx--detail .nflx-native-root .nflx-detail-page {--nflx-page-inset:16px;padding-top:calc(var(--nflx-detail-top-inset,4em) + 16px)}body.nflx--detail .nflx-native-root .nflx-detail-page > .items-line__head .items-line__title {font-size:23px}body.nflx--detail .nflx-native-root .nflx-section-preview > *:not(.nflx-section-preview__art) {max-width:100%}body.nflx--detail .nflx-native-root .nflx-section-preview__art {opacity:.35;width:75%}body.nflx--detail .nflx-native-root .nflx-section-preview__title {font-size:20px}body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .full-episode--small {width:clamp(164px,54vw,250px)}body.nflx--detail .nflx-native-root .nflx-detail-page--persons .full-person {width:clamp(100px,29vw,140px)}}",
      designMedia.landscape+"{body.nflx--detail .nflx-native-root .nflx-detail-page {--nflx-page-inset:20px}body.nflx--detail .nflx-native-root .nflx-section-preview {min-height:90px;padding-top:6px;padding-bottom:6px}body.nflx--detail .nflx-native-root .nflx-section-preview__text {-webkit-line-clamp:2}}"
    ];
  }
  function styleSeasons(){
    return [
      "/* NFLX_NATIVE_SEASON_SCREEN */",
      ".nflx-season-screen .mapping--list {position:relative;box-sizing:border-box;padding:0 var(--nflx-screen-inset) calc(24 * var(--nflx-catalog-dp));gap:var(--nflx-card-gap);background:#000}",
      ".nflx-season-screen .season-episode {position:relative;isolation:isolate;display:flex;align-items:center;gap:var(--nflx-card-gap);padding:calc(6 * var(--nflx-catalog-dp));border-radius:var(--nflx-poster-radius);background:#151515;margin:0 0 var(--nflx-card-gap);box-sizing:border-box;color:#fff;will-change:auto}",
      ".nflx-season-screen .season-episode__img {width:var(--nflx-wide-width);min-height:0;aspect-ratio:16/9;border-radius:calc(8 * var(--nflx-catalog-dp));overflow:hidden;background:#202020}",
      ".nflx-season-screen .season-episode__img > img {border-radius:inherit;object-fit:cover}",
      ".nflx-season-screen .season-episode__episode-number {inset:auto auto calc(5 * var(--nflx-catalog-dp)) calc(5 * var(--nflx-catalog-dp));font-size:calc(12 * var(--nflx-catalog-dp));font-weight:650;background:rgba(0,0,0,.78);padding:.25em .45em;border-radius:.3em}",
      ".nflx-season-screen .season-episode__viewed {top:calc(5 * var(--nflx-catalog-dp));left:auto;right:calc(5 * var(--nflx-catalog-dp))}",
      ".nflx-season-screen .season-episode__body {padding:calc(8 * var(--nflx-catalog-dp)) calc(6 * var(--nflx-catalog-dp)) calc(8 * var(--nflx-catalog-dp)) 0;min-width:0;flex:1}",
      ".nflx-season-screen .season-episode__title {font-size:calc(17 * var(--nflx-catalog-dp));font-weight:600;line-height:1.3;-webkit-line-clamp:2;white-space:normal}",
      ".nflx-season-screen .season-episode__info,.nflx-season-screen .season-episode__time,.nflx-season-screen .season-episode__quality {font-size:calc(12 * var(--nflx-catalog-dp));color:#c6c6c6}",
      ".nflx-season-screen .season-episode__timeline {margin:calc(8 * var(--nflx-catalog-dp)) 0}",
      "body.nflx-unified-shell .nflx-season-screen {font-size:calc(14 * var(--nflx-catalog-dp));min-height:100%}",
      ".nflx-season-screen .season-episode__img {border-radius:var(--nflx-poster-radius)}",
      "body.nflx-unified-shell .nflx-season-screen > .scroll {position:relative;z-index:1;mask-image:none!important;-webkit-mask-image:none!important;background:var(--nflx-color-bg,#000)}",
      ".nflx-season-screen > .scroll > .scroll__content {padding:0!important}",
      ".nflx-season-screen .mapping--list {padding-top:calc(8 * var(--nflx-catalog-dp))}",
      "body.nflx--seasons .nflx-season-screen {width:100%!important;min-width:0!important}",
      "body.nflx-unified-shell .nflx-season-screen .explorer__left {display:none!important}",
      "body.nflx-unified-shell .nflx-season-screen .explorer__files {width:100%!important;min-width:0;flex:1 1 100%}",
      "body.nflx-unified-shell .nflx-season-screen .explorer__files-head {padding:0!important;line-height:normal;position:relative;z-index:auto;isolation:auto;flex:none}",
      "body.nflx-unified-shell .nflx-season-screen .explorer__files-body > .scroll {mask-image:none!important;-webkit-mask-image:none!important;background:var(--nflx-color-bg,#000)}",
      "body.nflx-unified-shell .nflx-season-screen .explorer__files-body > .scroll > .scroll__content {padding:0!important}",
      "body.nflx-unified-shell .nflx-season-screen .nflx-season-scene.nflx-catalog-scene {position:relative;isolation:isolate;overflow:visible;margin:0;background:var(--nflx-color-bg,#000)}",
      "body.nflx-unified-shell .nflx-season-screen .nflx-season-scene .full-start-new__right {max-height:none;overflow:visible}",
      "body.nflx-unified-shell .nflx-season-screen .nflx-season-scene .nflx-catalog-hero__overview {display:none!important}",
      "body.nflx-unified-shell .nflx-season-screen .nflx-season-scene .nflx-catalog-primary {gap:calc(8 * var(--nflx-catalog-dp));flex-wrap:wrap;font-size:var(--nflx-meta-size);color:var(--nflx-color-muted,#b3b3b3)}",
      "body.nflx-unified-shell .nflx-season-screen .nflx-season-scene .season-info {position:relative;z-index:var(--nflx-layer-control);display:flex;align-items:center;gap:calc(10 * var(--nflx-catalog-dp));flex-wrap:wrap;width:fit-content;max-width:100%;box-sizing:border-box;margin:0;pointer-events:auto!important;padding:calc(7 * var(--nflx-catalog-dp)) calc(12 * var(--nflx-catalog-dp));background:#202020!important;border-radius:calc(8 * var(--nflx-catalog-dp));cursor:pointer;color:var(--nflx-color-text,#fff)}",
      "body.nflx-unified-shell .nflx-season-screen .nflx-season-scene .season-info.focus,body.nflx-unified-shell .nflx-season-screen .nflx-season-scene .season-info.hover {background:var(--nflx-color-text,#fff)!important;color:#111;outline:var(--nflx-focus-width) solid #fff}",
      ".nflx-season-screen .nflx-season-scene .season-info__head {margin:0;color:inherit;font-size:var(--nflx-meta-size);font-weight:400}",
      ".nflx-season-screen .nflx-season-scene .season-info__overview {display:none!important}",
      ".nflx-season-screen .nflx-season-scene .season-info__title {font-size:calc(14 * var(--nflx-catalog-dp));font-weight:600;display:flex;align-items:center;gap:.5em}",
      ".nflx-season-screen .nflx-season-scene .nflx-season-choice {background:none;padding:0;color:inherit;font-size:.85em}",
      ".nflx-season-screen .season-info.focus::after,.nflx-season-screen .season-info.hover::after,.nflx-season-screen .season-episode.focus::after {display:none}",
      ".nflx-season-screen .season-episode {background:transparent!important}",
      ".nflx-season-screen .season-episode.focus,.nflx-season-screen .season-episode.hover {background:#171717!important;outline:var(--nflx-focus-width) solid #fff;outline-offset:0}",
      designMedia.phone+"{body.nflx-unified-shell .nflx-season-screen .nflx-season-scene .season-info {gap:5px;margin-bottom:8px}.nflx-season-screen .season-episode__img {width:clamp(96px,34vw,180px)}.nflx-season-screen .season-episode__title {font-size:14px}.nflx-season-screen .season-episode__head,.nflx-season-screen .season-episode__footer {flex-wrap:wrap;gap:4px}.nflx-season-screen .season-episode__time,.nflx-season-screen .season-episode__quality {padding-left:0}.nflx-season-screen .season-episode__info {flex-wrap:wrap}.nflx-season-screen .season-episode__body {padding:5px 3px 5px 0}}",
      "body.nflx-unified-shell .nflx-season-screen .nflx-season-scene > .nflx-catalog-hero {display:block;pointer-events:none}",
      "body.nflx-unified-shell .nflx-season-screen .nflx-season-scene .season-info {pointer-events:auto!important;flex:none;align-self:flex-start}",
      "body.nflx-unified-shell .nflx-season-screen .nflx-season-scene .season-info * {pointer-events:auto}",
      "body.nflx-unified-shell .nflx-season-screen .explorer__files-body > .scroll {position:relative;z-index:var(--nflx-layer-content);background:transparent!important}",
      "body.nflx-unified-shell .nflx-season-screen .mapping--list {background:transparent!important}"
    ];
  }
  function stylePerson(){
    return [
      "/* NFLX_NATIVE_PERSON_SCREEN */",
      "body.nflx-unified-shell .nflx-person-screen {width:100%;min-width:0;background:var(--nflx-color-bg,#000);color:var(--nflx-color-text,#fff)}",
      "body.nflx-unified-shell .nflx-person-screen > .scroll {mask-image:none!important;-webkit-mask-image:none!important}",
      "body.nflx-unified-shell .nflx-person-screen > .scroll > .scroll__content {padding:0!important}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-intro {margin:0 0 var(--nflx-row-gap);padding:0;min-height:0;overflow:visible}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-intro .items-line__body,body.nflx-unified-shell .nflx-person-screen .nflx-person-intro .scroll {height:auto;min-height:0;overflow:visible;mask-image:none;-webkit-mask-image:none}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-intro .scroll__content {padding:0!important}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-credits.nflx-uniform-rail {position:relative;isolation:isolate;display:flex;flex-direction:column;justify-content:flex-start;background:var(--nflx-color-bg,#000);overflow:hidden;min-height:var(--nflx-person-viewport,100vh);height:var(--nflx-person-viewport,100vh);box-sizing:border-box;padding:calc(var(--nflx-person-top-inset,0px) + 10 * var(--nflx-catalog-dp)) 0 calc(24 * var(--nflx-catalog-dp));margin:0}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-credits > .nflx-catalog-hero {flex:none;pointer-events:none;z-index:var(--nflx-layer-scrim)}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-credits > .items-line__head {flex:none}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-credits.nflx-uniform-rail > .items-line__body {flex:0 0 auto;min-height:0}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-credits.nflx-uniform-rail > .nflx-catalog-hero {flex:1 1 auto;min-height:0;max-height:var(--nflx-person-hero-cap,68vh);height:auto}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-intro {min-height:var(--nflx-person-viewport,100vh);margin:0;box-sizing:border-box}",
      designMedia.landscape+"{body.nflx-unified-shell .nflx-person-screen .nflx-person-credits.nflx-uniform-rail {padding-bottom:8px}body.nflx-unified-shell .nflx-person-screen .nflx-person-credits .nflx-catalog-hero .full-start-new {padding-bottom:6px}}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-credits > .nflx-catalog-hero__art {top:0;right:0;clip-path:none}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-credits > .items-line__head,body.nflx-unified-shell .nflx-person-screen .nflx-person-credits > .items-line__body {position:relative;z-index:var(--nflx-layer-content);background:transparent!important}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-credits .items-line__title.nflx-related-heading {display:flex;align-items:center;gap:calc(8 * var(--nflx-catalog-dp));min-width:0;white-space:nowrap;overflow:hidden}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-owner-photo {width:calc(30 * var(--nflx-catalog-dp));height:calc(30 * var(--nflx-catalog-dp));object-fit:cover!important;object-position:top;border-radius:50%;flex:none}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-related-owner {flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#a6a6a6;font-weight:400}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-related-separator {flex:none;color:#707070;font-size:1.25em}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-related-label {flex:0 0 auto;color:var(--nflx-color-text,#fff);font-weight:600;white-space:nowrap}",
      "/* Person profile hero: a stable two-column composition, not a cropped movie backdrop. */",
      "body.nflx-unified-shell .nflx-person-screen .person-start {position:relative;isolation:isolate;box-sizing:border-box;width:100%;display:flex;flex-direction:column;justify-content:center;min-height:var(--nflx-person-viewport,100vh);padding:calc(var(--nflx-person-top-inset,0px) + 16 * var(--nflx-catalog-dp)) var(--nflx-screen-inset) calc(24 * var(--nflx-catalog-dp));background:var(--nflx-color-bg,#000);overflow:hidden}",
      "body.nflx-unified-shell .nflx-person-screen .person-start__body {display:grid;grid-template-columns:minmax(0,1fr) minmax(0,42%);grid-template-areas:'info photo';align-items:center;gap:calc(32 * var(--nflx-catalog-dp));width:100%;min-width:0;position:relative;z-index:1}",
      "body.nflx-unified-shell .nflx-person-screen .person-start__left {grid-area:info;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;min-width:0;width:100%;max-width:100%;padding:0;gap:calc(8 * var(--nflx-catalog-dp));z-index:1}",
      "body.nflx-unified-shell .nflx-person-screen .person-start__right {grid-area:photo;position:relative;inset:auto;width:100%;max-width:100%;display:flex;justify-content:flex-end;align-items:center;min-width:0}",
      "body.nflx-unified-shell .nflx-person-screen .person-start__poster {position:relative;width:min(100%,calc((var(--nflx-person-available,80vh) - 56 * var(--nflx-catalog-dp)) * .6666667));aspect-ratio:2/3;max-height:none;display:block;overflow:hidden;border-radius:var(--nflx-poster-radius);background:#181818}",
      "body.nflx-unified-shell .nflx-person-screen .person-start__poster::after {display:none}",
      "body.nflx-unified-shell .nflx-person-screen .person-start__img {display:block;width:100%;height:100%;max-width:100%;max-height:100%;aspect-ratio:2/3;object-fit:cover;object-position:center top;border-radius:inherit}",
      "body.nflx-unified-shell .nflx-person-screen .person-start__name {order:-3;margin:0;width:100%;max-width:100%;font-size:calc(34 * var(--nflx-catalog-dp));font-weight:600;line-height:1.15;letter-spacing:-.02em;overflow-wrap:anywhere}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-department {order:-2;margin:0;font-size:calc(14 * var(--nflx-catalog-dp));font-weight:500;line-height:1.4;color:#e5e5e5}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-facts {order:-1;display:flex;align-items:center;flex-wrap:wrap;gap:calc(8 * var(--nflx-catalog-dp));max-width:100%;font-size:var(--nflx-meta-size);color:var(--nflx-color-muted,#b3b3b3);line-height:1.33333}",
      "body.nflx-unified-shell .nflx-person-screen .person-start__tags {display:flex;flex-wrap:wrap;margin:0;font-size:inherit;color:inherit}",
      "body.nflx-unified-shell .nflx-person-screen .person-start__tag {border-radius:0;padding:0;margin:0;font-size:inherit}",
      "body.nflx-unified-shell .nflx-person-screen .person-start__tag > img {display:none}",
      "body.nflx-unified-shell .nflx-person-screen .person-start__place {margin:0;max-width:100%;font-size:inherit;line-height:inherit;color:inherit;font-weight:400}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-facts-separator {color:#767676}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-bio-preview {max-width:100%;font-size:calc(12.6 * var(--nflx-catalog-dp));line-height:1.42857;color:#eee;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow:hidden}",
      "body.nflx-unified-shell .nflx-person-screen .person-start__bottom {display:flex;align-items:center;flex-wrap:wrap;gap:calc(8 * var(--nflx-catalog-dp));margin:calc(8 * var(--nflx-catalog-dp)) 0 0}",
      "body.nflx-unified-shell .nflx-person-screen .person-start__bottom .full-start__button {margin:0;display:inline-flex;align-items:center;justify-content:center;gap:.55em;min-height:calc(28 * var(--nflx-catalog-dp));padding:calc(8 * var(--nflx-catalog-dp)) calc(12 * var(--nflx-catalog-dp));border-radius:calc(6 * var(--nflx-catalog-dp));background:var(--nflx-color-raised,#292929);color:var(--nflx-color-text,#fff);font-size:var(--nflx-meta-size);box-sizing:border-box}",
      "body.nflx-unified-shell .nflx-person-screen .person-start__bottom .full-start__button.focus,body.nflx-unified-shell .nflx-person-screen .person-start__bottom .full-start__button.hover {background:var(--nflx-color-text,#fff);color:#111;outline:var(--nflx-focus-width) solid #fff;outline-offset:0}",
      "body.nflx-unified-shell .nflx-person-screen .person-start__bottom svg {width:1.2em!important;height:1.2em!important;flex:none}",
      designMedia.phone+"{body.nflx-unified-shell .nflx-person-screen .person-start {min-height:var(--nflx-person-viewport,100vh);padding:calc(var(--nflx-person-top-inset,0px) + 20px) var(--nflx-screen-inset) 24px}body.nflx-unified-shell .nflx-person-screen .person-start__body {grid-template-columns:minmax(0,1fr);grid-template-areas:'photo' 'info';gap:20px;align-items:center}body.nflx-unified-shell .nflx-person-screen .person-start__name {font-size:clamp(22px,6vw,32px)}body.nflx-unified-shell .nflx-person-screen .nflx-person-facts {font-size:13px;gap:5px}body.nflx-unified-shell .nflx-person-screen .nflx-person-bio-preview {-webkit-line-clamp:3;font-size:13px}body.nflx-unified-shell .nflx-person-screen .person-start__bottom .full-start__button {min-height:44px}}",
      designMedia.landscape+"{body.nflx-unified-shell .nflx-person-screen .person-start {min-height:var(--nflx-person-viewport,100vh);padding-top:calc(var(--nflx-person-top-inset,0px) + 12px);padding-bottom:12px}body.nflx-unified-shell .nflx-person-screen .person-start__poster {width:min(100%,calc((var(--nflx-person-available,80vh) - 36px) * .6666667));max-height:none}body.nflx-unified-shell .nflx-person-screen .person-start__name {font-size:clamp(20px,5vh,28px)}body.nflx-unified-shell .nflx-person-screen .nflx-person-bio-preview {-webkit-line-clamp:2}}",
      "body.nflx-unified-shell .nflx-person-screen > .scroll.nflx-person-under-head {position:relative;top:calc(-1 * var(--nflx-person-top-inset,0px));height:var(--nflx-person-viewport,100vh)!important;max-height:none!important}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-intro {margin-bottom:0}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-ambient {position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:var(--nflx-layer-art);background:#171717}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-ambient img {position:absolute;inset:-8%;width:116%;height:116%;max-width:none;object-fit:cover;object-position:center 30%;filter:blur(calc(18 * var(--nflx-catalog-dp)));opacity:.75}",
      "body.nflx-unified-shell .nflx-person-screen .nflx-person-ambient::after {content:'';position:absolute;inset:0;background:linear-gradient(to right,rgba(0,0,0,.75),rgba(0,0,0,.48) 45%,rgba(0,0,0,.22)),linear-gradient(to bottom,rgba(0,0,0,.12),transparent 65%,#000 100%)}",
      designMedia.phone+"{body.nflx-unified-shell .nflx-person-screen .person-start__right {justify-content:center}body.nflx-unified-shell .nflx-person-screen .person-start__poster {width:min(52vw,calc(var(--nflx-person-available,80vh) * .31));max-height:none}body.nflx-unified-shell .nflx-person-screen .nflx-person-ambient::after {background:linear-gradient(to bottom,rgba(0,0,0,.22),rgba(0,0,0,.74) 55%,#000 100%)}}",
      designMedia.landscape+"{body.nflx-unified-shell .nflx-person-screen .person-start__body {grid-template-columns:minmax(0,1fr) minmax(0,35%);grid-template-areas:'info photo';gap:16px}}"
    ];
  }
  function styleLibrary(){
    return [
      "/* NFLX_NATIVE_LIBRARY */",
      "body.nflx-unified-shell .nflx-library-screen {width:100%;min-width:0;background:var(--nflx-color-bg,#000);color:var(--nflx-color-text,#fff)}",
      "body.nflx--catalog .nflx-library-screen .nflx-library-registers {margin:0 0 var(--nflx-row-gap);padding:0}",
      "body.nflx--catalog .nflx-library-screen .nflx-library-registers .items-line__body > .scroll {height:auto;mask-image:none;-webkit-mask-image:none}",
      "body.nflx--catalog .nflx-library-screen .nflx-library-registers .mapping--line {align-items:stretch}",
      "body.nflx--catalog .nflx-library-screen .nflx-library-registers .mapping--line > * + * {margin-left:var(--nflx-card-gap)}",
      "body.nflx--catalog .nflx-library-screen .register--line {box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between;gap:calc(10 * var(--nflx-catalog-dp));min-width:calc(128 * var(--nflx-catalog-dp));width:max-content;max-width:calc(220 * var(--nflx-catalog-dp));min-height:calc(64 * var(--nflx-catalog-dp));padding:calc(12 * var(--nflx-catalog-dp));background:#202020;border-radius:var(--nflx-poster-radius);color:var(--nflx-color-text,#fff)}",
      "body.nflx--catalog .nflx-library-screen .register__name {max-width:none;min-width:0;font-size:calc(13 * var(--nflx-catalog-dp));font-weight:500;line-height:1.35;white-space:normal;overflow-wrap:anywhere}",
      "body.nflx--catalog .nflx-library-screen .register__counter {font-size:calc(23 * var(--nflx-catalog-dp));font-weight:600;line-height:1.1}",
      "body.nflx--catalog .nflx-library-screen .register__limit {font-size:var(--nflx-meta-size);color:inherit;opacity:.65}",
      "body.nflx--catalog .nflx-library-screen .register--line.focus,body.nflx--catalog .nflx-library-screen .register--line.hover {outline:var(--nflx-focus-width) solid #fff;outline-offset:0;background:#333}",
      "body.nflx--catalog .nflx-library-screen .register--line.focus::after {display:none}",
      "body.nflx--catalog .nflx-library-overview .nflx-library-rail {margin-bottom:var(--nflx-row-gap)}",
      "body.nflx--catalog .nflx-library-overview .nflx-library-rail .items-line__more {display:block!important;font-size:var(--nflx-meta-size);color:var(--nflx-color-muted,#b3b3b3);flex:none}",
      "body.nflx--catalog .nflx-library-overview .bookmarks-folder {width:var(--nflx-poster-width);padding:0;min-height:0}",
      "body.nflx--catalog .nflx-library-overview .bookmarks-folder__inner.card__view {position:relative;height:calc(var(--nflx-poster-width) * 1.5);padding:0;overflow:hidden;background:#262626;border-radius:var(--nflx-poster-radius)}",
      "body.nflx--catalog .nflx-library-overview .bookmarks-folder__layer {position:absolute;inset:0;display:flex;flex-direction:column;justify-content:space-between;padding:calc(8 * var(--nflx-catalog-dp));background:linear-gradient(to bottom,#272727,#141414);overflow:hidden}",
      "body.nflx--catalog .nflx-library-overview .bookmarks-folder__head {position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:calc(3 * var(--nflx-catalog-dp));z-index:2;margin:0}",
      "body.nflx--catalog .nflx-library-overview .bookmarks-folder__title {font-size:calc(14 * var(--nflx-catalog-dp));font-weight:600;line-height:1.25;color:var(--nflx-color-text,#fff)}",
      "body.nflx--catalog .nflx-library-overview .bookmarks-folder__num {font-size:var(--nflx-meta-size);font-weight:400;color:var(--nflx-color-muted,#b3b3b3)}",
      "body.nflx--catalog .nflx-library-overview .bookmarks-folder__body {position:relative;isolation:isolate;flex:1;min-height:0;margin-top:calc(8 * var(--nflx-catalog-dp));width:100%;overflow:hidden}",
      "body.nflx--catalog .nflx-library-overview .bookmarks-folder__body .card__img {position:absolute;top:auto;bottom:0;left:8%;width:70%;height:auto;aspect-ratio:2/3;max-height:100%;object-fit:cover;border-radius:calc(4 * var(--nflx-catalog-dp));transform:none}",
      "body.nflx--catalog .nflx-library-overview .bookmarks-folder__body .card__img.i-2 {left:27%;bottom:11%;opacity:.6;z-index:0}",
      "body.nflx--catalog .nflx-library-overview .bookmarks-folder__body .card__img.i-1 {left:17%;bottom:5%;opacity:.85;z-index:1}",
      "body.nflx--catalog .nflx-library-overview .bookmarks-folder__body .card__img.i-0 {z-index:2}",
      "body.nflx--catalog .nflx-library-overview .bookmarks-folder.focus .card__view::after {z-index:var(--nflx-layer-control)}",
      "body.nflx--catalog .nflx-library-screen .empty {box-sizing:border-box;padding:calc(24 * var(--nflx-catalog-dp)) var(--nflx-screen-inset);min-height:calc(100vh - 8em);max-width:100%;color:var(--nflx-color-text,#fff)}",
      "body.nflx--catalog .nflx-library-screen .empty__title {font-size:calc(25.76 * var(--nflx-catalog-dp));font-weight:600;line-height:1.25}",
      "body.nflx--catalog .nflx-library-screen .empty__descr {font-size:calc(14 * var(--nflx-catalog-dp));color:var(--nflx-color-muted,#b3b3b3);line-height:1.5;max-width:calc(520 * var(--nflx-catalog-dp));margin:.75em auto 0}",
      "body.nflx--catalog .nflx-library-screen .empty__icon svg,body.nflx--catalog .nflx-library-screen .empty__icon img {width:calc(100 * var(--nflx-catalog-dp))!important;height:calc(80 * var(--nflx-catalog-dp))!important;margin-bottom:calc(18 * var(--nflx-catalog-dp))}",
      designMedia.phone+"{body.nflx--catalog .nflx-library-screen .register--line {min-width:112px;min-height:64px}body.nflx--catalog .nflx-library-screen .empty__title {font-size:22px}body.nflx--catalog .nflx-library-screen .empty {min-height:calc(100dvh - 8em)}}",
      "body.nflx--catalog .nflx-library-overview .nflx-library-registers .register--line {flex-direction:row;align-items:center;justify-content:center;min-width:0;max-width:none;width:auto;gap:calc(8 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .nflx-library-overview .nflx-library-registers .register__name {white-space:nowrap;max-width:none;font-size:calc(13 * var(--nflx-catalog-dp));font-weight:500}",
      "body.nflx--catalog .nflx-library-overview .nflx-library-registers .register__counter {font-size:calc(12 * var(--nflx-catalog-dp));font-weight:500;opacity:.72}",
      "body.nflx--catalog .nflx-library-overview .nflx-library-registers .register__limit {display:none}",
      "body.nflx--catalog .nflx-library-overview .nflx-collection-preview .full-start-new__body {width:100%;max-width:100%}",
      "body.nflx--catalog .nflx-library-overview .nflx-collection-preview .full-start-new__title {order:0}",
      "body.nflx--catalog .nflx-library-overview .nflx-collection-preview .nflx-library-preview-caption {order:-1;color:var(--nflx-color-muted,#b3b3b3);font-size:var(--nflx-meta-size);font-weight:500}",
      "body.nflx--catalog .nflx-library-overview .nflx-collection-preview .nflx-catalog-primary {order:1}",
      "body.nflx--catalog .nflx-library-overview .nflx-collection-preview .nflx-library-preview-stats {display:flex;flex-wrap:wrap;gap:calc(10 * var(--nflx-catalog-dp)) calc(24 * var(--nflx-catalog-dp));margin-top:calc(6 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .nflx-library-overview .nflx-library-preview-stat {display:flex;flex-direction:column;gap:calc(3 * var(--nflx-catalog-dp));font-size:var(--nflx-meta-size);color:var(--nflx-color-muted,#b3b3b3);line-height:1.3}",
      "body.nflx--catalog .nflx-library-overview .nflx-library-preview-stat strong {font-size:calc(23 * var(--nflx-catalog-dp));font-weight:600;line-height:1.1;color:var(--nflx-color-text,#fff)}",
      "body.nflx--catalog .nflx-library-overview .nflx-library-preview-best {margin-top:calc(6 * var(--nflx-catalog-dp));font-size:var(--nflx-meta-size);line-height:1.4;max-width:100%}",
      "body.nflx--catalog .nflx-library-overview .nflx-library-preview-best-label {color:var(--nflx-color-muted,#b3b3b3);margin-bottom:calc(3 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .nflx-library-overview .nflx-library-preview-best-titles {color:#e5e5e5;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
      designMedia.landscape+"{body.nflx--catalog .nflx-library-overview .nflx-library-preview-stat strong {font-size:18px}body.nflx--catalog .nflx-library-overview .nflx-library-preview-best-titles {-webkit-line-clamp:1}}"
    ];
  }
  function styleTorrents(){
    return [
      "/* NFLX_NATIVE_TORRENTS */",
      "body.nflx-unified-shell .nflx-torrent-screen {width:100%;min-width:0;background:var(--nflx-color-bg,#000);color:var(--nflx-color-text,#fff)}",
      "body.nflx-unified-shell .nflx-torrent-screen .explorer__left {display:none!important}",
      "body.nflx-unified-shell .nflx-torrent-screen .explorer__files {width:100%!important;min-width:0;flex:1 1 100%}",
      "body.nflx-unified-shell .nflx-torrent-screen .explorer__files-head {padding:0!important;position:relative;line-height:normal}",
      "body.nflx-unified-shell .nflx-torrent-screen .nflx-torrent-hero.nflx-catalog-scene {position:relative;isolation:isolate;overflow:visible;background:var(--nflx-color-bg,#000)}",
      "body.nflx-unified-shell .nflx-torrent-screen .nflx-torrent-hero > .nflx-catalog-hero {pointer-events:none}",
      "body.nflx-unified-shell .nflx-torrent-screen .nflx-torrent-hero .full-start-new__right {max-height:100%;overflow:hidden}",
      "body.nflx-unified-shell .nflx-torrent-screen .nflx-torrent-hero .nflx-catalog-hero__overview {display:none!important}",
      "body.nflx-unified-shell .nflx-torrent-screen .torrent-filter {position:relative;z-index:var(--nflx-layer-control);display:flex;align-items:center;gap:calc(8 * var(--nflx-catalog-dp));padding:calc(8 * var(--nflx-catalog-dp)) var(--nflx-screen-inset);margin:0;box-sizing:border-box}",
      "body.nflx-unified-shell .nflx-torrent-screen .torrent-filter .simple-button {flex:none;display:flex;align-items:center;gap:calc(6 * var(--nflx-catalog-dp));margin:0}",
      "body.nflx-unified-shell .nflx-torrent-screen .torrent-filter .simple-button.hide {display:none!important}",
      "body.nflx-unified-shell .nflx-torrent-screen .explorer__files-body > .scroll {position:relative;z-index:var(--nflx-layer-content);background:var(--nflx-color-bg,#000);mask-image:none!important;-webkit-mask-image:none!important}",
      "body.nflx-unified-shell .nflx-torrent-screen .torrent-list {padding:calc(8 * var(--nflx-catalog-dp)) var(--nflx-screen-inset) calc(24 * var(--nflx-catalog-dp))}",
      "body.nflx-unified-shell .nflx-torrent-screen .torrent-item {box-sizing:border-box;position:relative;padding:calc(12 * var(--nflx-catalog-dp));margin:0 0 calc(8 * var(--nflx-catalog-dp));border-radius:var(--nflx-poster-radius);background:#171717;color:var(--nflx-color-text,#fff);line-height:1.35}",
      "body.nflx-unified-shell .nflx-torrent-screen .torrent-item.focus,body.nflx-unified-shell .nflx-torrent-screen .torrent-item.hover {background:#262626;outline:var(--nflx-focus-width) solid #fff;outline-offset:0}",
      "body.nflx-unified-shell .nflx-torrent-screen .torrent-item.focus::after {display:none}",
      "body.nflx-unified-shell .nflx-torrent-screen .torrent-item__title {font-size:calc(15 * var(--nflx-catalog-dp));font-weight:550;word-break:normal;overflow-wrap:anywhere;line-height:1.35}",
      "body.nflx-unified-shell .nflx-torrent-screen .torrent-item__details {display:flex;flex-wrap:wrap;gap:calc(6 * var(--nflx-catalog-dp)) calc(12 * var(--nflx-catalog-dp));font-size:var(--nflx-meta-size);font-weight:400;color:var(--nflx-color-muted,#b3b3b3);white-space:normal;margin-top:calc(8 * var(--nflx-catalog-dp))}",
      "body.nflx-unified-shell .nflx-torrent-screen .torrent-item__details > * {margin:0!important}",
      "body.nflx-unified-shell .nflx-torrent-screen .torrent-item__tracker {flex:1 1 auto;min-width:0;overflow-wrap:anywhere}",
      "body.nflx-unified-shell .nflx-torrent-screen .torrent-item__size {background:#333;color:var(--nflx-color-text,#fff);border-radius:calc(4 * var(--nflx-catalog-dp));padding:.25em .6em;font-weight:600}",
      "body.nflx-unified-shell .nflx-torrent-screen .torrent-item__seeds > span {color:#b4e8bd;background:transparent}",
      "body.nflx-unified-shell .nflx-torrent-screen .torrent-item__ffprobe:not(.hide) {display:flex;flex-wrap:wrap;align-items:center;gap:calc(4 * var(--nflx-catalog-dp));padding-top:calc(8 * var(--nflx-catalog-dp));font-size:var(--nflx-meta-size)}",
      "body.nflx-unified-shell .nflx-torrent-screen .torrent-item__ffprobe > div {float:none;white-space:normal;overflow-wrap:anywhere;margin:0;padding:.3em .55em;background:#303030;border-radius:calc(4 * var(--nflx-catalog-dp))}",
      "body.nflx-unified-shell .nflx-torrent-screen .torrent-item__ffprobe > .m-resolution {background:#343434;box-shadow:none;font-weight:600}",
      "body.nflx-unified-shell .nflx-torrent-screen .torrent-item__viewed {top:calc(4 * var(--nflx-catalog-dp));left:auto;right:calc(4 * var(--nflx-catalog-dp));width:1.25em;height:1.25em}",
      designMedia.phone+"{body.nflx-unified-shell .nflx-torrent-screen .torrent-item__title {font-size:14px}body.nflx-unified-shell .nflx-torrent-screen .torrent-item__tracker {width:100%}}",
      "body.nflx--catalog .nflx-mytorrents-screen .nflx-library-preview-caption {color:var(--nflx-color-muted,#b3b3b3);font-size:var(--nflx-meta-size);font-weight:500;order:-1}"
    ];
  }
  function styleCalendar(){
    return [
      "body.nflx--catalog .nflx-timetable-screen {width:100%;min-width:0;background:var(--nflx-color-bg,#000);color:var(--nflx-color-text,#fff)}",
      "body.nflx--catalog .nflx-timetable-screen > .scroll {mask-image:none!important;-webkit-mask-image:none!important}",
      "body.nflx--catalog .nflx-timetable-screen .nflx-calendar-header {box-sizing:border-box;padding:calc(12 * var(--nflx-catalog-dp)) var(--nflx-screen-inset) calc(16 * var(--nflx-catalog-dp));min-height:calc(100 * var(--nflx-catalog-dp));display:flex;flex-direction:column;justify-content:center;gap:calc(6 * var(--nflx-catalog-dp));background:var(--nflx-color-bg,#000)}",
      "body.nflx--catalog .nflx-timetable-screen .nflx-calendar-title {font-size:calc(16 * var(--nflx-catalog-dp));font-weight:500;color:var(--nflx-color-muted,#b3b3b3)}",
      "body.nflx--catalog .nflx-timetable-screen .nflx-calendar-date {font-size:calc(25.76 * var(--nflx-catalog-dp));font-weight:600;line-height:1.2}",
      "body.nflx--catalog .nflx-timetable-screen .nflx-calendar-summary {font-size:var(--nflx-meta-size);color:#ddd;line-height:1.4;min-height:1.4em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      "body.nflx--catalog .nflx-timetable-screen .timetable {display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:var(--nflx-card-gap);padding:calc(4 * var(--nflx-catalog-dp)) var(--nflx-screen-inset) calc(24 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .nflx-timetable-screen .timetable::after,body.nflx--catalog .nflx-timetable-screen .timetable__item::before {display:none}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__item {float:none;width:auto;min-width:0;box-sizing:border-box;background:#151515;color:var(--nflx-color-muted,#b3b3b3);border-radius:var(--nflx-poster-radius);min-height:calc(100 * var(--nflx-catalog-dp));padding:calc(10 * var(--nflx-catalog-dp));overflow:hidden}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__item--any {background:var(--nflx-color-raised,#292929);color:var(--nflx-color-text,#fff)}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__item.focus,body.nflx--catalog .nflx-timetable-screen .timetable__item.hover {background:#333;color:var(--nflx-color-text,#fff);outline:var(--nflx-focus-width) solid #fff;outline-offset:0}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__inner {display:flex;flex-direction:column;gap:calc(8 * var(--nflx-catalog-dp));padding:0;height:100%}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__date {position:static;font-size:calc(13 * var(--nflx-catalog-dp));font-weight:600;line-height:1.3}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__body {position:static;min-width:0;font-size:var(--nflx-meta-size);margin-top:auto;line-height:1.4}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__preview {margin-bottom:calc(4 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__preview > img {width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:calc(4 * var(--nflx-catalog-dp))}",
      "@media(max-width:1000px){body.nflx--catalog .nflx-timetable-screen .timetable {grid-template-columns:repeat(5,minmax(0,1fr))}}",
      designMedia.phone+"{body.nflx--catalog .nflx-timetable-screen .timetable {grid-template-columns:repeat(3,minmax(0,1fr))}body.nflx--catalog .nflx-timetable-screen .nflx-calendar-date {font-size:22px}}"
    ];
  }
  function styleEditorialSocial(){
    return [
      "body.nflx--catalog .nflx-person-preview-portrait {position:absolute;right:var(--nflx-screen-inset);top:calc(8 * var(--nflx-catalog-dp));height:calc(100% - 16 * var(--nflx-catalog-dp));max-width:38%;object-fit:contain;object-position:right center;border-radius:var(--nflx-poster-radius);pointer-events:none}",
      "body.nflx--catalog .nflx-collection-preview .nflx-library-preview-caption {color:var(--nflx-color-muted,#b3b3b3);font-size:var(--nflx-meta-size);font-weight:500;order:-1}",
      "body.nflx--catalog .nflx-library-screen .items-line__more {display:block!important}",
      "body.nflx--catalog .nflx-company-screen {width:100%;min-width:0;background:var(--nflx-color-bg,#000);color:var(--nflx-color-text,#fff)}",
      "body.nflx--catalog .nflx-company-screen .company-start {box-sizing:border-box;min-height:var(--nflx-company-height,calc(100vh - 4em));display:flex;align-items:center;gap:calc(32 * var(--nflx-catalog-dp));padding:calc(24 * var(--nflx-catalog-dp)) var(--nflx-screen-inset);background:radial-gradient(ellipse at 75% 40%,#282828,#000 70%)}",
      "body.nflx--catalog .nflx-company-screen .company-start__left {order:2;width:34%;max-width:calc(260 * var(--nflx-catalog-dp));flex:none}",
      "body.nflx--catalog .nflx-company-screen .company-start__right {order:1;padding:0;min-width:0;flex:1}",
      "body.nflx--catalog .nflx-company-screen .company-start__icon {border-radius:var(--nflx-poster-radius);padding-bottom:66%}",
      "body.nflx--catalog .nflx-company-screen .company-start__name {font-size:calc(34 * var(--nflx-catalog-dp));font-weight:600;line-height:1.15;overflow-wrap:anywhere}",
      "body.nflx--catalog .nflx-company-screen .company-start__place {font-size:calc(14 * var(--nflx-catalog-dp));color:var(--nflx-color-muted,#b3b3b3);max-width:100%;margin-top:.7em}",
      "body.nflx--catalog .nflx-company-screen .nflx-company-credits {position:relative;isolation:isolate;display:flex;flex-direction:column;justify-content:flex-start;box-sizing:border-box;min-height:var(--nflx-company-height,calc(100vh - 4em));padding:calc(12 * var(--nflx-catalog-dp)) 0 calc(24 * var(--nflx-catalog-dp));margin:0;overflow:hidden;background:var(--nflx-color-bg,#000)}",
      "body.nflx--catalog .nflx-company-screen .nflx-company-credits > .items-line__head,body.nflx--catalog .nflx-company-screen .nflx-company-credits > .items-line__body {position:relative;z-index:var(--nflx-layer-content);background:transparent!important}",
      "body.nflx--catalog .nflx-company-screen .nflx-company-credits > .nflx-catalog-hero__art "+catalogArtworkDeclarations(),
      "body.nflx--catalog .nflx-company-screen .nflx-company-credits > .nflx-catalog-hero__art {top:0;right:0;clip-path:none}",
      "body.nflx--catalog .nflx-company-screen .nflx-company-credits > .nflx-catalog-hero {flex:1 1 auto;min-height:0;pointer-events:none}",
      "body.nflx--catalog .nflx-reader-screen {width:100%;min-width:0;background:var(--nflx-color-bg,#000);color:var(--nflx-color-text,#fff)}",
      "body.nflx--catalog .nflx-reader-screen .explorer__left {display:none!important}",
      "body.nflx--catalog .nflx-reader-screen .explorer__files {width:100%!important;flex:1 1 100%;min-width:0}",
      "body.nflx--catalog .nflx-reader-screen .explorer__files-head {padding:0!important}",
      "body.nflx--catalog .nflx-reader-screen .nflx-reader-header {display:flex;align-items:center;gap:calc(16 * var(--nflx-catalog-dp));box-sizing:border-box;padding:calc(12 * var(--nflx-catalog-dp)) var(--nflx-screen-inset) calc(16 * var(--nflx-catalog-dp));background:var(--nflx-color-bg,#000)}",
      "body.nflx--catalog .nflx-reader-screen .nflx-reader-header img {width:calc(56 * var(--nflx-catalog-dp));aspect-ratio:2/3;object-fit:cover;border-radius:var(--nflx-poster-radius);flex:none}",
      "body.nflx--catalog .nflx-reader-screen .nflx-reader-caption {color:var(--nflx-color-muted,#b3b3b3);font-size:var(--nflx-meta-size);line-height:1.4}",
      "body.nflx--catalog .nflx-reader-screen .nflx-reader-title {font-size:calc(25.76 * var(--nflx-catalog-dp));font-weight:600;line-height:1.25;overflow-wrap:anywhere}",
      "body.nflx--catalog .nflx-reader-screen .text-markdow {box-sizing:border-box;max-width:calc(780 * var(--nflx-catalog-dp));margin:0 auto;padding:calc(12 * var(--nflx-catalog-dp)) var(--nflx-screen-inset) calc(32 * var(--nflx-catalog-dp));font-size:calc(16 * var(--nflx-catalog-dp));line-height:1.6;color:#ddd}",
      "body.nflx--catalog .nflx-reader-screen .text-markdow h2,body.nflx--catalog .nflx-reader-screen .text-markdow h3 {font-weight:600;color:var(--nflx-color-text,#fff);line-height:1.3;margin:1.2em 0 .5em}",
      "body.nflx--catalog .nflx-reader-screen .mapping--list {padding:calc(8 * var(--nflx-catalog-dp)) var(--nflx-screen-inset) calc(24 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .nflx-reader-screen .full-review {box-sizing:border-box;width:100%;height:auto;background:#202020;border-radius:var(--nflx-poster-radius);padding:calc(16 * var(--nflx-catalog-dp));margin:0 0 calc(8 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .nflx-reader-screen .full-review__text {display:block;max-height:none;white-space:normal;overflow:visible;overflow-wrap:anywhere;font-size:calc(15 * var(--nflx-catalog-dp));line-height:1.55;-webkit-line-clamp:unset}",
      "body.nflx--catalog .nflx-reader-screen .full-review.focus,body.nflx--catalog .nflx-reader-screen .full-review.hover {outline:var(--nflx-focus-width) solid #fff;outline-offset:0}",
      designMedia.phone+"{body.nflx--catalog .nflx-company-screen .company-start {gap:16px}body.nflx--catalog .nflx-company-screen .company-start__name {font-size:26px}body.nflx--catalog .nflx-reader-screen .nflx-reader-title {font-size:22px}body.nflx--catalog .nflx-reader-screen .text-markdow {font-size:15px}}",
      "body.nflx--catalog .nflx-friend-screen {background:var(--nflx-color-bg,#000);min-width:0;width:100%;line-height:1.4;color:var(--nflx-color-text,#fff)}",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__left {width:clamp(200px,27%,calc(260 * var(--nflx-catalog-dp)));flex:none}",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__left-body {padding:0 0 0 var(--nflx-screen-inset)}",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__head {padding:calc(16 * var(--nflx-catalog-dp)) var(--nflx-screen-inset) 0}",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__panel {padding:calc(14 * var(--nflx-catalog-dp));background:var(--nflx-color-surface,#191919);border-radius:var(--nflx-poster-radius);margin-bottom:var(--nflx-row-gap)}",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__avatar {width:calc(48 * var(--nflx-catalog-dp));height:calc(48 * var(--nflx-catalog-dp));margin-right:calc(12 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__name {font-size:calc(18 * var(--nflx-catalog-dp));font-weight:600;white-space:normal;overflow-wrap:anywhere}",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__since {font-size:var(--nflx-meta-size);color:var(--nflx-color-muted,#b3b3b3)}",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__panel-title {font-size:var(--nflx-meta-size);font-weight:600}",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__tag {font-size:var(--nflx-meta-size);background:#303030;border-radius:calc(12 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__movie {display:flex;flex-direction:column;align-items:flex-start;gap:calc(8 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__movie-img {width:100%;height:auto;aspect-ratio:16/9;margin:0;border-radius:var(--nflx-poster-radius)}",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__tabs {display:flex;align-items:center;gap:calc(8 * var(--nflx-catalog-dp));padding:0 0 calc(12 * var(--nflx-catalog-dp));margin:0}",
      "body.nflx--catalog .nflx-friend-screen .navigation-tabs__split {display:none}",
      "body.nflx--catalog .nflx-friend-screen .navigation-tabs__button {margin:0;flex:none}",
      "body.nflx--catalog .nflx-friend-screen .navigation-tabs__button.active,body.nflx--catalog .nflx-friend-screen .register.active {background:var(--nflx-color-text,#fff);color:#111}",
      "body.nflx--catalog .nflx-friend-screen .navigation-tabs__button.focus,body.nflx--catalog .nflx-friend-screen .register.focus {outline:var(--nflx-focus-width) solid #fff;outline-offset:2px}",
      "body.nflx--catalog .nflx-friend-screen .register.focus::after {display:none}",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__registers {padding:0 var(--nflx-screen-inset);margin-bottom:var(--nflx-row-gap)}",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__registers .register {display:flex;align-items:center;gap:calc(8 * var(--nflx-catalog-dp));min-width:0}",
      "body.nflx--catalog .nflx-friend-screen .register__name {max-width:none;font-size:var(--nflx-meta-size)}",
      "body.nflx--catalog .nflx-friend-screen .register__counter {font-size:var(--nflx-meta-size);opacity:.7}",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__cards {display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:var(--nflx-card-gap);padding:0 var(--nflx-screen-inset) var(--nflx-row-gap)}",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__cards > .card {width:auto!important;min-width:0;padding:0}",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__list {padding:0 var(--nflx-screen-inset)}",
      "body.nflx--catalog .nflx-friend-screen .friend-feed {background:var(--nflx-color-surface,#191919);border-radius:var(--nflx-poster-radius);padding:calc(14 * var(--nflx-catalog-dp));margin-bottom:calc(8 * var(--nflx-catalog-dp));font-size:var(--nflx-meta-size)}",
      "body.nflx--catalog .nflx-friend-screen .friend-feed.focus,body.nflx--catalog .nflx-friend-screen .friend-feed.hover {background:var(--nflx-color-raised,#292929);color:var(--nflx-color-text,#fff);outline:var(--nflx-focus-width) solid #fff;outline-offset:0}",
      "body.nflx--catalog .nflx-friend-screen .friend-feed__poster {border-radius:calc(6 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .nflx-friend-screen .friend-feed.focus .friend-feed__comment {background:#333}",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__empty,body.nflx--catalog .nflx-friend-screen .friend-profile__error {padding:calc(36 * var(--nflx-catalog-dp)) var(--nflx-screen-inset)}",
      "body.nflx-unified-shell .watch-history-days__poster {border-radius:var(--nflx-poster-radius)}",
      "body.nflx-unified-shell .watch-history__season,body.nflx-unified-shell .watch-history-days__day-body,body.nflx-unified-shell .watch-history-days__continue {border-radius:var(--nflx-poster-radius)}",
      "body.nflx-unified-shell .watch-history-days__continue.focus {outline:var(--nflx-focus-width) solid #fff;outline-offset:2px}",
      "body.nflx-unified-shell .watch-history-days__title {font-weight:600;line-height:1.3}",
      "body.nflx--catalog .nflx-reader-grid .mapping--grid {padding-left:calc(var(--nflx-screen-inset) - var(--nflx-card-gap) / 2);padding-right:calc(var(--nflx-screen-inset) - var(--nflx-card-gap) / 2)}",
      "body.nflx--catalog .nflx-reader-grid .mapping--grid > .card {padding:0 calc(var(--nflx-card-gap) / 2) var(--nflx-row-gap)}",
      "@media(max-width:1000px){body.nflx--catalog .nflx-friend-screen .friend-profile__cards {grid-template-columns:repeat(4,minmax(0,1fr))}}",
      designMedia.phone+"{body.nflx--catalog .nflx-friend-screen .friend-profile__cards {grid-template-columns:repeat(3,minmax(0,1fr))}body.nflx--catalog .nflx-reader-grid .mapping--grid > .card {width:33.333%}}",
      "@media(max-width:600px) and (orientation:portrait){body.nflx--catalog .nflx-friend-screen .friend-profile__cards {grid-template-columns:repeat(2,minmax(0,1fr))}body.nflx--catalog .nflx-reader-grid .mapping--grid > .card {width:50%}}"
    ];
  }
  function styleDetailRelatedReader(){
    return [
      "/* NFLX_SHARED_CATALOG_SCOPE */",
      "body.nflx--detail .nflx-native-root .nflx-related-scope.nflx-detail-page {min-height:var(--nflx-page-height);padding-top:calc(var(--nflx-detail-top-inset,4em) + 10 * var(--nflx-catalog-dp));overflow:hidden;background:var(--nflx-color-bg,#000)!important}",
      "body.nflx--detail .nflx-native-root .nflx-related-scope > .nflx-catalog-hero {flex:none;pointer-events:none;z-index:1}",
      "body.nflx--detail .nflx-native-root .nflx-related-scope > .nflx-catalog-hero__art {top:0;right:0;clip-path:none;height:var(--nflx-catalog-art-height,0px)}",
      "body.nflx--detail .nflx-native-root .nflx-related-scope > .items-line__head,body.nflx--detail .nflx-native-root .nflx-related-scope > .items-line__body {position:relative;z-index:2;background:transparent!important}",
      "body.nflx--detail .nflx-native-root .nflx-related-scope > .items-line__head {margin:0 0 var(--nflx-header-gap);padding:0 var(--nflx-screen-inset);min-height:calc(24 * var(--nflx-catalog-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-related-scope > .items-line__head .items-line__title {font-size:calc(16 * var(--nflx-catalog-dp));font-weight:600;line-height:1.5}",
      "body.nflx--detail .nflx-native-root .nflx-related-scope > .items-line__head .items-line__title.nflx-related-heading {display:flex;align-items:baseline;gap:calc(8 * var(--nflx-catalog-dp));min-width:0;max-width:100%;white-space:nowrap;overflow:hidden}",
      "body.nflx--detail .nflx-native-root .nflx-related-scope > .items-line__head .nflx-related-owner {flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#a6a6a6;font-weight:400}",
      "body.nflx--detail .nflx-native-root .nflx-related-scope > .items-line__head .nflx-related-separator {flex:none;color:#707070;font-weight:400}",
      "body.nflx--detail .nflx-native-root .nflx-related-scope > .items-line__head .nflx-related-label {flex:0 0 auto;color:var(--nflx-color-text,#fff);font-weight:600;white-space:nowrap}",
      "body.nflx--detail .nflx-native-root .nflx-related-scope > .items-line__body .scroll__content {padding:calc(4 * var(--nflx-catalog-dp)) var(--nflx-screen-inset) calc(8 * var(--nflx-catalog-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-related-scope .mapping--line > * {margin-right:0}",
      "body.nflx--detail .nflx-native-root .nflx-related-scope .nflx-catalog-hero .full-start-new__right {max-height:100%;overflow:hidden}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .nflx-section-preview,body.nflx--detail .nflx-native-root .nflx-detail-page--persons .nflx-section-preview,body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .nflx-section-preview {display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);grid-template-rows:auto auto 1fr;align-content:center;align-items:start;gap:calc(7 * var(--nflx-page-dp)) calc(24 * var(--nflx-page-dp));min-height:0;height:calc(var(--nflx-page-height) * .41);margin:0 var(--nflx-page-inset) calc(14 * var(--nflx-page-dp));padding:0;overflow:hidden}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .nflx-section-preview > *,body.nflx--detail .nflx-native-root .nflx-detail-page--persons .nflx-section-preview > *,body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .nflx-section-preview > * {max-width:none}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .nflx-section-preview__art,body.nflx--detail .nflx-native-root .nflx-detail-page--persons .nflx-section-preview__art {position:relative;inset:auto;grid-column:1;grid-row:1 / 4;width:100%;height:100%;min-height:0;opacity:1;border-radius:calc(10 * var(--nflx-page-dp));background:#131313}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .nflx-section-preview__art img {object-fit:contain;object-position:center;background:var(--nflx-color-bg,#000)}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .nflx-section-preview__art::after,body.nflx--detail .nflx-native-root .nflx-detail-page--persons .nflx-section-preview__art::after {display:none}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .nflx-section-preview__title,body.nflx--detail .nflx-native-root .nflx-detail-page--persons .nflx-section-preview__title {grid-column:2;grid-row:1;font-size:calc(26 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .nflx-section-preview__meta,body.nflx--detail .nflx-native-root .nflx-detail-page--persons .nflx-section-preview__meta {grid-column:2;grid-row:2}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .nflx-section-preview__text,body.nflx--detail .nflx-native-root .nflx-detail-page--persons .nflx-section-preview__text {grid-column:2;grid-row:3;-webkit-line-clamp:6;font-size:calc(13 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--persons .nflx-section-preview {grid-template-columns:calc(142 * var(--nflx-page-dp)) minmax(0,1fr);height:calc(var(--nflx-page-height) * .28)}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--persons .nflx-section-preview__art img {object-fit:contain;object-position:center}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--persons .full-person {width:calc(91 * var(--nflx-page-dp));display:flex;flex-direction:column;align-items:stretch;padding:0;background:transparent;color:inherit;border-radius:calc(8 * var(--nflx-page-dp));font-size:1em}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--persons .full-person__photo {margin:0;flex-shrink:0}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--persons .full-person__body {min-width:0;padding:calc(8 * var(--nflx-page-dp)) calc(4 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--persons .full-person__name,body.nflx--detail .nflx-native-root .nflx-detail-page--persons .full-person__role {display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere;line-height:1.35}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--persons .full-person__role {font-size:.85em;margin-top:.3em;color:#b5b5b5}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--persons .full-person.focus,body.nflx--detail .nflx-native-root .nflx-detail-page--persons .full-person.hover {outline:2px solid #fff;outline-offset:3px;background:#242424;color:var(--nflx-color-text,#fff)}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--persons .full-person__photo {border-radius:calc(7 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .full-episode--small {width:calc(168 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .full-episode.nflx-episode-tile {position:relative;overflow:visible;border-radius:calc(8 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .full-episode.nflx-episode-tile .full-episode__body {position:absolute!important;inset:0;min-height:0!important;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;padding:calc(10 * var(--nflx-page-dp))!important;background:linear-gradient(to bottom,transparent 45%,rgba(0,0,0,.8) 100%)!important;border-radius:inherit;pointer-events:none}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .nflx-episode-tile .full-episode__name,body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .nflx-episode-tile .full-episode__date {display:none}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .full-episode.nflx-episode-tile .full-episode__num {font-size:calc(14 * var(--nflx-page-dp));font-weight:600;line-height:1.2;color:var(--nflx-color-text,#fff);margin:0;text-shadow:0 1px 3px #000}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .full-episode.nflx-episode-tile .full-episode__date {display:block;font-size:calc(10 * var(--nflx-page-dp));line-height:1.3;color:#eee;margin:calc(3 * var(--nflx-page-dp)) 0 0;text-shadow:0 1px 3px #000}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes > .items-line__body {flex:none;margin-top:auto}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--episodes > .nflx-section-preview {flex:none}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .nflx-section-preview {display:flex;flex-direction:column;justify-content:center;align-items:flex-start;height:auto;min-height:calc(var(--nflx-page-height) * .36);max-height:calc(var(--nflx-page-height) * .42);padding:calc(20 * var(--nflx-page-dp));border:1px solid #303030;border-radius:calc(12 * var(--nflx-page-dp));background:#111;gap:calc(10 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .nflx-section-preview__title {font-size:calc(17 * var(--nflx-page-dp));color:#ddd}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .nflx-section-preview__text {font-size:calc(17 * var(--nflx-page-dp));line-height:1.5;-webkit-line-clamp:5;width:100%}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review,body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review-add {width:calc(220 * var(--nflx-page-dp));height:calc(120 * var(--nflx-page-dp));min-height:0}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review__text {display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden;font-size:calc(12 * var(--nflx-page-dp));line-height:1.4}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review.focus,body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review-add.focus {background:#262626;color:var(--nflx-color-text,#fff);outline-offset:0}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review__footer {margin-top:auto}",
      designMedia.phone+"{body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .nflx-section-preview {height:auto;display:flex;flex-direction:column;gap:8px}body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .nflx-section-preview__art {height:auto;aspect-ratio:16/9}body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .nflx-section-preview__text {-webkit-line-clamp:3}body.nflx--detail .nflx-native-root .nflx-detail-page--persons .nflx-section-preview {grid-template-columns:108px minmax(0,1fr);height:170px}body.nflx--detail .nflx-native-root .nflx-detail-page--persons .nflx-section-preview__title {font-size:21px}body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .nflx-section-preview {min-height:200px;max-height:none}body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review,body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review-add {width:clamp(210px,70vw,280px)}}",
      designMedia.landscape+"{body.nflx--detail .nflx-native-root .nflx-detail-page--episodes .nflx-section-preview,body.nflx--detail .nflx-native-root .nflx-detail-page--persons .nflx-section-preview {height:120px}body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .nflx-section-preview {min-height:110px}body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .nflx-section-preview__text {-webkit-line-clamp:3}}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page:not(.nflx-detail-page--cards) > .items-line__head > .nflx-detail-section-heading {display:flex!important;flex-direction:column;align-items:flex-start;gap:calc(5 * var(--nflx-page-dp));min-width:0;max-width:100%;height:auto;max-height:none;flex:1 1 auto;margin:0;white-space:normal;overflow:visible!important}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page:not(.nflx-detail-page--cards) .nflx-detail-section-owner {display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere;max-width:100%;font-size:calc(25.76 * var(--nflx-page-dp));font-weight:600;line-height:1.24;color:var(--nflx-color-text,#fff);letter-spacing:-.02em}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page:not(.nflx-detail-page--cards) .items-line__title.nflx-detail-section-label {display:block!important;visibility:visible!important;opacity:1!important;flex:none;width:auto;height:auto;min-height:1.4em;max-height:none;max-width:100%;margin:0;padding:0;overflow:visible!important;white-space:normal;font-size:calc(16 * var(--nflx-page-dp));line-height:1.4;font-weight:500;letter-spacing:normal;color:#b5b5b5}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page:not(.nflx-detail-page--cards) > .items-line__head {align-items:flex-start;height:auto;min-height:0;max-height:none;overflow:visible!important;flex-shrink:0;margin-bottom:calc(18 * var(--nflx-page-dp))}",
      designMedia.phone+"{body.nflx--detail .nflx-native-root .nflx-detail-page:not(.nflx-detail-page--cards) .nflx-detail-section-owner {font-size:clamp(20px,5.4vw,25px)}body.nflx--detail .nflx-native-root .nflx-detail-page:not(.nflx-detail-page--cards) .items-line__title.nflx-detail-section-label {font-size:15px}body.nflx--detail .nflx-native-root .nflx-detail-page:not(.nflx-detail-page--cards) > .items-line__head {margin-bottom:16px}}",
      designMedia.landscape+"{body.nflx--detail .nflx-native-root .nflx-detail-page:not(.nflx-detail-page--cards) .nflx-detail-section-owner {font-size:20px}body.nflx--detail .nflx-native-root .nflx-detail-page:not(.nflx-detail-page--cards) .items-line__title.nflx-detail-section-label {font-size:13px}body.nflx--detail .nflx-native-root .nflx-detail-page:not(.nflx-detail-page--cards) > .items-line__head {margin-bottom:8px}}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description {--nflx-descr-body-size:calc(16 * var(--nflx-page-dp));--nflx-description-height:calc(148 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description > .items-line__body {display:flex;flex:1 0 auto;min-height:0}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr {display:flex;flex:1 0 auto;width:100%;min-width:0;box-sizing:border-box;padding:0 var(--nflx-page-inset);background:var(--nflx-color-bg,#000)}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__left {display:flex;flex:1 0 auto;flex-direction:column;align-items:stretch;min-width:0;gap:0;width:100%;max-width:none}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__text.nflx-expandable-descr {width:100%;max-width:none;box-sizing:border-box;font-size:var(--nflx-descr-body-size);line-height:1.55;font-weight:400;letter-spacing:0;color:#e3e3e3;height:var(--nflx-description-height,calc(148 * var(--nflx-page-dp)));min-height:var(--nflx-description-height,calc(148 * var(--nflx-page-dp)));max-height:var(--nflx-description-height,calc(148 * var(--nflx-page-dp)));flex:none;padding:0;border:0;border-radius:calc(5 * var(--nflx-page-dp));background:none;overflow:hidden;outline:2px solid transparent;outline-offset:calc(7 * var(--nflx-page-dp));overflow-wrap:break-word}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__text.nflx-expandable-descr.focus,body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__text.nflx-expandable-descr:focus-visible {outline-color:rgba(255,255,255,.9);background:none}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .nflx-descr-hint {display:flex;align-items:center;gap:calc(6 * var(--nflx-page-dp));font-size:calc(11 * var(--nflx-page-dp));font-weight:500;line-height:1.4;color:#aaa;margin:calc(10 * var(--nflx-page-dp)) 0 0;min-height:1.4em}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .nflx-descr-hint[hidden] {display:none!important}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .nflx-descr-hint__key {border:1px solid #444;border-radius:4px;padding:.05em .4em;color:#e5e5e5;font-size:.9em}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__details {display:grid;flex:1 0 auto;grid-template-columns:repeat(12,minmax(0,1fr));grid-auto-rows:minmax(min-content,1fr);gap:calc(8 * var(--nflx-page-dp)) calc(16 * var(--nflx-page-dp));margin:calc(18 * var(--nflx-page-dp)) 0 0;padding:calc(16 * var(--nflx-page-dp)) 0 0;border-top:1px solid #292929;align-items:start}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__details:empty {display:none}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__details > .full-descr__info {display:flex;flex-direction:column;justify-content:center;align-items:flex-start;padding:calc(7 * var(--nflx-page-dp)) 0;margin:0;min-width:0;border:0;grid-column:span var(--nflx-fact-span,3)}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__info-name {font-size:calc(10.5 * var(--nflx-page-dp));font-weight:400;color:#a6a6a6;line-height:1.35;margin:0 0 .32em}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__info-body {font-size:calc(13 * var(--nflx-page-dp));font-weight:500;line-height:1.45;color:#ededed;overflow-wrap:anywhere}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__tags:empty {display:none}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__tags {margin:calc(18 * var(--nflx-page-dp)) 0 0}",
      designMedia.phone+"{body.nflx--detail .nflx-native-root .nflx-detail-page--description {--nflx-descr-body-size:16px;--nflx-description-height:149px}body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__details {gap:8px 8px}body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__info-name {font-size:12px}body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__info-body {font-size:14px}body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__text.nflx-expandable-descr {outline-offset:4px}body.nflx--detail .nflx-native-root .nflx-detail-page--description .nflx-descr-hint {font-size:12px}}",
      designMedia.landscape+"{body.nflx--detail .nflx-native-root .nflx-detail-page--description {--nflx-descr-body-size:14px;--nflx-description-height:87px}body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__details {gap:10px 16px;margin-top:12px;padding-top:10px}body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__info-body {font-size:12px}}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .nflx-descr-hint[hidden] {display:flex!important;visibility:hidden;pointer-events:none}",
      "body.nflx-unified-shell .nflx-description-modal {color:#e3e3e3;font-size:var(--nflx-reader-font,16px);line-height:var(--nflx-reader-line,1.55);font-weight:400;text-align:left;white-space:pre-wrap;overflow-wrap:break-word;box-sizing:border-box;width:100%;max-width:calc(860 * var(--nflx-reader-dp,1px));margin:0 auto;padding:0 0 1.4em}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__text.nflx-expandable-descr.nflx-descr-clipped {mask-image:none;-webkit-mask-image:none}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .nflx-descr-clipped .nflx-descr-content {mask-image:linear-gradient(to bottom,#000 0px,#000 calc(var(--nflx-description-height) * .85),transparent var(--nflx-description-height));-webkit-mask-image:linear-gradient(to bottom,#000 0px,#000 calc(var(--nflx-description-height) * .85),transparent var(--nflx-description-height))}",
      "body.nflx-unified-shell .modal.nflx-description-reader {background:var(--nflx-color-bg,#000);padding:0;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;--nflx-reader-inset:calc(52 * var(--nflx-reader-dp))}",
      "body.nflx-unified-shell .modal.nflx-description-reader .modal__content {position:relative;width:100%;max-width:100%;height:100%;max-height:100%;box-sizing:border-box;border-radius:0;padding:0;text-align:left;background:var(--nflx-color-bg,#000)!important}",
      "body.nflx-unified-shell .modal.nflx-description-reader .modal__head {margin:0;padding:calc(24 * var(--nflx-reader-dp)) var(--nflx-reader-inset) calc(16 * var(--nflx-reader-dp));border-bottom:1px solid #252525}",
      "body.nflx-unified-shell .modal.nflx-description-reader .modal__title {font-size:calc(25.76 * var(--nflx-reader-dp));font-weight:600;line-height:1.24;letter-spacing:-.02em;color:var(--nflx-color-text,#fff);white-space:normal;overflow-wrap:anywhere}",
      "body.nflx-unified-shell .modal.nflx-description-reader .nflx-reader-subtitle {font-size:calc(16 * var(--nflx-reader-dp));font-weight:500;line-height:1.4;color:#b5b5b5;margin-top:calc(5 * var(--nflx-reader-dp))}",
      "body.nflx-unified-shell .modal.nflx-description-reader .modal__body .scroll__content {padding:calc(18 * var(--nflx-reader-dp)) var(--nflx-reader-inset) 0;box-sizing:border-box;text-align:left}",
      designMedia.phone+"{body.nflx-unified-shell .modal.nflx-description-reader {--nflx-reader-inset:16px}body.nflx-unified-shell .modal.nflx-description-reader .modal__head {padding:16px 16px 12px}body.nflx-unified-shell .modal.nflx-description-reader .modal__title {font-size:22px}body.nflx-unified-shell .modal.nflx-description-reader .modal__body .scroll__content {padding-top:16px}}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__info-body {white-space:normal;max-width:100%}",
      designMedia.landscape+"{body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__details {grid-template-columns:repeat(12,minmax(0,1fr))}}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .nflx-descr-content {display:flow-root;width:100%;min-width:0;box-sizing:border-box;overflow-wrap:break-word}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__info-body {font-variant-numeric:tabular-nums}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .nflx-descr-facts-scroll {flex:none;width:100%;min-width:0;margin-top:auto;padding-top:calc(24 * var(--nflx-page-dp));border-top:0}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .nflx-descr-facts-scroll .scroll__content {padding:calc(12 * var(--nflx-page-dp)) calc(3 * var(--nflx-page-dp));box-sizing:border-box}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__details {display:flex;flex-flow:row nowrap;flex:none;align-items:stretch;gap:calc(16 * var(--nflx-page-dp));width:max-content;max-width:none;margin:0;padding:0;border:0}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__details > .full-descr__info {flex:0 0 auto;justify-content:flex-start;width:calc(230 * var(--nflx-page-dp));max-width:75vw;min-height:calc(96 * var(--nflx-page-dp));padding:calc(12 * var(--nflx-page-dp));border-radius:calc(6 * var(--nflx-page-dp));box-sizing:border-box;outline:2px solid transparent;outline-offset:0}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__info.focus,body.nflx--detail .nflx-native-root .nflx-detail-page--description .full-descr__info:focus-visible {outline-color:#fff;background:#242424}",
      "body.nflx--detail .nflx-native-root .nflx-detail-group {gap:calc(18 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-group > .nflx-detail-page {min-height:0;padding:0;flex:none;background:transparent!important}",
      "body.nflx--detail .nflx-native-root .nflx-detail-group > .nflx-detail-page .nflx-detail-section-owner,body.nflx--detail .nflx-native-root .nflx-detail-group .nflx-section-preview {display:none!important}",
      "body.nflx--detail .nflx-native-root .nflx-detail-group > .nflx-detail-page > .items-line__head {margin-bottom:calc(8 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-group .register {width:calc(180 * var(--nflx-page-dp));min-height:calc(100 * var(--nflx-page-dp));flex:none;border-radius:calc(8 * var(--nflx-page-dp));font-size:calc(14 * var(--nflx-page-dp));background:#1b1b1b}",
      "body.nflx--detail .nflx-native-root .nflx-detail-group .register.focus {outline:2px solid #fff;outline-offset:3px;background:#303030;color:var(--nflx-color-text,#fff)}",
      "body.nflx--detail .nflx-native-root .nflx-detail-group .register {min-width:0;box-sizing:border-box;padding:calc(16 * var(--nflx-page-dp));height:calc(110 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-group .register__name {max-width:none;min-width:0;white-space:normal;overflow:visible;font-size:calc(14 * var(--nflx-page-dp));line-height:1.35}",
      "body.nflx--detail .nflx-native-root .nflx-detail-group .register__chart {position:absolute;right:calc(12 * var(--nflx-page-dp));bottom:calc(16 * var(--nflx-page-dp));float:none;height:calc(36 * var(--nflx-page-dp));padding:0}",
      "body.nflx--detail .nflx-native-root .nflx-detail-group .register__chart > div {width:calc(3 * var(--nflx-page-dp));margin-left:calc(4 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-group .register__counter {font-size:calc(22 * var(--nflx-page-dp));margin-top:calc(12 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-group .register.focus::after {display:none}",
      "body.nflx--detail .nflx-native-root .nflx-detail-group--people > .nflx-detail-page--persons.nflx-group-lead .full-person {width:calc(240 * var(--nflx-page-dp));flex-direction:row;align-items:center;gap:calc(12 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-group--people > .nflx-detail-page--persons.nflx-group-lead .full-person__photo {width:calc(64 * var(--nflx-page-dp));height:calc(86 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-group--people > .nflx-detail-page--persons.nflx-group-lead .full-person__body {flex:1;padding:calc(6 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-group--people {gap:calc(12 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-group--people .full-person {width:calc(76 * var(--nflx-page-dp));font-size:calc(12 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-group--people > .nflx-detail-page--persons.nflx-group-lead .full-person__photo {height:calc(64 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--persons .full-person {width:calc(260 * var(--nflx-page-dp));display:flex;flex-direction:row;align-items:center;gap:calc(12 * var(--nflx-page-dp));padding:0;font-size:calc(12 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--persons .full-person__photo {flex:none;width:calc(64 * var(--nflx-page-dp));height:calc(86 * var(--nflx-page-dp));margin:0}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--persons .full-person__body {flex:1;min-width:0;padding:calc(8 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss > .items-line__body {margin-top:auto;margin-bottom:auto}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review,body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review-add {width:calc(270 * var(--nflx-page-dp));height:calc(230 * var(--nflx-page-dp));min-height:0;padding:calc(20 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review__text {display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:6;overflow:hidden;font-size:calc(16 * var(--nflx-page-dp));line-height:1.5}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review-add {display:flex;flex-direction:column;justify-content:center;align-items:center;gap:calc(14 * var(--nflx-page-dp));width:calc(190 * var(--nflx-page-dp));font-size:calc(14 * var(--nflx-page-dp));text-align:center}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review-add svg {position:static;width:calc(32 * var(--nflx-page-dp));height:calc(32 * var(--nflx-page-dp));transform:none}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review.focus::after,body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review-add.focus::after {display:none}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review-add {width:calc(100% - 2 * var(--nflx-page-inset));height:calc(64 * var(--nflx-page-dp));min-height:calc(64 * var(--nflx-page-dp));flex:none;margin:0 var(--nflx-page-inset) calc(20 * var(--nflx-page-dp));align-self:stretch;flex-direction:row;padding:calc(12 * var(--nflx-page-dp));gap:calc(10 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review {height:calc(210 * var(--nflx-page-dp))}",
      "body.nflx--detail .nflx-native-root .nflx-detail-page--discuss .full-review__text {-webkit-line-clamp:5}",
      "body.nflx--detail .nflx-native-root .nflx-comments-empty {padding:0 var(--nflx-page-inset);font-size:calc(16 * var(--nflx-page-dp));line-height:1.5;color:#b5b5b5}",
      "body.nflx--detail .nflx-native-root .nflx-comments-empty[hidden] {display:none!important}",
      "body.nflx--detail .nflx-native-root.nflx-fixed-art-ready {isolation:isolate}",
      "body.nflx--detail .nflx-native-root.nflx-fixed-art-ready > .nflx-detail-fixed-art {position:absolute;top:calc(-1 * var(--nflx-detail-top-inset,0px));left:0;right:0;height:var(--nflx-detail-hero-height,100vh);overflow:hidden;background:var(--nflx-color-bg,#000);pointer-events:none;z-index:var(--nflx-layer-art);isolation:isolate;opacity:var(--nflx-art-visible,1)}",
      "body.nflx--detail .nflx-native-root.nflx-fixed-art-ready > .nflx-detail-fixed-art > img {position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%;max-width:none;object-fit:cover;object-position:top right;display:block;z-index:var(--nflx-layer-art);filter:none;transform:none;animation:none}",
      "body.nflx--detail .nflx-native-root.nflx-fixed-art-ready > .nflx-detail-fixed-art.nflx-fixed-art--poster > img {object-fit:contain;object-position:top right}",
      designMedia.phone+"{body.nflx--detail .nflx-native-root.nflx-fixed-art-ready > .nflx-detail-fixed-art > img {object-position:center top}}",
      "body.nflx--detail .nflx-native-root.nflx-fixed-art-ready .full-descr {background:transparent!important}",
      "body.nflx--detail .nflx-native-root.nflx-fixed-art-ready .full-start-new.nflx-main-detail-hero {background:transparent!important;isolation:isolate}",
      "body.nflx--detail .nflx-native-root.nflx-fixed-art-ready .full-start-new.nflx-main-detail-hero::after {display:none!important}",
      "body.nflx--detail .nflx-native-root.nflx-fixed-art-ready .full-start-new.nflx-main-detail-hero > .nflx-hero-gradient {position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;z-index:var(--nflx-layer-scrim);background:linear-gradient(to bottom,transparent 0%,transparent 38%,rgba(0,0,0,.35) 58%,rgba(0,0,0,.68) 78%,var(--nflx-detail-dim,rgba(0,0,0,.90)) 100%)}",
      "body.nflx--detail .nflx-native-root.nflx-fixed-art-ready .full-start-new.nflx-main-detail-hero > .nflx-hero-gradient > div {position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;background:linear-gradient(to right,#000 0%,rgba(0,0,0,.92) 23%,rgba(0,0,0,.48) 56%,transparent 100%);mask-image:linear-gradient(to bottom,#000 0%,#000 55%,transparent 100%);-webkit-mask-image:linear-gradient(to bottom,#000 0%,#000 55%,transparent 100%)}",
      designMedia.phone+"{body.nflx--detail .nflx-native-root.nflx-fixed-art-ready .full-start-new.nflx-main-detail-hero > .nflx-hero-gradient {background:linear-gradient(to bottom,transparent 0%,transparent 24%,rgba(0,0,0,.55) 60%,var(--nflx-detail-dim,rgba(0,0,0,.90)) 100%)}body.nflx--detail .nflx-native-root.nflx-fixed-art-ready .full-start-new.nflx-main-detail-hero > .nflx-hero-gradient > div {background:none}}",
      "body.nflx--detail .nflx-native-root.nflx-fixed-art-ready > .activity__body {position:relative;z-index:var(--nflx-layer-scrim);background:transparent!important}",
      "body.nflx--detail .nflx-native-root.nflx-fixed-art-ready > .activity__loader {z-index:var(--nflx-layer-content)}",
      "body.nflx--detail .nflx-native-root.nflx-fixed-art-ready.activity--load > .nflx-detail-fixed-art,body.nflx--detail .nflx-native-root.nflx-fixed-art-ready.nflx-detail-preparing > .nflx-detail-fixed-art {visibility:hidden}",
      "body.nflx--detail .nflx-native-root.nflx-fixed-art-ready .nflx-detail-scroll.nflx-detail-under-head,body.nflx--detail .nflx-native-root.nflx-fixed-art-ready .nflx-detail-scroll > .scroll__content,body.nflx--detail .nflx-native-root.nflx-fixed-art-ready .nflx-detail-scroll > .scroll__content > .scroll__body {background:transparent!important}",
      "body.nflx--detail .nflx-native-root.nflx-fixed-art-ready .nflx-detail-page:not(.nflx-related-scope):not(.nflx-detail-page--cards) {background:var(--nflx-detail-dim,rgba(0,0,0,.90))!important}",
      "body.nflx--detail .nflx-native-root.nflx-fixed-art-ready .nflx-detail-group > .nflx-detail-page {background:transparent!important}",
      "body.nflx--detail .nflx-native-root .nflx-detail-scroll.nflx-detail-under-head {position:relative;top:calc(-1 * var(--nflx-detail-top-inset,0px));height:calc(100% + var(--nflx-detail-top-inset,0px))!important;max-height:none;overscroll-behavior-y:contain;background:var(--nflx-color-bg,#000);isolation:isolate}",
      "body.nflx--detail .nflx-native-root .nflx-detail-scroll.nflx-detail-under-head > .scroll__content {padding-top:0}",
      "body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero {min-height:var(--nflx-detail-hero-height,calc(100vh - 4em));overflow:visible}",
      "body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero > .nflx-detail-banner {position:absolute;inset:0;width:100%;height:100%;max-width:none;max-height:none;object-fit:cover;object-position:top right;filter:none;backdrop-filter:none;transform:none;transition:none;animation:none}",
      "body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero > .nflx-detail-banner--poster {object-fit:contain;object-position:top right}",
      "body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero > .nflx-detail-reactions.nflx-reactions-ready {top:calc(var(--nflx-detail-top-inset,0px) + 20 * var(--nflx-detail-dp))}",
      designMedia.phone+"{body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero {min-height:0}body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero > .nflx-detail-banner {inset:0 0 auto;height:calc(56.25vw + var(--nflx-detail-top-inset,0px));aspect-ratio:auto;object-position:top center}body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero::after {height:calc(56.25vw + var(--nflx-detail-top-inset,0px))}body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__body {padding-top:calc(35vw + var(--nflx-detail-top-inset,0px))}body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero > .nflx-detail-reactions.nflx-reactions-ready {top:auto}}",
      "@media(max-width:1000px) and (max-height:500px) and (orientation:landscape){body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero {min-height:0}body.nflx--detail .nflx-native-root .nflx-main-detail-hero .full-start-new__body {padding-top:calc(22px + var(--nflx-detail-top-inset,0px))}body.nflx--detail .nflx-native-root .full-start-new.nflx-main-detail-hero > .nflx-detail-reactions.nflx-reactions-ready {top:auto}}"
    ];
  }
  function styleShellLayers(){
    return [
      "body.nflx-unified-shell .head {position:fixed;top:0;left:0;right:0;width:100%;z-index:var(--nflx-layer-header);isolation:isolate;background:transparent!important;background-color:transparent!important;box-shadow:none!important;border-bottom:0!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}",
      "body.nflx-unified-shell .head::before {content:'';position:absolute;inset:0 0 calc(-1.6em) 0;z-index:var(--nflx-layer-underlay);pointer-events:none;background:linear-gradient(to bottom,rgba(0,0,0,.92) 0%,rgba(0,0,0,.62) 38%,rgba(0,0,0,.22) 70%,rgba(0,0,0,0) 100%)}",
      "body.nflx-unified-shell .head > .head__body {position:relative;background:transparent!important;background-color:transparent!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}",
      "body.nflx-unified-shell .activitys__slides > .activity {transition:none!important}",
      "body.nflx-unified-shell .activitys__slides > .activity:not(.activity--active) {visibility:hidden!important;opacity:0!important;pointer-events:none!important}",
      "body.nflx-unified-shell .activitys__slides > .activity.activity--active {visibility:visible}",
      "body.nflx-unified-shell .activity.nflx-detail-preparing .activity__body {opacity:0!important;pointer-events:none;transition:none!important}",
      "body.nflx-unified-shell,body.nflx-unified-shell #app {background:var(--nflx-color-bg,#000)!important}",
      "body.nflx-unified-shell #app > .background {display:none!important}",
      "body.nflx-unified-shell .activitys__slides > .activity {background:transparent}",
      "body.nflx-unified-shell .settings__content,body.nflx-unified-shell .modal__content,body.nflx-unified-shell .selectbox__content {background-color:#000!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}"
    ];
  }
  function styleFeedFinal(){
    return [
      "/* Use the same logical resolution model for the TV/desktop feed. */",
      "body.nflx--feed .feed.nflx-feed:not(.nflx-feed--mobile) {width:100%;max-width:none;font-size:calc(11.4 * var(--nflx-feed-dp))}",
      ".nflx-feed:not(.nflx-feed--mobile) > .scroll,.nflx-feed:not(.nflx-feed--mobile) > .scroll > .scroll__content,.nflx-feed:not(.nflx-feed--mobile) > .scroll > .scroll__content > .scroll__body {width:100%;max-width:none}",
      ".nflx-feed:not(.nflx-feed--mobile) .feed-item.nflx-feed-hero {width:100%;max-width:none}",
      ".nflx-feed:not(.nflx-feed--mobile) .nflx-feed-meta {width:65%;max-width:48em}",
      ".nflx-feed:not(.nflx-feed--mobile) .nflx-feed-meta.nflx-feed-meta--poster {width:76%;max-width:60em;grid-template-columns:clamp(7em,11vw,12em) minmax(0,1fr)}",
      ".nflx-feed:not(.nflx-feed--mobile) .nflx-feed-meta .feed-item__buttons .simple-button {min-height:calc(24 * var(--nflx-feed-dp))}",
      ".nflx-feed:not(.nflx-feed--mobile) .nflx-feed-nav button {min-width:calc(22 * var(--nflx-feed-dp));min-height:calc(22 * var(--nflx-feed-dp))}"
    ];
  }
  function styleAccessibility(){
    return [
      "@media (prefers-reduced-motion:reduce) {",
      "  .nflx-btn { transition:none; }",
      "}"
    ];
  }
  function registerTemplates() {
    var catalogRules=styleCatalog();
    Lampa.Template.add("nflx_error", "<div class=\"nflx-error\"><div class=\"nflx-error__text\">" + tr("nflx_err_reach") + "</div><div class=\"nflx-error__url\"></div><div class=\"selector nflx-btn nflx-error__btn\">" + tr("nflx_retry") + "</div></div>"), Lampa.Template.add("nflx_style", "<style>" + catalogScopedStyles([].concat(
      styleShell(),
      styleDetailBase(),
      styleFeed(),
      catalogRules,
      styleDetailSections(),
      styleSeasons(),
      stylePerson(),
      styleLibrary(),
      styleTorrents(),
      styleCalendar(),
      styleEditorialSocial(),
      styleDetailRelatedReader(),
      styleShellLayers(),
      styleFeedFinal(),
      styleAccessibility()
    ),catalogRules).join("\n") + "</style>");
  }
  function addHeaderNavigation() {
    var cZ = function (d2, d3) {
        var d4 = $("<div class=\"head__action selector nflx-headnav\"><svg width=\"100%\" height=\"100%\"><use xlink:href=\"#sprite-" + d2 + "\"></use></svg></div>");
        return d4.on("hover:enter", d3), d4;
      },
      d0 = cZ("backward", function () {
        Lampa.Controller.back();
      }),
      d1 = cZ("home", function () {
        Lampa.Activity.push({
          url: "",
          title: Lampa.Lang.translate("title_main") + " - " + Lampa.Storage.field("source").toUpperCase(),
          component: "main",
          source: Lampa.Storage.field("source")
        });
      });
    Lampa.Head.render().find(".head__menu-icon").after(d0, d1);
  }
  // Keep the real full component, DOM nodes, lifecycle and addon handlers intact.
  function detailReleaseLabel(movie) {
    var date=String(movie.release_date || movie.first_air_date || "");
    if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return date;
    return date.slice(8,10)+"."+date.slice(5,7)+"."+date.slice(0,4);
  }
  // Move the existing live counters, not a clone. The native reaction
  // component still resolves them through its full-start root on every vote.
  function dockNativeReactions(section) {
    if(!section)return;
    var reactions=section.querySelector(".full-start-new__reactions");
    if(!reactions || reactions.classList.contains("nflx-detail-reactions"))return;
    reactions.classList.add("nflx-detail-reactions");
    function refresh(){
      var hasVotes=!!reactions.querySelector(".reaction");
      reactions.classList.toggle("nflx-reactions-ready",hasVotes);
      reactions.hidden=!hasVotes;
      if(hasVotes && Lampa.Lang && Lampa.Lang.translate)reactions.setAttribute("aria-label",Lampa.Lang.translate("title_reactions"));
    }
    section.appendChild(reactions);
    refresh();
    // Lampa redraws the children after each vote; only observe child changes.
    if(typeof MutationObserver==="function"){
      var observer=new MutationObserver(refresh);
      observer.observe(reactions,{childList:true,subtree:true});
    }
  }
  // Preserve the native Description controller and its existing text selector.
  // Expanding never replaces the focused element or adds a competing selector.
  function descriptionFocusTarget(root,text,last) {
    // Native last may point to a tag moved into the hero, or a child of
    // a selector. A row controller must never focus outside its own row.
    var target=last && (last.nodeType===1 ? last : last[0]);
    if(target && root.contains(target)) {
      var selector=target.closest(".selector");
      if(selector && root.contains(selector) && !selector.hidden && !selector.classList.contains("hide") && selector.offsetParent!==null)return selector;
    }
    return text;
  }
  function descriptionOverflows(text) {
    return !!text && text.clientHeight>0 && text.scrollHeight>text.clientHeight+2;
  }
  function descriptionMovie(event,item) {
    var link=event && event.link;
    return event && event.data && event.data.movie ||
      link && link.props && typeof link.props.get==="function" && link.props.get("movie") ||
      item && item.card || item && item.data && item.data.movie ||
      link && link.object && link.object.card || null;
  }
  function descriptionFactPlan(values,maxColumns) {
    var count=values.length;
    if(!count)return [];
    var capacity=Math.max(1,Math.min(maxColumns,count,count<=4?2:count<=9?3:4));
    var rows=Math.ceil(count/capacity),base=Math.floor(count/rows),extra=count%rows;
    var plan=[],offset=0;
    for(var row=0;row<rows;row++){
      var size=base+(row<extra?1:0),minSpan=Math.max(1,Math.floor(12/size)-1);
      var spans=Array(size).fill(minSpan),remaining=12-minSpan*size;
      var weights=values.slice(offset,offset+size).map(function(value){return 1+Math.min(3,String(value||"").length/40);});
      while(remaining>0){
        var best=0;
        for(var i=1;i<size;i++)if(weights[i]/spans[i]>weights[best]/spans[best])best=i;
        spans[best]++;remaining--;
      }
      spans.forEach(function(span,index){plan.push({index:offset+index,row:row,span:span});});
      offset+=size;
    }
    return plan;
  }
  function descriptionHeightBudget(available,natural,metadata,line,gap,count) {
    line=Math.max(1,line||24);
    available=Math.max(line,available||0);
    var reserve=count?Math.max(metadata,Math.min(available*.44,line*(count<=4?4:6))):0;
    var limit=Math.max(line*2,available-reserve-gap);
    return Math.max(Math.min(natural,line),Math.min(natural,limit));
  }
  function installDescriptionExpansion(item,movie) {
    var root=item && typeof item.render==="function" && item.render(true);
    var text=root && root.querySelector(".full-descr__text");
    if(!text)return;
    if(movie)root.nflxDescriptionMovie=movie;
    if(text.nflxExpansionInstalled)return;
    text.nflxExpansionInstalled=true;
    text.classList.add("selector","nflx-expandable-descr");
    var hint=document.createElement("div"),key=document.createElement("span"),caption=document.createElement("span");
    hint.className="nflx-descr-hint";hint.hidden=true;
    key.className="nflx-descr-hint__key";key.textContent="OK";
    caption.textContent=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0?"Читать полностью":"Read more";
    hint.appendChild(key);hint.appendChild(caption);text.insertAdjacentElement("afterend",hint);
    var details=root.querySelector(".full-descr__details"),factsScroll=null,lastFact=null;
    if(details && Lampa.Scroll){
      factsScroll=new Lampa.Scroll({horizontal:true,mask:false,nopadding:true,scroll_by_item:true});
      var factsPort=factsScroll.render(true);
      factsPort.classList.add("nflx-descr-facts-scroll");
      details.parentNode.insertBefore(factsPort,details);
      factsScroll.append(details);
      $(details).on("hover:focus.nflxDescription hover:hover.nflxDescription hover:touch.nflxDescription", ".nflx-descr-fact",function(){lastFact=this;item.last=this;factsScroll.update(this);});
    }
    function focusDescription(target){
      if(!target)return;
      item.last=target;Lampa.Controller.collectionFocus(target,root);
      if(details && details.contains(target)){lastFact=target;if(factsScroll)factsScroll.update(target);}
    }
    function facts(){return details?Array.from(details.querySelectorAll(".nflx-descr-fact.selector")):[];}
    var frame=null,disposed=false,opened=false;
    // The native template appends two empty breaks. They must not count
    // towards the measured overflow of a short synopsis.
    while(text.lastChild && ((text.lastChild.nodeType===1 && text.lastChild.tagName==="BR") ||
      (text.lastChild.nodeType===3 && !text.lastChild.textContent.trim())))text.removeChild(text.lastChild);
    var reading=document.createElement("div");reading.className="nflx-descr-content";
    while(text.firstChild)reading.appendChild(text.firstChild);
    text.appendChild(reading);
    var layoutKey="";
    function arrange(){
      var details=root.querySelector(".full-descr__details"),head=root.querySelector(".items-line__head");
      var nodes=details?Array.from(details.children).filter(function(node){return node.classList.contains("full-descr__info")&&!node.hidden&&!node.classList.contains("hide");}):[];
      var width=text.clientWidth,rootStyle=window.getComputedStyle(root);
      var page=parseFloat(rootStyle.getPropertyValue("--nflx-detail-hero-height"))||window.innerHeight;
      var ds=details&&window.getComputedStyle(details),hs=head&&window.getComputedStyle(head),hintStyle=window.getComputedStyle(hint);
      function px(style,key){return style?parseFloat(style[key])||0:0;}
      var meta=details?details.getBoundingClientRect().height:0;
      var gap=px(ds,"paddingTop")+px(ds,"marginTop")+px(ds,"borderTopWidth")+hint.offsetHeight+px(hintStyle,"marginTop");
      if(!nodes.length)gap=hint.offsetHeight+px(hintStyle,"marginTop");
      var available=page-px(rootStyle,"paddingTop")-px(rootStyle,"paddingBottom")-(head?head.offsetHeight:0)-px(hs,"marginBottom");
      var line=parseFloat(window.getComputedStyle(text).lineHeight)||24;
      var natural=Math.max(line,reading.getBoundingClientRect().height);
      var height=Math.max(1,Math.ceil(descriptionHeightBudget(available,natural,meta,line,gap,nodes.length)));
      var key=[width,page,height,nodes.length].join(":");
      if(key!==layoutKey){
        layoutKey=key;text.style.setProperty("--nflx-description-height",height+"px");
      }
    }
    function refresh(){
      if(disposed || !text.isConnected || !text.clientWidth)return;
      arrange();
      var clipped=descriptionOverflows(text);
      text.classList.toggle("nflx-descr-clipped",clipped);
      hint.hidden=!clipped;
      if(clipped){text.setAttribute("role","button");text.setAttribute("aria-haspopup","dialog");}
      else{text.removeAttribute("role");text.removeAttribute("aria-haspopup");}
    }
    function schedule(){if(!disposed && frame===null)frame=requestAnimationFrame(function(){frame=null;refresh();});}
    function open(){
      if(disposed || opened || !descriptionOverflows(text) || !Lampa.Modal || !Lampa.Modal.open)return;
      var data=root.nflxDescriptionMovie || item.card || item.data && item.data.movie || {};
      // Copy the text already shown by the authorized native card. No
      // HTML injection or new network request. No selectors in the modal:
      // Lampa's own Modal.roll scrolls the content using DPAD up/down.
      var content=document.createElement("div");content.className="nflx-description-modal";
      content.textContent=String(text.innerText || text.textContent || "").trim();
      var sourceStyle=window.getComputedStyle(text);
      content.style.setProperty("--nflx-reader-font",sourceStyle.fontSize);
      content.style.setProperty("--nflx-reader-line",sourceStyle.lineHeight);
      var controller=Lampa.Controller && Lampa.Controller.enabled && Lampa.Controller.enabled().name || "full_descr";
      opened=true;
      try{Lampa.Modal.open({
        title:String(data.title || data.name || (String(Lampa.Storage.get("language","ru")).indexOf("ru")===0?"Подробно":"Details")),
        html:$(content),size:"full",scroll:{mask:false},
        onBack:function(){
          Lampa.Modal.close();opened=false;
          if(!disposed && root.isConnected){item.last=text;Lampa.Controller.toggle(controller);}
        }
      });
        var modal=Lampa.Modal.render && Lampa.Modal.render(),modalNode=modal && (modal.nodeType===1?modal:modal[0]);
        if(modalNode){
          modalNode.classList.add("nflx-description-reader");
          var modalHead=modalNode.querySelector(".modal__head"),title=modalHead && modalHead.querySelector(".modal__title");
          if(title){
            var sub=document.createElement("div");sub.className="nflx-reader-subtitle";
            sub.textContent=String(Lampa.Storage.get("language","ru")).indexOf("ru")===0?"Подробно":"Details";
            title.insertAdjacentElement("afterend",sub);
          }
          // Native max() runs before our reader skin is applied. Recompute
          // only this modal's scroll area using its actual final geometry.
          var scrollContent=modalNode.querySelector(".modal__body .scroll__content");
          if(scrollContent){
            var available=Math.max(1,window.innerHeight-scrollContent.getBoundingClientRect().top);
            scrollContent.style.maxHeight=Math.floor(available)+"px";
          }
        }
      }catch(error){opened=false;throw error;}
    }
    $(text).on("hover:enter.nflxDescription",open);
    $(text).on("hover:focus.nflxDescription",function(){item.last=text;schedule();});
    var observer=typeof ResizeObserver==="function"?new ResizeObserver(schedule):null;
    if(observer){observer.observe(text);observer.observe(reading);observer.observe(root);var header=root.querySelector(".items-line__head"),details=root.querySelector(".full-descr__details");if(header)observer.observe(header);if(details)observer.observe(details);}
    root.nflxDescriptionRefresh=schedule;
    window.addEventListener("resize",schedule);
    if(typeof item.use==="function")item.use({
      onController:function(controller){
        if(!controller || typeof controller.toggle!=="function")return;
        var nativeToggle=controller.toggle;
        controller.toggle=function(){
          item.last=descriptionFocusTarget(root,text,item.last);refresh();
          return nativeToggle.apply(this,arguments);
        };
        ["left","right","up","down"].forEach(function(direction){
          var nativeMove=controller[direction];
          controller[direction]=function(){
            var list=facts(),active=root.querySelector(".focus"),index=list.indexOf(active);
            if(index>=0){
              if(direction==="up")return focusDescription(text);
              if(direction==="left" || direction==="right")return focusDescription(list[index+(direction==="right"?1:-1)] || active);
              if(direction==="down")return item.emit("down");
            }
            if(active===text && direction==="down" && list.length)return focusDescription(list.indexOf(lastFact)>=0?lastFact:list[0]);
            if(nativeMove)return nativeMove.apply(this,arguments);
          };
        });
      },
      onToggle:function(){opened=false;schedule();},
      onDestroy:function(){
        disposed=true;if(frame!==null)cancelAnimationFrame(frame);
        if(observer)observer.disconnect();
        window.removeEventListener("resize",schedule);
        $(text).off(".nflxDescription");delete root.nflxDescriptionRefresh;
        if(details)$(details).off(".nflxDescription");
        if(factsScroll)factsScroll.destroy();
      }
    });
    schedule();
  }
  // Each native row is a viewport-sized section. Keep its own controller,
  // horizontal Scroll, item instances and original enter callbacks.
  function detailSectionPreviewData(kind,data) {
    if(!data || data.adult || data.blocked || data.lgbt)return null;
    var parts=[],title="",text="",path="";
    if(kind==="cards"){
      title=String(data.title || data.name || "");
      if(!title)return null;
      var date=String(data.release_date || data.first_air_date || "");
      if(/^\d{4}/.test(date))parts.push(date.slice(0,4));
      var rating=Number(data.vote_average);
      if(isFinite(rating)&&rating>0)parts.push("TMDB "+rating.toFixed(1));
      text=String(data.overview || "");path=data.backdrop_path || "";
    }else if(kind==="episodes"){
      if(data.episode_number==null)return null;
      var ru=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;
      title=String(data.name || (ru?"Серия ":"Episode ")+data.episode_number);
      if(data.season_number!=null)parts.push((ru?"Сезон ":"Season ")+data.season_number);
      parts.push((ru?"Серия ":"Episode ")+data.episode_number);
      if(data.air_date)parts.push(String(data.air_date));
      if(Number(data.runtime)>0)parts.push(data.runtime+(ru?" мин":" min"));
      text=String(data.overview || "");path=data.still_path || "";
    }else if(kind==="persons"){
      title=String(data.name || "");if(!title)return null;
      if(data.character)parts.push(String(data.character));
      if(data.job)parts.push(String(data.job));
      path=data.profile_path || "";
    }else if(kind==="discuss"){
      text=String(data.text || data.comment || "").trim();
      if(!text)return null;
      title=String(data.email || data.author || (String(Lampa.Storage.get("language","ru")).indexOf("ru")===0?"Комментарий":"Comment"));
      if(data.liked!=null)parts.push((Number(data.liked)>0?"+":"")+String(data.liked));
    }else return null;
    return {title:title,meta:parts.join(" · "),text:text,path:path};
  }
  // Context belongs to the original full activity, never the focused card.
  function relatedOwnerTitle(event) {
    var link=event && event.link, movie=null;
    if(link && link.props && typeof link.props.get==="function")movie=link.props.get("movie");
    if(!movie && link && link.object)movie=link.object.card;
    return String(movie && (movie.title || movie.name || movie.original_title || movie.original_name) || "").trim();
  }
  function detailSectionLabel(root,heading) {
    var nativeLabel=heading && heading.textContent.trim();
    if(nativeLabel)return nativeLabel;
    var labels=[
      ["description","full_detail","Подробно","Details"],
      ["metadata_chart","title_metadata","Метаданные","Metadata"],
      ["metadata_tags","title_moods","Настроение","Mood"],
      ["episodes","full_series_release","Серии","Episodes"],
      ["persons","title_actors","Актёры","Cast"],
      ["discuss","title_comments","Комментарии","Comments"]
    ];
    var ru=String(Lampa.Storage.get("language","ru")).indexOf("ru")===0;
    for(var i=0;i<labels.length;i++){
      var row=labels[i];
      if(root.classList.contains("nflx-detail-page--"+row[0])){
        var translated=Lampa.Lang && Lampa.Lang.translate(row[1]);
        return translated && translated!==row[1]?translated:row[ru?2:3];
      }
    }
    return "";
  }
  function decorateDetailSectionHeading(root,owner) {
    if(!root || !owner || root.classList.contains("nflx-related-scope"))return;
    var head=root.querySelector(".items-line__head"),heading=head && head.querySelector(".items-line__title");
    if(!head || !heading)return;
    var current=head.querySelector(".nflx-detail-section-owner");
    if(current){current.textContent=owner;current.title=owner;return;}
    // Save the native title as plain text BEFORE any DOM changes. Keep
    // the native title node itself as the visible second line.
    var label=detailSectionLabel(root,heading);
    if(!label)return;
    var name=document.createElement("div"),stack=document.createElement("div");
    name.className="nflx-detail-section-owner";name.textContent=owner;name.title=owner;
    stack.className="nflx-detail-section-heading";
    heading.textContent=label;
    heading.classList.add("nflx-detail-section-label");
    head.insertBefore(stack,heading);
    stack.appendChild(name);
    stack.appendChild(heading);
  }
  function decorateRelatedHeading(root,owner) {
    if(!root || !owner)return;
    var heading=root.querySelector(".items-line__head .items-line__title");
    if(!heading)return;
    var current=heading.querySelector(".nflx-related-owner");
    if(current){current.textContent=owner;current.title=owner;return;}
    var label=heading.textContent.trim();
    if(!label)return;
    var name=document.createElement("span"),separator=document.createElement("span"),section=document.createElement("span");
    name.className="nflx-related-owner";name.textContent=owner;name.title=owner;
    separator.className="nflx-related-separator";separator.textContent="/";separator.setAttribute("aria-hidden","true");
    section.className="nflx-related-label";section.textContent=label;
    heading.classList.add("nflx-related-heading");
    heading.replaceChildren(name,separator,section);
  }
  function installRelatedCatalog(root,item,event) {
    decorateRelatedHeading(root,relatedOwnerTitle(event));
    var source=event.data && event.data.source || event.link && event.link.object && event.link.object.source || "";
    attachCatalogHero(item,{source:source,detail:event.link && event.link.object},"related",true);
  }
  function descriptionFactNames(values) {
    if(typeof values==="string")return values.trim();
    if(!Array.isArray(values))return "";
    return values.map(function(value){return typeof value==="string"?value:value && (value.name || value.title) || "";}).map(function(value){return String(value).trim();}).filter(Boolean).filter(function(value,i,list){return list.indexOf(value)===i;}).join(", ");
  }
  function descriptionFacts(data,ru,services) {
    var facts=[];
    function add(id,label,value){
      if(value===null || value===undefined || String(value).trim()==="")return;
      facts.push({id:id,label:label,value:String(value)});
    }
    function positive(n){n=Number(n);return isFinite(n)&&n>0?n:null;}
    function names(values){return descriptionFactNames(values);}
    function money(n){return formatDetailBudget(n);}
    var countries="";
    try{countries=services.countries?names(services.countries(data)):"";}catch(error){}
    if(!countries)countries=names(data.production_countries || data.countries || data.origin_country);
    var genres=names(data.genres || data.genre);
    if(!genres && Array.isArray(data.genre_ids))try{genres=services.genres?names(services.genres(data)):"";}catch(error){}
    var original=data.original_title || data.original_name || data.originalTitle || data.originalName;
    add("original",ru?"Оригинальное название":"Original title",original);
    add("release",ru?"Дата релиза":"Release date",services.date(data));
    add("countries",ru?"Страны":"Countries",countries);
    add("genres",ru?"Жанры":"Genres",genres);
    add("production",ru?"Производство":"Production",names(data.production_companies || data.productionCompanies || data.companies));
    add("budget",ru?"Бюджет":"Budget",money(data.budget));
    add("revenue",ru?"Мировые сборы":"Revenue",money(data.revenue));
    var runtime=positive(data.runtime) || positive(Array.isArray(data.episode_run_time)&&data.episode_run_time[0]);
    if(runtime)add("runtime",ru?"Продолжительность":"Runtime",runtime+(ru?" мин":" min"));
    add("seasons",ru?"Сезоны":"Seasons",positive(data.number_of_seasons));
    add("episodes",ru?"Серии":"Episodes",positive(data.number_of_episodes));
    add("language",ru?"Язык оригинала":"Original language",data.original_language?services.language(data.original_language):"");
    add("spoken",ru?"Языки":"Spoken languages",names(data.spoken_languages));
    add("networks",ru?"Телеканалы / платформы":"Networks",names(data.networks));
    add("creators",ru?"Создатели":"Created by",names(data.created_by));
    if(data.status)add("status",ru?"Статус":"Status",services.status(data.status));
    var pg="";try{pg=services.pg?services.pg(data):"";}catch(error){}
    add("certification",ru?"Возрастной рейтинг":"Age rating",pg);
    var ratings=[["TMDB",data.vote_average],["IMDb",data.imdb_rating],[ru?"Кинопоиск":"Kinopoisk",data.kp_rating]].filter(function(pair){return positive(pair[1])!==null;}).map(function(pair){return pair[0]+" "+Math.min(10,Number(pair[1])).toFixed(1);});
    add("ratings",ru?"Рейтинги":"Ratings",ratings.join(" · "));
    return facts;
  }
  function enrichDescriptionDetails(item,root,movie) {
    var data=movie || root.nflxDescriptionMovie || item.card || item.data && item.data.movie;
    var details=root.querySelector(".full-descr__details");
    if(!data || !details || data.adult)return;
    root.nflxDescriptionMovie=data;
    var ru=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;
    var tmdb=Lampa.Api && Lampa.Api.sources && Lampa.Api.sources.tmdb;
    function translated(key,fallback){
      try{var value=Lampa.Lang && Lampa.Lang.translate(key);if(value && value!==key)return value;}catch(error){}
      return fallback;
    }
    var facts=descriptionFacts(data,ru,{
      date:detailReleaseLabel,
      countries:function(movie){return tmdb && tmdb.parseCountries?tmdb.parseCountries(movie):[];},
      genres:function(movie){return tmdb && tmdb.getGenresNameFromIds?tmdb.getGenresNameFromIds(catalogMediaType(movie),movie.genre_ids):[];},
      pg:function(movie){return tmdb && tmdb.parsePG?tmdb.parsePG(movie):"";},
      status:function(status){return translated("tv_status_"+String(status).toLowerCase().replace(/ /g,"_"),status);},
      language:function(code){try{if(typeof Intl.DisplayNames==="function")return new Intl.DisplayNames([ru?"ru":"en"],{type:"language"}).of(code)||code;}catch(error){}return code;}
    });
    // Preserve native date/country/budget nodes and use their values if a
    // provider does not supply enough structured data. Never invent values.
    var nativeNodes={
      release:details.querySelector(".full-descr__info:not(.full--budget):not(.full--countries):not(.nflx-descr-fact)"),
      countries:details.querySelector(".full--countries"),
      budget:details.querySelector(".full--budget")
    };
    var keep=new Set();
    facts.forEach(function(fact){
      var box=details.querySelector('[data-nflx-fact="'+fact.id+'"]') || nativeNodes[fact.id];
      if(!box){
        box=document.createElement("div");var name=document.createElement("div"),value=document.createElement("div");
        box.className="full-descr__info";name.className="full-descr__info-name";value.className="full-descr__info-body";box.appendChild(name);box.appendChild(value);
      }
      box.classList.add("nflx-descr-fact","selector");
      box.setAttribute("role","group");box.setAttribute("tabindex","0");
      box.setAttribute("data-nflx-fact",fact.id);
      var name=box.querySelector(".full-descr__info-name"),value=box.querySelector(".full-descr__info-body");
      if(name&&value){name.textContent=fact.label;value.textContent=fact.value;}
      keep.add(box);details.appendChild(box);
    });
    Array.from(details.querySelectorAll(".nflx-descr-fact")).forEach(function(box){if(!keep.has(box))box.remove();});
    // Native placeholders with no actual information do not consume space.
    Object.keys(nativeNodes).forEach(function(key){var node=nativeNodes[key];if(node && !keep.has(node))node.remove();});
    if(root.nflxDescriptionRefresh)root.nflxDescriptionRefresh();
  }
  // The upstream full component owns the list of rows, including all
  // availability, profile, provider and content restrictions. Do not
  // reconstruct that list or let fullscreen geometry starve its lazy build.
  function groupNativeDetailRows(link) {
    function group(name,classes,label){
      var items=link.items.filter(function(item){var el=nativeDetailItemNode(item);return el && classes.some(function(c){return el.classList.contains(c);});});
      if(items.length<2)return;
      var first=nativeDetailItemNode(items[0]);
      if(first.closest(".nflx-detail-group"))return;
      var section=document.createElement("section");
      section.className="nflx-detail-page nflx-detail-group nflx-detail-group--"+name;
      var heading=first.querySelector(".items-line__head");
      if(heading){var title=heading.cloneNode(true),caption=title.querySelector(".nflx-detail-section-label");if(caption)caption.textContent=label;section.appendChild(title);}
      first.parentNode.insertBefore(section,first);
      items.forEach(function(item,index){
        var el=nativeDetailItemNode(item);if(index===0)el.classList.add("nflx-group-lead");section.appendChild(el);
        // Retain every native row/controller. Only the vertical destination
        // is shared; up/down still visits each subtitle in order.
        item.use({onToggle:function(){link.scroll.update(section);}});
      });
    }
    var ru=String(Lampa.Storage.get("language","ru")).indexOf("ru")===0;
    group("metadata",["nflx-detail-page--metadata_chart","nflx-detail-page--metadata_tags"],ru?"Метаданные и настроения":"Metadata and moods");
    group("people",["nflx-detail-page--persons"],ru?"Создатели и актёры":"Crew and cast");
  }
  function ensureNativeDetailRows(link) {
    if(!link || link.destroyed || link.nflxEnsuringRows || !Array.isArray(link.rows) || !Array.isArray(link.items) || typeof link.emit!=="function")return null;
    var expected=link.rows.length,previous=link.view,port=link.scroll && link.scroll.render(true);
    if(!port || !port.isConnected)return null;
    link.nflxEnsuringRows=true;
    try{
      if(link.items.length<expected){
        // Native onScroll creates and appends exactly rows.slice(items.length,
        // size). Temporarily expand the window without replacing any data,
        // constructors, focus, scroll controller or TV mode.
        link.view=Math.max(Number(previous)||0,expected);
        var position=link.scroll && typeof link.scroll.position==="function"?Math.abs(Number(link.scroll.position())||0):0;
        link.emit("scroll",position);
      }
    }catch(error){
      console.warn("Netflix native full row creation",error);
      // A failure in a native or third-party callback must not leave the
      // successfully created rows trapped in a detached fragment.
      if(link.fragment && link.fragment.nodeType===11 && link.fragment.childNodes.length && link.scroll && typeof link.scroll.append==="function"){
        try{link.scroll.append(link.fragment);}catch(appendError){console.warn("Netflix native row append",appendError);}
      }
    }finally{
      link.view=previous;
      link.nflxEnsuringRows=false;
    }
    groupNativeDetailRows(link);
    var body=link.scroll && typeof link.scroll.body==="function"?link.scroll.body(true):port;
    var attached=link.items.filter(function(item){var el=nativeDetailItemNode(item);return el && body && body.contains(el);}).length;
    var report={expected:expected,created:link.items.length,attached:attached,sections:link.rows.map(function(row){return Array.isArray(row)?{type:row[0],title:row[1] && row[1].title || ""}:{type:row,title:""};})};
    link.nflxRowsReport=report;
    if(attached!==expected || report.created!==expected)console.warn("Netflix detail rows: incomplete",report);
    else if(!link.nflxRowsReported){link.nflxRowsReported=true;console.info("Netflix detail rows: complete",report);}
    return report;
  }
  function queueNativeDetailRows(event){
    var link=event.link,activity=event.object && event.object.activity || link && link.activity;
    if(!link || !activity || typeof activity.render!=="function")return;
    var slide=activity.render(true);
    if(!slide)return;
    if(slide.nflxEnsureDetailRows)return slide.nflxEnsureDetailRows();
    var frame=null,stopped=false;
    var port=link.scroll && link.scroll.render(true);
    function refreshVisibility(){
      if(!stopped && port && port.isConnected && Lampa.Layer && Lampa.Layer.visible)Lampa.Layer.visible(port);
    }
    // Fullscreen sections move farther than the native lazy-render window.
    // Recheck actual geometry after the scroll transform has settled.
    if(port){port.addEventListener("transitionend",refreshVisibility);port.addEventListener("webkitTransitionEnd",refreshVisibility);port.addEventListener("scroll",refreshVisibility,{passive:true});}
    function run(){
      if(stopped || link.destroyed || frame!==null)return;
      frame=requestAnimationFrame(function(){
        frame=null;
        if(!stopped && slide.isConnected && !link.destroyed){
          ensureNativeDetailRows(link);
          if(slide.nflxFixedArtRefresh)slide.nflxFixedArtRefresh();
        }
      });
    }
    slide.nflxEnsureDetailRows=run;
    slide.nflxEnsureDetailRowsCleanup=function(){
      stopped=true;if(frame!==null)cancelAnimationFrame(frame);
      if(port){port.removeEventListener("transitionend",refreshVisibility);port.removeEventListener("webkitTransitionEnd",refreshVisibility);port.removeEventListener("scroll",refreshVisibility);}
      delete slide.nflxEnsureDetailRows;delete slide.nflxEnsureDetailRowsCleanup;
    };
    run();
  }
  function episodeBadge(data,ru){
    if(!data || data.episode_number==null)return "";
    return (data.season_number==null?"":(ru?"С":"S")+data.season_number+" ")+(ru?"Э":"E")+data.episode_number;
  }
  function installDetailSection(event) {
    var kind=event.name,item=event.item;
    if(!item || typeof item.render!=="function" || kind==="start")return;
    if(["description","discuss","episodes","persons","cards","metadata_chart","metadata_tags"].indexOf(kind)<0)return;
    var root=item.render(true);
    if(!root || root.nflxDetailPage)return;
    root.nflxDetailPage=true;
    root.classList.add("nflx-detail-page","nflx-detail-page--"+kind);
    if(kind!=="cards")decorateDetailSectionHeading(root,relatedOwnerTitle(event));
    if(kind==="description"){var movie=descriptionMovie(event,item);installDescriptionExpansion(item,movie);enrichDescriptionDetails(item,root,movie);moveNativeDetailTags(event.link,item);return;}
    if(kind==="cards"){installRelatedCatalog(root,item,event);return;}
    if(kind==="discuss"){
      var empty=document.createElement("div");empty.className="nflx-comments-empty";empty.textContent="Здесь пока нет комментариев. Можно оставить первый.";root.querySelector(".items-line__body").insertAdjacentElement("beforebegin",empty);
      var action=null,commentsVisited=false;
      function focusCommentAction(){
        if(!action)return;
        commentsVisited=true;item.emit("toggle");
        Lampa.Controller.add("nflx_comment_action",{
          toggle:function(){Lampa.Controller.collectionSet(root);Lampa.Controller.collectionFocus(action,root);},
          up:function(){item.emit("up");},
          down:function(){
            var first=(item.items || []).find(function(card){return nativeDetailItemNode(card)!==action;});
            if(first){item.last=nativeDetailItemNode(first);item.toggle();}else item.emit("down");
          },
          left:function(){},right:function(){},back:function(){item.emit("back");}
        });Lampa.Controller.toggle("nflx_comment_action");
      }
      function labelCommentAction(){
        empty.hidden=(item.data.results || []).some(function(comment){return !!(comment.text || comment.comment);});
        var add=root.querySelector(".full-review-add");
        if(add && !add.querySelector(".nflx-comment-action")){
          var label=document.createElement("span");label.className="nflx-comment-action";
          label.textContent=String(Lampa.Storage.get("language","ru")).indexOf("ru")===0?"Оставить комментарий":"Add a comment";
          add.appendChild(label);
          action=add;add.setAttribute("role","button");add.setAttribute("aria-label",label.textContent);
          empty.insertAdjacentElement("beforebegin",add);
          $(add).off("hover:focus hover:touch").on("hover:focus hover:touch",function(){item.last=add;item.active=0;});
        }
      }
      item.use({onVisible:labelCommentAction,onToggle:labelCommentAction,onController:function(controller){
        var toggle=controller.toggle;
        controller.toggle=function(){if(action && (!commentsVisited || !item.last || item.last===action)){focusCommentAction();}else toggle();};
        controller.up=focusCommentAction;
      }});labelCommentAction();return;
    }
    if(kind==="persons")return;
    if(kind==="episodes"){
      function decorateEpisode(card){
        var node=nativeDetailItemNode(card),data=card && card.data;
        if(!node || !node.classList.contains("full-episode"))return;
        var badge=episodeBadge(data,String(Lampa.Storage.get("language","ru")).indexOf("ru")===0),num=node.querySelector(".full-episode__num");
        if(!badge || !num)return;
        node.classList.add("nflx-episode-tile");num.textContent=badge;
        node.setAttribute("aria-label",badge+(data.name?" · "+data.name:""));
      }
      function decorateEpisodes(){(item.items || []).forEach(decorateEpisode);}
      item.use({onAppend:decorateEpisode,onVisible:decorateEpisodes,onToggle:decorateEpisodes});decorateEpisodes();
    }
    if(["cards","episodes","persons","discuss"].indexOf(kind)<0)return;
    var body=root.querySelector(".items-line__body");
    if(!body)return;
    var preview=document.createElement("div"),art=document.createElement("div"),title=document.createElement("div"),meta=document.createElement("div"),text=document.createElement("div");
    preview.className="nflx-section-preview";preview.hidden=true;
    art.className="nflx-section-preview__art";art.setAttribute("aria-hidden","true");art.hidden=true;
    title.className="nflx-section-preview__title";meta.className="nflx-section-preview__meta";text.className="nflx-section-preview__text";
    [art,title,meta,text].forEach(function(node){preview.appendChild(node);});root.insertBefore(preview,body);
    var serial=0,last=null,dead=false;
    function show(data){
      if(dead || data===last)return;
      last=data;var model=detailSectionPreviewData(kind,data),version=++serial;
      art.hidden=true;art.textContent="";
      if(!model){
        preview.hidden=true;
        if(kind==="discuss"){preview.hidden=false;title.textContent=String(Lampa.Storage.get("language","ru")).indexOf("ru")===0?"Оставить комментарий":"Add a comment";meta.hidden=true;text.hidden=true;}
        return;
      }
      preview.hidden=false;
      title.textContent=model.title;meta.textContent=model.meta;text.textContent=model.text;
      meta.hidden=!model.meta;text.hidden=!model.text;
      if(model.path && Lampa.Api && Lampa.Api.img){
        var url;try{url=Lampa.Api.img(model.path,kind==="episodes"?"w780":kind==="persons"?"w500":"w1280");}catch(error){}
        if(url){
          var image=document.createElement("img");image.alt="";
          image.onload=function(){if(!dead && version===serial){art.replaceChildren(image);art.hidden=false;}};
          image.src=url;
        }
      }
    }
    function initial(){
      if(kind==="episodes"){
        var focused=(item.items || []).find(function(card){var node=nativeDetailItemNode(card);return node && node.classList.contains("focus");});
        if(focused)show(focused.data);
        return;
      }
      if(last)return;
      var results=item.data && item.data.results || event.data && event.data.results || [];
      var first=results.find(function(data){return detailSectionPreviewData(kind,data)!==null;});
      if(first)show(first);
    }
    if(typeof item.use==="function")item.use({
      onActive:function(active,data){try{show(data || active && active.data);}catch(error){console.warn("Netflix native section preview",kind,error);}},
      onToggle:function(){try{initial();}catch(error){console.warn("Netflix native section initial",kind,error);}},
      onDestroy:function(){dead=true;serial++;last=null;}
    });
    initial();
  }
  function nativeDetailItemNode(item) {
    var node=item && typeof item.render==="function" && item.render(true);
    return node && (node.nodeType===1?node:node[0]) || null;
  }
  function moveNativeDetailTags(link,description) {
    if(!link || !Array.isArray(link.items))return false;
    var desc=nativeDetailItemNode(description);
    var tags=desc && desc.querySelector(".full-descr__tags");
    if(!tags || !tags.childElementCount)return false;
    var start=link.items.find(function(item){
      var node=nativeDetailItemNode(item);
      return node && (node.matches(".full-start-new") || node.querySelector(".full-start-new"));
    });
    var node=nativeDetailItemNode(start),buttons=node && node.querySelector(".full-start-new__buttons");
    if(!buttons || typeof start.toggle!=="function" || typeof description.toggle!=="function")return false;
    if(!tags.nflxHeroDocked){
      tags.nflxHeroDocked=true;
      var originalToggle=description.toggle,fromHero=false;
      description.toggle=function(){
        if(fromHero){fromHero=false;return start.toggle();}
        return originalToggle.apply(this,arguments);
      };
      $(tags).find(".selector").on("hover:focus hover:hover hover:touch",function(){start.last=this;}).on("hover:enter",function(){fromHero=true;start.last=this;});
    }
    tags.classList.add("nflx-detail-tag-row");
    buttons.insertAdjacentElement("afterend",tags);
    return true;
  }
  function formatDetailBudget(value) {
    var number=Number(value);
    return isFinite(number) && number>0?"$ "+Math.round(number).toString().replace(/\B(?=(\d{3})+(?!\d))/g," "):"";
  }
  function enrichNativeDetail(event,section,movie) {
    var right=section.find(".full-start-new__right")[0], buttons=section.find(".full-start-new__buttons")[0];
    if(!right || !buttons || right.nflxDetailEnriched)return;
    right.nflxDetailEnriched=true;
    if(localCollectionCardKey(movie) && !buttons.querySelector(".nflx-named-collection-button")){
      var collectionButton=document.createElement("div");collectionButton.className="full-start__button selector nflx-named-collection-button";
      var label=document.createElement("span");label.textContent=namedCollectionRu()?"Коллекции":"Collections";collectionButton.appendChild(label);
      $(collectionButton).on("hover:enter",function(){namedCollectionPicker(movie);});
      buttons.appendChild(collectionButton);
    }
    var heading=right.querySelector(".full-start-new__title");
    var head=right.querySelector(".full-start-new__head");
    if(heading && head && heading.previousElementSibling===head)right.insertBefore(heading,head);
    var facts=document.createElement("div");facts.className="nflx-detail-facts";
    function fact(label,value){
      if(!value)return;
      var item=document.createElement("div"),name=document.createElement("span"),text=document.createElement("span");
      item.className="nflx-detail-fact";name.className="nflx-detail-fact-label";name.textContent=label;text.textContent=value;
      item.appendChild(name);item.appendChild(text);facts.appendChild(item);
    }
    function lang(key,fallback){var value=Lampa.Lang && Lampa.Lang.translate(key);return value && value!==key ? value : fallback;}
    var release=detailReleaseLabel(movie), countries=[];
    var tmdb=Lampa.Api.sources && Lampa.Api.sources.tmdb;
    try{if(tmdb && tmdb.parseCountries)countries=tmdb.parseCountries(movie)||[];}catch(error){}
    if(!countries.length) countries=(movie.production_countries || []).map(function(c){return c.name || c.iso_3166_1 || c;}).filter(Boolean);
    fact(lang("full_date_of_release","Дата релиза"),release);
    fact(lang("full_countries","Страны"),countries.join(", "));
    if(facts.childElementCount)right.insertBefore(facts,buttons);
    // Keep the native details (runtime, seasons, quality, status, addon badges).
    // Remove duplicated year/countries from the original short header only.
    if(head && release && countries.length) {
      var plain=String(head.textContent||"").replace(/\s+/g," ").trim();
      var year=release.slice(-4);
      if(plain===year+", "+countries.slice(0,5).join(" | ") || plain===year+" "+countries.slice(0,5).join(" | "))head.classList.add("nflx-detail-redundant");
    }
    var items=event.link && event.link.items;
    if(!Array.isArray(items))return;
    var description=items.find(function(item){var el=nativeDetailItemNode(item);return el && el.querySelector(".full-descr__text");});
    if(!description)return;
    installDescriptionExpansion(description,movie);
    var desc=nativeDetailItemNode(description);
    enrichDescriptionDetails(description,desc,movie);
    moveNativeDetailTags(event.link,description);
    // The full details section intentionally duplicates the hero facts.
  }
  // A bounded gate reuses the activity's loader; only the initial full
  // render is delayed, never native navigation on an already visible page.
  var detailGates=new WeakMap();
  function beginDetailGate(event) {
    var activity=event.object && event.object.activity;
    if(!activity || typeof activity.loader!=="function" || typeof activity.toggle!=="function" || detailGates.has(activity))return;
    var slide=activity.render(true);
    if(!slide)return;
    var gate={activity:activity,slide:slide,loader:activity.loader,toggle:activity.toggle,assets:0,requested:false,toggleRequested:false,finished:false,timer:null};
    detailGates.set(activity,gate);
    slide.classList.add("nflx-detail-preparing");
    function finish(force){
      if(gate.finished || !force && (!gate.requested || gate.assets))return;
      gate.finished=true;clearTimeout(gate.timer);
      if(activity.loader===gate.wrappedLoader)activity.loader=gate.loader;
      if(activity.toggle===gate.wrappedToggle)activity.toggle=gate.toggle;
      gate.slide.classList.remove("nflx-detail-preparing");
      if(gate.requested || force)gate.loader.call(activity,false);
      if(gate.toggleRequested && gate.slide.classList.contains("activity--active"))gate.toggle.call(activity);
    }
    gate.finish=finish;
    gate.wrappedLoader=function(status){
      if(status!==false)return gate.loader.apply(this,arguments);
      gate.requested=true;
      // Let all synchronous native listeners and groupButtons complete.
      Promise.resolve().then(function(){finish(false);});
    };
    gate.wrappedToggle=function(){gate.toggleRequested=true;};
    activity.loader=gate.wrappedLoader;activity.toggle=gate.wrappedToggle;
    gate.loader.call(activity,true);
    gate.timer=setTimeout(function(){finish(true);},4500);
  }
  function holdDetailAsset(event) {
    var activity=event.object && event.object.activity,gate=activity && detailGates.get(activity);
    if(!gate || gate.finished)return function(){};
    gate.assets++;
    var done=false;
    return function(){if(done)return;done=true;gate.assets=Math.max(0,gate.assets-1);gate.finish(false);};
  }
  // One scrolling surface, one artwork. The fixed header is only a gradient.
  // Never clone, blur, or repaint the artwork in response to scroll position.
  function detailHeaderInset(rootTop,headBottom) {
    return Math.max(0,Math.min(Math.max(0,rootTop),Math.max(0,headBottom)));
  }
  function configureDetailViewport(root,scroll) {
    if(!root || !scroll)return;
    if(root.nflxHeaderScroll===scroll && root.nflxHeaderRefresh){root.nflxHeaderRefresh();return;}
    if(root.nflxHeaderCleanup)root.nflxHeaderCleanup();
    root.nflxHeaderScroll=scroll;
    scroll.classList.add("nflx-detail-scroll","nflx-detail-under-head");
    var frame=null, stopped=false, head=document.querySelector(".head"), nav=document.querySelector(".navigation-bar");
    function write(name,value){setDesignStyle(root,name,value);}
    function measure(){
      frame=null;
      if(stopped || !root.isConnected)return;
      // The activity stays stationary while the native scroll moves its body.
      // Measure the activity, not the current position of the moving hero.
      var top=root.getBoundingClientRect().top;
      var inset=detailHeaderInset(top,head?head.getBoundingClientRect().bottom:top);
      var landscape=designNavigationIsSide(window.innerWidth,window.innerHeight);
      var bottom=nav && !landscape ? nav.getBoundingClientRect().height : 0;
      write("--nflx-detail-top-inset",inset+"px");
      write("--nflx-detail-hero-height",Math.max(1,window.innerHeight-bottom-Math.max(0,top-inset))+"px");
    }
    function schedule(){if(!stopped && frame===null && isDesignScreenActive(root))frame=requestAnimationFrame(measure);}
    var observer=typeof ResizeObserver==="function"?new ResizeObserver(schedule):null;
    if(observer){observer.observe(root);if(head)observer.observe(head);if(nav)observer.observe(nav);}
    window.addEventListener("resize",schedule);
    root.nflxHeaderCleanup=function(){
      stopped=true;if(frame!==null)cancelAnimationFrame(frame);
      if(observer)observer.disconnect();
      window.removeEventListener("resize",schedule);
      scroll.classList.remove("nflx-detail-under-head");
      root.style.removeProperty("--nflx-detail-top-inset");
      root.style.removeProperty("--nflx-detail-hero-height");
      root.nflxHeaderCleanup=null;root.nflxHeaderRefresh=null;delete root.nflxHeaderScroll;
    };
    root.nflxHeaderRefresh=schedule;measure();
  }
  // Backdrop lives outside the moving body and never follows individual
  // card focus. The related-title block is an opaque separate scene.
  function detailBackdropVisibility(firstRelatedTop,viewportTop,viewportHeight) {
    if(!isFinite(firstRelatedTop))return 1;
    var range=Math.max(1,viewportHeight*.25);
    return Math.max(0,Math.min(1,(firstRelatedTop-viewportTop)/range));
  }
  function mountFixedDetailArt(root,scroll,hero,image,poster) {
    if(!root || !scroll || !hero || !image)return false;
    if(root.nflxFixedArtCleanup)root.nflxFixedArtCleanup();
    var layer=document.createElement("div"),gradient=document.createElement("div"),side=document.createElement("div");
    layer.className="nflx-detail-fixed-art";
    if(poster)layer.classList.add("nflx-fixed-art--poster");
    layer.setAttribute("aria-hidden","true");image.className="nflx-fixed-art__image";image.alt="";
    // One stationary source image. Both gradient and uniform darkening
    // are painted above this same image in the scrolling section surfaces.
    layer.appendChild(image);root.insertBefore(layer,root.firstChild);
    root.classList.add("nflx-fixed-art-ready");
    gradient.className="nflx-hero-gradient";
    gradient.setAttribute("aria-hidden","true");
    // CSS owns paint, media queries and depth. JS only mounts the layers.
    gradient.appendChild(side);hero.insertBefore(gradient,hero.firstChild);
    var moving=scroll.querySelector(".scroll__body"),observer=null,frame=null,until=0,dead=false,last="";
    function tick(now){
      frame=null;
      if(dead || !isDesignScreenActive(root))return;
      var port=scroll.getBoundingClientRect(),rect=hero.getBoundingClientRect();
      if(port.height>0 && rect.height>0){
        var first=moving && moving.querySelector(".nflx-detail-page--cards");
        var visible=detailBackdropVisibility(first?first.getBoundingClientRect().top:Infinity,port.top,port.height).toFixed(4);
        if(visible!==last){last=visible;layer.style.opacity=visible;}
      }
      if(now<until)frame=requestAnimationFrame(tick);
    }
    function refresh(){if(dead || !isDesignScreenActive(root))return;until=performance.now()+380;if(frame===null)frame=requestAnimationFrame(tick);}
    if(moving && typeof MutationObserver==="function"){
      observer=new MutationObserver(refresh);observer.observe(moving,{attributes:true,attributeFilter:["style","class"],childList:true});
    }
    scroll.addEventListener("scroll",refresh,{passive:true});
    scroll.addEventListener("touchmove",refresh,{passive:true});
    if(moving){moving.addEventListener("transitionend",refresh);moving.addEventListener("webkitTransitionEnd",refresh);}
    window.addEventListener("resize",refresh);
    root.nflxFixedArtRefresh=refresh;
    root.nflxFixedArtCleanup=function(){
      dead=true;if(frame!==null)cancelAnimationFrame(frame);
      if(observer)observer.disconnect();
      scroll.removeEventListener("scroll",refresh);scroll.removeEventListener("touchmove",refresh);
      if(moving){moving.removeEventListener("transitionend",refresh);moving.removeEventListener("webkitTransitionEnd",refresh);}
      window.removeEventListener("resize",refresh);
      gradient.remove();layer.remove();root.classList.remove("nflx-fixed-art-ready");
      delete root.nflxFixedArtCleanup;delete root.nflxFixedArtRefresh;
    };
    refresh();return true;
  }
  function decorateNativeDetail(event) {
    if (event.type !== "complite" && event.type !== "archive") return;
    if (!event.data || !event.data.movie || !event.object || !event.object.activity) return;
    var root = event.object.activity.render(), section = root.find(".full-start-new").first();
    if (!section.length) return;
    root.addClass("nflx-native-root");
    section.addClass("nflx-main-detail-hero");
    var scroll=event.link && event.link.scroll && event.link.scroll.render(true) || root.find(".scroll--mask").first()[0];
    configureDetailViewport(root[0],scroll);
    var movie = event.data.movie;
    var owner=String(movie.title || movie.name || movie.original_title || movie.original_name || "").trim();
    Array.from(root[0].querySelectorAll(".nflx-related-scope")).forEach(function(row){decorateRelatedHeading(row,owner);});
    Array.from(root[0].querySelectorAll(".nflx-detail-page:not(.nflx-detail-page--cards)")).forEach(function(row){decorateDetailSectionHeading(row,owner);});
    if (!root[0].classList.contains("nflx-fixed-art-ready") && !section.find(".nflx-detail-banner").length) {
      var target=section[0], paths=heroArtworkCandidates(movie);
      if(!movie.adult && paths.length && !target.nflxArtworkPending){
        target.nflxArtworkPending=true;
        var artReady=holdDetailAsset(event);
        loadHeroImage(paths.map(function(entry){return entry.url;}),function(image,url){
          target.nflxArtworkPending=false;
          if(!image || !target.isConnected || root[0].classList.contains("nflx-fixed-art-ready") || target.querySelector(".nflx-detail-banner")){artReady();return;}
          var chosen=paths.find(function(entry){return entry.url===url;});
          if(!mountFixedDetailArt(root[0],scroll,target,image,chosen && chosen.poster)){
            image.className="nflx-detail-banner";image.alt="";
            if(chosen && chosen.poster)image.classList.add("nflx-detail-banner--poster");
            target.prepend(image);
          }
          artReady();
        },3000);
      }
    }
    section.find(".nflx-detail-overview").remove();
    dockNativeReactions(section[0]);
    if(event.type === "complite") enrichNativeDetail(event,section,movie);
    var gate=detailGates.get(event.object.activity);if(gate)gate.root=root[0];
  }
  // Keep the native feed data, pagination, buttons and navigation.
  // Both upstream feed templates use different parents for title and info.
  // Move the existing nodes, especially the interactive button container.
  function normalizeFeedMetadata(item, card) {
    var meta = document.createElement("div");
    meta.className = "nflx-feed-meta";
    var poster = card && card.poster_path && item.querySelector(".feed-item__poster-box");
    if (poster) {
      // Reuse the native image and its existing loading/error handlers.
      poster.classList.add("nflx-feed-poster");
      meta.classList.add("nflx-feed-meta--poster");
      item.classList.add("nflx-feed-hero--has-poster");
      meta.appendChild(poster);
    }
    ["label", "title", "info", "tags", "descr", "buttons"].forEach(function (name) {
      var node = item.querySelector(".feed-item__" + name);
      if (node) meta.appendChild(node);
    });
    item.appendChild(meta);
    return meta;
  }
  // Compatibility with lampaplugins/store/logo.js. That plugin has no public
  // logo lookup API; reuse its TMDB endpoint and the same interface setting.
  var feedLogoCache = new Map();
  function feedLogosEnabled() {
    return String(Lampa.Storage.get("logo_glav", "0")) !== "1" &&
      !!(Lampa.TMDB && Lampa.TMDB.api && Lampa.TMDB.key && Lampa.TMDB.image);
  }
  function feedLogoIdentity(element) {
    var card = element && element.data;
    if (!card) return null;
    var source = String(card.source || element.source || "tmdb").toLowerCase();
    var id = String(card.tmdb_id || card.tmdbId || ((source === "tmdb" || source === "cub") ? card.id || element.card_id : "") || "");
    if (!/^[1-9][0-9]*$/.test(id)) return null;
    var type = element.card_type || card.media_type || card.type;
    if (type !== "tv" && type !== "movie") type = card.first_air_date || card.original_name || card.name && !card.release_date && !card.title ? "tv" : "movie";
    return {id:id,type:type,originalLanguage:card.original_language || "",logos:card.images && card.images.logos || []};
  }
  function logoLanguage(value) {
    return String(value || "").toLowerCase().split(/[-_]/)[0];
  }
  function rankedFeedLogos(logos, language, originalLanguage) {
    var preferred = [logoLanguage(language),logoLanguage(originalLanguage),"en"].filter(function(value,index,all){return value && all.indexOf(value) === index;}).concat([""]);
    if (!preferred[0]) preferred = ["en",""];
    function rank(entry) {
      var index = preferred.indexOf(logoLanguage(entry.iso_639_1));
      return index < 0 ? preferred.length : index;
    }
    return (Array.isArray(logos) ? logos : []).filter(function(entry) {
      return entry && typeof entry.file_path === "string" && /^\/[^/?#]+\.(png|svg|webp|jpg|jpeg)$/i.test(entry.file_path);
    }).sort(function(a,b) {
      return rank(a)-rank(b) || (Number(b.vote_average)||0)-(Number(a.vote_average)||0) ||
        (Number(b.vote_count)||0)-(Number(a.vote_count)||0) || (Number(b.width)||0)-(Number(a.width)||0);
    });
  }
  function logoImageUrls(path) {
    var png = path.replace(/\.svg$/i,".png");
    var variants = ["/t/p/w500"+png,"/t/p/w300"+png,"/t/p/original"+path];
    return variants.map(function(value){return Lampa.TMDB.image(value);}).filter(function(value,i,all){return all.indexOf(value)===i;});
  }
  function heroArtworkCandidates(card) {
    var result=[];
    function add(path,poster,sizes) {
      if(typeof path!=="string" || !path.trim())return;
      sizes.forEach(function(size){
        var url;
        try{url=/^(https?:)?\/\//i.test(path)?path:Lampa.Api.img(path,size);}catch(error){return;}
        if(url && !result.some(function(entry){return entry.url===url;}))result.push({url:url,poster:poster});
      });
    }
    add(card.backdrop_path,false,["w1280","w780","original"]);
    add(card.background_image,false,["w1280","w780"]);
    add(card.poster_path,true,["w500","w342"]);
    return result;
  }
  // Cancellation stops fallback attempts and releases handlers/timers.
  // Removing src is best effort; the browser owns actual network cancellation.
  function loadHeroImage(urls, done, timeout) {
    var i=0,finished=false,current=null,timer=null;
    urls=urls.filter(function(url,index,all){return url && all.indexOf(url)===index;});
    function release(abort){
      if(timer!==null){clearTimeout(timer);timer=null;}
      if(current){
        current.onload=current.onerror=null;
        if(abort)current.removeAttribute("src");
        current=null;
      }
    }
    function cancel(){
      if(finished)return false;
      finished=true;release(true);return true;
    }
    function next(){
      if(finished)return;
      if(i>=urls.length){finished=true;done(null);return;}
      var img=current=document.createElement("img"),src=urls[i++];
      function complete(ok){
        if(finished || current!==img)return;
        release(!ok);
        if(ok){finished=true;done(img,src);}else next();
      }
      timer=setTimeout(function(){complete(false);},timeout || 2500);
      img.onload=function(){complete(img.naturalWidth>0 && img.naturalHeight>0);};
      img.onerror=function(){complete(false);};
      img.src=src;
    }
    next();
    return cancel;
  }
  function getFeedLogo(identity, language) {
    var key = identity.type + ":" + identity.id + ":" + logoLanguage(language) + ":" + logoLanguage(identity.originalLanguage);
    var cached = feedLogoCache.get(key);
    if (cached && (cached.pending || cached.until > Date.now())) return cached.promise;
    var record = {until:0,pending:true,promise:null};
    record.promise = new Promise(function (resolve) {
      function finish(url, transient) {
        record.pending=false;
        record.until = Date.now() + (transient ? 15000 : url ? 3600000 : 300000);
        resolve(url);
      }
      var tried=new Set();
      function tryCandidates(logos, done) {
        var paths=rankedFeedLogos(logos,language,identity.originalLanguage).slice(0,8);
        var urls=[];
        paths.forEach(function(entry){
          logoImageUrls(entry.file_path).forEach(function(url){if(!tried.has(url)){tried.add(url);urls.push(url);}});
        });
        loadHeroImage(urls,function(img,url){done(url || null);},1500);
      }
      function requestAll() {
        try {
          var url = Lampa.TMDB.api(identity.type + "/" + identity.id + "/images?api_key=" + encodeURIComponent(Lampa.TMDB.key()));
          $.ajax({url:url,dataType:"json",timeout:6000}).done(function(data){
            tryCandidates(data && data.logos,function(url){finish(url,!url && tried.size>0);});
          }).fail(function(){finish(null,true);});
        } catch(error){finish(null,true);}
      }
      if(identity.logos && identity.logos.length) {
        tryCandidates(identity.logos,function(url){if(url)finish(url,false);else requestAll();});
      }else requestAll();
    });
    feedLogoCache.set(key,record);
    if(feedLogoCache.size>200)feedLogoCache.delete(feedLogoCache.keys().next().value);
    return record.promise;
  }
  // Apply the same resolver to the real full screen. The legacy logo add-on
  // may finish its language-only request later; keep the successfully loaded logo.
  var nativeLogoObserver = null, nativeLogoVersion = 0;
  function stopNativeLogo() {
    nativeLogoVersion++;
    if (nativeLogoObserver) nativeLogoObserver.disconnect();
    nativeLogoObserver = null;
  }
  function nativeFullLogo(event) {
    if (event.type !== "complite" || !event.data || !event.data.movie) return;
    stopNativeLogo();
    if (!feedLogosEnabled()) return;
    var card = event.data.movie;
    var identity = feedLogoIdentity({data:card,source:event.object && event.object.source});
    var body = event.body || event.object && event.object.activity && event.object.activity.render();
    var root = body && $(body).find(".full-start-new__title")[0];
    if (!root || !identity) return;
    var version = nativeLogoVersion, title = String(card.title || card.name || ""), logoReady=function(){};
    getFeedLogo(identity,String(Lampa.Storage.get("language","ru") || "ru")).then(function(url) {
      if (!url || version !== nativeLogoVersion || !feedLogosEnabled()) {logoReady();return;}
      var logo = document.createElement("img");
      logo.alt = title; logo.className = "nflx-native-title-logo";
      function apply() {
        if (version !== nativeLogoVersion || !feedLogosEnabled() || !root.isConnected) return;
        if (root.firstChild !== logo || root.childNodes.length !== 1) root.replaceChildren(logo);
      }
      logo.onload = function() {
        if (version !== nativeLogoVersion || !feedLogosEnabled()) {logoReady();return;}
        apply();
        if (typeof MutationObserver === "function") {
          nativeLogoObserver = new MutationObserver(apply);
          nativeLogoObserver.observe(root,{childList:true});
        }
        logoReady();
      };
      logo.onerror=logoReady;
      logo.src = url;
    },logoReady);
  }
  // A narrow browser window must use the same layout as a phone, even
  // when Lampa has selected its TV/transform scrolling backend.
  function feedLayout(width, height, actualTV, handheld) {
    var mobile = !actualTV && (handheld || width <= 760 || width <= 1000 && height >= width);
    return {mobile:mobile,portrait:mobile && height >= width};
  }
  function installFeedHeroes() {
    if (!Lampa.Component.get) return;
    var NativeFeed = Lampa.Component.get("feed");
    if (typeof NativeFeed !== "function" || NativeFeed.nflxHeroes) return;
    function HeroFeed(object) {
      NativeFeed.call(this, object);
      var originalAppend = this.append, originalStart = this.start, originalDestroy = this.destroy;
      if (typeof originalAppend !== "function") return;
      var self = this, current = null, observer = null, timer = null, destroyed = false;
      var logoObserver = null, logoPort = null, logoEntries = new Map();
      function resetLogo(item, state) {
        state.token++;
        state.key = null;
        var title = item.querySelector(".feed-item__title");
        if (!title) return;
        var img = title.querySelector(".nflx-feed-title-logo");
        if (img) img.remove();
        title.classList.remove("nflx-feed-title--logo");
      }
      function loadLogo(item) {
        var state = logoEntries.get(item);
        if (!state || destroyed) return;
        if (!feedLogosEnabled()) { if (state.key) resetLogo(item, state); return; }
        var language = String(Lampa.Storage.get("language", "ru") || "ru"), key = language;
        if (state.key === key && (!state.retryAt || Date.now() < state.retryAt)) return;
        resetLogo(item, state);
        state.key = key;
        state.retryAt = 0;
        var token = state.token;
        getFeedLogo(state.identity, language).then(function (url) {
          if (destroyed || state.token !== token || !feedLogosEnabled()) return;
          if (!url) { state.retryAt = Date.now()+60000; return; }
          var title = item.querySelector(".feed-item__title");
          if (!title) return;
          var img = document.createElement("img");
          img.className = "nflx-feed-title-logo";
          img.alt = state.text;
          img.decoding = "async";
          img.onload = function () {
            if (destroyed || state.token !== token || !feedLogosEnabled()) return;
            if (!title.querySelector(".nflx-feed-title-text")) {
              var text = document.createElement("span");
              text.className = "nflx-feed-title-text";
              while (title.firstChild) text.appendChild(title.firstChild);
              title.appendChild(text);
            }
            title.appendChild(img);
            title.classList.add("nflx-feed-title--logo");
          };
          img.onerror = function () { if (state.token === token) resetLogo(item, state); };
          img.src = url;
        });
      }
      function refreshFeedLogos() {
        var port = viewport();
        if (!port || destroyed) return;
        if (!feedLogosEnabled()) {
          logoEntries.forEach(function (state,item) { if (state.key) resetLogo(item,state); });
          return;
        }
        var item = nearestSlide() || slides()[0];
        if (!item) return;
        var items = slides(), index = items.indexOf(item);
        items.slice(Math.max(0,index-1),index+2).forEach(loadLogo);
      }
      function observeFeedLogos(port) {
        if (!port) return;
        if (typeof IntersectionObserver === "function" && logoPort !== port) {
          if (logoObserver) logoObserver.disconnect();
          logoPort = port;
          logoObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) { if (entry.isIntersecting) loadLogo(entry.target); });
          }, {root:port,rootMargin:"50% 0px",threshold:0});
        }
        if (logoObserver) logoEntries.forEach(function (state,item) {
          if (state.observed !== logoObserver) {
            logoObserver.observe(item);
            state.observed = logoObserver;
          }
        });
        refreshFeedLogos();
      }
      function logoSettingChanged(event) {
        if (!event || !event.name || event.name === "logo_glav" || event.name === "language") refreshFeedLogos();
      }
      // Native Scroll chooses its backend once; device layout and orientation are separate.
      var nativeMobile = !!Lampa.Platform.screen("mobile");
      var actualTV = typeof Lampa.Platform.tv === "function" && Lampa.Platform.tv();
      var phoneUA = typeof navigator !== "undefined" && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
      var handheld = nativeMobile || phoneUA && navigator.maxTouchPoints > 0;
      var initialLayout = feedLayout(window.innerWidth,window.innerHeight,actualTV,handheld);
      var mobile = initialLayout.mobile, portrait = initialLayout.portrait;
      var lastHeight = 0, lastWidth = 0, scrollPort = null, resizeFrame = 0;
      function nearestSlide() {
        var port = viewport(), nearest = null, distance = Infinity;
        if (!port) return null;
        var top = port.getBoundingClientRect().top;
        slides().forEach(function (item) {
          var d = Math.abs(item.getBoundingClientRect().top - top);
          if (d < distance) { nearest = item; distance = d; }
        });
        return nearest;
      }
      function trackMobileScroll() {
        if (mobile && !resizeFrame) current = nearestSlide() || current;
        if (!logoObserver) refreshFeedLogos();
      }
      function settleTransformSwipe() {
        // Keep the user's actual scroll position; no automatic snap on touch end.
        if (destroyed || !mobile || nativeMobile || resizeFrame) return;
        trackMobileScroll();
      }
      function rootNode() { return $(self.render())[0]; }
      function slides() { return Array.from(rootNode().querySelectorAll(".nflx-feed-hero")); }
      function viewport() { return rootNode().querySelector(".scroll"); }
      function measure() {
        var port = viewport();
        if (port && port.clientHeight > 0) {
          var root = rootNode(), height = port.clientHeight, width = port.clientWidth || window.innerWidth;
          var next = feedLayout(width,height,actualTV,handheld);
          var changed = lastHeight > 0 && (lastHeight !== height || lastWidth !== width || mobile !== next.mobile || portrait !== next.portrait);
          var modeChanged = mobile !== next.mobile || portrait !== next.portrait;
          var keep = changed && (modeChanged || !next.mobile) ? nearestSlide() || current : null;
          mobile = next.mobile;
          portrait = next.portrait;
          lastHeight = height;
          lastWidth = width;
          root.classList.toggle("nflx-feed--mobile", mobile);
          root.classList.toggle("nflx-feed--portrait", portrait);
          root.classList.toggle("nflx-feed--transform", mobile && !nativeMobile);
          root.style.setProperty("--nflx-feed-height", height + "px");
          root.classList.toggle("nflx-feed--compact", height < 460);
          root.classList.toggle("nflx-feed--tiny", height < 300);
          refreshArrows();
          configureFeedScroll(port);
          if (keep && port.Scroll) {
            if (resizeFrame) cancelAnimationFrame(resizeFrame);
            resizeFrame = requestAnimationFrame(function () {
              if (!destroyed && keep.isConnected) {
                port.Scroll.immediate(keep);
                current = keep;
              }
              resizeFrame = 0;
            });
          }
        }
      }
      function focusSlide(item) {
        if (!item) return false;
        var target = item.querySelector(".feed-item__buttons .selector"), port = viewport();
        if (!target) return false;
        current = item;
        loadLogo(item);
        Lampa.Controller.collectionFocus(target, rootNode());
        if (port && port.Scroll) port.Scroll.update(item);
        return true;
      }
      function step(direction, origin) {
        var items = slides(), port = viewport();
        var index = items.indexOf(origin || current);
        if (!origin && port) {
          var top = port.getBoundingClientRect().top, distance = Infinity;
          items.forEach(function (item, i) {
            var d = Math.abs(item.getBoundingClientRect().top - top);
            if (d < distance) { distance = d; index = i; }
          });
        }
        if (index < 0) index = 0;
        return focusSlide(items[index + direction]);
      }
      function refreshArrows() {
        var items = slides();
        items.forEach(function (item, i) {
          item.classList.toggle("nflx-feed-hero--right", !portrait && i % 2 === 1);
          item.querySelector(".nflx-feed-up").hidden = mobile || i === 0;
          item.querySelector(".nflx-feed-down").hidden = mobile || i === items.length - 1;
        });
      }
      function configureFeedScroll(port) {
        if (!port || !port.Scroll) return;
        // A desktop in portrait layout still needs wheel and keyboard input.
        port.Scroll.onWheel = function (amount) {
          if (mobile) {
            // Native mobile Scroll uses browser scrolling. Transform-backed
            // narrow desktop windows instead use incremental native Lampa wheel.
            if (!nativeMobile) port.Scroll.wheel(amount);
          } else if (!nativeMobile) step(amount > 0 ? 1 : -1);
        };
        if (mobile && !nativeMobile) port.Scroll.onAnimateEnd = settleTransformSwipe;
        if (nativeMobile && scrollPort !== port) {
          if (scrollPort) scrollPort.removeEventListener("scroll", trackMobileScroll);
          scrollPort = port;
          port.addEventListener("scroll", trackMobileScroll, {passive:true});
        }
      }
      function mountHeader() {
        var root = rootNode(), port = viewport(), head = root.querySelector(".feed-head");
        if (head && head.parentNode !== root && slides().length) {
          var hadFocus = head.classList.contains("focus");
          head.classList.remove("selector", "focus", "layer--visible");
          head.classList.add("nflx-feed-masthead");
          var icon = head.querySelector(".feed-head__icon");
          if (icon) icon.remove();
          var subtitle = head.querySelector(".feed-head__info");
          if (subtitle) {
            Array.from(subtitle.querySelectorAll("br")).forEach(function (br) {
              br.parentNode.replaceChild(document.createTextNode(" "), br);
            });
            var text = subtitle.textContent.replace(/\s+/g, " ").trim();
            subtitle.textContent = text;
            subtitle.title = text;
          }
          root.appendChild(head);
          var active = Lampa.Activity.active(), controller = Lampa.Controller.enabled && Lampa.Controller.enabled();
          if (active && active.component === "feed" && controller && controller.name === "content") {
            var focused = root.querySelector(".nflx-feed-hero .selector.focus");
            Lampa.Controller.collectionSet(root);
            if (hadFocus || !focused) focusSlide(slides()[0]);
            else Lampa.Controller.collectionFocus(focused, root);
          }
        }
        measure();
        observeFeedLogos(port);
        configureFeedScroll(port);
        if (port && !observer && typeof ResizeObserver === "function") {
          observer = new ResizeObserver(measure);
          observer.observe(port);
        }
      }
      this.append = function (data, append) {
        var root = rootNode(), before = root.querySelectorAll(".feed-item").length;
        var result = originalAppend.apply(this, arguments);
        root.classList.add("nflx-feed");
        root.classList.toggle("nflx-feed--mobile", mobile);
        root.classList.toggle("nflx-feed--portrait", portrait);
        root.classList.toggle("nflx-feed--transform", mobile && !nativeMobile);
        function decorate() {
          if (destroyed) return;
          Array.from(root.querySelectorAll(".feed-item")).slice(before).forEach(function (item, index) {
            var element = data[index], card = element && element.data;
            if (!card || item.classList.contains("nflx-feed-hero")) return;
            var path = element.type === "episode" && card.episode && card.episode.still_path || card.backdrop_path;
            var poster = !path;
            path = path || card.poster_path;
            var art = document.createElement("div");
            art.className = "nflx-feed-art" + (poster ? " nflx-feed-art--poster" : "");
            if (path) {
              var img = document.createElement("img");
              img.alt = "";
              img.loading = "lazy";
              img.decoding = "async";
              img.onerror = function () {
                if (!poster && card.poster_path) {
                  poster = true;
                  art.classList.add("nflx-feed-art--poster");
                  img.src = Lampa.Api.img(card.poster_path, "w500");
                } else img.remove();
              };
              img.src = Lampa.Api.img(path, poster ? "w500" : "w1280");
              art.appendChild(img);
            }
            item.insertBefore(art, item.firstChild);
            var nav = document.createElement("div");
            nav.className = "nflx-feed-nav";
            [-1, 1].forEach(function (direction) {
              var button = document.createElement("button"), up = direction < 0;
              button.type = "button";
              button.className = up ? "nflx-feed-up" : "nflx-feed-down";
              button.setAttribute("aria-label", up ? "Предыдущая карточка" : "Следующая карточка");
              button.tabIndex = -1;
              button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + (up ? "M5 15l7-7 7 7" : "M5 9l7 7 7-7") + '"/></svg>';
              button.addEventListener("click", function (event) {
                event.preventDefault();
                event.stopPropagation();
                step(direction, item);
              });
              nav.appendChild(button);
            });
            normalizeFeedMetadata(item, card);
            var identity = feedLogoIdentity(element), title = item.querySelector(".feed-item__title");
            if (identity && title) logoEntries.set(item,{identity:identity,text:title.textContent,token:0,key:null});
            item.appendChild(nav);
            item.classList.add("nflx-feed-hero");
            $(item).find(".feed-item__buttons .selector").on("hover:focus", function () { current = item; loadLogo(item); });
          });
          refreshArrows();
          mountHeader();
        }
        if (root.querySelectorAll(".feed-item").length > before) decorate();
        else { clearTimeout(timer); timer = setTimeout(decorate, 0); }
        return result;
      };
      this.start = function () {
        var result = originalStart.apply(this, arguments);
        var active = Lampa.Controller.enabled && Lampa.Controller.enabled();
        if (!nativeMobile && active && active.name === "content" && active.controller) {
          active.controller.up = function () { if (!step(-1, current)) Lampa.Controller.toggle("head"); };
          active.controller.down = function () { step(1, current); };
        }
        mountHeader();
        return result;
      };
      this.destroy = function () {
        destroyed = true;
        clearTimeout(timer);
        if (observer) observer.disconnect();
        if (logoObserver) logoObserver.disconnect();
        logoEntries.clear();
        if (Lampa.Storage.listener && Lampa.Storage.listener.remove) Lampa.Storage.listener.remove("change", logoSettingChanged);
        if (resizeFrame) cancelAnimationFrame(resizeFrame);
        if (scrollPort) scrollPort.removeEventListener("scroll", trackMobileScroll);
        window.removeEventListener("resize", measure);
        return originalDestroy.apply(this, arguments);
      };
      window.addEventListener("resize", measure);
      if (Lampa.Storage.listener && Lampa.Storage.listener.follow) Lampa.Storage.listener.follow("change", logoSettingChanged);
    }
    HeroFeed.prototype = NativeFeed.prototype;
    HeroFeed.nflxHeroes = true;
    Lampa.Component.add("feed", HeroFeed);
  }
  // Reuse the native catalog card instances and full_start_new template.
  // Never send a synthetic "full" event or substitute Activity.active().
  // Metadata extensions: reuse actual full-page output, never replay full events.
  var catalogFullMetadata = new Map(), catalogFullObserver = null, catalogFullTimer = null, catalogFullCapture = null;
  function catalogMetadataKey(card, fallbackSource) {
    if (!card || !card.id || card.adult || card.blocked || card.lgbt) return "";
    var source = card.source || fallbackSource || "";
    if (!source) return "";
    var type = card.media_type === "tv" || card.first_air_date || card.name && !card.release_date ? "tv" : "movie";
    return source + ":" + type + ":" + String(card.id);
  }
  // Match controls by semantics, not by an allowlist of rating plugin names.
  var catalogActionSelector = "button,input,select,textarea,iframe,video,audio,script,style,object,embed,[role=button],.full-start__button,.simple-button,.full-start-new__buttons,.buttons--container";
  var catalogDecorationSelector = ".nflx-hero-gradient,.nflx-detail-fixed-art,.nflx-detail-banner";
  function cloneCatalogMetadata(node) {
    if (!node || node.nodeType !== 1 || node.matches(catalogActionSelector+","+catalogDecorationSelector)) return null;
    var copy = node.cloneNode(true);
    Array.from(copy.querySelectorAll(catalogActionSelector+","+catalogDecorationSelector)).forEach(function (el) { el.remove(); });
    [copy].concat(Array.from(copy.querySelectorAll("*"))).forEach(function (el) {
      Array.from(el.attributes).forEach(function (attr) {
        if (/^on/i.test(attr.name) || /^(id|tabindex|autofocus|contenteditable)$/i.test(attr.name)) el.removeAttribute(attr.name);
      });
      el.classList.remove("focus","hover","selector");
      if (el.tagName.toLowerCase() === "a") el.removeAttribute("href");
    });
    return copy;
  }
  function catalogVisualNodes(root) {
    // All passive children in the metadata column, including unknown plugin
    // wrappers, replacements and custom classes. The original order is retained.
    return Array.from(root.children).filter(function(node){return !node.matches(".nflx-detail-facts,.nflx-detail-tag-row,.full-start-new__reactions,.nflx-detail-overview");}).map(cloneCatalogMetadata).filter(Boolean);
  }
  function stopCatalogFullObservation() {
    if (catalogFullObserver) catalogFullObserver.disconnect();
    catalogFullObserver = null;
    clearTimeout(catalogFullTimer);
    if (catalogFullCapture) catalogFullCapture();
    catalogFullCapture = null;
  }
  function observeCatalogFullMetadata(event) {
    if (event.type !== "complite" || !event.data || !event.data.movie) return;
    var movie = event.data.movie, key = catalogMetadataKey(movie,event.object && event.object.source);
    if (!key || !event.body) return;
    var root = $(event.body).find(".full-start-new__right")[0];
    if (!root) return;
    stopCatalogFullObservation();
    function capture() {
      var visual = catalogVisualNodes(root);
      // Some extensions append a badge alongside the body rather than
      // inside the metadata column. Retain these too, excluding native art.
      var section = root.closest(".full-start-new"), outside = [];
      if (section) {
        var body = section.querySelector(".full-start-new__body");
        if (body) outside = outside.concat(Array.from(body.children).filter(function (node) {
          return !node.matches(".full-start-new__left,.full-start-new__right");
        }));
        outside = outside.concat(Array.from(section.children).filter(function (node) {
          return !node.matches(".full-start-new__body,.nflx-detail-banner,.full-start__background,.full-start-new__left,.full-start-new__poster,.nflx-detail-facts,.nflx-detail-tag-row,.full-start-new__reactions,.nflx-detail-reactions,img");
        }));
      }
      var extra = outside.map(cloneCatalogMetadata).filter(Boolean);
      catalogFullMetadata.set(key,{time:Date.now(),visual:visual,extra:extra});
      if (catalogFullMetadata.size > 80) catalogFullMetadata.delete(catalogFullMetadata.keys().next().value);
    }
    catalogFullCapture = capture;
    capture();
    if (typeof MutationObserver === "function") {
      catalogFullObserver = new MutationObserver(function () {
        clearTimeout(catalogFullTimer);
        catalogFullTimer = setTimeout(capture,80);
      });
      catalogFullObserver.observe(root,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["class","src","style","title"]});
    }
  }
  function catalogHasVisibleContent(node) {
    return !!node && !node.hidden && !node.classList.contains("hide") &&
      (!!String(node.textContent || "").trim() || !!node.querySelector("img,svg"));
  }
  function refreshCatalogMetadataVisibility(tpl) {
    var meta = tpl.querySelector(".nflx-catalog-hero__addon-meta");
    if (meta) {
      var hidden = !Array.from(meta.children).some(function (group) { return group.childElementCount > 0; });
      if (meta.hidden !== hidden) meta.hidden = hidden;
    }
  }
  function unwrapCatalogMetadata(right) {
    Array.from(right.children).filter(function(node){return node.matches(".nflx-catalog-primary,.nflx-catalog-secondary");}).forEach(function(group){
      while(group.firstChild) right.insertBefore(group.firstChild,group);
      group.remove();
    });
  }
  function arrangeCatalogMetadata(right) {
    function group(name, selectors) {
      var row = right.querySelector("."+name);
      if (!row) {
        row = document.createElement("div");
        row.className = name;
        var first = selectors.map(function(selector){return right.querySelector(selector);}).find(Boolean);
        if(first) right.insertBefore(row,first);
        else right.appendChild(row);
      }
      selectors.forEach(function(selector){
        var field=right.querySelector(selector);
        if (field && field.parentNode === right) row.appendChild(field);
      });
      return row;
    }
    var primary=group("nflx-catalog-primary",[".full-start-new__details",".full-start-new__head"]);
    var secondary=group("nflx-catalog-secondary",[".full-start-new__rate-line",".nflx-catalog-hero__addon-meta"]);
    var heading=right.querySelector(".full-start-new__title");
    if(heading && heading.parentNode === right && heading.nextElementSibling !== primary) right.insertBefore(primary,heading.nextSibling);
    if(primary.nextElementSibling !== secondary) right.insertBefore(secondary,primary.nextSibling);
    var rate=secondary.querySelector(".full-start-new__rate-line");
    if(rate) {
      var hasRate=Array.from(rate.children).some(catalogHasVisibleContent);
      if(rate.hidden === hasRate) rate.hidden=!hasRate;
    }
    var p=!Array.from(primary.children).some(catalogHasVisibleContent);
    var q=!Array.from(secondary.children).some(catalogHasVisibleContent);
    if(primary.hidden!==p) primary.hidden=p;
    if(secondary.hidden!==q) secondary.hidden=q;
  }
  function applyCatalogFullMetadata(tpl, key) {
    var snapshot = catalogFullMetadata.get(key);
    if (!snapshot || Date.now() - snapshot.time > 600000) return;
    var right = tpl.querySelector(".full-start-new__right");
    if (!right || !snapshot.visual) return;
    unwrapCatalogMetadata(right);
    var kept = Array.from(right.children).filter(function (node) {
      return node.matches(".nflx-catalog-hero__addon-meta,.nflx-catalog-hero__overview");
    });
    Array.from(right.children).forEach(function (node) { if (kept.indexOf(node) < 0 && !node.matches(".full-start-new__title")) node.remove(); });
    var reference = kept[0] || null;
    snapshot.visual.filter(function(node){return !node.matches(".full-start-new__title");}).map(cloneCatalogMetadata).filter(Boolean).forEach(function (node) {
      right.insertBefore(node,reference);
    });
    var title = right.querySelector(".full-start-new__title");
    if (title && title.querySelector("img,svg")) title.classList.add("nflx-catalog-hero__logo");
    var extra = tpl.querySelector(".nflx-catalog-hero__snapshot");
    if (extra) {
      extra.textContent = "";
      snapshot.extra.map(cloneCatalogMetadata).filter(Boolean).forEach(function (node) { extra.appendChild(node); });
    }
    refreshCatalogMetadataVisibility(tpl);
    arrangeCatalogMetadata(right);
  }
  // Known extension adapters. Reuse SURS's registered callback with a
  // per-title render target, never broadcast a fake full event.
  function catalogMediaType(card) {
    if (card.media_type === "movie" || card.type === "movie") return "movie";
    return card.media_type === "tv" || card.type === "tv" || card.first_air_date || card.original_name ? "tv" : "movie";
  }
  function catalogStatusColor(status) {
    return {"canceled":"#FF5722","rumored":"#607D8B","returning_series":"#FFA000","pilot":"#FFA000","planned":"#42A5F5","in_production":"#42A5F5","post_production":"#42A5F5","released":"#38a564","ended":"#38a564"}[String(status || "").toLowerCase().replace(/ /g,"_")] || "";
  }
  function catalogSursCache(card) {
    var cache = Lampa.Storage.get("surs_quality_cache") || {}, item = cache["movie_" + card.id];
    return item && Date.now() - item.timestamp < 72 * 60 * 60 * 1000 && item.quality && item.quality !== "NO" ? item : null;
  }
  function applyCatalogStatus(tpl, status) {
    if (!status) return;
    var el = tpl.querySelector(".full-start-new__rate-line .full-start__status:not(.surs_quality)");
    if (!el) return;
    el.textContent = Lampa.Lang.translate("tv_status_" + String(status).toLowerCase().replace(/ /g,"_"));
    el.classList.remove("hide");
    if (window.tv_status_color) el.style.backgroundColor = catalogStatusColor(status);
  }
  var catalogStatusCache = new Map(), catalogQualityRequests = new Map();
  function getCatalogStatus(provider,key){
    var cached=catalogStatusCache.get(key);
    if(cached && (cached.pending || cached.until>Date.now()))return cached.promise;
    var record={pending:true,until:0,promise:null};
    record.promise=new Promise(function(resolve){
      var timer=setTimeout(function(){finish("");},8000);
      function finish(status){
        if(!record.pending)return;
        clearTimeout(timer);
        record.pending=false;
        record.until=Date.now()+(status?3600000:15000);
        resolve(status);
      }
      try{provider.get("tv/"+key,{},function(data){finish(data && data.status || "");},function(){finish("");});}
      catch(error){finish("");}
    });
    catalogStatusCache.set(key,record);
    if(catalogStatusCache.size>120)catalogStatusCache.delete(catalogStatusCache.keys().next().value);
    return record.promise;
  }
  function extendCatalogPreview(tpl, card, source, isCurrent) {
    var type = catalogMediaType(card);
    function quality(item) {
      if (!item || !isCurrent()) return;
      var line = tpl.querySelector(".full-start-new__rate-line");
      if (!line) return;
      var label = line.querySelector(".surs_quality");
      if (!label) { label = document.createElement("div"); line.appendChild(label); }
      label.className = "full-start__status surs_quality" + (item.isCamrip ? " camrip" : "");
      label.textContent = item.quality;
      label.style.opacity = "1";
    }
    if (window.sursQualityPlugin && type === "movie") {
      var cached = catalogSursCache(card);
      if (cached) quality(cached);
      else {
        var listeners = Lampa.Listener._listeners && Lampa.Listener._listeners.full || [];
        var handler = listeners.find(function(fn) {
          var code = Function.prototype.toString.call(fn);
          return /fetchQualityForCard\(e\.data\.movie,\s*render\)/.test(code) && /e\.object\.activity\.render\(\)/.test(code);
        });
        var requestKey = "movie_" + card.id;
        if (handler && (!catalogQualityRequests.has(requestKey) || Date.now() - catalogQualityRequests.get(requestKey) > 60000)) {
          catalogQualityRequests.set(requestKey,Date.now());
          if (catalogQualityRequests.size > 200) catalogQualityRequests.delete(catalogQualityRequests.keys().next().value);
          try { handler.call(Lampa.Listener,{type:"complite",data:{movie:Object.assign({},card,{media_type:type})},object:{activity:{render:function(){return $(tpl);}}}}); } catch(error) { console.warn("Catalog SURS adapter",error); }
        }
      }
    }
    if (type !== "tv" || !window.tv_status_color) return;
    if (card.status) { applyCatalogStatus(tpl,card.status); return; }
    var provider = Lampa.Api.sources && Lampa.Api.sources.tmdb;
    if (!provider || typeof provider.get !== "function" || !/^[1-9][0-9]*$/.test(String(card.id)) || (source && source !== "tmdb" && source !== "cub")) return;
    var key = String(card.id);
    getCatalogStatus(provider,key).then(function(status){if(isCurrent())applyCatalogStatus(tpl,status);});
  }
  function catalogCardLabels(node, data) {
    var result = [], seen = new Set();
    function add(el, text) {
      var key = String(text || "").trim().replace(/\s+/g," ").toLowerCase();
      if (key && seen.has(key)) return;
      var clone = el ? cloneCatalogMetadata(el) : document.createElement("span");
      if (!clone) return;
      if (!el) clone.textContent = text;
      if (key) seen.add(key);
      result.push(clone);
    }
    if (node) {
      var view = node.querySelector(".card__view");
      var candidates = (view ? Array.from(view.children) : []).concat(Array.from(node.children).filter(function(el){return el !== view;}));
      candidates.forEach(function (el) {
        if (el.matches(".card__img,.card__img-broken,.card__filter,.card__icons,.card__title,.card__age,.card__vote,.card__promo,.card__textbox,.card__marker,.card-watched,.card__history,.card__subscribe,img,canvas,.hide,"+catalogActionSelector)) return;
        var text = (el.textContent || "").trim();
        if (!text && !el.querySelector("img,svg") && !el.matches("svg")) return;
        add(el,text);
      });
    }
    var quality = data && (data.release_quality || data.quality);
    if (typeof quality === "string" && quality.trim()) add(null,quality);
    return result;
  }
  // Nuvio Modern Home: top-end aligned crop viewport.
  // A fractional line is never a valid visible description.
  // Scale against a 960x540 logical TV viewport, preserving proportions
  // on 1080p, 1440p and 2160p without multiplying CSS pixels by devicePixelRatio.
  function catalogLogicalScale(width,height) {
    if (width <= designMetrics.phoneWidth || (width <= designMetrics.landscapeWidth && height <= designMetrics.landscapeHeight && width > height)) return 1;
    return Math.max(designMetrics.minScale,Math.min(width / designMetrics.logicalWidth,height / designMetrics.logicalHeight));
  }
  // Reserve metadata before allocating space to decorative title artwork.
  // Measure the stationary viewport once, not the translated scroll body.
  function designViewport(width,height,headHeight,navHeight){
    var landscape=designNavigationIsSide(width,height);
    return {width:width,height:height,dp:catalogLogicalScale(width,height),available:Math.max(1,height-Math.max(0,headHeight||0)-(landscape?0:Math.max(0,navHeight||0))),bottom:landscape?0:Math.max(0,navHeight||0)};
  }
  function measureDesignViewport(){
    var head=document.querySelector(".head"),nav=document.querySelector(".navigation-bar");
    return designViewport(window.innerWidth,window.innerHeight,head?head.getBoundingClientRect().height:0,nav?nav.getBoundingClientRect().height:0);
  }
  // Geometry is shared; write only changes to avoid forcing observer feedback.
  function setDesignStyle(element,name,value){
    if(element.style.getPropertyValue(name)===value)return false;
    element.style.setProperty(name,value);
    return true;
  }
  function isDesignScreenActive(element){
    if(!element || !element.isConnected)return false;
    var activity=element.closest && element.closest(".activity");
    return !activity || activity.classList.contains("activity--active");
  }
  function catalogArtGeometry(boundary,dp){
    var mediaHeight=Math.ceil(boundary+38*dp);
    return {height:mediaHeight,fade:catalogBackdropFade(boundary,mediaHeight,dp)};
  }
  var pinnedCatalogGeometry=new WeakMap();
  function fitPinnedCatalogHero(scene,force){
    var hero=scene && scene.querySelector(".nflx-catalog-hero");
    if(!hero || !scene.isConnected)return false;
    var view=measureDesignViewport(),inset=Math.max(0,scene.getBoundingClientRect().top);
    var changed=setDesignStyle(scene,"--nflx-catalog-available",view.available+"px");
    changed=setDesignStyle(scene,"--nflx-catalog-screen-height",view.height+"px") || changed;
    changed=setDesignStyle(scene,"--nflx-catalog-top-inset",inset+"px") || changed;
    changed=setDesignStyle(hero,"max-height",catalogHeroHeightLimit(view.available,view.height,view.dp)+"px") || changed;
    var height=hero.getBoundingClientRect().height;
    if(height<=0)return false;
    var boundary=inset+height,key=[view.width,view.height,view.dp,view.available,inset,height].join(":");
    var previous=pinnedCatalogGeometry.get(scene);
    if(force || changed || !previous || previous.hero!==hero || previous.key!==key){
      var art=catalogArtGeometry(boundary,view.dp);
      setDesignStyle(scene,"--nflx-catalog-art-height",art.height+"px");
      setDesignStyle(scene,"--nflx-art-fade",art.fade.gradient);
      pinnedCatalogGeometry.set(scene,{key:key,hero:hero});
      return true;
    }
    return false;
  }
  function catalogHeroHeightLimit(available, screenHeight, dp) {
    available=Math.max(1,available);
    // Leave room for the actual catalog, even after importing verbose addons.
    return Math.max(1,Math.floor(Math.min(available*.68,Math.max(screenHeight*.52,available*.60),available-Math.min(104*dp,available*.30))));
  }
  function catalogLogoBudget(height, other, preferred, reserve) {
    return Math.max(0,Math.min(preferred,Math.floor(height-other-reserve-2)));
  }
  function catalogWholeLines(remaining, lineHeight, maxLines) {
    if (!isFinite(remaining) || !isFinite(lineHeight) || lineHeight <= 0) return 0;
    return Math.max(0,Math.min(maxLines,Math.floor((remaining - 1) / lineHeight)));
  }
  // Smooth first derivative at both ends; a fully black tail eliminates
  // fractional-pixel edges at the artwork/rows boundary.
  function catalogBackdropFade(boundary,mediaHeight,dp) {
    var end = Math.max(1,Math.min(mediaHeight-2, boundary+20*dp));
    var start = Math.max(0,Math.min(end-1,boundary-72*dp,mediaHeight*.70));
    var stops = ["rgba(0,0,0,0) 0px","rgba(0,0,0,0) "+start.toFixed(3)+"px"];
    for (var i=1;i<=16;i++) {
      var t=i/16, alpha=t*t*(3-2*t);
      stops.push("rgba(0,0,0,"+alpha.toFixed(5)+") "+(start+(end-start)*t).toFixed(3)+"px");
    }
    stops.push("#000 100%");
    return {start:start,end:end,gradient:"linear-gradient(to bottom,"+stops.join(",")+")"};
  }
  function buildCatalogHeroTemplate(data,source){
    var title=String(data.title || data.name || "");
    function setText(root,selector,text){var el=root.querySelector(selector);if(el){el.textContent=text || "";el.classList.toggle("hide",!text);}}
          var year = String(data.release_date || data.first_air_date || "").slice(0,4);
          var vote = Number(data.vote_average || 0);
          var tpl = Lampa.Template.js("full_start_new",{title:title,original_title:data.original_title || data.original_name || "",rating:vote > 0 ? Math.min(10,vote).toFixed(1) : "",tagline:"",descr:"",genres:"",time:"",seasons:"",countries:"",episodes:""});
          if (!tpl || !tpl.querySelector(".full-start-new__right")) return null;
          var runtime=Number(data.runtime || (Array.isArray(data.episode_run_time) && data.episode_run_time[0]) || 0);
          setText(tpl,".full-start-new__head",[runtime>0?Math.round(runtime)+" мин":"",year].filter(Boolean).join(" · "));
          var genres = Array.isArray(data.genres) ? data.genres.map(function (g) { return typeof g === "string" ? g : g && g.name; }).filter(Boolean) : [];
          if (!genres.length && Array.isArray(data.genre_ids)) {
            var genreProvider=Lampa.Api.sources && Lampa.Api.sources.tmdb;
            if (genreProvider && typeof genreProvider.getGenresNameFromIds === "function" && ((data.source || source || "tmdb") === "tmdb")) {
              try { genres=genreProvider.getGenresNameFromIds(catalogMediaType(data),data.genre_ids) || []; } catch(error) {}
            }
          }
          genres=genres.slice(0,1).join(" · ");
          setText(tpl,".full-start-new__details",genres);
          var rate = tpl.querySelector(".rate--tmdb");
          if (rate) rate.classList.toggle("hide",!(vote > 0));
          [["imdb",data.imdb_rating],["kp",data.kp_rating]].forEach(function (pair) {
            var el = tpl.querySelector(".rate--" + pair[0]);
            if (el && Number(pair[1]) > 0) { el.classList.remove("hide"); if(el.firstElementChild) el.firstElementChild.textContent = String(pair[1]); }
          });
          var right = tpl.querySelector(".full-start-new__right");
          // Unpopulated template placeholders are not useful in a catalog.
          Array.from(right.querySelectorAll(".full-start-new__tagline,.full-start-new__reactions")).forEach(function (node) { node.remove(); });
          var metadata = document.createElement("div"), snapshot = document.createElement("div"), addons = document.createElement("div"), labels = document.createElement("div");
          labels.className = "nflx-catalog-hero__card-labels";
          metadata.className = "nflx-catalog-hero__addon-meta";
          metadata.hidden = true;
          snapshot.className = "nflx-catalog-hero__snapshot";
          addons.className = "nflx-catalog-hero__providers";
          metadata.appendChild(labels);
          metadata.appendChild(snapshot);
          metadata.appendChild(addons);
          right.appendChild(metadata);
          var metadataKey = catalogMetadataKey(data,source);
          applyCatalogFullMetadata(tpl,metadataKey);
          var overview = document.createElement("div");
          overview.className = "nflx-catalog-hero__overview";
          overview.textContent = data.overview || data.description || "";
          overview.hidden = true;
          if (overview.textContent) tpl.querySelector(".full-start-new__right").appendChild(overview);
          // The hero never joins Lampa's D-pad collection; posters remain the only entry points on TV.
          Array.from(tpl.querySelectorAll(".selector")).forEach(function (el) { el.classList.remove("selector","focus"); });
    arrangeCatalogMetadata(right);
    return {tpl:tpl,right:right,addons:addons,overview:overview,labels:labels,title:title};
  }
  // Shared catalog hero controller; embedded rows preserve their native
  // horizontal Scroll and do not reserve height on the parent activity.
  // Summarize the entire native collection rather than its first shelf page.
  // Match Api.favorite's media filter; animation stays in its movie/TV group.
  function libraryCollectionStats(cards){
    if(!Array.isArray(cards))return null;
    var list=uniqueLibraryCards(cards.filter(function(card){return card && typeof card==="object";}));
    var tv=list.filter(function(card){return libraryMediaType(card)==="tv";}).length;
    var best=list.map(function(card,index){
      var title=String(card.title || card.name || "").trim();
      var score=Number(card.vote_average);
      return {title:title,score:score,index:index};
    }).filter(function(entry){return entry.title && Number.isFinite(entry.score) && entry.score>0 && entry.score<=10;})
      .sort(function(a,b){return b.score-a.score || a.index-b.index;});
    return {total:list.length,movies:list.length-tv,tv:tv,best:best.slice(0,3).map(function(entry){return {title:entry.title,score:entry.score};})};
  }
  function libraryCollectionPreview(card,ru){
    var data=card && card.data;
    if(!data || !data.nflx_collection || !data.title || data.id)return null;
    if(data.nflx_collection==="nflx-create")return {title:ru?"Создать коллекцию":"Create collection",caption:ru?"Мои коллекции":"My collections",count:null,movies:null,tv:null,best:[]};
    var stats=data.nflx_collection_stats;
    var count=stats?stats.total:Number(data.count);
    return {title:String(data.title),count:Number.isFinite(count) && count>=0?Math.floor(count):null,
      movies:stats?stats.movies:null,tv:stats?stats.tv:null,best:stats?stats.best:[],
      caption:ru?"Мои коллекции":"My collections"};
  }
  function personCatalogPreview(data,ru){
    if(!data || data.blocked || data.adult || data.lgbt || !(data.media_type==="person" || data.profile_path && !data.poster_path && !data.first_air_date && !data.release_date || data.known_for_department && !data.poster_path && !data.first_air_date && !data.release_date) || !data.name)return null;
    var labels={Acting:ru?"Актёрская деятельность":"Acting",Directing:ru?"Режиссура":"Directing",Writing:ru?"Сценарии":"Writing",Production:ru?"Продюсирование":"Production"};
    return {title:String(data.name),caption:labels[data.known_for_department] || (ru?"Персона":"Person"),count:null,movies:null,tv:null,best:[],portrait:data.profile_path || "",known:(Array.isArray(data.known_for)?data.known_for:[]).map(function(card){return card.title || card.name;}).filter(Boolean).slice(0,3)};
  }
  function nativeTorrentPreviewData(data){
    if(!data || !data.data || !data.data.movie || !data.data.movie.id)return null;
    var movie=data.data.movie;
    if(!(movie.title || movie.name))return null;
    return Object.assign({},movie,{poster_path:movie.poster_path || undefined,source:movie.source || data.source});
  }
  function attachCatalogHero(comp,object,name,embedded) {
    if(!comp || !comp.use || !comp.scroll || !comp.scroll.render || !embedded && !comp.scroll.minus)return comp;
        var hero = document.createElement("section");
        hero.className = "nflx-catalog-hero";
        hero.hidden = true;
        var art = document.createElement("div");
        art.className = "nflx-catalog-hero__art";
        art.setAttribute("aria-hidden","true");
        art.hidden = true;
        var selected = null, pending = null, timer = null, serial = 0, dead = false, paused = false, bound = new WeakSet();
        var labelObserver = null, labelTimer = null, cancelArtwork=null, retryArtwork=false;
        function stopArtwork(){
          var cancelled=cancelArtwork && cancelArtwork();
          cancelArtwork=null;
          return !!cancelled;
        }
        var initialGate = null, initialDone = false, initialTimer = null;
        var sceneGeometryKey = "", scenePaintKey = "", sceneHeight = 0, artworkTimer = null, resumeFrame = null;
        var fitObserver = null, fitResizeObserver = null, fitTimer = null, fitTarget = null;
        var fitOptions = {childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["class","style","src","hidden"]};
        // Native build() emits and appends its cards synchronously, then
        // immediately hides the activity loader. Defer only that first
        // completion, never pagination or subsequent focus changes.
        function finishInitial() {
          var gate = initialGate;
          if (!gate || dead || paused) return;
          if (!comp.render(true).isConnected) return;
          clearTimeout(initialTimer);
          initialTimer = null;
          initialGate = null;
          initialDone = true;
          try { if (!hero.hidden) layout(); }
          catch(error) { console.warn("Catalog initial layout",error); }
          finally {
            comp.render(true).classList.remove("nflx-catalog-preparing");
            gate.loader.call(gate.activity,false);
            if (gate.toggleRequested) gate.toggle.call(gate.activity);
          }
        }
        function maybeFinishInitial() {
          var gate = initialGate;
          if (gate && gate.built && gate.baseReady && gate.assets === 0) finishInitial();
        }
        function holdInitialAsset(version) {
          var gate = initialGate;
          if (!gate || gate.version !== version) return function(){};
          gate.assets++;
          var settled = false;
          return function() {
            if (settled) return;
            settled = true;
            if (initialGate !== gate || gate.version !== version) return;
            gate.assets = Math.max(0,gate.assets-1);
            maybeFinishInitial();
          };
        }
        function prepareInitial() {
          var gate = initialGate;
          if (!gate || !gate.built || dead || paused || !comp.render(true).isConnected) return;
          if (!pending && !selected) { finishInitial(); return; }
          try {
            if (hero.hidden || pending && pending !== selected) show(pending || selected);
            if (gate.expired) finishInitial();
            else maybeFinishInitial();
          } catch(error) {
            console.warn("Catalog initial preview",error);
            finishInitial();
          }
        }
        if (!embedded && typeof comp.build === "function") {
          var nativeBuild = comp.build;
          comp.build = function() {
            var activity = comp.activity;
            if (!initialDone && !initialGate && !hero.parentNode) mount();
            if (initialDone || initialGate || !hero.parentNode || !activity || typeof activity.loader !== "function" || typeof activity.toggle !== "function") return nativeBuild.apply(this,arguments);
            var gate = initialGate = {activity:activity,loader:activity.loader,toggle:activity.toggle,toggleRequested:false,built:false,baseReady:false,assets:0,version:0,expired:false};
            comp.render(true).classList.add("nflx-catalog-preparing");
            activity.loader = function(status) { if (status !== false) return gate.loader.call(this,status); };
            activity.toggle = function() { gate.toggleRequested = true; };
            try { return nativeBuild.apply(this,arguments); }
            finally {
              activity.loader = gate.loader;
              activity.toggle = gate.toggle;
              gate.built = true;
              initialTimer = setTimeout(function() {
                if (initialGate !== gate || dead) return;
                gate.expired = true;
                prepareInitial();
              },2500);
              // The ActivitySlide may still be attaching the component when a
              // cached result invokes build synchronously during create().
              setTimeout(function(){if(initialGate === gate) prepareInitial();},0);
            }
          };
        }
        function stopLabels() {
          if (labelObserver) labelObserver.disconnect();
          labelObserver = null;
          clearTimeout(labelTimer);
        }
        function refreshLabels() {
          if (!selected || dead || paused) return;
          var target = hero.querySelector(".nflx-catalog-hero__card-labels");
          if (!target) return;
          target.textContent = "";
          catalogCardLabels(selected.render(true),previewData(selected)).forEach(function(el){target.appendChild(el);});
          refreshCatalogMetadataVisibility(hero);
        }
        function observeLabels() {
          stopLabels();
          refreshLabels();
          if (!selected || typeof MutationObserver !== "function") return;
          labelObserver = new MutationObserver(function(){clearTimeout(labelTimer);labelTimer=setTimeout(refreshLabels,80);});
          labelObserver.observe(selected.render(true),{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["class","style","src","title"]});
        }
        function stopMetadataFit() {
          clearTimeout(fitTimer);
          fitTimer = null;
          if (fitObserver) fitObserver.disconnect();
          if (fitResizeObserver) fitResizeObserver.disconnect();
          if (fitTarget) fitTarget.removeEventListener("load",scheduleMetadataFit,true);
          fitTarget = null;
          fitObserver = null;fitResizeObserver = null;
        }
        function scheduleMetadataFit() {
          if (dead || paused || fitTimer !== null || !isDesignScreenActive(hero)) return;
          fitTimer = setTimeout(function() {
            fitTimer = null;
            if (!dead && !paused && isDesignScreenActive(hero)) layout();
          },16);
        }
        function observeMetadataFit(tpl) {
          if(fitTarget===tpl)return;
          stopMetadataFit();
          fitTarget = tpl;
          if (typeof MutationObserver === "function") {
            fitObserver = new MutationObserver(scheduleMetadataFit);
            fitObserver.observe(tpl,fitOptions);
          }
          if (typeof ResizeObserver === "function") {
            fitResizeObserver = new ResizeObserver(scheduleMetadataFit);
            fitResizeObserver.observe(hero);
          }
          tpl.addEventListener("load",scheduleMetadataFit,true);
          if (document.fonts && document.fonts.ready) document.fonts.ready.then(function() {
            if (fitTarget === tpl) scheduleMetadataFit();
          });
        }
        function fitMetadata(available, allowResize) {
          var tpl = hero.querySelector(".full-start-new"), right = tpl && tpl.querySelector(".full-start-new__right");
          if (!tpl || !right || hero.hidden || !hero.clientHeight) return;
          var overview = right.querySelector(".nflx-catalog-hero__overview");
          // Do not observe our own measurement writes.
          if (fitObserver) fitObserver.disconnect();
          try {
            if (allowResize) hero.style.minHeight = "";
            else if (sceneHeight > 0) hero.style.minHeight = sceneHeight + "px";
            hero.classList.remove("nflx-fit-compact","nflx-fit-text-title");
            hero.style.removeProperty("--nflx-logo-budget");
            arrangeCatalogMetadata(right);
            var heading = right.querySelector(".full-start-new__title");
            var logo = heading && heading.querySelector("img,svg");
            if (logo) {
              heading.classList.add("nflx-catalog-hero__logo");
              var fallback=heading.querySelector(".nflx-catalog-logo-fallback");
              if (!fallback) {
                fallback=document.createElement("span");
                fallback.className="nflx-catalog-logo-fallback";
                fallback.textContent=String(previewData(selected) && (previewData(selected).title || previewData(selected).name) || logo.getAttribute("alt") || "");
                heading.appendChild(fallback);
              }
            }
            if (overview) { overview.hidden = true; overview.style.maxHeight = ""; }
            function budget() {
              var style = window.getComputedStyle(tpl);
              return Math.max(0,tpl.clientHeight - (parseFloat(style.paddingTop)||0) - (parseFloat(style.paddingBottom)||0));
            }
            function used() { return right.getBoundingClientRect().height; }
            var dp = catalogLogicalScale(window.innerWidth,window.innerHeight);
            var reserve = overview && overview.textContent.trim() ? Math.ceil(24*dp) : 0;
            function fitLogo(extra) {
              if (!logo || !heading) return;
              hero.style.removeProperty("--nflx-logo-budget");
              var preferred = Math.max(1,Math.ceil(heading.getBoundingClientRect().height));
              var other = Math.max(0,used()-heading.getBoundingClientRect().height);
              var limit = catalogLogoBudget(budget(),other,preferred,extra);
              hero.style.setProperty("--nflx-logo-budget",Math.max((window.innerHeight<=500 && window.innerWidth>window.innerHeight ? 40 : 56)*dp,limit)+"px");
              if ((logo.tagName === "IMG" && logo.complete && !logo.naturalWidth) && fallback && fallback.textContent) hero.classList.add("nflx-fit-text-title");
            }
            fitLogo(reserve);
            if (used()+reserve > budget()-2 || hero.classList.contains("nflx-fit-text-title")) {
              hero.classList.add("nflx-fit-compact");
              hero.classList.remove("nflx-fit-text-title");
              fitLogo(reserve);
            }
            if (used() > budget()-2) {
              // Preserve native and extension metadata at readable sizes.
              // Only grow the scene if necessary; never shrink it on focus.
              var padding = tpl.clientHeight - budget();
              var maxHero = catalogHeroHeightLimit(available,window.innerHeight,dp);
              var target = Math.min(maxHero,Math.ceil(used()+padding+2));
              if(target > hero.clientHeight) hero.style.minHeight=target+"px";
            }
            if (!overview || !overview.textContent.trim()) return;
            // Resolve actual line-height after media queries and plugin styles.
            overview.hidden = false;
            var style=window.getComputedStyle(overview);
            var lineHeight=parseFloat(style.lineHeight) || (parseFloat(style.fontSize)||14)*1.42857;
            var rightStyle=window.getComputedStyle(right);
            var gap=parseFloat(rightStyle.rowGap || rightStyle.gap)||0;
            overview.hidden=true;
            var small=hero.classList.contains("nflx-catalog-hero--touch") && window.innerWidth<=1000;
            var cap=small ? (window.innerHeight>=window.innerWidth ? 2 : 1) : 4;
            var count=catalogWholeLines(budget()-used()-gap,lineHeight,cap);
            // Verify the actual rendered result; fractional CSS pixels and
            // third-party wrappers can add extra space beyond the estimate.
            while(count>0) {
              overview.style.setProperty("--nflx-overview-lines",String(count));
              overview.style.setProperty("-webkit-line-clamp",String(count));
              overview.style.maxHeight=(count*lineHeight+0.25)+"px";
              overview.hidden=false;
              if (used()<=budget()-0.5) break;
              overview.hidden=true;
              count--;
            }
            if (!count) overview.hidden=true;
          } finally {
            if (fitObserver && fitTarget === tpl && !paused && !dead) fitObserver.observe(tpl,fitOptions);
          }
        }
        function layout() {
          var root = comp.render(true);
          var mode=document.body.classList;
          if (dead || paused || !root || !root.isConnected || !root.clientWidth || (embedded ? (name === "person_credits" ? !root.closest(".nflx-person-screen") || !root.closest(".activity--active") : name === "company_credits" ? !root.closest(".nflx-company-screen") || !root.closest(".activity--active") : !mode.contains("nflx--detail")) : !mode.contains("nflx--catalog") || mode.contains("nflx--detail"))) return;
          var tv = typeof Lampa.Platform.tv === "function" && Lampa.Platform.tv();
          var touch = typeof navigator !== "undefined" && navigator.maxTouchPoints > 0;
          hero.classList.toggle("nflx-catalog-hero--touch",!tv && (Lampa.Platform.screen("mobile") || touch || root.clientWidth <= designMetrics.phoneWidth));
          var view=measureDesignViewport(),available=view.available;
          setDesignStyle(root,"--nflx-catalog-available",Math.max(1,available) + "px");
          // The screen-coordinate backdrop and the catalog reservation are
          // deliberately separate. Nuvio adds title line height + 14 dp.
          setDesignStyle(root,"--nflx-catalog-screen-height",window.innerHeight + "px");
          // Extend only artwork into the reserved native header area. Keep
          // the metadata and the native scroll reservation in normal flow.
          var topInset=embedded ? parseFloat(window.getComputedStyle(root).paddingTop)||0 : Math.max(0,root.getBoundingClientRect().top);
          setDesignStyle(root,"--nflx-catalog-top-inset",topInset + "px");
          setDesignStyle(hero,"--nflx-catalog-available",Math.max(1,available) + "px");
          var geometryKey = [window.innerWidth,window.innerHeight,root.clientWidth,Math.round(available),Math.round(topInset*100)/100].join(":");
          var geometryChanged = geometryKey !== sceneGeometryKey;
          // Only the first reveal and a real viewport change may alter the
          // reserved height. A different title or a late badge must not
          // resize the backdrop underneath a running image crossfade.
          var cap = catalogHeroHeightLimit(available,view.height,view.dp);
          setDesignStyle(hero,"max-height",cap + "px");
          var allowResize = geometryChanged || !sceneHeight || sceneHeight > cap || !!initialGate;
          if (!hero.hidden && hero.clientHeight) {
            fitMetadata(Math.max(1,available),allowResize);
            sceneHeight = Math.min(cap,Math.ceil(hero.getBoundingClientRect().height));
            hero.style.minHeight = sceneHeight + "px";
            sceneGeometryKey = geometryKey;
          }
          // The bottom fade spans the actual metadata/row boundary even
          // when plugin metadata changes the reserved hero height.
          // Match the CSS logical scale even on 4K and ultrawide viewports.
          var dp = view.dp;
          var boundary = topInset + hero.getBoundingClientRect().height;
          var artGeometry=catalogArtGeometry(boundary,dp),mediaHeight=artGeometry.height,fade=artGeometry.fade;
          var paintKey = [geometryKey,mediaHeight,fade.start,fade.end].join(":");
          if (scenePaintKey !== paintKey) {
            scenePaintKey = paintKey;
            root.style.setProperty("--nflx-catalog-art-height",mediaHeight + "px");
            root.style.setProperty("--nflx-art-fade",fade.gradient);
            if (!embedded && Lampa.Layer && Lampa.Layer.update) Lampa.Layer.update(root);
            var port = comp.scroll.render(true);
            if (port && port.clientHeight > 0) root.style.setProperty("--nflx-catalog-rows-height",port.clientHeight + "px");
          }
        }
        function mount() {
          var root = comp.render(true), port = comp.scroll.render(true);
          if (!root || !port || hero.parentNode) return;
          if(embedded){
            var head=root.querySelector(".items-line__head"),body=root.querySelector(".items-line__body");
            if(!body)return;
            root.classList.add("nflx-related-scope","nflx-uniform-rail");
            root.insertBefore(art,head || body);root.insertBefore(hero,head || body);
            return;
          }
          // Do not override an existing explorer or other plugin's height reservation.
          if (port.mheight) return;
          root.classList.add("nflx-catalog-scene");
          root.insertBefore(hero,port.parentNode === root ? port : root.firstChild);
          root.insertBefore(art,hero);
          comp.scroll.minus(hero);
        }
        function setText(root, selector, text) {
          var el = root.querySelector(selector);
          if (el) { el.textContent = text || ""; el.classList.toggle("hide",!text); }
        }
        function open() {
          if (!selected || dead || paused || !hero.isConnected) return;
          var node = selected.render(true);
          if (!node || !node.isConnected) return;
          // Use the original catalog card activation, including plugin hooks.
          if (typeof node.trigger === "function") node.trigger("hover:enter");
          else $(node).trigger("hover:enter");
        }
        function previewData(card){
          return card && (name==="mytorrents"?nativeTorrentPreviewData(card.data):card.data);
        }
        function collectionPreview(card){
          var ru=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;
          if(name==="bookmarks")return libraryCollectionPreview(card,ru);
          if(card && card.data){
            var person=personCatalogPreview(card.data,ru);
            if(person)return person;
          }
          if(name==="mytorrents" && card && card.data && !previewData(card) && card.data.title){
            return {title:String(card.data.title),caption:ru?"Мои торренты":"My torrents",count:null,movies:null,tv:null,best:[]};
          }
          return null;
        }
        function showCollection(card,model){
          if(selected===card && !hero.hidden && hero.classList.contains("nflx-collection-preview"))return;
          clearTimeout(timer);clearTimeout(artworkTimer);
          // Invalidate all in-flight film artwork, logos, and addon metadata.
          serial++;stopArtwork();retryArtwork=false;selected=card;pending=card;
          if(initialGate){initialGate.version=serial;initialGate.assets=0;initialGate.baseReady=true;}
          stopLabels();stopMetadataFit();
          art.replaceChildren();art.hidden=true;
          var tpl=document.createElement("div"),body=document.createElement("div"),right=document.createElement("div");
          tpl.className="full-start-new";body.className="full-start-new__body";right.className="full-start-new__right";
          var heading=document.createElement("div");heading.className="full-start-new__title";heading.textContent=model.title;
          var caption=document.createElement("div");caption.className="nflx-library-preview-caption";caption.textContent=model.caption;
          right.appendChild(caption);right.appendChild(heading);
          var ru=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;
          var fields=[[ru?"Всего":"Total",model.count],[ru?"Фильмы":"Movies",model.movies],[ru?"Сериалы":"TV series",model.tv]];
          var details=document.createElement("div");details.className="nflx-library-preview-stats";
          fields.forEach(function(field){
            if(field[1]===null || field[1]===undefined)return;
            var entry=document.createElement("span");entry.className="nflx-library-preview-stat";
            var value=document.createElement("strong");value.textContent=String(field[1]);
            var label=document.createElement("span");label.textContent=field[0];
            entry.appendChild(value);entry.appendChild(label);details.appendChild(entry);
          });
          if(details.childElementCount)right.appendChild(details);
          if(model.best && model.best.length){
            var best=document.createElement("div");best.className="nflx-library-preview-best";
            var label=document.createElement("div");label.className="nflx-library-preview-best-label";
            label.textContent=ru?"Лучшие по оценкам TMDB":"Top rated on TMDB";best.appendChild(label);
            var titles=document.createElement("div");titles.className="nflx-library-preview-best-titles";
            titles.textContent=model.best.map(function(entry){return entry.title+" ("+entry.score.toFixed(1)+")";}).join(" · ");
            best.appendChild(titles);right.appendChild(best);
          }
          if(model.known && model.known.length){
            var known=document.createElement("div");known.className="nflx-catalog-hero__overview";known.textContent=(ru?"Известные работы: ":"Known for: ")+model.known.join(" · ");right.appendChild(known);
          }
          body.appendChild(right);tpl.appendChild(body);
          if(model.portrait){
            var portrait=document.createElement("img");portrait.className="nflx-person-preview-portrait";portrait.alt="";
            portrait.onerror=function(){portrait.remove();};
            try{portrait.src=Lampa.Api.img(model.portrait,"w500");tpl.appendChild(portrait);}catch(error){}
          }
          hero.classList.add("nflx-collection-preview");hero.replaceChildren(tpl);hero.hidden=false;
          arrangeCatalogMetadata(right);layout();
          if(initialGate)maybeFinishInitial();
        }
        function clearPreview(){
          serial++;stopArtwork();retryArtwork=false;clearTimeout(timer);clearTimeout(artworkTimer);selected=null;pending=null;
          stopLabels();stopMetadataFit();art.replaceChildren();art.hidden=true;hero.replaceChildren();hero.hidden=true;
          if(initialGate){initialGate.baseReady=true;initialGate.assets=0;maybeFinishInitial();}
          if(!embedded && Lampa.Layer && Lampa.Layer.update)Lampa.Layer.update(comp.render(true));
        }
        function show(card) {
          if (dead || paused || !card || !hero.parentNode) return;
          var collection=collectionPreview(card);
          if(collection){showCollection(card,collection);return;}
          var node = card.render(true), data = previewData(card);
          if (!node || !data || !data.id || !(data.title || data.name) || data.blocked || data.adult || data.lgbt) {clearPreview();return;}
          if (selected === card && !hero.hidden && !retryArtwork) {if(embedded){refreshLabels();layout();}return;}
          hero.classList.remove("nflx-collection-preview");
          selected = card;
          var version = ++serial, title = String(data.title || data.name);
          stopArtwork();retryArtwork=false;
          if (initialGate) { initialGate.version = version; initialGate.assets = 0; initialGate.baseReady = false; }
          var built=buildCatalogHeroTemplate(data,object.source);
          if(!built){if(initialGate)finishInitial();return;}
          var tpl=built.tpl,right=built.right,addons=built.addons;
          // Probe alternate image sizes and the poster before giving up.
          var paths = heroArtworkCandidates(data);
          Array.from(art.querySelectorAll("img:not(.nflx-art-ready)")).forEach(function(img){img.remove();});
          if (paths.length) {
            var backdropReady = holdInitialAsset(version);
            cancelArtwork=loadHeroImage(paths.map(function(entry){return entry.url;}),function(image,url){
              if (dead || paused || serial !== version) {backdropReady();return;}
              if(!image){
                clearTimeout(artworkTimer);art.textContent="";art.hidden=true;backdropReady();return;
              }
              image.alt="";
              var chosen=paths.find(function(entry){return entry.url===url;});
              if(chosen && chosen.poster)image.classList.add("nflx-catalog-hero__poster");
              art.appendChild(image);art.hidden=false;
              image.getBoundingClientRect();
              image.classList.add("nflx-art-ready");
              clearTimeout(artworkTimer);
              artworkTimer=setTimeout(function(){
                if(dead || !art.contains(image))return;
                var ready=Array.from(art.querySelectorAll("img.nflx-art-ready")),index=ready.indexOf(image);
                if(index>=0)ready.slice(0,index).forEach(function(old){old.remove();});
              },450);
              backdropReady();
            },3000);
          } else {
            clearTimeout(artworkTimer);art.textContent="";art.hidden=true;
          }
          // A plugin can supply display-only metadata asynchronously for this preview.
          function addMetadata(value) {
            if (dead || paused || serial !== version || value == null) return;
            var element = value.jquery ? value[0] : value;
            if (element && element.nodeType === 1) {
              var copy = cloneCatalogMetadata(element);
              if (copy) addons.appendChild(copy);
            }
            else if (typeof value === "string" || typeof value === "number") {
              var label = document.createElement("span");
              label.textContent = String(value);
              addons.appendChild(label);
            }
            refreshCatalogMetadataVisibility(tpl);
          }
          stopMetadataFit();
          arrangeCatalogMetadata(right);
          hero.replaceChildren(tpl);
          hero.hidden = false;
          observeMetadataFit(tpl);
          observeLabels();
          layout();
          extendCatalogPreview(tpl,data,data.source || object.source,function(){return !dead && !paused && serial === version;});
          // Add-on authors receive an isolated preview context; existing full
          // plugins still run unmodified when the user opens the real card.
          Lampa.Listener.send("catalog_hero",{type:"build",component:name,card:data,object:object,body:$(tpl),root:$(hero),open:open,addMetadata:addMetadata,isCurrent:function(){return !dead && !paused && serial === version;}});
          if (feedLogosEnabled()) {
            var identity = feedLogoIdentity({data:data,source:object.source});
            if (identity) {
              var logoReady = function(){};
              getFeedLogo(identity,String(Lampa.Storage.get("language","ru") || "ru")).then(function (url) {
              if (!url || dead || paused || serial !== version || !feedLogosEnabled()) { logoReady(); return; }
              var heading = tpl.querySelector(".full-start-new__title");
              if (!heading || heading.querySelector("img,svg") || heading.classList.contains("hide")) { logoReady(); return; }
              var logo = document.createElement("img");
              logo.alt = title;
              logo.onload = function () {
                if (!dead && !paused && serial === version && feedLogosEnabled() && !heading.querySelector("img,svg") && tpl.contains(heading)) {
                  heading.replaceChildren(logo);
                  heading.classList.add("nflx-catalog-hero__logo");
                }
                logoReady();
              };
              logo.onerror = logoReady;
              logo.src = url;
            },logoReady);
            }
          }
          if (initialGate && initialGate.version === version) {
            initialGate.baseReady = true;
            maybeFinishInitial();
          }
        }
        function schedule(card,delay) {
          if (!card || dead) return;
          clearTimeout(timer);
          pending = card;
          if (paused) return;
          timer = setTimeout(function () { if (!dead && !paused && pending === card) { if(initialGate) prepareInitial(); else try{show(card);}catch(error){console.warn("Netflix focus preview",error);clearPreview();} } },initialGate ? 0 : delay);
        }
        function bind(card) {
          if (!card || !card.use || !card.data || bound.has(card)) return;
          var collection=collectionPreview(card);
          if(collection){
            bound.add(card);
            card.use({
              onCreate:function(){if((name!=="bookmarks" || card.data.nflx_collection===object.nflx_collection || !object.nflx_collection) && !selected && !pending)schedule(card,0);},
              onFocus:function(){schedule(card,0);},
              onTouch:function(){schedule(card,0);}
            });
            return;
          }
          var data=previewData(card);
          if (!data || !data.id || !(data.title || data.name) || data.blocked || data.adult || data.lgbt) {
            bound.add(card);card.use({onFocus:clearPreview,onTouch:clearPreview});return;
          }
          bound.add(card);
          card.use({
            onFocus:function () { schedule(card,450); },
            onTouch:function () { schedule(card,450); },
            onEnter:function () { clearTimeout(timer); pending = card; },
            onCreate:function () {
              if (!pending && !selected) schedule(card,0);
            },
            onDestroy:function () { if (pending === card) { clearTimeout(timer); pending = null; } }
          });
        }
        if(embedded){
          mount();
          function valid(card){return card && card.data && card.data.id && (card.data.title || card.data.name) && !card.data.adult && !card.data.blocked && !card.data.lgbt;}
          function resume(force){
            if(dead)return;
            if(!isDesignScreenActive(comp.render(true)))return;
            var bounds=comp.render(true).getBoundingClientRect();
            if(!force && (bounds.bottom<=0 || bounds.top>=window.innerHeight))return;
            paused=false;
            mount();
            if(!selected){var first=(comp.items || []).find(valid);if(first)show(first);}
            else {var tpl=hero.querySelector(".full-start-new");if(tpl){applyCatalogFullMetadata(tpl,catalogMetadataKey(selected.data,object.source));observeMetadataFit(tpl);}observeLabels();}
            layout();
          }
          var root=comp.render(true);
          function safeResume(){try{resume();}catch(error){console.warn("Netflix related preview",error);}}
          root.nflxCatalogResume=safeResume;
          comp.use({
            onActive:function(card){if(valid(card))schedule(card,100);},
            onToggle:function(){try{resume(true);}catch(error){console.warn("Netflix related preview",error);}},
            onVisible:function(){if(!selected)safeResume();},
            onDestroy:function(){dead=true;serial++;stopArtwork();clearTimeout(timer);clearTimeout(artworkTimer);stopLabels();stopMetadataFit();delete root.nflxCatalogResume;hero.remove();art.remove();}
          });
          return comp;
        }
        comp.use({
          onCreate:mount,
          onEmpty:function(){
            if(name!=="favorite" && name!=="bookmarks" && name!=="mytorrents" && name!=="relise" && name!=="subscribes" && name!=="myperson" && name!=="recomend" && name!=="watch_history")return;
            clearTimeout(timer);clearTimeout(artworkTimer);pending=null;selected=null;serial++;stopArtwork();retryArtwork=false;
            stopLabels();stopMetadataFit();hero.hidden=true;art.hidden=true;
            hero.replaceChildren();art.replaceChildren();
            if(comp.scroll && comp.scroll.minus)comp.scroll.minus(hero);
          },
          onInstance:function (item) {
            if (isCatalogGridScreen(name)) bind(item);
            else if (item && item.use) item.use({
              onInstance:bind,
              onActive:function(card){
                if(collectionPreview(card)){
                  clearTimeout(timer);pending=card;
                  if(!paused){if(initialGate)prepareInitial();else show(card);}
                }else if(name==="bookmarks" && card && card.data && card.data.id && hero.classList.contains("nflx-collection-preview")){
                  schedule(card,0);
                }
              },
              onAppend:function(card) {
                var row = item.render(true), node = card && card.render && card.render(true);
                if (!row || !node || !node.classList.contains("card") || !node.querySelector(".card__view")) return;
                // Keep native non-film rows untouched. Match More to the first real card.
                if (!row.classList.contains("nflx-uniform-rail")) {
                  row.classList.add("nflx-uniform-rail");
                  if (node.classList.contains("card--wide")) row.classList.add("nflx-uniform-rail--wide");
                  else if (node.classList.contains("card--collection")) row.classList.add("nflx-uniform-rail--collection");
                }
              }
            });
          },
          onStart:function () {
            var returning=paused;
            paused=false; mount();
            if(resumeFrame!==null)cancelAnimationFrame(resumeFrame);
            // Native Activity.start() calls component.start() BEFORE setting
            // activity--active and emitting activity:start (which sets body CSS).
            // All geometry and snapshot restoration must happen afterwards.
            resumeFrame=requestAnimationFrame(function(){
              resumeFrame=null;
              if(dead || paused || !document.body.classList.contains("nflx--catalog") || document.body.classList.contains("nflx--detail"))return;
              if(returning){sceneHeight=0;sceneGeometryKey="";scenePaintKey="";hero.style.minHeight="";hero.style.maxHeight="";hero.style.removeProperty("--nflx-logo-budget");}
              if(initialGate){layout();prepareInitial();return;}
              if(pending && pending!==selected)schedule(pending,0);
              else if(selected && retryArtwork){show(selected);}
              else if(selected && !collectionPreview(selected)){
                var activeData=previewData(selected);
                if(!activeData)return;
                applyCatalogFullMetadata(hero,catalogMetadataKey(activeData,object.source));
                var tpl=hero.querySelector(".full-start-new");if(tpl)observeMetadataFit(tpl);
                var activeVersion=serial;
                observeLabels();extendCatalogPreview(hero,activeData,activeData.source || object.source,function(){return !dead && !paused && serial===activeVersion;});
              }
              layout();
            });
          },
          onResize:layout,
          onPause:function () { if(initialGate){clearTimeout(initialTimer);initialGate=null;initialDone=true;comp.render(true).classList.remove("nflx-catalog-preparing");if(comp.activity && comp.activity.loader)comp.activity.loader(false);} paused = true; serial++; retryArtwork=stopArtwork() || retryArtwork; if(resumeFrame!==null){cancelAnimationFrame(resumeFrame);resumeFrame=null;} clearTimeout(timer); stopLabels(); stopMetadataFit(); },
          onDestroy:function () { dead = true; serial++; stopArtwork(); if(resumeFrame!==null){cancelAnimationFrame(resumeFrame);resumeFrame=null;} clearTimeout(timer); clearTimeout(initialTimer); clearTimeout(artworkTimer); initialGate = null; stopLabels(); stopMetadataFit(); hero.remove(); art.remove(); }
        });
    return comp;
  }
  // Native bookmarks = category registers + folder tiles + media rails.
  // Native favorite = paginated contents. Keep both original component trees.
  // Keep the native registers and media-card factories, but show only the
  // selected collection, split into two independently paginated shelves.
  // Named local collections, inspired by Custom Favorites (levende).
  // Own storage and IDs; never change the user's native Favorite records.
  // Personalization is based on explicit library state, never on a global
  // request filter. Smart lists are computed views and never mutate bookmarks.
  function uniqueLibraryCards(cards){
    var seen=new Set();
    return cards.filter(function(card){var key=localCollectionCardKey(card);if(!key || seen.has(key))return false;seen.add(key);return true;});
  }
  function smartLibraryViews(native,local,ru,now){
    native=native || {};local=local || [];
    function get(key){return Array.isArray(native[key])?native[key]:[];}
    var all=uniqueLibraryCards(["book","like","look","scheduled","wath","viewed","continued","history","thrown"].reduce(function(cards,key){return cards.concat(get(key));},[]).concat(local.reduce(function(cards,entry){return cards.concat(entry.cards || []);},[])));
    var viewed=new Set(get("viewed").map(localCollectionCardKey)),thrown=new Set(get("thrown").map(localCollectionCardKey));
    var candidates=all.filter(function(card){var key=localCollectionCardKey(card);return !viewed.has(key) && !thrown.has(key);});
    function rating(card){var score=Number(card.vote_average);return Number.isFinite(score) && score>0 && score<=10?score:0;}
    function release(card){return Date.parse(card.first_air_date || card.release_date || "");}
    function view(id,ruName,enName,cards){return {id:"nflx-smart-"+id,name:ru?ruName:enName,cards:cards,smart:true};}
    var history=new Set(get("history").concat(get("look"),get("continued")).map(localCollectionCardKey));
    return [
      view("unwatched","Ещё не смотрел","Unwatched",candidates.filter(function(card){return !history.has(localCollectionCardKey(card));})),
      view("top","Лучшее в библиотеке","Top rated in library",candidates.filter(function(card){return rating(card)>=7.5;}).sort(function(a,b){return rating(b)-rating(a) || (Number(b.vote_count)||0)-(Number(a.vote_count)||0);})),
      view("recent","Недавние премьеры","Recent releases",candidates.filter(function(card){var date=release(card);return Number.isFinite(date) && date<=now && now-date<=365*86400000;}).sort(function(a,b){return release(b)-release(a);})),
      view("animation","Мультфильмы и аниме","Animation",candidates.filter(function(card){return (Array.isArray(card.genre_ids) && card.genre_ids.some(function(id){return Number(id)===16;})) || (Array.isArray(card.genres) && card.genres.some(function(g){return g && Number(g.id)===16;}));})),
      view("continue","Продолжить просмотр","Continue watching",uniqueLibraryCards(get("history").concat(get("look"),get("continued"))).filter(function(card){var key=localCollectionCardKey(card);return !viewed.has(key) && !thrown.has(key);}))
    ].filter(function(entry){return entry.cards.length;});
  }
  function allNamedLibraryViews(){
    var local=localCollectionStore(),native={};
    try{if(Lampa.Favorite && Lampa.Favorite.all)native=Lampa.Favorite.all() || {};}catch(error){}
    return local.concat(smartLibraryViews(native,local,namedCollectionRu(),Date.now()));
  }
  function isNamedLibraryType(type){return /^nflx-(?:local|smart)-/.test(String(type || ""));}
  function discoveryPolicy(){
    function value(key,fallback){return String(Lampa.Storage.get(key,fallback));}
    return {minimum:Number(value("nflx_discovery_rating","0"))||0,hideViewed:value("nflx_discovery_viewed","off")==="on",hideThrown:value("nflx_discovery_thrown","off")==="on",year:Number(value("nflx_discovery_year","0"))||0};
  }
  function discoveryRows(lines,policy,native){
    if(!Array.isArray(lines) || !policy || !policy.minimum && !policy.hideViewed && !policy.hideThrown && !policy.year)return lines;
    native=native || {};
    var viewed=new Set((native.viewed || []).map(localCollectionCardKey)),thrown=new Set((native.thrown || []).map(localCollectionCardKey));
    return lines.map(function(row){
      if(!row || !Array.isArray(row.results) || row.nflx_smart_row || row.type==="history" || row.type==="continued" || row.type==="look" || row.type==="book" || /continue|history|bookmark|favorite|watching/i.test(String(row.row_name || "")+" "+String(row.url || "")) || /продолжить|история|закладки|смотрю|избранное/i.test(String(row.title || "")))return row;
      var results=row.results.filter(function(card){
        if(!card || !card.id || !(card.title || card.name) || card.profile_path || card.known_for_department || card.media_type==="person" || card.media_type==="collection")return true;
        var key=localCollectionCardKey(card);
        if(policy.hideViewed && viewed.has(key) || policy.hideThrown && thrown.has(key))return false;
        var score=Number(card.vote_average);
        if(policy.minimum && Number.isFinite(score) && score>0 && score<policy.minimum)return false;
        var year=Number(String(card.release_date || card.first_air_date || "").slice(0,4));
        if(policy.year && year>0 && year<policy.year)return false;
        return true;
      });
      return results.length===row.results.length?row:Object.assign({},row,{results:results});
    }).filter(function(row){return row && (!Array.isArray(row.results) || row.results.length || !row.title);});
  }
  function configureDiscovery(comp,name){
    if(name!=="main" && name!=="category" || !comp || !comp.build)return;
    function apply(lines){
      try{return discoveryRows(lines,discoveryPolicy(),Lampa.Favorite && Lampa.Favorite.all?Lampa.Favorite.all():{});}catch(error){return lines;}
    }
    var build=comp.build;
    comp.build=function(lines){return build.call(this,apply(lines));};
    if(typeof comp.emit==="function"){
      var emit=comp.emit;
      comp.emit=function(event){
        var args=Array.prototype.slice.call(arguments,1);
        if(event==="next" && typeof args[0]==="function"){var done=args[0];args[0]=function(lines){return done.call(this,apply(lines));};}
        return emit.apply(this,[event].concat(args));
      };
    }
  }
  function installSmartDiscovery(){
    var ru=namedCollectionRu();
    if(Lampa.SettingsApi && Lampa.SettingsApi.addComponent && Lampa.SettingsApi.addParam){
      Lampa.SettingsApi.addComponent({component:"nflx_discovery",name:ru?"Умные подборки":"Smart discovery",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 5h16M7 12h10M10 19h4" stroke-width="2" stroke-linecap="round"/></svg>'});
      function setting(key,title,description,values,initial){Lampa.SettingsApi.addParam({component:"nflx_discovery",param:{name:key,type:"select",values:values,default:initial},field:{name:title,description:description}});}
      var offOn={off:ru?"Нет":"Off",on:ru?"Да":"On"};
      setting("nflx_telemetry",ru?"Диагностика upstream":"Upstream telemetry",ru?"Разрешить унаследованный сетевой пинг с идентификатором устройства.":"Allow inherited network usage pings including device ID.",offOn,"off");
      setting("nflx_discovery_viewed",ru?"Скрывать просмотренное":"Hide watched",ru?"Только явно отмеченные просмотренными произведения в полках каталога.":"Only explicitly completed titles in discovery rows.",offOn,"off");
      setting("nflx_discovery_thrown",ru?"Скрывать брошенное":"Hide dropped",ru?"Закладки и история остаются без изменений.":"Library and history remain unchanged.",offOn,"off");
      setting("nflx_discovery_rating",ru?"Минимальный рейтинг TMDB":"Minimum TMDB rating",ru?"В полках каталога; произведения без оценки сохраняются.":"Discovery rows only; unrated titles remain.",{"0":ru?"Любой":"Any","6":"6+","7":"7+","7.5":"7.5+","8":"8+","9":"9+"},"0");
      setting("nflx_discovery_year",ru?"Год выпуска от":"Released since",ru?"В полках каталога; неизвестные даты сохраняются.":"Discovery rows only; unknown dates remain.",{"0":ru?"Любой":"Any","1990":"1990","2000":"2000","2010":"2010","2020":"2020","2025":"2025"},"0");
    }
    if(!Lampa.ContentRows || !Lampa.ContentRows.add)return;
    ["unwatched","top","recent","animation"].forEach(function(key,index){
      var names={unwatched:ru?"Из библиотеки: ещё не смотрел":"From library: unwatched",top:ru?"Из библиотеки: лучшее":"From library: top rated",recent:ru?"Из библиотеки: недавние премьеры":"From library: recent releases",animation:ru?"Из библиотеки: мультфильмы и аниме":"From library: animation"};
      Lampa.ContentRows.add({name:"nflx_smart_"+key,title:names[key],screen:["main"],index:index+2,call:function(){
        return function(done){
          var entry=allNamedLibraryViews().find(function(e){return e.id==="nflx-smart-"+key;});
          if(!entry || !entry.cards.length)return done();
          var lineModule=Lampa.Maker && Lampa.Maker.module && Lampa.Maker.module("Line");
          var params={emit:{onlyMore:function(){Lampa.Activity.push({component:"favorite",type:entry.id,title:entry.name,source:Lampa.Storage.field("source"),page:1,url:""});}}};
          if(lineModule)params.module=lineModule.toggle(lineModule.MASK.base,"Event");
          done({title:names[key],results:entry.cards.slice(0,20).map(function(card){return Object.assign({},card);}),total_pages:Math.ceil(entry.cards.length/20),row_name:"nflx_smart_"+key,nflx_smart_row:true,params:params});
        };
      }});
    });
  }
  function localCollectionStore(){
    var saved=Lampa.Storage.get("nflx_named_collections_v1",[]);
    if(typeof saved==="string")try{saved=JSON.parse(saved);}catch(error){saved=[];}
    return Array.isArray(saved)?saved.filter(function(entry){return entry && typeof entry.id==="string" && entry.id.indexOf("nflx-local-")===0 && typeof entry.name==="string" && Array.isArray(entry.cards);}):[];
  }
  function saveLocalCollections(list){Lampa.Storage.set("nflx_named_collections_v1",list);}
  function libraryMediaType(card){
    if(!card)return "movie";
    if(card.media_type==="tv" || card.media_type==="movie")return card.media_type;
    return card.first_air_date || card.original_name || card.name && !card.title || card.number_of_seasons?"tv":"movie";
  }
  function localCollectionCardKey(card){
    if(!card || !card.id || card.media_type==="person" || card.media_type==="collection" || card.profile_path || card.known_for_department)return "";
    return String(card.source || "tmdb")+":"+libraryMediaType(card)+":"+String(card.id);
  }
  function localCollectionToggle(list,id,card){
    var entry=list.find(function(item){return item.id===id;}),key=localCollectionCardKey(card);
    if(!entry || !key)return false;
    var index=entry.cards.findIndex(function(item){return localCollectionCardKey(item)===key;});
    if(index>=0){entry.cards.splice(index,1);return false;}
    // Save only media metadata, not handlers, account data or playback URLs.
    var clean={};
    ["id","source","media_type","title","name","original_title","original_name","release_date","first_air_date","poster_path","backdrop_path","vote_average","vote_count","genre_ids","genres","overview","original_language","number_of_seasons","number_of_episodes"].forEach(function(field){if(card[field]!=null)clean[field]=card[field];});
    clean.source=clean.source || "tmdb";
    entry.cards.unshift(clean);return true;
  }
  function localCollectionPage(list,params){
    var entry=list.find(function(item){return item.id===params.type;});
    if(!entry)return null;
    var all=entry.cards.filter(function(card){return !params.filter || (params.filter==="tv"?libraryMediaType(card)==="tv":libraryMediaType(card)==="movie");});
    var page=Math.max(1,Math.floor(Number(params.page)||1)),total=Math.ceil(all.length/20);
    return {results:all.slice((page-1)*20,page*20).map(function(card){return Object.assign({},card);}),page:page,total_pages:total};
  }
  function namedCollectionRu(){return String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;}
  function namedCollectionInput(initial,done){
    if(!Lampa.Input || !Lampa.Input.edit)return;
    Lampa.Input.edit({title:namedCollectionRu()?"Название коллекции":"Collection name",value:initial || "",free:true,nosave:true},function(value){
      var name=String(value || "").trim().slice(0,80);
      if(!name){Lampa.Controller.toggle("content");return;}
      done(name);
    });
  }
  function createNamedCollection(name,card){
    var list=localCollectionStore();
    if(list.some(function(item){return item.name.toLowerCase()===name.toLowerCase();})){
      if(Lampa.Noty)Lampa.Noty.show(namedCollectionRu()?"Коллекция уже существует":"Collection already exists");return null;
    }
    var id="nflx-local-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10);
    list.push({id:id,name:name,cards:[]});
    if(card)localCollectionToggle(list,id,card);
    saveLocalCollections(list);return id;
  }
  function namedCollectionPicker(card){
    if(!localCollectionCardKey(card))return;
    var ru=namedCollectionRu(),list=localCollectionStore(),enabled=Lampa.Controller.enabled().name;
    var items=list.map(function(entry){return {title:entry.name,subtitle:entry.cards.length+"",collection:entry.id,selected:entry.cards.some(function(item){return localCollectionCardKey(item)===localCollectionCardKey(card);})};});
    items.push({title:ru?"+ Создать коллекцию":"+ New collection",create:true});
    Lampa.Select.show({title:ru?"Мои коллекции":"My collections",items:items,onBack:function(){Lampa.Controller.toggle(enabled);},onSelect:function(item){
      if(item.create){namedCollectionInput("",function(name){createNamedCollection(name,card);Lampa.Controller.toggle(enabled);});return;}
      var current=localCollectionStore(),added=localCollectionToggle(current,item.collection,card);saveLocalCollections(current);
      if(Lampa.Noty)Lampa.Noty.show(added?(ru?"Добавлено в коллекцию":"Added to collection"):(ru?"Удалено из коллекции":"Removed from collection"));
      Lampa.Controller.toggle(enabled);
    }});
  }
  function namedCollectionManage(id){
    var list=localCollectionStore(),entry=list.find(function(item){return item.id===id;});
    if(!entry)return;
    var ru=namedCollectionRu();
    Lampa.Select.show({title:entry.name,items:[{title:ru?"Переименовать":"Rename",action:"rename"},{title:ru?"Удалить коллекцию":"Delete collection",action:"delete"}],onBack:function(){Lampa.Controller.toggle("content");},onSelect:function(item){
      if(item.action==="rename"){namedCollectionInput(entry.name,function(name){
        var all=localCollectionStore(),target=all.find(function(e){return e.id===id;});
        if(target && !all.some(function(e){return e.id!==id && e.name.toLowerCase()===name.toLowerCase();})){target.name=name;saveLocalCollections(all);}
        Lampa.Activity.replace({nflx_collection:id});
      });return;}
      Lampa.Select.show({title:ru?"Удалить коллекцию?":"Delete collection?",items:[{title:ru?"Отмена":"Cancel",cancel:true},{title:ru?"Удалить":"Delete"}],onBack:function(){Lampa.Controller.toggle("content");},onSelect:function(option){
        if(!option.cancel){saveLocalCollections(localCollectionStore().filter(function(e){return e.id!==id;}));Lampa.Activity.replace({nflx_collection:"book"});}
        else Lampa.Controller.toggle("content");
      }});
    }});
  }
  function installNamedCollections(){
    var api=Lampa.Api;
    if(api && typeof api.favorite==="function" && !api.favorite.nflxLocalCollections){
      var original=api.favorite;
      function favorite(params,done,fail){
        if(!params || !isNamedLibraryType(params.type))return original.apply(this,arguments);
        var page=localCollectionPage(allNamedLibraryViews(),params);
        if(page && page.results.length)done(page);else if(fail)fail();
      }
      favorite.nflxLocalCollections=true;api.favorite=favorite;
    }
    if(Lampa.Maker && Lampa.Maker.map){
      var menu=Lampa.Maker.map("Card").Menu;
      if(menu && typeof menu.onCreate==="function" && !menu.onCreate.nflxLocalCollections){
        var originalMenu=menu.onCreate;
        function create(){
          var self=this;
          if(localCollectionCardKey(self.data) && !self.data.profile_path && !self.data.known_for_department && Array.isArray(self.menu_list)){
            self.menu_list.push({title:namedCollectionRu()?"Мои коллекции":"My collections",menu:function(){return [{title:namedCollectionRu()?"Добавить в коллекцию":"Add to collection",onSelect:function(){namedCollectionPicker(self.data);}}];}});
          }
          return originalMenu.apply(this,arguments);
        }
        create.nflxLocalCollections=true;menu.onCreate=create;
      }
    }
  }
  function injectNamedCollectionRows(lines){
    if(!Lampa.Maker || !Lampa.Maker.module || !Lampa.Maker.get)return lines;
    var lineModule=Lampa.Maker.module("Line"),registerModule=Lampa.Maker.module("Register");
    lines=Array.isArray(lines)?lines.slice():[];
    var rows=allNamedLibraryViews(),ru=namedCollectionRu();
    var index=lines.findIndex(function(row){return row && Array.isArray(row.results) && row.results.some(function(item){return item && item.count!=null && !item.id && typeof item.title==="string";});});
    var register=index>=0?Object.assign({},lines[index],{results:lines[index].results.slice()}):{results:[],params:{module:lineModule.toggle(lineModule.MASK.base,"More","Event"),items:{view:20}}};
    function tile(title,count,id,enter,manage){
      var emit={onEnter:enter};if(manage)emit.onLong=manage;
      return {title:title,count:count,nflx_collection:id,params:{module:registerModule.only("Line","Callback"),createInstance:function(data){return new (Lampa.Maker.get("Register",data))(data);},emit:emit}};
    }
    rows.forEach(function(entry){
      register.results.push(tile(entry.name,entry.cards.length,entry.id,function(){Lampa.Activity.replace({nflx_collection:entry.id});},entry.smart?null:function(){namedCollectionManage(entry.id);}));
      lines.push({type:entry.id,title:entry.name,results:[],params:{module:lineModule.toggle(lineModule.MASK.base,"Event")}});
    });
    register.results.push(tile(ru?"+ Создать":"+ Create",0,"nflx-create",function(){
      namedCollectionInput("",function(name){var id=createNamedCollection(name);if(id)Lampa.Activity.replace({nflx_collection:id});else Lampa.Controller.toggle("content");});
    }));
    if(index>=0)lines[index]=register;else lines.unshift(register);
    return lines;
  }
  function libraryCollectionRows(lines,object,services) {
    if(!Array.isArray(lines) || !lines.length)return lines;
    var keys=["look","scheduled","book","like","wath","viewed","continued","thrown"];
    var originals=lines.filter(function(row){return row && (keys.indexOf(row.type)>=0 || isNamedLibraryType(row.type)) && Array.isArray(row.results);});
    var registers=lines.find(function(row){return row && Array.isArray(row.results) && row.results.some(function(item){return item && item.count!=null && !item.id && typeof item.title==="string";});});
    if(!registers)return lines;
    if(!originals.length)return [Object.assign({},registers,{title:services.heading})].concat(lines.filter(function(row){return row!==registers;}));
    var available=originals.map(function(row){return row.type;});
    var selected=available.indexOf(object.nflx_collection)>=0?object.nflx_collection:(available.indexOf("book")>=0?"book":available[0]);
    object.nflx_collection=selected;
    var original=originals.find(function(row){return row.type===selected;});
    var selectedRegisters=registers.results.map(function(item){
      var type=item.nflx_collection || available.find(function(key){return services.label("title_"+key)===item.title;});
      if(type==="nflx-create")return item;
      if(!type)return item;
      var params=Object.assign({},item.params || {});
      params.emit=Object.assign({},params.emit || {},{onEnter:function(){if(object.nflx_collection!==type)services.switchCollection(type);}});
      var stats=typeof services.stats==="function"?services.stats(type):null;
      return Object.assign({},item,{nflx_collection:type,nflx_collection_stats:stats,params:params});
    });
    var first=Object.assign({},registers,{title:services.heading,results:selectedRegisters});
    var shelves=[];
    ["movies","tv"].forEach(function(media){
      var page=services.page(selected,media);
      if(!page || !Array.isArray(page.results) || !page.results.length)return;
      var items=page.results.map(function(card){
        var copy=Object.assign({},card);
        copy.params=Object.assign({},card.params || {});
        copy.params.emit=Object.assign({},copy.params.emit || {},{
          onEnter:function(){services.openCard(card);},
          onFocus:function(){services.focusCard(card);}
        });
        return copy;
      });
      var params=Object.assign({},original.params || {});
      params.emit=Object.assign({},params.emit || {},{onMore:function(){services.openAll(selected,media);}});
      // The native More module appends a focusable tile only when more
      // pages exist. Let it open the complete category, starting at page 1.
      shelves.push(Object.assign({},original,{title:services.label("menu_"+media),results:items,total_pages:Math.max(1,Number(page.total_pages)||1),params:params,nflx_collection_media:media}));
    });
    // An empty custom list remains selected; do not reveal other collections.
    // Preserve rows injected through the native ContentRows extension API.
    var extras=lines.filter(function(row){return row!==registers && originals.indexOf(row)<0;});
    return [first].concat(shelves,extras);
  }
  function configureLibraryCollections(comp) {
    if(!comp || typeof comp.build!=="function" || !comp.object)return;
    var build=comp.build,empty=comp.empty,object=comp.object;
    if(typeof empty==="function" && Lampa.Maker && Lampa.Maker.get)comp.empty=function(status){if(!status)return this.build([]);return empty.apply(this,arguments);};
    function label(key){return Lampa.Lang.translate(key);}
    function route(card){
      var data={component:"full",id:card.id,method:card.original_name || card.name?"tv":"movie",card:card,source:card.source || object.source || Lampa.Storage.field("source"),url:card.url || "",page:1};
      if(Lampa.Router && typeof Lampa.Router.call==="function")Lampa.Router.call("full",card);
      else Lampa.Activity.push(data);
    }
    comp.build=function(lines){
      try{
        lines=libraryCollectionRows(injectNamedCollectionRows(lines),object,{
          label:label,
          heading:String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0?"Мои коллекции":"My collections",
          stats:function(type){
            if(isNamedLibraryType(type)){var entry=allNamedLibraryViews().find(function(e){return e.id===type;});return entry?libraryCollectionStats(entry.cards):null;}
            var native=Lampa.Favorite;
            if(native && typeof native.get==="function")return libraryCollectionStats(native.get({type:type}));
            if(native && typeof native.all==="function"){
              var all=native.all();
              if(all && Array.isArray(all[type]))return libraryCollectionStats(all[type]);
            }
            return null;
          },
          page:function(type,filter){
            var page=null;
            // Native Api.favorite is synchronous and owns filtering/order.
            Lampa.Api.favorite({type:type,filter:filter,page:1},function(data){page=data;},function(){});
            return page;
          },
          switchCollection:function(type){Lampa.Activity.replace({nflx_collection:type});},
          openCard:route,
          focusCard:function(card){
            if(Lampa.Background && Lampa.Utils && typeof Lampa.Utils.cardImgBackground==="function")Lampa.Background.change(Lampa.Utils.cardImgBackground(card));
          },
          openAll:function(type,filter){
            Lampa.Activity.push({component:"favorite",type:type,filter:filter,page:1,url:"",source:object.source || Lampa.Storage.field("source"),title:(isNamedLibraryType(type)?(allNamedLibraryViews().find(function(e){return e.id===type;}) || {}).name || type:label("title_"+type))+" — "+label("menu_"+filter)});
          }
        });
      }catch(error){console.warn("Netflix library collections: native fallback",error);}
      return build.call(this,lines);
    };
  }
  function decorateNativeLibrary(comp,name) {
    var root=comp && comp.render && comp.render(true);
    if(!root || !root.classList || !comp.use || root.nflxLibraryInstalled)return comp;
    root.nflxLibraryInstalled=true;
    root.classList.add("nflx-library-screen",name==="bookmarks"?"nflx-library-overview":"nflx-library-contents");
    var dead=false,observer=null,frame=null,selectionInitialized=false;
    if(name==="bookmarks")configureLibraryCollections(comp);
    function decorate(){
      if(dead)return;
      if(name==="bookmarks"){
        var registerLine=(comp.items || []).find(function(item){
          var node=item && item.render && item.render(true);
          return node && node.querySelector(".register--line");
        });
        if(registerLine){
          (registerLine.items || []).forEach(function(item,index){
            var node=item && item.render && item.render(true);
            if(!node || !node.classList.contains("register--line"))return;
            var selected=!!(item.data && item.data.nflx_collection && item.data.nflx_collection===comp.object.nflx_collection);
            node.classList.toggle("nflx-library-selected",selected);
            node.setAttribute("aria-pressed",selected?"true":"false");
            if(selected && !selectionInitialized){registerLine.last=node;registerLine.active=index;selectionInitialized=true;}
          });
        }
        Array.from(root.querySelectorAll(".items-line")).forEach(function(row){
          if(row.querySelector(".register--line")){
            row.classList.add("nflx-library-registers");
            if(!row.querySelector(".nflx-library-register-title")){
              var head=row.querySelector(".items-line__head");
              if(!head){
                head=document.createElement("div");head.className="items-line__head";
                row.insertBefore(head,row.querySelector(".items-line__body") || row.firstChild);
              }
              var heading=head.querySelector(".items-line__title");
              if(!heading){heading=document.createElement("div");heading.className="items-line__title";head.prepend(heading);}
              heading.classList.add("nflx-library-register-title");
              if(!heading.textContent.trim()){
                heading.textContent=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0?"Мои коллекции":"My collections";
              }
            }
          }
          if(row.querySelector(".mapping--line > .card"))row.classList.add("nflx-uniform-rail","nflx-library-rail");
        });
      }
      root.classList.toggle("nflx-library-empty",!!root.querySelector(".empty"));
    }
    function schedule(){
      if(dead || frame!==null)return;
      frame=requestAnimationFrame(function(){frame=null;decorate();});
    }
    if(typeof MutationObserver==="function"){observer=new MutationObserver(schedule);observer.observe(root,{childList:true,subtree:true});}
    comp.use({
      onBuild:decorate,onAppend:schedule,onEmpty:schedule,onStart:schedule,
      onDestroy:function(){dead=true;if(observer)observer.disconnect();if(frame!==null)cancelAnimationFrame(frame);}
    });
    return comp;
  }
  function isCatalogGridScreen(name) {
    return name === "category_full" || name === "favorite" || name === "mytorrents" || name === "relise" || name === "subscribes" || name === "recomend" || name === "watch_history";
  }
  function isCatalogScreen(name) {
    return name === "main" || name === "category" || name === "bookmarks" || name === "timetable" || name === "myperson" || name === "company" || name === "ai_facts" || name === "ai_recommendations" || name === "discuss" || name === "friend" || name === "nocomponent" || isCatalogGridScreen(name);
  }
  function installCatalogHeroes() {
    if (!Lampa.Component.get || !Lampa.Template.js) return;
    ["main","category","category_full","favorite","bookmarks","mytorrents","relise","subscribes","myperson","recomend","watch_history"].forEach(function (name) {
      var Native = Lampa.Component.get(name);
      if (typeof Native !== "function" || Native.nflxCatalogHero) return;
      function Catalog(object) {
        var comp=new Native(object);
        configureDiscovery(comp,name);
        if(name==="bookmarks" || name==="favorite" || name==="mytorrents" || name==="relise" || name==="subscribes" || name==="recomend" || name==="watch_history" || name==="myperson")decorateNativeLibrary(comp,name);
        if(name==="mytorrents")comp.render(true).classList.add("nflx-mytorrents-screen");
        return attachCatalogHero(comp,object,name,false);
      }
      Catalog.nflxCatalogHero = true;
      Lampa.Component.add(name,Catalog);
    });
  }
  // Style the actual Router 'episodes' component without replacing its selection,
  // timeline, lazy episode rendering or native EpisodeMenu handlers.
  function seasonScreenModel(card) {
    card=card || {};
    var date=String(card.first_air_date || card.release_date || "");
    var ru=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;
    var meta=[],rating=Number(card.vote_average),count=Number(card.number_of_seasons || (card.seasons || []).filter(function(season){return season.season_number>0;}).length);
    if(date)meta.push(date.slice(0,4));
    if(Number.isFinite(rating) && rating>0)meta.push("TMDB "+rating.toFixed(1));
    if(count>0)meta.push((ru?"Сезонов: ":"Seasons: ")+count);
    var genres=(card.genres || []).map(function(genre){return typeof genre==="string"?genre:genre.name;}).filter(Boolean);
    if(genres.length)meta.push(genres.slice(0,3).join(", "));
    return {title:card.name || card.title || card.original_name || card.original_title || "",meta:meta.join(" · "),overview:card.overview || "",backdrop:card.backdrop_path || "",ru:ru};
  }
  // Keep the series facts independent from season ratings and descriptions.
  function seasonHeaderFacts(card,ru,countries) {
    var facts=[],year=String(card.first_air_date || card.release_date || "").slice(0,4);
    var seasons=Number(card.number_of_seasons || (Array.isArray(card.seasons)?card.seasons.filter(function(item){return item && item.season_number>0;}).length:0));
    var episodes=Number(card.number_of_episodes || 0);
    if(!episodes && Array.isArray(card.seasons))episodes=card.seasons.filter(function(item){return item && item.season_number>0;}).reduce(function(sum,item){return sum+Math.max(0,Number(item.episode_count)||0);},0);
    if(seasons>0)facts.push((ru?"Сезонов: ":"Seasons: ")+seasons);
    if(episodes>0)facts.push((ru?"Серий: ":"Episodes: ")+episodes);
    var genres=Array.isArray(card.genres)?card.genres.map(function(item){return typeof item==="string"?item:item && item.name;}).filter(Boolean):[];
    if(genres.length)facts.push(genres.slice(0,3).join(", "));
    if(/^\d{4}$/.test(year) && year!=="0000")facts.push(year);
    if(countries && countries.length)facts.push(countries.join(", "));
    return facts;
  }
  function decorateNativeSeasonScreen(comp, object) {
    var root=comp.render(true),scene=null,dead=false,seasonControl=null,resizeObserver=null,originalUpdate=null,domObserver=null,frame=null;
    if(!root || !root.classList || typeof comp.use!=="function" || root.nflxSeasonInstalled)return comp;
    root.nflxSeasonInstalled=true;
    root.classList.add("nflx-season-screen");
    function scheduleBuild(){
      if(dead || frame!==null)return;
      frame=requestAnimationFrame(function(){frame=null;if(!dead)build();});
    }
    function fit(force){
      if(dead || !root.isConnected || !root.clientWidth || !fitPinnedCatalogHero(scene,force===true))return;
      if(Lampa.Layer && Lampa.Layer.update)Lampa.Layer.update(root);
    }
    function focusSeason(){
      if(!seasonControl)return;
      Lampa.Controller.collectionSet(root);
      Lampa.Controller.collectionFocus(seasonControl,root);
    }
    function build(){
      try{
        var season=root.querySelector(".season-info");
        if(!season || !season.parentNode)return;
        var card=object.card || {},model=seasonScreenModel(card);
        var title=season.querySelector(".season-info__title");
        if(title && !title.querySelector(".nflx-season-choice")){
          var hint=document.createElement("span");hint.className="nflx-season-choice";
          hint.textContent="▾";title.appendChild(hint);
        }
        if(scene || !model.title)return;
        var data=Object.assign({},card,{name:card.name || model.title});
        var built=null;
        try{built=buildCatalogHeroTemplate(data,object.source);}catch(error){console.warn("Netflix season template fallback",error);}
        if(!built){
          var tpl=document.createElement("div"),body=document.createElement("div"),right=document.createElement("div"),overview=document.createElement("div");
          tpl.className="full-start-new";body.className="full-start-new__body";right.className="full-start-new__right";
          [["full-start-new__title",model.title],["nflx-catalog-primary",model.meta]].forEach(function(entry){
            if(!entry[1])return;
            var node=document.createElement("div");node.className=entry[0];node.textContent=entry[1];right.appendChild(node);
          });
          overview.className="nflx-catalog-hero__overview";overview.textContent=model.overview;right.appendChild(overview);
          body.appendChild(right);tpl.appendChild(body);built={tpl:tpl,overview:overview};
        }
        var next=document.createElement("div");next.className="nflx-season-scene nflx-catalog-scene";
        var hero=document.createElement("section");hero.className="nflx-catalog-hero";
        var art=document.createElement("div");art.className="nflx-catalog-hero__art";art.setAttribute("aria-hidden","true");art.hidden=true;
        var right=built.tpl.querySelector(".full-start-new__right");
        if(right){
          var heading=right.querySelector(".full-start-new__title");
          Array.from(right.children).forEach(function(node){if(node!==heading)node.remove();});
          var countries=[];
          try{var tmdb=Lampa.Api && Lampa.Api.sources && Lampa.Api.sources.tmdb;if(tmdb && tmdb.parseCountries)countries=tmdb.parseCountries(card)||[];}catch(error){}
          if(!Array.isArray(countries) || !countries.length)countries=(card.production_countries || []).map(function(item){return typeof item==="string"?item:item && item.name;}).filter(Boolean);
          if(!countries.length && Array.isArray(card.origin_country))countries=card.origin_country.map(function(code){try{return new Intl.DisplayNames([model.ru?"ru":"en"],{type:"region"}).of(code)||code;}catch(error){return code;}});
          var meta=document.createElement("div");meta.className="nflx-catalog-primary";
          meta.textContent=seasonHeaderFacts(card,model.ru,countries).join(" · ");
          if(meta.textContent)right.appendChild(meta);
        }
        hero.appendChild(built.tpl);next.appendChild(art);next.appendChild(hero);
        // Keep the real season selector and its native hover:enter handler.
        // Place it outside the translated Scroll body, alongside the shared hero.
        var port=comp.scroll && comp.scroll.render(true);
        if(!port)port=season.closest(".scroll");
        if(!port || !port.parentNode)return;
        // The scroll may be wrapped by the installed Lampa build. Pin to its
        // actual parent instead of assuming it is a direct child of render().
        var explorer=root.querySelector(".explorer"),head=explorer && explorer.querySelector(".explorer__files-head");
        // Use the Explorer's existing stationary header, outside its files scroll.
        // Leave the application navigation menu completely untouched.
        if(head){
          explorer.classList.add("nflx-season-explorer","explorer--fullsize");
          head.classList.remove("hide");
          head.appendChild(next);
        }else port.parentNode.insertBefore(next,port);
        scene=next;seasonControl=season;
        (right || hero).appendChild(season);
        // Page virtualization must never detach the pinned selector.
        Object.keys(comp.pages || {}).forEach(function(key){
          var page=comp.pages[key];
          if(page && Array.isArray(page.items))page.items=page.items.filter(function(item){return nativeDetailItemNode(item)!==season;});
        });
        if(comp.scroll && typeof comp.scroll.update==="function"){
          originalUpdate=comp.scroll.update;
          comp.scroll.update=function(target,center){
            if(target===season || target && target[0]===season)return;
            return originalUpdate.call(comp.scroll,target,center);
          };
        }
        if(comp.scroll && typeof comp.scroll.minus==="function")comp.scroll.minus(head || next);
        if(typeof ResizeObserver==="function"){resizeObserver=new ResizeObserver(fit);resizeObserver.observe(next);}
        fit();
        var paths=heroArtworkCandidates(data);
        if(paths.length)loadHeroImage(paths.map(function(entry){return entry.url;}),function(image,url){
          if(dead || scene!==next || !image)return;
          image.alt="";
          var chosen=paths.find(function(entry){return entry.url===url;});
          if(chosen && chosen.poster)image.classList.add("nflx-catalog-hero__poster");
          art.appendChild(image);art.hidden=false;fit();image.classList.add("nflx-art-ready");
        },3000);
        if(feedLogosEnabled()){
          var identity=feedLogoIdentity({data:data,source:object.source});
          if(identity)getFeedLogo(identity,String(Lampa.Storage.get("language","ru") || "ru")).then(function(url){
            if(!url || dead || scene!==next)return;
            var heading=built.tpl.querySelector(".full-start-new__title");
            if(!heading || heading.querySelector("img,svg"))return;
            var image=document.createElement("img");image.alt=model.title;
            image.onload=function(){
              if(dead || scene!==next || !feedLogosEnabled())return;
              heading.replaceChildren(image);heading.classList.add("nflx-catalog-hero__logo");
            };
            image.src=url;
          }).catch(function(){});
        }
      }catch(error){console.warn("Netflix native season styling",error);}
    }
    if(typeof MutationObserver==="function"){domObserver=new MutationObserver(scheduleBuild);domObserver.observe(root,{childList:true,subtree:true});}
    comp.use({
      onCreate:scheduleBuild,onBuild:build,onStart:function(){build();fit(true);},onResize:function(){fit(true);},
      onController:function(controller){
        if(!scene)return;
        var toggle=controller.toggle,up=controller.up;
        controller.toggle=function(){
          if(!seasonControl)return toggle();
          if(comp.scroll.restorePosition)comp.scroll.restorePosition();
          Lampa.Controller.collectionSet(root);
          if(Lampa.Platform.screen("tv"))Lampa.Controller.collectionFocus(comp.last || seasonControl,root);
          comp.emit("toggle");
        };
        controller.up=function(){
          if(comp.last===seasonControl)return Lampa.Controller.toggle("head");
          if(comp.active<=1)return focusSeason();
          return up();
        };
        // Skip the hidden Explorer information column, not Lampa's menu.
        controller.left=function(){
          if(typeof Navigator!=="undefined" && Navigator.canmove("left"))Navigator.move("left");
          else Lampa.Controller.toggle("menu");
        };
        controller.down=function(){
          if(comp.last===seasonControl){
            var first=(comp.items || []).map(nativeDetailItemNode).find(function(node){return node && node!==seasonControl && node.isConnected;});
            if(first){Lampa.Controller.collectionSet(root);Lampa.Controller.collectionFocus(first,root);}
          }else if(typeof Navigator!=="undefined" && Navigator.canmove("down"))Navigator.move("down");
        };
      },
      onDestroy:function(){
        dead=true;if(resizeObserver)resizeObserver.disconnect();if(domObserver)domObserver.disconnect();if(frame!==null)cancelAnimationFrame(frame);
        if(originalUpdate && comp.scroll)comp.scroll.update=originalUpdate;
        if(scene)scene.remove();scene=null;seasonControl=null;
      }
    });
    scheduleBuild();
    return comp;
  }
  function installNativeSeasonScreen() {
    if(!Lampa.Component.get)return;
    var Native=Lampa.Component.get("episodes");
    if(typeof Native!=="function" || Native.nflxSeasonScreen)return;
    function Episodes(object){return decorateNativeSeasonScreen(new Native(object),object);}
    Episodes.nflxSeasonScreen=true;
    Lampa.Component.add("episodes",Episodes);
  }
  // Actor/director is a native Main containing an About row and a native
  // rail per credit department. Preserve Person and Card instances and events.
  function decorateNativePersonScreen(comp,object){
    var root=comp && comp.render && comp.render(true);
    if(!root || !root.classList || !comp.use || root.nflxPersonInstalled)return comp;
    root.nflxPersonInstalled=true;root.classList.add("nflx-person-screen");
    var dead=false,observer=null,frame=null,creditHeroes=new WeakSet();
    function fit(){
      if(dead || !root.isConnected)return;
      var head=document.querySelector(".head"),view=measureDesignViewport(),available=view.available;
      setDesignStyle(root,"--nflx-person-available",available+"px");
      var inset=detailHeaderInset(root.getBoundingClientRect().top,head?head.getBoundingClientRect().bottom:0);
      var port=comp.scroll && comp.scroll.render(true);
      var viewport=Math.max(1,available+inset);
      setDesignStyle(root,"--nflx-person-top-inset",inset+"px");
      setDesignStyle(root,"--nflx-person-viewport",viewport+"px");
      setDesignStyle(root,"--nflx-person-hero-cap",catalogHeroHeightLimit(available,view.height,view.dp)+"px");
      if(port)port.classList.add("nflx-person-under-head");
    }
    function decorate(){
      if(dead)return;
      try{
        fit();
        var intro=root.querySelector(".person-start");
        if(intro){
          var row=intro.closest(".items-line");
          if(row)row.classList.add("nflx-person-intro","nflx-person-page");
          var button=intro.querySelector(".button--info");
          if(button && !button.querySelector(".nflx-person-bio-label")){
            var label=document.createElement("span");label.className="nflx-person-bio-label";
            label.textContent=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0?"Биография":"Biography";
            button.appendChild(label);
          }
          var person=(comp.items || []).map(function(item){return item.person;}).find(Boolean);
          var department=person && person.data && person.data.known_for_department;
          var place=intro.querySelector(".person-start__place");
          var tags=intro.querySelector(".person-start__tags");
          if(tags && place && !intro.querySelector(".nflx-person-facts")){
            var facts=document.createElement("div");facts.className="nflx-person-facts";
            var separator=document.createElement("span");separator.className="nflx-person-facts-separator";separator.textContent="·";separator.setAttribute("aria-hidden","true");
            tags.parentNode.insertBefore(facts,tags);facts.appendChild(tags);
            if(tags.textContent.trim() && place.textContent.trim())facts.appendChild(separator);
            facts.appendChild(place);
          }
          if(department && place && !intro.querySelector(".nflx-person-department")){
            var ru=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;
            var roles={Acting:"Актёрская деятельность",Directing:"Режиссура",Writing:"Сценарии",Production:"Продюсирование",Camera:"Операторская работа",Sound:"Звук",Editing:"Монтаж"};
            var field=document.createElement("div");field.className="nflx-person-department";field.textContent=ru && roles[department]?roles[department]:department;
            place.insertAdjacentElement("afterend",field);
          }
        }
        var personName=intro && intro.querySelector(".person-start__name");
        var portrait=intro && intro.querySelector(".person-start__img");
        var owner=personName && personName.textContent.trim();
        var profileUrl=portrait && (portrait.currentSrc || portrait.getAttribute("src"));
        if(intro && profileUrl && !/img_broken|no_photo/i.test(profileUrl)){
          var ambient=intro.querySelector(".nflx-person-ambient");
          if(!ambient){
            ambient=document.createElement("div");ambient.className="nflx-person-ambient";ambient.setAttribute("aria-hidden","true");
            var backdrop=document.createElement("img");backdrop.alt="";ambient.appendChild(backdrop);intro.insertBefore(ambient,intro.firstChild);
            backdrop.onerror=function(){backdrop.style.visibility="hidden";};
          }
          var image=ambient.querySelector("img");
          if(image && image.getAttribute("src")!==profileUrl){image.style.visibility="";image.src=profileUrl;}
        }
        if(intro){
          var person=(comp.items || []).map(function(item){return item.person;}).find(Boolean);
          var bio=person && person.data && person.data.biography;
          var actions=intro.querySelector(".person-start__bottom");
          if(bio && actions && !intro.querySelector(".nflx-person-bio-preview")){
            var excerpt=document.createElement("div");excerpt.className="nflx-person-bio-preview";
            excerpt.textContent=String(bio).trim();actions.parentNode.insertBefore(excerpt,actions);
          }
        }
        (comp.items || []).forEach(function(item){
          var row=item && item.render && item.render(true);
          if(!row || row.querySelector(".person-start"))return;
          var card=row.querySelector(".mapping--line > .card");
          if(!card)return;
          row.classList.add("nflx-uniform-rail","nflx-person-credits","nflx-person-page");
          if(card.classList.contains("card--wide"))row.classList.add("nflx-uniform-rail--wide");
          else if(card.classList.contains("card--collection"))row.classList.add("nflx-uniform-rail--collection");
          var title=row.querySelector(".items-line__head .items-line__title");
          if(title && owner && !title.querySelector(".nflx-related-owner")){
            decorateRelatedHeading(row,owner);
            var sep=title.querySelector(".nflx-related-separator");
            if(sep)sep.textContent="›";
          }
          if(title && profileUrl && !title.querySelector(".nflx-person-owner-photo") && !title.nflxPhotoFailed){
            var avatar=document.createElement("img");avatar.className="nflx-person-owner-photo";avatar.alt="";
            avatar.onerror=function(){title.nflxPhotoFailed=true;avatar.remove();};avatar.src=profileUrl;
            title.insertBefore(avatar,title.firstChild);
          }
          if(!creditHeroes.has(item) && item.use && item.scroll){
            creditHeroes.add(item);
            attachCatalogHero(item,{source:object.source || "tmdb",detail:object},"person_credits",true);
            if(row.nflxCatalogResume)row.nflxCatalogResume();
          }
        });
      }catch(error){console.warn("Netflix person screen styling",error);}
    }
    function schedule(){
      if(dead || frame!==null)return;
      frame=requestAnimationFrame(function(){frame=null;decorate();});
    }
    if(typeof MutationObserver==="function"){observer=new MutationObserver(schedule);observer.observe(root,{childList:true,subtree:true});}
    comp.use({
      onBuild:decorate,onAppend:schedule,onStart:function(){
        schedule();
        requestAnimationFrame(function(){
          if(dead)return;
          Array.from(root.querySelectorAll(".nflx-person-credits")).forEach(function(row){if(row.nflxCatalogResume)row.nflxCatalogResume();});
        });
      },onResize:function(){
        schedule();
        Array.from(root.querySelectorAll(".nflx-person-credits")).forEach(function(row){if(row.nflxCatalogResume)row.nflxCatalogResume();});
      },
      onDestroy:function(){dead=true;if(observer)observer.disconnect();if(frame!==null)cancelAnimationFrame(frame);}
    });
    return comp;
  }
  function installNativePersonScreen(){
    if(!Lampa.Component.get)return;
    var Native=Lampa.Component.get("actor");
    if(typeof Native!=="function" || Native.nflxPersonScreen)return;
    function Actor(object){return decorateNativePersonScreen(new Native(object),object);}
    Actor.nflxPersonScreen=true;
    Lampa.Component.add("actor",Actor);
  }
  function installNativeTorrentScreen(){
    if(!Lampa.Component.get)return;
    var Native=Lampa.Component.get("torrents");
    if(typeof Native!=="function" || Native.nflxTorrentScreen)return;
    function Torrents(object){
      // Explorer fills absent movie fields with dummy values. Snapshot the
      // genuine payload before its constructor so the hero never invents them.
      var movie=Object.assign({},object.movie || {}),comp=new Native(object);
      var render=comp.render(),root=render && (render.nodeType===1?render:render[0]);
      if(!root || !root.classList)return comp;
      root.classList.add("nflx-torrent-screen","explorer--fullsize");
      var dead=false,scene=null,frame=null,observer=null,resize=null;
      function fit(force){
        if(dead || !root.isConnected || !fitPinnedCatalogHero(scene,force===true))return;
        var port=root.querySelector(".explorer__files-body > .scroll");
        if(port && Lampa.Layer && Lampa.Layer.update)Lampa.Layer.update(port);
      }
      function build(){
        if(dead)return;
        var head=root.querySelector(".explorer__files-head");
        if(!head || head.classList.contains("hide") || !head.querySelector(".torrent-filter"))return;
        if(scene){fit();return;}
        var title=movie.name || movie.title || object.search;
        if(!title)return;
        var data=Object.assign({},movie,{title:movie.title || title});
        var built=null;
        if(movie.id)try{built=buildCatalogHeroTemplate(data,object.source);}catch(error){}
        if(!built){
          var tpl=document.createElement("div"),body=document.createElement("div"),right=document.createElement("div"),heading=document.createElement("div");
          tpl.className="full-start-new";body.className="full-start-new__body";right.className="full-start-new__right";heading.className="full-start-new__title";heading.textContent=title;
          right.appendChild(heading);body.appendChild(right);tpl.appendChild(body);built={tpl:tpl};
        }
        scene=document.createElement("div");scene.className="nflx-torrent-hero nflx-catalog-scene";
        var hero=document.createElement("section");hero.className="nflx-catalog-hero";
        var art=document.createElement("div");art.className="nflx-catalog-hero__art";art.hidden=true;art.setAttribute("aria-hidden","true");
        hero.appendChild(built.tpl);scene.appendChild(art);scene.appendChild(hero);head.insertBefore(scene,head.firstChild);
        if(typeof ResizeObserver==="function"){resize=new ResizeObserver(fit);resize.observe(hero);}
        fit();
        if(movie.id){
          var paths=heroArtworkCandidates(data);
          if(paths.length)loadHeroImage(paths.map(function(entry){return entry.url;}),function(image,url){
            if(dead || !image)return;
            image.alt="";var chosen=paths.find(function(entry){return entry.url===url;});
            if(chosen && chosen.poster)image.classList.add("nflx-catalog-hero__poster");
            art.appendChild(image);art.hidden=false;image.classList.add("nflx-art-ready");fit();
          },3000);
          if(feedLogosEnabled()){
            var identity=feedLogoIdentity({data:data,source:object.source});
            if(identity)getFeedLogo(identity,String(Lampa.Storage.get("language","ru") || "ru")).then(function(url){
              if(!url || dead)return;
              var heading=built.tpl.querySelector(".full-start-new__title");
              if(!heading || heading.querySelector("img,svg"))return;
              var logo=document.createElement("img");logo.alt=title;logo.onload=function(){if(!dead){heading.replaceChildren(logo);heading.classList.add("nflx-catalog-hero__logo");fit();}};logo.src=url;
            }).catch(function(){});
          }
        }
      }
      function schedule(){if(dead || frame!==null)return;frame=requestAnimationFrame(function(){frame=null;try{build();}catch(error){console.warn("Netflix torrent hero",error);}});}
      if(typeof MutationObserver==="function"){observer=new MutationObserver(schedule);observer.observe(root,{childList:true,subtree:true});}
      function onWindowResize(){if(scene)fit(true);else schedule();}
      window.addEventListener("resize",onWindowResize);
      var start=comp.start,destroy=comp.destroy;
      comp.start=function(){
        var result=start.apply(this,arguments);schedule();if(scene)fit(true);
        // Keep native filter and playback controllers; only redirect the
        // edge that otherwise targets the deliberately hidden Explorer card.
        var enabled=Lampa.Controller && Lampa.Controller.enabled && Lampa.Controller.enabled();
        if(enabled && enabled.name==="content" && enabled.controller && root.querySelector(".torrent-filter")){
          enabled.controller.left=function(){
            if(typeof Navigator!=="undefined" && typeof Navigator.canmove==="function" && Navigator.canmove("left"))Navigator.move("left");
            else Lampa.Controller.toggle("menu");
          };
        }
        return result;
      };
      comp.destroy=function(){
        dead=true;if(observer)observer.disconnect();if(resize)resize.disconnect();if(frame!==null)cancelAnimationFrame(frame);
        window.removeEventListener("resize",onWindowResize);
        return destroy.apply(this,arguments);
      };
      return comp;
    }
    Torrents.nflxTorrentScreen=true;
    Lampa.Component.add("torrents",Torrents);
  }
  function installNativeTimetable(){
    if(!Lampa.Component.get)return;
    var Native=Lampa.Component.get("timetable");
    if(typeof Native!=="function" || Native.nflxTimetable)return;
    function Timetable(object){
      var comp=new Native(object),view=comp.render(),root=view && (view.nodeType===1?view:view[0]);
      if(!root || !root.classList)return comp;
      root.classList.add("nflx-timetable-screen","nflx-library-screen");
      var header=null,dead=false,frame=null,selected=null,resize=null;
      function ru(){return String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;}
      function show(day){
        if(!header || dead || !day)return;
        selected=day;
        var date=day.querySelector(".timetable__date"),body=day.querySelector(".timetable__body");
        header.querySelector(".nflx-calendar-date").textContent=date?date.textContent:"";
        var entries=body?Array.from(body.children).filter(function(node){return !node.classList.contains("timetable__preview");}).map(function(node){return node.textContent.trim();}).filter(Boolean):[];
        header.querySelector(".nflx-calendar-summary").textContent=entries.length?entries.join(" · "):(ru()?"Нет запланированных серий":"No scheduled episodes");
      }
      function fit(){
        if(dead || !header || !root.isConnected)return;
        var port=root.querySelector(":scope > .scroll");
        if(port && Lampa.Layer && Lampa.Layer.update)Lampa.Layer.update(port);
      }
      function mount(){
        if(dead || header)return;
        var port=root.querySelector(":scope > .scroll"),table=root.querySelector(".timetable");
        if(!port || !table)return;
        header=document.createElement("section");header.className="nflx-calendar-header";
        var caption=document.createElement("div");caption.className="nflx-calendar-title";caption.textContent=ru()?"Календарь выхода серий":"Episode calendar";
        var date=document.createElement("div");date.className="nflx-calendar-date";
        var summary=document.createElement("div");summary.className="nflx-calendar-summary";
        header.appendChild(caption);header.appendChild(date);header.appendChild(summary);
        root.insertBefore(header,port);port.mheight=header;
        Array.from(table.querySelectorAll(".timetable__item")).forEach(function(day){
          $(day).on("hover:focus hover:hover hover:touch",function(){show(day);});
        });
        show(table.querySelector(".timetable__item.focus") || table.querySelector(".timetable__item"));
        if(typeof ResizeObserver==="function"){resize=new ResizeObserver(fit);resize.observe(header);}
        fit();
      }
      function schedule(){if(dead || frame!==null)return;frame=requestAnimationFrame(function(){frame=null;mount();fit();});}
      var create=comp.create,start=comp.start,destroy=comp.destroy;
      comp.create=function(){var result=create.apply(this,arguments);mount();schedule();return result;};
      comp.start=function(){var result=start.apply(this,arguments);schedule();return result;};
      window.addEventListener("resize",schedule);
      comp.destroy=function(){dead=true;window.removeEventListener("resize",schedule);if(frame!==null)cancelAnimationFrame(frame);if(resize)resize.disconnect();return destroy.apply(this,arguments);};
      return comp;
    }
    Timetable.nflxTimetable=true;Lampa.Component.add("timetable",Timetable);
  }
  function installNativeEditorialScreens(){
    if(!Lampa.Component.get)return;
    ["company","ai_facts","ai_recommendations","discuss","friend","nocomponent"].forEach(function(name){
      var Native=Lampa.Component.get(name);
      if(typeof Native!=="function" || Native.nflxEditorialScreen)return;
      function Editorial(object){
        var comp=new Native(object);
        if(name==="company" && comp.use){
          var root=comp.render(true),dead=false,frame=null,heroes=new WeakSet();
          root.classList.add("nflx-company-screen");
          function decorate(){
            if(dead || !root.isConnected)return;
            root.style.setProperty("--nflx-company-height",measureDesignViewport().available+"px");
            (comp.items || []).forEach(function(item){
              var row=item && item.render && item.render(true);
              if(!row || row.querySelector(".company-start") || !row.querySelector(".mapping--line > .card"))return;
              row.classList.add("nflx-company-credits","nflx-uniform-rail","nflx-catalog-scene");
              if(!heroes.has(item) && item.use && item.scroll){heroes.add(item);attachCatalogHero(item,object,"company_credits",true);}
              if(row.nflxCatalogResume)row.nflxCatalogResume();
            });
          }
          function schedule(){if(dead || frame!==null)return;frame=requestAnimationFrame(function(){frame=null;decorate();});}
          comp.use({onBuild:schedule,onAppend:schedule,onStart:schedule,onResize:schedule,onDestroy:function(){dead=true;if(frame!==null)cancelAnimationFrame(frame);}});
        }else if(["ai_facts","ai_recommendations","discuss"].indexOf(name)>=0 && comp.use){
          var root=comp.render(true),movie=Object.assign({},object.card || object.movie || {}),dead=false,frame=null;
          root.classList.add("nflx-reader-screen");
          if(name==="ai_recommendations")root.classList.add("nflx-reader-grid");
          function mount(){
            if(dead)return;
            var explorer=root.querySelector(".explorer"),head=explorer && explorer.querySelector(".explorer__files-head");
            if(!head || head.querySelector(".nflx-reader-header"))return;
            explorer.classList.add("explorer--fullsize");head.classList.remove("hide");
            var header=document.createElement("section");header.className="nflx-reader-header";
            var title=movie.name || movie.title || object.title || "";
            if(movie.poster_path){var image=document.createElement("img");image.alt="";image.onerror=function(){image.remove();};try{image.src=Lampa.Api.img(movie.poster_path,"w200");header.appendChild(image);}catch(error){}}
            var body=document.createElement("div"),caption=document.createElement("div"),heading=document.createElement("div");
            var ru=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;
            var labels={ai_facts:ru?"Факты":"Facts",ai_recommendations:ru?"Рекомендации":"Recommendations",discuss:ru?"Комментарии":"Comments"};
            caption.className="nflx-reader-caption";caption.textContent=labels[name];
            heading.className="nflx-reader-title";heading.textContent=title || labels[name];body.appendChild(caption);body.appendChild(heading);header.appendChild(body);head.prepend(header);
            if(comp.scroll && comp.scroll.minus)comp.scroll.minus(head);
            if(Lampa.Layer && Lampa.Layer.update)Lampa.Layer.update(root);
          }
          function schedule(){if(dead || frame!==null)return;frame=requestAnimationFrame(function(){frame=null;mount();});}
          comp.use({onCreate:schedule,onBuild:schedule,onStart:schedule,onController:function(controller){
            controller.left=function(){if(typeof Navigator!=="undefined" && Navigator.canmove && Navigator.canmove("left"))Navigator.move("left");else Lampa.Controller.toggle("menu");};
          },onDestroy:function(){dead=true;if(frame!==null)cancelAnimationFrame(frame);}});
        }else if(name==="friend" || name==="nocomponent"){
          var create=comp.create;
          comp.create=function(){
            var result=create.apply(this,arguments),view=comp.render(),root=view && (view.nodeType===1?view:view[0]);
            if(root && root.classList)root.classList.add(name==="friend"?"nflx-friend-screen":"nflx-library-screen");
            return result;
          };
        }
        return comp;
      }
      Editorial.nflxEditorialScreen=true;Lampa.Component.add(name,Editorial);
    });
  }
  function initializePlugin() {
    installNamedCollections();
    installSmartDiscovery();
    installNativeEditorialScreens();
    installNativeTimetable();
    installNativeTorrentScreen();
    installNativePersonScreen();
    installNativeSeasonScreen();
    // Hook the actual activity as well: another plugin can replace the
    // registered component after our initial installation.
    Lampa.Listener.follow("activity",function(event){
      var object=event.object || {},activity=object.activity,comp=activity && activity.component;
      if(event.component!=="episodes" && object.component!=="episodes")return;
      if(event.type==="init" || event.type==="create" || event.type==="start"){
        document.body.classList.add("nflx--seasons");
        if(comp && typeof comp.render==="function")decorateNativeSeasonScreen(comp,object);
      }
    });
    installFeedHeroes();
    installCatalogHeroes();
    Lampa.Listener.follow("full",function(event){
      if(event.type==="complite" && event.data && event.data.movie){
        // Queue before optional styling so even a failed hero enhancement
        // cannot prevent native population.
        try{queueNativeDetailRows(event);}catch(error){console.warn("Netflix full rows",error);}
        try{beginDetailGate(event);}catch(error){console.warn("Netflix full loader",error);}
      }
    });
    Lampa.Listener.follow("full",function(event){
      if(event.type!=="build")return;
      try{installDetailSection(event);}catch(error){
        console.warn("Netflix detail section: native fallback",event.name,error);
        if(event.name==="cards"){
          var node=nativeDetailItemNode(event.item);
          if(node){
            Array.from(node.children).forEach(function(child){
              if(child.classList.contains("nflx-catalog-hero") || child.classList.contains("nflx-catalog-hero__art"))child.remove();
            });
            node.classList.remove("nflx-related-scope","nflx-detail-page","nflx-detail-page--cards","nflx-uniform-rail");
          }
        }
      }
    });
    Lampa.Listener.follow("full",function(event){try{decorateNativeDetail(event);}catch(error){console.warn("Netflix detail styling",error);}});
    Lampa.Listener.follow("full", observeCatalogFullMetadata);
    Lampa.Listener.follow("full", nativeFullLogo);
    Lampa.Listener.follow("activity",function(event){
      if(event.type === "start" && event.component !== "full") { stopNativeLogo(); stopCatalogFullObservation(); }
      var activity=event.object && event.object.activity;
      if(event.component==="full" && activity){
        var slide=activity.render(true),root=slide && (slide.classList.contains("nflx-native-root")?slide:slide.querySelector(".nflx-native-root")),gate=detailGates.get(activity);
        if(event.type==="start" && slide && slide.nflxEnsureDetailRows)slide.nflxEnsureDetailRows();
        if(event.type==="destroy" && slide && slide.nflxEnsureDetailRowsCleanup)slide.nflxEnsureDetailRowsCleanup();
        if(event.type==="start" && root){
          if(root.nflxHeaderRefresh)root.nflxHeaderRefresh();
          if(root.nflxFixedArtRefresh)root.nflxFixedArtRefresh();
          requestAnimationFrame(function(){if(!slide.classList.contains("activity--active"))return;Array.from(root.querySelectorAll(".nflx-related-scope")).forEach(function(row){if(row.nflxCatalogResume)try{row.nflxCatalogResume();}catch(error){console.warn("Netflix related preview",error);}});});
        }
        if(event.type==="destroy"){if(gate)gate.finish(true);var cleanupRoot=root || gate && gate.root;if(cleanupRoot && cleanupRoot.nflxHeaderCleanup)cleanupRoot.nflxHeaderCleanup();if(cleanupRoot && cleanupRoot.nflxFixedArtCleanup)cleanupRoot.nflxFixedArtCleanup();}
      }
    });
    Lampa.Listener.follow("state:changed",function(event){if(event && event.reason === "profile"){stopNativeLogo();stopCatalogFullObservation();catalogFullMetadata.clear();}});
    Lampa.Component.add("netflix_detail", CanvasDetail), registerSettings(), registerTemplates(), pingUsage(), Lampa.Listener.follow("app", function (d0) {
      d0.type === "ready" && ($("body").addClass("nflx-unified-shell").append(Lampa.Template.get("nflx_style", {}, true)), addHeaderNavigation(), cT(), cC(), cb() && cg());
    }), Lampa.Listener.follow("activity", function (d0) {
      if (d0.type === "start") {
        var nativeDetail = d0.component === "full";
        var themeMeta=document.querySelector('meta[name="theme-color"]');if(themeMeta)themeMeta.setAttribute("content","#000000");
        $("body").toggleClass("nflx--detail", nativeDetail);
        var wasSeason=document.body.classList.contains("nflx--seasons");
        $("body").toggleClass("nflx--seasons", d0.component==="episodes" || d0.object && d0.object.component==="episodes");
        if(wasSeason || document.body.classList.contains("nflx--seasons")){if(Lampa.Layer && Lampa.Layer.update)Lampa.Layer.update();}
        $("body").toggleClass("nflx--feed", d0.component === "feed");
        var catalogComponent=d0.component || d0.object && d0.object.component;
        $("body").toggleClass("nflx--catalog", isCatalogScreen(catalogComponent));
        $("body").toggleClass("nflx--catalog-grid", isCatalogGridScreen(catalogComponent));
        var d1 = nativeDetail || d0.component === "netflix_detail";
        $("body").toggleClass("nflx--canvas-detail",d0.component === "netflix_detail");
        $("body").toggleClass("nflx--active", d1), $("body").toggleClass("nflx--glass", d1 && Lampa.Storage.get("netflix_glass", "off") === "on"), $("body").toggleClass("nflx--headnav", d1 && Lampa.Platform.screen("mobile") && window.innerWidth > 580);
      }
    });
    // Migrate old bookmarks without touching unrelated card or search links.
    if (typeof URL === "function" && window.location && window.location.href) {
      var legacy = new URL(window.location.href);
      if (legacy.searchParams.get("component") === "netflix" || legacy.searchParams.get("component") === "netflix_genre") {
        ["title", "component", "page", "genre_id", "provider", "url"].forEach(function (key) {
          legacy.searchParams.delete(key);
        });
        window.location.replace(legacy.href);
      }
    }
  }
  window.nflx_canvas = {
    geometry: geometry,
    insertAt: insertAt,
    bareArt: bareArt,
    openingTab: openingTab,
    buildScene: buildScene,
    buildDetailScene: buildDetailScene,
    detailHero: detailHero,
    detailButtons: detailButtons,
    episodeRow: episodeRow,
    personRow: personRow,
    skeletonRow: skeletonRow,
    layoutRows: layoutRows,
    insertRow: insertRow,
    payloadRow: payloadRow,
    payloadRows: payloadRows,
    seasonRows: seasonRows,
    defaultSeason: defaultSeason,
    episodeRows: episodeRows,
    seasonTitle: seasonTitle,
    wrapRow: wrapRow,
    buildGridScene: buildGridScene,
    tileRow: tileRow,
    providerRow: providerRow,
    heroRowIndex: heroRowIndex,
    homeButtons: homeButtons,
    ALL_TAB: ALL_TAB,
    ALL_TAB_SHOWN: ALL_TAB_SHOWN,
    stripHint: stripHint,
    STRIP_HINT: STRIP_HINT,
    HINT_BOB_MS: HINT_BOB_MS,
    seeAllCard: seeAllCard,
    rowTitleH: rowTitleH,
    rowMetaH: rowMetaH,
    rowPitch: rowPitch,
    rowShowsText: rowShowsText,
    heroLogoWidth: heroLogoWidth,
    cardLogoWidth: cardLogoWidth,
    HERO_LOW: HERO_LOW,
    blur: blur,
    blurOf: blurOf,
    continueQuery: continueQuery,
    continueUrl: continueUrl,
    providerOf: providerOf,
    registeredProviders: registeredProviders,
    registeredTab: registeredTab,
    offersTrailer: offersTrailer,
    firstEpisode: firstEpisode,
    openerOf: openerOf,
    openCard: openCard,
    mergeProviders: mergeProviders,
    setServerProviders: setServerProviders,
    badgeSrc: badgeSrc,
    sourceIdOf: sourceIdOf,
    titleUrl: titleUrl,
    withUsage: withUsage,
    pingUsage: pingUsage,
    previewUrl: previewUrl,
    heroFrom: heroFrom,
    swipeQualifies: swipeQualifies,
    tr: tr,
    Art: Art,
    Renderer: Renderer,
    LATE_MS: LATE_MS,
    surfaceStats: surfaceStats,
    CanvasHome: CanvasHome,
    CanvasDetail: CanvasDetail,
    CanvasGrid: CanvasGrid,
    Preview: Preview,
    playCard: playCard,
    playerOf: playerOf,
    useHls: useHls
  }, window.plugin_netflix_ready || (window.plugin_netflix_ready = true, initializePlugin());
})();
