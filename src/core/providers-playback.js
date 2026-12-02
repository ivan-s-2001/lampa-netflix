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
