  // Generate scoped related-title selectors from the same catalog rules.
  // Derive responsive rules as well as base rules from the actual catalog.
  // One responsive token sheet. Screen scopes consume the same geometry;
  // layout-specific dimensions remain on the component that owns them.
  function designSystemTokens(){
    return [
      "body.nflx-unified-shell {--nflx-dp:"+designScaleCss()+";--nflx-catalog-dp:var(--nflx-dp);--nflx-detail-dp:var(--nflx-dp);--nflx-page-dp:var(--nflx-dp);--nflx-reader-dp:var(--nflx-dp);--nflx-feed-dp:var(--nflx-dp);--nflx-screen-inset:calc(52 * var(--nflx-dp));--nflx-poster-width:calc(126 * .84 * 1.08 * var(--nflx-dp));--nflx-wide-width:calc(126 * 1.24 * 1.34 * var(--nflx-dp));--nflx-poster-radius:calc(12 * var(--nflx-dp));--nflx-card-gap:calc(12 * var(--nflx-dp));--nflx-row-gap:calc(24 * var(--nflx-dp));--nflx-focus-width:calc(2 * var(--nflx-dp));--nflx-header-gap:calc(4 * var(--nflx-dp));--nflx-logo-max:calc(100 * var(--nflx-dp));--nflx-meta-size:calc(12 * var(--nflx-dp));--nflx-color-bg:#000;--nflx-color-text:#fff;--nflx-color-muted:#b3b3b3;--nflx-color-surface:#191919;--nflx-color-raised:#292929;--nflx-color-selected:#fff;--nflx-color-on-selected:#111;--nflx-detail-dim:rgba(0,0,0,.90);--nflx-layer-art:0;--nflx-layer-scrim:1;--nflx-layer-content:2;--nflx-layer-control:3;--nflx-layer-underlay:-1;--nflx-layer-header:15;--nflx-chip-radius:calc(24 * var(--nflx-dp));--nflx-chip-height:calc(38 * var(--nflx-dp));--nflx-chip-padding:calc(8 * var(--nflx-dp)) calc(14 * var(--nflx-dp))}",
      designMedia.phone+"{body.nflx-unified-shell {--nflx-dp:1px;--nflx-screen-inset:16px;--nflx-poster-width:clamp(112px,32vw,160px);--nflx-wide-width:clamp(170px,55vw,250px);--nflx-poster-radius:8px;--nflx-logo-max:80px;--nflx-meta-size:13px;--nflx-chip-height:44px}}",
      designMedia.landscape+"{body.nflx-unified-shell {--nflx-dp:1px;--nflx-screen-inset:16px;--nflx-poster-width:112px;--nflx-wide-width:200px;--nflx-logo-max:58px;--nflx-poster-radius:8px}}"
    ];
  }
  // Shared control states. Use native selectors instead of inserting another
  // component or replacing its event handlers. Selection and focus are distinct.
  function designSystemPrimitives(){
    var controls=[
      "body.nflx--catalog .nflx-library-overview .nflx-library-registers .register--line",
      "body.nflx--catalog .nflx-friend-screen .navigation-tabs__button",
      "body.nflx--catalog .nflx-friend-screen .friend-profile__registers .register",
      "body.nflx-unified-shell .nflx-torrent-screen .torrent-filter .simple-button"
    ];
    var selected=[controls[0]+".nflx-library-selected",controls[1]+".active",controls[2]+".active"];
    var focus=controls.reduce(function(list,selector){return list.concat(selector+".focus",selector+".hover");},[]);
    return [
      controls.join(",")+" {box-sizing:border-box;min-height:var(--nflx-chip-height);padding:var(--nflx-chip-padding);border-radius:var(--nflx-chip-radius);background:var(--nflx-color-raised);color:var(--nflx-color-text);font-size:var(--nflx-meta-size)}",
      focus.join(",")+" {outline:var(--nflx-focus-width) solid var(--nflx-color-selected);outline-offset:2px}",
      selected.join(",")+" {background:var(--nflx-color-selected);color:var(--nflx-color-on-selected)}",
      controls[3]+".focus,"+controls[3]+".hover {background:var(--nflx-color-selected)!important;color:var(--nflx-color-on-selected)}",
      designMedia.phone+"{body.nflx--catalog-grid {--nflx-screen-inset:16px;--nflx-poster-width:clamp(112px,32vw,160px)}}",
      designMedia.landscape+"{body.nflx--catalog-grid {--nflx-screen-inset:16px;--nflx-poster-width:112px}}"
    ];
  }
  function catalogScopedStyles(rules) {
    var related="body.nflx--detail .nflx-native-root .nflx-related-scope";
    var person="body.nflx-unified-shell .nflx-person-screen";
    var season="body.nflx-unified-shell .nflx-season-screen";
    var torrent="body.nflx-unified-shell .nflx-torrent-screen";
    var prefix="body.nflx--catalog ";
    var groups={related:[],person:[],explorer:[]};
    function scoped(rule,scope,scene,rail){
      return rule.split(prefix+".nflx-catalog-scene").join(scene || scope+" .nflx-catalog-scene")
        .split(prefix+".nflx-uniform-rail").join(rail || scope+" .nflx-uniform-rail")
        .split(prefix).join(scope+" ");
    }
    function variants(rule){
      if(rule.indexOf(prefix)!==0 || rule.indexOf(prefix+"{")===0 || rule.indexOf(".nflx-catalog-preparing")>=0)return {};
      var hero=/\.nflx-catalog-hero(?:\b|__)|\.nflx-catalog-scene\b/.test(rule);
      var rail=/\.nflx-uniform-rail\b|\.card \.card__|\.card\.focus|\.card\.hover/.test(rule);
      var adjacent=rule.indexOf(" + .scroll")>=0;
      var out={};
      if((hero || rail) && (rule.indexOf(".nflx-catalog-scene")<0 || rule.indexOf(".nflx-catalog-scene > .nflx-catalog-hero__art")>=0)){
        out.related=scoped(rule,related,related,related+".nflx-uniform-rail");
      }
      if(!adjacent && rule.indexOf(".items-line__more")<0 && /\.items-line__|\.nflx-uniform-rail\b|\.card(?:\b|__)|\.nflx-catalog-hero(?:\b|__)|\.nflx-catalog-scene\b/.test(rule)){
        out.person=scoped(rule,person,person+" .nflx-person-credits");
      }
      if(hero && !adjacent){
        var at=rule.indexOf("{"),selector=rule.slice(0,at),declarations=rule.slice(at);
        // Share the declarations; do not generate a second complete CSS rule.
        out.explorer=selector.split(prefix).join(season+" ")+","+selector.split(prefix).join(torrent+" ")+declarations;
      }
      return out;
    }
    rules.forEach(function(rule){
      if(rule.indexOf("@media")===0 && rule.endsWith("}")){
        var at=rule.indexOf("{"),inner=rule.slice(at+1,-1),variantsByScope={related:[],person:[],explorer:[]};
        (inner.match(/[^{}]+\{[^{}]*\}/g)||[]).forEach(function(part){var v=variants(part);Object.keys(v).forEach(function(key){variantsByScope[key].push(v[key]);});});
        Object.keys(groups).forEach(function(key){if(variantsByScope[key].length)groups[key].push(rule.slice(0,at+1)+variantsByScope[key].join("")+"}");});
      }else{
        var v=variants(rule);Object.keys(v).forEach(function(key){groups[key].push(v[key]);});
      }
    });
    function insert(marker,styles,remove){var at=rules.indexOf(marker);if(at>=0)rules.splice.apply(rules,[at,remove?1:0].concat(styles));}
    insert("/* NFLX_NATIVE_SEASON_SCREEN */",groups.explorer,false);
    insert("/* NFLX_NATIVE_PERSON_SCREEN */",groups.person,false);
    insert("/* NFLX_SHARED_CATALOG_SCOPE */",groups.related,true);
    return designSystemTokens().concat(rules,designSystemPrimitives());
  }
