  // Reuse the native catalog card instances and full_start_new template.
  // Never send a synthetic "full" event or substitute Activity.active().
  // Metadata extensions: reuse actual full-page output, never replay full events.
  var catalogFullMetadata = new Map(), catalogFullObserver = null, catalogFullTimer = null, catalogFullCapture = null;
  function catalogMetadataKey(card, fallbackSource) {
    if (!card || !card.id || card.adult || card.blocked || card.lgbt) return "";
    var source = card.source || fallbackSource || "";
    if (!source) return "";
    var type = card.media_type === "tv" || card.first_air_date || card.name && !card.release_date ? "tv" : "movie";
    return source + ":" + type + ":" + String(card.id);
  }
  // Match controls by semantics, not by an allowlist of rating plugin names.
  var catalogActionSelector = "button,input,select,textarea,iframe,video,audio,script,style,object,embed,[role=button],.full-start__button,.simple-button,.full-start-new__buttons,.buttons--container";
  var catalogDecorationSelector = ".nflx-hero-gradient,.nflx-detail-fixed-art,.nflx-detail-banner";
  function pruneCatalogTemplate(tpl){
    Array.from(tpl.querySelectorAll(".full-start-new__left,.full-start-new__buttons,.buttons--container")).forEach(function(node){node.remove();});
  }
  // Comparing passive copies is safe: handlers are deliberately not copied.
  // Never replace live Lampa controls or their ancestors using this helper.
  function sameCatalogNodes(a,b){
    if(a.length!==b.length)return false;
    for(var i=0;i<a.length;i++)if(a[i].outerHTML!==b[i].outerHTML)return false;
    return true;
  }
  function updateCatalogLabels(target,nodes){
    if(sameCatalogNodes(Array.from(target.children),nodes))return false;
    target.replaceChildren();
    nodes.forEach(function(node){target.appendChild(node);});
    return true;
  }
  function cloneCatalogMetadata(node) {
    if (!node || node.nodeType !== 1 || node.matches(catalogActionSelector+","+catalogDecorationSelector)) return null;
    var copy = node.cloneNode(true);
    Array.from(copy.querySelectorAll(catalogActionSelector+","+catalogDecorationSelector)).forEach(function (el) { el.remove(); });
    [copy].concat(Array.from(copy.querySelectorAll("*"))).forEach(function (el) {
      Array.from(el.attributes).forEach(function (attr) {
        if (/^on/i.test(attr.name) || /^(id|tabindex|autofocus|contenteditable)$/i.test(attr.name)) el.removeAttribute(attr.name);
      });
      el.classList.remove("focus","hover","selector","layer--visible");
      if (el.tagName.toLowerCase() === "a") el.removeAttribute("href");
    });
    return copy;
  }
  function catalogVisualNodes(root) {
    // All passive children in the metadata column, including unknown plugin
    // wrappers, replacements and custom classes. The original order is retained.
    return Array.from(root.children).filter(function(node){return !node.matches(".nflx-detail-facts,.nflx-detail-tag-row,.full-start-new__reactions,.nflx-detail-overview,.nflx-watch-progress");}).map(cloneCatalogMetadata).filter(Boolean);
  }
  function stopCatalogFullObservation() {
    if (catalogFullObserver) catalogFullObserver.disconnect();
    catalogFullObserver = null;
    clearTimeout(catalogFullTimer);
    if (catalogFullCapture) catalogFullCapture();
    catalogFullCapture = null;
  }
  function observeCatalogFullMetadata(event) {
    if (event.type !== "complite" || !event.data || !event.data.movie) return;
    var movie = event.data.movie, key = catalogMetadataKey(movie,event.object && event.object.source);
    if (!key || !event.body) return;
    var root = $(event.body).find(".full-start-new__right")[0];
    if (!root) return;
    stopCatalogFullObservation();
    function capture() {
      var visual = catalogVisualNodes(root);
      // Some extensions append a badge alongside the body rather than
      // inside the metadata column. Retain these too, excluding native art.
      var section = root.closest(".full-start-new"), outside = [];
      if (section) {
        var body = section.querySelector(".full-start-new__body");
        if (body) outside = outside.concat(Array.from(body.children).filter(function (node) {
          return !node.matches(".full-start-new__left,.full-start-new__right");
        }));
        outside = outside.concat(Array.from(section.children).filter(function (node) {
          return !node.matches(".full-start-new__body,.nflx-detail-banner,.full-start__background,.full-start-new__left,.full-start-new__poster,.nflx-detail-facts,.nflx-detail-tag-row,.full-start-new__reactions,.nflx-detail-reactions,img");
        }));
      }
      var extra = outside.map(cloneCatalogMetadata).filter(Boolean);
      var previous=catalogFullMetadata.get(key);
      if(previous && sameCatalogNodes(previous.visual,visual) && sameCatalogNodes(previous.extra,extra)){
        previous.time=Date.now();
        return;
      }
      catalogFullMetadata.set(key,{time:Date.now(),visual:visual,extra:extra});
      if (catalogFullMetadata.size > 80) catalogFullMetadata.delete(catalogFullMetadata.keys().next().value);
    }
    catalogFullCapture = capture;
    capture();
    if (typeof MutationObserver === "function") {
      catalogFullObserver = new MutationObserver(function () {
        clearTimeout(catalogFullTimer);
        catalogFullTimer = setTimeout(capture,80);
      });
      catalogFullObserver.observe(root,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["class","src","style","title"]});
    }
  }
  function catalogHasVisibleContent(node) {
    if(!node || node.hidden || node.classList.contains("hide"))return false;
    if(node.matches("img,svg"))return true;
    // Hidden rating placeholders must not keep an otherwise empty row visible.
    if(node.childNodes){return Array.from(node.childNodes).some(function(child){return child.nodeType===3?!!String(child.textContent || "").trim():child.nodeType===1 && catalogHasVisibleContent(child);});}
    return !!String(node.textContent || "").trim() || !!node.querySelector("img,svg");
  }
  function refreshCatalogMetadataVisibility(tpl) {
    var meta = tpl.querySelector(".nflx-catalog-hero__addon-meta");
    if (meta) {
      var hidden = !Array.from(meta.children).some(catalogHasVisibleContent);
      if (meta.hidden !== hidden) meta.hidden = hidden;
    }
  }
  function unwrapCatalogMetadata(right) {
    Array.from(right.children).filter(function(node){return node.matches(".nflx-catalog-primary,.nflx-catalog-secondary");}).forEach(function(group){
      while(group.firstChild) right.insertBefore(group.firstChild,group);
      group.remove();
    });
  }
  function arrangeCatalogMetadata(right) {
    function group(name, selectors) {
      var row = right.querySelector("."+name);
      if (!row) {
        row = document.createElement("div");
        row.className = name;
        var first = selectors.map(function(selector){return right.querySelector(selector);}).find(Boolean);
        if(first) right.insertBefore(row,first);
        else right.appendChild(row);
      }
      selectors.forEach(function(selector){
        var field=right.querySelector(selector);
        if (field && field.parentNode === right) row.appendChild(field);
      });
      return row;
    }
    var primary=group("nflx-catalog-primary",[".full-start-new__details",".full-start-new__head"]);
    var secondary=group("nflx-catalog-secondary",[".full-start-new__rate-line",".nflx-catalog-hero__addon-meta"]);
    var heading=right.querySelector(".full-start-new__title");
    if(heading && heading.parentNode === right && heading.nextElementSibling !== primary) right.insertBefore(primary,heading.nextSibling);
    if(primary.nextElementSibling !== secondary) right.insertBefore(secondary,primary.nextSibling);
    var rate=secondary.querySelector(".full-start-new__rate-line");
    if(rate) {
      var hasRate=Array.from(rate.children).some(catalogHasVisibleContent);
      if(rate.hidden === hasRate) rate.hidden=!hasRate;
    }
    var p=!Array.from(primary.children).some(catalogHasVisibleContent);
    var q=!Array.from(secondary.children).some(catalogHasVisibleContent);
    if(primary.hidden!==p) primary.hidden=p;
    if(secondary.hidden!==q) secondary.hidden=q;
  }
  var appliedCatalogSnapshots=new WeakMap();
  function applyCatalogFullMetadata(tpl, key) {
    var snapshot = catalogFullMetadata.get(key);
    if (!snapshot || Date.now() - snapshot.time > 600000) return;
    var right = tpl.querySelector(".full-start-new__right");
    if (!right || !snapshot.visual || appliedCatalogSnapshots.get(right)===snapshot) return;
    unwrapCatalogMetadata(right);
    var kept = Array.from(right.children).filter(function (node) {
      return node.matches(".nflx-catalog-hero__addon-meta,.nflx-catalog-hero__overview");
    });
    var incoming=snapshot.visual.filter(function(node){return !node.matches(".full-start-new__title");}).map(cloneCatalogMetadata).filter(Boolean);
    var essential=[".full-start-new__head",".full-start-new__details",".full-start-new__rate-line"];
    var fallback=[];
    essential.forEach(function(selector){
      var old=right.querySelector(selector);
      if(!old || !catalogHasVisibleContent(old))return;
      var replacement=incoming.find(function(node){return node.matches(selector);});
      if(replacement && catalogHasVisibleContent(replacement))return;
      if(replacement)incoming.splice(incoming.indexOf(replacement),1);
      fallback.push(old);
    });
    Array.from(right.children).forEach(function (node) { if (kept.indexOf(node) < 0 && fallback.indexOf(node)<0 && !node.matches(".full-start-new__title")) node.remove(); });
    var reference = kept[0] || null;
    incoming.forEach(function (node) {right.insertBefore(node,reference);});
    var title = right.querySelector(".full-start-new__title");
    if (title && title.querySelector("img,svg")) title.classList.add("nflx-catalog-hero__logo");
    var extra = tpl.querySelector(".nflx-catalog-hero__snapshot");
    if (extra) {
      extra.textContent = "";
      snapshot.extra.map(cloneCatalogMetadata).filter(Boolean).forEach(function (node) { extra.appendChild(node); });
    }
    refreshCatalogMetadataVisibility(tpl);
    arrangeCatalogMetadata(right);
    appliedCatalogSnapshots.set(right,snapshot);
  }
  // Known extension adapters. Reuse SURS's registered callback with a
  // per-title render target, never broadcast a fake full event.
  function catalogMediaType(card) {
    if (card.media_type === "movie" || card.type === "movie") return "movie";
    return card.media_type === "tv" || card.type === "tv" || card.first_air_date || card.original_name ? "tv" : "movie";
  }
  function catalogKnownMetadata(card,ru){
    var result=[],type=catalogMediaType(card),date=String(card.release_date || card.first_air_date || "");
    var runtime=Number(card.runtime || (Array.isArray(card.episode_run_time) && card.episode_run_time[0]) || 0);
    if(/^\d{4}/.test(date))result.push(date.slice(0,4));
    if(type==="tv" && Number(card.number_of_seasons)>0)result.push((ru?"Сезонов: ":"Seasons: ")+Math.floor(Number(card.number_of_seasons)));
    else if(Number.isFinite(runtime) && runtime>0)result.push(Math.round(runtime)+(ru?" мин":" min"));
    var countries=Array.isArray(card.production_countries)?card.production_countries:[];
    var names=countries.map(function(country){return typeof country==="string"?country:country && country.name;}).filter(Boolean);
    if(names.length)result.push(names.slice(0,2).join(", "));
    return result;
  }
  function catalogStatusColor(status) {
    return {"canceled":"#FF5722","rumored":"#607D8B","returning_series":"#FFA000","pilot":"#FFA000","planned":"#42A5F5","in_production":"#42A5F5","post_production":"#42A5F5","released":"#38a564","ended":"#38a564"}[String(status || "").toLowerCase().replace(/ /g,"_")] || "";
  }
  function catalogSursCache(card) {
    var cache = Lampa.Storage.get("surs_quality_cache") || {}, item = cache["movie_" + card.id];
    return item && Date.now() - item.timestamp < 72 * 60 * 60 * 1000 && item.quality && item.quality !== "NO" ? item : null;
  }
  function applyCatalogStatus(tpl, status) {
    if (!status) return;
    var el = tpl.querySelector(".full-start-new__rate-line .full-start__status:not(.surs_quality)");
    if (!el) return;
    el.textContent = Lampa.Lang.translate("tv_status_" + String(status).toLowerCase().replace(/ /g,"_"));
    el.classList.remove("hide");
    if (window.tv_status_color) el.style.backgroundColor = catalogStatusColor(status);
  }
  var catalogStatusCache = new Map(), catalogQualityRequests = new Map();
  function getCatalogStatus(provider,key){
    var cached=catalogStatusCache.get(key);
    if(cached && (cached.pending || cached.until>Date.now()))return cached.promise;
    var record={pending:true,until:0,promise:null};
    record.promise=new Promise(function(resolve){
      var timer=setTimeout(function(){finish("");},8000);
      function finish(status){
        if(!record.pending)return;
        clearTimeout(timer);
        record.pending=false;
        record.until=Date.now()+(status?3600000:15000);
        resolve(status);
      }
      try{provider.get("tv/"+key,{},function(data){finish(data && data.status || "");},function(){finish("");});}
      catch(error){finish("");}
    });
    catalogStatusCache.set(key,record);
    if(catalogStatusCache.size>120)catalogStatusCache.delete(catalogStatusCache.keys().next().value);
    return record.promise;
  }
  function extendCatalogPreview(tpl, card, source, isCurrent) {
    var type = catalogMediaType(card);
    function quality(item) {
      if (!item || !isCurrent()) return;
      var line = tpl.querySelector(".full-start-new__rate-line");
      if (!line) return;
      var label = line.querySelector(".surs_quality");
      if (!label) { label = document.createElement("div"); line.appendChild(label); }
      label.className = "full-start__status surs_quality" + (item.isCamrip ? " camrip" : "");
      label.textContent = item.quality;
      label.style.opacity = "1";
    }
    if (window.sursQualityPlugin && type === "movie") {
      var cached = catalogSursCache(card);
      if (cached) quality(cached);
      else {
        var listeners = Lampa.Listener._listeners && Lampa.Listener._listeners.full || [];
        var handler = listeners.find(function(fn) {
          var code = Function.prototype.toString.call(fn);
          return /fetchQualityForCard\(e\.data\.movie,\s*render\)/.test(code) && /e\.object\.activity\.render\(\)/.test(code);
        });
        var requestKey = "movie_" + card.id;
        if (handler && (!catalogQualityRequests.has(requestKey) || Date.now() - catalogQualityRequests.get(requestKey) > 60000)) {
          catalogQualityRequests.set(requestKey,Date.now());
          if (catalogQualityRequests.size > 200) catalogQualityRequests.delete(catalogQualityRequests.keys().next().value);
          try { handler.call(Lampa.Listener,{type:"complite",data:{movie:Object.assign({},card,{media_type:type})},object:{activity:{render:function(){return $(tpl);}}}}); } catch(error) { console.warn("Catalog SURS adapter",error); }
        }
      }
    }
    if (type !== "tv" || !window.tv_status_color) return;
    if (card.status) { applyCatalogStatus(tpl,card.status); return; }
    var provider = Lampa.Api.sources && Lampa.Api.sources.tmdb;
    if (!provider || typeof provider.get !== "function" || !/^[1-9][0-9]*$/.test(String(card.id)) || (source && source !== "tmdb" && source !== "cub")) return;
    var key = String(card.id);
    getCatalogStatus(provider,key).then(function(status){if(isCurrent())applyCatalogStatus(tpl,status);});
  }
  function catalogCardLabels(node, data) {
    var result = [], seen = new Set();
    function add(el, text) {
      var key = String(text || "").trim().replace(/\s+/g," ").toLowerCase();
      if (key && seen.has(key)) return;
      var clone = el ? cloneCatalogMetadata(el) : document.createElement("span");
      if (!clone) return;
      if (!el) clone.textContent = text;
      if (key) seen.add(key);
      result.push(clone);
    }
    if (node) {
      var view = node.querySelector(".card__view");
      var candidates = (view ? Array.from(view.children) : []).concat(Array.from(node.children).filter(function(el){return el !== view;}));
      candidates.forEach(function (el) {
        if (el.matches(".card__img,.card__img-broken,.card__filter,.card__icons,.card__title,.card__age,.card__vote,.card__promo,.card__textbox,.card__marker,.card-watched,.card__history,.card__subscribe,img,canvas,.hide,"+catalogActionSelector)) return;
        var text = (el.textContent || "").trim();
        if (!text && !el.querySelector("img,svg") && !el.matches("svg")) return;
        add(el,text);
      });
    }
    var quality = data && (data.release_quality || data.quality);
    if (typeof quality === "string" && quality.trim()) add(null,quality);
    return result;
  }
