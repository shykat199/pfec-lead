"use strict";
/* Drawn flags and aircraft. Flags are SVG because Windows has no flag emoji. */
const flag = (() => {
  const star = (cx, cy, r, points = 7) =>
    '<polygon points="' +
    Array.from({ length: points * 2 }, (_, i) => {
      const a = (i * Math.PI) / points - Math.PI / 2,
        l = i % 2 ? (r * 4) / 9 : r;
      return (cx + Math.cos(a) * l).toFixed(1) + "," + (cy + Math.sin(a) * l).toFixed(1);
    }).join(" ") +
    '"/>';
  const svg = {
    bd:
      '<svg class="flag" viewBox="0 0 1000 600" aria-hidden="true"><path fill="#006a4e" d="M0 0h1000v600H0z"/><circle cx="450" cy="300" r="200" fill="#f42a41"/></svg>',
    au:
      '<svg class="flag" viewBox="0 0 1280 640" aria-hidden="true"><path fill="#012169" d="M0 0h1280v640H0z"/><svg width="640" height="320"><path d="M0 0l640 320M640 0L0 320" stroke="#fff" stroke-width="64"/><path fill="#e4002b" d="M0 0l320 160v24L0 24zM0 320l320-160v24L48 320zM640 0L320 160v-24L592 0zM640 320L320 160v-24l320 160z"/><path d="M320 0v320M0 160h640" stroke="#fff" stroke-width="107"/><path d="M320 0v320M0 160h640" stroke="#e4002b" stroke-width="64"/></svg><g fill="#fff">' +
      star(320, 480, 96) +
      star(960, 533, 46) +
      star(800, 280, 46) +
      star(960, 107, 46) +
      star(1102, 237, 46) +
      star(1024, 347, 27, 5) +
      "</g></svg>",
  };
  return (code) => svg[code];
})();

const AIRLINER =
  '<svg class="airliner" viewBox="0 0 124 52" aria-hidden="true"><path fill="#8f97c9" d="M66 22L50 6h8l24 15z"/><path fill="#100796" d="M14 21L4 2h13l19 17z"/><path fill="#31eb7c" d="M9.5 12L6.8 7h11.500l5 5z"/><path fill="#fff" stroke="#100796" stroke-width="1.6" d="M8 25c1-5 13-8 27-8h54c15 0 28 5 29 10s-13 8-28 8H33C18 35 7 31 8 25z"/><path fill="#dfe3fa" d="M10 28c7 3 16 4 25 4h55c12 0 23-2 27-5-1 4-13 7-27 7H33C20 34 11 32 10 28z"/><path stroke="#2a1fb8" stroke-width="2.4" stroke-dasharray="2.4 3.6" d="M36 23.500h56"/><path fill="#2a1fb8" d="M101 20.500c5 1 9 2.5 11 4.500h-10z"/><path fill="#100796" d="M18 27L6 35h8l16-7zM58 30L38 49h10l34-18z"/><rect x="58" y="36" width="15" height="7.5" rx="3.7" fill="#fff" stroke="#100796" stroke-width="1.6"/></svg>';

/* Bangladesh to Australia, with the aircraft following the dashed arc. */
function flightRoute() {
  const stop = (code, short, name) =>
    '<div class="stop stop-' +
    code +
    '"><span class="stop-flag">' +
    flag(code) +
    "</span><b>" +
    short +
    "</b><small>" +
    name +
    "</small></div>";
  return (
    '<div class="flight">' +
    '<i class="cloud c1"></i><i class="cloud c2"></i><i class="cloud c3"></i>' +
    stop("bd", "BD", "Bangladesh") +
    '<div class="lane" aria-hidden="true"><svg viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M0 40Q50-40 100 40"/></svg><div class="fly-x"><div class="fly-y"><div class="fly-float"><i class="trail"></i>' +
    AIRLINER +
    "</div></div></div></div>" +
    stop("au", "AU", "Australia") +
    "</div>"
  );
}
