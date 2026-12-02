  function styleShell(){
    return [
      ".nflx-canvas { position:relative; width:100%; height:100vh; height:100dvh; overflow:hidden; background:#000000; font-family:Roboto,Arial,sans-serif; }",
      ".nflx-canvas canvas { position:relative; display:block; width:100%; height:100%; touch-action:none; }",
      ".nflx-preview { position:absolute; top:0; left:0; width:100%; max-width:none; object-fit:cover; background:#000; display:none; }",
      ".nflx-preview, body.nflx--detail .nflx-native-root .nflx-detail-banner { -webkit-mask-image:linear-gradient(to bottom,#000 38%,rgba(0,0,0,.95) 44.2%,rgba(0,0,0,.82) 51.64%,rgba(0,0,0,.62) 60.32%,rgba(0,0,0,.4) 70.24%,rgba(0,0,0,.22) 78.92%,rgba(0,0,0,.09) 86.36%,rgba(0,0,0,.03) 93.8%,transparent 100%); mask-image:linear-gradient(to bottom,#000 38%,rgba(0,0,0,.95) 44.2%,rgba(0,0,0,.82) 51.64%,rgba(0,0,0,.62) 60.32%,rgba(0,0,0,.4) 70.24%,rgba(0,0,0,.22) 78.92%,rgba(0,0,0,.09) 86.36%,rgba(0,0,0,.03) 93.8%,transparent 100%); }",
      ".nflx-btn { display:inline-flex; align-items:center; justify-content:center; min-height:48px; padding:.6em 1.5em; border-radius:.6em; background:#242424; color:#f1f1f1; font-weight:700; }",
      ".nflx-btn.focus, .nflx-btn:focus-visible { background:#f1f1f1; color:#000000; outline:3px solid #fff; outline-offset:3px; }",
      ".nflx-error { position:relative; padding:6em 1.5em; text-align:center; }",
      ".nflx-error__text { font-size:1.4em; margin-bottom:.75em; }",
      ".nflx-error__url { color:#b3b3b3; margin-bottom:1.5em; overflow-wrap:anywhere; }",
      "body.nflx--active { background:#000000; color:#f1f1f1; }",
      "body.nflx--canvas-detail .wrap__content { padding-top:0; }",
      ".nflx-headnav { display:none; }",
      "body.true--mobile.nflx--headnav .navigation-bar { display:none; }",
      "body.true--mobile.nflx--headnav .head__action.open--search, body.true--mobile.nflx--headnav .head__action.open--settings, body.true--mobile.nflx--headnav .nflx-headnav { display:flex; }",
      "body.true--mobile.nflx--headnav .nflx-headnav { margin-left:0; margin-right:.6em; }",
      "body.nflx--active ::selection { background:#f1f1f1; color:#000000; }",
      "@media (max-width:999px) {",
      "  body.nflx--active .nflx-canvas { padding-bottom:env(safe-area-inset-bottom,0px); box-sizing:border-box; }",
      "  body.nflx--active .head__body { padding-top:env(safe-area-inset-top,0px); }",
      "}"
    ];
  }
