  function installNativeTorrentScreen(){
    if(!Lampa.Component.get)return;
    var Native=Lampa.Component.get("torrents");
    if(typeof Native!=="function" || Native.nflxTorrentScreen)return;
    function Torrents(object){
      // Explorer fills absent movie fields with dummy values. Snapshot the
      // genuine payload before its constructor so the hero never invents them.
      var movie=Object.assign({},object.movie || {}),comp=new Native(object);
      var render=comp.render(),root=render && (render.nodeType===1?render:render[0]);
      if(!root || !root.classList)return comp;
      root.classList.add("nflx-torrent-screen","explorer--fullsize");
      var dead=false,scene=null,frame=null,observer=null,resize=null;
      function fit(force){
        if(dead || !root.isConnected || !fitPinnedCatalogHero(scene,force===true))return;
        var port=root.querySelector(".explorer__files-body > .scroll");
        if(port && Lampa.Layer && Lampa.Layer.update)Lampa.Layer.update(port);
      }
      function build(){
        if(dead)return;
        var head=root.querySelector(".explorer__files-head");
        if(!head || head.classList.contains("hide") || !head.querySelector(".torrent-filter"))return;
        if(scene){fit();return;}
        var title=movie.name || movie.title || object.search;
        if(!title)return;
        var data=Object.assign({},movie,{title:movie.title || title});
        var built=null;
        if(movie.id)try{built=buildCatalogHeroTemplate(data,object.source);}catch(error){}
        if(!built){
          var tpl=document.createElement("div"),body=document.createElement("div"),right=document.createElement("div"),heading=document.createElement("div");
          tpl.className="full-start-new";body.className="full-start-new__body";right.className="full-start-new__right";heading.className="full-start-new__title";heading.textContent=title;
          right.appendChild(heading);body.appendChild(right);tpl.appendChild(body);built={tpl:tpl};
        }
        scene=document.createElement("div");scene.className="nflx-torrent-hero nflx-catalog-scene";
        var hero=document.createElement("section");hero.className="nflx-catalog-hero";
        var art=document.createElement("div");art.className="nflx-catalog-hero__art";art.hidden=true;art.setAttribute("aria-hidden","true");
        hero.appendChild(built.tpl);scene.appendChild(art);scene.appendChild(hero);head.insertBefore(scene,head.firstChild);
        if(typeof ResizeObserver==="function"){resize=new ResizeObserver(fit);resize.observe(hero);}
        fit();
        if(movie.id){
          var paths=heroArtworkCandidates(data);
          if(paths.length)loadHeroImage(paths.map(function(entry){return entry.url;}),function(image,url){
            if(dead || !image)return;
            image.alt="";var chosen=paths.find(function(entry){return entry.url===url;});
            if(chosen && chosen.poster)image.classList.add("nflx-catalog-hero__poster");
            art.appendChild(image);art.hidden=false;image.classList.add("nflx-art-ready");fit();
          },3000);
          if(feedLogosEnabled()){
            var identity=feedLogoIdentity({data:data,source:object.source});
            if(identity)getFeedLogo(identity,String(Lampa.Storage.get("language","ru") || "ru")).then(function(url){
              if(!url || dead)return;
              var heading=built.tpl.querySelector(".full-start-new__title");
              if(!heading || heading.querySelector("img,svg"))return;
              var logo=document.createElement("img");logo.alt=title;logo.onload=function(){if(!dead){heading.replaceChildren(logo);heading.classList.add("nflx-catalog-hero__logo");fit();}};logo.src=url;
            }).catch(function(){});
          }
        }
      }
      function schedule(){if(dead || frame!==null)return;frame=requestAnimationFrame(function(){frame=null;try{build();}catch(error){console.warn("Netflix torrent hero",error);}});}
      if(typeof MutationObserver==="function"){observer=new MutationObserver(schedule);observer.observe(root,{childList:true,subtree:true});}
      function onWindowResize(){if(scene)fit(true);else schedule();}
      window.addEventListener("resize",onWindowResize);
      var start=comp.start,destroy=comp.destroy;
      comp.start=function(){
        var result=start.apply(this,arguments);schedule();if(scene)fit(true);
        // Keep native filter and playback controllers; only redirect the
        // edge that otherwise targets the deliberately hidden Explorer card.
        var enabled=Lampa.Controller && Lampa.Controller.enabled && Lampa.Controller.enabled();
        if(enabled && enabled.name==="content" && enabled.controller && root.querySelector(".torrent-filter")){
          enabled.controller.left=function(){
            if(typeof Navigator!=="undefined" && typeof Navigator.canmove==="function" && Navigator.canmove("left"))Navigator.move("left");
            else Lampa.Controller.toggle("menu");
          };
        }
        return result;
      };
      comp.destroy=function(){
        dead=true;if(observer)observer.disconnect();if(resize)resize.disconnect();if(frame!==null)cancelAnimationFrame(frame);
        window.removeEventListener("resize",onWindowResize);
        return destroy.apply(this,arguments);
      };
      return comp;
    }
    Torrents.nflxTorrentScreen=true;
    Lampa.Component.add("torrents",Torrents);
  }
