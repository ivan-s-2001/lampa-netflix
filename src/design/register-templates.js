  function registerTemplates() {
    var catalogRules=styleCatalog();
    Lampa.Template.add("nflx_error", "<div class=\"nflx-error\"><div class=\"nflx-error__text\">" + tr("nflx_err_reach") + "</div><div class=\"nflx-error__url\"></div><div class=\"selector nflx-btn nflx-error__btn\">" + tr("nflx_retry") + "</div></div>"), Lampa.Template.add("nflx_style", "<style>" + catalogScopedStyles([].concat(
      styleShell(),
      styleDetailBase(),
      styleFeed(),
      catalogRules,
      styleDetailSections(),
      styleSeasons(),
      stylePerson(),
      styleLibrary(),
      styleTorrents(),
      styleCalendar(),
      styleEditorialSocial(),
      styleDetailRelatedReader(),
      styleShellLayers(),
      styleFeedFinal(),
      styleAccessibility()
    ),catalogRules).join("\n") + "</style>");
  }
