  // Generate scoped related-title selectors from the same catalog rules.
  // Derive responsive rules as well as base rules from the actual catalog.
  // One responsive token sheet. Screen scopes consume the same geometry;
  // layout-specific dimensions remain on the component that owns them.
  function designSystemTokens(){
    return [
      "body.nflx-unified-shell {--nflx-dp:"+designScaleCss()+";--nflx-catalog-dp:var(--nflx-dp);--nflx-detail-dp:var(--nflx-dp);--nflx-page-dp:var(--nflx-dp);--nflx-reader-dp:var(--nflx-dp);--nflx-feed-dp:var(--nflx-dp);--nflx-space-2:calc(2 * var(--nflx-dp));--nflx-space-4:calc(4 * var(--nflx-dp));--nflx-space-6:calc(6 * var(--nflx-dp));--nflx-space-8:calc(8 * var(--nflx-dp));--nflx-space-12:calc(12 * var(--nflx-dp));--nflx-space-16:calc(16 * var(--nflx-dp));--nflx-space-20:calc(20 * var(--nflx-dp));--nflx-space-24:calc(24 * var(--nflx-dp));--nflx-space-32:calc(32 * var(--nflx-dp));--nflx-space-40:calc(40 * var(--nflx-dp));--nflx-space-48:calc(48 * var(--nflx-dp));--nflx-screen-inset:var(--nflx-space-48);--nflx-radius-small:var(--nflx-space-4);--nflx-radius-control:var(--nflx-space-6);--nflx-radius-panel:var(--nflx-space-8);--nflx-font-caption:calc(11 * var(--nflx-dp));--nflx-font-item:calc(16 * var(--nflx-dp));--nflx-font-subheading:calc(18 * var(--nflx-dp));--nflx-font-stat:calc(24 * var(--nflx-dp));--nflx-leading-heading:1.15;--nflx-leading-meta:1.35;--nflx-leading-body:1.5;--nflx-duration-fast:140ms;--nflx-duration-card:180ms;--nflx-duration-art:400ms;--nflx-easing:cubic-bezier(.4,0,.2,1);--nflx-disabled-opacity:.45;--nflx-action-icon-size:var(--nflx-space-20);--nflx-font-body:calc(14 * var(--nflx-dp));--nflx-font-overview:calc(13 * var(--nflx-dp));--nflx-font-section:calc(24 * var(--nflx-dp));--nflx-font-row:calc(16 * var(--nflx-dp));--nflx-font-hero:calc(26 * var(--nflx-dp));--nflx-font-display:calc(32 * var(--nflx-dp));--nflx-action-height:var(--nflx-space-32);--nflx-action-padding:var(--nflx-space-8) var(--nflx-space-16);--nflx-focus-offset:var(--nflx-space-2);--nflx-poster-width:calc(112 * var(--nflx-dp));--nflx-wide-width:calc(208 * var(--nflx-dp));--nflx-poster-radius:var(--nflx-radius-panel);--nflx-card-gap:var(--nflx-space-12);--nflx-row-gap:var(--nflx-space-24);--nflx-stroke-width:calc(1 * var(--nflx-dp));--nflx-focus-width:calc(2 * var(--nflx-dp));--nflx-header-gap:var(--nflx-space-4);--nflx-heading-icon-size:var(--nflx-space-32);--nflx-heading-icon-radius:var(--nflx-radius-panel);--nflx-logo-max:calc(100 * var(--nflx-dp));--nflx-meta-size:calc(12 * var(--nflx-dp));--nflx-ambient-rgb:0,0,0;--nflx-color-bg:rgb(var(--nflx-ambient-rgb));--nflx-color-text:#fff;--nflx-color-muted:#b3b3b3;--nflx-color-body:#e3e3e3;--nflx-color-subtle:#9b9b9b;--nflx-color-border:rgba(255,255,255,.16);--nflx-color-positive:#b4e8bd;--nflx-color-danger:#ff8a80;--nflx-color-surface:#191919;--nflx-color-raised:#292929;--nflx-color-selected:#fff;--nflx-color-on-selected:#111;--nflx-detail-dim:rgba(var(--nflx-ambient-rgb),.90);--nflx-layer-art:0;--nflx-layer-scrim:1;--nflx-layer-content:2;--nflx-layer-control:3;--nflx-layer-underlay:-1;--nflx-layer-header:15;--nflx-color-control:#242424;--nflx-color-hover:#333;--nflx-color-panel:#171717;--nflx-color-badge:rgba(0,0,0,.78);--nflx-color-quality:#ffe216;--nflx-color-quality-text:#141414;--nflx-color-progress-track:rgba(255,255,255,.22);--nflx-color-progress-fill:var(--nflx-color-selected);--nflx-progress-height:var(--nflx-space-4);--nflx-badge-padding:var(--nflx-space-2) var(--nflx-space-6);--nflx-badge-radius:var(--nflx-radius-small);--nflx-chip-radius:var(--nflx-space-24);--nflx-chip-height:calc(38 * var(--nflx-dp));--nflx-chip-padding:var(--nflx-space-8) var(--nflx-space-16)}"
    ];
  }
  // Explicit native adapters: no DOM wrappers, broad .selector resets or new
  // event handlers. A role owns appearance; each screen still owns its layout.
  function designComponentGroups(){
    var shell="body.nflx-unified-shell ",detail="body.nflx--detail .nflx-native-root ",catalog="body.nflx--catalog ";
    return {
      actions:[shell+".nflx-btn",detail+".nflx-main-detail-hero .full-start-new__buttons > .full-start__button",shell+".nflx-feed .nflx-feed-meta .feed-item__buttons .simple-button",shell+".nflx-person-screen .person-start__bottom .full-start__button"],
      chips:[catalog+".nflx-library-overview .nflx-library-registers .register--line",catalog+".nflx-friend-screen .navigation-tabs__button",catalog+".nflx-friend-screen .friend-profile__registers .register",shell+".nflx-torrent-screen .torrent-filter .simple-button"],
      choices:[shell+".nflx-season-screen .nflx-season-scene .season-info",detail+".nflx-detail-tag-row > .tag-count"],
      rows:[shell+".nflx-season-screen .season-episode",shell+".nflx-torrent-screen .torrent-item",catalog+".nflx-timetable-screen .timetable__item",catalog+".nflx-reader-screen .full-review",catalog+".nflx-friend-screen .friend-feed",detail+".nflx-detail-page--discuss .full-review",detail+".nflx-detail-page--discuss .full-review-add",detail+".nflx-detail-page--persons .full-person",detail+".nflx-detail-group .register",catalog+".nflx-library-screen:not(.nflx-library-overview) .register--line"],
      tiles:[detail+".nflx-detail-page--episodes .full-episode.nflx-episode-tile"],
      links:[shell+".watch-history-days__continue",catalog+".items-line__head .items-line__more"],
      screens:[detail.slice(0,-1),shell+".nflx-feed",shell+".nflx-catalog-scene",shell+".nflx-season-screen",shell+".nflx-torrent-screen",shell+".nflx-person-screen",shell+".nflx-library-screen",catalog+".nflx-company-screen",catalog+".nflx-reader-screen",catalog+".nflx-friend-screen",catalog+".nflx-timetable-screen"],
      selected:[catalog+".nflx-library-overview .nflx-library-registers .register--line.nflx-library-selected",catalog+".nflx-friend-screen .navigation-tabs__button.active",catalog+".nflx-friend-screen .friend-profile__registers .register.active"]
    };
  }
  function designStateSelectors(selectors,states){
    return selectors.reduce(function(list,selector){return list.concat(states.map(function(state){return selector+state;}));},[]).join(",");
  }
  function designSystemPrimitives(){
    var groups=designComponentGroups(),actions=groups.actions,chips=groups.chips,choices=groups.choices,rows=groups.rows;
    var interactive=actions.concat(chips,choices,rows,groups.links,groups.tiles);
    var ring="outline:var(--nflx-focus-width) solid var(--nflx-color-selected);outline-offset:var(--nflx-focus-offset)";
    var rowRing="outline:var(--nflx-focus-width) solid var(--nflx-color-selected);outline-offset:0";
    var selected="background:var(--nflx-color-selected);color:var(--nflx-color-on-selected)";
    return [
      groups.screens.join(",")+" {width:100%;min-width:0;color:var(--nflx-color-text);font-family:Roboto,Arial,sans-serif}",
      interactive.join(",")+" {box-sizing:border-box;transition:background-color var(--nflx-duration-fast) var(--nflx-easing),color var(--nflx-duration-fast) var(--nflx-easing),outline-color var(--nflx-duration-fast) var(--nflx-easing)}",
      actions.join(",")+" {min-height:var(--nflx-action-height);min-width:var(--nflx-action-height);border-radius:var(--nflx-radius-control);max-width:100%;font-weight:600;line-height:var(--nflx-leading-meta)}",
      actions.map(function(selector){return selector+" > svg";}).join(",")+" {flex:none;width:var(--nflx-action-icon-size);height:var(--nflx-action-icon-size)}",
      chips.join(",")+" {min-height:var(--nflx-chip-height);padding:var(--nflx-chip-padding);border-radius:var(--nflx-chip-radius);background:var(--nflx-color-raised);color:var(--nflx-color-text);font-size:var(--nflx-meta-size);line-height:var(--nflx-leading-meta)}",
      choices.join(",")+" {min-height:var(--nflx-action-height);border-radius:var(--nflx-radius-control)}",
      rows.join(",")+" {border-radius:var(--nflx-radius-panel)}",
      designStateSelectors(actions.concat(choices),[".focus",".hover"])+" {"+ring+";"+selected+"}",
      designStateSelectors(choices,[".focus",".hover"])+" {background:var(--nflx-color-selected)!important}",
      designStateSelectors(chips,[".focus",".hover"])+" {"+ring+"}",
      designStateSelectors(groups.links,[".focus",".hover"])+" {"+ring+";color:var(--nflx-color-text)}",
      designStateSelectors(rows,[".focus",".hover"])+" {"+rowRing+";background:var(--nflx-color-raised);color:var(--nflx-color-text)}",
      designStateSelectors(groups.tiles,[".focus",".hover"])+" {"+ring+"}",
      groups.selected.join(",")+" {"+selected+"}",
      chips[3]+".focus,"+chips[3]+".hover {background:var(--nflx-color-selected)!important;color:var(--nflx-color-on-selected)}",
      "@supports selector(:focus-visible) {"+designStateSelectors(actions.concat(choices),[":focus-visible"])+" {"+ring+";"+selected+"}"+designStateSelectors(chips.concat(groups.links,groups.tiles),[":focus-visible"])+" {"+ring+"}"+designStateSelectors(rows,[":focus-visible"])+" {"+rowRing+";background:var(--nflx-color-raised);color:var(--nflx-color-text)}"+designStateSelectors(choices,[":focus-visible"])+" {background:var(--nflx-color-selected)!important}}",
      // Disabled state is last so it wins against hover/focus/selection styling.
      designStateSelectors(interactive,[":disabled","[aria-disabled=true]"])+" {opacity:var(--nflx-disabled-opacity);outline-color:transparent;cursor:default}",
      designStateSelectors(interactive,["[hidden]"])+" {display:none!important}"
    ];
  }
  // Split lists without splitting commas inside functions or attributes.
  function splitCatalogSelectors(value){
    var out=[],start=0,depth=0,quote="",escaped=false;
    for(var i=0;i<value.length;i++){
      var ch=value[i];
      if(escaped){escaped=false;continue;}
      if(ch==="\\"){escaped=true;continue;}
      if(quote){if(ch===quote)quote="";continue;}
      if(ch==="'" || ch==='"'){quote=ch;continue;}
      if(ch==="(" || ch==="[")depth++;
      else if(ch===")" || ch==="]")depth--;
      else if(ch==="," && depth===0){out.push(value.slice(start,i).trim());start=i+1;}
    }
    out.push(value.slice(start).trim());
    return out.filter(Boolean);
  }
  function catalogScopedStyles(rules,catalogRules) {
    var related="body.nflx--detail .nflx-native-root .nflx-related-scope";
    var person="body.nflx-unified-shell .nflx-person-screen";
    var season="body.nflx-unified-shell .nflx-season-screen";
    var torrent="body.nflx-unified-shell .nflx-torrent-screen";
    var prefix="body.nflx--catalog ";
    var groups={related:[],person:[],explorer:[]};
    function scoped(selector,scope,scene,rail){
      var tail=selector.slice(prefix.length);
      if(tail.indexOf(".nflx-catalog-scene")===0)return (scene || scope+" .nflx-catalog-scene")+tail.slice(".nflx-catalog-scene".length);
      if(tail.indexOf(".nflx-uniform-rail")===0)return (rail || scope+" .nflx-uniform-rail")+tail.slice(".nflx-uniform-rail".length);
      return scope+" "+tail;
    }
    function variants(rule){
      var at=rule.indexOf("{"),out={},mapped={related:[],person:[],explorer:[]};
      if(at<0 || !rule.endsWith("}"))return out;
      var declarations=rule.slice(at);
      splitCatalogSelectors(rule.slice(0,at)).forEach(function(selector){
        if(selector.indexOf(prefix)!==0)return;
        var tail=selector.slice(prefix.length);
        // Only shared component roots are eligible. Screen-specific styles,
        // grid, loaders and neighboring scrolls remain with their owners.
        if(!/^\.(?:nflx-catalog-hero(?:__[\w-]+)?|nflx-catalog-scene|nflx-uniform-rail(?:--[\w-]+)?|items-line(?:__[\w-]+)?|card(?:-more)?)(?=$|[\s.:[>+~])/.test(tail) ||
           tail.indexOf(".nflx-catalog-preparing")>=0 || /\+\s*\.scroll\b/.test(tail))return;
        var hero=/\.nflx-catalog-hero(?:\b|__)|\.nflx-catalog-scene\b/.test(tail);
        var heading=/^\.items-line__(?:head|title)\b/.test(tail);
        var rail=/\.nflx-uniform-rail\b|\.card \.card__|\.card\.focus|\.card\.hover|\.card-more\b/.test(tail);
        if((hero || rail || heading) && (tail.indexOf(".nflx-catalog-scene")<0 || tail.indexOf(".nflx-catalog-scene > .nflx-catalog-hero__art")===0)){
          mapped.related.push(scoped(selector,related,related,related+".nflx-uniform-rail"));
        }
        if(tail.indexOf(".items-line__more")<0 && /\.items-line__|\.nflx-uniform-rail\b|\.card(?:\b|__)|\.nflx-catalog-hero(?:\b|__)|\.nflx-catalog-scene\b/.test(tail)){
          mapped.person.push(scoped(selector,person,person+" .nflx-person-credits"));
        }
        if(hero)mapped.explorer.push(scoped(selector,season),scoped(selector,torrent));
      });
      Object.keys(mapped).forEach(function(key){
        if(mapped[key].length)out[key]=mapped[key].filter(function(selector,index,all){return all.indexOf(selector)===index;}).join(",")+declarations;
      });
      return out;
    }
    // Never derive from the complete screen stylesheet.
    catalogRules.forEach(function(rule){
      if(/^@(?:media|supports)\b/.test(rule) && rule.endsWith("}")){
        var at=rule.indexOf("{"),inner=rule.slice(at+1,-1),variantsByScope={related:[],person:[],explorer:[]};
        (inner.match(/[^{}]+\{[^{}]*\}/g)||[]).forEach(function(part){var v=variants(part);Object.keys(v).forEach(function(key){variantsByScope[key].push(v[key]);});});
        Object.keys(groups).forEach(function(key){if(variantsByScope[key].length)groups[key].push(rule.slice(0,at+1)+variantsByScope[key].join("")+"}");});
      }else{
        var v=variants(rule);Object.keys(v).forEach(function(key){groups[key].push(v[key]);});
      }
    });
    function insert(marker,styles,remove){
      var at=rules.indexOf(marker);
      if(at<0 || rules.lastIndexOf(marker)!==at)throw new Error("Missing or repeated catalog scope marker: "+marker);
      rules.splice.apply(rules,[at,remove?1:0].concat(styles));
    }
    rules=rules.slice();
    insert("/* NFLX_NATIVE_SEASON_SCREEN */",groups.explorer,false);
    insert("/* NFLX_NATIVE_PERSON_SCREEN */",groups.person,false);
    insert("/* NFLX_SHARED_CATALOG_SCOPE */",groups.related,true);
    return designSystemTokens().concat(rules,designSystemPrimitives());
  }
