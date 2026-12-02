  // Keep the real full component, DOM nodes, lifecycle and addon handlers intact.
  function detailReleaseLabel(movie) {
    var date=String(movie.release_date || movie.first_air_date || "");
    if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return date;
    return date.slice(8,10)+"."+date.slice(5,7)+"."+date.slice(0,4);
  }
  // Move the existing live counters, not a clone. The native reaction
  // component still resolves them through its full-start root on every vote.
  function dockNativeReactions(section) {
    if(!section)return;
    var reactions=section.querySelector(".full-start-new__reactions");
    if(!reactions || reactions.classList.contains("nflx-detail-reactions"))return;
    reactions.classList.add("nflx-detail-reactions");
    function refresh(){
      var hasVotes=!!reactions.querySelector(".reaction");
      reactions.classList.toggle("nflx-reactions-ready",hasVotes);
      reactions.hidden=!hasVotes;
      if(hasVotes && Lampa.Lang && Lampa.Lang.translate)reactions.setAttribute("aria-label",Lampa.Lang.translate("title_reactions"));
    }
    section.appendChild(reactions);
    refresh();
    // Lampa redraws the children after each vote; only observe child changes.
    if(typeof MutationObserver==="function"){
      var observer=new MutationObserver(refresh);
      observer.observe(reactions,{childList:true,subtree:true});
    }
  }
  // Preserve the native Description controller and its existing text selector.
  // Expanding never replaces the focused element or adds a competing selector.
  function descriptionFocusTarget(root,text,last) {
    // Native last may point to a tag moved into the hero, or a child of
    // a selector. A row controller must never focus outside its own row.
    var target=last && (last.nodeType===1 ? last : last[0]);
    if(target && root.contains(target)) {
      var selector=target.closest(".selector");
      if(selector && root.contains(selector) && !selector.hidden && !selector.classList.contains("hide") && selector.offsetParent!==null)return selector;
    }
    return text;
  }
  function descriptionOverflows(text) {
    return !!text && text.clientHeight>0 && text.scrollHeight>text.clientHeight+2;
  }
  function descriptionMovie(event,item) {
    var link=event && event.link;
    return event && event.data && event.data.movie ||
      link && link.props && typeof link.props.get==="function" && link.props.get("movie") ||
      item && item.card || item && item.data && item.data.movie ||
      link && link.object && link.object.card || null;
  }
  function descriptionFactPlan(values,maxColumns) {
    var count=values.length;
    if(!count)return [];
    var capacity=Math.max(1,Math.min(maxColumns,count,count<=4?2:count<=9?3:4));
    var rows=Math.ceil(count/capacity),base=Math.floor(count/rows),extra=count%rows;
    var plan=[],offset=0;
    for(var row=0;row<rows;row++){
      var size=base+(row<extra?1:0),minSpan=Math.max(1,Math.floor(12/size)-1);
      var spans=Array(size).fill(minSpan),remaining=12-minSpan*size;
      var weights=values.slice(offset,offset+size).map(function(value){return 1+Math.min(3,String(value||"").length/40);});
      while(remaining>0){
        var best=0;
        for(var i=1;i<size;i++)if(weights[i]/spans[i]>weights[best]/spans[best])best=i;
        spans[best]++;remaining--;
      }
      spans.forEach(function(span,index){plan.push({index:offset+index,row:row,span:span});});
      offset+=size;
    }
    return plan;
  }
  function descriptionHeightBudget(available,natural,metadata,line,gap,count) {
    line=Math.max(1,line||24);
    available=Math.max(line,available||0);
    var reserve=count?Math.max(metadata,Math.min(available*.44,line*(count<=4?4:6))):0;
    var limit=Math.max(line*2,available-reserve-gap);
    return Math.max(Math.min(natural,line),Math.min(natural,limit));
  }
  function installDescriptionExpansion(item,movie) {
    var root=item && typeof item.render==="function" && item.render(true);
    var text=root && root.querySelector(".full-descr__text");
    if(!text)return;
    if(movie)root.nflxDescriptionMovie=movie;
    if(text.nflxExpansionInstalled)return;
    text.nflxExpansionInstalled=true;
    text.classList.add("selector","nflx-expandable-descr");
    var hint=document.createElement("div"),key=document.createElement("span"),caption=document.createElement("span");
    hint.className="nflx-descr-hint";hint.hidden=true;
    key.className="nflx-descr-hint__key";key.textContent="OK";
    caption.textContent=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0?"Читать полностью":"Read more";
    hint.appendChild(key);hint.appendChild(caption);text.insertAdjacentElement("afterend",hint);
    var details=root.querySelector(".full-descr__details"),factsScroll=null,lastFact=null;
    if(details && Lampa.Scroll){
      factsScroll=new Lampa.Scroll({horizontal:true,mask:false,nopadding:true,scroll_by_item:true});
      var factsPort=factsScroll.render(true);
      factsPort.classList.add("nflx-descr-facts-scroll");
      details.parentNode.insertBefore(factsPort,details);
      factsScroll.append(details);
      $(details).on("hover:focus.nflxDescription hover:hover.nflxDescription hover:touch.nflxDescription", ".nflx-descr-fact",function(){lastFact=this;item.last=this;factsScroll.update(this);});
    }
    function focusDescription(target){
      if(!target)return;
      item.last=target;Lampa.Controller.collectionFocus(target,root);
      if(details && details.contains(target)){lastFact=target;if(factsScroll)factsScroll.update(target);}
    }
    function facts(){return details?Array.from(details.querySelectorAll(".nflx-descr-fact.selector")):[];}
    var frame=null,disposed=false,opened=false;
    // The native template appends two empty breaks. They must not count
    // towards the measured overflow of a short synopsis.
    while(text.lastChild && ((text.lastChild.nodeType===1 && text.lastChild.tagName==="BR") ||
      (text.lastChild.nodeType===3 && !text.lastChild.textContent.trim())))text.removeChild(text.lastChild);
    var reading=document.createElement("div");reading.className="nflx-descr-content";
    while(text.firstChild)reading.appendChild(text.firstChild);
    text.appendChild(reading);
    var layoutKey="";
    function arrange(){
      var details=root.querySelector(".full-descr__details"),head=root.querySelector(".items-line__head");
      var nodes=details?Array.from(details.children).filter(function(node){return node.classList.contains("full-descr__info")&&!node.hidden&&!node.classList.contains("hide");}):[];
      var width=text.clientWidth,rootStyle=window.getComputedStyle(root);
      var page=parseFloat(rootStyle.getPropertyValue("--nflx-detail-hero-height"))||window.innerHeight;
      var ds=details&&window.getComputedStyle(details),hs=head&&window.getComputedStyle(head),hintStyle=window.getComputedStyle(hint);
      function px(style,key){return style?parseFloat(style[key])||0:0;}
      var meta=details?details.getBoundingClientRect().height:0;
      var gap=px(ds,"paddingTop")+px(ds,"marginTop")+px(ds,"borderTopWidth")+hint.offsetHeight+px(hintStyle,"marginTop");
      if(!nodes.length)gap=hint.offsetHeight+px(hintStyle,"marginTop");
      var available=page-px(rootStyle,"paddingTop")-px(rootStyle,"paddingBottom")-(head?head.offsetHeight:0)-px(hs,"marginBottom");
      var line=parseFloat(window.getComputedStyle(text).lineHeight)||24;
      var natural=Math.max(line,reading.getBoundingClientRect().height);
      var height=Math.max(1,Math.ceil(descriptionHeightBudget(available,natural,meta,line,gap,nodes.length)));
      var key=[width,page,height,nodes.length].join(":");
      if(key!==layoutKey){
        layoutKey=key;text.style.setProperty("--nflx-description-height",height+"px");
      }
    }
    function refresh(){
      if(disposed || !text.isConnected || !text.clientWidth)return;
      arrange();
      var clipped=descriptionOverflows(text);
      text.classList.toggle("nflx-descr-clipped",clipped);
      hint.hidden=!clipped;
      if(clipped){text.setAttribute("role","button");text.setAttribute("aria-haspopup","dialog");}
      else{text.removeAttribute("role");text.removeAttribute("aria-haspopup");}
    }
    function schedule(){if(!disposed && frame===null)frame=requestAnimationFrame(function(){frame=null;refresh();});}
    function open(){
      if(disposed || opened || !descriptionOverflows(text) || !Lampa.Modal || !Lampa.Modal.open)return;
      var data=root.nflxDescriptionMovie || item.card || item.data && item.data.movie || {};
      // Copy the text already shown by the authorized native card. No
      // HTML injection or new network request. No selectors in the modal:
      // Lampa's own Modal.roll scrolls the content using DPAD up/down.
      var content=document.createElement("div");content.className="nflx-description-modal";
      content.textContent=String(text.innerText || text.textContent || "").trim();
      var sourceStyle=window.getComputedStyle(text);
      content.style.setProperty("--nflx-reader-font",sourceStyle.fontSize);
      content.style.setProperty("--nflx-reader-line",sourceStyle.lineHeight);
      var controller=Lampa.Controller && Lampa.Controller.enabled && Lampa.Controller.enabled().name || "full_descr";
      opened=true;
      try{Lampa.Modal.open({
        title:String(data.title || data.name || (String(Lampa.Storage.get("language","ru")).indexOf("ru")===0?"Подробно":"Details")),
        html:$(content),size:"full",scroll:{mask:false},
        onBack:function(){
          Lampa.Modal.close();opened=false;
          if(!disposed && root.isConnected){item.last=text;Lampa.Controller.toggle(controller);}
        }
      });
        var modal=Lampa.Modal.render && Lampa.Modal.render(),modalNode=modal && (modal.nodeType===1?modal:modal[0]);
        if(modalNode){
          modalNode.classList.add("nflx-description-reader");
          var modalHead=modalNode.querySelector(".modal__head"),title=modalHead && modalHead.querySelector(".modal__title");
          if(title){
            var sub=document.createElement("div");sub.className="nflx-reader-subtitle";
            sub.textContent=String(Lampa.Storage.get("language","ru")).indexOf("ru")===0?"Подробно":"Details";
            title.insertAdjacentElement("afterend",sub);
          }
          // Native max() runs before our reader skin is applied. Recompute
          // only this modal's scroll area using its actual final geometry.
          var scrollContent=modalNode.querySelector(".modal__body .scroll__content");
          if(scrollContent){
            var available=Math.max(1,window.innerHeight-scrollContent.getBoundingClientRect().top);
            scrollContent.style.maxHeight=Math.floor(available)+"px";
          }
        }
      }catch(error){opened=false;throw error;}
    }
    $(text).on("hover:enter.nflxDescription",open);
    $(text).on("hover:focus.nflxDescription",function(){item.last=text;schedule();});
    var observer=typeof ResizeObserver==="function"?new ResizeObserver(schedule):null;
    if(observer){observer.observe(text);observer.observe(reading);observer.observe(root);var header=root.querySelector(".items-line__head"),details=root.querySelector(".full-descr__details");if(header)observer.observe(header);if(details)observer.observe(details);}
    root.nflxDescriptionRefresh=schedule;
    window.addEventListener("resize",schedule);
    if(typeof item.use==="function")item.use({
      onController:function(controller){
        if(!controller || typeof controller.toggle!=="function")return;
        var nativeToggle=controller.toggle;
        controller.toggle=function(){
          item.last=descriptionFocusTarget(root,text,item.last);refresh();
          return nativeToggle.apply(this,arguments);
        };
        ["left","right","up","down"].forEach(function(direction){
          var nativeMove=controller[direction];
          controller[direction]=function(){
            var list=facts(),active=root.querySelector(".focus"),index=list.indexOf(active);
            if(index>=0){
              if(direction==="up")return focusDescription(text);
              if(direction==="left" || direction==="right")return focusDescription(list[index+(direction==="right"?1:-1)] || active);
              if(direction==="down")return item.emit("down");
            }
            if(active===text && direction==="down" && list.length)return focusDescription(list.indexOf(lastFact)>=0?lastFact:list[0]);
            if(nativeMove)return nativeMove.apply(this,arguments);
          };
        });
      },
      onToggle:function(){opened=false;schedule();},
      onDestroy:function(){
        disposed=true;if(frame!==null)cancelAnimationFrame(frame);
        if(observer)observer.disconnect();
        window.removeEventListener("resize",schedule);
        $(text).off(".nflxDescription");delete root.nflxDescriptionRefresh;
        if(details)$(details).off(".nflxDescription");
        if(factsScroll)factsScroll.destroy();
      }
    });
    schedule();
  }
  // Each native row is a viewport-sized section. Keep its own controller,
  // horizontal Scroll, item instances and original enter callbacks.
  function detailSectionPreviewData(kind,data) {
    if(!data || data.adult || data.blocked || data.lgbt)return null;
    var parts=[],title="",text="",path="";
    if(kind==="cards"){
      title=String(data.title || data.name || "");
      if(!title)return null;
      var date=String(data.release_date || data.first_air_date || "");
      if(/^\d{4}/.test(date))parts.push(date.slice(0,4));
      var rating=Number(data.vote_average);
      if(isFinite(rating)&&rating>0)parts.push("TMDB "+rating.toFixed(1));
      text=String(data.overview || "");path=data.backdrop_path || "";
    }else if(kind==="episodes"){
      if(data.episode_number==null)return null;
      var ru=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;
      title=String(data.name || (ru?"Серия ":"Episode ")+data.episode_number);
      if(data.season_number!=null)parts.push((ru?"Сезон ":"Season ")+data.season_number);
      parts.push((ru?"Серия ":"Episode ")+data.episode_number);
      if(data.air_date)parts.push(String(data.air_date));
      if(Number(data.runtime)>0)parts.push(data.runtime+(ru?" мин":" min"));
      text=String(data.overview || "");path=data.still_path || "";
    }else if(kind==="persons"){
      title=String(data.name || "");if(!title)return null;
      if(data.character)parts.push(String(data.character));
      if(data.job)parts.push(String(data.job));
      path=data.profile_path || "";
    }else if(kind==="discuss"){
      text=String(data.text || data.comment || "").trim();
      if(!text)return null;
      title=String(data.email || data.author || (String(Lampa.Storage.get("language","ru")).indexOf("ru")===0?"Комментарий":"Comment"));
      if(data.liked!=null)parts.push((Number(data.liked)>0?"+":"")+String(data.liked));
    }else return null;
    return {title:title,meta:parts.join(" · "),text:text,path:path};
  }
  // Context belongs to the original full activity, never the focused card.
  function relatedOwnerTitle(event) {
    var link=event && event.link, movie=null;
    if(link && link.props && typeof link.props.get==="function")movie=link.props.get("movie");
    if(!movie && link && link.object)movie=link.object.card;
    return String(movie && (movie.title || movie.name || movie.original_title || movie.original_name) || "").trim();
  }
  function detailSectionLabel(root,heading) {
    var nativeLabel=heading && heading.textContent.trim();
    if(nativeLabel)return nativeLabel;
    var labels=[
      ["description","full_detail","Подробно","Details"],
      ["metadata_chart","title_metadata","Метаданные","Metadata"],
      ["metadata_tags","title_moods","Настроение","Mood"],
      ["episodes","full_series_release","Серии","Episodes"],
      ["persons","title_actors","Актёры","Cast"],
      ["discuss","title_comments","Комментарии","Comments"]
    ];
    var ru=String(Lampa.Storage.get("language","ru")).indexOf("ru")===0;
    for(var i=0;i<labels.length;i++){
      var row=labels[i];
      if(root.classList.contains("nflx-detail-page--"+row[0])){
        var translated=Lampa.Lang && Lampa.Lang.translate(row[1]);
        return translated && translated!==row[1]?translated:row[ru?2:3];
      }
    }
    return "";
  }
  function decorateDetailSectionHeading(root,owner) {
    if(!root || !owner || root.classList.contains("nflx-related-scope"))return;
    var head=root.querySelector(".items-line__head"),heading=head && head.querySelector(".items-line__title");
    if(!head || !heading)return;
    var current=head.querySelector(".nflx-detail-section-owner");
    if(current){current.textContent=owner;current.title=owner;return;}
    // Save the native title as plain text BEFORE any DOM changes. Keep
    // the native title node itself as the visible second line.
    var label=detailSectionLabel(root,heading);
    if(!label)return;
    var name=document.createElement("div"),stack=document.createElement("div");
    name.className="nflx-detail-section-owner";name.textContent=owner;name.title=owner;
    stack.className="nflx-detail-section-heading";
    heading.textContent=label;
    heading.classList.add("nflx-detail-section-label");
    head.insertBefore(stack,heading);
    stack.appendChild(name);
    stack.appendChild(heading);
  }
  function decorateRelatedHeading(root,owner) {
    if(!root || !owner)return;
    var heading=root.querySelector(".items-line__head .items-line__title");
    if(!heading)return;
    var current=heading.querySelector(".nflx-related-owner");
    if(current){current.textContent=owner;current.title=owner;return;}
    var label=heading.textContent.trim();
    if(!label)return;
    var name=document.createElement("span"),separator=document.createElement("span"),section=document.createElement("span");
    name.className="nflx-related-owner";name.textContent=owner;name.title=owner;
    separator.className="nflx-related-separator";separator.textContent="/";separator.setAttribute("aria-hidden","true");
    section.className="nflx-related-label";section.textContent=label;
    heading.classList.add("nflx-related-heading");
    heading.replaceChildren(name,separator,section);
  }
  function installRelatedCatalog(root,item,event) {
    decorateRelatedHeading(root,relatedOwnerTitle(event));
    var source=event.data && event.data.source || event.link && event.link.object && event.link.object.source || "";
    attachCatalogHero(item,{source:source,detail:event.link && event.link.object},"related",true);
  }
  function descriptionFactNames(values) {
    if(typeof values==="string")return values.trim();
    if(!Array.isArray(values))return "";
    return values.map(function(value){return typeof value==="string"?value:value && (value.name || value.title) || "";}).map(function(value){return String(value).trim();}).filter(Boolean).filter(function(value,i,list){return list.indexOf(value)===i;}).join(", ");
  }
  function descriptionFacts(data,ru,services) {
    var facts=[];
    function add(id,label,value){
      if(value===null || value===undefined || String(value).trim()==="")return;
      facts.push({id:id,label:label,value:String(value)});
    }
    function positive(n){n=Number(n);return isFinite(n)&&n>0?n:null;}
    function names(values){return descriptionFactNames(values);}
    function money(n){return formatDetailBudget(n);}
    var countries="";
    try{countries=services.countries?names(services.countries(data)):"";}catch(error){}
    if(!countries)countries=names(data.production_countries || data.countries || data.origin_country);
    var genres=names(data.genres || data.genre);
    if(!genres && Array.isArray(data.genre_ids))try{genres=services.genres?names(services.genres(data)):"";}catch(error){}
    var original=data.original_title || data.original_name || data.originalTitle || data.originalName;
    add("original",ru?"Оригинальное название":"Original title",original);
    add("release",ru?"Дата релиза":"Release date",services.date(data));
    add("countries",ru?"Страны":"Countries",countries);
    add("genres",ru?"Жанры":"Genres",genres);
    add("production",ru?"Производство":"Production",names(data.production_companies || data.productionCompanies || data.companies));
    add("budget",ru?"Бюджет":"Budget",money(data.budget));
    add("revenue",ru?"Мировые сборы":"Revenue",money(data.revenue));
    var runtime=positive(data.runtime) || positive(Array.isArray(data.episode_run_time)&&data.episode_run_time[0]);
    if(runtime)add("runtime",ru?"Продолжительность":"Runtime",runtime+(ru?" мин":" min"));
    add("seasons",ru?"Сезоны":"Seasons",positive(data.number_of_seasons));
    add("episodes",ru?"Серии":"Episodes",positive(data.number_of_episodes));
    add("language",ru?"Язык оригинала":"Original language",data.original_language?services.language(data.original_language):"");
    add("spoken",ru?"Языки":"Spoken languages",names(data.spoken_languages));
    add("networks",ru?"Телеканалы / платформы":"Networks",names(data.networks));
    add("creators",ru?"Создатели":"Created by",names(data.created_by));
    if(data.status)add("status",ru?"Статус":"Status",services.status(data.status));
    var pg="";try{pg=services.pg?services.pg(data):"";}catch(error){}
    add("certification",ru?"Возрастной рейтинг":"Age rating",pg);
    var ratings=[["TMDB",data.vote_average],["IMDb",data.imdb_rating],[ru?"Кинопоиск":"Kinopoisk",data.kp_rating]].filter(function(pair){return positive(pair[1])!==null;}).map(function(pair){return pair[0]+" "+Math.min(10,Number(pair[1])).toFixed(1);});
    add("ratings",ru?"Рейтинги":"Ratings",ratings.join(" · "));
    return facts;
  }
  function enrichDescriptionDetails(item,root,movie) {
    var data=movie || root.nflxDescriptionMovie || item.card || item.data && item.data.movie;
    var details=root.querySelector(".full-descr__details");
    if(!data || !details || data.adult)return;
    root.nflxDescriptionMovie=data;
    var ru=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;
    var tmdb=Lampa.Api && Lampa.Api.sources && Lampa.Api.sources.tmdb;
    function translated(key,fallback){
      try{var value=Lampa.Lang && Lampa.Lang.translate(key);if(value && value!==key)return value;}catch(error){}
      return fallback;
    }
    var facts=descriptionFacts(data,ru,{
      date:detailReleaseLabel,
      countries:function(movie){return tmdb && tmdb.parseCountries?tmdb.parseCountries(movie):[];},
      genres:function(movie){return tmdb && tmdb.getGenresNameFromIds?tmdb.getGenresNameFromIds(catalogMediaType(movie),movie.genre_ids):[];},
      pg:function(movie){return tmdb && tmdb.parsePG?tmdb.parsePG(movie):"";},
      status:function(status){return translated("tv_status_"+String(status).toLowerCase().replace(/ /g,"_"),status);},
      language:function(code){try{if(typeof Intl.DisplayNames==="function")return new Intl.DisplayNames([ru?"ru":"en"],{type:"language"}).of(code)||code;}catch(error){}return code;}
    });
    // Preserve native date/country/budget nodes and use their values if a
    // provider does not supply enough structured data. Never invent values.
    var nativeNodes={
      release:details.querySelector(".full-descr__info:not(.full--budget):not(.full--countries):not(.nflx-descr-fact)"),
      countries:details.querySelector(".full--countries"),
      budget:details.querySelector(".full--budget")
    };
    var keep=new Set();
    facts.forEach(function(fact){
      var box=details.querySelector('[data-nflx-fact="'+fact.id+'"]') || nativeNodes[fact.id];
      if(!box){
        box=document.createElement("div");var name=document.createElement("div"),value=document.createElement("div");
        box.className="full-descr__info";name.className="full-descr__info-name";value.className="full-descr__info-body";box.appendChild(name);box.appendChild(value);
      }
      box.classList.add("nflx-descr-fact","selector");
      box.setAttribute("role","group");box.setAttribute("tabindex","0");
      box.setAttribute("data-nflx-fact",fact.id);
      var name=box.querySelector(".full-descr__info-name"),value=box.querySelector(".full-descr__info-body");
      if(name&&value){name.textContent=fact.label;value.textContent=fact.value;}
      keep.add(box);details.appendChild(box);
    });
    Array.from(details.querySelectorAll(".nflx-descr-fact")).forEach(function(box){if(!keep.has(box))box.remove();});
    // Native placeholders with no actual information do not consume space.
    Object.keys(nativeNodes).forEach(function(key){var node=nativeNodes[key];if(node && !keep.has(node))node.remove();});
    if(root.nflxDescriptionRefresh)root.nflxDescriptionRefresh();
  }
  // The upstream full component owns the list of rows, including all
  // availability, profile, provider and content restrictions. Do not
  // reconstruct that list or let fullscreen geometry starve its lazy build.
  function groupNativeDetailRows(link) {
    function group(name,classes,label){
      var items=link.items.filter(function(item){var el=nativeDetailItemNode(item);return el && classes.some(function(c){return el.classList.contains(c);});});
      if(items.length<2)return;
      var first=nativeDetailItemNode(items[0]);
      if(first.closest(".nflx-detail-group"))return;
      var section=document.createElement("section");
      section.className="nflx-detail-page nflx-detail-group nflx-detail-group--"+name;
      var heading=first.querySelector(".items-line__head");
      if(heading){var title=heading.cloneNode(true),caption=title.querySelector(".nflx-detail-section-label");if(caption)caption.textContent=label;section.appendChild(title);}
      first.parentNode.insertBefore(section,first);
      items.forEach(function(item,index){
        var el=nativeDetailItemNode(item);if(index===0)el.classList.add("nflx-group-lead");section.appendChild(el);
        el.style.setProperty("background","transparent","important");
        // Retain every native row/controller. Only the vertical destination
        // is shared; up/down still visits each subtitle in order.
        item.use({onToggle:function(){link.scroll.update(section);}});
      });
    }
    var ru=String(Lampa.Storage.get("language","ru")).indexOf("ru")===0;
    group("metadata",["nflx-detail-page--metadata_chart","nflx-detail-page--metadata_tags"],ru?"Метаданные и настроения":"Metadata and moods");
    group("people",["nflx-detail-page--persons"],ru?"Создатели и актёры":"Crew and cast");
  }
  function ensureNativeDetailRows(link) {
    if(!link || link.destroyed || link.nflxEnsuringRows || !Array.isArray(link.rows) || !Array.isArray(link.items) || typeof link.emit!=="function")return null;
    var expected=link.rows.length,previous=link.view,port=link.scroll && link.scroll.render(true);
    if(!port || !port.isConnected)return null;
    link.nflxEnsuringRows=true;
    try{
      if(link.items.length<expected){
        // Native onScroll creates and appends exactly rows.slice(items.length,
        // size). Temporarily expand the window without replacing any data,
        // constructors, focus, scroll controller or TV mode.
        link.view=Math.max(Number(previous)||0,expected);
        var position=link.scroll && typeof link.scroll.position==="function"?Math.abs(Number(link.scroll.position())||0):0;
        link.emit("scroll",position);
      }
    }catch(error){
      console.warn("Netflix native full row creation",error);
      // A failure in a native or third-party callback must not leave the
      // successfully created rows trapped in a detached fragment.
      if(link.fragment && link.fragment.nodeType===11 && link.fragment.childNodes.length && link.scroll && typeof link.scroll.append==="function"){
        try{link.scroll.append(link.fragment);}catch(appendError){console.warn("Netflix native row append",appendError);}
      }
    }finally{
      link.view=previous;
      link.nflxEnsuringRows=false;
    }
    groupNativeDetailRows(link);
    var body=link.scroll && typeof link.scroll.body==="function"?link.scroll.body(true):port;
    var attached=link.items.filter(function(item){var el=nativeDetailItemNode(item);return el && body && body.contains(el);}).length;
    var report={expected:expected,created:link.items.length,attached:attached,sections:link.rows.map(function(row){return Array.isArray(row)?{type:row[0],title:row[1] && row[1].title || ""}:{type:row,title:""};})};
    link.nflxRowsReport=report;
    if(attached!==expected || report.created!==expected)console.warn("Netflix detail rows: incomplete",report);
    else if(!link.nflxRowsReported){link.nflxRowsReported=true;console.info("Netflix detail rows: complete",report);}
    return report;
  }
  function queueNativeDetailRows(event){
    var link=event.link,activity=event.object && event.object.activity || link && link.activity;
    if(!link || !activity || typeof activity.render!=="function")return;
    var slide=activity.render(true);
    if(!slide)return;
    if(slide.nflxEnsureDetailRows)return slide.nflxEnsureDetailRows();
    var frame=null,stopped=false;
    var port=link.scroll && link.scroll.render(true);
    function refreshVisibility(){
      if(!stopped && port && port.isConnected && Lampa.Layer && Lampa.Layer.visible)Lampa.Layer.visible(port);
    }
    // Fullscreen sections move farther than the native lazy-render window.
    // Recheck actual geometry after the scroll transform has settled.
    if(port){port.addEventListener("transitionend",refreshVisibility);port.addEventListener("webkitTransitionEnd",refreshVisibility);port.addEventListener("scroll",refreshVisibility,{passive:true});}
    function run(){
      if(stopped || link.destroyed || frame!==null)return;
      frame=requestAnimationFrame(function(){
        frame=null;
        if(!stopped && slide.isConnected && !link.destroyed){
          ensureNativeDetailRows(link);
          if(slide.nflxFixedArtRefresh)slide.nflxFixedArtRefresh();
        }
      });
    }
    slide.nflxEnsureDetailRows=run;
    slide.nflxEnsureDetailRowsCleanup=function(){
      stopped=true;if(frame!==null)cancelAnimationFrame(frame);
      if(port){port.removeEventListener("transitionend",refreshVisibility);port.removeEventListener("webkitTransitionEnd",refreshVisibility);port.removeEventListener("scroll",refreshVisibility);}
      delete slide.nflxEnsureDetailRows;delete slide.nflxEnsureDetailRowsCleanup;
    };
    run();
  }
  function episodeBadge(data,ru){
    if(!data || data.episode_number==null)return "";
    return (data.season_number==null?"":(ru?"С":"S")+data.season_number+" ")+(ru?"Э":"E")+data.episode_number;
  }
  function installDetailSection(event) {
    var kind=event.name,item=event.item;
    if(!item || typeof item.render!=="function" || kind==="start")return;
    if(["description","discuss","episodes","persons","cards","metadata_chart","metadata_tags"].indexOf(kind)<0)return;
    var root=item.render(true);
    if(!root || root.nflxDetailPage)return;
    root.nflxDetailPage=true;
    root.classList.add("nflx-detail-page","nflx-detail-page--"+kind);
    if(kind!=="cards")decorateDetailSectionHeading(root,relatedOwnerTitle(event));
    if(kind==="description"){var movie=descriptionMovie(event,item);installDescriptionExpansion(item,movie);enrichDescriptionDetails(item,root,movie);moveNativeDetailTags(event.link,item);return;}
    if(kind==="cards"){installRelatedCatalog(root,item,event);return;}
    if(kind==="discuss"){
      var empty=document.createElement("div");empty.className="nflx-comments-empty";empty.textContent="Здесь пока нет комментариев. Можно оставить первый.";root.querySelector(".items-line__body").insertAdjacentElement("beforebegin",empty);
      var action=null,commentsVisited=false;
      function focusCommentAction(){
        if(!action)return;
        commentsVisited=true;item.emit("toggle");
        Lampa.Controller.add("nflx_comment_action",{
          toggle:function(){Lampa.Controller.collectionSet(root);Lampa.Controller.collectionFocus(action,root);},
          up:function(){item.emit("up");},
          down:function(){
            var first=(item.items || []).find(function(card){return nativeDetailItemNode(card)!==action;});
            if(first){item.last=nativeDetailItemNode(first);item.toggle();}else item.emit("down");
          },
          left:function(){},right:function(){},back:function(){item.emit("back");}
        });Lampa.Controller.toggle("nflx_comment_action");
      }
      function labelCommentAction(){
        empty.hidden=(item.data.results || []).some(function(comment){return !!(comment.text || comment.comment);});
        var add=root.querySelector(".full-review-add");
        if(add && !add.querySelector(".nflx-comment-action")){
          var label=document.createElement("span");label.className="nflx-comment-action";
          label.textContent=String(Lampa.Storage.get("language","ru")).indexOf("ru")===0?"Оставить комментарий":"Add a comment";
          add.appendChild(label);
          action=add;add.setAttribute("role","button");add.setAttribute("aria-label",label.textContent);
          empty.insertAdjacentElement("beforebegin",add);
          $(add).off("hover:focus hover:touch").on("hover:focus hover:touch",function(){item.last=add;item.active=0;});
        }
      }
      item.use({onVisible:labelCommentAction,onToggle:labelCommentAction,onController:function(controller){
        var toggle=controller.toggle;
        controller.toggle=function(){if(action && (!commentsVisited || !item.last || item.last===action)){focusCommentAction();}else toggle();};
        controller.up=focusCommentAction;
      }});labelCommentAction();return;
    }
    if(kind==="persons")return;
    if(kind==="episodes"){
      function decorateEpisode(card){
        var node=nativeDetailItemNode(card),data=card && card.data;
        if(!node || !node.classList.contains("full-episode"))return;
        var badge=episodeBadge(data,String(Lampa.Storage.get("language","ru")).indexOf("ru")===0),num=node.querySelector(".full-episode__num");
        if(!badge || !num)return;
        node.classList.add("nflx-episode-tile");num.textContent=badge;
        node.setAttribute("aria-label",badge+(data.name?" · "+data.name:""));
      }
      function decorateEpisodes(){(item.items || []).forEach(decorateEpisode);}
      item.use({onAppend:decorateEpisode,onVisible:decorateEpisodes,onToggle:decorateEpisodes});decorateEpisodes();
    }
    if(["cards","episodes","persons","discuss"].indexOf(kind)<0)return;
    var body=root.querySelector(".items-line__body");
    if(!body)return;
    var preview=document.createElement("div"),art=document.createElement("div"),title=document.createElement("div"),meta=document.createElement("div"),text=document.createElement("div");
    preview.className="nflx-section-preview";preview.hidden=true;
    art.className="nflx-section-preview__art";art.setAttribute("aria-hidden","true");art.hidden=true;
    title.className="nflx-section-preview__title";meta.className="nflx-section-preview__meta";text.className="nflx-section-preview__text";
    [art,title,meta,text].forEach(function(node){preview.appendChild(node);});root.insertBefore(preview,body);
    var serial=0,last=null,dead=false;
    function show(data){
      if(dead || data===last)return;
      last=data;var model=detailSectionPreviewData(kind,data),version=++serial;
      art.hidden=true;art.textContent="";
      if(!model){
        preview.hidden=true;
        if(kind==="discuss"){preview.hidden=false;title.textContent=String(Lampa.Storage.get("language","ru")).indexOf("ru")===0?"Оставить комментарий":"Add a comment";meta.hidden=true;text.hidden=true;}
        return;
      }
      preview.hidden=false;
      title.textContent=model.title;meta.textContent=model.meta;text.textContent=model.text;
      meta.hidden=!model.meta;text.hidden=!model.text;
      if(model.path && Lampa.Api && Lampa.Api.img){
        var url;try{url=Lampa.Api.img(model.path,kind==="episodes"?"w780":kind==="persons"?"w500":"w1280");}catch(error){}
        if(url){
          var image=document.createElement("img");image.alt="";
          image.onload=function(){if(!dead && version===serial){art.replaceChildren(image);art.hidden=false;}};
          image.src=url;
        }
      }
    }
    function initial(){
      if(kind==="episodes"){
        var focused=(item.items || []).find(function(card){var node=nativeDetailItemNode(card);return node && node.classList.contains("focus");});
        if(focused)show(focused.data);
        return;
      }
      if(last)return;
      var results=item.data && item.data.results || event.data && event.data.results || [];
      var first=results.find(function(data){return detailSectionPreviewData(kind,data)!==null;});
      if(first)show(first);
    }
    if(typeof item.use==="function")item.use({
      onActive:function(active,data){try{show(data || active && active.data);}catch(error){console.warn("Netflix native section preview",kind,error);}},
      onToggle:function(){try{initial();}catch(error){console.warn("Netflix native section initial",kind,error);}},
      onDestroy:function(){dead=true;serial++;last=null;}
    });
    initial();
  }
  function nativeDetailItemNode(item) {
    var node=item && typeof item.render==="function" && item.render(true);
    return node && (node.nodeType===1?node:node[0]) || null;
  }
  function moveNativeDetailTags(link,description) {
    if(!link || !Array.isArray(link.items))return false;
    var desc=nativeDetailItemNode(description);
    var tags=desc && desc.querySelector(".full-descr__tags");
    if(!tags || !tags.childElementCount)return false;
    var start=link.items.find(function(item){
      var node=nativeDetailItemNode(item);
      return node && (node.matches(".full-start-new") || node.querySelector(".full-start-new"));
    });
    var node=nativeDetailItemNode(start),buttons=node && node.querySelector(".full-start-new__buttons");
    if(!buttons || typeof start.toggle!=="function" || typeof description.toggle!=="function")return false;
    if(!tags.nflxHeroDocked){
      tags.nflxHeroDocked=true;
      var originalToggle=description.toggle,fromHero=false;
      description.toggle=function(){
        if(fromHero){fromHero=false;return start.toggle();}
        return originalToggle.apply(this,arguments);
      };
      $(tags).find(".selector").on("hover:focus hover:hover hover:touch",function(){start.last=this;}).on("hover:enter",function(){fromHero=true;start.last=this;});
    }
    tags.classList.add("nflx-detail-tag-row");
    buttons.insertAdjacentElement("afterend",tags);
    return true;
  }
  function formatDetailBudget(value) {
    var number=Number(value);
    return isFinite(number) && number>0?"$ "+Math.round(number).toString().replace(/\B(?=(\d{3})+(?!\d))/g," "):"";
  }
  function enrichNativeDetail(event,section,movie) {
    var right=section.find(".full-start-new__right")[0], buttons=section.find(".full-start-new__buttons")[0];
    if(!right || !buttons || right.nflxDetailEnriched)return;
    right.nflxDetailEnriched=true;
    if(localCollectionCardKey(movie) && !buttons.querySelector(".nflx-named-collection-button")){
      var collectionButton=document.createElement("div");collectionButton.className="full-start__button selector nflx-named-collection-button";
      var label=document.createElement("span");label.textContent=namedCollectionRu()?"Коллекции":"Collections";collectionButton.appendChild(label);
      $(collectionButton).on("hover:enter",function(){namedCollectionPicker(movie);});
      buttons.appendChild(collectionButton);
    }
    var heading=right.querySelector(".full-start-new__title");
    var head=right.querySelector(".full-start-new__head");
    if(heading && head && heading.previousElementSibling===head)right.insertBefore(heading,head);
    var facts=document.createElement("div");facts.className="nflx-detail-facts";
    function fact(label,value){
      if(!value)return;
      var item=document.createElement("div"),name=document.createElement("span"),text=document.createElement("span");
      item.className="nflx-detail-fact";name.className="nflx-detail-fact-label";name.textContent=label;text.textContent=value;
      item.appendChild(name);item.appendChild(text);facts.appendChild(item);
    }
    function lang(key,fallback){var value=Lampa.Lang && Lampa.Lang.translate(key);return value && value!==key ? value : fallback;}
    var release=detailReleaseLabel(movie), countries=[];
    var tmdb=Lampa.Api.sources && Lampa.Api.sources.tmdb;
    try{if(tmdb && tmdb.parseCountries)countries=tmdb.parseCountries(movie)||[];}catch(error){}
    if(!countries.length) countries=(movie.production_countries || []).map(function(c){return c.name || c.iso_3166_1 || c;}).filter(Boolean);
    fact(lang("full_date_of_release","Дата релиза"),release);
    fact(lang("full_countries","Страны"),countries.join(", "));
    if(facts.childElementCount)right.insertBefore(facts,buttons);
    // Keep the native details (runtime, seasons, quality, status, addon badges).
    // Remove duplicated year/countries from the original short header only.
    if(head && release && countries.length) {
      var plain=String(head.textContent||"").replace(/\s+/g," ").trim();
      var year=release.slice(-4);
      if(plain===year+", "+countries.slice(0,5).join(" | ") || plain===year+" "+countries.slice(0,5).join(" | "))head.classList.add("nflx-detail-redundant");
    }
    var items=event.link && event.link.items;
    if(!Array.isArray(items))return;
    var description=items.find(function(item){var el=nativeDetailItemNode(item);return el && el.querySelector(".full-descr__text");});
    if(!description)return;
    installDescriptionExpansion(description,movie);
    var desc=nativeDetailItemNode(description);
    enrichDescriptionDetails(description,desc,movie);
    moveNativeDetailTags(event.link,description);
    // The full details section intentionally duplicates the hero facts.
  }
  // A bounded gate reuses the activity's loader; only the initial full
  // render is delayed, never native navigation on an already visible page.
  var detailGates=new WeakMap();
  function beginDetailGate(event) {
    var activity=event.object && event.object.activity;
    if(!activity || typeof activity.loader!=="function" || typeof activity.toggle!=="function" || detailGates.has(activity))return;
    var slide=activity.render(true);
    if(!slide)return;
    var gate={activity:activity,slide:slide,loader:activity.loader,toggle:activity.toggle,assets:0,requested:false,toggleRequested:false,finished:false,timer:null};
    detailGates.set(activity,gate);
    slide.classList.add("nflx-detail-preparing");
    function finish(force){
      if(gate.finished || !force && (!gate.requested || gate.assets))return;
      gate.finished=true;clearTimeout(gate.timer);
      if(activity.loader===gate.wrappedLoader)activity.loader=gate.loader;
      if(activity.toggle===gate.wrappedToggle)activity.toggle=gate.toggle;
      gate.slide.classList.remove("nflx-detail-preparing");
      if(gate.requested || force)gate.loader.call(activity,false);
      if(gate.toggleRequested && gate.slide.classList.contains("activity--active"))gate.toggle.call(activity);
    }
    gate.finish=finish;
    gate.wrappedLoader=function(status){
      if(status!==false)return gate.loader.apply(this,arguments);
      gate.requested=true;
      // Let all synchronous native listeners and groupButtons complete.
      Promise.resolve().then(function(){finish(false);});
    };
    gate.wrappedToggle=function(){gate.toggleRequested=true;};
    activity.loader=gate.wrappedLoader;activity.toggle=gate.wrappedToggle;
    gate.loader.call(activity,true);
    gate.timer=setTimeout(function(){finish(true);},4500);
  }
  function holdDetailAsset(event) {
    var activity=event.object && event.object.activity,gate=activity && detailGates.get(activity);
    if(!gate || gate.finished)return function(){};
    gate.assets++;
    var done=false;
    return function(){if(done)return;done=true;gate.assets=Math.max(0,gate.assets-1);gate.finish(false);};
  }
  // One scrolling surface, one artwork. The fixed header is only a gradient.
  // Never clone, blur, or repaint the artwork in response to scroll position.
  function detailHeaderInset(rootTop,headBottom) {
    return Math.max(0,Math.min(Math.max(0,rootTop),Math.max(0,headBottom)));
  }
  function configureDetailViewport(root,scroll) {
    if(!root || !scroll)return;
    if(root.nflxHeaderCleanup)root.nflxHeaderCleanup();
    scroll.classList.add("nflx-detail-scroll","nflx-detail-under-head");
    var frame=null, stopped=false, head=document.querySelector(".head"), nav=document.querySelector(".navigation-bar");
    function write(name,value){
      if(root.style.getPropertyValue(name)!==value)root.style.setProperty(name,value);
    }
    function measure(){
      frame=null;
      if(stopped || !root.isConnected)return;
      // The activity stays stationary while the native scroll moves its body.
      // Measure the activity, not the current position of the moving hero.
      var top=root.getBoundingClientRect().top;
      var inset=detailHeaderInset(top,head?head.getBoundingClientRect().bottom:top);
      var landscape=designNavigationIsSide(window.innerWidth,window.innerHeight);
      var bottom=nav && !landscape ? nav.getBoundingClientRect().height : 0;
      write("--nflx-detail-top-inset",inset+"px");
      write("--nflx-detail-hero-height",Math.max(1,window.innerHeight-bottom-Math.max(0,top-inset))+"px");
    }
    function schedule(){if(!stopped && frame===null)frame=requestAnimationFrame(measure);}
    var observer=typeof ResizeObserver==="function"?new ResizeObserver(schedule):null;
    if(observer){observer.observe(root);if(head)observer.observe(head);if(nav)observer.observe(nav);}
    window.addEventListener("resize",schedule);
    root.nflxHeaderCleanup=function(){
      stopped=true;if(frame!==null)cancelAnimationFrame(frame);
      if(observer)observer.disconnect();
      window.removeEventListener("resize",schedule);
      scroll.classList.remove("nflx-detail-under-head");
      root.style.removeProperty("--nflx-detail-top-inset");
      root.style.removeProperty("--nflx-detail-hero-height");
      root.nflxHeaderCleanup=null;root.nflxHeaderRefresh=null;
    };
    root.nflxHeaderRefresh=schedule;measure();
  }
  // Backdrop lives outside the moving body and never follows individual
  // card focus. The related-title block is an opaque separate scene.
  function detailBackdropVisibility(firstRelatedTop,viewportTop,viewportHeight) {
    if(!isFinite(firstRelatedTop))return 1;
    var range=Math.max(1,viewportHeight*.25);
    return Math.max(0,Math.min(1,(firstRelatedTop-viewportTop)/range));
  }
  var DETAIL_DIM_ALPHA=.90;
  function detailDimColor(alpha){return "rgba(0,0,0,"+alpha+")";}
  function shadeDetailRows(root) {
    Array.from(root.querySelectorAll(".nflx-detail-page:not(.nflx-detail-page--cards):not(.nflx-related-scope)")).forEach(function(row){
      if(row.parentNode && row.parentNode.classList.contains("nflx-detail-group")){row.style.setProperty("background","transparent","important");return;}
      row.style.setProperty("background-color",detailDimColor(DETAIL_DIM_ALPHA),"important");
      var descr=row.querySelector(".full-descr");
      if(descr)descr.style.setProperty("background","transparent","important");
    });
  }
  function mountFixedDetailArt(root,scroll,hero,image,poster) {
    if(!root || !scroll || !hero || !image)return false;
    if(root.nflxFixedArtCleanup)root.nflxFixedArtCleanup();
    var layer=document.createElement("div"),gradient=document.createElement("div"),side=document.createElement("div");
    layer.className="nflx-detail-fixed-art";
    if(poster)layer.classList.add("nflx-fixed-art--poster");
    layer.setAttribute("aria-hidden","true");image.className="nflx-fixed-art__image";image.alt="";
    // One stationary source image. Both gradient and uniform darkening
    // are painted above this same image in the scrolling section surfaces.
    layer.appendChild(image);root.insertBefore(layer,root.firstChild);
    root.classList.add("nflx-fixed-art-ready");
    hero.style.setProperty("background","transparent","important");
    gradient.className="nflx-hero-gradient";
    gradient.setAttribute("aria-hidden","true");
    gradient.style.cssText="position:absolute;top:0;right:0;bottom:0;left:0;z-index:-1;pointer-events:none;";
    side.style.cssText="position:absolute;top:0;right:0;bottom:0;left:0;pointer-events:none;";
    function configureGradient(){
      // The old left-to-right shading stays at the upper part of the hero.
      // Fade its contribution out before the bottom edge so the entire
      // bottom line has exactly the same 90% black alpha as the next row.
      gradient.style.background=window.innerWidth<=760
        ?"linear-gradient(to bottom,transparent 0%,transparent 24%,rgba(0,0,0,.55) 60%,"+detailDimColor(DETAIL_DIM_ALPHA)+" 100%)"
        :"linear-gradient(to bottom,transparent 0%,transparent 38%,rgba(0,0,0,.35) 58%,rgba(0,0,0,.68) 78%,"+detailDimColor(DETAIL_DIM_ALPHA)+" 100%)";
      side.style.background=window.innerWidth<=760?"none":"linear-gradient(to right,#000 0%,rgba(0,0,0,.92) 23%,rgba(0,0,0,.48) 56%,transparent 100%)";
      var mask="linear-gradient(to bottom,#000 0%,#000 55%,transparent 100%)";
      side.style.maskImage=mask;side.style.webkitMaskImage=mask;
    }
    gradient.appendChild(side);hero.insertBefore(gradient,hero.firstChild);
    configureGradient();shadeDetailRows(root);
    var moving=scroll.querySelector(".scroll__body"),observer=null,frame=null,until=0,dead=false,last="";
    function tick(now){
      frame=null;
      if(dead || !root.isConnected)return;
      var port=scroll.getBoundingClientRect(),rect=hero.getBoundingClientRect();
      if(port.height>0 && rect.height>0){
        var first=moving && moving.querySelector(".nflx-detail-page--cards");
        var visible=detailBackdropVisibility(first?first.getBoundingClientRect().top:Infinity,port.top,port.height).toFixed(4);
        if(visible!==last){last=visible;layer.style.opacity=visible;}
      }
      if(now<until)frame=requestAnimationFrame(tick);
    }
    function refresh(){if(dead)return;until=performance.now()+380;if(frame===null)frame=requestAnimationFrame(tick);}
    function resize(){configureGradient();refresh();}
    if(moving && typeof MutationObserver==="function"){
      observer=new MutationObserver(function(records){if(records.some(function(record){return record.type==="childList";}))shadeDetailRows(root);refresh();});observer.observe(moving,{attributes:true,attributeFilter:["style","class"],childList:true});
    }
    scroll.addEventListener("scroll",refresh,{passive:true});
    scroll.addEventListener("touchmove",refresh,{passive:true});
    if(moving){moving.addEventListener("transitionend",refresh);moving.addEventListener("webkitTransitionEnd",refresh);}
    window.addEventListener("resize",resize);
    root.nflxFixedArtRefresh=function(){shadeDetailRows(root);resize();};
    root.nflxFixedArtCleanup=function(){
      dead=true;if(frame!==null)cancelAnimationFrame(frame);
      if(observer)observer.disconnect();
      scroll.removeEventListener("scroll",refresh);scroll.removeEventListener("touchmove",refresh);
      if(moving){moving.removeEventListener("transitionend",refresh);moving.removeEventListener("webkitTransitionEnd",refresh);}
      window.removeEventListener("resize",resize);
      gradient.remove();layer.remove();hero.style.removeProperty("background");root.classList.remove("nflx-fixed-art-ready");
      delete root.nflxFixedArtCleanup;delete root.nflxFixedArtRefresh;
    };
    refresh();return true;
  }
  function decorateNativeDetail(event) {
    if (event.type !== "complite" && event.type !== "archive") return;
    if (!event.data || !event.data.movie || !event.object || !event.object.activity) return;
    var root = event.object.activity.render(), section = root.find(".full-start-new").first();
    if (!section.length) return;
    root.addClass("nflx-native-root");
    section.addClass("nflx-main-detail-hero");
    var scroll=event.link && event.link.scroll && event.link.scroll.render(true) || root.find(".scroll--mask").first()[0];
    configureDetailViewport(root[0],scroll);
    var movie = event.data.movie;
    var owner=String(movie.title || movie.name || movie.original_title || movie.original_name || "").trim();
    Array.from(root[0].querySelectorAll(".nflx-related-scope")).forEach(function(row){decorateRelatedHeading(row,owner);});
    Array.from(root[0].querySelectorAll(".nflx-detail-page:not(.nflx-detail-page--cards)")).forEach(function(row){decorateDetailSectionHeading(row,owner);});
    if (!root[0].classList.contains("nflx-fixed-art-ready") && !section.find(".nflx-detail-banner").length) {
      var target=section[0], paths=heroArtworkCandidates(movie);
      if(!movie.adult && paths.length && !target.nflxArtworkPending){
        target.nflxArtworkPending=true;
        var artReady=holdDetailAsset(event);
        loadHeroImage(paths.map(function(entry){return entry.url;}),function(image,url){
          target.nflxArtworkPending=false;
          if(!image || !target.isConnected || root[0].classList.contains("nflx-fixed-art-ready") || target.querySelector(".nflx-detail-banner")){artReady();return;}
          var chosen=paths.find(function(entry){return entry.url===url;});
          if(!mountFixedDetailArt(root[0],scroll,target,image,chosen && chosen.poster)){
            image.className="nflx-detail-banner";image.alt="";
            if(chosen && chosen.poster)image.classList.add("nflx-detail-banner--poster");
            target.prepend(image);
          }
          artReady();
        },3000);
      }
    }
    section.find(".nflx-detail-overview").remove();
    dockNativeReactions(section[0]);
    if(event.type === "complite") enrichNativeDetail(event,section,movie);
    var gate=detailGates.get(event.object.activity);if(gate)gate.root=root[0];
  }
