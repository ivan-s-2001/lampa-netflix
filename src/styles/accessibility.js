  function styleAccessibility(){
    return [
      "body.nflx-unified-shell.nflx-tv-light .nflx-person-ambient img {filter:none;opacity:.28;transform:none}",
      "body.nflx-unified-shell.nflx-tv-light .nflx-feed .nflx-feed-hero--has-poster .nflx-feed-art--poster img {filter:none;opacity:.16;transform:none}",
      "body.nflx-unified-shell.nflx-tv-light .nflx-catalog-hero__art img,body.nflx-unified-shell.nflx-tv-light .card > .card__view {transition:none!important}",
      "@media (prefers-reduced-motion:reduce) {",
      "  .nflx-btn,body.nflx-unified-shell .nflx-catalog-hero__art img,body.nflx-unified-shell .card > .card__view { transition:none!important; }",
      "}"
    ];
  }
