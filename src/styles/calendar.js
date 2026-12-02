  function styleCalendar(){
    return [
      "body.nflx--catalog .nflx-timetable-screen {width:100%;min-width:0;background:var(--nflx-color-bg,#000);color:var(--nflx-color-text,#fff)}",
      "body.nflx--catalog .nflx-timetable-screen > .scroll {mask-image:none!important;-webkit-mask-image:none!important}",
      "body.nflx--catalog .nflx-timetable-screen .nflx-calendar-header {box-sizing:border-box;padding:calc(12 * var(--nflx-catalog-dp)) var(--nflx-screen-inset) calc(16 * var(--nflx-catalog-dp));min-height:calc(100 * var(--nflx-catalog-dp));display:flex;flex-direction:column;justify-content:center;gap:calc(6 * var(--nflx-catalog-dp));background:var(--nflx-color-bg,#000)}",
      "body.nflx--catalog .nflx-timetable-screen .nflx-calendar-title {font-size:calc(16 * var(--nflx-catalog-dp));font-weight:500;color:var(--nflx-color-muted,#b3b3b3)}",
      "body.nflx--catalog .nflx-timetable-screen .nflx-calendar-date {font-size:calc(25.76 * var(--nflx-catalog-dp));font-weight:600;line-height:1.2}",
      "body.nflx--catalog .nflx-timetable-screen .nflx-calendar-summary {font-size:var(--nflx-meta-size);color:#ddd;line-height:1.4;min-height:1.4em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      "body.nflx--catalog .nflx-timetable-screen .timetable {display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:var(--nflx-card-gap);padding:calc(4 * var(--nflx-catalog-dp)) var(--nflx-screen-inset) calc(24 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .nflx-timetable-screen .timetable::after,body.nflx--catalog .nflx-timetable-screen .timetable__item::before {display:none}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__item {float:none;width:auto;min-width:0;box-sizing:border-box;background:#151515;color:var(--nflx-color-muted,#b3b3b3);border-radius:var(--nflx-poster-radius);min-height:calc(100 * var(--nflx-catalog-dp));padding:calc(10 * var(--nflx-catalog-dp));overflow:hidden}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__item--any {background:var(--nflx-color-raised,#292929);color:var(--nflx-color-text,#fff)}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__item.focus,body.nflx--catalog .nflx-timetable-screen .timetable__item.hover {background:#333;color:var(--nflx-color-text,#fff);outline:var(--nflx-focus-width) solid #fff;outline-offset:0}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__inner {display:flex;flex-direction:column;gap:calc(8 * var(--nflx-catalog-dp));padding:0;height:100%}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__date {position:static;font-size:calc(13 * var(--nflx-catalog-dp));font-weight:600;line-height:1.3}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__body {position:static;min-width:0;font-size:var(--nflx-meta-size);margin-top:auto;line-height:1.4}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__preview {margin-bottom:calc(4 * var(--nflx-catalog-dp))}",
      "body.nflx--catalog .nflx-timetable-screen .timetable__preview > img {width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:calc(4 * var(--nflx-catalog-dp))}",
      "@media(max-width:1000px){body.nflx--catalog .nflx-timetable-screen .timetable {grid-template-columns:repeat(5,minmax(0,1fr))}}",
      designMedia.phone+"{body.nflx--catalog .nflx-timetable-screen .timetable {grid-template-columns:repeat(3,minmax(0,1fr))}body.nflx--catalog .nflx-timetable-screen .nflx-calendar-date {font-size:22px}}"
    ];
  }
