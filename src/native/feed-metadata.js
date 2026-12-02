  // Keep the native feed data, pagination, buttons and navigation.
  // Both upstream feed templates use different parents for title and info.
  // Move the existing nodes, especially the interactive button container.
  function normalizeFeedMetadata(item, card) {
    var meta = document.createElement("div");
    meta.className = "nflx-feed-meta";
    var poster = card && card.poster_path && item.querySelector(".feed-item__poster-box");
    if (poster) {
      // Reuse the native image and its existing loading/error handlers.
      poster.classList.add("nflx-feed-poster");
      meta.classList.add("nflx-feed-meta--poster");
      item.classList.add("nflx-feed-hero--has-poster");
      meta.appendChild(poster);
    }
    ["label", "title", "info", "tags", "descr", "buttons"].forEach(function (name) {
      var node = item.querySelector(".feed-item__" + name);
      if (node) meta.appendChild(node);
    });
    item.appendChild(meta);
    return meta;
  }
