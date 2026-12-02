  // Actor/director is a native Main containing an About row and a native
  // rail per credit department. Preserve Person and Card instances and events.
  function decorateNativePersonScreen(comp,object){
    var root=comp && comp.render && comp.render(true);
    if(!root || !root.classList || !comp.use || root.nflxPersonInstalled)return comp;
    root.nflxPersonInstalled=true;root.classList.add("nflx-person-screen");
    var dead=false,observer=null,frame=null,creditHeroes=new WeakSet();
    function fit(){
      if(dead || !root.isConnected)return;
      var head=document.querySelector(".head"),view=measureDesignViewport(),available=view.available;
      setDesignStyle(root,"--nflx-person-available",available+"px");
      var inset=detailHeaderInset(root.getBoundingClientRect().top,head?head.getBoundingClientRect().bottom:0);
      var port=comp.scroll && comp.scroll.render(true);
      var viewport=Math.max(1,available+inset);
      setDesignStyle(root,"--nflx-person-top-inset",inset+"px");
      setDesignStyle(root,"--nflx-person-viewport",viewport+"px");
      setDesignStyle(root,"--nflx-person-hero-cap",catalogHeroHeightLimit(available,view.height,view.dp)+"px");
      if(port)port.classList.add("nflx-person-under-head");
    }
    function decorate(){
      if(dead)return;
      try{
        fit();
        var intro=root.querySelector(".person-start");
        if(intro){
          var row=intro.closest(".items-line");
          if(row)row.classList.add("nflx-person-intro","nflx-person-page");
          var button=intro.querySelector(".button--info");
          if(button && !button.querySelector(".nflx-person-bio-label")){
            var label=document.createElement("span");label.className="nflx-person-bio-label";
            label.textContent=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0?"Биография":"Biography";
            button.appendChild(label);
          }
          var person=(comp.items || []).map(function(item){return item.person;}).find(Boolean);
          var department=person && person.data && person.data.known_for_department;
          var place=intro.querySelector(".person-start__place");
          var tags=intro.querySelector(".person-start__tags");
          if(tags && place && !intro.querySelector(".nflx-person-facts")){
            var facts=document.createElement("div");facts.className="nflx-person-facts";
            var separator=document.createElement("span");separator.className="nflx-person-facts-separator";separator.textContent="·";separator.setAttribute("aria-hidden","true");
            tags.parentNode.insertBefore(facts,tags);facts.appendChild(tags);
            if(tags.textContent.trim() && place.textContent.trim())facts.appendChild(separator);
            facts.appendChild(place);
          }
          if(department && place && !intro.querySelector(".nflx-person-department")){
            var ru=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;
            var roles={Acting:"Актёрская деятельность",Directing:"Режиссура",Writing:"Сценарии",Production:"Продюсирование",Camera:"Операторская работа",Sound:"Звук",Editing:"Монтаж"};
            var field=document.createElement("div");field.className="nflx-person-department";field.textContent=ru && roles[department]?roles[department]:department;
            place.insertAdjacentElement("afterend",field);
          }
        }
        var personName=intro && intro.querySelector(".person-start__name");
        var portrait=intro && intro.querySelector(".person-start__img");
        var owner=personName && personName.textContent.trim();
        var profileUrl=portrait && (portrait.currentSrc || portrait.getAttribute("src"));
        if(intro && profileUrl && !/img_broken|no_photo/i.test(profileUrl)){
          var ambient=intro.querySelector(".nflx-person-ambient");
          if(!ambient){
            ambient=document.createElement("div");ambient.className="nflx-person-ambient";ambient.setAttribute("aria-hidden","true");
            var backdrop=document.createElement("img");backdrop.alt="";ambient.appendChild(backdrop);intro.insertBefore(ambient,intro.firstChild);
            backdrop.onload=function(){if(!dead && root.isConnected)setAmbientArtwork(root,backdrop);};
            backdrop.onerror=function(){backdrop.style.visibility="hidden";if(!dead)setAmbientArtwork(root,null);};
          }
          var image=ambient.querySelector("img");
          if(image && image.getAttribute("src")!==profileUrl){image.style.visibility="";image.src=profileUrl;}
        }
        if(intro){
          var person=(comp.items || []).map(function(item){return item.person;}).find(Boolean);
          var bio=person && person.data && person.data.biography;
          var actions=intro.querySelector(".person-start__bottom");
          if(bio && actions && !intro.querySelector(".nflx-person-bio-preview")){
            var excerpt=document.createElement("div");excerpt.className="nflx-person-bio-preview";
            excerpt.textContent=String(bio).trim();actions.parentNode.insertBefore(excerpt,actions);
          }
        }
        (comp.items || []).forEach(function(item){
          var row=item && item.render && item.render(true);
          if(!row || row.querySelector(".person-start"))return;
          var card=row.querySelector(".mapping--line > .card");
          if(!card)return;
          row.classList.add("nflx-uniform-rail","nflx-person-credits","nflx-person-page");
          if(card.classList.contains("card--wide"))row.classList.add("nflx-uniform-rail--wide");
          else if(card.classList.contains("card--collection"))row.classList.add("nflx-uniform-rail--collection");
          var title=row.querySelector(".items-line__head .items-line__title");
          if(title && owner && !title.querySelector(".nflx-related-owner")){
            decorateRelatedHeading(row,owner);
            var sep=title.querySelector(".nflx-related-separator");
            if(sep)sep.textContent="›";
          }
          if(title && profileUrl && !title.querySelector(".nflx-person-owner-photo") && !title.nflxPhotoFailed){
            var avatar=document.createElement("img");avatar.className="nflx-person-owner-photo";avatar.alt="";
            avatar.onerror=function(){title.nflxPhotoFailed=true;avatar.remove();};avatar.src=profileUrl;
            title.insertBefore(avatar,title.firstChild);
          }
          if(!creditHeroes.has(item) && item.use && item.scroll){
            creditHeroes.add(item);
            attachCatalogHero(item,{source:object.source || "tmdb",detail:object},"person_credits",true);
            if(row.nflxCatalogResume)row.nflxCatalogResume();
          }
        });
      }catch(error){console.warn("Netflix person screen styling",error);}
    }
    function schedule(){
      if(dead || frame!==null)return;
      frame=requestAnimationFrame(function(){frame=null;decorate();});
    }
    if(typeof MutationObserver==="function"){observer=new MutationObserver(schedule);observer.observe(root,{childList:true,subtree:true});}
    comp.use({
      onBuild:decorate,onAppend:schedule,onStart:function(){
        schedule();
        requestAnimationFrame(function(){
          if(dead)return;
          Array.from(root.querySelectorAll(".nflx-person-credits")).forEach(function(row){if(row.nflxCatalogResume)row.nflxCatalogResume();});
        });
      },onResize:function(){
        schedule();
        Array.from(root.querySelectorAll(".nflx-person-credits")).forEach(function(row){if(row.nflxCatalogResume)row.nflxCatalogResume();});
      },
      onDestroy:function(){dead=true;if(observer)observer.disconnect();if(frame!==null)cancelAnimationFrame(frame);}
    });
    return comp;
  }
  function installNativePersonScreen(){
    if(!Lampa.Component.get)return;
    var Native=Lampa.Component.get("actor");
    if(typeof Native!=="function" || Native.nflxPersonScreen)return;
    function Actor(object){return decorateNativePersonScreen(new Native(object),object);}
    Actor.nflxPersonScreen=true;
    Lampa.Component.add("actor",Actor);
  }
