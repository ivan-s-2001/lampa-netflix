  // Native UI owns its appearance. Legacy canvas options are not registered in Settings.
  function registerSettings() {
    Lampa.Lang.add(cS);
    var russian=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;
    Lampa.SettingsApi.addComponent({
      component:"nflx_appearance",
      name:russian?"Оформление":"Appearance",
      icon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="4" width="18" height="16" rx="3" stroke-width="2"/><path d="M3 9h18M9 9v11" stroke-width="2"/></svg>'
    });
    var ru=String(Lampa.Storage.get("language","ru")).toLowerCase().indexOf("ru")===0;
    Lampa.SettingsApi.addParam({
      component:"nflx_appearance",
      param:{name:"netflix_background_mode",type:"select",values:{black:ru?"Чёрный":"Black",artwork:ru?"Цвет изображения hero-блока":"Hero artwork color"},"default":"artwork"},
      field:{name:ru?"Фон интерфейса":"Interface background",description:ru?"Чёрный или тёмный оттенок фонового изображения hero-блока, без постеров":"Black or dark hero backdrop tint, excluding posters"},
       onChange:function(){setTimeout(function(){refreshAmbientSettings();},0);}
    });
    var strengths={};for(var percent=0;percent<=100;percent+=10)strengths[String(percent)]=percent+"%";
    Lampa.SettingsApi.addParam({
      component:"nflx_appearance",
      param:{name:"netflix_background_strength",type:"select",values:strengths,"default":"50"},
      field:{name:ru?"Интенсивность подкрашивания":"Background tint intensity",description:ru?"0% — чёрный; 100% — максимальный тёмный оттенок":"0% — black; 100% — maximum dark tint"},
       onChange:function(){setTimeout(function(){refreshAmbientSettings();},0);}
    });
  }
