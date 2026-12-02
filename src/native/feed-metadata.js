  // Keep the native feed data, pagination, buttons and navigation.
  // Both upstream feed templates use different parents for title and info.
  // Move the existing nodes, especially the interactive button container.
  function normalizeFeedMetadata(item, card) {
    var meta=item.querySelector(".nflx-feed-meta");
    if(!meta){meta=document.createElement("div");meta.className="nflx-feed-meta";}
    var poster = card && card.poster_path && item.querySelector(".feed-item__poster-box");
    if (poster) {
      // Reuse the native image and its existing loading/error handlers.
      poster.classList.add("nflx-feed-poster");
      meta.classList.add("nflx-feed-meta--poster");
      item.classList.add("nflx-feed-hero--has-poster");
      if(poster.parentNode!==meta)meta.insertBefore(poster,meta.firstChild);
    }
    var fields=poster?[poster]:[];
    ["label", "title", "info", "tags", "descr", "buttons"].forEach(function (name) {
      var node = item.querySelector(".feed-item__" + name);
      if (node) fields.push(node);
    });
    // Late addon fields must keep the same reading order as the initial mount.
    // Move existing nodes only when necessary; native actions retain handlers.
    var cursor=meta.firstChild;
    fields.forEach(function(node){
      if(node!==cursor)meta.insertBefore(node,cursor);
      cursor=node.nextSibling;
    });
    if(meta.parentNode!==item)item.appendChild(meta);
    return meta;
  }
