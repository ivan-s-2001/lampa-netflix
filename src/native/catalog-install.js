  function isCatalogGridScreen(name) {
    return name === "category_full" || name === "favorite" || name === "mytorrents" || name === "relise" || name === "subscribes" || name === "recomend" || name === "watch_history";
  }
  function isCatalogScreen(name) {
    return name === "main" || name === "category" || name === "bookmarks" || name === "timetable" || name === "myperson" || name === "company" || name === "ai_facts" || name === "ai_recommendations" || name === "discuss" || name === "friend" || name === "nocomponent" || isCatalogGridScreen(name);
  }
  function installCatalogHeroes() {
    if (!Lampa.Component.get || !Lampa.Template.js) return;
    ["main","category","category_full","favorite","bookmarks","mytorrents","relise","subscribes","myperson","recomend","watch_history"].forEach(function (name) {
      var Native = Lampa.Component.get(name);
      if (typeof Native !== "function" || Native.nflxCatalogHero) return;
      function Catalog(object) {
        var comp=new Native(object);
        configureDiscovery(comp,name);
        if(name==="bookmarks" || name==="favorite" || name==="mytorrents" || name==="relise" || name==="subscribes" || name==="recomend" || name==="watch_history" || name==="myperson")decorateNativeLibrary(comp,name);
        if(name==="mytorrents")comp.render(true).classList.add("nflx-mytorrents-screen");
        return attachCatalogHero(comp,object,name,false);
      }
      Catalog.nflxCatalogHero = true;
      Lampa.Component.add(name,Catalog);
    });
  }
