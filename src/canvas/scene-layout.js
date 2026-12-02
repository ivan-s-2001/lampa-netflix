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
