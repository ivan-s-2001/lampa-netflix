  function styleAccessibility(){
    return [
      "body.nflx-unified-shell.nflx-tv-light .nflx-person-ambient img {filter:none;opacity:.28;transform:none}",
      "body.nflx-unified-shell.nflx-tv-light .nflx-feed .nflx-feed-hero--has-poster .nflx-feed-art--poster img {filter:none;opacity:.16;transform:none}",
      "body.nflx-unified-shell.nflx-tv-light .nflx-catalog-hero__art img,body.nflx-unified-shell.nflx-tv-light .card > .card__view {transition:none!important}",
      "body.nflx-unified-shell.nflx-tv-light {--nflx-duration-fast:0ms;--nflx-duration-card:0ms;--nflx-duration-art:0ms}",
      "@media (prefers-reduced-motion:reduce) {",
      "  body.nflx-unified-shell {--nflx-duration-fast:0ms;--nflx-duration-card:0ms;--nflx-duration-art:0ms}",
      "  .nflx-btn,body.nflx-unified-shell .nflx-catalog-hero__art img,body.nflx-unified-shell .card > .card__view { transition:none!important; }",
      "}"
    ];
  }
