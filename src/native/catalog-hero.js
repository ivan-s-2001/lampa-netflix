  function buildCatalogHeroTemplate(data,source){
    var title=String(data.title || data.name || "");
    function setText(root,selector,text){var el=root.querySelector(selector);if(el){el.textContent=text || "";el.classList.toggle("hide",!text);}}
          var vote = Number(data.vote_average || 0);
          var tpl = Lampa.Template.js("full_start_new",{title:title,original_title:data.original_title || data.original_name || "",rating:vote > 0 ? Math.min(10,vote).toFixed(1) : "",tagline:"",descr:"",genres:"",time:"",seasons:"",countries:"",episodes:""});
          if (!tpl || !tpl.querySelector(".full-start-new__right")) return null;
          var ru=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;
          setText(tpl,".full-start-new__head",catalogKnownMetadata(data,ru).join(" · "));
          var genres = Array.isArray(data.genres) ? data.genres.map(function (g) { return typeof g === "string" ? g : g && g.name; }).filter(Boolean) : [];
          if (!genres.length && Array.isArray(data.genre_ids)) {
            var genreProvider=Lampa.Api.sources && Lampa.Api.sources.tmdb;
            if (genreProvider && typeof genreProvider.getGenresNameFromIds === "function" && ((data.source || source || "tmdb") === "tmdb")) {
              try { genres=genreProvider.getGenresNameFromIds(catalogMediaType(data),data.genre_ids) || []; } catch(error) {}
            }
          }
          genres=genres.slice(0,1).join(" · ");
          setText(tpl,".full-start-new__details",genres);
          var rate = tpl.querySelector(".rate--tmdb");
          if (rate) rate.classList.toggle("hide",!(vote > 0));
          [["imdb",data.imdb_rating],["kp",data.kp_rating]].forEach(function (pair) {
            var el = tpl.querySelector(".rate--" + pair[0]);
            if (el && Number(pair[1]) > 0) { el.classList.remove("hide"); if(el.firstElementChild) el.firstElementChild.textContent = String(pair[1]); }
          });
          var right = tpl.querySelector(".full-start-new__right");
          pruneCatalogTemplate(tpl);
          // Unpopulated template placeholders are not useful in a catalog.
          Array.from(right.querySelectorAll(".full-start-new__tagline,.full-start-new__reactions")).forEach(function (node) { node.remove(); });
          var metadata = document.createElement("div"), snapshot = document.createElement("div"), addons = document.createElement("div"), labels = document.createElement("div");
          labels.className = "nflx-catalog-hero__card-labels";
          metadata.className = "nflx-catalog-hero__addon-meta";
          metadata.hidden = true;
          snapshot.className = "nflx-catalog-hero__snapshot";
          addons.className = "nflx-catalog-hero__providers";
          metadata.appendChild(labels);
          metadata.appendChild(snapshot);
          metadata.appendChild(addons);
          right.appendChild(metadata);
          var metadataKey = catalogMetadataKey(data,source);
          applyCatalogFullMetadata(tpl,metadataKey);
          var overview = document.createElement("div");
          overview.className = "nflx-catalog-hero__overview";
          overview.textContent = data.overview || data.description || "";
          overview.hidden = true;
          if (overview.textContent) tpl.querySelector(".full-start-new__right").appendChild(overview);
          // The hero never joins Lampa's D-pad collection; posters remain the only entry points on TV.
          Array.from(tpl.querySelectorAll(".selector")).forEach(function (el) { el.classList.remove("selector","focus"); });
    arrangeCatalogMetadata(right);
    return {tpl:tpl,right:right,addons:addons,overview:overview,labels:labels,title:title};
  }
  // Shared catalog hero controller; embedded rows preserve their native
  // horizontal Scroll and do not reserve height on the parent activity.
  // Summarize the entire native collection rather than its first shelf page.
  // Match Api.favorite's media filter; animation stays in its movie/TV group.
  function libraryCollectionStats(cards){
    if(!Array.isArray(cards))return null;
    var list=uniqueLibraryCards(cards.filter(function(card){return card && typeof card==="object";}));
    var tv=list.filter(function(card){return libraryMediaType(card)==="tv";}).length;
    var best=list.map(function(card,index){
      var title=String(card.title || card.name || "").trim();
      var score=Number(card.vote_average);
      return {title:title,score:score,index:index};
    }).filter(function(entry){return entry.title && Number.isFinite(entry.score) && entry.score>0 && entry.score<=10;})
      .sort(function(a,b){return b.score-a.score || a.index-b.index;});
    return {total:list.length,movies:list.length-tv,tv:tv,best:best.slice(0,3).map(function(entry){return {title:entry.title,score:entry.score};})};
  }
  function libraryCollectionPreview(card,ru){
    var data=card && card.data;
    if(!data || !data.nflx_collection || !data.title || data.id)return null;
    if(data.nflx_collection==="nflx-create")return {title:ru?"Создать коллекцию":"Create collection",caption:ru?"Мои коллекции":"My collections",count:null,movies:null,tv:null,best:[]};
    var stats=data.nflx_collection_stats;
    var count=stats?stats.total:Number(data.count);
    return {title:String(data.title),count:Number.isFinite(count) && count>=0?Math.floor(count):null,
      movies:stats?stats.movies:null,tv:stats?stats.tv:null,best:stats?stats.best:[],
      caption:ru?"Мои коллекции":"My collections"};
  }
  function personCatalogPreview(data,ru){
    if(!data || data.blocked || data.adult || data.lgbt || !(data.media_type==="person" || data.profile_path && !data.poster_path && !data.first_air_date && !data.release_date || data.known_for_department && !data.poster_path && !data.first_air_date && !data.release_date) || !data.name)return null;
    var labels={Acting:ru?"Актёрская деятельность":"Acting",Directing:ru?"Режиссура":"Directing",Writing:ru?"Сценарии":"Writing",Production:ru?"Продюсирование":"Production"};
    return {title:String(data.name),caption:labels[data.known_for_department] || (ru?"Персона":"Person"),count:null,movies:null,tv:null,best:[],portrait:data.profile_path || "",known:(Array.isArray(data.known_for)?data.known_for:[]).map(function(card){return card.title || card.name;}).filter(Boolean).slice(0,3)};
  }
  function nativeTorrentPreviewData(data){
    if(!data || !data.data || !data.data.movie || !data.data.movie.id)return null;
    var movie=data.data.movie;
    if(!(movie.title || movie.name))return null;
    return Object.assign({},movie,{poster_path:movie.poster_path || undefined,source:movie.source || data.source});
  }
  function catalogMoreModel(row,ru){
    var data=row && row.data || {},root=row && row.render && row.render(true);
    var heading=root && root.querySelector(".items-line__title");
    var title=String(heading && heading.textContent || data.title || "").replace(/\s+/g," ").trim();
    var cards=Array.isArray(data.results)?data.results:[];
    var last=null;
    for(var i=cards.length-1;i>=0;i--){
      var card=cards[i];
      if(card && card.id && (card.title || card.name) && !card.adult && !card.blocked && !card.lgbt &&
        card.media_type!=="person" && (card.poster_path || card.backdrop_path || card.background_image)){
        last=card;break;
      }
    }
    return {title:title || (ru?"Подборка":"Collection"),caption:ru?"Все произведения":"Browse collection",
      count:null,movies:null,tv:null,best:[],more:true,artwork:last,
      summary:last?(ru?"Из подборки: ":"From this collection: ")+String(last.title || last.name):""};
  }
  function attachCatalogHero(comp,object,name,embedded) {
    if(!comp || !comp.use || !comp.scroll || !comp.scroll.render || !embedded && !comp.scroll.minus)return comp;
        var hero = document.createElement("section");
        hero.className = "nflx-catalog-hero";
        hero.hidden = true;
        var art = document.createElement("div");
        art.className = "nflx-catalog-hero__art";
        art.setAttribute("aria-hidden","true");
        art.hidden = true;
        var selected = null, pending = null, timer = null, serial = 0, dead = false, paused = false, bound = new WeakSet(), cardOwners=new WeakMap(), moreOwners=new WeakMap(), moreNodes=new WeakMap();
        var labelObserver = null, labelTimer = null, labelTarget=null, cancelArtwork=null, retryArtwork=false;
        function stopArtwork(){
          stopCatalogWarm(hero);
          var cancelled=cancelArtwork && cancelArtwork();
          cancelArtwork=null;
          return !!cancelled;
        }
        var initialGate = null, initialDone = false, initialTimer = null;
        var sceneGeometryKey = "", scenePaintKey = "", sceneHeight = 0, artworkTimer = null, resumeFrame = null;
        var fitObserver = null, fitResizeObserver = null, fitTimer = null, fitTarget = null;
        var fitOptions = {childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["class","style","src","hidden"]};
        // Native build() emits and appends its cards synchronously, then
        // immediately hides the activity loader. Defer only that first
        // completion, never pagination or subsequent focus changes.
        function finishInitial() {
          var gate = initialGate;
          if (!gate || dead || paused) return;
          if (!comp.render(true).isConnected) return;
          clearTimeout(initialTimer);
          initialTimer = null;
          initialGate = null;
          initialDone = true;
          try { if (!hero.hidden) layout(); }
          catch(error) { console.warn("Catalog initial layout",error); }
          finally {
            comp.render(true).classList.remove("nflx-catalog-preparing");
            gate.loader.call(gate.activity,false);
            if (gate.toggleRequested) gate.toggle.call(gate.activity);
          }
        }
        function maybeFinishInitial() {
          var gate = initialGate;
          if (gate && gate.built && gate.baseReady && gate.assets === 0) finishInitial();
        }
        function holdInitialAsset(version) {
          var gate = initialGate;
          if (!gate || gate.version !== version) return function(){};
          gate.assets++;
          var settled = false;
          return function() {
            if (settled) return;
            settled = true;
            if (initialGate !== gate || gate.version !== version) return;
            gate.assets = Math.max(0,gate.assets-1);
            maybeFinishInitial();
          };
        }
        function prepareInitial() {
          var gate = initialGate;
          if (!gate || !gate.built || dead || paused || !comp.render(true).isConnected) return;
          if (!pending && !selected) { finishInitial(); return; }
          try {
            if (hero.hidden || pending && pending !== selected) show(pending || selected);
            if (gate.expired) finishInitial();
            else maybeFinishInitial();
          } catch(error) {
            console.warn("Catalog initial preview",error);
            finishInitial();
          }
        }
        if (!embedded && typeof comp.build === "function") {
          var nativeBuild = comp.build;
          comp.build = function() {
            var activity = comp.activity;
            if (!initialDone && !initialGate && !hero.parentNode) mount();
            if (initialDone || initialGate || !hero.parentNode || !activity || typeof activity.loader !== "function" || typeof activity.toggle !== "function") return nativeBuild.apply(this,arguments);
            var gate = initialGate = {activity:activity,loader:activity.loader,toggle:activity.toggle,toggleRequested:false,built:false,baseReady:false,assets:0,version:0,expired:false};
            comp.render(true).classList.add("nflx-catalog-preparing");
            activity.loader = function(status) { if (status !== false) return gate.loader.call(this,status); };
            activity.toggle = function() { gate.toggleRequested = true; };
            try { return nativeBuild.apply(this,arguments); }
            finally {
              activity.loader = gate.loader;
              activity.toggle = gate.toggle;
              gate.built = true;
              initialTimer = setTimeout(function() {
                if (initialGate !== gate || dead) return;
                gate.expired = true;
                prepareInitial();
              },2500);
              // The ActivitySlide may still be attaching the component when a
              // cached result invokes build synchronously during create().
              setTimeout(function(){if(initialGate === gate) prepareInitial();},0);
            }
          };
        }
        function stopLabels() {
          if (labelObserver) labelObserver.disconnect();
          labelObserver = null;labelTarget=null;
          clearTimeout(labelTimer);labelTimer=null;
        }
        function refreshLabels() {
          if (!selected || dead || paused) return;
          var target = hero.querySelector(".nflx-catalog-hero__card-labels");
          if (!target) return;
          updateCatalogLabels(target,catalogCardLabels(selected.render(true),previewData(selected)));
          refreshCatalogMetadataVisibility(hero);
        }
        function observeLabels() {
          var target=selected && selected.render(true);
          if(labelObserver && labelTarget===target){refreshLabels();return;}
          stopLabels();
          refreshLabels();
          if (!target || typeof MutationObserver !== "function") return;
          labelTarget=target;
          labelObserver = new MutationObserver(function(){
            if(dead || paused)return;
            clearTimeout(labelTimer);labelTimer=setTimeout(function(){labelTimer=null;refreshLabels();},80);
          });
          labelObserver.observe(target,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["class","style","src","title"]});
        }
        function stopMetadataFit() {
          clearTimeout(fitTimer);
          fitTimer = null;
          if (fitObserver) fitObserver.disconnect();
          if (fitResizeObserver) fitResizeObserver.disconnect();
          if (fitTarget) fitTarget.removeEventListener("load",scheduleMetadataFit,true);
          fitTarget = null;
          fitObserver = null;fitResizeObserver = null;
        }
        function scheduleMetadataFit() {
          if (dead || paused || fitTimer !== null || !isDesignScreenActive(hero)) return;
          fitTimer = setTimeout(function() {
            fitTimer = null;
            if (!dead && !paused && isDesignScreenActive(hero)) layout();
          },16);
        }
        function observeMetadataFit(tpl) {
          if(fitTarget===tpl)return;
          stopMetadataFit();
          fitTarget = tpl;
          if (typeof MutationObserver === "function") {
            fitObserver = new MutationObserver(scheduleMetadataFit);
            fitObserver.observe(tpl,fitOptions);
          }
          if (typeof ResizeObserver === "function") {
            fitResizeObserver = new ResizeObserver(scheduleMetadataFit);
            fitResizeObserver.observe(hero);
          }
          tpl.addEventListener("load",scheduleMetadataFit,true);
          if (document.fonts && document.fonts.ready) document.fonts.ready.then(function() {
            if (fitTarget === tpl) scheduleMetadataFit();
          });
        }
        function fitMetadata(available, allowResize) {
          var tpl = hero.querySelector(".full-start-new"), right = tpl && tpl.querySelector(".full-start-new__right");
          if (!tpl || !right || hero.hidden || !hero.clientHeight) return;
          var overview = right.querySelector(".nflx-catalog-hero__overview");
          // Do not observe our own measurement writes.
          if (fitObserver) fitObserver.disconnect();
          try {
            if (allowResize) hero.style.minHeight = "";
            else if (sceneHeight > 0) hero.style.minHeight = sceneHeight + "px";
            hero.classList.remove("nflx-fit-compact","nflx-fit-text-title");
            hero.style.removeProperty("--nflx-logo-budget");
            arrangeCatalogMetadata(right);
            var heading = right.querySelector(".full-start-new__title");
            var logo = heading && heading.querySelector("img,svg");
            if (logo) {
              heading.classList.add("nflx-catalog-hero__logo");
              var fallback=heading.querySelector(".nflx-catalog-logo-fallback");
              if (!fallback) {
                fallback=document.createElement("span");
                fallback.className="nflx-catalog-logo-fallback";
                fallback.textContent=String(previewData(selected) && (previewData(selected).title || previewData(selected).name) || logo.getAttribute("alt") || "");
                heading.appendChild(fallback);
              }
            }
            if (overview) { overview.hidden = true; overview.style.maxHeight = ""; }
            function budget() {
              var style = window.getComputedStyle(tpl);
              return Math.max(0,tpl.clientHeight - (parseFloat(style.paddingTop)||0) - (parseFloat(style.paddingBottom)||0));
            }
            function used() { return right.getBoundingClientRect().height; }
            var dp = catalogLogicalScale(window.innerWidth,window.innerHeight);
            var reserve = overview && overview.textContent.trim() ? Math.ceil(24*dp) : 0;
            function fitLogo(extra) {
              if (!logo || !heading) return;
              hero.style.removeProperty("--nflx-logo-budget");
              var preferred = Math.max(1,Math.ceil(heading.getBoundingClientRect().height));
              var other = Math.max(0,used()-heading.getBoundingClientRect().height);
              var limit = catalogLogoBudget(budget(),other,preferred,extra);
              hero.style.setProperty("--nflx-logo-budget",Math.max(0,limit)+"px");
              if ((limit<32*dp || logo.tagName === "IMG" && logo.complete && !logo.naturalWidth) && fallback && fallback.textContent) hero.classList.add("nflx-fit-text-title");
            }
            fitLogo(reserve);
            if (used()+reserve > budget()-2 || hero.classList.contains("nflx-fit-text-title")) {
              hero.classList.add("nflx-fit-compact");
              hero.classList.remove("nflx-fit-text-title");
              fitLogo(reserve);
            }
            if (logo && used()>budget()-2 && fallback && fallback.textContent) hero.classList.add("nflx-fit-text-title");
            if (used() > budget()-2) {
              // Preserve native and extension metadata at readable sizes.
              // Only grow the scene if necessary; never shrink it on focus.
              var padding = tpl.clientHeight - budget();
              var maxHero = catalogHeroHeightLimit(available,window.innerHeight,dp);
              var target = Math.min(maxHero,Math.ceil(used()+padding+2));
              if(target > hero.clientHeight) hero.style.minHeight=target+"px";
            }
            if (!overview || !overview.textContent.trim()) return;
            // Resolve actual line-height after media queries and plugin styles.
            overview.hidden = false;
            var style=window.getComputedStyle(overview);
            var lineHeight=parseFloat(style.lineHeight) || (parseFloat(style.fontSize)||14)*1.42857;
            var rightStyle=window.getComputedStyle(right);
            var gap=parseFloat(rightStyle.rowGap || rightStyle.gap)||0;
            overview.hidden=true;
            var cap=4;
            var count=catalogWholeLines(budget()-used()-gap,lineHeight,cap);
            // Verify the actual rendered result; fractional CSS pixels and
            // third-party wrappers can add extra space beyond the estimate.
            while(count>0) {
              overview.style.setProperty("--nflx-overview-lines",String(count));
              overview.style.setProperty("-webkit-line-clamp",String(count));
              overview.style.maxHeight=(count*lineHeight+0.25)+"px";
              overview.hidden=false;
              if (used()<=budget()-0.5) break;
              overview.hidden=true;
              count--;
            }
            if (!count) overview.hidden=true;
          } finally {
            if (fitObserver && fitTarget === tpl && !paused && !dead) fitObserver.observe(tpl,fitOptions);
          }
        }
        function layout() {
          var root = comp.render(true);
          var mode=document.body.classList;
          if (dead || paused || !root || !root.isConnected || !root.clientWidth || (embedded ? (name === "person_credits" ? !root.closest(".nflx-person-screen") || !root.closest(".activity--active") : name === "company_credits" ? !root.closest(".nflx-company-screen") || !root.closest(".activity--active") : !mode.contains("nflx--detail")) : !mode.contains("nflx--catalog") || mode.contains("nflx--detail"))) return;
          var view=measureDesignViewport(),available=view.available;
          setDesignStyle(root,"--nflx-catalog-available",Math.max(1,available) + "px");
          // The screen-coordinate backdrop and the catalog reservation are
          // deliberately separate. Nuvio adds title line height + 14 dp.
          setDesignStyle(root,"--nflx-catalog-screen-height",window.innerHeight + "px");
          // Extend only artwork into the reserved native header area. Keep
          // the metadata and the native scroll reservation in normal flow.
          var topInset=embedded ? parseFloat(window.getComputedStyle(root).paddingTop)||0 : Math.max(0,root.getBoundingClientRect().top);
          setDesignStyle(root,"--nflx-catalog-top-inset",topInset + "px");
          setDesignStyle(hero,"--nflx-catalog-available",Math.max(1,available) + "px");
          var geometryKey = [window.innerWidth,window.innerHeight,root.clientWidth,Math.round(available),Math.round(topInset*100)/100].join(":");
          var geometryChanged = geometryKey !== sceneGeometryKey;
          // Only the first reveal and a real viewport change may alter the
          // reserved height. A different title or a late badge must not
          // resize the backdrop underneath a running image crossfade.
          var cap = catalogHeroHeightLimit(available,view.height,view.dp);
          setDesignStyle(hero,"max-height",cap + "px");
          var allowResize = geometryChanged || !sceneHeight || sceneHeight > cap || !!initialGate;
          if (!hero.hidden && hero.clientHeight) {
            fitMetadata(Math.max(1,available),allowResize);
            sceneHeight = Math.min(cap,Math.ceil(hero.getBoundingClientRect().height));
            hero.style.minHeight = sceneHeight + "px";
            sceneGeometryKey = geometryKey;
          }
          // The bottom fade spans the actual metadata/row boundary even
          // when plugin metadata changes the reserved hero height.
          // Match the CSS logical scale even on 4K and ultrawide viewports.
          var dp = view.dp;
          var boundary = topInset + hero.getBoundingClientRect().height;
          var artGeometry=catalogArtGeometry(boundary,dp),mediaHeight=artGeometry.height,fade=artGeometry.fade;
          var paintKey = [geometryKey,mediaHeight,fade.start,fade.end].join(":");
          if (scenePaintKey !== paintKey) {
            scenePaintKey = paintKey;
            root.style.setProperty("--nflx-catalog-art-height",mediaHeight + "px");
            root.style.setProperty("--nflx-art-fade",fade.gradient);
            root.style.setProperty("--nflx-art-mask",fade.mask);
            root.style.setProperty("--nflx-art-tail",fade.end.toFixed(3)+"px");
            if (!embedded && Lampa.Layer && Lampa.Layer.update) Lampa.Layer.update(root);
            var port = comp.scroll.render(true);
            if (port && port.clientHeight > 0) root.style.setProperty("--nflx-catalog-rows-height",port.clientHeight + "px");
          }
        }
        function mount() {
          var root = comp.render(true), port = comp.scroll.render(true);
          if (!root || !port || hero.parentNode) return;
          if(embedded){
            var head=root.querySelector(".items-line__head"),body=root.querySelector(".items-line__body");
            if(!body)return;
            root.classList.add("nflx-related-scope","nflx-uniform-rail");
            root.insertBefore(art,head || body);root.insertBefore(hero,head || body);
            return;
          }
          // Do not override an existing explorer or other plugin's height reservation.
          if (port.mheight) return;
          root.classList.add("nflx-catalog-scene");
          root.insertBefore(hero,port.parentNode === root ? port : root.firstChild);
          root.insertBefore(art,hero);
          comp.scroll.minus(hero);
        }
        function setText(root, selector, text) {
          var el = root.querySelector(selector);
          if (el) { el.textContent = text || ""; el.classList.toggle("hide",!text); }
        }
        function open() {
          if (!selected || dead || paused || !hero.isConnected) return;
          var node = selected.render(true);
          if (!node || !node.isConnected) return;
          // Use the original catalog card activation, including plugin hooks.
          if (typeof node.trigger === "function") node.trigger("hover:enter");
          else $(node).trigger("hover:enter");
        }
        function previewData(card){
          return card && (name==="mytorrents"?nativeTorrentPreviewData(card.data):card.data);
        }
        function collectionPreview(card){
          var ru=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;
          if(card && moreOwners.has(card))return catalogMoreModel(moreOwners.get(card),ru);
          if(name==="bookmarks")return libraryCollectionPreview(card,ru);
          if(card && card.data){
            var person=personCatalogPreview(card.data,ru);
            if(person)return person;
          }
          if(name==="mytorrents" && card && card.data && !previewData(card) && card.data.title){
            return {title:String(card.data.title),caption:ru?"Мои торренты":"My torrents",count:null,movies:null,tv:null,best:[]};
          }
          return null;
        }
        function showCollection(card,model){
          if(selected===card && !hero.hidden && !retryArtwork && hero.classList.contains("nflx-collection-preview"))return;
          clearTimeout(timer);clearTimeout(artworkTimer);
          // Invalidate all in-flight film artwork, logos, and addon metadata.
          serial++;stopArtwork();retryArtwork=false;selected=card;pending=card;
          if(initialGate){initialGate.version=serial;initialGate.assets=0;initialGate.baseReady=true;}
          stopLabels();stopMetadataFit();
          art.replaceChildren();art.hidden=true;setAmbientArtwork(comp.render(true),null,false,embedded);
          var tpl=document.createElement("div"),body=document.createElement("div"),right=document.createElement("div");
          tpl.className="full-start-new";body.className="full-start-new__body";right.className="full-start-new__right";
          var heading=document.createElement("div");heading.className="full-start-new__title";heading.textContent=model.title;
          var caption=document.createElement("div");caption.className="nflx-library-preview-caption";caption.textContent=model.caption;
          right.appendChild(caption);right.appendChild(heading);
          var ru=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;
          var fields=[[ru?"Всего":"Total",model.count],[ru?"Фильмы":"Movies",model.movies],[ru?"Сериалы":"TV series",model.tv]];
          var details=document.createElement("div");details.className="nflx-library-preview-stats";
          fields.forEach(function(field){
            if(field[1]===null || field[1]===undefined)return;
            var entry=document.createElement("span");entry.className="nflx-library-preview-stat";
            var value=document.createElement("strong");value.textContent=String(field[1]);
            var label=document.createElement("span");label.textContent=field[0];
            entry.appendChild(value);entry.appendChild(label);details.appendChild(entry);
          });
          if(details.childElementCount)right.appendChild(details);
          if(model.best && model.best.length){
            var best=document.createElement("div");best.className="nflx-library-preview-best";
            var label=document.createElement("div");label.className="nflx-library-preview-best-label";
            label.textContent=ru?"Лучшие по оценкам TMDB":"Top rated on TMDB";best.appendChild(label);
            var titles=document.createElement("div");titles.className="nflx-library-preview-best-titles";
            titles.textContent=model.best.map(function(entry){return entry.title+" ("+entry.score.toFixed(1)+")";}).join(" · ");
            best.appendChild(titles);right.appendChild(best);
          }
          if(model.summary){var summary=document.createElement("div");summary.className="nflx-catalog-hero__overview";summary.textContent=model.summary;right.appendChild(summary);}
          if(model.known && model.known.length){
            var known=document.createElement("div");known.className="nflx-catalog-hero__overview";known.textContent=(ru?"Известные работы: ":"Known for: ")+model.known.join(" · ");right.appendChild(known);
          }
          body.appendChild(right);tpl.appendChild(body);
          if(model.portrait){
            var portrait=document.createElement("img");portrait.className="nflx-person-preview-portrait";portrait.alt="";
            portrait.onerror=function(){portrait.remove();};
            try{portrait.src=Lampa.Api.img(model.portrait,"w500");tpl.appendChild(portrait);}catch(error){}
          }
          hero.classList.add("nflx-collection-preview");hero.classList.toggle("nflx-more-preview",!!model.more);hero.replaceChildren(tpl);hero.hidden=false;
          arrangeCatalogMetadata(right);layout();
          if(model.artwork){
            var version=serial,paths=heroArtworkCandidates(model.artwork);
            if(paths.length){
              var ready=holdInitialAsset(version);
              cancelArtwork=loadHeroImage(paths.map(function(entry){return entry.url;}),function(image,url){
                if(!dead && !paused && serial===version && selected===card && image){
                  var chosen=paths.find(function(entry){return entry.url===url;});
                  image.alt="";if(chosen && chosen.poster)image.classList.add("nflx-catalog-hero__poster");
                  art.replaceChildren(image);art.hidden=false;
                  setAmbientArtwork(comp.render(true),image,chosen && chosen.poster,embedded);
                  image.getBoundingClientRect();image.classList.add("nflx-art-ready");
                }
                ready();
              },2500);
            }
          }
          if(initialGate)maybeFinishInitial();
        }
        function clearPreview(){
          serial++;stopArtwork();retryArtwork=false;clearTimeout(timer);clearTimeout(artworkTimer);selected=null;pending=null;
          stopLabels();stopMetadataFit();art.replaceChildren();art.hidden=true;hero.replaceChildren();hero.hidden=true;setAmbientArtwork(comp.render(true),null,false,embedded);
          if(initialGate){initialGate.baseReady=true;initialGate.assets=0;maybeFinishInitial();}
          if(!embedded && Lampa.Layer && Lampa.Layer.update)Lampa.Layer.update(comp.render(true));
        }
        function warmNeighbor(card,version){
          if(dead || paused || initialGate || pending && pending!==card || !isDesignScreenActive(hero))return;
          var owner=embedded?comp:cardOwners.get(card),node=card.render(true);
          if(!owner || !Array.isArray(owner.items) || !node || !node.classList.contains("focus"))return;
          var next=nextCatalogWarmCard(owner.items,card,function(candidate){
            var data=previewData(candidate),el=candidate && candidate.render && candidate.render(true);
            return !!(el && el.isConnected && data && data.id && (data.title || data.name) && !data.blocked && !data.adult && !data.lgbt && !collectionPreview(candidate));
          });
          if(!next)return;
          var paths=heroArtworkCandidates(previewData(next));
          if(!paths.length)return;
          queueCatalogWarm(hero,paths[0].url,function(){
            return !dead && !paused && serial===version && selected===card && pending===card && isDesignScreenActive(hero) && node.isConnected && node.classList.contains("focus");
          });
        }
        function show(card) {
          if (dead || paused || !card || !hero.parentNode) return;
          var collection=collectionPreview(card);
          if(collection){showCollection(card,collection);return;}
          var node = card.render(true), data = previewData(card);
          if (!node || !data || !data.id || !(data.title || data.name) || data.blocked || data.adult || data.lgbt) {clearPreview();return;}
          if (selected === card && !hero.hidden && !retryArtwork) {if(embedded){refreshLabels();layout();}return;}
          var oldOwner=selected && cardOwners.get(selected),newOwner=cardOwners.get(card);
          hero.classList.remove("nflx-collection-preview","nflx-more-preview");
          if(oldOwner && newOwner && oldOwner!==newOwner){
            clearTimeout(artworkTimer);art.replaceChildren();art.hidden=true;
            setAmbientArtwork(comp.render(true),null,false,embedded);
          }
          selected = card;
          var version = ++serial, title = String(data.title || data.name);
          stopArtwork();retryArtwork=false;
          if (initialGate) { initialGate.version = version; initialGate.assets = 0; initialGate.baseReady = false; }
          var built=buildCatalogHeroTemplate(data,object.source);
          if(!built){if(initialGate)finishInitial();return;}
          var tpl=built.tpl,right=built.right,addons=built.addons;
          // Probe alternate image sizes and the poster before giving up.
          var paths = heroArtworkCandidates(data);
          Array.from(art.querySelectorAll("img:not(.nflx-art-ready)")).forEach(function(img){img.remove();});
          if (paths.length) {
            var backdropReady = holdInitialAsset(version);
            cancelArtwork=loadHeroImage(paths.map(function(entry){return entry.url;}),function(image,url){
              if (dead || paused || serial !== version) {backdropReady();return;}
              if(!image){
                clearTimeout(artworkTimer);art.textContent="";art.hidden=true;setAmbientArtwork(comp.render(true),null,false,embedded);backdropReady();return;
              }
              image.alt="";
              var chosen=paths.find(function(entry){return entry.url===url;});
              if(chosen && chosen.poster)image.classList.add("nflx-catalog-hero__poster");
              trimCatalogArtwork(art,1);
              art.appendChild(image);art.hidden=false;setAmbientArtwork(comp.render(true),image,chosen && chosen.poster,embedded);
              image.getBoundingClientRect();
              image.classList.add("nflx-art-ready");
              clearTimeout(artworkTimer);
              artworkTimer=setTimeout(function(){
                if(dead || !art.contains(image))return;
                var ready=Array.from(art.querySelectorAll("img.nflx-art-ready")),index=ready.indexOf(image);
                if(index>=0)ready.slice(0,index).forEach(function(old){old.remove();});
              },450);
              backdropReady();
              warmNeighbor(card,version);
            },3000);
          } else {
            clearTimeout(artworkTimer);art.textContent="";art.hidden=true;setAmbientArtwork(comp.render(true),null,false,embedded);
          }
          // A plugin can supply display-only metadata asynchronously for this preview.
          function addMetadata(value) {
            if (dead || paused || serial !== version || pending!==card || value == null) return;
            var element = value.jquery ? value[0] : value;
            if (element && element.nodeType === 1) {
              var copy = cloneCatalogMetadata(element);
              if (copy) addons.appendChild(copy);
            }
            else if (typeof value === "string" || typeof value === "number") {
              var label = document.createElement("span");
              label.textContent = String(value);
              addons.appendChild(label);
            }
            refreshCatalogMetadataVisibility(tpl);
          }
          stopMetadataFit();
          arrangeCatalogMetadata(right);
          hero.replaceChildren(tpl);
          hero.hidden = false;
          observeMetadataFit(tpl);
          observeLabels();
          layout();
          extendCatalogPreview(tpl,data,data.source || object.source,function(){return !dead && !paused && serial === version && pending===card;});
          // Add-on authors receive an isolated preview context; existing full
          // plugins still run unmodified when the user opens the real card.
          Lampa.Listener.send("catalog_hero",{type:"build",component:name,card:data,object:object,body:$(tpl),root:$(hero),open:open,addMetadata:addMetadata,isCurrent:function(){return !dead && !paused && serial === version && pending===card;}});
          if (feedLogosEnabled()) {
            var identity = feedLogoIdentity({data:data,source:object.source});
            if (identity) {
              var logoReady = function(){};
              getFeedLogo(identity,String(Lampa.Storage.get("language","ru") || "ru")).then(function (url) {
              if (!url || dead || paused || serial !== version || pending!==card || !feedLogosEnabled()) { logoReady(); return; }
              var heading = tpl.querySelector(".full-start-new__title");
              if (!heading || heading.querySelector("img,svg") || heading.classList.contains("hide")) { logoReady(); return; }
              var logo = document.createElement("img");
              logo.alt = title;
              logo.onload = function () {
                if (!dead && !paused && serial === version && pending===card && feedLogosEnabled() && !heading.querySelector("img,svg") && tpl.contains(heading)) {
                  heading.replaceChildren(logo);
                  heading.classList.add("nflx-catalog-hero__logo");
                }
                logoReady();
              };
              logo.onerror = logoReady;
              logo.src = url;
            },logoReady);
            }
          }
          if (initialGate && initialGate.version === version) {
            initialGate.baseReady = true;
            maybeFinishInitial();
          }
        }
        function schedule(card,delay) {
          if (!card || dead) return;
          stopCatalogWarm(hero);
          clearTimeout(timer);
          pending = card;
          if (paused) return;
          // Cancel obsolete artwork before the debounce expires; keep the
          // visible image until the next selection is ready.
          if(!initialGate && selected && selected!==card){retryArtwork=stopArtwork() || retryArtwork;}
          // In-flight passive data must not decorate the old hero once a
          // different card has acquired focus. Selection itself stays native.
          if(selected && cardOwners.get(selected)!==cardOwners.get(card))delay=0;
          timer = setTimeout(function () {
            timer=null;
            if (!dead && !paused && pending === card && (!embedded || isDesignScreenActive(comp.render(true)))) {
              if(initialGate) prepareInitial();
              else try{show(card);}catch(error){console.warn("Netflix focus preview",error);clearPreview();}
            }
          },initialGate ? 0 : delay);
        }
        // MoreFirst is created during row.create, More at row.scroll. Neither
        // emits the normal card instance/active events. Preserve native Enter.
        function bindRowMore(row){
          if(!row || !row.render)return;
          var rowRoot=row.render(true);
          if(!rowRoot)return;
          var nodes=[];
          if(row.more && row.more.render){var node=row.more.render(true);if(node)nodes.push(node);}
          var header=rowRoot.querySelector(".items-line__head .items-line__more");
          if(header)nodes.push(header);
          nodes.forEach(function(node){
            var card=moreNodes.get(node);
            if(!card){
              card=node.classList.contains("card-more") && row.more || {render:function(){return node;}};
              moreNodes.set(node,card);moreOwners.set(card,row);cardOwners.set(card,row);
              $(node).on("hover:focus",function(){
                if(dead)return;
                clearTimeout(timer);pending=card;
                if(paused)return;
                try{if(initialGate)prepareInitial();else show(card);}catch(error){console.warn("Netflix collection preview",error);clearPreview();}
              });
            }
            // Native toggle may have focused More before our handler was bound.
            if(node.classList.contains("focus") && isDesignScreenActive(rowRoot) && pending!==card && !paused){
              clearTimeout(timer);pending=card;
              try{if(initialGate)prepareInitial();else show(card);}catch(error){clearPreview();}
            }
          });
        }
        function bind(card,owner) {
          if (!card || !card.use || !card.data || bound.has(card)) return;
          if(owner)cardOwners.set(card,owner);
          var collection=collectionPreview(card);
          if(collection){
            bound.add(card);
            card.use({
              onCreate:function(){if((name!=="bookmarks" || card.data.nflx_collection===object.nflx_collection || !object.nflx_collection) && !selected && !pending)schedule(card,0);},
              onFocus:function(){schedule(card,0);},
              onTouch:function(){schedule(card,0);}
            });
            return;
          }
          var data=previewData(card);
          if (!data || !data.id || !(data.title || data.name) || data.blocked || data.adult || data.lgbt) {
            bound.add(card);card.use({onFocus:clearPreview,onTouch:clearPreview});return;
          }
          bound.add(card);
          card.use({
            onFocus:function () { schedule(card,180); },
            onTouch:function () { schedule(card,180); },
            onEnter:function () { stopCatalogWarm(hero);clearTimeout(timer); pending = card; },
            onCreate:function () {
              if (!pending && !selected) schedule(card,0);
            },
            onDestroy:function () { if (pending === card) { stopCatalogWarm(hero);clearTimeout(timer); pending = null; } }
          });
        }
        if(embedded){
          mount();
          function valid(card){return card && (moreOwners.has(card) || card.data && card.data.id && (card.data.title || card.data.name) && !card.data.adult && !card.data.blocked && !card.data.lgbt);}
          var root=comp.render(true);
          function attached(card){
            if(!valid(card) || typeof card.render!=="function")return false;
            var node=card.render(true);
            return !!node && root.contains(node);
          }
          function suspend(){
            if(dead || paused)return;
            paused=true;serial++;
            clearTimeout(timer);timer=null;
            clearTimeout(artworkTimer);artworkTimer=null;
            stopArtwork();stopLabels();stopMetadataFit();
            // Keep the native row, focus and reserved hero geometry.
            art.replaceChildren();art.hidden=true;
            setAmbientArtwork(root,null,false,true);
            retryArtwork=!!selected;
          }
          function resume(force){
            if(dead || !isDesignScreenActive(root))return;
            var bounds=root.getBoundingClientRect();
            if(!force && (bounds.bottom<=0 || bounds.top>=window.innerHeight))return;
            paused=false;mount();
            var card=attached(pending)?pending:attached(selected)?selected:null;
            if(!card){
              var items=comp.items || [];
              card=items.find(function(item){return attached(item) && item.render(true).classList.contains("focus");}) || items.find(attached);
            }
            if(!card){if(selected)clearPreview();return;}
            pending=card;
            if(card!==selected || retryArtwork || hero.hidden)show(card);
            else {
              var tpl=hero.querySelector(".full-start-new");
              if(tpl && !collectionPreview(selected)){applyCatalogFullMetadata(tpl,catalogMetadataKey(selected.data,object.source));observeMetadataFit(tpl);observeLabels();}
            }
            layout();
          }
          function safeResume(){try{resume();}catch(error){console.warn("Netflix related preview",error);}}
          root.nflxCatalogResume=safeResume;
          root.nflxCatalogSuspend=suspend;
          comp.use({
            onActive:function(card){if(valid(card))schedule(card,100);},
            onCreate:function(){bindRowMore(comp);},onScroll:function(){bindRowMore(comp);},
            onToggle:function(){bindRowMore(comp);try{resume(true);}catch(error){console.warn("Netflix related preview",error);}},
            onVisible:function(){bindRowMore(comp);if(paused || !selected)safeResume();},
            onDestroy:function(){
              suspend();dead=true;serial++;
              delete root.nflxCatalogResume;delete root.nflxCatalogSuspend;
              hero.remove();art.remove();
            }
          });
          return comp;
        }
        comp.use({
          onCreate:mount,
          onEmpty:function(){
            if(name!=="favorite" && name!=="bookmarks" && name!=="mytorrents" && name!=="relise" && name!=="subscribes" && name!=="myperson" && name!=="recomend" && name!=="watch_history")return;
            clearTimeout(timer);clearTimeout(artworkTimer);pending=null;selected=null;serial++;stopArtwork();retryArtwork=false;
            stopLabels();stopMetadataFit();hero.hidden=true;art.hidden=true;
            hero.replaceChildren();art.replaceChildren();setAmbientArtwork(comp.render(true),null);
            if(comp.scroll && comp.scroll.minus)comp.scroll.minus(hero);
          },
          onInstance:function (item) {
            if (isCatalogGridScreen(name)) bind(item,comp);
            else if (item && item.use) item.use({
              onInstance:function(card){bind(card,item);},
              onCreate:function(){bindRowMore(item);},onScroll:function(){bindRowMore(item);},
              onVisible:function(){bindRowMore(item);},onToggle:function(){bindRowMore(item);},
              onActive:function(card){
                if(collectionPreview(card)){
                  clearTimeout(timer);pending=card;
                  if(!paused){if(initialGate)prepareInitial();else show(card);}
                }else if(name==="bookmarks" && card && card.data && card.data.id && hero.classList.contains("nflx-collection-preview")){
                  schedule(card,0);
                }
              },
              onAppend:function(card) {
                var row = item.render(true), node = card && card.render && card.render(true);
                if (!row || !node || !node.classList.contains("card") || !node.querySelector(".card__view")) return;
                // Keep native non-film rows untouched. Match More to the first real card.
                if (!row.classList.contains("nflx-uniform-rail")) {
                  row.classList.add("nflx-uniform-rail");
                  if (node.classList.contains("card--wide")) row.classList.add("nflx-uniform-rail--wide");
                  else if (node.classList.contains("card--collection")) row.classList.add("nflx-uniform-rail--collection");
                }
              }
            });
          },
          onStart:function () {
            var returning=paused;
            paused=false; mount();
            if(resumeFrame!==null)cancelAnimationFrame(resumeFrame);
            // Native Activity.start() calls component.start() BEFORE setting
            // activity--active and emitting activity:start (which sets body CSS).
            // All geometry and snapshot restoration must happen afterwards.
            resumeFrame=requestAnimationFrame(function(){
              resumeFrame=null;
              if(dead || paused || !document.body.classList.contains("nflx--catalog") || document.body.classList.contains("nflx--detail"))return;
              if(returning){sceneHeight=0;sceneGeometryKey="";scenePaintKey="";hero.style.minHeight="";hero.style.maxHeight="";hero.style.removeProperty("--nflx-logo-budget");}
              if(initialGate){layout();prepareInitial();return;}
              if(pending && pending!==selected)schedule(pending,0);
              else if(selected && retryArtwork){show(selected);}
              else if(selected && !collectionPreview(selected)){
                var activeData=previewData(selected);
                if(!activeData)return;
                applyCatalogFullMetadata(hero,catalogMetadataKey(activeData,object.source));
                var tpl=hero.querySelector(".full-start-new");if(tpl)observeMetadataFit(tpl);
                var activeVersion=serial;
                observeLabels();extendCatalogPreview(hero,activeData,activeData.source || object.source,function(){return !dead && !paused && serial===activeVersion;});
              }
              layout();
            });
          },
          onResize:layout,
          onPause:function () { if(initialGate){clearTimeout(initialTimer);initialGate=null;initialDone=true;comp.render(true).classList.remove("nflx-catalog-preparing");if(comp.activity && comp.activity.loader)comp.activity.loader(false);} paused = true; serial++; retryArtwork=stopArtwork() || retryArtwork; if(resumeFrame!==null){cancelAnimationFrame(resumeFrame);resumeFrame=null;} clearTimeout(timer); stopLabels(); stopMetadataFit(); },
          onDestroy:function () { dead = true; serial++; stopArtwork(); if(resumeFrame!==null){cancelAnimationFrame(resumeFrame);resumeFrame=null;} clearTimeout(timer); clearTimeout(initialTimer); clearTimeout(artworkTimer); initialGate = null; stopLabels(); stopMetadataFit(); hero.remove(); art.remove(); }
        });
    return comp;
  }
