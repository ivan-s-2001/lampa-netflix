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
  // Multi-scale, spatially weighted edge sampling. Black is a real color,
  // not a missing value. Local regions remain distinct instead of averaging
  // unrelated hues across the whole artwork.
  function ambientPatch(pixels,width,height,x,y,rx,ry){
    var sum=[0,0,0],total=0,cx=x*(width-1),cy=y*(height-1);
    rx=Math.max(1,width*rx);ry=Math.max(1,height*ry);
    for(var py=Math.max(0,Math.floor(cy-ry));py<=Math.min(height-1,Math.ceil(cy+ry));py++){
      for(var px=Math.max(0,Math.floor(cx-rx));px<=Math.min(width-1,Math.ceil(cx+rx));px++){
        var i=(py*width+px)*4,alpha=pixels[i+3]/255;
        if(!alpha)continue;
        var dx=(px-cx)/rx,dy=(py-cy)/ry;
        if(Math.abs(dx)>1 || Math.abs(dy)>1)continue;
        var weight=alpha*Math.exp(-2*(dx*dx+dy*dy));
        for(var c=0;c<3;c++)sum[c]+=pixels[i+c]*weight;
        total+=weight;
      }
    }
    return total?sum.map(function(v){return v/total;}):[0,0,0];
  }
  function ambientMix(a,b,t){return a.map(function(v,i){return v*(1-t)+b[i]*t;});}
  function ambientTone(rgb,max){
    var peak=Math.max.apply(Math,rgb);
    if(peak<=0)return [0,0,0];
    // Preserve channel ratios. Lift shadow detail gently, cap bright scenes.
    // Exact black remains exact black.
    var target=Math.min(max,peak*.88+Math.sqrt(peak)*2.1);
    return rgb.map(function(v){return Math.round(v*target/peak);});
  }
  function ambientEdgeSample(pixels,width,height,x,y,edge){
    var near=ambientPatch(pixels,width,height,x,y,.095,.105);
    var inside=ambientPatch(pixels,width,height,edge==="left"?.24:x,edge==="bottom"?.76:y,.145,.16);
    return ambientMix(near,inside,.30);
  }
  function darkArtworkPalette(pixels,width,height){
    width=width || Math.max(1,Math.floor(pixels.length/4));height=height || 1;
    var points=[.06,.27,.50,.73,.94];
    var leftRaw=points.map(function(y){return ambientEdgeSample(pixels,width,height,.07,y,"left");});
    var bottomRaw=points.map(function(x){return ambientEdgeSample(pixels,width,height,x,.93,"bottom");});
    // Tone-map the raw surface once, not the already darkened edge colors.
    var sum=[0,0,0];
    bottomRaw.forEach(function(p){for(var i=0;i<3;i++)sum[i]+=p[i]*.14;});
    leftRaw.forEach(function(p){for(var i=0;i<3;i++)sum[i]+=p[i]*.06;});
    var base=ambientTone(sum,108);
    base.left=leftRaw.map(function(p){return ambientTone(p,145);});
    base.bottom=bottomRaw.map(function(p){return ambientTone(p,145);});
    return base;
  }
  function ambientEdgeGradient(colors,strength,direction,tail){
    var values=colors.map(function(c,i){return "rgb("+ambientRGB(c,strength)+") "+(i*100/(colors.length-1)).toFixed(2)+"%";});
    if(tail){values=colors.slice(0,-1).map(function(c,i){return "rgb("+ambientRGB(c,strength)+") "+(i*82/(colors.length-1)).toFixed(2)+"%";});values.push("rgb("+ambientRGB(colors[colors.length-1],strength)+") 82%","rgb("+ambientRGB(tail,strength)+") 100%");}
    return "linear-gradient("+direction+","+values.join(",")+")";
  }
  function ambientRGB(palette,strength){
    // Perceptual intensity: 50% is a visibly tinted midpoint.
    var gain=Math.sqrt(Math.max(0,Math.min(1,strength)));
    return palette.map(function(channel){return Math.round(channel*gain);}).join(",");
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
  // A URL is not sufficient: the same image is cropped differently on
  // a portrait screen, a wide catalog and a full detail page.
  function ambientCrop(sw,sh,width,height,fit,position){
    if(!(sw>0 && sh>0))return null;
    if(fit!=="cover" || !(width>0 && height>0))return [0,0,sw,sh];
    var scale=Math.max(width/sw,height/sh),cw=Math.min(sw,width/scale),ch=Math.min(sh,height/scale);
    var parts=String(position || "50% 50%").trim().split(/\s+/);
    if(parts.length===1){if(/^(top|bottom)$/.test(parts[0]))parts=["50%",parts[0]];else parts.push("50%");}
    if(/^(top|bottom)$/.test(parts[0]) || /^(left|right)$/.test(parts[1]))parts.reverse();
    function offset(value){if(value==="right" || value==="bottom")return 1;if(value==="left" || value==="top")return 0;if(value==="center")return .5;var n=parseFloat(value);return Number.isFinite(n) && /%$/.test(value)?Math.max(0,Math.min(1,n/100)):.5;}
    return [(sw-cw)*offset(parts[0]),(sh-ch)*offset(parts[1]),cw,ch];
  }
  function artworkCrop(image){
    if(!image)return null;
    var sw=image.naturalWidth || image.width,sh=image.naturalHeight || image.height;
    var rect=image.getBoundingClientRect && image.getBoundingClientRect();
    var style=rect && rect.width>0 && rect.height>0 && typeof getComputedStyle==="function"?getComputedStyle(image):null;
    return ambientCrop(sw,sh,rect && rect.width,rect && rect.height,style && style.objectFit,style && style.objectPosition);
  }
  function ambientCropKey(url,crop){
    if(!url)return "";
    return url+"|"+(crop?crop.map(function(v){return Math.round(v/4)*4;}).join(":"):"natural");
  }
  function readArtworkPalette(image,crop){
    try{
      var canvas=document.createElement("canvas");canvas.width=72;canvas.height=48;
      var context=canvas.getContext("2d");if(!context)return null;
      crop=crop || artworkCrop(image);
      if(crop)context.drawImage(image,crop[0],crop[1],crop[2],crop[3],0,0,72,48);
      else context.drawImage(image,0,0,72,48);
      return darkArtworkPalette(context.getImageData(0,0,72,48).data,72,48);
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
    var record=cachedAmbient(state.key);
    function apply(palette){
      if(ambientStates.get(scope)!==state)return;
      state.pending=false;state.palette=palette || null;state.retryAfter=palette?0:Date.now()+60000;publishAmbient(scope,state);
    }
    if(record && record.palette){apply(record.palette);return;}
    var palette=readArtworkPalette(state.image,state.crop);
    if(palette){rememberAmbient(state.key,palette);apply(palette);return;}
    if(record){apply(null);return;}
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
      image.removeAttribute("src");rememberAmbient(state.key,palette);apply(palette);
    }
    image.crossOrigin="anonymous";
    image.onload=function(){finish(readArtworkPalette(image,state.crop));};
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
    var url=image && (image.currentSrc || image.src) || "",crop=artworkCrop(image),key=ambientCropKey(url,crop),state=ambientStates.get(scope);
    if(!state || state.key!==key){
      if(state && state.retryTimer)clearTimeout(state.retryTimer);
      state={url:url,key:key,crop:crop,image:image,palette:null,pending:false,retryAfter:0,retryTimer:null};
      ambientStates.set(scope,state);
    }else {state.image=image;state.crop=crop;}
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
    if(state){setAmbientArtwork(owner,state.image,false,state.localOnly);}
    else {var meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.setAttribute("content","#000000");}
  }
  function refreshAmbientSettings(event){
    var key=event && (event.name || event.key);
    if(key && key!=="netflix_background_mode" && key!=="netflix_background_strength")return;
    if(typeof document==="undefined")return;
    Array.from(document.querySelectorAll(".nflx-palette-scope")).forEach(function(scope){
      var state=ambientStates.get(scope);
      if(state){publishAmbient(scope,state);if(isDesignScreenActive(scope))sampleAmbient(scope,state);}
    });
    syncActiveAmbient();
  }
  var ambientResizeTimer=null;
  function refreshAmbientGeometry(){
    clearTimeout(ambientResizeTimer);
    ambientResizeTimer=setTimeout(function(){
      ambientResizeTimer=null;
      Array.from(document.querySelectorAll(".activity--active .nflx-palette-scope,.activity--active.nflx-palette-scope")).forEach(function(scope){
        var state=ambientStates.get(scope);
        if(state && state.image)setAmbientArtwork(scope,state.image,false,state.localOnly);
      });
    },120);
  }
