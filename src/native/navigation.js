  function addHeaderNavigation() {
    var cZ = function (d2, d3) {
        var d4 = $("<div class=\"head__action selector nflx-headnav\"><svg width=\"100%\" height=\"100%\"><use xlink:href=\"#sprite-" + d2 + "\"></use></svg></div>");
        return d4.on("hover:enter", d3), d4;
      },
      d0 = cZ("backward", function () {
        Lampa.Controller.back();
      }),
      d1 = cZ("home", function () {
        Lampa.Activity.push({
          url: "",
          title: Lampa.Lang.translate("title_main") + " - " + Lampa.Storage.field("source").toUpperCase(),
          component: "main",
          source: Lampa.Storage.field("source")
        });
      });
    Lampa.Head.render().find(".head__menu-icon").after(d0, d1);
  }
