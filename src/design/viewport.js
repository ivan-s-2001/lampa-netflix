  // Nuvio Modern Home: top-end aligned crop viewport.
  // A fractional line is never a valid visible description.
  // Scale against a 960x540 logical TV viewport, preserving proportions
  // on 1080p, 1440p and 2160p without multiplying CSS pixels by devicePixelRatio.
  function catalogLogicalScale(width,height) {
    if (width <= designMetrics.phoneWidth || (width <= designMetrics.landscapeWidth && height <= designMetrics.landscapeHeight && width > height)) return 1;
    return Math.max(designMetrics.minScale,Math.min(width / designMetrics.logicalWidth,height / designMetrics.logicalHeight));
  }
  // Reserve metadata before allocating space to decorative title artwork.
  // Measure the stationary viewport once, not the translated scroll body.
  function designViewport(width,height,headHeight,navHeight){
    var landscape=designNavigationIsSide(width,height);
    return {width:width,height:height,dp:catalogLogicalScale(width,height),available:Math.max(1,height-Math.max(0,headHeight||0)-(landscape?0:Math.max(0,navHeight||0))),bottom:landscape?0:Math.max(0,navHeight||0)};
  }
  function measureDesignViewport(){
    var head=document.querySelector(".head"),nav=document.querySelector(".navigation-bar");
    return designViewport(window.innerWidth,window.innerHeight,head?head.getBoundingClientRect().height:0,nav?nav.getBoundingClientRect().height:0);
  }
  function fitPinnedCatalogHero(scene){
    var hero=scene && scene.querySelector(".nflx-catalog-hero");
    if(!hero || !scene.isConnected)return false;
    var view=measureDesignViewport(),inset=Math.max(0,scene.getBoundingClientRect().top);
    scene.style.setProperty("--nflx-catalog-available",view.available+"px");
    scene.style.setProperty("--nflx-catalog-screen-height",view.height+"px");
    scene.style.setProperty("--nflx-catalog-top-inset",inset+"px");
    hero.style.maxHeight=catalogHeroHeightLimit(view.available,view.height,view.dp)+"px";
    var height=hero.getBoundingClientRect().height;
    if(height>0){
      var boundary=inset+height,mediaHeight=Math.ceil(boundary+38*view.dp);
      scene.style.setProperty("--nflx-catalog-art-height",mediaHeight+"px");
      scene.style.setProperty("--nflx-art-fade",catalogBackdropFade(boundary,mediaHeight,view.dp).gradient);
    }
    return true;
  }
  function catalogHeroHeightLimit(available, screenHeight, dp) {
    available=Math.max(1,available);
    // Leave room for the actual catalog, even after importing verbose addons.
    return Math.max(1,Math.floor(Math.min(available*.68,Math.max(screenHeight*.52,available*.60),available-Math.min(104*dp,available*.30))));
  }
  function catalogLogoBudget(height, other, preferred, reserve) {
    return Math.max(0,Math.min(preferred,Math.floor(height-other-reserve-2)));
  }
  function catalogWholeLines(remaining, lineHeight, maxLines) {
    if (!isFinite(remaining) || !isFinite(lineHeight) || lineHeight <= 0) return 0;
    return Math.max(0,Math.min(maxLines,Math.floor((remaining - 1) / lineHeight)));
  }
  // Smooth first derivative at both ends; a fully black tail eliminates
  // fractional-pixel edges at the artwork/rows boundary.
  function catalogBackdropFade(boundary,mediaHeight,dp) {
    var end = Math.max(1,Math.min(mediaHeight-2, boundary+20*dp));
    var start = Math.max(0,Math.min(end-1,boundary-72*dp,mediaHeight*.70));
    var stops = ["rgba(0,0,0,0) 0px","rgba(0,0,0,0) "+start.toFixed(3)+"px"];
    for (var i=1;i<=16;i++) {
      var t=i/16, alpha=t*t*(3-2*t);
      stops.push("rgba(0,0,0,"+alpha.toFixed(5)+") "+(start+(end-start)*t).toFixed(3)+"px");
    }
    stops.push("#000 100%");
    return {start:start,end:end,gradient:"linear-gradient(to bottom,"+stops.join(",")+")"};
  }
