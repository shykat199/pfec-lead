"use strict";
const $ = (s) => document.querySelector(s),
  esc = (v) =>
    String(v ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
const venues = [
  {
    city: "Dhaka",
    day: 23,
    place: "The Westin Dhaka",
    time: "10:30 AM – 5:00 PM",
    start: "103000",
  },
  {
    city: "Chattogram",
    day: 25,
    place: "PFEC Global Office, Chattogram",
    time: "11:00 AM – 5:00 PM",
    start: "110000",
  },
];
const O = (icon, label, desc = "") => ({ icon, label, desc });
const chapters = [
  { icon: "🧭", title: "Dream route", desc: "Your destination plan" },
  { icon: "🎓", title: "Your profile", desc: "Academic readiness" },
  { icon: "🏆", title: "Opportunity", desc: "Funding and goals" },
  { icon: "🎫", title: "Golden Ticket", desc: "Meet PFEC at the expo" },
];
const steps = [
  {
    key: "level",
    chapter: 0,
    title: "What’s your next big step?",
    sub: "Choose the qualification you want to study in Australia.",
    options: [
      O("🎓", "Bachelor’s", "Start your undergraduate journey"),
      O("📚", "Master’s", "Take your expertise further"),
      O("📝", "Diploma / Foundation", "Build a pathway"),
      O("🧭", "Still exploring", "Find the right level"),
    ],
  },
  {
    key: "field",
    chapter: 0,
    title: "What would you love to study?",
    sub: "Pick the area that excites you most.",
    options: [
      O("💻", "IT & Computer Science"),
      O("📊", "Business"),
      O("⚙️", "Engineering"),
      O("🩺", "Health & Nursing"),
      O("🔬", "Science"),
      O("🎨", "Creative Arts"),
      O("👥", "Other / undecided"),
    ],
  },
  {
    key: "year",
    chapter: 0,
    title: "When do you want to take off?",
    sub: "Your study year helps us create a useful timeline.",
    special: "year",
    options: [
      O("✈", "2027", "Ready for the next chapter"),
      O("↗", "2028", "Planning ahead"),
      O("✦", "Still exploring", "Help me find the right time"),
    ],
  },
  {
    key: "intake",
    chapter: 0,
    title: "Choose your take-off window.",
    sub: "Select your preferred intake. Availability depends on your course and institution.",
    options: [
      O("🌤", "February / March", "Early-year intake"),
      O("☀️", "July / August", "Mid-year intake"),
      O("🗓", "Other intake", "Another start date"),
      O("🧭", "Flexible / not sure", "Help me decide"),
    ],
  },
  {
    key: "qualification",
    chapter: 1,
    title: "Where are you on your academic journey?",
    sub: "Choose your highest completed qualification.",
    options: [
      O("📘", "SSC / O Level"),
      O("🎒", "HSC / A Level"),
      O("📜", "Diploma"),
      O("🎓", "Bachelor’s"),
      O("🏅", "Master’s"),
      O("✦", "Other / not sure"),
    ],
  },
  {
    key: "score",
    chapter: 1,
    title: "Let’s add your latest result.",
    sub: "Enter your latest education score as shown on your transcript, or choose not sure.",
    type: "score",
  },
  {
    key: "english",
    chapter: 1,
    title: "How’s your English test journey?",
    sub: "No pressure — knowing your stage helps us plan your next step.",
    options: [
      O("🏅", "IELTS completed"),
      O("🏅", "PTE completed"),
      O("📄", "Other test completed"),
      O("📖", "Preparing / booked"),
      O("🌱", "Not started"),
      O("🧭", "Not sure / possible waiver"),
    ],
  },
  {
    key: "funding",
    chapter: 2,
    title: "What will power your study journey?",
    sub: "Pick your likely funding plan.",
    options: [
      O("👨‍👩‍👧", "Family / sponsor"),
      O("💳", "Self-funded"),
      O("🏆", "Scholarship support"),
      O("🏦", "Education loan"),
      O("🔀", "Combination of sources"),
      O("🧭", "Still exploring"),
    ],
  },
  {
    key: "budget",
    chapter: 2,
    title: "Set your tuition budget.",
    sub: "Choose your planned annual tuition budget in Bangladeshi taka (BDT). These are preferences, not actual course costs.",
    special: "budget",
    options: [
      O("৳", "Under 15 lakh", "BDT / year"),
      O("৳", "15 to under 25 lakh", "BDT / year"),
      O("৳", "25 to under 35 lakh", "BDT / year"),
      O("৳", "35 lakh or more", "BDT / year"),
      O("✦", "Still exploring", "Help me estimate"),
    ],
  },
  {
    key: "goals",
    chapter: 2,
    title: "Which opportunity would you like to unlock?",
    sub: "Choose up to two priorities for your expo visit.",
    type: "multi",
    options: [
      O("🏆", "Find scholarships", "Award eligibility and deadlines"),
      O("🏫", "Find universities", "Courses and entry requirements"),
      O("💰", "Plan my budget", "Tuition and living expenses"),
      O("📋", "Prepare my application", "Academic and English requirements"),
    ],
  },
  {
    key: "office",
    chapter: 3,
    title: "Find your PFEC home base.",
    sub: "Select the office nearest to you.",
    options: [
      O("📍", "Banani"),
      O("📍", "Dhanmondi"),
      O("📍", "Uttara"),
      O("📍", "Chattogram"),
      O("🧭", "Other / not sure"),
    ],
  },
  {
    key: "venue",
    chapter: 3,
    title: "Which expo will you join?",
    sub: "Choose your Golden Ticket destination.",
    type: "venue",
  },
  {
    key: "name",
    chapter: 3,
    title: "Who is this adventure for?",
    sub: "Personalise your Golden Ticket with your name.",
    type: "text",
    placeholder: "e.g. Test Student",
    inputType: "text",
  },
  {
    key: "email",
    chapter: 3,
    title: "Where should your ticket go?",
    sub: "Enter an email address for your future ticket confirmation. Use a fictional address in this demo.",
    type: "text",
    placeholder: "student@example.com",
    inputType: "email",
  },
  {
    key: "phone",
    chapter: 3,
    title: "Your ticket is almost unlocked!",
    sub: "Add your mobile / WhatsApp number and approve saving your test information.",
    type: "phone",
  },
];
const STORE = "pfec_australia_quest_demo_v6";
let db;
try {
  db = JSON.parse(localStorage.getItem(STORE) || "null");
} catch {}
if (!db || !Array.isArray(db.leads) || !Array.isArray(db.events))
  db = { leads: [], events: [] };
const uid = () => Math.random().toString(36).slice(2, 9).toUpperCase();
const params = new URLSearchParams(location.search);
let campaign = {
  source: params.get("utm_source") || "direct",
  medium: params.get("utm_medium") || "none",
  campaign: params.get("utm_campaign") || "australia_expo_jan_2027",
  content: params.get("utm_content") || "",
};
function fresh() {
  return {
    run: uid(),
    step: 0,
    answers: {
      goals: [],
      scoreType: "",
      score: "",
      consent: false,
      updates: false,
    },
    record: null,
    started: false,
    editing: [],
    flash: "",
    stampFlash: null,
    scoreCompact: false,
    passportOpen: false,
    earned: {},
  };
}
let q = fresh(),
  screen = "home",
  seen = new Set(),
  timer = null,
  busy = false,
  entering = true;
function save() {
  try {
    localStorage.setItem(STORE, JSON.stringify(db));
    return true;
  } catch {
    return false;
  }
}
function track(event, detail = {}) {
  const k = q.run + ":" + event;
  if (seen.has(k)) return;
  seen.add(k);
  db.events.push({
    event,
    run: q.run,
    at: new Date().toISOString(),
    ...campaign,
    ...detail,
  });
  save();
}
function count(event) {
  return db.events.filter((x) => x.event === event).length;
}
function toast(s) {
  const t = $("#toast");
  t.textContent = s;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
}
function cancelAdvance() {
  if (timer !== null) {
    clearTimeout(timer);
    timer = null;
  }
  busy = false;
}
function go(s, focus = true) {
  cancelAdvance();
  FX.clear();
  screen = s;
  render();
  if (focus) {
    window.scrollTo(0, 0);
    $("#app")?.focus({ preventScroll: true });
  }
}
function restart() {
  q = fresh();
  FX.setXP(0);
  seen = new Set();
  track("landing");
  go("home");
}
function begin() {
  q.started = true;
  FX.startSound();
  track("quest_start");
  go("quest");
}
function stamp(n) {
  let earned = n < q.step || q.record,
    active = n === q.step && !q.record;
  return (
    '<div class="stamp ' +
    (earned ? "earned" : active ? "active-stamp" : "locked-stamp") +
    (q.stampFlash === n ? " fresh-stamp" : "") +
    '"><span class="checkpoint-icon">' +
    (earned ? "✓" : chapters[n].icon) +
    '</span><div class="checkpoint-copy"><b>' +
    chapters[n].title +
    "</b><small>" +
    (earned ? "Stamp collected" : active ? "Current mission" : "Locked") +
    '</small></div><span class="checkpoint-light" aria-hidden="true"></span></div>'
  );
}
function events() {
  return (
    '<div class="event-strip">' +
    venues
      .map(
        (v) =>
          '<div class="event-tile"><div class="event-date"><b>' +
          v.day +
          "</b><span>JAN</span></div><div><strong>" +
          v.city +
          "</strong><p>" +
          esc(v.place) +
          " · " +
          v.time +
          "</p></div></div>",
      )
      .join("") +
    "</div>"
  );
}
function flightArt() {
  return '<div class="flight-art" aria-hidden="true"><div class="orb orb-one"></div><div class="orb orb-two"></div><div class="flight-track"></div><span class="destination-dot dhaka-dot"></span><span class="destination-dot au-dot"></span><div class="flight-plane">✈</div><div class="city-tag dhaka-tag">🇧🇩 DHAKA</div><div class="city-tag au-tag">🇦🇺 AUSTRALIA</div><span class="spark spark1">✦</span><span class="spark spark2">✦</span><span class="spark spark3">✧</span></div>';
}
function questMap() {
  return (
    '<section class="quest-map" aria-label="Your four missions"><div class="map-line" aria-hidden="true"><i>✈</i></div><ol>' +
    chapters
      .map(
        (c, i) =>
          '<li style="--i:' +
          i +
          '"><span class="map-node" aria-hidden="true">' +
          c.icon +
          "</span><b>" +
          c.title +
          "</b><small>" +
          c.desc +
          "</small></li>",
      )
      .join("") +
    "</ol></section>"
  );
}
function home() {
  return (
    '<div class="wrap"><section class="hero game-hero"><div class="hero-content"><div class="eyebrow">PFEC AUSTRALIA EDUCATION EXPO 2027</div><h1><span class="rise">Your future.</span><br><span class="rise">Your <em>adventure.</em></span></h1><p>Build your Australian study passport in four quick missions and unlock a personalised Golden Ticket.</p><div class="hero-perks"><span>✦ Just 4 short missions</span><span>✦ 4 passport stamps</span><span>✦ Personalised expo roadmap</span></div><button class="primary cta" data-action="start">Start my Australia Quest <span>→</span></button><p class="hint">Local interactive demo · use fictional details only</p></div><div class="hero-visual"><div class="loot loot-xp" aria-hidden="true">+50 XP</div><div class="loot loot-rank" aria-hidden="true">👑 Voyager rank</div><div class="hero-scene scene-art scene-0" aria-hidden="true"></div><div class="hero-sparks" aria-hidden="true"><i></i><i></i><i></i></div><div class="hero-ticket" data-tilt="22"><div class="ticket-mini"><span>PFEC GLOBAL</span><b>GOLDEN<br>TICKET</b><small>AUSTRALIA QUEST · 2027</small></div><div class="ticket-tab">✦</div></div></div></section>' +
    questMap() +
    events() +
    '<p class="footnote">Your journey is an exploration tool, not an admission, visa or scholarship assessment. Demo tickets are not valid for entry.</p></div>'
  );
}
function side() {
  const ch = q.step,
    an = q.answers;
  return (
    '<aside class="side ' +
    (q.passportOpen ? "passport-open" : "") +
    '"><div class="side-head"><span class="eyebrow">MY FUTURE PASSPORT</span><span class="live-dot">● IN PROGRESS</span><button class="passport-toggle" data-action="toggle-passport" aria-expanded="' +
    q.passportOpen +
    '" aria-controls="boarding-pass-summary">Boarding pass <span aria-hidden="true">' +
    (q.passportOpen ? "−" : "+") +
    '</span></button></div><h2>Road to <br><em>Australia.</em></h2><p>Your choices build your personalised boarding pass.</p><div class="route-art"><span>' +
    flag("bd") +
    ' BD</span><div class="route-line"><i id="route-plane" style="left:' +
    Math.min(92, progressPercent() * 0.92) +
    '%">✈</i></div><span>AU ' +
    flag("au") +
    '</span></div><div class="checkpoint-heading">JOURNEY CHECKPOINTS <b>' +
    q.step +
    '/4</b></div><div class="stamp-grid">' +
    chapters.map((c, i) => stamp(i)).join("") +
    '</div><div class="side-summary" id="boarding-pass-summary"><div class="summary-label">YOUR BOARDING PASS</div><div class="summary-route">BD <i>✈</i> AU</div><div class="summary-data">' +
    (an.level ? "<span>" + esc(an.level) + "</span>" : "") +
    (an.field ? "<span>" + esc(an.field) + "</span>" : "") +
    (an.year ? "<span>" + esc(an.year) + "</span>" : "") +
    (an.intake ? "<span>" + esc(an.intake) + "</span>" : "") +
    (!an.level ? "<span>Your choices appear here</span>" : "") +
    '</div></div><div class="side-caption">Mission ' +
    (ch + 1) +
    " of 4 · " +
    chapters[ch].desc +
    "</div></aside>"
  );
}
const sections = [
  {
    title: "Design your Australian adventure.",
    sub: "Four quick choices to build your boarding pass.",
    icon: "✈",
    keys: ["level", "field", "year", "intake"],
    cta: "Stamp my dream route",
  },
  {
    title: "Build your student passport.",
    sub: "Tell us a little about where you are in your education journey.",
    icon: "🎓",
    keys: ["qualification", "english", "score"],
    cta: "Stamp my student passport",
  },
  {
    title: "Unlock your study opportunities.",
    sub: "Set your budget and explore what matters most to you.",
    icon: "✦",
    keys: ["funding", "budget", "goals"],
    cta: "Stamp my opportunity pass",
  },
  {
    title: "Your Golden Ticket is waiting.",
    sub: "Pick your expo and personalise your ticket. You’re almost there!",
    icon: "🎫",
    keys: ["office", "venue", "contact"],
    cta: "Unlock my Golden Ticket",
  },
];
const shortLabels = {
  level: "Dream degree",
  field: "Study area",
  year: "Study year",
  intake: "Preferred intake",
  qualification: "Highest qualification",
  score: "Latest education score",
  english: "English test status",
  funding: "Funding plan",
  budget: "Annual tuition budget (BDT)",
  goals: "Your expo priorities",
  office: "Nearest PFEC office",
  venue: "Choose your expo",
};
const required = [
  ["level", "field", "year", "intake"],
  ["qualification", "score", "english"],
  ["funding", "budget"],
  ["office", "venue", "name", "email", "phone", "consent"],
];
const formats = [
  "GPA / out of 5",
  "CGPA / out of 4",
  "Percentage",
  "Other grading scale",
];
const def = (k) => steps.find((st) => st.key === k);
function completeField(k) {
  const a = q.answers;
  if (k === "score")
    return Boolean(a.scoreType && String(a.score || "").trim());
  if (k === "name") return String(a.name || "").trim().length >= 2;
  if (k === "email")
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(a.email || "").trim());
  if (k === "phone")
    return /^0?1[3-9]\d{8}$/.test(String(a.phone || "").trim());
  if (k === "consent") return a.consent === true;
  return Boolean(a[k]);
}
function pips(done, total) {
  return Array.from(
    { length: total },
    (_, i) => '<i class="' + (i < done ? "on" : "") + '"></i>',
  ).join("");
}
function missionCount() {
  return required[q.step].filter(completeField).length;
}
function progressPercent() {
  let keys = required.flat();
  return Math.round((keys.filter(completeField).length / keys.length) * 100);
}
/* XP is earned once per answer, so changing an answer never adds or removes points.
   Consent earns nothing: it must stay a free choice. */
function xpTotal() {
  return Object.values(q.earned).reduce((sum, n) => sum + n, 0);
}
function award() {
  const before = xpTotal();
  for (const k of required.flat())
    if (k !== "consent" && completeField(k)) q.earned[k] ??= 50;
  q.answers.goals.forEach((_, i) => (q.earned["goal" + i] ??= 25));
  const total = xpTotal();
  if (total > before) FX.setXP(total, 620);
  return total - before;
}
function awardStamp(n) {
  award();
  const before = xpTotal();
  q.earned["stamp" + n] ??= 100;
  FX.setXP(xpTotal(), 500);
  return before;
}
function compactGroup(key) {
  if (key === "score") return q.scoreCompact && completeField("score");
  if (key === "goals" || key === "contact") return false;
  return completeField(key) && !q.editing.includes(key);
}
function groupHead(key, icon, title, optional = false) {
  let answered =
    key === "goals"
      ? q.answers.goals.length > 0
      : key === "contact"
        ? ["name", "email", "phone", "consent"].every(completeField)
        : completeField(key);
  return (
    '<div class="group-head"><div class="group-icon" aria-hidden="true">' +
    icon +
    '</div><div class="group-title"><h3 id="label-' +
    key +
    '">' +
    esc(title) +
    "</h3>" +
    (optional ? "<small>Optional · up to 2</small>" : "") +
    "</div>" +
    (answered
      ? '<span class="group-check checked" aria-label="Completed">✓</span>'
      : "") +
    "</div>"
  );
}
function summaryValue(key) {
  const a = q.answers;
  return key === "score"
    ? a.scoreType === "Not sure"
      ? "Not sure / result pending"
      : a.score + " · " + a.scoreType
    : a[key];
}
function compact(key, icon) {
  return (
    '<div class="choice-group compact-group ' +
    (q.flash === key ? "just-picked" : "") +
    '" id="group-' +
    key +
    '">' +
    groupHead(key, icon, shortLabels[key]) +
    '<div class="group-body"><div class="summary-answer"><span class="summary-check" aria-hidden="true">✓</span><strong>' +
    esc(summaryValue(key)) +
    '</strong><button class="edit-choice" data-action="edit" data-key="' +
    key +
    '" aria-label="Change ' +
    esc(shortLabels[key]) +
    '">Change <span aria-hidden="true">↗</span></button></div></div></div>'
  );
}
function cardEmblem(symbol, i = 0) {
  return (
    '<span class="card-emblem emblem-' +
    (i % 4) +
    '" aria-hidden="true"><span>' +
    symbol +
    "</span></span>"
  );
}
function tileMark(active, multi = false) {
  return (
    '<span class="tile-mark ' +
    (multi ? "multi" : "") +
    '" aria-hidden="true">' +
    (active ? "✓" : "") +
    "</span>"
  );
}
function optionGroup(key) {
  const st = def(key),
    icons = {
      level: "🎓",
      field: "🧭",
      year: "🗓",
      intake: "✈",
      qualification: "🎒",
      english: "💬",
      funding: "💳",
      budget: "৳",
      goals: "✦",
      office: "📍",
    };
  let icon = icons[key],
    multi = key === "goals",
    selected = q.answers[key];
  if (compactGroup(key)) return compact(key, icon);
  return (
    '<div class="choice-group" id="group-' +
    key +
    '">' +
    groupHead(key, icon, shortLabels[key], multi) +
    '<div class="group-body">' +
    (key === "intake"
      ? '<p class="group-help">Intake availability varies by course.</p>'
      : key === "budget"
        ? '<p class="group-help">Planned annual tuition, not actual course costs.</p>'
        : "") +
    '<div class="quick-options" data-count="' +
    st.options.length +
    '" role="group" aria-labelledby="label-' +
    key +
    '">' +
    st.options
      .map((x, i) => {
        let active = multi ? selected.includes(x.label) : selected === x.label;
        return (
          '<button class="quick-choice ' +
          (active ? "selected" : "") +
          '" data-action="' +
          (multi ? "goal" : "pick") +
          '" data-key="' +
          key +
          '" data-value="' +
          i +
          '" aria-pressed="' +
          active +
          '">' +
          cardEmblem(x.icon, i) +
          '<span class="tile-label">' +
          esc(x.label) +
          "</span>" +
          tileMark(active, multi) +
          "</button>"
        );
      })
      .join("") +
    "</div>" +
    "</div></div>"
  );
}
function scoreGroup() {
  if (compactGroup("score")) return compact("score", "📊");
  let a = q.answers;
  return (
    '<div class="choice-group score-group" id="group-score">' +
    groupHead("score", "📊", shortLabels.score) +
    '<div class="group-body"><p class="group-help">Choose your grading scale.</p><div class="quick-options" data-count="5" role="group" aria-labelledby="label-score">' +
    formats
      .map(
        (x, i) =>
          '<button class="quick-choice ' +
          (a.scoreType === x ? "selected" : "") +
          '" data-action="score-type" data-value="' +
          esc(x) +
          '" aria-pressed="' +
          (a.scoreType === x) +
          '">' +
          cardEmblem(["5", "4", "%", "↔"][i], i) +
          '<span class="tile-label">' +
          esc(x) +
          "</span>" +
          tileMark(a.scoreType === x) +
          "</button>",
      )
      .join("") +
    '<button class="quick-choice ' +
    (a.scoreType === "Not sure" ? "selected" : "") +
    '" data-action="score-skip" aria-pressed="' +
    (a.scoreType === "Not sure") +
    '">' +
    cardEmblem("?", 0) +
    '<span class="tile-label">Result pending / not sure</span>' +
    tileMark(a.scoreType === "Not sure") +
    "</button></div>" +
    (formats.includes(a.scoreType)
      ? '<div class="score-entry"><label for="score" class="visually-hidden">Latest education score</label><input id="score" class="large-input" maxlength="40" placeholder="' +
        (a.scoreType === "Percentage"
          ? "e.g. 78%"
          : a.scoreType === "CGPA / out of 4"
            ? "e.g. 3.45"
            : a.scoreType === "GPA / out of 5"
              ? "e.g. 4.50"
              : "Enter score and scale") +
        '" value="' +
        esc(a.score || "") +
        '"><button class="mini-confirm" data-action="score-confirm">Save result ✓</button></div>'
      : "") +
    "</div></div>"
  );
}
function venueGroup() {
  if (compactGroup("venue")) return compact("venue", "🎫");
  return (
    '<div class="choice-group venue-group" id="group-venue">' +
    groupHead("venue", "🎫", shortLabels.venue) +
    '<div class="group-body"><div class="expo-options" role="group" aria-labelledby="label-venue">' +
    venues
      .map(
        (v, i) =>
          '<button class="expo-choice ' +
          (q.answers.venue === v.city ? "selected" : "") +
          '" data-action="venue" data-key="venue" data-value="' +
          i +
          '" aria-pressed="' +
          (q.answers.venue === v.city) +
          '"><div class="expo-day"><b>' +
          v.day +
          '</b><small>JAN</small></div><div class="expo-details"><strong>' +
          esc(v.city) +
          "</strong><small>" +
          esc(v.place) +
          '</small><small class="expo-time">' +
          esc(v.time) +
          "</small></div>" +
          tileMark(q.answers.venue === v.city) +
          "</button>",
      )
      .join("") +
    "</div></div></div>"
  );
}
function contactGroup() {
  let a = q.answers;
  return (
    '<div class="choice-group contact-group" id="group-contact">' +
    groupHead("contact", "✦", "Personalise your ticket") +
    '<div class="group-body"><div class="contact-ticket"><div class="contact-ticket-mark"><span>GOLDEN TICKET</span><strong id="preview-name">' +
    esc(a.name || "Your name") +
    "</strong><small>" +
    esc(a.venue || "Select your expo") +
    ' · JAN 2027</small></div><span class="contact-ticket-star">✦</span></div><div class="contact-fields"><div class="contact-field"><label for="name">Your name</label><input class="large-input" id="name" type="text" maxlength="100" autocomplete="off" autocapitalize="words" enterkeyhint="next" placeholder="Test Student" value="' +
    esc(a.name || "") +
    '"></div><div class="contact-field"><label for="email">Email address</label><input class="large-input" id="email" type="email" maxlength="180" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="next" placeholder="student@example.com" value="' +
    esc(a.email || "") +
    '"></div><div class="contact-field contact-phone"><label for="phone">Mobile / WhatsApp</label><div class="phone-row"><span>' +
    flag("bd") +
    ' +880</span><input class="large-input" id="phone" type="tel" inputmode="numeric" maxlength="11" autocomplete="off" enterkeyhint="done" placeholder="01XXXXXXXXX" value="' +
    esc(a.phone || "") +
    '"></div></div></div><label class="consent"><input id="consent" type="checkbox" ' +
    (a.consent ? "checked" : "") +
    '><span>I agree to save these fictional test details in this browser. This is not a real registration.</span></label><label class="consent"><input id="updates" type="checkbox" ' +
    (a.updates ? "checked" : "") +
    '><span>Simulate permission for expo updates (optional).</span></label><p class="micro">Use fictional details. No email or WhatsApp message is sent.</p></div></div>'
  );
}

function quest() {
  const m = sections[q.step],
    ch = q.step,
    progress = progressPercent(),
    done = missionCount(),
    total = required[ch].length;
  let content = m.keys
    .map((k) =>
      k === "score"
        ? scoreGroup()
        : k === "venue"
          ? venueGroup()
          : k === "contact"
            ? contactGroup()
            : optionGroup(k),
    )
    .join("");
  return (
    '<div class="wrap quest-wrap game-world' +
    (entering ? " mission-enter" : "") +
    '"><div class="quest-layout">' +
    side() +
    '<section class="question-card mission-board level-' +
    ch +
    '" aria-label="Study quest mission"><div class="level-banner ' +
    (q.stampFlash !== null || (ch === 0 && done === 0) ? "scene-enter" : "") +
    '"><div class="level-scene scene-art scene-' +
    ch +
    '" aria-hidden="true"></div><div class="level-glint" aria-hidden="true"></div><div class="level-copy"><div class="level-meta"><span class="level-tag">Mission 0' +
    (ch + 1) +
    " / 04</span><span>" +
    chapters[ch].title +
    '</span></div><h1 tabindex="-1" id="question-title">' +
    m.title +
    "</h1><p>" +
    m.sub +
    '</p></div></div><div class="level-hud"><div class="question-top"><div><span class="hud-label">Your passport progress</span></div><strong id="progress-number">' +
    progress +
    '%</strong></div><div class="progress-track" role="progressbar" aria-label="Study passport progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' +
    progress +
    '"><div id="progress-fill" style="width:' +
    progress +
    '%"></div><span id="progress-runner" style="left:' +
    progress +
    '%"><i>🦘</i></span></div></div><div class="mission-groups">' +
    content +
    '</div><div id="error" role="alert"></div><div class="mission-footer ' +
    (done === total ? "ready" : "") +
    '"><button class="mobile-back" data-action="back" aria-label="' +
    (ch ? "Previous mission" : "Back to welcome") +
    '">←</button><div class="mission-status"><span class="pips" id="mission-pips" aria-hidden="true">' +
    pips(done, total) +
    '</span><span id="mission-count">' +
    done +
    "/" +
    total +
    " " +
    (ch === 3 ? "details" : "choices") +
    ' complete</span></div><button class="primary ' +
    (ch === 3 ? "gold" : "") +
    '" data-action="' +
    (ch === 3 ? "claim" : "next-mission") +
    '">' +
    '<span class="desktop-cta">' +
    m.cta +
    ' →</span><span class="mobile-cta">' +
    (ch === 3 ? "Unlock Golden Ticket ✦" : "Collect stamp & continue →") +
    '</span></button></div><div class="question-nav"><button class="quiet back" data-action="back">← ' +
    (ch ? "Previous mission" : "Welcome") +
    '</button><div class="chapter-dots">' +
    chapters
      .map(
        (c, i) =>
          '<span class="' +
          (i < ch ? "done" : i === ch ? "current" : "") +
          '"></span>',
      )
      .join("") +
    '</div><span class="nav-note">No right or wrong answers</span></div></section></div><p class="footnote">Demo only. Your preferences guide counselling, not a scholarship or entry decision.</p></div>'
  );
}

function roadmap(an) {
  let goalText = (an.goals || []).length
    ? an.goals.join(" · ")
    : "Explore study options";
  let timing =
    an.year === "2027"
      ? "Ask about available 2027 intakes and application deadlines."
      : an.year === "2028"
        ? "Start comparing course requirements and future application timelines."
        : "Discuss a realistic start date with a counsellor.";
  return (
    '<div class="roadmap"><h3>Your study roadmap</h3>' +
    flightRoute() +
    '<div class="roadmap-chips"><span>' +
    esc(an.level) +
    "</span><span>" +
    esc(an.field) +
    "</span><span>" +
    esc(an.year) +
    "</span><span>" +
    esc(an.intake) +
    '</span></div><div class="roadmap-action"><span>1</span><div><b>Plan your intake</b><p>' +
    esc(timing) +
    '</p></div></div><div class="roadmap-action"><span>2</span><div><b>Discuss your priorities</b><p>' +
    esc(goalText) +
    '</p></div></div><div class="roadmap-action"><span>3</span><div><b>Meet the PFEC team</b><p>Bring your academic records if available; confirm course, costs and actual requirements.</p></div></div></div>'
  );
}
function confirmPage() {
  let l = q.record,
    v = venues.find((x) => x.city === l.venue);
  return (
    '<div class="wrap"><section class="complete game-complete"><div class="reward-scene scene-art scene-3" aria-hidden="true"></div><div class="complete-head"><div class="complete-check">✓</div><div class="eyebrow">4 PASSPORT STAMPS · QUEST COMPLETE</div><h1>Golden Ticket unlocked!</h1><p>Well done, ' +
    esc(l.name) +
    '. Your Australian study journey starts here.</p><div class="score-row"><div><b>' +
    xpTotal().toLocaleString("en") +
    "</b><span>XP earned</span></div><div><b>4/4</b><span>Stamps</span></div><div><b>" +
    RANKS[FX.rankIndex(xpTotal())].icon +
    "</b><span>" +
    RANKS[FX.rankIndex(xpTotal())].name +
    '</span></div></div></div><div class="complete-grid"><div class="ticket-area"><div class="ticket-float">' +
    ticketHTML(l, v) +
    '</div><i class="ticket-shadow" aria-hidden="true"></i><div class="ticket-stamps">' +
    chapters
      .map(
        (c, i) =>
          '<div class="badge badge-' +
          i +
          '"><span class="badge-seal"><i><em>' +
          c.icon +
          "</em></i></span><b>" +
          c.title +
          "</b></div>",
      )
      .join("") +
    "</div></div>" +
    roadmap(l) +
    '</div><div class="actions"><button class="primary gold" data-action="download-ticket">Download demo ticket</button><button class="secondary" data-action="calendar">Add to calendar</button><button class="secondary" data-action="invite">Copy invitation text</button></div><button class="quiet" data-action="dashboard">View captured test lead</button> <button class="quiet" data-action="restart">Start again</button><p class="hint">Demo only — not valid for expo entry.</p></section></div>'
  );
}
const cols = [
  "ticket",
  "name",
  "email",
  "phone",
  "office",
  "year",
  "level",
  "english",
  "intake",
  "funding",
  "qualification",
  "scoreType",
  "score",
  "budget",
  "field",
  "goals",
  "venue",
  "source",
  "medium",
  "campaign",
  "content",
  "consent",
  "updates",
  "created",
];
const labels = {
  ticket: "Ticket",
  name: "Name",
  email: "Email",
  phone: "Mobile",
  office: "Nearest office",
  year: "Study year",
  level: "Study level",
  english: "English test status",
  intake: "Preferred intake",
  funding: "Funding",
  qualification: "Highest qualification",
  scoreType: "Score scale",
  score: "Latest education score",
  budget: "Annual tuition budget (BDT)",
  field: "Study area",
  goals: "Expo priorities",
  venue: "Expo",
  source: "Source",
  medium: "Medium",
  campaign: "Campaign",
  content: "Content",
  consent: "Test consent",
  updates: "Updates opt-in",
  created: "Created",
};
function campaignURL() {
  const base =
    $("#campaign-base")?.value.trim() ||
    "https://your-public-expo-site.example/australia-quest";
  try {
    let u = new URL(base);
    if (!["http:", "https:"].includes(u.protocol)) return "";
    let source = $("#campaign-source")?.value || "facebook";
    u.searchParams.set("utm_source", source);
    u.searchParams.set("utm_medium", medium(source));
    u.searchParams.set("utm_campaign", "australia_expo_jan_2027");
    u.searchParams.set("utm_content", "road_to_australia");
    return u.href;
  } catch {
    return "";
  }
}
function medium(s) {
  return s === "google"
    ? "cpc"
    : ["facebook", "instagram"].includes(s)
      ? "paid_social"
      : s === "whatsapp"
        ? "messaging"
        : s === "qr"
          ? "offline"
          : "referral";
}
function campaignPreview() {
  if ($("#campaign-url"))
    $("#campaign-url").textContent = campaignURL() || "Enter a valid URL.";
}
function dashboard() {
  let visits = count("landing"),
    starts = count("quest_start"),
    leads = db.leads.length;
  let funnel = [
    ["Quest visits", visits],
    ["Started", starts],
    ["Dream route", count("chapter_1")],
    ["Profile stamp", count("chapter_2")],
    ["Opportunity stamp", count("chapter_3")],
    ["Golden Ticket", leads],
  ];
  return (
    '<div class="wrap"><div class="dashboard-head"><div><div class="label">MARKETING DASHBOARD</div><h1>From quest to qualified leads</h1><p>Four missions capture the complete student profile and campaign attribution.</p></div><div class="actions"><button class="primary" data-action="export" ' +
    (!leads ? "disabled" : "") +
    '>Export leads CSV</button><button class="danger" data-action="clear">Clear test data</button></div></div><div class="stats">' +
    [
      ["Visits", visits],
      ["Quest starts", starts],
      ["Profiles completed", count("chapter_3")],
      ["Test leads", leads],
    ]
      .map(
        (x) =>
          '<div class="stat"><span>' +
          x[0] +
          "</span><b>" +
          x[1] +
          "</b></div>",
      )
      .join("") +
    '</div><div class="dashboard-grid"><section class="dashboard-card"><h2>Journey funnel</h2><p>Unique browser journey runs.</p>' +
    funnel
      .map(
        (x) =>
          '<div class="funnel"><label>' +
          x[0] +
          '</label><div class="funnel-track"><span style="width:' +
          (visits ? Math.min(100, (x[1] / visits) * 100) : 0) +
          '%"></span></div><b>' +
          x[1] +
          "</b></div>",
      )
      .join("") +
    '</section><section class="dashboard-card"><h2>Test acquisition</h2><label class="group-label" for="campaign-source">Campaign source</label><select id="campaign-source"><option value="facebook">Facebook Ads</option><option value="instagram">Instagram Reels</option><option value="google">Google Ads</option><option value="whatsapp">WhatsApp</option><option value="qr">Offline QR</option><option value="referral">Student referral</option></select><button class="primary full" data-action="simulate">Simulate campaign visit</button><label class="group-label" for="campaign-base">Future deployed URL</label><input id="campaign-base" placeholder="https://your-public-expo-site.example/australia-quest"><div class="linkbox" id="campaign-url"></div><button class="secondary full" data-action="copy-campaign">Copy URL template</button></section></div><section class="dashboard-card"><h2>Captured test leads</h2><p>Scroll horizontally to see all fields, or export the CSV.</p>' +
    (leads
      ? '<div class="table-wrap"><table><thead><tr>' +
        cols.map((c) => "<th>" + esc(labels[c]) + "</th>").join("") +
        "</tr></thead><tbody>" +
        [...db.leads]
          .reverse()
          .map(
            (l) =>
              "<tr>" +
              cols
                .map(
                  (c) =>
                    "<td>" +
                    esc(
                      Array.isArray(l[c]) ? l[c].join(" / ") : (l[c] ?? "—"),
                    ) +
                    "</td>",
                )
                .join("") +
              "</tr>",
          )
          .join("") +
        "</tbody></table></div>"
      : '<div class="empty">Complete the quest with fictional details to see a test lead.</div>') +
    '</section><div class="notice">Local prototype. Production needs verified dropdown values, real privacy consent, a secure backend, Zoho CRM mapping, public hosting, analytics and live event check-in.</div></div>'
  );
}
function render(enter = true) {
  let app = $("#app");
  entering = enter;
  document.body?.classList?.toggle("game-on", screen !== "dashboard");
  document.body?.classList?.toggle("done-screen", screen === "confirm");
  document.body?.classList?.toggle("quest-active", screen === "quest");
  if (screen !== "quest") document.body?.classList?.remove("keyboard-open");
  $("#play-nav").classList.toggle("active", screen !== "dashboard");
  $("#dashboard-nav").classList.toggle("active", screen === "dashboard");
  $("#lead-count").textContent = db.leads.length;
  app.innerHTML =
    screen === "home"
      ? home()
      : screen === "quest"
        ? quest()
        : screen === "confirm"
          ? confirmPage()
          : dashboard();
  if (screen === "dashboard") campaignPreview();
  FX.steady();
}
function updateInput() {
  if (screen !== "quest") return;
  const a = q.answers;
  if ($("#score")) a.score = $("#score").value;
  for (const k of ["name", "email", "phone"])
    if ($("#" + k)) a[k] = $("#" + k).value;
  if ($("#consent")) a.consent = $("#consent").checked;
  if ($("#updates")) a.updates = $("#updates").checked;
}
function refreshHUD() {
  if (screen !== "quest") return;
  let p = progressPercent();
  let n = $("#progress-number"),
    f = $("#progress-fill"),
    c = $("#mission-count"),
    pn = $("#preview-name");
  if (n) n.textContent = p + "%";
  if (f) f.style.width = p + "%";
  let runner = $("#progress-runner");
  if (runner) runner.style.left = p + "%";
  let done = missionCount(),
    total = required[q.step].length;
  if ($("#mission-pips")) $("#mission-pips").innerHTML = pips(done, total);
  document
    .querySelector(".mission-footer")
    ?.classList.toggle("ready", done === total);
  let plane = $("#route-plane");
  if (plane) plane.style.left = Math.min(92, p * 0.92) + "%";
  if (c)
    c.textContent =
      missionCount() +
      "/" +
      required[q.step].length +
      " " +
      (q.step === 3 ? "details" : "choices") +
      " complete";
  if (pn) pn.textContent = q.answers.name || "Your name";
  let bar = document.querySelector(".progress-track");
  if (bar) bar.setAttribute("aria-valuenow", p);
}
function mobileMode() {
  return Boolean(window.matchMedia?.("(max-width: 680px)")?.matches);
}
function reducedMotion() {
  return Boolean(
    window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,
  );
}
function animateProgress(from) {
  const to = progressPercent(),
    fill = $("#progress-fill"),
    runner = $("#progress-runner"),
    plane = $("#route-plane");
  if (
    reducedMotion() ||
    !window.requestAnimationFrame ||
    !Number.isFinite(from) ||
    from === to
  )
    return;
  for (const [el, prop, value] of [
    [fill, "width", from],
    [runner, "left", from],
    [plane, "left", Math.min(92, from * 0.92)],
  ])
    if (el?.style) {
      el.style.transition = "none";
      el.style[prop] = value + "%";
    }
  window.requestAnimationFrame(() =>
    window.requestAnimationFrame(() => {
      if (fill?.style) {
        fill.style.transition = "width .48s cubic-bezier(.2,.8,.25,1)";
        fill.style.width = to + "%";
      }
      if (runner) {
        runner.style.transition = "left .7s cubic-bezier(.3,.7,.3,1)";
        runner.style.left = to + "%";
        runner.classList.add("hop");
      }
      if (plane?.style) {
        plane.style.transition = "left .58s cubic-bezier(.2,.8,.25,1)";
        plane.style.left = Math.min(92, to * 0.92) + "%";
      }
    }),
  );
}
/* Read the card's position before the screen is redrawn, then celebrate. */
function celebrate(button, change) {
  const box = button.getBoundingClientRect();
  change();
  FX.collect(box, award(), missionCount());
}
function scrollNextChoice(key) {
  if (!mobileMode() || !key || !window.requestAnimationFrame) return;
  const list = sections[q.step].keys,
    start = list.indexOf(key);
  if (start < 0) return;
  const next = list
    .slice(start + 1)
    .find((k) =>
      k === "contact"
        ? ["name", "email", "phone", "consent"].some((x) => !completeField(x))
        : k !== "goals" && !completeField(k),
    );
  if (!next) return;
  window.requestAnimationFrame(() => {
    if (screen !== "quest") return;
    const el = $("#group-" + next);
    if (!el?.getBoundingClientRect) return;
    const rect = el.getBoundingClientRect(),
      footer = document.querySelector(".mission-footer"),
      bottom =
        footer?.getBoundingClientRect?.().top ||
        (window.innerHeight || 800) - 100;
    if (rect.top > bottom - 110)
      el.scrollIntoView({
        block: "start",
        behavior: reducedMotion() ? "auto" : "smooth",
      });
  });
}
function renderKeep(key = "") {
  let top = window.scrollY || 0,
    from = parseInt($("#progress-number")?.textContent || "", 10);
  render(false);
  window.scrollTo(0, top);
  animateProgress(from);
  if (key) {
    document
      .querySelector("#group-" + key + ' button[data-action="edit"]')
      ?.focus({ preventScroll: true });
    scrollNextChoice(key);
  }
  q.flash = "";
  q.stampFlash = null;
}
function keyboardState() {
  if (!document.body?.classList) return;
  const viewport = window.visualViewport,
    typing =
      ["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName) &&
      document.activeElement?.type !== "checkbox";
  const open =
    mobileMode() &&
    typing &&
    viewport &&
    window.innerHeight - viewport.height > 110;
  document.body.classList.toggle("keyboard-open", Boolean(open));
}

function error(s, key = "") {
  const e = $("#error");
  if (e) e.innerHTML = '<div class="error">' + esc(s) + "</div>";
  else toast(s);
  if (key) {
    toast(s);
    FX.play("oops");
    const el = document.querySelector("#group-" + key);
    el?.scrollIntoView({ block: "nearest" });
    el?.classList.remove("nudge");
    void el?.offsetWidth;
    el?.classList.add("nudge");
  }
}
function nextMission() {
  if (screen !== "quest" || q.step >= 3) return;
  updateInput();
  let missing = required[q.step].find((k) => !completeField(k));
  if (missing)
    return error(
      "Choose or enter " +
        (shortLabels[missing] || missing).toLowerCase() +
        " before continuing.",
      missing,
    );
  track("chapter_" + (q.step + 1));
  const index = q.step,
    before = awardStamp(index);
  q.stampFlash = q.step;
  q.step++;
  q.editing = [];
  q.flash = "";
  q.passportOpen = false;
  render();
  q.stampFlash = null;
  window.scrollTo(0, 0);
  $("#question-title")?.focus({ preventScroll: true });
  toast("Passport stamp earned!");
  FX.mission({ index, chapters, before, after: xpTotal() });
}
function pick(key, i, venue = false) {
  if (screen !== "quest" || !sections[q.step].keys.includes(key)) return;
  let val = venue ? venues[i]?.city : def(key)?.options?.[i]?.label;
  if (!val) return;
  updateInput();
  q.answers[key] = val;
  q.editing = q.editing.filter((k) => k !== key);
  q.flash = key;
  renderKeep(key);
}
function claim() {
  if (screen !== "quest" || q.step !== 3 || q.record) return;
  updateInput();
  let a = q.answers,
    p = String(a.phone || "").trim();
  if (!a.office) return error("Choose your nearest office.", "office");
  if (!a.venue) return error("Choose your expo location.", "venue");
  if (!completeField("name"))
    return error("Please enter your name.", "contact");
  if (!completeField("email"))
    return error("Please enter a valid email address.", "contact");
  if (!completeField("phone"))
    return error(
      "Enter a valid Bangladesh mobile number (10 digits, or 11 with the initial 0).",
      "contact",
    );
  if (!a.consent)
    return error(
      "Please approve saving your fictional test information.",
      "contact",
    );
  for (let i = 0; i < 3; i++) {
    const missing = required[i].find((k) => !completeField(k));
    if (missing) {
      q.step = i;
      render();
      return error(
        "Please complete " + shortLabels[missing].toLowerCase() + ".",
        missing,
      );
    }
  }
  let l = {
    ticket: "RTA-" + uid(),
    ...a,
    name: a.name.trim(),
    email: a.email.trim(),
    phone: "+880" + p.replace(/^0/, ""),
    ...campaign,
    created: new Date().toISOString(),
  };
  db.leads.push(l);
  if (!save()) {
    db.leads.pop();
    return error(
      "Local storage is unavailable. Open this file in a browser that permits local storage.",
    );
  }
  q.record = l;
  awardStamp(3);
  track("chapter_4");
  track("registration", { ticket: l.ticket });
  go("confirm");
  FX.vault(chapters);
  toast("Golden Ticket unlocked!");
}

function download(name, data, type) {
  let u = URL.createObjectURL(new Blob([data], { type })),
    a = document.createElement("a");
  a.href = u;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 1500);
}
function csv(v) {
  let s = Array.isArray(v) ? v.join(" / ") : String(v ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return '"' + s.replace(/"/g, '""') + '"';
}
function exportCSV() {
  download(
    "PFEC_Australia_Quest_Demo_Leads.csv",
    "\uFEFF" +
      [cols, ...db.leads.map((l) => cols.map((c) => l[c]))]
        .map((r) => r.map(csv).join(","))
        .join("\r\n"),
    "text/csv;charset=utf-8",
  );
}
function downloadTicket() {
  let l = q.record,
    v = venues.find((x) => x.city === l.venue);
  download(
    l.ticket + ".html",
    '<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Demo Golden Ticket</title><style>body{font-family:Inter,system-ui,"Segoe UI",sans-serif;background:#100796;margin:0;min-height:100vh;display:grid;align-items:center;padding:24px 16px;box-sizing:border-box}@media print{body{background:#fff}}' +
      TICKET_CSS +
      "</style><main>" +
      ticketHTML(l, v) +
      "</main></html>",
    "text/html",
  );
}
function calendar() {
  let l = q.record,
    v = venues.find((x) => x.city === l.venue),
    now = new Date()
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}Z$/, "Z");
  download(
    "PFEC_Expo_" + v.city + "_Demo.ics",
    [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//PFEC//Demo//EN",
      "BEGIN:VEVENT",
      "UID:" + l.ticket + "@pfec-demo",
      "DTSTAMP:" + now,
      "DTSTART;TZID=Asia/Dhaka:202701" + v.day + "T" + v.start,
      "DTEND;TZID=Asia/Dhaka:202701" + v.day + "T170000",
      "SUMMARY:PFEC Australia Education Expo (Demo Reminder)",
      "LOCATION:" + v.place.replace(/,/g, "\\,"),
      "DESCRIPTION:Demo only. Not a real registration.",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n"),
    "text/calendar",
  );
}
async function copy(s) {
  if (!s) return;
  try {
    await navigator.clipboard.writeText(s);
    toast("Copied to clipboard");
  } catch {
    window.prompt("Copy this text:", s);
  }
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-action]");
  if (!b) return;
  const a = b.dataset.action,
    v = b.dataset.value,
    i = Number(v),
    key = b.dataset.key;
  if (b.disabled) return;
  switch (a) {
    case "start":
      begin();
      break;
    case "pick":
      celebrate(b, () => pick(key, i));
      break;
    case "venue":
      celebrate(b, () => pick("venue", i, true));
      break;
    case "toggle-passport":
      updateInput();
      q.passportOpen = !q.passportOpen;
      renderKeep();
      document
        .querySelector(".passport-toggle")
        ?.focus({ preventScroll: true });
      break;
    case "edit":
      updateInput();
      if (key === "score") q.scoreCompact = false;
      else if (!q.editing.includes(key)) q.editing.push(key);
      renderKeep();
      document
        .querySelector(
          "#group-" + key + " .quick-choice, #group-" + key + " .expo-choice",
        )
        ?.focus({ preventScroll: true });
      break;
    case "goal": {
      updateInput();
      let x = def("goals").options[i]?.label;
      if (!x) break;
      let g = q.answers.goals;
      if (g.includes(x)) q.answers.goals = g.filter((z) => z !== x);
      else if (g.length < 2) {
        celebrate(b, () => {
          g.push(x);
          renderKeep();
        });
        break;
      } else {
        toast("Choose up to two priorities.");
        break;
      }
      renderKeep();
      break;
    }
    case "score-type":
      updateInput();
      if (q.answers.scoreType !== v) q.answers.score = "";
      q.answers.scoreType = v;
      q.scoreCompact = false;
      renderKeep();
      $("#score")?.focus({ preventScroll: true });
      break;
    case "score-confirm":
      updateInput();
      if (!completeField("score"))
        return error("Enter your latest result, or choose not sure.", "score");
      q.answers.score = q.answers.score.trim();
      q.scoreCompact = true;
      q.flash = "score";
      celebrate(b, () => renderKeep("score"));
      break;
    case "score-skip":
      q.answers.scoreType = "Not sure";
      q.answers.score = "Not sure / result pending";
      q.scoreCompact = true;
      q.flash = "score";
      celebrate(b, () => renderKeep("score"));
      break;
    case "next-mission":
      nextMission();
      break;
    case "claim":
      claim();
      break;
    case "back":
      updateInput();
      cancelAdvance();
      q.editing = [];
      q.stampFlash = null;
      if (q.step > 0) {
        q.step--;
        render();
        window.scrollTo(0, 0);
        $("#question-title")?.focus({ preventScroll: true });
      } else go("home");
      break;
    case "dashboard":
      go("dashboard");
      break;
    case "restart":
      restart();
      break;
    case "download-ticket":
      downloadTicket();
      break;
    case "calendar":
      calendar();
      break;
    case "invite":
      copy(
        "Explore your study future at the PFEC Australia Education Expo — Dhaka 23 January or Chattogram 25 January 2027. The public campaign link will be available at launch.",
      );
      break;
    case "export":
      exportCSV();
      break;
    case "copy-campaign":
      copy(campaignURL());
      break;
    case "simulate": {
      let s = $("#campaign-source").value;
      campaign = {
        source: s,
        medium: medium(s),
        campaign: "australia_expo_jan_2027",
        content: "road_to_australia",
      };
      restart();
      toast("Simulated " + s + " visit");
      break;
    }
    case "clear":
      if (
        confirm(
          "Delete all fictional test leads and analytics for this version?",
        )
      ) {
        db = { leads: [], events: [] };
        save();
        q = fresh();
        FX.setXP(0);
        seen = new Set();
        render();
        toast("Test data cleared.");
      }
      break;
  }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "campaign-base") campaignPreview();
  else if (screen === "quest") {
    updateInput();
    refreshHUD();
  }
});
document.addEventListener("change", (e) => {
  if (e.target.id === "campaign-source") campaignPreview();
  else if (screen === "quest") {
    updateInput();
    refreshHUD();
    award();
  }
});
document.addEventListener("keydown", (e) => {
  if (
    screen !== "quest" ||
    e.key !== "Enter" ||
    !["name", "email", "score", "phone"].includes(e.target.id)
  )
    return;
  e.preventDefault();
  if (e.target.id === "score") {
    updateInput();
    if (completeField("score")) {
      q.scoreCompact = true;
      q.flash = "score";
      renderKeep("score");
      award();
    } else error("Enter your result, or choose not sure.", "score");
  } else if (e.target.id === "name") $("#email")?.focus();
  else if (e.target.id === "email") $("#phone")?.focus();
  else if (e.target.id === "phone") $("#consent")?.focus();
});
window.visualViewport?.addEventListener("resize", keyboardState);
document.addEventListener("focusin", keyboardState);
document.addEventListener("focusout", () => setTimeout(keyboardState, 120));
$("#home-logo").addEventListener("click", () => restart());
$("#play-nav").addEventListener("click", () =>
  screen === "quest" ? null : restart(),
);
$("#dashboard-nav").addEventListener("click", () => {
  updateInput();
  go("dashboard");
});
track("landing");
render();
