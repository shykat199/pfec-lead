"use strict";
/* Game layer: particles, sound, XP display and full-screen scenes.
   script.js owns the answers and the score; this file only shows them. */
const RANKS = [
  { xp: 0, name: "Explorer", icon: "🧭" },
  { xp: 300, name: "Navigator", icon: "🗺️" },
  { xp: 550, name: "Pathfinder", icon: "🥾" },
  { xp: 750, name: "Trailblazer", icon: "🔥" },
  { xp: 1100, name: "Voyager", icon: "👑" },
];
const FX = (() => {
  const get = (s) => document.querySelector(s);
  const calm = () =>
    Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
  const rankIndex = (xp) => RANKS.findLastIndex((r) => xp >= r.xp);

  /* ---------- Particles: one canvas that only runs while something moves ---------- */
  const canvas = get("#fx-canvas"),
    ctx = canvas.getContext("2d"),
    COLOURS = ["#31eb7c", "#ffd477", "#ffffff", "#a59afa", "#7bffac"];
  let bits = [],
    frame = 0,
    last = 0;
  function size() {
    const d = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = innerWidth * d;
    canvas.height = innerHeight * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  function star(r) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4,
        l = i % 2 ? r * 0.36 : r;
      ctx.lineTo(Math.cos(a) * l, Math.sin(a) * l);
    }
    ctx.fill();
  }
  function tick(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    bits = bits.filter((b) => (b.age += dt) < b.life && b.y < innerHeight + 40);
    for (const b of bits) {
      b.vy += b.gravity * dt;
      b.vx *= 1 - b.drag * dt;
      b.vy *= 1 - b.drag * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.turn += b.spin * dt;
      ctx.save();
      ctx.globalAlpha = Math.min(1, (b.life - b.age) * 2.4);
      ctx.translate(b.x, b.y);
      ctx.rotate(b.turn);
      ctx.fillStyle = b.colour;
      if (b.paper) {
        ctx.scale(1, Math.cos(b.turn * 2.3));
        ctx.fillRect(-b.r, -b.r * 0.6, b.r * 2, b.r * 1.2);
      } else star(b.r);
      ctx.restore();
    }
    if (bits.length) frame = requestAnimationFrame(tick);
    else {
      frame = 0;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
    }
  }
  function burst(x, y, n = 16, o = {}) {
    if (calm()) return;
    const { speed = 230, angle = 0, spread = Math.PI * 2, paper = false } = o;
    for (let i = 0; i < n; i++) {
      const a = angle + (Math.random() - 0.5) * spread,
        v = speed * (0.35 + Math.random() * 0.75);
      bits.push({
        x,
        y,
        vx: Math.cos(a) * v,
        vy: Math.sin(a) * v,
        gravity: paper ? 520 : 260,
        drag: paper ? 1.1 : 1.8,
        turn: Math.random() * 6,
        spin: (Math.random() - 0.5) * 9,
        r: paper ? 4 + Math.random() * 4 : 3 + Math.random() * 5,
        life: paper ? 2.2 + Math.random() * 1.4 : 0.55 + Math.random() * 0.4,
        age: 0,
        paper,
        colour: COLOURS[(Math.random() * COLOURS.length) | 0],
      });
    }
    if (!frame) {
      size();
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function cannons() {
    const n = innerWidth < 700 ? 45 : 85,
      speed = Math.min(1250, innerHeight * 1.35),
      o = { speed, spread: 0.8, paper: true };
    burst(0, innerHeight * 0.85, n, { ...o, angle: -1.05 });
    burst(innerWidth, innerHeight * 0.85, n, { ...o, angle: -2.09 });
  }

  /* ---------- Sound: generated notes. The Start button turns it on, unless the
     player has already used the speaker button; that choice is remembered. ---------- */
  const SOUND = "pfec_quest_sound";
  let audio = null,
    sound = false,
    chosen = false;
  try {
    const saved = localStorage.getItem(SOUND);
    chosen = saved !== null;
    sound = saved === "on";
  } catch {}
  function note(freq, at = 0, length = 0.16, type = "triangle", volume = 0.09) {
    const t = audio.currentTime + at,
      o = audio.createOscillator(),
      g = audio.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(volume, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + length);
    o.connect(g).connect(audio.destination);
    o.start(t);
    o.stop(t + length + 0.02);
  }
  const TUNES = {
    start: () =>
      [392, 523, 659, 1047].forEach((f, i) => note(f, i * 0.08, 0.28)),
    pick: (n = 0) => {
      const f = 523 * Math.pow(1.122, n);
      note(f);
      note(f * 1.5, 0.07);
    },
    stamp: () => note(82, 0, 0.3, "square", 0.12),
    rank: () => [523, 659, 784, 1047].forEach((f, i) => note(f, i * 0.09, 0.3)),
    win: () =>
      [392, 523, 659, 784, 1047, 1319].forEach((f, i) =>
        note(f, i * 0.11, 0.55),
      ),
    oops: () => note(180, 0, 0.18, "sawtooth", 0.04),
  };
  function play(name, arg) {
    if (!sound) return;
    try {
      audio ||= new AudioContext();
      if (audio.state === "suspended") audio.resume();
      TUNES[name](arg);
      if (name !== "oops") navigator.vibrate?.(name === "pick" ? 12 : 35);
    } catch {}
  }
  const toggle = get("#sound-toggle");
  const showSound = () => {
    toggle.setAttribute("aria-pressed", sound);
    toggle.title = sound ? "Sound on" : "Sound off";
  };
  toggle.addEventListener("click", () => {
    sound = !sound;
    chosen = true;
    try {
      localStorage.setItem(SOUND, sound ? "on" : "off");
    } catch {}
    showSound();
    play("pick", 2);
  });
  showSound();
  /* Browsers only allow audio after a tap, so this runs from the Start button. */
  function startSound() {
    if (!chosen) sound = true;
    showSound();
    play("start");
  }

  /* ---------- XP bar in the header ---------- */
  let shown = 0,
    counting = 0,
    pending = 0;
  function paint(xp) {
    const i = rankIndex(xp),
      next = RANKS[i + 1],
      from = RANKS[i].xp;
    get("#xp-total").textContent = Math.round(xp);
    get("#xp-rank").textContent = RANKS[i].name;
    get("#xp-icon").textContent = RANKS[i].icon;
    get("#xp-fill").style.transform =
      "scaleX(" + (next ? (xp - from) / (next.xp - from) : 1) + ")";
  }
  function setXP(xp, wait = 0) {
    clearTimeout(pending);
    cancelAnimationFrame(counting);
    if (calm() || xp <= shown) return paint((shown = xp));
    pending = setTimeout(() => {
      const from = shown,
        began = performance.now(),
        hud = get("#xp-hud");
      hud.classList.remove("bump");
      void hud.offsetWidth;
      hud.classList.add("bump");
      const step = (now) => {
        const p = Math.min(1, Math.max(0, (now - began) / 450));
        paint((shown = from + (xp - from) * p));
        if (p < 1) counting = requestAnimationFrame(step);
      };
      counting = requestAnimationFrame(step);
    }, wait);
  }

  /* An answer flies from the tapped card to the XP bar. */
  function collect(box, gain, n) {
    play("pick", n);
    if (calm() || !box?.width) return;
    const x = box.left + box.width / 2,
      y = box.top + box.height / 2,
      to = get("#xp-hud").getBoundingClientRect(),
      el = document.createElement("div");
    burst(x, y, 18);
    el.className = "collect-flight" + (gain ? " xp-flight" : "");
    el.setAttribute("aria-hidden", "true");
    el.textContent = gain ? "+" + gain + " XP" : "✓";
    el.style.left = x + "px";
    el.style.top = y + "px";
    el.style.setProperty("--fx-x", to.left + to.width / 2 - x + "px");
    el.style.setProperty("--fx-y", to.top + to.height / 2 - y + "px");
    document.body.append(el);
    setTimeout(() => el.remove(), 900);
  }

  /* ---------- Full-screen scenes: always short, any tap or key skips ---------- */
  let scene = null,
    timers = [];
  function clear() {
    timers.forEach(clearTimeout);
    timers = [];
    scene?.remove();
    scene = null;
    document.body.classList.remove("scene-open");
  }
  function open(cls, html, length) {
    clear();
    scene = document.createElement("div");
    scene.className = "scene " + cls;
    scene.setAttribute("aria-hidden", "true");
    scene.innerHTML = html + '<p class="scene-skip">Tap to continue</p>';
    scene.addEventListener("click", clear);
    document.body.append(scene);
    document.body.classList.add("scene-open");
    later(() => scene.classList.add("leaving"), length - 280);
    later(clear, length);
  }
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  document.addEventListener(
    "keydown",
    (e) => {
      if (!scene || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (["Enter", " ", "Escape"].includes(e.key)) e.preventDefault();
      clear();
    },
    true,
  );

  function mission({ index, chapters, before, after }) {
    if (calm()) return;
    const c = chapters[index],
      rank = RANKS[rankIndex(after)],
      up = rankIndex(after) > rankIndex(before),
      at = (n) => (n / (chapters.length - 1)) * 100 + "%";
    open(
      "stamp-scene",
      '<div class="scene-rays"></div><div class="scene-body"><p class="scene-kicker">Mission ' +
        (index + 1) +
        ' complete</p><div class="book"><div class="book-page"><div class="ink"><span>' +
        c.icon +
        "</span><b>" +
        c.title +
        "</b><small>PFEC · 2027</small></div></div></div>" +
        '<div class="scene-reward"><strong>+100 XP</strong>' +
        (up ? "<span>" + rank.icon + " New rank: " + rank.name + "</span>" : "") +
        '</div><div class="scene-route" style="--from:' +
        at(index) +
        ";--to:" +
        at(index + 1) +
        '"><i class="scene-plane">✈</i>' +
        chapters
          .map(
            (x, i) =>
              '<span class="' +
              (i <= index ? "done" : i === index + 1 ? "next" : "") +
              '">' +
              (i <= index ? "✓" : x.icon) +
              "</span>",
          )
          .join("") +
        '</div><p class="scene-next">Next: ' +
        chapters[index + 1].title +
        "</p></div>",
      3000,
    );
    later(() => {
      const r = get(".ink")?.getBoundingClientRect();
      if (r) burst(r.left + r.width / 2, r.top + r.height / 2, 44, { speed: 480 });
      play("stamp");
    }, 620);
    later(() => play("rank"), 1000);
  }

  function vault(chapters) {
    if (calm()) return;
    open(
      "vault-scene",
      '<div class="vault-view scene-art scene-3"></div><div class="vault-flash"></div><div class="vault-door left"></div><div class="vault-door right"></div><div class="vault-lock">' +
        chapters
          .map((c, i) => '<span style="--i:' + i + '">' + c.icon + "</span>")
          .join("") +
        "<b>✦</b></div>",
      4000,
    );
    chapters.forEach((_, i) => later(() => play("pick", i * 2), 200 + i * 200));
    later(() => {
      play("win");
      cannons();
    }, 1550);
  }

  /* Looping animations keep their place when script.js redraws the screen. */
  function steady() {
    if (calm()) return;
    for (const a of document.getAnimations?.({ subtree: true }) || [])
      if (a.effect?.getTiming().iterations === Infinity) a.startTime = 0;
  }

  /* Tickets lean towards the mouse. */
  if (window.matchMedia?.("(hover: hover)")?.matches)
    document.addEventListener(
      "pointermove",
      (e) => {
        if (calm()) return;
        for (const el of document.querySelectorAll("[data-tilt]")) {
          const r = el.parentElement.getBoundingClientRect(),
            clamp = (v) => Math.max(-1, Math.min(1, v)),
            x = clamp((e.clientX - r.left - r.width / 2) / r.width),
            y = clamp((e.clientY - r.top - r.height / 2) / r.height),
            far = Math.hypot(x, y);
          el.style.rotate = far
            ? `${-y} ${x} 0 ${far * Number(el.dataset.tilt)}deg`
            : "none";
        }
      },
      { passive: true },
    );
  addEventListener("resize", () => frame && size());

  return { play, startSound, collect, setXP, mission, vault, cannons, clear, steady, rankIndex };
})();
