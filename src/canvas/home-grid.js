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
