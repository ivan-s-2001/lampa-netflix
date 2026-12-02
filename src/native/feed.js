  // TV feed: navigation uses the native content controller and remote.
  function installFeedHeroes() {
    if (!Lampa.Component.get) return;
    var NativeFeed = Lampa.Component.get("feed");
    if (typeof NativeFeed !== "function" || NativeFeed.nflxHeroes) return;
    function HeroFeed(object) {
      NativeFeed.call(this, object);
      var originalAppend = this.append, originalStart = this.start, originalDestroy = this.destroy;
      if (typeof originalAppend !== "function") return;
      var self = this, current = null, observer = null, timer = null, destroyed = false;
      var actionMemory=new WeakMap();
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
      var lastHeight = 0, lastWidth = 0, resizeFrame = 0;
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
      function rootNode() { return $(self.render())[0]; }
      function slides() { return Array.from(rootNode().querySelectorAll(".nflx-feed-hero")); }
      function viewport() { return rootNode().querySelector(".scroll"); }
      function measure() {
        var port = viewport();
        if (port && port.clientHeight > 0) {
          var root = rootNode(), height = port.clientHeight, width = port.clientWidth || window.innerWidth;
          var changed = lastHeight > 0 && (lastHeight !== height || lastWidth !== width);
          var keep = changed ? nearestSlide() || current : null;
          lastHeight=height;lastWidth=width;
          root.style.setProperty("--nflx-feed-height", height + "px");
          var dp=catalogLogicalScale(window.innerWidth,window.innerHeight);
          root.classList.toggle("nflx-feed--compact", height/dp < 460);
          root.classList.toggle("nflx-feed--tiny", height/dp < 300);
          refreshAlignment();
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
      function slideTarget(item) {
        if(!item)return null;
        var buttons=item.querySelector(".feed-item__buttons"),root=rootNode();
        var remembered=nativeFocusTarget(root,actionMemory.get(item));
        return buttons && remembered && buttons.contains(remembered)?remembered:firstNativeFocus(root,buttons);
      }
      function tintSlide(item){
        var art=item && item.querySelector(".nflx-feed-art"),image=art && art.querySelector("img");
        if(item)setAmbientArtwork(item,image && image.complete && image.naturalWidth>0?image:null,art && art.classList.contains("nflx-feed-art--poster"));
      }
      function focusSlide(item) {
        var target=slideTarget(item),port=viewport();
        if(!target || !focusNativeTarget(rootNode(),target,false))return false;
        current=item;actionMemory.set(item,target);loadLogo(item);tintSlide(item);
        if(port && port.Scroll)port.Scroll.update(item);
        return true;
      }
      function step(direction, origin) {
        var items=slides(),root=rootNode(),focused=root.querySelector(".selector.focus");
        var focusedItem=focused && focused.closest(".nflx-feed-hero");
        var index=items.indexOf(focusedItem || origin || current);
        if(index<0)index=items.indexOf(nearestSlide());
        if(index<0)index=direction>0?-1:items.length;
        var next=nextNativeFocusIndex(items,index,direction,function(item){return !!slideTarget(item);});
        return next>=0 && focusSlide(items[next]);
      }
      function refreshAlignment() {
        slides().forEach(function(item,i){item.classList.toggle("nflx-feed-hero--right",i%2===1);});
      }
      function configureFeedScroll(port) {
        if(!port || !port.Scroll)return;
        port.Scroll.onWheel=function(amount){step(amount>0?1:-1);};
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
            if (hadFocus || !focusNativeTarget(root,focused,false)) slides().some(focusSlide);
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
              img.onload=function(){if(!destroyed && current===item)tintSlide(item);};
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
            normalizeFeedMetadata(item, card);
            var identity = feedLogoIdentity(element), title = item.querySelector(".feed-item__title");
            if (identity && title) logoEntries.set(item,{identity:identity,text:title.textContent,token:0,key:null});
            item.classList.add("nflx-feed-hero");
            $(item).find(".feed-item__buttons .selector").on("hover:focus", function () { current=item;actionMemory.set(item,this);loadLogo(item);tintSlide(item); });
          });
          refreshAlignment();
          mountHeader();
        }
        if (root.querySelectorAll(".feed-item").length > before) decorate();
        else { clearTimeout(timer); timer = setTimeout(decorate, 0); }
        return result;
      };
      this.start = function () {
        var result = originalStart.apply(this, arguments);
        var active = Lampa.Controller.enabled && Lampa.Controller.enabled();
        if (active && active.name === "content" && active.controller) {
          var nativeToggle=active.controller.toggle;
          active.controller.toggle=function(){
            var target=slideTarget(current);
            if(target && focusNativeTarget(rootNode(),target,true))return;
            return nativeToggle.apply(this,arguments);
          };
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
