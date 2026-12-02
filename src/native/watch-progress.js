  // Display-only projection of the native, profile-specific timeline.
  // Never create history entries or invent series-wide completion.
  function watchPercent(value){
    var n=Number(value);
    return Number.isFinite(n)?Math.max(0,Math.min(100,n)):0;
  }
  function latestSeriesRoad(records,key){
    if(!records || !key)return null;
    var episodes=new Map();
    Object.keys(records).forEach(function(hash){
      var road=records[hash];
      if(!road || typeof road!=="object" || road.card!==key)return;
      var season=Number(road.season),episode=Number(road.episode),updated=Number(road.updated)||0;
      if(!Number.isInteger(season) || season<0 || !Number.isInteger(episode) || episode<1)return;
      var id=season+":"+episode,prior=episodes.get(id);
      if(!prior || updated>=prior.updated)episodes.set(id,{season:season,episode:episode,updated:updated,percent:watchPercent(road.percent),time:road.time,duration:road.duration});
    });
    var latest=null;
    episodes.forEach(function(road){
      if(road.percent<=0)return;
      if(!latest || road.updated>latest.updated || road.updated===latest.updated && (road.season>latest.season || road.season===latest.season && road.episode>latest.episode))latest=road;
    });
    return latest;
  }
  function nativeWatchProgress(card){
    var timeline=Lampa.Timeline;
    if(!card || !card.id || card.blocked || card.adult || card.lgbt || !timeline)return null;
    try{
      if(catalogMediaType(card)==="tv"){
        // Modern Timeline.link is provider-aware. Old clients may have only
        // hash-based season 1 records; do not guess at their latest episode.
        if(!card.original_name || typeof timeline.link!=="function" || typeof timeline.filename!=="function")return null;
        var link=timeline.link(card,1,1);
        return link && latestSeriesRoad(Lampa.Storage.get(timeline.filename(),{}),link.card);
      }
      if(!card.original_title || typeof timeline.watched!=="function")return null;
      var road=timeline.watched(card,true);
      if(typeof road==="number")road={percent:road};
      var percent=watchPercent(road && road.percent);
      return percent>0?{percent:percent,time:road.time,duration:road.duration}:null;
    }catch(error){return null;}
  }
  function progressDuration(seconds,ru){
    var minutes=Math.floor(Number(seconds)/60);
    if(!Number.isFinite(minutes) || minutes<=0)return "";
    var h=Math.floor(minutes/60),m=minutes%60;
    return (h?h+(ru?" ч":" h")+(m?" ":""):"")+(m?m+(ru?" мин":" min"):"");
  }
  function watchProgressLabel(road,ru){
    var percent=Math.round(watchPercent(road.percent)),duration=Number(road.duration),time=Number(road.time);
    var parts=[];
    if(road.season!==undefined)parts.push((ru?"Сезон ":"Season ")+road.season+" · "+(ru?"Серия ":"Episode ")+road.episode);
    parts.push((ru?"Просмотрено ":"Watched ")+percent+"%");
    if(Number.isFinite(duration) && Number.isFinite(time) && time>0 && duration>=time){
      var remaining=progressDuration(duration-time,ru);
      if(remaining)parts.push((ru?"Осталось ":"Remaining ")+remaining);
    }
    return parts.join(" · ");
  }
  function renderNativeWatchProgress(section,card){
    var right=section && section.querySelector(".full-start-new__right");
    if(!right)return;
    var buttons=right.querySelector(".full-start-new__buttons"),wrap=right.querySelector(".nflx-watch-progress");
    var road=nativeWatchProgress(card);
    if(!road || !buttons || buttons.parentNode!==right){
      if(wrap)wrap.remove();
      return;
    }
    if(!wrap){
      wrap=document.createElement("div");wrap.className="nflx-watch-progress";
      var text=document.createElement("div");text.className="nflx-watch-progress__label";
      var track=document.createElement("div");track.className="nflx-watch-progress__track";
      track.setAttribute("role","progressbar");track.setAttribute("aria-valuemin","0");track.setAttribute("aria-valuemax","100");
      var fill=document.createElement("div");fill.className="nflx-watch-progress__fill";
      track.appendChild(fill);wrap.appendChild(text);wrap.appendChild(track);right.insertBefore(wrap,buttons);
    }
    var label=watchProgressLabel(road,String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0);
    var textNode=wrap.querySelector(".nflx-watch-progress__label"),bar=wrap.querySelector(".nflx-watch-progress__track"),fillNode=wrap.querySelector(".nflx-watch-progress__fill");
    var percent=String(watchPercent(road.percent));
    if(textNode.textContent!==label)textNode.textContent=label;
    if(bar.getAttribute("aria-label")!==label)bar.setAttribute("aria-label",label);
    if(bar.getAttribute("aria-valuenow")!==percent)bar.setAttribute("aria-valuenow",percent);
    if(fillNode.style.width!==percent+"%")fillNode.style.width=percent+"%";
  }
