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
