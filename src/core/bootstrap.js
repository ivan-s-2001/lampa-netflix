  function initializePlugin() {
    installNamedCollections();
    installSmartDiscovery();
    installNativeEditorialScreens();
    installNativeTimetable();
    installNativeTorrentScreen();
    installNativePersonScreen();
    installNativeSeasonScreen();
    // Hook the actual activity as well: another plugin can replace the
    // registered component after our initial installation.
    Lampa.Listener.follow("activity",function(event){
      var object=event.object || {},activity=object.activity,comp=activity && activity.component;
      if(event.component!=="episodes" && object.component!=="episodes")return;
      if(event.type==="init" || event.type==="create" || event.type==="start"){
        document.body.classList.add("nflx--seasons");
        if(comp && typeof comp.render==="function")decorateNativeSeasonScreen(comp,object);
      }
    });
    installFeedHeroes();
    installCatalogHeroes();
    Lampa.Listener.follow("full",function(event){
      if(event.type==="complite" && event.data && event.data.movie){
        // Queue before optional styling so even a failed hero enhancement
        // cannot prevent native population.
        try{queueNativeDetailRows(event);}catch(error){console.warn("Netflix full rows",error);}
        try{beginDetailGate(event);}catch(error){console.warn("Netflix full loader",error);}
      }
    });
    Lampa.Listener.follow("full",function(event){
      if(event.type!=="build")return;
      try{installDetailSection(event);}catch(error){
        console.warn("Netflix detail section: native fallback",event.name,error);
        if(event.name==="cards"){
          var node=nativeDetailItemNode(event.item);
          if(node){
            Array.from(node.children).forEach(function(child){
              if(child.classList.contains("nflx-catalog-hero") || child.classList.contains("nflx-catalog-hero__art"))child.remove();
            });
            node.classList.remove("nflx-related-scope","nflx-detail-page","nflx-detail-page--cards","nflx-uniform-rail");
          }
        }
      }
    });
    Lampa.Listener.follow("full",function(event){try{decorateNativeDetail(event);}catch(error){console.warn("Netflix detail styling",error);}});
    Lampa.Listener.follow("full", observeCatalogFullMetadata);
    Lampa.Listener.follow("full", nativeFullLogo);
    Lampa.Listener.follow("activity",function(event){
      if(event.type === "start"){
        stopCatalogWarm();
        suspendInactiveCatalogRows(document);
        syncActiveAmbient();
        if(typeof requestAnimationFrame==="function")requestAnimationFrame(syncActiveAmbient);
        if(event.component !== "full"){stopNativeLogo();stopCatalogFullObservation();}
      }
      var activity=event.object && event.object.activity;
      if(event.component==="full" && activity){
        var slide=activity.render(true),root=slide && (slide.classList.contains("nflx-native-root")?slide:slide.querySelector(".nflx-native-root")),gate=detailGates.get(activity);
        if(event.type==="start" && slide && slide.nflxEnsureDetailRows)slide.nflxEnsureDetailRows();
        if(event.type==="destroy" && slide && slide.nflxEnsureDetailRowsCleanup)slide.nflxEnsureDetailRowsCleanup();
        if(event.type==="start" && root){
          if(root.nflxHeaderRefresh)root.nflxHeaderRefresh();
          if(root.nflxFixedArtRefresh)root.nflxFixedArtRefresh();
          if(root.nflxProgressRefresh)root.nflxProgressRefresh();
          requestAnimationFrame(function(){if(!slide.classList.contains("activity--active"))return;Array.from(root.querySelectorAll(".nflx-related-scope")).forEach(function(row){if(row.nflxCatalogResume)try{row.nflxCatalogResume();}catch(error){console.warn("Netflix related preview",error);}});});
        }
        if(event.type==="destroy"){if(gate)gate.finish(true);var cleanupRoot=root || gate && gate.root;if(cleanupRoot && cleanupRoot.nflxHeaderCleanup)cleanupRoot.nflxHeaderCleanup();if(cleanupRoot && cleanupRoot.nflxFixedArtCleanup)cleanupRoot.nflxFixedArtCleanup();}
      }
    });
    Lampa.Listener.follow("state:changed",function(event){
      if(!event)return;
      if(event.reason === "profile"){stopNativeLogo();stopCatalogFullObservation();catalogFullMetadata.clear();}
      if(event.target==="timeline" || event.reason==="profile"){
        var slide=document.querySelector(".activity.activity--active"),root=slide && (slide.classList.contains("nflx-native-root")?slide:slide.querySelector(".nflx-native-root"));
        if(root && root.nflxProgressRefresh)root.nflxProgressRefresh();
      }
    });
    if(Lampa.Storage.listener && Lampa.Storage.listener.follow)Lampa.Storage.listener.follow("change",refreshAmbientSettings);
    if(window.addEventListener)window.addEventListener("resize",refreshAmbientGeometry);
    Lampa.Component.add("netflix_detail", CanvasDetail), registerSettings(), registerTemplates(), Lampa.Listener.follow("app", function (d0) {
      d0.type === "ready" && ($("body").addClass("nflx-unified-shell").toggleClass("nflx-tv-light",lightweightTV(typeof navigator==="undefined"?null:navigator)).append(Lampa.Template.get("nflx_style", {}, true)), cC());
    }), Lampa.Listener.follow("activity", function (d0) {
      if (d0.type === "start") {
        var nativeDetail = d0.component === "full";
        // The active ambient owner publishes the actual theme color.
        if(typeof requestAnimationFrame==="function")requestAnimationFrame(syncActiveAmbient);
        $("body").toggleClass("nflx--detail", nativeDetail);
        var wasSeason=document.body.classList.contains("nflx--seasons");
        $("body").toggleClass("nflx--seasons", d0.component==="episodes" || d0.object && d0.object.component==="episodes");
        if(wasSeason || document.body.classList.contains("nflx--seasons")){if(Lampa.Layer && Lampa.Layer.update)Lampa.Layer.update();}
        $("body").toggleClass("nflx--feed", d0.component === "feed");
        var catalogComponent=d0.component || d0.object && d0.object.component;
        $("body").toggleClass("nflx--catalog", isCatalogScreen(catalogComponent));
        $("body").toggleClass("nflx--catalog-grid", isCatalogGridScreen(catalogComponent));
        var d1 = nativeDetail || d0.component === "netflix_detail";
        $("body").toggleClass("nflx--canvas-detail",d0.component === "netflix_detail");
        $("body").toggleClass("nflx--active", d1), $("body").toggleClass("nflx--glass", d0.component === "netflix_detail" && Lampa.Storage.get("netflix_glass", "off") === "on");
      }
    });
    // Migrate old bookmarks without touching unrelated card or search links.
    if (typeof URL === "function" && window.location && window.location.href) {
      var legacy = new URL(window.location.href);
      if (legacy.searchParams.get("component") === "netflix" || legacy.searchParams.get("component") === "netflix_genre") {
        ["title", "component", "page", "genre_id", "provider", "url"].forEach(function (key) {
          legacy.searchParams.delete(key);
        });
        window.location.replace(legacy.href);
      }
    }
  }
  window.nflx_canvas = {
    geometry: geometry,
    insertAt: insertAt,
    bareArt: bareArt,
    openingTab: openingTab,
    buildScene: buildScene,
    buildDetailScene: buildDetailScene,
    detailHero: detailHero,
    detailButtons: detailButtons,
    episodeRow: episodeRow,
    personRow: personRow,
    skeletonRow: skeletonRow,
    layoutRows: layoutRows,
    insertRow: insertRow,
    payloadRow: payloadRow,
    payloadRows: payloadRows,
    seasonRows: seasonRows,
    defaultSeason: defaultSeason,
    episodeRows: episodeRows,
    seasonTitle: seasonTitle,
    wrapRow: wrapRow,
    buildGridScene: buildGridScene,
    tileRow: tileRow,
    providerRow: providerRow,
    heroRowIndex: heroRowIndex,
    homeButtons: homeButtons,
    ALL_TAB: ALL_TAB,
    ALL_TAB_SHOWN: ALL_TAB_SHOWN,
    stripHint: stripHint,
    STRIP_HINT: STRIP_HINT,
    HINT_BOB_MS: HINT_BOB_MS,
    seeAllCard: seeAllCard,
    rowTitleH: rowTitleH,
    rowMetaH: rowMetaH,
    rowPitch: rowPitch,
    rowShowsText: rowShowsText,
    heroLogoWidth: heroLogoWidth,
    cardLogoWidth: cardLogoWidth,
    HERO_LOW: HERO_LOW,
    blur: blur,
    blurOf: blurOf,
    continueQuery: continueQuery,
    continueUrl: continueUrl,
    providerOf: providerOf,
    registeredProviders: registeredProviders,
    registeredTab: registeredTab,
    offersTrailer: offersTrailer,
    firstEpisode: firstEpisode,
    openerOf: openerOf,
    openCard: openCard,
    mergeProviders: mergeProviders,
    setServerProviders: setServerProviders,
    badgeSrc: badgeSrc,
    sourceIdOf: sourceIdOf,
    titleUrl: titleUrl,
    withUsage: withUsage,
    pingUsage: pingUsage,
    previewUrl: previewUrl,
    heroFrom: heroFrom,
    swipeQualifies: swipeQualifies,
    tr: tr,
    Art: Art,
    Renderer: Renderer,
    LATE_MS: LATE_MS,
    surfaceStats: surfaceStats,
    CanvasHome: CanvasHome,
    CanvasDetail: CanvasDetail,
    CanvasGrid: CanvasGrid,
    Preview: Preview,
    playCard: playCard,
    playerOf: playerOf,
    useHls: useHls
  }, window.plugin_netflix_ready || (window.plugin_netflix_ready = true, initializePlugin());
})();
