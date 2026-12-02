  // One source of truth for the native DOM layout and its CSS media queries.
  // The navigation breakpoint is Lampa's own contract, not the phone scale.
  var designMetrics = {
    logicalWidth: 960, logicalHeight: 540, minScale: .85,
    phoneWidth: 760, landscapeWidth: 1000, landscapeHeight: 500,
    navigationSideHeight: 768
  };
  var designMedia = {
    phone: "@media(max-width:"+designMetrics.phoneWidth+"px)",
    landscape: "@media(max-height:"+designMetrics.landscapeHeight+"px) and (orientation:landscape) and (max-width:"+designMetrics.landscapeWidth+"px)"
  };
  function designScaleCss(){
    function decimal(value){return String(value).replace(/^0\./,".");}
    return "max("+decimal(designMetrics.minScale)+"px,min("+decimal((100/designMetrics.logicalWidth).toFixed(9))+"vw,"+decimal((100/designMetrics.logicalHeight).toFixed(9))+"vh))";
  }
  function designNavigationIsSide(width,height){
    return width>height && height<designMetrics.navigationSideHeight;
  }
