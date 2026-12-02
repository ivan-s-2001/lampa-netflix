  // A dark, visible color projection of the actual hero artwork.
  var ambientNeutral=[0,0,0],ambientCache=new Map(),ambientStates=new WeakMap(),ambientJobs=0;
  function ambientStrength(mode,value){
    if(mode!=="artwork")return 0;
    var n=Number(value);
    return Number.isFinite(n)?Math.max(0,Math.min(100,n))/100:.5;
  }
  function ambientSettings(){
    return ambientStrength(String(Lampa.Storage.get("netflix_background_mode","artwork")),Lampa.Storage.get("netflix_background_strength","50"));
  }
  function darkArtworkPalette(pixels){
    var r=0,g=0,b=0,total=0;
    for(var i=0;i+3<pixels.length;i+=4){
      if(pixels[i+3]<128)continue;
      var hi=Math.max(pixels[i],pixels[i+1],pixels[i+2]),lo=Math.min(pixels[i],pixels[i+1],pixels[i+2]);
      if(hi<12)continue;
      var saturation=(hi-lo)/Math.max(hi,1);
      var weight=.12+2*saturation*saturation;
      r+=pixels[i]*weight;g+=pixels[i+1]*weight;b+=pixels[i+2]*weight;total+=weight;
    }
    if(!total)return ambientNeutral;
    var rgb=[r/total,g/total,b/total],peak=Math.max.apply(Math,rgb);
    var factor=Math.min(.60,100/Math.max(peak,1));
    return rgb.map(function(channel){return Math.round(channel*factor);});
  }
  function ambientRGB(palette,strength){
    return palette.map(function(channel){return Math.round(channel*strength);}).join(",");
  }
  function writeAmbient(scope,palette){
    if(!scope || !scope.style)return;
    var rgb=ambientRGB(palette,ambientSettings());
    setDesignStyle(scope,"--nflx-ambient-rgb",rgb);
    setDesignStyle(scope,"--nflx-color-bg","rgb("+rgb+")");
    setDesignStyle(scope,"--nflx-detail-dim","rgba("+rgb+",.90)");
  }
  function publishAmbient(scope,state){
    writeAmbient(scope,state.palette || ambientNeutral);
    var activity=scope.closest && scope.closest(".activity");
    if(activity && activity.nflxAmbientOwner===scope && activity.classList.contains("activity--active"))
      writeAmbient(document.body,state.palette || ambientNeutral);
  }
  function readArtworkPalette(image){
    try{
      var canvas=document.createElement("canvas");canvas.width=canvas.height=24;
      var context=canvas.getContext("2d");
      if(!context)return null;
      context.drawImage(image,0,0,24,24);
      return darkArtworkPalette(context.getImageData(0,0,24,24).data);
    }catch(error){return null;}
  }
  function cachedAmbient(url){
    var record=ambientCache.get(url);
    if(!record || record.until<=Date.now()){ambientCache.delete(url);return null;}
    return record;
  }
  function rememberAmbient(url,palette){
    if(!url)return;
    ambientCache.delete(url);
    ambientCache.set(url,{palette:palette,until:Date.now()+(palette?3600000:60000)});
    if(ambientCache.size>160)ambientCache.delete(ambientCache.keys().next().value);
  }
  function sampleAmbient(scope,state){
    if(!ambientSettings() || !state.image || !state.url || state.pending || state.palette || (state.retryAfter || 0)>Date.now())return;
    var record=cachedAmbient(state.url);
    function apply(palette){
      if(ambientStates.get(scope)!==state)return;
      state.pending=false;state.palette=palette || null;state.retryAfter=palette?0:Date.now()+60000;publishAmbient(scope,state);
    }
    if(record){apply(record.palette);return;}
    var palette=readArtworkPalette(state.image);
    if(palette){rememberAmbient(state.url,palette);apply(palette);return;}
    // Do not change the original image's CORS mode. At most two short
    // anonymous sampling attempts may be in flight, with a black fallback.
    if(!isDesignScreenActive(scope) || ambientJobs>=2){
      if(!state.retryTimer){state.retryTimer=setTimeout(function(){state.retryTimer=null;if(ambientStates.get(scope)===state && isDesignScreenActive(scope))sampleAmbient(scope,state);},180);}
      return;
    }
    ambientJobs++;state.pending=true;
    var image=document.createElement("img"),finished=false,timer=null;
    function finish(palette){
      if(finished)return;
      finished=true;ambientJobs--;clearTimeout(timer);image.onload=image.onerror=null;
      image.removeAttribute("src");rememberAmbient(state.url,palette);apply(palette);
    }
    image.crossOrigin="anonymous";
    image.onload=function(){finish(readArtworkPalette(image));};
    image.onerror=function(){finish(null);};
    timer=setTimeout(function(){finish(null);},2500);
    image.src=state.url;
  }
  function ambientHeroImage(image,isPoster){
    return image && !isPoster ? image : null;
  }
  function setAmbientArtwork(scope,image,isPoster){
    if(!scope)return;
    image=ambientHeroImage(image,isPoster);
    var url=image && (image.currentSrc || image.src) || "",state=ambientStates.get(scope);
    if(!state || state.url!==url){
      if(state && state.retryTimer)clearTimeout(state.retryTimer);
      state={url:url,image:image,palette:null,pending:false,retryAfter:0,retryTimer:null};
      ambientStates.set(scope,state);
    }else state.image=image;
    scope.classList.add("nflx-palette-scope");
    var activity=scope.closest && scope.closest(".activity");
    if(activity)activity.nflxAmbientOwner=scope;
    sampleAmbient(scope,state);publishAmbient(scope,state);
    if(typeof requestAnimationFrame==="function" && !isDesignScreenActive(scope))requestAnimationFrame(function(){if(ambientStates.get(scope)===state && isDesignScreenActive(scope)){sampleAmbient(scope,state);publishAmbient(scope,state);}});
  }
  function syncActiveAmbient(){
    if(!document.body)return;
    var activity=document.querySelector(".activity.activity--active"),owner=activity && activity.nflxAmbientOwner;
    if(activity && (!owner || !activity.contains(owner))){
      owner=activity.classList.contains("nflx-palette-scope")?activity:activity.querySelector(".nflx-palette-scope");
      activity.nflxAmbientOwner=owner;
    }
    var state=owner && ambientStates.get(owner);
    writeAmbient(document.body,state && state.palette || ambientNeutral);
    if(state){publishAmbient(owner,state);sampleAmbient(owner,state);}
  }
  function refreshAmbientSettings(event){
    var key=event && (event.name || event.key);
    if(key && key!=="netflix_background_mode" && key!=="netflix_background_strength")return;
    if(typeof document==="undefined")return;
    Array.from(document.querySelectorAll(".nflx-palette-scope")).forEach(function(scope){
      var state=ambientStates.get(scope);
      if(state)publishAmbient(scope,state);
    });
    syncActiveAmbient();
  }
