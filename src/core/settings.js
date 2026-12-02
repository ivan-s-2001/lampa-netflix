  function cT() {
    var cZ = function (d0) {
      Lampa.SettingsApi.addParam({
        component: "netflix",
        param: {
          name: "netflix_country",
          type: "select",
          values: d0,
          "default": "auto"
        },
        field: {
          name: tr("nflx_country"),
          description: tr("nflx_country_d")
        }
      });
    };
    new Lampa.Reguest().native(serverBaseUrl() + "/api/countries", function (d0) {
      for (var d1 = {
          auto: tr("nflx_auto")
        }, d2 = 0, d3 = d0 && d0.countries || []; d2 < d3.length; d2++) {
        var d4 = d3[d2];
        d1[d4.code] = d4.name;
      }
      cZ(d1);
    }, function () {
      return cZ({
        auto: tr("nflx_auto")
      });
    });
  }
  function registerSettings() {
    Lampa.Lang.add(cS), Lampa.SettingsApi.addComponent({
      component: "netflix",
      name: "Netflix",
      icon: "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\"><path d=\"M4 3h16v18H4zM7 6v12h10V6z\"/></svg>"
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_server",
        type: "input",
        values: "",
        "default": "",
        placeholder: tr("nflx_default")
      },
      field: {
        name: tr("nflx_server"),
        description: tr("nflx_server_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_preview",
        type: "select",
        values: {
          on: tr("nflx_on"),
          muted: tr("nflx_muted"),
          off: tr("nflx_off")
        },
        "default": "on"
      },
      field: {
        name: tr("nflx_preview"),
        description: tr("nflx_preview_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_trailer_preview",
        type: "select",
        values: {
          on: tr("nflx_on"),
          off: tr("nflx_off")
        },
        "default": "on"
      },
      field: {
        name: tr("nflx_trailer_preview"),
        description: tr("nflx_trailer_preview_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_continue",
        type: "select",
        values: {
          on: tr("nflx_on"),
          off: tr("nflx_off")
        },
        "default": "on"
      },
      field: {
        name: tr("nflx_continue"),
        description: tr("nflx_continue_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_glass",
        type: "select",
        values: {
          off: tr("nflx_off"),
          on: tr("nflx_on")
        },
        "default": "off"
      },
      field: {
        name: tr("nflx_glass"),
        description: tr("nflx_glass_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_row_gap",
        type: "select",
        values: {
          "0.4": tr("nflx_compact"),
          "0.8": tr("nflx_normal"),
          "1.6": tr("nflx_roomy")
        },
        "default": "0.8"
      },
      field: {
        name: tr("nflx_row_gap"),
        description: tr("nflx_row_gap_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_card_radius",
        type: "select",
        values: {
          "0.25": tr("nflx_default"),
          "0.6": tr("nflx_rounded"),
          "1.2": tr("nflx_round")
        },
        "default": "0.25"
      },
      field: {
        name: tr("nflx_corners"),
        description: tr("nflx_corners_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_synopsis",
        type: "select",
        values: {
          on: tr("nflx_on"),
          off: tr("nflx_off")
        },
        "default": "on"
      },
      field: {
        name: tr("nflx_synopsis"),
        description: tr("nflx_synopsis_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_card_text",
        type: "select",
        values: {
          on: tr("nflx_on"),
          off: tr("nflx_off")
        },
        "default": "on"
      },
      field: {
        name: tr("nflx_card_text"),
        description: tr("nflx_card_text_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_providers",
        type: "select",
        values: {
          off: tr("nflx_off"),
          on: tr("nflx_on")
        },
        "default": "on"
      },
      field: {
        name: tr("nflx_providers"),
        description: tr("nflx_providers_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_classics",
        type: "select",
        values: {
          off: tr("nflx_off"),
          on: tr("nflx_on")
        },
        "default": "on"
      },
      field: {
        name: tr("nflx_classics"),
        description: tr("nflx_classics_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_strip",
        type: "select",
        values: {
          icons: tr("nflx_strip_icons"),
          wordmarks: tr("nflx_strip_wordmarks"),
          pills: tr("nflx_strip_pills"),
          tiles: tr("nflx_strip_tiles")
        },
        "default": "icons"
      },
      field: {
        name: tr("nflx_strip"),
        description: tr("nflx_strip_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_card_cache",
        type: "select",
        values: {
          24: tr("nflx_size_tiny"),
          40: tr("nflx_size_small"),
          80: tr("nflx_size_normal"),
          160: tr("nflx_size_large")
        },
        "default": "80"
      },
      field: {
        name: tr("nflx_cache"),
        description: tr("nflx_cache_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_webp",
        type: "select",
        values: {
          on: tr("nflx_on"),
          off: tr("nflx_off")
        },
        "default": "on"
      },
      field: {
        name: tr("nflx_webp"),
        description: tr("nflx_webp_d")
      }
    }), Lampa.SettingsApi.addParam({
      component: "netflix",
      param: {
        name: "netflix_debug",
        type: "select",
        values: {
          off: tr("nflx_off"),
          on: tr("nflx_on")
        },
        "default": "off"
      },
      field: {
        name: tr("nflx_debug"),
        description: tr("nflx_debug_d")
      }
    });
    var ru=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;
    Lampa.SettingsApi.addParam({
      component:"netflix",
      param:{name:"netflix_background_mode",type:"select",values:{black:ru?"Чёрный":"Black",artwork:ru?"Цвет обложки":"Artwork color"},"default":"artwork"},
      field:{name:ru?"Фон интерфейса":"Interface background",description:ru?"Чёрный или тёмный оттенок изображения":"Black or dark artwork tint"}
    });
    var strengths={};for(var percent=0;percent<=100;percent+=10)strengths[String(percent)]=percent+"%";
    Lampa.SettingsApi.addParam({
      component:"netflix",
      param:{name:"netflix_background_strength",type:"select",values:strengths,"default":"50"},
      field:{name:ru?"Интенсивность подкрашивания":"Background tint intensity",description:ru?"0% — чёрный; 100% — максимальный тёмный оттенок":"0% — black; 100% — maximum dark tint"}
    });
  }
