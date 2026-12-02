  // One source of truth for the native DOM layout and its CSS media queries.
  // Preserve Lampa's native navigation reservation; TV scale is resolution-based.
  var designMetrics = {
    logicalWidth: 960, logicalHeight: 540, minScale: .85,
    navigationSideHeight: 768
  };
  function designScaleCss(){
    function decimal(value){return String(value).replace(/^0\./,".");}
    return "max("+decimal(designMetrics.minScale)+"px,min("+decimal((100/designMetrics.logicalWidth).toFixed(9))+"vw,"+decimal((100/designMetrics.logicalHeight).toFixed(9))+"vh))";
  }
  function designNavigationIsSide(width,height){
    return width>height && height<designMetrics.navigationSideHeight;
  }
