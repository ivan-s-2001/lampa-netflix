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
