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
  // Sample local edge patches, never the global image average. The median
  // luminance rejects isolated bright pixels without discarding real highlights.
  function ambientPatch(pixels,width,height,x,y){
    var samples=[],rx=Math.max(1,Math.round(width*.075)),ry=Math.max(1,Math.round(height*.075));
    var cx=Math.round(x*(width-1)),cy=Math.round(y*(height-1));
    for(var py=Math.max(0,cy-ry);py<=Math.min(height-1,cy+ry);py++){
      for(var px=Math.max(0,cx-rx);px<=Math.min(width-1,cx+rx);px++){
        var i=(py*width+px)*4;
        if(pixels[i+3]<128)continue;
        var r=pixels[i],g=pixels[i+1],b=pixels[i+2];
        samples.push({rgb:[r,g,b],light:.2126*r+.7152*g+.0722*b});
      }
    }
    if(!samples.length)return [0,0,0];
    samples.sort(function(a,b){return a.light-b.light;});
    var trim=Math.floor(samples.length*.15),selected=samples.slice(trim,samples.length-trim),sum=[0,0,0];
    selected.forEach(function(p){for(var i=0;i<3;i++)sum[i]+=p.rgb[i];});
    return sum.map(function(v){return v/selected.length;});
  }
  function ambientTone(rgb,max){
    var peak=Math.max.apply(Math,rgb);
    if(peak<=0)return [0,0,0];
    // Preserve RGB proportions and local brightness rather than force a hue.
    var factor=Math.min(.76,max/peak);
    return rgb.map(function(v){return Math.round(v*factor);});
  }
  function darkArtworkPalette(pixels,width,height){
    width=width || Math.max(1,Math.floor(pixels.length/4));height=height || 1;
    var left=[.06,.27,.50,.73,.94].map(function(y){return ambientTone(ambientPatch(pixels,width,height,.06,y),120);});
    var bottom=[.06,.27,.50,.73,.94].map(function(x){return ambientTone(ambientPatch(pixels,width,height,x,.94),120);});
    var base=ambientTone(bottom[0].map(function(v,i){return (v+bottom[2][i]+bottom[4][i])/3;}),82);
    // The full edge arrays travel with the base color through the cache.
    // Keep an RGB array for the existing ambient consumers.
    base.left=left;base.bottom=bottom;
    return base;
  }
  function ambientEdgeGradient(colors,strength,direction,tail){
    var values=colors.map(function(c,i){return "rgb("+ambientRGB(c,strength)+") "+(i*100/(colors.length-1)).toFixed(2)+"%";});
    if(tail){values=colors.slice(0,-1).map(function(c,i){return "rgb("+ambientRGB(c,strength)+") "+(i*82/(colors.length-1)).toFixed(2)+"%";});values.push("rgb("+ambientRGB(colors[colors.length-1],strength)+") 82%","rgb("+ambientRGB(tail,strength)+") 100%");}
    return "linear-gradient("+direction+","+values.join(",")+")";
  }
  function ambientRGB(palette,strength){
    return palette.map(function(channel){return Math.round(channel*strength);}).join(",");
  }
  function writeAmbient(scope,palette){
    if(!scope || !scope.style)return;
    var strength=ambientSettings(),rgb=ambientRGB(palette,strength);
    var left=palette.left || [palette,palette,palette,palette,palette],bottom=palette.bottom || left;
    setDesignStyle(scope,"--nflx-edge-left",ambientEdgeGradient(left,strength,"to bottom",palette));
    setDesignStyle(scope,"--nflx-edge-bottom",ambientEdgeGradient(bottom,strength,"to right"));
    setDesignStyle(scope,"--nflx-edge-left-rgb",ambientRGB(left[2],strength));
    setDesignStyle(scope,"--nflx-edge-bottom-rgb",ambientRGB(bottom[2],strength));
    setDesignStyle(scope,"--nflx-ambient-rgb",rgb);
    setDesignStyle(scope,"--nflx-color-bg","rgb("+rgb+")");
    setDesignStyle(scope,"--nflx-detail-dim","rgba("+rgb+",.90)");
  }
  function publishAmbient(scope,state){
    writeAmbient(scope,state.palette || ambientNeutral);
    var activity=scope.closest && scope.closest(".activity");
    if(!state.localOnly && activity && activity.nflxAmbientOwner===scope && activity.classList.contains("activity--active")){
      writeAmbient(document.body,state.palette || ambientNeutral);
      var meta=document.querySelector('meta[name="theme-color"]');if(meta){var rgb=ambientRGB(state.palette || ambientNeutral,ambientSettings()).split(",");meta.setAttribute("content","#"+rgb.map(function(v){return ("0"+Number(v).toString(16)).slice(-2);}).join(""));}
    }
  }
  function readArtworkPalette(image){
    try{
      var canvas=document.createElement("canvas");canvas.width=48;canvas.height=32;
      var context=canvas.getContext("2d");
      if(!context)return null;
      // Match the visible cover crop for artwork already mounted in the hero.
      var sw=image.naturalWidth || image.width,sh=image.naturalHeight || image.height;
      var rect=image.getBoundingClientRect && image.getBoundingClientRect(),sx=0,sy=0;
      if(sw && sh && rect && rect.width>0 && rect.height>0){
        var style=typeof getComputedStyle==="function"?getComputedStyle(image):null;
        if(style && style.objectFit==="cover"){
          var scale=Math.max(rect.width/sw,rect.height/sh),cw=rect.width/scale,ch=rect.height/scale;
          var position=String(style.objectPosition || "50% 50%").split(/\s+/);
          function offset(value){return value==="right" || value==="bottom"?1:value==="left" || value==="top"?0:parseFloat(value)/100 || 0;}
          sx=(sw-cw)*offset(position[0]);sy=(sh-ch)*offset(position[1] || "50%");
          sw=cw;sh=ch;
        }
      }
      if(sw && sh)context.drawImage(image,sx,sy,sw,sh,0,0,48,32);
      else context.drawImage(image,0,0,48,32);
      return darkArtworkPalette(context.getImageData(0,0,48,32).data,48,32);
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
  function setAmbientArtwork(scope,image,isPoster,localOnly){
    if(!scope)return;
    image=ambientHeroImage(image,isPoster);
    var url=image && (image.currentSrc || image.src) || "",state=ambientStates.get(scope);
    if(!state || state.url!==url){
      if(state && state.retryTimer)clearTimeout(state.retryTimer);
      state={url:url,image:image,palette:null,pending:false,retryAfter:0,retryTimer:null};
      ambientStates.set(scope,state);
    }else state.image=image;
    state.localOnly=!!localOnly;
    scope.classList.add("nflx-palette-scope");
    scope.classList.toggle("nflx-palette-local",state.localOnly);
    var activity=scope.closest && scope.closest(".activity");
    if(activity && !state.localOnly)activity.nflxAmbientOwner=scope;
    sampleAmbient(scope,state);publishAmbient(scope,state);
    if(typeof requestAnimationFrame==="function" && !isDesignScreenActive(scope))requestAnimationFrame(function(){if(ambientStates.get(scope)===state && isDesignScreenActive(scope)){sampleAmbient(scope,state);publishAmbient(scope,state);}});
  }
  function syncActiveAmbient(){
    if(!document.body)return;
    var activity=document.querySelector(".activity.activity--active"),owner=activity && activity.nflxAmbientOwner;
    if(activity && (!owner || !activity.contains(owner))){
      owner=activity.classList.contains("nflx-palette-scope") && !activity.classList.contains("nflx-palette-local")?activity:activity.querySelector(".nflx-palette-scope:not(.nflx-palette-local)");
      activity.nflxAmbientOwner=owner;
    }
    var state=owner && ambientStates.get(owner);
    if(state && state.localOnly)state=null;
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
