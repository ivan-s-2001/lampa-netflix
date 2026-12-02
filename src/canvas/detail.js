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
