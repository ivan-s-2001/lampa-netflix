  function styleCalendar(){
    return [
      "body.nflx--catalog .nflx-timetable-screen {width:100%;min-width:0;background:var(--nflx-color-bg,#000);color:var(--nflx-color-text,#fff)}",
      "body.nflx--catalog .nflx-timetable-screen > .scroll {mask-image:none!important;-webkit-mask-image:none!important}",
      "body.nflx--catalog .nflx-timetable-screen .nflx-calendar-header {box-sizing:border-box;padding:var(--nflx-space-12) var(--nflx-screen-inset) var(--nflx-space-16);min-height:calc(100 * var(--nflx-catalog-dp));display:flex;flex-direction:column;justify-content:center;gap:var(--nflx-space-6);background:var(--nflx-color-bg,#000)}",
      "body.nflx--catalog .nflx-timetable-screen .nflx-calendar-title {font-size:var(--nflx-font-row);font-weight:500;color:var(--nflx-color-muted,#b3b3b3)}",
      "body.nflx--catalog .nflx-timetable-screen .nflx-calendar-date {font-size:var(--nflx-font-hero);font-weight:600;line-height:1.2}",
      "body.nflx--catalog .nflx-timetable-screen .nflx-calendar-summary {font-size:var(--nflx-meta-size);color:#ddd;line-height:1.4;min-height:1.4em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      "body.nflx--catalog .nflx-timetable-screen .timetable {display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:var(--nflx-card-gap);padding:var(--nflx-space-4) var(--nflx-screen-inset) var(--nflx-space-24)}",
      "body.nflx--catalog .nflx-timetable-screen .timetable::after,body.nflx--catalog .nflx-timetable-screen .timetable__item::before {display:none}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__item {float:none;width:auto;min-width:0;box-sizing:border-box;background:var(--nflx-color-panel);color:var(--nflx-color-muted,#b3b3b3);border-radius:var(--nflx-poster-radius);min-height:calc(100 * var(--nflx-catalog-dp));padding:calc(10 * var(--nflx-catalog-dp));overflow:hidden}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__item--any {background:var(--nflx-color-raised,#292929);color:var(--nflx-color-text,#fff)}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__item.focus,body.nflx--catalog .nflx-timetable-screen .timetable__item.hover {background:var(--nflx-color-hover);color:var(--nflx-color-text,#fff);outline:var(--nflx-focus-width) solid var(--nflx-color-selected,#fff);outline-offset:0}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__inner {display:flex;flex-direction:column;gap:var(--nflx-space-8);padding:0;height:100%}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__date {position:static;font-size:var(--nflx-font-overview);font-weight:600;line-height:1.3}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__body {position:static;min-width:0;font-size:var(--nflx-meta-size);margin-top:auto;line-height:1.4}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__preview {margin-bottom:var(--nflx-space-4)}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__preview > img {width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:var(--nflx-radius-small)}"
    ];
  }
