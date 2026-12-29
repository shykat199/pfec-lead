"use strict";
/* The Golden Ticket. One design, used on the final screen and in the downloaded file. */

/* PFEC logo mark. To use the official logo, replace this with an <svg> or an
   <img> whose src is a data: URI, so the downloaded ticket still shows it. */
const TICKET_LOGO = '<span class="pass-logo" aria-hidden="true">P</span>';

const TICKET_CSS = `
.pass{--ink:#432b04;--cut:27%;position:relative;max-width:860px;margin:auto;color:var(--ink);text-align:left;filter:drop-shadow(0 22px 26px #03001699)}
.pass *{box-sizing:border-box}
.pass p,.pass h2,.pass dl,.pass dd{margin:0}
.pass-paper{position:relative;isolation:isolate;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr) var(--cut);background:linear-gradient(120deg,#fff3c4,#ffdc82 45%,#f7bd57 78%,#ffdf90);print-color-adjust:exact;-webkit-print-color-adjust:exact;
mask:radial-gradient(circle 15px at calc(100% - var(--cut)) 0,#0000 97%,#000),radial-gradient(circle 15px at calc(100% - var(--cut)) 100%,#0000 97%,#000),radial-gradient(circle 6px at 0 50%,#0000 94%,#000) 0 0/100% 20px,radial-gradient(circle 6px at 100% 50%,#0000 94%,#000) 0 0/100% 20px;mask-composite:intersect}
.pass-paper::before{content:"";position:absolute;inset:11px 17px;border:1.5px solid #9a6a1899;border-radius:8px;pointer-events:none}
.pass-art{position:absolute;z-index:-1;right:calc(var(--cut) + 1%);bottom:0;width:46%;fill:#8a5a0c;opacity:.2}
.pass-main{padding:30px 26px 28px 40px}
.pass-top{display:flex;justify-content:space-between;align-items:center;gap:12px}
.pass-brand{display:flex;align-items:center;gap:10px;font-size:15px;line-height:1.2;font-weight:850}
.pass-brand small{display:block;font-size:12px;font-weight:650}
.pass-logo{display:grid;place-items:center;flex:none;width:42px;height:42px;border-radius:10px;background:#100796;color:#31eb7c;font-size:26px;line-height:1;font-weight:950;font-style:italic}
.pass-year{padding:6px 11px;border-radius:8px;background:var(--ink);color:#ffe7a6;font-size:14px;font-weight:850}
.pass h2{margin:20px 0 4px;font-size:clamp(34px,6.3vw,58px);line-height:.95;font-weight:950;letter-spacing:-.05em;color:var(--ink)}
.pass-event{font-size:16px;font-weight:750}
.pass dl{display:grid;grid-template-columns:repeat(3,auto);justify-content:start;gap:14px 30px;margin-top:22px}
.pass .wide{grid-column:1/-1}
.pass dt{font-size:12.5px;line-height:1.3;color:#6a480e;font-weight:650}
.pass dd{font-size:16px;line-height:1.3;font-weight:850;overflow-wrap:anywhere}
.pass .wide dd{font-size:23px;line-height:1.15}
.pass-stub{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:28px 28px 26px 18px;border-left:2.5px dashed #8a5a0c99;text-align:center}
.pass-stub .pass-logo{width:36px;height:36px;font-size:22px;margin-bottom:8px}
.pass-day{font-size:56px;line-height:.9;font-weight:950;letter-spacing:-.05em}
.pass-month{font-size:15px;font-weight:850}
.pass-city{font-size:16px;font-weight:850}
.pass-bars{width:100%;max-width:190px;height:44px;margin:12px 0 5px;background:repeating-linear-gradient(90deg,#432b04 0 2px,#0000 2px 4px,#432b04 4px 8px,#0000 8px 12px,#432b04 12px 13px,#0000 13px 17px)}
.pass-id{font-size:13px;font-weight:800;white-space:nowrap}
.pass-demo{font-size:12.5px;font-weight:700}
@media(max-width:680px){
.pass{--stub:152px;max-width:380px}
.pass-paper{grid-template-columns:minmax(0,1fr);grid-template-rows:auto var(--stub);
mask:radial-gradient(circle 13px at 0 calc(100% - var(--stub)),#0000 97%,#000),radial-gradient(circle 13px at 100% calc(100% - var(--stub)),#0000 97%,#000),radial-gradient(circle 5px at 50% 0,#0000 94%,#000) 0 0/18px 100%,radial-gradient(circle 5px at 50% 100%,#0000 94%,#000) 0 0/18px 100%;mask-composite:intersect}
.pass-paper::before{inset:14px 10px}
.pass-main{padding:30px 24px 22px}
.pass-art{right:2%;bottom:var(--stub);width:72%}
.pass h2{font-size:clamp(44px,15vw,60px);line-height:.88}
.pass h2 span{display:block}
.pass dl{grid-template-columns:repeat(2,minmax(0,1fr));gap:13px 14px}
.pass-stub{display:grid;grid-template-columns:auto minmax(0,1fr);grid-template-rows:repeat(3,auto);align-content:center;justify-items:start;gap:0 20px;padding:12px 26px 22px;border-left:0;border-top:2.5px dashed #8a5a0c99;text-align:left}
.pass-stub .pass-logo{display:none}
.pass-day{font-size:50px}
.pass-day,.pass-month,.pass-city{grid-column:1}
.pass-bars{grid-column:2;grid-row:1;height:46px;margin:0 0 5px;max-width:none}
.pass-id,.pass-demo{grid-column:2}
}`;

/* Harbour skyline, printed faintly into the paper. */
const TICKET_ART =
  '<svg class="pass-art" viewBox="0 0 400 210" aria-hidden="true"><path d="M20 192h360v18H20zM60 178h270l14 14H48zM78 176c2-40 26-72 66-88-8 34-2 64 12 88zM132 176c-2-56 26-102 78-126-10 48-2 92 20 126zM206 176c0-44 24-78 66-94-8 36-2 68 14 94zM268 176c2-28 18-50 46-60-4 24 0 44 10 60z"/><path d="M250 38l60-16c9-2 18 0 20 5s-6 10-14 12l-24 7-30 34-10 2 14-31-20 5-9 11-7 1 4-17-10-12 7-2 11 6z"/></svg>';

function ticketHTML(l, v) {
  return (
    '<div class="pass" data-tilt="9"><div class="pass-paper">' +
    TICKET_ART +
    '<div class="pass-main"><div class="pass-top"><div class="pass-brand">' +
    TICKET_LOGO +
    "<div>PFEC GLOBAL<small>Australia Education Expo</small></div></div>" +
    '<span class="pass-year">2027</span></div><h2><span>GOLDEN</span> <span>TICKET</span></h2><p class="pass-event">Your road to Australia starts here</p><dl><div class="wide"><dt>Name</dt><dd class="ticket-name">' +
    esc(l.name) +
    "</dd></div><div><dt>Venue</dt><dd>" +
    esc(v.place) +
    "</dd></div><div><dt>Time</dt><dd>" +
    esc(v.time) +
    "</dd></div><div><dt>Study plan</dt><dd>" +
    esc(l.level) +
    "</dd></div></dl></div>" +
    '<div class="pass-stub">' +
    TICKET_LOGO +
    '<div class="pass-day">' +
    v.day +
    '</div><div class="pass-month">January 2027</div><div class="pass-city">' +
    esc(v.city) +
    '</div><div class="pass-bars" aria-hidden="true"></div><div class="pass-id">' +
    esc(l.ticket) +
    '</div><div class="pass-demo">Demo only, not valid for entry</div></div></div></div>'
  );
}
document.head.append(
  Object.assign(document.createElement("style"), { textContent: TICKET_CSS }),
);
