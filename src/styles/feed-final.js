  function styleFeedFinal(){
    return [
      "/* Use the same logical resolution model for the TV/desktop feed. */",
      "body.nflx--feed .feed.nflx-feed:not(.nflx-feed--mobile) {width:100%;max-width:none;font-size:calc(11.4 * var(--nflx-feed-dp))}",
      ".nflx-feed:not(.nflx-feed--mobile) > .scroll,.nflx-feed:not(.nflx-feed--mobile) > .scroll > .scroll__content,.nflx-feed:not(.nflx-feed--mobile) > .scroll > .scroll__content > .scroll__body {width:100%;max-width:none}",
      ".nflx-feed:not(.nflx-feed--mobile) .feed-item.nflx-feed-hero {width:100%;max-width:none}",
      ".nflx-feed:not(.nflx-feed--mobile) .nflx-feed-meta {width:65%;max-width:48em}",
      ".nflx-feed:not(.nflx-feed--mobile) .nflx-feed-meta.nflx-feed-meta--poster {width:76%;max-width:60em;grid-template-columns:clamp(7em,11vw,12em) minmax(0,1fr)}",
      ".nflx-feed:not(.nflx-feed--mobile) .nflx-feed-meta .feed-item__buttons .simple-button {min-height:calc(24 * var(--nflx-feed-dp))}",
      ".nflx-feed:not(.nflx-feed--mobile) .nflx-feed-nav button {min-width:calc(22 * var(--nflx-feed-dp));min-height:calc(22 * var(--nflx-feed-dp))}"
    ];
  }
