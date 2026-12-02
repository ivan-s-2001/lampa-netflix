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
