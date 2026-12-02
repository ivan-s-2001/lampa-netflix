  function styleShell(){
    return [
      ".nflx-canvas { position:relative; width:100%; height:100vh; height:100dvh; overflow:hidden; background:var(--nflx-color-bg,#000); font-family:Roboto,Arial,sans-serif; }",
      ".nflx-canvas canvas { position:relative; display:block; width:100%; height:100%; touch-action:none; }",
      ".nflx-preview { position:absolute; top:0; left:0; width:100%; max-width:none; object-fit:cover; background:var(--nflx-color-bg,#000); display:none; }",
      ".nflx-preview { -webkit-mask-image:linear-gradient(to bottom,#000 38%,rgba(0,0,0,.95) 44.2%,rgba(0,0,0,.82) 51.64%,rgba(0,0,0,.62) 60.32%,rgba(0,0,0,.4) 70.24%,rgba(0,0,0,.22) 78.92%,rgba(0,0,0,.09) 86.36%,rgba(0,0,0,.03) 93.8%,transparent 100%); mask-image:linear-gradient(to bottom,#000 38%,rgba(0,0,0,.95) 44.2%,rgba(0,0,0,.82) 51.64%,rgba(0,0,0,.62) 60.32%,rgba(0,0,0,.4) 70.24%,rgba(0,0,0,.22) 78.92%,rgba(0,0,0,.09) 86.36%,rgba(0,0,0,.03) 93.8%,transparent 100%); }",
      ".nflx-btn { display:inline-flex; align-items:center; justify-content:center; min-height:var(--nflx-action-height); padding:var(--nflx-action-padding); border-radius:var(--nflx-radius-control); background:var(--nflx-color-control); color:var(--nflx-color-text); font-weight:700; }",
      ".nflx-error { position:relative; padding:6em 1.5em; text-align:center; }",
      ".nflx-error__text { font-size:1.4em; margin-bottom:.75em; }",
      ".nflx-error__url { color:var(--nflx-color-muted); margin-bottom:1.5em; overflow-wrap:anywhere; }",
      "body.nflx--active { background:var(--nflx-color-bg,#000); color:var(--nflx-color-text); }",
      "body.nflx--canvas-detail .wrap__content { padding-top:0; }",
      "body.nflx--active ::selection { background:var(--nflx-color-selected); color:var(--nflx-color-on-selected); }"
    ];
  }
