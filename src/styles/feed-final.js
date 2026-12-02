  function styleFeedFinal(){
    return [
      "/* Use the same logical resolution model for the TV/desktop feed. */",
      "body.nflx--feed .feed.nflx-feed {width:100%;max-width:none;font-size:calc(11.4 * var(--nflx-feed-dp))}",
      ".nflx-feed > .scroll,.nflx-feed > .scroll > .scroll__content,.nflx-feed > .scroll > .scroll__content > .scroll__body {width:100%;max-width:none}",
      ".nflx-feed .feed-item.nflx-feed-hero {width:100%;max-width:none}",
      ".nflx-feed .nflx-feed-meta {width:65%;max-width:48em}",
      ".nflx-feed .nflx-feed-meta.nflx-feed-meta--poster {width:76%;max-width:60em;grid-template-columns:clamp(7em,11vw,12em) minmax(0,1fr)}",
      ".nflx-feed .nflx-feed-meta .feed-item__buttons .simple-button {min-height:calc(24 * var(--nflx-feed-dp))}"
    ];
  }
