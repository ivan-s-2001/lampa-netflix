  function installNativeEditorialScreens(){
    if(!Lampa.Component.get)return;
    ["company","ai_facts","ai_recommendations","discuss","friend","nocomponent"].forEach(function(name){
      var Native=Lampa.Component.get(name);
      if(typeof Native!=="function" || Native.nflxEditorialScreen)return;
      function Editorial(object){
        var comp=new Native(object);
        if(name==="company" && comp.use){
          var root=comp.render(true),dead=false,frame=null,heroes=new WeakSet();
          root.classList.add("nflx-company-screen");
          function decorate(){
            if(dead || !root.isConnected)return;
            root.style.setProperty("--nflx-company-height",measureDesignViewport().available+"px");
            (comp.items || []).forEach(function(item){
              var row=item && item.render && item.render(true);
              if(!row || row.querySelector(".company-start") || !row.querySelector(".mapping--line > .card"))return;
              row.classList.add("nflx-company-credits","nflx-uniform-rail","nflx-catalog-scene");
              if(!heroes.has(item) && item.use && item.scroll){heroes.add(item);attachCatalogHero(item,object,"company_credits",true);}
              if(row.nflxCatalogResume)row.nflxCatalogResume();
            });
          }
          function schedule(){if(dead || frame!==null)return;frame=requestAnimationFrame(function(){frame=null;decorate();});}
          comp.use({onBuild:schedule,onAppend:schedule,onStart:schedule,onResize:schedule,onDestroy:function(){dead=true;if(frame!==null)cancelAnimationFrame(frame);}});
        }else if(["ai_facts","ai_recommendations","discuss"].indexOf(name)>=0 && comp.use){
          var root=comp.render(true),movie=Object.assign({},object.card || object.movie || {}),dead=false,frame=null;
          root.classList.add("nflx-reader-screen");
          if(name==="ai_recommendations")root.classList.add("nflx-reader-grid");
          function mount(){
            if(dead)return;
            var explorer=root.querySelector(".explorer"),head=explorer && explorer.querySelector(".explorer__files-head");
            if(!head || head.querySelector(".nflx-reader-header"))return;
            explorer.classList.add("explorer--fullsize");head.classList.remove("hide");
            var header=document.createElement("section");header.className="nflx-reader-header";
            var title=movie.name || movie.title || object.title || "";
            if(movie.poster_path){var image=document.createElement("img");image.alt="";image.onerror=function(){image.remove();};try{image.src=Lampa.Api.img(movie.poster_path,"w200");header.appendChild(image);}catch(error){}}
            var body=document.createElement("div"),caption=document.createElement("div"),heading=document.createElement("div");
            var ru=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;
            var labels={ai_facts:ru?"Факты":"Facts",ai_recommendations:ru?"Рекомендации":"Recommendations",discuss:ru?"Комментарии":"Comments"};
            caption.className="nflx-reader-caption";caption.textContent=labels[name];
            heading.className="nflx-reader-title";heading.textContent=title || labels[name];body.appendChild(caption);body.appendChild(heading);header.appendChild(body);head.prepend(header);
            if(comp.scroll && comp.scroll.minus)comp.scroll.minus(head);
            if(Lampa.Layer && Lampa.Layer.update)Lampa.Layer.update(root);
          }
          function schedule(){if(dead || frame!==null)return;frame=requestAnimationFrame(function(){frame=null;mount();});}
          comp.use({onCreate:schedule,onBuild:schedule,onStart:schedule,onController:function(controller){
            controller.left=function(){if(typeof Navigator!=="undefined" && Navigator.canmove && Navigator.canmove("left"))Navigator.move("left");else Lampa.Controller.toggle("menu");};
          },onDestroy:function(){dead=true;if(frame!==null)cancelAnimationFrame(frame);}});
        }else if(name==="friend" || name==="nocomponent"){
          var create=comp.create;
          comp.create=function(){
            var result=create.apply(this,arguments),view=comp.render(),root=view && (view.nodeType===1?view:view[0]);
            if(root && root.classList)root.classList.add(name==="friend"?"nflx-friend-screen":"nflx-library-screen");
            return result;
          };
        }
        return comp;
      }
      Editorial.nflxEditorialScreen=true;Lampa.Component.add(name,Editorial);
    });
  }
