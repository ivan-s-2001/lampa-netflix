  function ap(cZ) {
    return !!(cZ.original_name || cZ.first_air_date || cZ.number_of_seasons);
  }
  function aq(cZ) {
    if (!(cZ.duration > 0) || !(cZ.time >= 0)) return "";
    var d0 = Math.max(0, Math.round((cZ.duration - cZ.time) / 60)),
      d1 = Math.floor(d0 / 60),
      d2 = d0 % 60,
      d3 = (d1 ? d1 + tr("nflx_hour_short") + " " : "") + d2 + tr("nflx_min_short");
    return tr("nflx_time_left").replace("{time}", d3);
  }
  function as(cZ) {
    var d0 = Lampa.Timeline;
    if (ap(cZ)) {
      var d1 = (Lampa.Storage.get("online_watched_last", "{}") || {})[Lampa.Utils.hash(cZ.original_title || cZ.original_name || "")];
      if (d1 && d1.episode) {
        var d2 = d0.view(Lampa.Utils.hash([d1.season, d1.season > 10 ? ":" : "", d1.episode, cZ.original_title || cZ.original_name].join("")));
        return {
          percent: d2.percent || 0,
          label: "S" + d1.season + ":E" + d1.episode,
          view: d2,
          season: d1.season,
          episode: d1.episode
        };
      }
      var d3 = d0.watched(cZ, true) || [],
        d4 = d3.length ? d3[d3.length - 1] : null;
      return d4 ? {
        percent: d4.view.percent || 0,
        label: "E" + d4.ep,
        view: d4.view,
        season: 1,
        episode: d4.ep
      } : {
        percent: 0,
        label: ""
      };
    }
    var d5 = d0.watched(cZ, true) || {
      percent: 0,
      time: 0,
      duration: 0
    };
    return {
      percent: d5.percent || 0,
      label: d5.percent ? aq(d5) : "",
      view: d5
    };
  }
  var au = {};
  function av(cZ, d0) {
    var d1 = cZ.tmdb_id;
    if (d1) {
      if (cZ.original_title) return d0(cZ.original_title);
      if (au[d1]) return d0(au[d1]);
      var d2 = cZ.media_type === "tv" ? "tv" : "movie";
      Lampa.Api.sources.tmdb.get(d2 + "/" + d1, {}, function (d3) {
        var d4 = d3.original_name || d3.original_title || "";
        d4 && (au[d1] = d4, d0(d4));
      }, function () {});
    }
  }
  function aw(cZ, d0, d1) {
    return Lampa.Utils.hash([d0, d0 > 10 ? ":" : "", d1, cZ].join(""));
  }
  function ax(cZ, d0, d1) {
    var d2 = Lampa.Timeline.view(aw(cZ, d0, d1));
    return d2.percent || 0;
  }
  function ay(cZ, d0, d1, d2) {
    var d3 = Lampa.Timeline.view(aw(cZ, d0, d1));
    d3.percent = d2 ? 95 : 0, d3.time = d2 && typeof d3.duration == "number" ? d3.duration * 0.95 : 0, Lampa.Timeline.update(d3);
  }
  function az(cZ) {
    return Lampa.Timeline.view(Lampa.Utils.hash(cZ));
  }
  function aA(cZ, d0) {
    if (d0.media_type !== "tv") return (az(cZ).percent || 0) >= 90;
    for (var d1 = d0.seasons || [], d2 = false, d3 = 0; d3 < d1.length; d3++) for (var d4 = 1; d4 <= (d1[d3].episode_count || 0); d4++) if (d2 = true, !ax(cZ, d1[d3].season_number, d4)) return false;
    return d2;
  }
  function aB(cZ, d0, d1) {
    if (d0.media_type !== "tv") {
      var d2 = az(cZ);
      d2.percent = d1 ? 95 : 0, d2.time = d1 && typeof d2.duration == "number" ? d2.duration * 0.95 : 0, Lampa.Timeline.update(d2);
      return;
    }
    for (var d3 = d0.seasons || [], d4 = 0; d4 < d3.length; d4++) for (var d5 = 1; d5 <= (d3[d4].episode_count || 0); d5++) ay(cZ, d3[d4].season_number, d5, d1);
  }
  function aC(cZ) {
    var d0 = cZ.view;
    !d0 || !d0.hash || (d0.percent = 0, d0.time = 0, Lampa.Timeline.update(d0));
  }
  function aD(cZ, d0, d1) {
    for (var d2 = 0; d2 < cZ.length; d2++) if (cZ[d2].season_number === d0) {
      if (d1 < (cZ[d2].episode_count || 0)) return {
        season: d0,
        episode: d1 + 1
      };
      var d3 = cZ[d2 + 1];
      return d3 && d3.season_number > 0 && (d3.episode_count || 0) > 0 ? {
        season: d3.season_number,
        episode: 1
      } : null;
    }
    return null;
  }
  function aE(cZ) {
    var d0 = Lampa.Favorite;
    if (!cZ.tmdb_id || !d0 || !d0.continues || !Lampa.Timeline) return null;
    for (var d1 = cZ.media_type === "tv" ? ["tv", "anime"] : ["movie", "anime"], d2 = 0; d2 < d1.length; d2++) for (var d3 = d0.continues(d1[d2]) || [], d4 = 0; d4 < d3.length; d4++) if (d3[d4].id === cZ.tmdb_id) {
      var d5 = as(d3[d4]);
      if (!d5.percent) return null;
      if (cZ.media_type !== "tv") return d5.percent >= 90 ? null : d5;
      if (d5.percent >= 90 && d5.season && d5.episode && cZ.seasons) {
        var d6 = aD(cZ.seasons, d5.season, d5.episode);
        if (d6) return {
          percent: 0,
          label: "S" + d6.season + ":E" + d6.episode,
          season: d6.season,
          episode: d6.episode
        };
      }
      return d5;
    }
    return null;
  }
