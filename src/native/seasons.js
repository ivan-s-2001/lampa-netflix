  // Style the actual Router 'episodes' component without replacing its selection,
  // timeline, lazy episode rendering or native EpisodeMenu handlers.
  function seasonScreenModel(card) {
    card=card || {};
    var date=String(card.first_air_date || card.release_date || "");
    var ru=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;
    var meta=[],rating=Number(card.vote_average),count=Number(card.number_of_seasons || (card.seasons || []).filter(function(season){return season.season_number>0;}).length);
    if(date)meta.push(date.slice(0,4));
    if(Number.isFinite(rating) && rating>0)meta.push("TMDB "+rating.toFixed(1));
    if(count>0)meta.push((ru?"Сезонов: ":"Seasons: ")+count);
    var genres=(card.genres || []).map(function(genre){return typeof genre==="string"?genre:genre.name;}).filter(Boolean);
    if(genres.length)meta.push(genres.slice(0,3).join(", "));
    return {title:card.name || card.title || card.original_name || card.original_title || "",meta:meta.join(" · "),overview:card.overview || "",backdrop:card.backdrop_path || "",ru:ru};
  }
  // Keep the series facts independent from season ratings and descriptions.
  function seasonHeaderFacts(card,ru,countries) {
    var facts=[],year=String(card.first_air_date || card.release_date || "").slice(0,4);
    var seasons=Number(card.number_of_seasons || (Array.isArray(card.seasons)?card.seasons.filter(function(item){return item && item.season_number>0;}).length:0));
    var episodes=Number(card.number_of_episodes || 0);
    if(!episodes && Array.isArray(card.seasons))episodes=card.seasons.filter(function(item){return item && item.season_number>0;}).reduce(function(sum,item){return sum+Math.max(0,Number(item.episode_count)||0);},0);
    if(seasons>0)facts.push((ru?"Сезонов: ":"Seasons: ")+seasons);
    if(episodes>0)facts.push((ru?"Серий: ":"Episodes: ")+episodes);
    var genres=Array.isArray(card.genres)?card.genres.map(function(item){return typeof item==="string"?item:item && item.name;}).filter(Boolean):[];
    if(genres.length)facts.push(genres.slice(0,3).join(", "));
    if(/^\d{4}$/.test(year) && year!=="0000")facts.push(year);
    if(countries && countries.length)facts.push(countries.join(", "));
    return facts;
  }
  function decorateNativeSeasonScreen(comp, object) {
    var root=comp.render(true),scene=null,dead=false,seasonControl=null,resizeObserver=null,originalUpdate=null,domObserver=null,frame=null;
    if(!root || !root.classList || typeof comp.use!=="function" || root.nflxSeasonInstalled)return comp;
    root.nflxSeasonInstalled=true;
    root.classList.add("nflx-season-screen");
    function scheduleBuild(){
      if(dead || frame!==null)return;
      frame=requestAnimationFrame(function(){frame=null;if(!dead)build();});
    }
    function fit(force){
      if(dead || !root.isConnected || !root.clientWidth || !fitPinnedCatalogHero(scene,force===true))return;
      if(Lampa.Layer && Lampa.Layer.update)Lampa.Layer.update(root);
    }
    function focusSeason(){
      return focusNativeTarget(root,seasonControl,true);
    }
    function build(){
      try{
        var season=root.querySelector(".season-info");
        if(!season || !season.parentNode)return;
        var card=object.card || {},model=seasonScreenModel(card);
        var title=season.querySelector(".season-info__title");
        if(title && !title.querySelector(".nflx-season-choice")){
          var hint=document.createElement("span");hint.className="nflx-season-choice";
          hint.textContent="▾";title.appendChild(hint);
        }
        if(scene || !model.title)return;
        var data=Object.assign({},card,{name:card.name || model.title});
        var built=null;
        try{built=buildCatalogHeroTemplate(data,object.source);}catch(error){console.warn("Netflix season template fallback",error);}
        if(!built){
          var tpl=document.createElement("div"),body=document.createElement("div"),right=document.createElement("div"),overview=document.createElement("div");
          tpl.className="full-start-new";body.className="full-start-new__body";right.className="full-start-new__right";
          [["full-start-new__title",model.title],["nflx-catalog-primary",model.meta]].forEach(function(entry){
            if(!entry[1])return;
            var node=document.createElement("div");node.className=entry[0];node.textContent=entry[1];right.appendChild(node);
          });
          overview.className="nflx-catalog-hero__overview";overview.textContent=model.overview;right.appendChild(overview);
          body.appendChild(right);tpl.appendChild(body);built={tpl:tpl,overview:overview};
        }
        var next=document.createElement("div");next.className="nflx-season-scene nflx-catalog-scene";
        var hero=document.createElement("section");hero.className="nflx-catalog-hero";
        var art=document.createElement("div");art.className="nflx-catalog-hero__art";art.setAttribute("aria-hidden","true");art.hidden=true;
        var right=built.tpl.querySelector(".full-start-new__right");
        if(right){
          var heading=right.querySelector(".full-start-new__title");
          Array.from(right.children).forEach(function(node){if(node!==heading)node.remove();});
          var countries=[];
          try{var tmdb=Lampa.Api && Lampa.Api.sources && Lampa.Api.sources.tmdb;if(tmdb && tmdb.parseCountries)countries=tmdb.parseCountries(card)||[];}catch(error){}
          if(!Array.isArray(countries) || !countries.length)countries=(card.production_countries || []).map(function(item){return typeof item==="string"?item:item && item.name;}).filter(Boolean);
          if(!countries.length && Array.isArray(card.origin_country))countries=card.origin_country.map(function(code){try{return new Intl.DisplayNames([model.ru?"ru":"en"],{type:"region"}).of(code)||code;}catch(error){return code;}});
          var meta=document.createElement("div");meta.className="nflx-catalog-primary";
          meta.textContent=seasonHeaderFacts(card,model.ru,countries).join(" · ");
          if(meta.textContent)right.appendChild(meta);
        }
        hero.appendChild(built.tpl);next.appendChild(art);next.appendChild(hero);
        // Keep the real season selector and its native hover:enter handler.
        // Place it outside the translated Scroll body, alongside the shared hero.
        var port=comp.scroll && comp.scroll.render(true);
        if(!port)port=season.closest(".scroll");
        if(!port || !port.parentNode)return;
        // The scroll may be wrapped by the installed Lampa build. Pin to its
        // actual parent instead of assuming it is a direct child of render().
        var explorer=root.querySelector(".explorer"),head=explorer && explorer.querySelector(".explorer__files-head");
        // Use the Explorer's existing stationary header, outside its files scroll.
        // Leave the application navigation menu completely untouched.
        if(head){
          explorer.classList.add("nflx-season-explorer","explorer--fullsize");
          head.classList.remove("hide");
          head.appendChild(next);
        }else port.parentNode.insertBefore(next,port);
        scene=next;seasonControl=season;
        (right || hero).appendChild(season);
        // Page virtualization must never detach the pinned selector.
        Object.keys(comp.pages || {}).forEach(function(key){
          var page=comp.pages[key];
          if(page && Array.isArray(page.items))page.items=page.items.filter(function(item){return nativeDetailItemNode(item)!==season;});
        });
        if(comp.scroll && typeof comp.scroll.update==="function"){
          originalUpdate=comp.scroll.update;
          comp.scroll.update=function(target,center){
            if(target===season || target && target[0]===season)return;
            return originalUpdate.call(comp.scroll,target,center);
          };
        }
        if(comp.scroll && typeof comp.scroll.minus==="function")comp.scroll.minus(head || next);
        if(typeof ResizeObserver==="function"){resizeObserver=new ResizeObserver(fit);resizeObserver.observe(next);}
        fit();
        var paths=heroArtworkCandidates(data);
        if(paths.length)loadHeroImage(paths.map(function(entry){return entry.url;}),function(image,url){
          if(dead || scene!==next || !image)return;
          image.alt="";
          var chosen=paths.find(function(entry){return entry.url===url;});
          if(chosen && chosen.poster)image.classList.add("nflx-catalog-hero__poster");
          art.appendChild(image);art.hidden=false;setAmbientArtwork(root,image,chosen && chosen.poster);fit();image.classList.add("nflx-art-ready");
        },3000);
        if(feedLogosEnabled()){
          var identity=feedLogoIdentity({data:data,source:object.source});
          if(identity)getFeedLogo(identity,String(Lampa.Storage.get("language","ru") || "ru")).then(function(url){
            if(!url || dead || scene!==next)return;
            var heading=built.tpl.querySelector(".full-start-new__title");
            if(!heading || heading.querySelector("img,svg"))return;
            var image=document.createElement("img");image.alt=model.title;
            image.onload=function(){
              if(dead || scene!==next || !feedLogosEnabled())return;
              heading.replaceChildren(image);heading.classList.add("nflx-catalog-hero__logo");
            };
            image.src=url;
          }).catch(function(){});
        }
      }catch(error){console.warn("Netflix native season styling",error);}
    }
    if(typeof MutationObserver==="function"){domObserver=new MutationObserver(scheduleBuild);domObserver.observe(root,{childList:true,subtree:true});}
    comp.use({
      onCreate:scheduleBuild,onBuild:build,onStart:function(){build();fit(true);},onResize:function(){fit(true);},
      onController:function(controller){
        if(!scene)return;
        var toggle=controller.toggle,up=controller.up,down=controller.down;
        controller.toggle=function(){
          var target=nativeFocusTarget(root,comp.last) || nativeFocusTarget(root,seasonControl);
          if(!target)return toggle.apply(this,arguments);
          if(comp.scroll.restorePosition)comp.scroll.restorePosition();
          if(!focusNativeTarget(root,target,true))return toggle.apply(this,arguments);
          comp.emit("toggle");
        };
        controller.up=function(){
          var focused=nativeFocusTarget(root,root.querySelector(".selector.focus")) || nativeFocusTarget(root,comp.last);
          if(focused===seasonControl)return Lampa.Controller.toggle("head");
          if(comp.active<=1 && focusSeason())return;
          return up.apply(this,arguments);
        };
        // Skip the hidden Explorer information column, not Lampa's menu.
        controller.left=nativeLeftOrMenu;
        controller.down=function(){
          var focused=nativeFocusTarget(root,root.querySelector(".selector.focus")) || nativeFocusTarget(root,comp.last);
          if(focused===seasonControl){
            var first=(comp.items || []).map(nativeDetailItemNode).filter(function(node){return node && node!==seasonControl;}).map(function(node){return firstNativeFocus(root,node);}).find(Boolean);
            if(first && focusNativeTarget(root,first,true))return;
          }
          if(down)return down.apply(this,arguments);
        };
      },
      onDestroy:function(){
        dead=true;if(resizeObserver)resizeObserver.disconnect();if(domObserver)domObserver.disconnect();if(frame!==null)cancelAnimationFrame(frame);
        if(originalUpdate && comp.scroll)comp.scroll.update=originalUpdate;
        if(scene)scene.remove();scene=null;seasonControl=null;
      }
    });
    scheduleBuild();
    return comp;
  }
  function installNativeSeasonScreen() {
    if(!Lampa.Component.get)return;
    var Native=Lampa.Component.get("episodes");
    if(typeof Native!=="function" || Native.nflxSeasonScreen)return;
    function Episodes(object){return decorateNativeSeasonScreen(new Native(object),object);}
    Episodes.nflxSeasonScreen=true;
    Lampa.Component.add("episodes",Episodes);
  }
