  function installNativeTimetable(){
    if(!Lampa.Component.get)return;
    var Native=Lampa.Component.get("timetable");
    if(typeof Native!=="function" || Native.nflxTimetable)return;
    function Timetable(object){
      var comp=new Native(object),view=comp.render(),root=view && (view.nodeType===1?view:view[0]);
      if(!root || !root.classList)return comp;
      root.classList.add("nflx-timetable-screen","nflx-library-screen");
      var header=null,dead=false,frame=null,selected=null,resize=null;
      function ru(){return String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;}
      function show(day){
        if(!header || dead || !day)return;
        selected=day;
        var date=day.querySelector(".timetable__date"),body=day.querySelector(".timetable__body");
        header.querySelector(".nflx-calendar-date").textContent=date?date.textContent:"";
        var entries=body?Array.from(body.children).filter(function(node){return !node.classList.contains("timetable__preview");}).map(function(node){return node.textContent.trim();}).filter(Boolean):[];
        header.querySelector(".nflx-calendar-summary").textContent=entries.length?entries.join(" · "):(ru()?"Нет запланированных серий":"No scheduled episodes");
      }
      function fit(){
        if(dead || !header || !root.isConnected)return;
        var port=root.querySelector(":scope > .scroll");
        if(port && Lampa.Layer && Lampa.Layer.update)Lampa.Layer.update(port);
      }
      function mount(){
        if(dead || header)return;
        var port=root.querySelector(":scope > .scroll"),table=root.querySelector(".timetable");
        if(!port || !table)return;
        header=document.createElement("section");header.className="nflx-calendar-header";
        var caption=document.createElement("div");caption.className="nflx-calendar-title";caption.textContent=ru()?"Календарь выхода серий":"Episode calendar";
        var date=document.createElement("div");date.className="nflx-calendar-date";
        var summary=document.createElement("div");summary.className="nflx-calendar-summary";
        header.appendChild(caption);header.appendChild(date);header.appendChild(summary);
        root.insertBefore(header,port);port.mheight=header;
        Array.from(table.querySelectorAll(".timetable__item")).forEach(function(day){
          $(day).on("hover:focus hover:hover hover:touch",function(){show(day);});
        });
        show(table.querySelector(".timetable__item.focus") || table.querySelector(".timetable__item"));
        if(typeof ResizeObserver==="function"){resize=new ResizeObserver(fit);resize.observe(header);}
        fit();
      }
      function schedule(){if(dead || frame!==null)return;frame=requestAnimationFrame(function(){frame=null;mount();fit();});}
      var create=comp.create,start=comp.start,destroy=comp.destroy;
      comp.create=function(){var result=create.apply(this,arguments);mount();schedule();return result;};
      comp.start=function(){var result=start.apply(this,arguments);schedule();return result;};
      window.addEventListener("resize",schedule);
      comp.destroy=function(){dead=true;window.removeEventListener("resize",schedule);if(frame!==null)cancelAnimationFrame(frame);if(resize)resize.disconnect();return destroy.apply(this,arguments);};
      return comp;
    }
    Timetable.nflxTimetable=true;Lampa.Component.add("timetable",Timetable);
  }
