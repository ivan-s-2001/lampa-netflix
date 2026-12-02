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
