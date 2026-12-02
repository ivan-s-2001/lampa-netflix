  // Native bookmarks = category registers + folder tiles + media rails.
  // Native favorite = paginated contents. Keep both original component trees.
  // Keep the native registers and media-card factories, but show only the
  // selected collection, split into two independently paginated shelves.
  // Named local collections, inspired by Custom Favorites (levende).
  // Own storage and IDs; never change the user's native Favorite records.
  // Personalization is based on explicit library state, never on a global
  // request filter. Smart lists are computed views and never mutate bookmarks.
  function uniqueLibraryCards(cards){
    var seen=new Set();
    return cards.filter(function(card){var key=localCollectionCardKey(card);if(!key || seen.has(key))return false;seen.add(key);return true;});
  }
  function smartLibraryViews(native,local,ru,now){
    native=native || {};local=local || [];
    function get(key){return Array.isArray(native[key])?native[key]:[];}
    var all=uniqueLibraryCards(["book","like","look","scheduled","wath","viewed","continued","history","thrown"].reduce(function(cards,key){return cards.concat(get(key));},[]).concat(local.reduce(function(cards,entry){return cards.concat(entry.cards || []);},[])));
    var viewed=new Set(get("viewed").map(localCollectionCardKey)),thrown=new Set(get("thrown").map(localCollectionCardKey));
    var candidates=all.filter(function(card){var key=localCollectionCardKey(card);return !viewed.has(key) && !thrown.has(key);});
    function rating(card){var score=Number(card.vote_average);return Number.isFinite(score) && score>0 && score<=10?score:0;}
    function release(card){return Date.parse(card.first_air_date || card.release_date || "");}
    function view(id,ruName,enName,cards){return {id:"nflx-smart-"+id,name:ru?ruName:enName,cards:cards,smart:true};}
    var history=new Set(get("history").concat(get("look"),get("continued")).map(localCollectionCardKey));
    return [
      view("unwatched","Ещё не смотрел","Unwatched",candidates.filter(function(card){return !history.has(localCollectionCardKey(card));})),
      view("top","Лучшее в библиотеке","Top rated in library",candidates.filter(function(card){return rating(card)>=7.5;}).sort(function(a,b){return rating(b)-rating(a) || (Number(b.vote_count)||0)-(Number(a.vote_count)||0);})),
      view("recent","Недавние премьеры","Recent releases",candidates.filter(function(card){var date=release(card);return Number.isFinite(date) && date<=now && now-date<=365*86400000;}).sort(function(a,b){return release(b)-release(a);})),
      view("animation","Мультфильмы и аниме","Animation",candidates.filter(function(card){return (Array.isArray(card.genre_ids) && card.genre_ids.some(function(id){return Number(id)===16;})) || (Array.isArray(card.genres) && card.genres.some(function(g){return g && Number(g.id)===16;}));})),
      view("continue","Продолжить просмотр","Continue watching",uniqueLibraryCards(get("history").concat(get("look"),get("continued"))).filter(function(card){var key=localCollectionCardKey(card);return !viewed.has(key) && !thrown.has(key);}))
    ].filter(function(entry){return entry.cards.length;});
  }
  function allNamedLibraryViews(){
    var local=localCollectionStore(),native={};
    try{if(Lampa.Favorite && Lampa.Favorite.all)native=Lampa.Favorite.all() || {};}catch(error){}
    return local.concat(smartLibraryViews(native,local,namedCollectionRu(),Date.now()));
  }
  function isNamedLibraryType(type){return /^nflx-(?:local|smart)-/.test(String(type || ""));}
  function discoveryPolicy(){
    function value(key,fallback){return String(Lampa.Storage.get(key,fallback));}
    return {minimum:Number(value("nflx_discovery_rating","0"))||0,hideViewed:value("nflx_discovery_viewed","off")==="on",hideThrown:value("nflx_discovery_thrown","off")==="on",year:Number(value("nflx_discovery_year","0"))||0};
  }
  function discoveryRows(lines,policy,native){
    if(!Array.isArray(lines) || !policy || !policy.minimum && !policy.hideViewed && !policy.hideThrown && !policy.year)return lines;
    native=native || {};
    var viewed=new Set((native.viewed || []).map(localCollectionCardKey)),thrown=new Set((native.thrown || []).map(localCollectionCardKey));
    return lines.map(function(row){
      if(!row || !Array.isArray(row.results) || row.nflx_smart_row || row.type==="history" || row.type==="continued" || row.type==="look" || row.type==="book" || /continue|history|bookmark|favorite|watching/i.test(String(row.row_name || "")+" "+String(row.url || "")) || /продолжить|история|закладки|смотрю|избранное/i.test(String(row.title || "")))return row;
      var results=row.results.filter(function(card){
        if(!card || !card.id || !(card.title || card.name) || card.profile_path || card.known_for_department || card.media_type==="person" || card.media_type==="collection")return true;
        var key=localCollectionCardKey(card);
        if(policy.hideViewed && viewed.has(key) || policy.hideThrown && thrown.has(key))return false;
        var score=Number(card.vote_average);
        if(policy.minimum && Number.isFinite(score) && score>0 && score<policy.minimum)return false;
        var year=Number(String(card.release_date || card.first_air_date || "").slice(0,4));
        if(policy.year && year>0 && year<policy.year)return false;
        return true;
      });
      return results.length===row.results.length?row:Object.assign({},row,{results:results});
    }).filter(function(row){return row && (!Array.isArray(row.results) || row.results.length || !row.title);});
  }
  function configureDiscovery(comp,name){
    if(name!=="main" && name!=="category" || !comp || !comp.build)return;
    function apply(lines){
      try{return discoveryRows(lines,discoveryPolicy(),Lampa.Favorite && Lampa.Favorite.all?Lampa.Favorite.all():{});}catch(error){return lines;}
    }
    var build=comp.build;
    comp.build=function(lines){return build.call(this,apply(lines));};
    if(typeof comp.emit==="function"){
      var emit=comp.emit;
      comp.emit=function(event){
        var args=Array.prototype.slice.call(arguments,1);
        if(event==="next" && typeof args[0]==="function"){var done=args[0];args[0]=function(lines){return done.call(this,apply(lines));};}
        return emit.apply(this,[event].concat(args));
      };
    }
  }
  function installSmartDiscovery(){
    var ru=namedCollectionRu();
    if(Lampa.SettingsApi && Lampa.SettingsApi.addComponent && Lampa.SettingsApi.addParam){
      Lampa.SettingsApi.addComponent({component:"nflx_discovery",name:ru?"Умные подборки":"Smart discovery",icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 5h16M7 12h10M10 19h4" stroke-width="2" stroke-linecap="round"/></svg>'});
      function setting(key,title,description,values,initial){Lampa.SettingsApi.addParam({component:"nflx_discovery",param:{name:key,type:"select",values:values,default:initial},field:{name:title,description:description}});}
      var offOn={off:ru?"Нет":"Off",on:ru?"Да":"On"};
      setting("nflx_telemetry",ru?"Диагностика upstream":"Upstream telemetry",ru?"Разрешить унаследованный сетевой пинг с идентификатором устройства.":"Allow inherited network usage pings including device ID.",offOn,"off");
      setting("nflx_discovery_viewed",ru?"Скрывать просмотренное":"Hide watched",ru?"Только явно отмеченные просмотренными произведения в полках каталога.":"Only explicitly completed titles in discovery rows.",offOn,"off");
      setting("nflx_discovery_thrown",ru?"Скрывать брошенное":"Hide dropped",ru?"Закладки и история остаются без изменений.":"Library and history remain unchanged.",offOn,"off");
      setting("nflx_discovery_rating",ru?"Минимальный рейтинг TMDB":"Minimum TMDB rating",ru?"В полках каталога; произведения без оценки сохраняются.":"Discovery rows only; unrated titles remain.",{"0":ru?"Любой":"Any","6":"6+","7":"7+","7.5":"7.5+","8":"8+","9":"9+"},"0");
      setting("nflx_discovery_year",ru?"Год выпуска от":"Released since",ru?"В полках каталога; неизвестные даты сохраняются.":"Discovery rows only; unknown dates remain.",{"0":ru?"Любой":"Any","1990":"1990","2000":"2000","2010":"2010","2020":"2020","2025":"2025"},"0");
    }
    if(!Lampa.ContentRows || !Lampa.ContentRows.add)return;
    ["unwatched","top","recent","animation"].forEach(function(key,index){
      var names={unwatched:ru?"Из библиотеки: ещё не смотрел":"From library: unwatched",top:ru?"Из библиотеки: лучшее":"From library: top rated",recent:ru?"Из библиотеки: недавние премьеры":"From library: recent releases",animation:ru?"Из библиотеки: мультфильмы и аниме":"From library: animation"};
      Lampa.ContentRows.add({name:"nflx_smart_"+key,title:names[key],screen:["main"],index:index+2,call:function(){
        return function(done){
          var entry=allNamedLibraryViews().find(function(e){return e.id==="nflx-smart-"+key;});
          if(!entry || !entry.cards.length)return done();
          var lineModule=Lampa.Maker && Lampa.Maker.module && Lampa.Maker.module("Line");
          var params={emit:{onlyMore:function(){Lampa.Activity.push({component:"favorite",type:entry.id,title:entry.name,source:Lampa.Storage.field("source"),page:1,url:""});}}};
          if(lineModule)params.module=lineModule.toggle(lineModule.MASK.base,"Event");
          done({title:names[key],results:entry.cards.slice(0,20).map(function(card){return Object.assign({},card);}),total_pages:Math.ceil(entry.cards.length/20),row_name:"nflx_smart_"+key,nflx_smart_row:true,params:params});
        };
      }});
    });
  }
  function localCollectionStore(){
    var saved=Lampa.Storage.get("nflx_named_collections_v1",[]);
    if(typeof saved==="string")try{saved=JSON.parse(saved);}catch(error){saved=[];}
    return Array.isArray(saved)?saved.filter(function(entry){return entry && typeof entry.id==="string" && entry.id.indexOf("nflx-local-")===0 && typeof entry.name==="string" && Array.isArray(entry.cards);}):[];
  }
  function saveLocalCollections(list){Lampa.Storage.set("nflx_named_collections_v1",list);}
  function libraryMediaType(card){
    if(!card)return "movie";
    if(card.media_type==="tv" || card.media_type==="movie")return card.media_type;
    return card.first_air_date || card.original_name || card.name && !card.title || card.number_of_seasons?"tv":"movie";
  }
  function localCollectionCardKey(card){
    if(!card || !card.id || card.media_type==="person" || card.media_type==="collection" || card.profile_path || card.known_for_department)return "";
    return String(card.source || "tmdb")+":"+libraryMediaType(card)+":"+String(card.id);
  }
  function localCollectionToggle(list,id,card){
    var entry=list.find(function(item){return item.id===id;}),key=localCollectionCardKey(card);
    if(!entry || !key)return false;
    var index=entry.cards.findIndex(function(item){return localCollectionCardKey(item)===key;});
    if(index>=0){entry.cards.splice(index,1);return false;}
    // Save only media metadata, not handlers, account data or playback URLs.
    var clean={};
    ["id","source","media_type","title","name","original_title","original_name","release_date","first_air_date","poster_path","backdrop_path","vote_average","vote_count","genre_ids","genres","overview","original_language","number_of_seasons","number_of_episodes"].forEach(function(field){if(card[field]!=null)clean[field]=card[field];});
    clean.source=clean.source || "tmdb";
    entry.cards.unshift(clean);return true;
  }
  function localCollectionPage(list,params){
    var entry=list.find(function(item){return item.id===params.type;});
    if(!entry)return null;
    var all=entry.cards.filter(function(card){return !params.filter || (params.filter==="tv"?libraryMediaType(card)==="tv":libraryMediaType(card)==="movie");});
    var page=Math.max(1,Math.floor(Number(params.page)||1)),total=Math.ceil(all.length/20);
    return {results:all.slice((page-1)*20,page*20).map(function(card){return Object.assign({},card);}),page:page,total_pages:total};
  }
  function namedCollectionRu(){return String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;}
  function namedCollectionInput(initial,done){
    if(!Lampa.Input || !Lampa.Input.edit)return;
    Lampa.Input.edit({title:namedCollectionRu()?"Название коллекции":"Collection name",value:initial || "",free:true,nosave:true},function(value){
      var name=String(value || "").trim().slice(0,80);
      if(!name){Lampa.Controller.toggle("content");return;}
      done(name);
    });
  }
  function createNamedCollection(name,card){
    var list=localCollectionStore();
    if(list.some(function(item){return item.name.toLowerCase()===name.toLowerCase();})){
      if(Lampa.Noty)Lampa.Noty.show(namedCollectionRu()?"Коллекция уже существует":"Collection already exists");return null;
    }
    var id="nflx-local-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,10);
    list.push({id:id,name:name,cards:[]});
    if(card)localCollectionToggle(list,id,card);
    saveLocalCollections(list);return id;
  }
  function namedCollectionPicker(card){
    if(!localCollectionCardKey(card))return;
    var ru=namedCollectionRu(),list=localCollectionStore(),enabled=Lampa.Controller.enabled().name;
    var items=list.map(function(entry){return {title:entry.name,subtitle:entry.cards.length+"",collection:entry.id,selected:entry.cards.some(function(item){return localCollectionCardKey(item)===localCollectionCardKey(card);})};});
    items.push({title:ru?"+ Создать коллекцию":"+ New collection",create:true});
    Lampa.Select.show({title:ru?"Мои коллекции":"My collections",items:items,onBack:function(){Lampa.Controller.toggle(enabled);},onSelect:function(item){
      if(item.create){namedCollectionInput("",function(name){createNamedCollection(name,card);Lampa.Controller.toggle(enabled);});return;}
      var current=localCollectionStore(),added=localCollectionToggle(current,item.collection,card);saveLocalCollections(current);
      if(Lampa.Noty)Lampa.Noty.show(added?(ru?"Добавлено в коллекцию":"Added to collection"):(ru?"Удалено из коллекции":"Removed from collection"));
      Lampa.Controller.toggle(enabled);
    }});
  }
  function namedCollectionManage(id){
    var list=localCollectionStore(),entry=list.find(function(item){return item.id===id;});
    if(!entry)return;
    var ru=namedCollectionRu();
    Lampa.Select.show({title:entry.name,items:[{title:ru?"Переименовать":"Rename",action:"rename"},{title:ru?"Удалить коллекцию":"Delete collection",action:"delete"}],onBack:function(){Lampa.Controller.toggle("content");},onSelect:function(item){
      if(item.action==="rename"){namedCollectionInput(entry.name,function(name){
        var all=localCollectionStore(),target=all.find(function(e){return e.id===id;});
        if(target && !all.some(function(e){return e.id!==id && e.name.toLowerCase()===name.toLowerCase();})){target.name=name;saveLocalCollections(all);}
        Lampa.Activity.replace({nflx_collection:id});
      });return;}
      Lampa.Select.show({title:ru?"Удалить коллекцию?":"Delete collection?",items:[{title:ru?"Отмена":"Cancel",cancel:true},{title:ru?"Удалить":"Delete"}],onBack:function(){Lampa.Controller.toggle("content");},onSelect:function(option){
        if(!option.cancel){saveLocalCollections(localCollectionStore().filter(function(e){return e.id!==id;}));Lampa.Activity.replace({nflx_collection:"book"});}
        else Lampa.Controller.toggle("content");
      }});
    }});
  }
  function installNamedCollections(){
    var api=Lampa.Api;
    if(api && typeof api.favorite==="function" && !api.favorite.nflxLocalCollections){
      var original=api.favorite;
      function favorite(params,done,fail){
        if(!params || !isNamedLibraryType(params.type))return original.apply(this,arguments);
        var page=localCollectionPage(allNamedLibraryViews(),params);
        if(page && page.results.length)done(page);else if(fail)fail();
      }
      favorite.nflxLocalCollections=true;api.favorite=favorite;
    }
    if(Lampa.Maker && Lampa.Maker.map){
      var menu=Lampa.Maker.map("Card").Menu;
      if(menu && typeof menu.onCreate==="function" && !menu.onCreate.nflxLocalCollections){
        var originalMenu=menu.onCreate;
        function create(){
          var self=this;
          if(localCollectionCardKey(self.data) && !self.data.profile_path && !self.data.known_for_department && Array.isArray(self.menu_list)){
            self.menu_list.push({title:namedCollectionRu()?"Мои коллекции":"My collections",menu:function(){return [{title:namedCollectionRu()?"Добавить в коллекцию":"Add to collection",onSelect:function(){namedCollectionPicker(self.data);}}];}});
          }
          return originalMenu.apply(this,arguments);
        }
        create.nflxLocalCollections=true;menu.onCreate=create;
      }
    }
  }
  function injectNamedCollectionRows(lines){
    if(!Lampa.Maker || !Lampa.Maker.module || !Lampa.Maker.get)return lines;
    var lineModule=Lampa.Maker.module("Line"),registerModule=Lampa.Maker.module("Register");
    lines=Array.isArray(lines)?lines.slice():[];
    var rows=allNamedLibraryViews(),ru=namedCollectionRu();
    var index=lines.findIndex(function(row){return row && Array.isArray(row.results) && row.results.some(function(item){return item && item.count!=null && !item.id && typeof item.title==="string";});});
    var register=index>=0?Object.assign({},lines[index],{results:lines[index].results.slice()}):{results:[],params:{module:lineModule.toggle(lineModule.MASK.base,"More","Event"),items:{view:20}}};
    function tile(title,count,id,enter,manage){
      var emit={onEnter:enter};if(manage)emit.onLong=manage;
      return {title:title,count:count,nflx_collection:id,params:{module:registerModule.only("Line","Callback"),createInstance:function(data){return new (Lampa.Maker.get("Register",data))(data);},emit:emit}};
    }
    rows.forEach(function(entry){
      register.results.push(tile(entry.name,entry.cards.length,entry.id,function(){Lampa.Activity.replace({nflx_collection:entry.id});},entry.smart?null:function(){namedCollectionManage(entry.id);}));
      lines.push({type:entry.id,title:entry.name,results:[],params:{module:lineModule.toggle(lineModule.MASK.base,"Event")}});
    });
    register.results.push(tile(ru?"+ Создать":"+ Create",0,"nflx-create",function(){
      namedCollectionInput("",function(name){var id=createNamedCollection(name);if(id)Lampa.Activity.replace({nflx_collection:id});else Lampa.Controller.toggle("content");});
    }));
    if(index>=0)lines[index]=register;else lines.unshift(register);
    return lines;
  }
  function libraryCollectionRows(lines,object,services) {
    if(!Array.isArray(lines) || !lines.length)return lines;
    var keys=["look","scheduled","book","like","wath","viewed","continued","thrown"];
    var originals=lines.filter(function(row){return row && (keys.indexOf(row.type)>=0 || isNamedLibraryType(row.type)) && Array.isArray(row.results);});
    var registers=lines.find(function(row){return row && Array.isArray(row.results) && row.results.some(function(item){return item && item.count!=null && !item.id && typeof item.title==="string";});});
    if(!registers)return lines;
    if(!originals.length)return [Object.assign({},registers,{title:services.heading})].concat(lines.filter(function(row){return row!==registers;}));
    var available=originals.map(function(row){return row.type;});
    var selected=available.indexOf(object.nflx_collection)>=0?object.nflx_collection:(available.indexOf("book")>=0?"book":available[0]);
    object.nflx_collection=selected;
    var original=originals.find(function(row){return row.type===selected;});
    var selectedRegisters=registers.results.map(function(item){
      var type=item.nflx_collection || available.find(function(key){return services.label("title_"+key)===item.title;});
      if(type==="nflx-create")return item;
      if(!type)return item;
      var params=Object.assign({},item.params || {});
      params.emit=Object.assign({},params.emit || {},{onEnter:function(){if(object.nflx_collection!==type)services.switchCollection(type);}});
      var stats=typeof services.stats==="function"?services.stats(type):null;
      return Object.assign({},item,{nflx_collection:type,nflx_collection_stats:stats,params:params});
    });
    var first=Object.assign({},registers,{title:services.heading,results:selectedRegisters});
    var shelves=[];
    ["movies","tv"].forEach(function(media){
      var page=services.page(selected,media);
      if(!page || !Array.isArray(page.results) || !page.results.length)return;
      var items=page.results.map(function(card){
        var copy=Object.assign({},card);
        copy.params=Object.assign({},card.params || {});
        copy.params.emit=Object.assign({},copy.params.emit || {},{
          onEnter:function(){services.openCard(card);},
          onFocus:function(){services.focusCard(card);}
        });
        return copy;
      });
      var params=Object.assign({},original.params || {});
      params.emit=Object.assign({},params.emit || {},{onMore:function(){services.openAll(selected,media);}});
      // The native More module appends a focusable tile only when more
      // pages exist. Let it open the complete category, starting at page 1.
      shelves.push(Object.assign({},original,{title:services.label("menu_"+media),results:items,total_pages:Math.max(1,Number(page.total_pages)||1),params:params,nflx_collection_media:media}));
    });
    // An empty custom list remains selected; do not reveal other collections.
    // Preserve rows injected through the native ContentRows extension API.
    var extras=lines.filter(function(row){return row!==registers && originals.indexOf(row)<0;});
    return [first].concat(shelves,extras);
  }
  function configureLibraryCollections(comp) {
    if(!comp || typeof comp.build!=="function" || !comp.object)return;
    var build=comp.build,empty=comp.empty,object=comp.object;
    if(typeof empty==="function" && Lampa.Maker && Lampa.Maker.get)comp.empty=function(status){if(!status)return this.build([]);return empty.apply(this,arguments);};
    function label(key){return Lampa.Lang.translate(key);}
    function route(card){
      var data={component:"full",id:card.id,method:card.original_name || card.name?"tv":"movie",card:card,source:card.source || object.source || Lampa.Storage.field("source"),url:card.url || "",page:1};
      if(Lampa.Router && typeof Lampa.Router.call==="function")Lampa.Router.call("full",card);
      else Lampa.Activity.push(data);
    }
    comp.build=function(lines){
      try{
        lines=libraryCollectionRows(injectNamedCollectionRows(lines),object,{
          label:label,
          heading:String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0?"Мои коллекции":"My collections",
          stats:function(type){
            if(isNamedLibraryType(type)){var entry=allNamedLibraryViews().find(function(e){return e.id===type;});return entry?libraryCollectionStats(entry.cards):null;}
            var native=Lampa.Favorite;
            if(native && typeof native.get==="function")return libraryCollectionStats(native.get({type:type}));
            if(native && typeof native.all==="function"){
              var all=native.all();
              if(all && Array.isArray(all[type]))return libraryCollectionStats(all[type]);
            }
            return null;
          },
          page:function(type,filter){
            var page=null;
            // Native Api.favorite is synchronous and owns filtering/order.
            Lampa.Api.favorite({type:type,filter:filter,page:1},function(data){page=data;},function(){});
            return page;
          },
          switchCollection:function(type){Lampa.Activity.replace({nflx_collection:type});},
          openCard:route,
          focusCard:function(card){
            if(Lampa.Background && Lampa.Utils && typeof Lampa.Utils.cardImgBackground==="function")Lampa.Background.change(Lampa.Utils.cardImgBackground(card));
          },
          openAll:function(type,filter){
            Lampa.Activity.push({component:"favorite",type:type,filter:filter,page:1,url:"",source:object.source || Lampa.Storage.field("source"),title:(isNamedLibraryType(type)?(allNamedLibraryViews().find(function(e){return e.id===type;}) || {}).name || type:label("title_"+type))+" — "+label("menu_"+filter)});
          }
        });
      }catch(error){console.warn("Netflix library collections: native fallback",error);}
      return build.call(this,lines);
    };
  }
  function decorateNativeLibrary(comp,name) {
    var root=comp && comp.render && comp.render(true);
    if(!root || !root.classList || !comp.use || root.nflxLibraryInstalled)return comp;
    root.nflxLibraryInstalled=true;
    root.classList.add("nflx-library-screen",name==="bookmarks"?"nflx-library-overview":"nflx-library-contents");
    var dead=false,observer=null,frame=null,selectionInitialized=false;
    if(name==="bookmarks")configureLibraryCollections(comp);
    function decorate(){
      if(dead)return;
      if(name==="bookmarks"){
        var registerLine=(comp.items || []).find(function(item){
          var node=item && item.render && item.render(true);
          return node && node.querySelector(".register--line");
        });
        if(registerLine){
          (registerLine.items || []).forEach(function(item,index){
            var node=item && item.render && item.render(true);
            if(!node || !node.classList.contains("register--line"))return;
            var selected=!!(item.data && item.data.nflx_collection && item.data.nflx_collection===comp.object.nflx_collection);
            node.classList.toggle("nflx-library-selected",selected);
            node.setAttribute("aria-pressed",selected?"true":"false");
            if(selected && !selectionInitialized){registerLine.last=node;registerLine.active=index;selectionInitialized=true;}
          });
        }
        Array.from(root.querySelectorAll(".items-line")).forEach(function(row){
          if(row.querySelector(".register--line")){
            row.classList.add("nflx-library-registers");
            if(!row.querySelector(".nflx-library-register-title")){
              var head=row.querySelector(".items-line__head");
              if(!head){
                head=document.createElement("div");head.className="items-line__head";
                row.insertBefore(head,row.querySelector(".items-line__body") || row.firstChild);
              }
              var heading=head.querySelector(".items-line__title");
              if(!heading){heading=document.createElement("div");heading.className="items-line__title";head.prepend(heading);}
              heading.classList.add("nflx-library-register-title");
              if(!heading.textContent.trim()){
                heading.textContent=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0?"Мои коллекции":"My collections";
              }
            }
          }
          if(row.querySelector(".mapping--line > .card"))row.classList.add("nflx-uniform-rail","nflx-library-rail");
        });
      }
      root.classList.toggle("nflx-library-empty",!!root.querySelector(".empty"));
    }
    function schedule(){
      if(dead || frame!==null)return;
      frame=requestAnimationFrame(function(){frame=null;decorate();});
    }
    if(typeof MutationObserver==="function"){observer=new MutationObserver(schedule);observer.observe(root,{childList:true,subtree:true});}
    comp.use({
      onBuild:decorate,onAppend:schedule,onEmpty:schedule,onStart:schedule,
      onDestroy:function(){dead=true;if(observer)observer.disconnect();if(frame!==null)cancelAnimationFrame(frame);}
    });
    return comp;
  }
