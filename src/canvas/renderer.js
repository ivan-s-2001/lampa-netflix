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
