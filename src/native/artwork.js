  // Compatibility with lampaplugins/store/logo.js. That plugin has no public
  // logo lookup API; reuse its TMDB endpoint and the same interface setting.
  var feedLogoCache = new Map();
  function feedLogosEnabled() {
    return String(Lampa.Storage.get("logo_glav", "0")) !== "1" &&
      !!(Lampa.TMDB && Lampa.TMDB.api && Lampa.TMDB.key && Lampa.TMDB.image);
  }
  function feedLogoIdentity(element) {
    var card = element && element.data;
    if (!card) return null;
    var source = String(card.source || element.source || "tmdb").toLowerCase();
    var id = String(card.tmdb_id || card.tmdbId || ((source === "tmdb" || source === "cub") ? card.id || element.card_id : "") || "");
    if (!/^[1-9][0-9]*$/.test(id)) return null;
    var type = element.card_type || card.media_type || card.type;
    if (type !== "tv" && type !== "movie") type = card.first_air_date || card.original_name || card.name && !card.release_date && !card.title ? "tv" : "movie";
    return {id:id,type:type,originalLanguage:card.original_language || "",logos:card.images && card.images.logos || []};
  }
  function logoLanguage(value) {
    return String(value || "").toLowerCase().split(/[-_]/)[0];
  }
  function rankedFeedLogos(logos, language, originalLanguage) {
    var preferred = [logoLanguage(language),logoLanguage(originalLanguage),"en"].filter(function(value,index,all){return value && all.indexOf(value) === index;}).concat([""]);
    if (!preferred[0]) preferred = ["en",""];
    function rank(entry) {
      var index = preferred.indexOf(logoLanguage(entry.iso_639_1));
      return index < 0 ? preferred.length : index;
    }
    return (Array.isArray(logos) ? logos : []).filter(function(entry) {
      return entry && typeof entry.file_path === "string" && /^\/[^/?#]+\.(png|svg|webp|jpg|jpeg)$/i.test(entry.file_path);
    }).sort(function(a,b) {
      return rank(a)-rank(b) || (Number(b.vote_average)||0)-(Number(a.vote_average)||0) ||
        (Number(b.vote_count)||0)-(Number(a.vote_count)||0) || (Number(b.width)||0)-(Number(a.width)||0);
    });
  }
  function logoImageUrls(path) {
    var png = path.replace(/\.svg$/i,".png");
    var variants = ["/t/p/w500"+png,"/t/p/w300"+png,"/t/p/original"+path];
    return variants.map(function(value){return Lampa.TMDB.image(value);}).filter(function(value,i,all){return all.indexOf(value)===i;});
  }
  function heroArtworkCandidates(card) {
    var result=[];
    function add(path,poster,sizes) {
      if(typeof path!=="string" || !path.trim())return;
      sizes.forEach(function(size){
        var url;
        try{url=/^(https?:)?\/\//i.test(path)?path:Lampa.Api.img(path,size);}catch(error){return;}
        if(url && !result.some(function(entry){return entry.url===url;}))result.push({url:url,poster:poster});
      });
    }
    add(card.backdrop_path,false,["w1280","w780","original"]);
    add(card.background_image,false,["w1280","w780"]);
    add(card.poster_path,true,["w500","w342"]);
    return result;
  }
  // Cancellation stops fallback attempts and releases handlers/timers.
  // Removing src is best effort; the browser owns actual network cancellation.
  function loadHeroImage(urls, done, timeout) {
    var i=0,finished=false,current=null,timer=null;
    urls=urls.filter(function(url,index,all){return url && all.indexOf(url)===index;});
    function release(abort){
      if(timer!==null){clearTimeout(timer);timer=null;}
      if(current){
        current.onload=current.onerror=null;
        if(abort)current.removeAttribute("src");
        current=null;
      }
    }
    function cancel(){
      if(finished)return false;
      finished=true;release(true);return true;
    }
    function next(retryUrl){
      if(finished)return;
      if(!retryUrl && i>=urls.length){finished=true;done(null);return;}
      var img=current=document.createElement("img"),src=retryUrl || urls[i++];
      var anonymous=!retryUrl && /^(https?:)?\/\//i.test(src);
      if(anonymous)img.crossOrigin="anonymous";
      function complete(ok){
        if(finished || current!==img)return;
        release(!ok);
        if(ok){finished=true;rememberArtwork(src);done(img,src);}else next(anonymous?src:null);
      }
      timer=setTimeout(function(){complete(false);},anonymous?Math.min(timeout || 2500,1800):timeout || 2500);
      img.onload=function(){complete(img.naturalWidth>0 && img.naturalHeight>0);};
      img.onerror=function(){complete(false);};
      img.src=src;
    }
    next();
    return cancel;
  }
  function getFeedLogo(identity, language) {
    var key = identity.type + ":" + identity.id + ":" + logoLanguage(language) + ":" + logoLanguage(identity.originalLanguage);
    var cached = feedLogoCache.get(key);
    if (cached && (cached.pending || cached.until > Date.now())) return cached.promise;
    var record = {until:0,pending:true,promise:null};
    record.promise = new Promise(function (resolve) {
      function finish(url, transient) {
        record.pending=false;
        record.until = Date.now() + (transient ? 15000 : url ? 3600000 : 300000);
        resolve(url);
      }
      var tried=new Set();
      function tryCandidates(logos, done) {
        var paths=rankedFeedLogos(logos,language,identity.originalLanguage).slice(0,8);
        var urls=[];
        paths.forEach(function(entry){
          logoImageUrls(entry.file_path).forEach(function(url){if(!tried.has(url)){tried.add(url);urls.push(url);}});
        });
        loadHeroImage(urls,function(img,url){done(url || null);},1500);
      }
      function requestAll() {
        try {
          var url = Lampa.TMDB.api(identity.type + "/" + identity.id + "/images?api_key=" + encodeURIComponent(Lampa.TMDB.key()));
          $.ajax({url:url,dataType:"json",timeout:6000}).done(function(data){
            tryCandidates(data && data.logos,function(url){finish(url,!url && tried.size>0);});
          }).fail(function(){finish(null,true);});
        } catch(error){finish(null,true);}
      }
      if(identity.logos && identity.logos.length) {
        tryCandidates(identity.logos,function(url){if(url)finish(url,false);else requestAll();});
      }else requestAll();
    });
    feedLogoCache.set(key,record);
    if(feedLogoCache.size>200)feedLogoCache.delete(feedLogoCache.keys().next().value);
    return record.promise;
  }
  // Apply the same resolver to the real full screen. The legacy logo add-on
  // may finish its language-only request later; keep the successfully loaded logo.
  var nativeLogoObserver = null, nativeLogoVersion = 0;
  function stopNativeLogo() {
    nativeLogoVersion++;
    if (nativeLogoObserver) nativeLogoObserver.disconnect();
    nativeLogoObserver = null;
  }
  function nativeFullLogo(event) {
    if (event.type !== "complite" || !event.data || !event.data.movie) return;
    stopNativeLogo();
    if (!feedLogosEnabled()) return;
    var card = event.data.movie;
    var identity = feedLogoIdentity({data:card,source:event.object && event.object.source});
    var body = event.body || event.object && event.object.activity && event.object.activity.render();
    var root = body && $(body).find(".full-start-new__title")[0];
    if (!root || !identity) return;
    var version = nativeLogoVersion, title = String(card.title || card.name || ""), logoReady=function(){};
    getFeedLogo(identity,String(Lampa.Storage.get("language","ru") || "ru")).then(function(url) {
      if (!url || version !== nativeLogoVersion || !feedLogosEnabled()) {logoReady();return;}
      var logo = document.createElement("img");
      logo.alt = title; logo.className = "nflx-native-title-logo";
      function apply() {
        if (version !== nativeLogoVersion || !feedLogosEnabled() || !root.isConnected) return;
        if (root.firstChild !== logo || root.childNodes.length !== 1) root.replaceChildren(logo);
      }
      logo.onload = function() {
        if (version !== nativeLogoVersion || !feedLogosEnabled()) {logoReady();return;}
        apply();
        if (typeof MutationObserver === "function") {
          nativeLogoObserver = new MutationObserver(apply);
          nativeLogoObserver.observe(root,{childList:true});
        }
        logoReady();
      };
      logo.onerror=logoReady;
      logo.src = url;
    },logoReady);
  }
  // A crossfade needs only the outgoing and incoming image.
  function trimCatalogArtwork(art,keep){
    var images=Array.from(art.querySelectorAll("img"));
    images.slice(0,Math.max(0,images.length-keep)).forEach(function(image){image.remove();});
  }
  function suspendInactiveCatalogRows(container){
    Array.from(container.querySelectorAll(".nflx-related-scope")).forEach(function(row){
      if(row.nflxCatalogSuspend && !isDesignScreenActive(row))row.nflxCatalogSuspend();
    });
  }
  // TV-first policy: do not infer weakness from screen resolution or UA.
  function lightweightTV(environment){
    environment=environment || {};
    return (Number(environment.deviceMemory)>0 && Number(environment.deviceMemory)<=2) ||
      (Number(environment.hardwareConcurrency)>0 && Number(environment.hardwareConcurrency)<=2);
  }
  function allowCatalogWarm(environment){
    return !lightweightTV(environment) && !(environment && environment.connection && environment.connection.saveData);
  }
  // URL/time only: no retained decoded Image objects in this cache.
  var recentArtwork=new Map(),catalogWarmJob=null;
  function rememberArtwork(url){
    recentArtwork.delete(url);recentArtwork.set(url,Date.now());
    if(recentArtwork.size>120)recentArtwork.delete(recentArtwork.keys().next().value);
  }
  function artworkRecentlyLoaded(url){
    var time=recentArtwork.get(url);
    return time!==undefined && Date.now()-time<120000;
  }
  function stopCatalogWarm(owner){
    var job=catalogWarmJob;
    if(!job || (owner && job.owner!==owner))return;
    catalogWarmJob=null;
    clearTimeout(job.timer);
    if(job.cancel)job.cancel();
  }
  function queueCatalogWarm(owner,url,isCurrent){
    if(!url || artworkRecentlyLoaded(url) || !allowCatalogWarm(typeof navigator==="undefined"?null:navigator))return false;
    stopCatalogWarm();
    var job={owner:owner,timer:null,cancel:null};
    catalogWarmJob=job;
    job.timer=setTimeout(function(){
      if(catalogWarmJob!==job)return;
      if(!isCurrent() || artworkRecentlyLoaded(url)){catalogWarmJob=null;return;}
      job.cancel=loadHeroImage([url],function(){
        if(catalogWarmJob===job)catalogWarmJob=null;
      },2000);
    },800);
    return true;
  }
  function nextCatalogWarmCard(items,current,eligible){
    var index=items.indexOf(current);
    if(index<0)return null;
    // Do not jump across folders or More cards into unrelated results.
    var next=items[index+1];
    return next && eligible(next)?next:null;
  }
