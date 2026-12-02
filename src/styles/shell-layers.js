  function styleShellLayers(){
    return [
      "body.nflx-unified-shell .head {position:fixed;top:0;left:0;right:0;width:100%;z-index:var(--nflx-layer-header);isolation:isolate;background:transparent!important;background-color:transparent!important;box-shadow:none!important;border-bottom:0!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}",
      "body.nflx-unified-shell .head::before {content:'';position:absolute;inset:0 0 calc(-1.6em) 0;z-index:var(--nflx-layer-underlay);pointer-events:none;background:linear-gradient(to bottom,rgba(var(--nflx-ambient-rgb,0,0,0),.92) 0%,rgba(var(--nflx-ambient-rgb,0,0,0),.62) 38%,rgba(var(--nflx-ambient-rgb,0,0,0),.22) 70%,rgba(var(--nflx-ambient-rgb,0,0,0),0) 100%)}",
      "body.nflx-unified-shell .head > .head__body {position:relative;background:transparent!important;background-color:transparent!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}",
      "body.nflx-unified-shell .activitys__slides > .activity {transition:none!important}",
      "body.nflx-unified-shell .activitys__slides > .activity:not(.activity--active) {visibility:hidden!important;opacity:0!important;pointer-events:none!important}",
      "body.nflx-unified-shell .activitys__slides > .activity.activity--active {visibility:visible}",
      "body.nflx-unified-shell .activity.nflx-detail-preparing .activity__body {opacity:0!important;pointer-events:none;transition:none!important}",
      "body.nflx-unified-shell,body.nflx-unified-shell #app {background:var(--nflx-color-bg,#000)!important}",
      "body.nflx-unified-shell #app > .background {display:none!important}",
      "body.nflx-unified-shell .activitys__slides > .activity {background:transparent!important}",
      "body.nflx-unified-shell .settings__content,body.nflx-unified-shell .modal__content,body.nflx-unified-shell .selectbox__content {background-color:var(--nflx-color-bg,#000)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}",
      "body.nflx-unified-shell .modal:not(.nflx-description-reader) .modal__content,body.nflx-unified-shell .selectbox__content {color:var(--nflx-color-text);border-radius:var(--nflx-radius-panel);box-sizing:border-box}",
      "body.nflx-unified-shell .modal:not(.nflx-description-reader) .modal__title {font-weight:600;line-height:1.3;color:var(--nflx-color-text)}",
      "body.nflx-unified-shell .selectbox__content .selector.focus,body.nflx-unified-shell .selectbox__content .selector.hover {outline:var(--nflx-focus-width) solid var(--nflx-color-selected);outline-offset:calc(-1 * var(--nflx-focus-width));border-radius:var(--nflx-radius-control)}"
    ];
  }
