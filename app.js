/* ============================================================
   English for Grade 1 — app logic
   ============================================================ */

const $ = (sel, root = document) => root.querySelector(sel);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const el = id => document.getElementById(id);

function toast(msg) {
  let t = el("toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add("on");
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove("on"), 2000);
}

/* ---------- small inline icons (no emoji font needed) ---------- */
const IC = {
  spk: `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.12em"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>`,
  book: `<svg viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5.5c3-1.2 6-1.2 9 .6 3-1.8 6-1.8 9-.6v12.6c-3-1.2-6-1.2-9 .6-3-1.8-6-1.8-9-.6z"/><path d="M12 6.1v12.6"/></svg>`,
  film: `<svg viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.2v5.6l5-2.8z" fill="currentColor" stroke="none"/></svg>`,
  pencil: `<svg viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1-4.2L16.4 4.4a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8L8.2 19z"/><path d="M14.6 6.2 17.8 9.4"/></svg>`,
  home: `<svg viewBox="0 0 24 24" width="1.3em" height="1.3em" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5 12 4.5l8 7"/><path d="M6.5 10.5V19h11v-8.5"/></svg>`,
  eraser: `<svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M8 19h11"/><path d="M4.8 15.2 13 7a2 2 0 0 1 2.8 0l2.4 2.4a2 2 0 0 1 0 2.8L11 19H8.4l-3.6-3.8z"/></svg>`,
  redo: `<svg viewBox="0 0 24 24" width="1.1em" height="1.1em" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4.5V9h-4.5"/></svg>`
};

/* ------------------------------------------------------------
   Speech — the browser speaks; nothing is downloaded
   ------------------------------------------------------------ */
const Speech = (() => {
  const synth = window.speechSynthesis || null;
  let voices = [];
  let unlocked = false;

  function load() { try { voices = synth ? synth.getVoices() : []; } catch (e) { voices = []; } }
  if (synth) {
    load();
    if (typeof synth.addEventListener === "function") synth.addEventListener("voiceschanged", load);
    else synth.onvoiceschanged = load;
  }

  function norm(l) { return (l || "").toLowerCase().replace("_", "-"); }

  function pick(lang) {
    if (!voices.length) load();
    if (!voices.length) return null;
    const want = lang === "ar"
      ? ["ar-eg", "ar-sa", "ar"]
      : ["en-gb", "en-us", "en-au", "en"];
    for (const w of want) {
      const v = voices.find(v => norm(v.lang).startsWith(w));
      if (v) return v;
    }
    return null;
  }

  function unlock() {
    if (unlocked || !synth) return;
    unlocked = true;
    try {
      const u = new SpeechSynthesisUtterance(" ");
      u.volume = 0; u.rate = 1;
      synth.speak(u);
    } catch (e) { /* ignore */ }
  }

  function say(text, opt = {}) {
    if (!synth || !text) { if (opt.onend) setTimeout(opt.onend, 300); return null; }
    const u = new SpeechSynthesisUtterance(text);
    const lang = opt.lang || "en";
    const v = pick(lang);
    if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = lang === "ar" ? "ar-EG" : "en-GB"; }
    u.rate = opt.rate || 0.9;
    u.pitch = opt.pitch || 1;
    u.volume = 1;
    if (opt.onend) u.onend = () => opt.onend();
    if (opt.onerror) u.onerror = () => opt.onerror();
    if (opt.queue !== true) { try { synth.cancel(); } catch (e) {} }
    try { synth.speak(u); } catch (e) { if (opt.onend) opt.onend(); }
    return u;
  }

  function stop() { try { synth && synth.cancel(); } catch (e) {} }

  /* speak a list one after another */
  function seq(list, done) {
    let i = 0;
    const step = () => {
      if (i >= list.length) { if (done) done(); return; }
      const it = list[i++];
      say(it.t, {
        lang: it.lang || "en", rate: it.rate, queue: true,
        onend: () => setTimeout(step, it.gap == null ? 220 : it.gap),
        onerror: () => setTimeout(step, 200)
      });
    };
    step();
  }

  return { say, seq, stop, unlock, hasVoices: () => !!synth && voices.length > 0 };
})();

/* ------------------------------------------------------------
   Little sounds (no files)
   ------------------------------------------------------------ */
const Sfx = (() => {
  let ctx = null;
  function ac() {
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { ctx = null; } }
    if (ctx && ctx.state === "suspended") { try { ctx.resume(); } catch (e) {} }
    return ctx;
  }
  function tone(f, t0, dur, type = "sine", vol = .18) {
    const c = ac(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.value = f;
    o.connect(g); g.connect(c.destination);
    const t = c.currentTime + t0;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + .02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.start(t); o.stop(t + dur + .02);
  }
  return {
    ok() { tone(660, 0, .16); tone(880, .1, .2); },
    yay() { tone(523, 0, .14); tone(659, .1, .14); tone(784, .2, .22); },
    no() { tone(300, 0, .18, "triangle", .14); tone(220, .12, .2, "triangle", .12); },
    pop() { tone(520, 0, .08, "sine", .1); }
  };
})();

/* ------------------------------------------------------------
   Progress (stored on the device only)
   ------------------------------------------------------------ */
const Progress = {
  key: "eng1.progress.v1",
  all() { try { return JSON.parse(localStorage.getItem(this.key) || "{}"); } catch (e) { return {}; } },
  get(id) { return this.all()[id] || null; },
  set(id, stars) {
    const a = this.all();
    if (!a[id] || a[id].stars < stars) a[id] = { stars, at: Date.now() };
    try { localStorage.setItem(this.key, JSON.stringify(a)); } catch (e) {}
  }
};

/* ------------------------------------------------------------
   Small view helpers
   ------------------------------------------------------------ */
const faceArt = who => {
  const m = { Maya: MAYA, Hana: HANA, Teacher: TEACHER }[who] || MAYA;
  return `<svg viewBox="-34 -138 68 68">${kid({ ...m, x: 0, y: 0, s: 1 })}</svg>`;
};

const starsFor = (got, total) => {
  const p = got / total;
  if (p >= 0.9) return 3;
  if (p >= 0.7) return 2;
  if (p >= 0.4) return 1;
  return 0;
};

const starRow = n => "★".repeat(n) + "☆".repeat(3 - n);

function footer() {
  return `<div class="footer">
    <div class="name">${esc(APP.author)}</div>
    <div class="sub">${esc(APP.ar)} · ${esc(APP.term)}</div>
  </div>`;
}

function topbar(back, crumb, sub) {
  return `<div class="topbar">
    ${back ? `<button class="icon-btn" data-go="${back}" aria-label="رجوع">‹</button>` : `<span style="width:52px"></span>`}
    <div class="crumb">${esc(crumb)}${sub ? `<small>${esc(sub)}</small>` : ""}</div>
    <div class="spacer"></div>
    <button class="icon-btn" data-go="#/" aria-label="الرئيسية">${IC.home}</button>
  </div>`;
}

/* ------------------------------------------------------------
   Views
   ------------------------------------------------------------ */
function viewHome() {
  const cards = UNITS.map(u => {
    const l = u.ready ? LESSONS[u.lessons[0]] : null;
    return `<button class="unit-card ${u.ready ? "ready" : "locked"}" ${u.ready ? `data-go="#/unit/${u.n}"` : `data-soon="1"`}>
      <span class="num">${u.n}</span>
      <div class="art">${ART[u.icon] || ""}</div>
      <div class="en">${esc(u.en)}</div>
      <div class="ar">${esc(u.ar)}</div>
      ${u.ready ? "" : `<span class="soon">قريبًا</span>`}
    </button>`;
  }).join("");

  return `<div class="screen">
    ${topbar(null, APP.en, APP.ar)}
    <div class="hero">
      <div class="sun"></div><div class="cloud"></div>
      <div class="hero-txt">
        <h1>${esc(APP.en)}</h1>
        <p class="ar">${esc(APP.ar)}</p>
        <span class="term">${esc(APP.term)}</span>
        <div class="credit-line" style="margin-top:12px;display:inline-block;white-space:nowrap;background:#FFF3D6;border:2.6px solid #2E2745;border-radius:999px;padding:6px 16px;font-weight:800;font-size:15px;color:#2E2745;box-shadow:0 3px 0 rgba(46,39,69,.12)">${esc(APP.credit || APP.author)}</div>
      </div>
      <div class="mascot floaty">${ART.tigerHead}</div>
    </div>
    <div class="section-title"><span class="dot"></span> الوحدات</div>
    <div class="units">${cards}</div>
    ${footer()}
  </div>`;
}

function viewUnit(n) {
  const u = UNITS.find(x => x.n === n);
  if (!u) return viewHome();
  const lessons = (u.lessons || []).map(id => {
    const L = LESSONS[id];
    const pr = Progress.get(id);
    return `<button class="lesson-card" data-go="#/lesson/${id}/learn">
      <div class="thumb">${ART[L.icon] || ""}</div>
      <div class="txt">
        <div class="kicker">الدرس ${L.n} ${pr ? "· " + starRow(pr.stars) : ""}</div>
        <div class="name">${esc(L.en)}<small>${esc(L.ar)}</small></div>
      </div>
      <div class="go">›</div>
    </button>`;
  }).join("");

  return `<div class="screen">
    ${topbar("#/", "الوحدة " + u.n, u.ar)}
    <div class="unit-head">
      <div class="badge">${ART[u.icon] || ""}</div>
      <div><h2>${esc(u.en)}</h2><p>${esc(u.ar)}</p></div>
    </div>
    <div class="section-title"><span class="dot"></span> دروس الوحدة</div>
    <div class="lessons">${lessons}
      ${u.n === 1 ? `<button class="lesson-card test" data-go="#/test/1">
        <div class="thumb">${ART.board}</div>
        <div class="txt"><div class="kicker">اختبار الوحدة</div>
          <div class="name">Unit 1 Test<small>أسئلة على الوحدة كلها</small></div></div>
        <div class="go">›</div></button>` : ""}
    </div>
    ${footer()}
  </div>`;
}

function viewLesson(id, tab) {
  const L = LESSONS[id];
  if (!L) return viewHome();
  const tabs = [["learn", IC.book, "الشرح"], ["video", IC.film, "الفيديو"], ["quiz", IC.pencil, "الأسئلة"]]
    .map(([k, em, label]) =>
      `<button class="tab" role="tab" aria-selected="${tab === k}" data-go="#/lesson/${id}/${k}">
        <span class="em">${em}</span><span>${label}</span></button>`).join("");

  let body = "";
  if (tab === "learn") body = viewLearn(L);
  else if (tab === "video") body = viewVideoShell(L);
  else body = viewQuizShell(L);

  return `<div class="screen">
    ${topbar("#/unit/" + L.unit, "الدرس " + L.n + " · " + L.ar, L.en)}
    <div class="unit-head">
      <div class="badge">${ART[L.icon] || ""}</div>
      <div><h2>${esc(L.en)}</h2><p>${esc(L.ar)}</p></div>
    </div>
    <div class="tabs">${tabs}</div>
    ${body}
    ${footer()}
  </div>`;
}

/* ---------- learn ---------- */
function viewLearn(L) {
  const goals = `<div class="card"><h3><span class="n">✓</span> في هذا الدرس</h3>
    <div class="hint">${L.goals.map(g => "• " + esc(g)).join("<br>")}</div></div>`;

  const dialog = L.dialog ? `<div class="card">
      <h3><span class="n">1</span> الحوار <small style="font-weight:700;color:#8A82A0;font-size:11px">اضغط على أي جملة لتسمعها</small></h3>
      <div class="dialog">${L.dialog.map((d, i) => `
        <div class="dlg ${d.who === "Hana" ? "right" : ""}">
          <div class="ava">${faceArt(d.who)}</div>
          <div class="say" data-say="${esc(d.en)}" data-lang="en" data-rate="0.88">
            <div class="who">${esc(d.who)}</div>
            <div class="en">${esc(d.en)}</div>
            <div class="ar">${esc(d.ar)}</div>
            <button class="spk" data-say="${esc(d.en)}" data-lang="en" data-rate="0.88">${IC.spk}</button>
          </div>
        </div>`).join("")}
      </div></div>` : "";

  const letter = L.letter ? `<div class="letter-hero">
      <div class="big">${L.letter.up}<small>${L.letter.low}</small></div>
      <div class="info">
        <b>حرف ${L.letter.up}${L.letter.low}</b>
        <span>صوته في الكلمة:</span>
        <div class="sound" dir="ltr" data-say="${L.letter.up}. ${L.letter.low}." data-lang="en" data-rate="0.75">${L.letter.sound} ${IC.spk}</div>
      </div>
    </div>` : "";

  const vocab = `<div class="card">
      <h3><span class="n">${L.dialog ? 2 : 1}</span> الكلمات <small style="font-weight:700;color:#8A82A0;font-size:11px">اضغط الكلمة تسمعها · اضغط المقطع تسمعه وحده</small></h3>
      <div class="vocab">${L.vocab.map(v => `
        <div class="word-card" data-say="${esc(v.w)}" data-lang="en" data-rate="0.82">
          <div class="pic">${ART[v.art] || ""}</div>
          <div class="word">${esc(v.w)}</div>
          <div class="syls">${v.syl.map((s, i) =>
            `<span class="syl" data-say="${esc(s)}" data-lang="en" data-rate="0.6">${esc(s)}</span>${i < v.syl.length - 1 && v.w.indexOf(" ") < 0 ? '<span class="syl" style="border:0;background:none;color:#B9B2CC">-</span>' : ""}`).join("")}</div>
          <div class="mean">${esc(v.ar)}</div>
          <div class="tap">اضغط لتسمع</div>
        </div>`).join("")}</div>
      <div class="row" style="margin-top:12px">
        <button class="btn blue wide" id="play-all">${IC.spk} اسمع كل الكلمات</button>
      </div>
    </div>`;

  const phrases = L.phrases ? `<div class="card">
      <h3><span class="n">${L.dialog ? 3 : 2}</span> جمل نستخدمها</h3>
      <div class="phrases">${L.phrases.map(p => `
        <div class="phrase">
          <div class="en">${esc(p.en)}<span class="ar">${esc(p.ar)}</span></div>
          <button class="spk" data-say="${esc(p.en)}" data-lang="en" data-rate="0.85">${IC.spk}</button>
        </div>`).join("")}</div>
    </div>` : "";

  const trace = L.kind === "phonics" ? `<div class="card">
      <h3><span class="n">${L.dialog ? 4 : 2}</span> اكتب الحرف بإصبعك</h3>
      <div class="hint">اكتب فوق الحرف الرمادي بإصبعك أو بالماوس.</div>
      <div class="trace-wrap"><canvas id="trace"></canvas></div>
      <div class="trace-bar">
        <button class="btn ghost" id="trace-clear">${IC.eraser} امسح</button>
        <button class="btn primary" data-say="${L.letter.up}. ${L.letter.low}." data-lang="en" data-rate="0.7">${IC.spk} اسمع الحرف</button>
      </div>
    </div>` : "";

  return `${goals}${letter}${dialog}${vocab}${phrases}${trace}
    <div class="row">
      <button class="btn primary" data-go="#/lesson/${L.id}/video">${IC.film} شاهد الفيديو</button>
      <button class="btn green" data-go="#/lesson/${L.id}/quiz">${IC.pencil} ابدأ الأسئلة</button>
    </div>`;
}

/* ---------- video ---------- */
function viewVideoShell(L) {
  return `<div class="stage" id="stage">
      <div class="scene" id="scene"></div>
      <div class="play-big" id="playBig"><button id="btnPlay" aria-label="تشغيل">▶</button></div>
    </div>
    <div class="progress"><i id="vprog"></i></div>
    <div class="vbar">
      <button class="mini" id="vprev">⏮</button>
      <button class="mini" id="vplay">▶</button>
      <button class="mini" id="vnext">⏭</button>
      <div class="dots" id="vdots"></div>
    </div>
    <div class="row" style="margin-top:14px">
      <button class="btn ghost" data-go="#/lesson/${L.id}/learn">${IC.book} الشرح</button>
      <button class="btn green" data-go="#/lesson/${L.id}/quiz">${IC.pencil} الأسئلة</button>
    </div>`;
}

/* ---------- quiz ---------- */
function viewQuizShell(L) {
  return `<div id="quizRoot"></div>`;
}

function viewTest() {
  return `<div class="screen">
    ${topbar("#/unit/1", "اختبار الوحدة 1", "Unit 1 Test")}
    <div class="unit-head">
      <div class="badge">${ART.board}</div>
      <div><h2>Unit 1 Test</h2><p>اختبار على الوحدة الأولى كلها</p></div>
    </div>
    <div id="quizRoot"></div>
    ${footer()}
  </div>`;
}

/* ------------------------------------------------------------
   Video player
   ------------------------------------------------------------ */
const Player = {
  L: null, i: 0, playing: false, timer: null, tick: null, token: 0, started: false,

  init(L) {
    this.stop();
    this.L = L; this.i = 0; this.playing = false; this.token++;
    const dots = el("vdots");
    if (dots) dots.innerHTML = L.video.map((_, k) => `<b data-dot="${k}"></b>`).join("");
    this.show(0);
    const big = el("btnPlay");
    if (big) big.onclick = () => this.play();
    el("vplay").onclick = () => this.playing ? this.pause() : this.play();
    el("vprev").onclick = () => { this.show(Math.max(0, this.i - 1)); if (this.playing) this.playScene(); };
    el("vnext").onclick = () => { this.show(Math.min(this.L.video.length - 1, this.i + 1)); if (this.playing) this.playScene(); };
  },

  show(i) {
    this.i = i;
    const sc = this.L.video[i];
    const stage = el("scene");
    if (!stage) return;
    stage.innerHTML = `<div class="art ${sc.draw ? "drawing" : ""}">${ART[sc.art] || ""}</div>
      <div class="caption">
        <div class="cap">${esc(sc.cap)}</div>
        <div class="arcap">${esc(sc.ar)}</div>
      </div>`;
    const dots = el("vdots");
    if (dots) [...dots.children].forEach((b, k) => b.className = k === i ? "on" : "");
    const prog = el("vprog");
    if (prog) prog.style.width = ((i) / this.L.video.length * 100) + "%";
    const vp = el("vplay");
    if (vp) vp.textContent = this.playing ? "⏸" : "▶";
  },

  play() {
    if (!this.L) return;
    Speech.unlock();
    this.playing = true;
    const pb = el("playBig");
    if (pb) pb.style.display = "none";
    this.playScene();
  },

  pause() {
    this.playing = false;
    this.token++;
    clearTimeout(this.timer);
    clearInterval(this.tick);
    Speech.stop();
    const vp = el("vplay");
    if (vp) vp.textContent = "▶";
  },

  playScene() {
    const sc = this.L.video[this.i];
    if (!sc) return;
    this.token++;
    const my = this.token;
    clearTimeout(this.timer);
    Speech.stop();
    this.show(this.i);

    /* narration */
    const list = (sc.say || []).slice();
    if (list.length) {
      /* queue in order, without cancelling each other */
      let k = 0;
      const next = () => {
        if (my !== this.token) return;
        if (k >= list.length) return;
        const it = list[k++];
        Speech.say(it.t, {
          lang: it.lang || "en", rate: it.rate || 0.88, queue: true,
          onend: () => setTimeout(next, 260),
          onerror: () => setTimeout(next, 200)
        });
      };
      next();
    }

    /* progress bar */
    const start = Date.now();
    clearInterval(this.tick);
    this.tick = setInterval(() => {
      const p = Math.min(1, (Date.now() - start) / sc.hold);
      const prog = el("vprog");
      if (prog) prog.style.width = ((this.i + p) / this.L.video.length * 100) + "%";
    }, 100);

    this.timer = setTimeout(() => {
      if (my !== this.token) return;
      clearInterval(this.tick);
      if (this.i < this.L.video.length - 1) {
        this.show(this.i + 1);
        this.playScene();
      } else {
        this.finish();
      }
    }, sc.hold);
  },

  finish() {
    this.playing = false;
    clearInterval(this.tick);
    const prog = el("vprog");
    if (prog) prog.style.width = "100%";
    const vp = el("vplay");
    if (vp) vp.textContent = "↻";
    const stage = el("scene");
    if (stage) {
      stage.innerHTML = `<div class="art">${ART.friends}</div>
        <div class="caption"><div class="cap">Great job! 👏</div><div class="arcap">انتهى الفيديو — تفضل بمراجعة الشرح أو حل الأسئلة</div></div>`;
    }
    const vp2 = el("vplay");
    if (vp2) vp2.onclick = () => { this.i = 0; this.play(); };
  },

  stop() {
    this.playing = false;
    this.token++;
    clearTimeout(this.timer);
    clearInterval(this.tick);
    Speech.stop();
  }
};

/* ------------------------------------------------------------
   Quiz
   ------------------------------------------------------------ */
const LETTER_POOL = ["a", "e", "i", "o", "u", "t", "r", "n", "s", "g", "c", "b", "l", "k", "p", "m", "d", "h"];

function shuffleSeeded(arr, seed) {
  const a = arr.slice();
  let s = seed;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 37 + 11) % 101;
    const j = s % (i + 1);
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function missingOptions(q) {
  const correct = q.word[q.idx];
  const pool = LETTER_POOL.filter(c => c !== correct);
  let seed = q.word.length * 7 + q.idx * 3;
  const picks = [];
  while (picks.length < 2) {
    seed = (seed * 31 + 17) % 997;
    const c = pool[seed % pool.length];
    if (picks.indexOf(c) < 0) picks.push(c);
  }
  const out = shuffleSeeded([correct].concat(picks), q.word.length * 13 + q.idx);
  return { opts: out, ans: out.indexOf(correct) };
}

const Quiz = {
  L: null, i: 0, score: 0, locked: false, ansIndex: -1, matchState: null,

  init(L) {
    this.L = L; this.i = 0; this.score = 0; this.locked = false;
    this.render();
  },

  render() {
    const L = this.L, total = L.quiz.length;
    const root = el("quizRoot");
    if (!root) return;
    if (this.i >= total) return this.results();

    const q = L.quiz[this.i];
    const pct = this.i / total * 100;
    this.ansIndex = -1;
    this.matchState = null;
    let inner = "";

    if (q.type === "listen") {
      this.ansIndex = q.ans;
      inner = `<div class="q-prompt"><button class="spk-big" data-say="${esc(q.say)}" data-lang="en" data-rate="0.8">${IC.spk}</button>
          <span>${esc(q.prompt)}</span></div>
        <div class="opts">${q.options.map((k, idx) => `
          <button class="opt" data-opt="${idx}"><div class="pic">${ART[k] || ""}</div></button>`).join("")}</div>`;

    } else if (q.type === "listenWord") {
      this.ansIndex = q.ans;
      inner = `<div class="q-prompt"><button class="spk-big" data-say="${esc(q.say)}" data-lang="en" data-rate="0.8">${IC.spk}</button>
          <span>${esc(q.prompt)}</span></div>
        <div class="pic-hero">${ART[q.pic] || ""}</div>
        <div class="opts ${q.options.length === 2 ? "two" : ""}" style="margin-top:10px">
          ${q.options.map((w, idx) => `<button class="opt word-opt" data-opt="${idx}" data-word="${esc(w)}">${esc(w)}</button>`).join("")}</div>`;

    } else if (q.type === "word") {
      this.ansIndex = q.ans;
      inner = `<div class="q-prompt"><span>${esc(q.prompt)}</span></div>
        <div class="pic-hero">${ART[q.art] || ""}</div>
        <div class="opts" style="margin-top:10px">${q.options.map((w, idx) => `
          <button class="opt word-opt" data-opt="${idx}" data-word="${esc(w)}">${esc(w)}</button>`).join("")}</div>`;

    } else if (q.type === "tf") {
      inner = `<div class="q-prompt"><span>${esc(q.prompt)}</span></div>
        <div class="pic-hero">${ART[q.art] || ""}</div>
        <div style="text-align:center;font-size:24px;font-weight:800;direction:ltr;margin:6px 0 10px">${esc(q.label)}</div>
        <div class="tf-row">
          <button class="tf-btn" data-tf="1">✔<small>يناسب</small></button>
          <button class="tf-btn" data-tf="0">✘<small>لا يناسب</small></button>
        </div>`;

    } else if (q.type === "letter") {
      this.ansIndex = q.ans;
      inner = `<div class="q-prompt"><span>${esc(q.prompt)}</span></div>
        <div class="opts text">${q.options.map((w, idx) => `
          <button class="opt text-opt" data-opt="${idx}" data-word="${esc(w)}">${esc(w)}</button>`).join("")}</div>`;

    } else if (q.type === "reply") {
      this.ansIndex = q.ans;
      inner = `<div class="q-prompt"><button class="spk-big" data-say="${esc(q.say)}" data-lang="en" data-rate="0.85">${IC.spk}</button>
          <span>${esc(q.prompt)}</span></div>
        <div class="opts text">${q.options.map((w, idx) => `
          <button class="opt text-opt" data-opt="${idx}" data-word="${esc(w)}">${esc(w)}</button>`).join("")}</div>`;

    } else if (q.type === "count") {
      this.ansIndex = q.n - 1;
      const items = Array.from({ length: q.n }, () => `<div class="count-item">${ART[q.art] || ""}</div>`).join("");
      inner = `<div class="q-prompt"><span>${esc(q.prompt)}</span></div>
        <div class="count-box">${items}</div>
        <div class="opts nums">${[1, 2, 3, 4, 5].map((n, idx) => `
          <button class="opt num-opt" data-opt="${idx}">${n}</button>`).join("")}</div>`;

    } else if (q.type === "missing") {
      const m = missingOptions(q);
      this.ansIndex = m.ans;
      const chars = q.word.split("").map((c, i) =>
        i === q.idx ? `<span class="gap">?</span>` : `<span>${esc(c)}</span>`).join("");
      inner = `<div class="q-prompt"><span>${esc(q.prompt)}</span></div>
        <div class="pic-hero">${ART[q.art] || ""}</div>
        <div class="miss-word" dir="ltr">${chars}</div>
        <div class="opts letters">${m.opts.map((c, idx) => `
          <button class="opt letter-opt" data-opt="${idx}">${esc(c)}</button>`).join("")}</div>`;

    } else if (q.type === "match") {
      const pairs = q.pairs;
      const words = shuffleSeeded(pairs.map((p, i) => ({ w: p.w, i })), pairs.length * 3 + 1);
      const pics = shuffleSeeded(pairs.map((p, i) => ({ art: p.art, i })), pairs.length * 5 + 7);
      this.matchState = { sel: null, matched: [], mistakes: 0, total: pairs.length };
      inner = `<div class="q-prompt"><span>${esc(q.prompt)}</span></div>
        <div class="match" id="matchBox">
          <div class="mcol">${words.map(o => `<button class="mchip mw" data-mw="${o.i}">${esc(o.w)}</button>`).join("")}</div>
          <div class="mcol pics">${pics.map(o => `<button class="mchip mp" data-mp="${o.i}">${ART[o.art] || ""}</button>`).join("")}</div>
        </div>`;

    } else if (q.type === "copy") {
      inner = `<div class="q-prompt"><span>${esc(q.prompt)}</span></div>
        <div class="copy-say" dir="ltr">${esc(q.sentence)}</div>
        <div class="trace-wrap"><canvas id="copyPad"></canvas></div>
        <div class="row" style="margin-top:10px"><button class="btn green wide" id="copyDone">تم ✔</button></div>`;
    }

    root.innerHTML = `<div class="quiz-top">
        <div class="bar"><i style="width:${pct}%"></i></div>
        <div class="score" dir="ltr">${this.score} / ${total}</div>
      </div>
      <div class="q-card" id="qCard">
        <div style="font-size:12px;font-weight:800;color:#9A93AC;margin-bottom:6px">سؤال ${this.i + 1} من ${total}</div>
        ${inner}
        <div class="feedback" id="fb"></div>
      </div>`;

    this.locked = false;

    if (q.type === "copy") {
      initCopyPad(q.sentence);
      const done = el("copyDone");
      if (done) done.onclick = () => {
        Sfx.ok();
        this.score++;
        const fb = el("fb");
        if (fb) { fb.textContent = "أحسنت! ✔"; fb.className = "feedback ok"; }
        this.locked = true;
        setTimeout(() => { this.i++; this.render(); }, 600);
      };
    }
    if (q.type === "match") this.paintMatch();
  },

  paintMatch() {
    const st = this.matchState;
    const box = el("matchBox");
    if (!st || !box) return;
    box.querySelectorAll("[data-mw]").forEach(b => {
      const i = +b.dataset.mw;
      b.classList.toggle("done", st.matched.indexOf(i) >= 0);
      b.classList.toggle("sel", st.sel === i);
    });
    box.querySelectorAll("[data-mp]").forEach(b => {
      b.classList.toggle("done", st.matched.indexOf(+b.dataset.mp) >= 0);
    });
  },

  tapWord(i) {
    const st = this.matchState;
    if (this.locked || !st || st.matched.indexOf(i) >= 0) return;
    st.sel = i;
    Speech.say(this.L.quiz[this.i].pairs[i].w, { lang: "en", rate: 0.85 });
    this.paintMatch();
  },

  tapPic(i) {
    const st = this.matchState;
    if (this.locked || !st || st.matched.indexOf(i) >= 0) return;
    if (st.sel == null) { Sfx.pop(); return; }
    if (st.sel === i) {
      st.matched.push(i);
      st.sel = null;
      Sfx.ok();
      this.paintMatch();
      if (st.matched.length === st.total) {
        this.locked = true;
        if (st.mistakes === 0) this.score++;
        const fb = el("fb");
        if (fb) { fb.textContent = "تمام! ✔"; fb.className = "feedback ok"; }
        setTimeout(() => { this.i++; this.render(); }, 800);
      }
    } else {
      st.mistakes++;
      Sfx.no();
      const fb = el("fb");
      if (fb) { fb.textContent = "جرّب صورة تانية 💪"; fb.className = "feedback no"; }
      st.sel = null;
      this.paintMatch();
    }
  },

  answer(pick, btn) {
    if (this.locked) return;
    const q = this.L.quiz[this.i];
    let right;
    if (q.type === "tf") right = (pick === "1") === !!q.ans;
    else right = pick === this.ansIndex;

    const fb = el("fb");
    if (right) {
      this.locked = true;
      this.score++;
      Sfx.ok();
      if (btn) btn.classList.add("right");
      if (fb) { fb.textContent = "أحسنت! ✔"; fb.className = "feedback ok"; }
      setTimeout(() => { this.i++; this.render(); }, 850);
    } else {
      Sfx.no();
      if (btn) { btn.classList.add("wrong"); setTimeout(() => btn.classList.remove("wrong"), 600); }
      if (fb) { fb.textContent = "حاول مرة أخرى 💪"; fb.className = "feedback no"; }
    }
  },

  results() {
    const total = this.L.quiz.length;
    const stars = starsFor(this.score, total);
    Progress.set(this.L.id, stars);
    Sfx.yay();
    const isTest = !!this.L.isTest;
    const nextL = (!isTest && this.L.n < 4) ? `u${this.L.unit}l${this.L.n + 1}` : null;
    const root = el("quizRoot");
    root.innerHTML = `<div class="result">
      <div class="stars">${starRow(stars)}</div>
      <h2>${stars === 3 ? "ممتاز! 🎉" : stars === 2 ? "عمل رائع! 👏" : "أحسنت المحاولة! 💪"}</h2>
      <p>أجبت صح على ${this.score} من ${total}</p>
      <div class="row">
        <button class="btn ghost" id="again">${IC.redo} أعد الأسئلة</button>
        ${nextL ? `<button class="btn primary" data-go="#/lesson/${nextL}/learn">الدرس التالي ›</button>`
                : `<button class="btn primary" data-go="#/unit/${this.L.unit}">دروس الوحدة ›</button>`}
      </div>
    </div>`;
    const again = el("again");
    if (again) again.onclick = () => { this.i = 0; this.score = 0; this.render(); };
  }
};

/* ------------------------------------------------------------
   Copy-the-sentence pad
   ------------------------------------------------------------ */
function initCopyPad(sentence) {
  const cv = el("copyPad");
  if (!cv) return;
  const wrap = cv.parentElement;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = wrap.clientWidth || 320, h = 200;
  cv.width = w * dpr; cv.height = h * dpr;
  const ctx = cv.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.direction = "ltr";
  const guide = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#FFFDF6"; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "#D8CDF0"; ctx.setLineDash([6, 6]); ctx.lineWidth = 1.5;
    [h * .35, h * .62, h * .85].forEach(y => { ctx.beginPath(); ctx.moveTo(10, y); ctx.lineTo(w - 10, y); ctx.stroke(); });
    ctx.setLineDash([]);
    ctx.strokeStyle = "#F3B0B8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(10, h * .85); ctx.lineTo(w - 10, h * .85); ctx.stroke();
    /* the sentence to trace, shrunk to fit */
    let size = Math.round(h * .26);
    ctx.font = `800 ${size}px "Baloo Bhaijaan 2", "Nunito", sans-serif`;
    while (ctx.measureText(sentence).width > w - 34 && size > 12) {
      size -= 2;
      ctx.font = `800 ${size}px "Baloo Bhaijaan 2", "Nunito", sans-serif`;
    }
    ctx.fillStyle = "#E2DAF2";
    ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    ctx.fillText(sentence, w / 2, h * .6);
  };
  guide();
  let drawing = false, last = null;
  const pos = e => { const r = cv.getBoundingClientRect(); const t = e.touches ? e.touches[0] : e; return { x: t.clientX - r.left, y: t.clientY - r.top }; };
  const start = e => { e.preventDefault(); drawing = true; last = pos(e); };
  const move = e => {
    if (!drawing) return;
    e.preventDefault();
    const p = pos(e);
    ctx.strokeStyle = "#4A90E2"; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke();
    last = p;
  };
  const end = () => { drawing = false; last = null; };
  cv.addEventListener("pointerdown", start);
  cv.addEventListener("pointermove", move);
  cv.addEventListener("pointerup", end);
  cv.addEventListener("pointerleave", end);
  cv.addEventListener("touchstart", start, { passive: false });
  cv.addEventListener("touchmove", move, { passive: false });
  cv.addEventListener("touchend", end);
  cv._reset = guide;
}

/* ------------------------------------------------------------
   Tracing pad
   ------------------------------------------------------------ */
function initTrace(L) {
  const cv = el("trace");
  if (!cv || !L.letter) return;
  const wrap = cv.parentElement;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = wrap.clientWidth || 320, h = 220;
  cv.width = w * dpr; cv.height = h * dpr;
  const ctx = cv.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.direction = "ltr";

  const drawGuide = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#FFFDF6";
    ctx.fillRect(0, 0, w, h);
    /* writing lines */
    ctx.strokeStyle = "#D8CDF0"; ctx.setLineDash([6, 6]); ctx.lineWidth = 1.5;
    [h * .22, h * .5, h * .78].forEach(y => { ctx.beginPath(); ctx.moveTo(10, y); ctx.lineTo(w - 10, y); ctx.stroke(); });
    ctx.setLineDash([]);
    ctx.strokeStyle = "#F3B0B8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(10, h * .78); ctx.lineTo(w - 10, h * .78); ctx.stroke();
    /* the letter to trace */
    ctx.fillStyle = "#E7E0F5";
    ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    ctx.font = `800 ${Math.round(h * .62)}px "Baloo Bhaijaan 2", "Nunito", sans-serif`;
    ctx.fillText(L.letter.up, w * .33, h * .76);
    ctx.fillText(L.letter.low, w * .66, h * .76);
  };
  drawGuide();

  let drawing = false, last = null;
  const pos = e => {
    const r = cv.getBoundingClientRect();
    const t = e.touches ? e.touches[0] : e;
    return { x: t.clientX - r.left, y: t.clientY - r.top };
  };
  const start = e => { e.preventDefault(); drawing = true; last = pos(e); };
  const move = e => {
    if (!drawing) return;
    e.preventDefault();
    const p = pos(e);
    ctx.strokeStyle = "#4A90E2"; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke();
    last = p;
  };
  const end = () => { drawing = false; last = null; };
  cv.addEventListener("pointerdown", start);
  cv.addEventListener("pointermove", move);
  cv.addEventListener("pointerup", end);
  cv.addEventListener("pointerleave", end);
  cv.addEventListener("touchstart", start, { passive: false });
  cv.addEventListener("touchmove", move, { passive: false });
  cv.addEventListener("touchend", end);

  const clr = el("trace-clear");
  if (clr) clr.onclick = () => { Sfx.pop(); drawGuide(); };
}

/* ------------------------------------------------------------
   Router
   ------------------------------------------------------------ */
function parse() {
  const h = (location.hash || "#/").replace(/^#/, "");
  const p = h.split("/").filter(Boolean);
  if (p[0] === "unit") return { view: "unit", n: parseInt(p[1], 10) };
  if (p[0] === "test") return { view: "test", n: parseInt(p[1], 10) };
  if (p[0] === "lesson") return { view: "lesson", id: p[1], tab: p[2] || "learn" };
  return { view: "home" };
}

let current = { view: "", id: "", tab: "" };

function render() {
  const r = parse();
  const app = el("app");
  Player.stop();

  if (r.view === "home") { app.innerHTML = viewHome(); }
  else if (r.view === "unit") { app.innerHTML = viewUnit(r.n); }
  else if (r.view === "test") { app.innerHTML = viewTest(); Quiz.init(UNITTEST); }
  else if (r.view === "lesson") {
    const L = LESSONS[r.id];
    if (!L) { location.hash = "#/"; return; }
    app.innerHTML = viewLesson(r.id, r.tab);
    if (r.tab === "learn") {
      initTrace(L);
      const all = el("play-all");
      if (all) all.onclick = () => {
        Speech.unlock();
        Speech.seq(L.vocab.map(v => ({ t: v.w, lang: "en", rate: 0.8, gap: 500 })));
      };
    }
    if (r.tab === "video") { Player.init(L); }
    if (r.tab === "quiz") { Quiz.init(L); }
  }
  current = r;
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

/* ------------------------------------------------------------
   Events (one delegated listener)
   ------------------------------------------------------------ */
document.addEventListener("click", e => {
  Speech.unlock();
  Sfx.pop && null;

  const go = e.target.closest("[data-go]");
  if (go) { location.hash = go.dataset.go; return; }

  const soon = e.target.closest("[data-soon]");
  if (soon) { Sfx.pop(); toast("هذه الوحدة قريبًا إن شاء الله"); return; }

  const syl = e.target.closest("[data-say]");
  if (syl) {
    e.stopPropagation();
    const rate = parseFloat(syl.dataset.rate || "0.9");
    Speech.say(syl.dataset.say, { lang: syl.dataset.lang || "en", rate });
    syl.animate ? syl.animate([{ transform: "scale(1)" }, { transform: "scale(.94)" }, { transform: "scale(1)" }], { duration: 220 }) : null;
    return;
  }

  const mw = e.target.closest("[data-mw]");
  if (mw) { Quiz.tapWord(parseInt(mw.dataset.mw, 10)); return; }

  const mp = e.target.closest("[data-mp]");
  if (mp) { Quiz.tapPic(parseInt(mp.dataset.mp, 10)); return; }

  const opt = e.target.closest("[data-opt]");
  if (opt) {
    if (opt.dataset.word) Speech.say(opt.dataset.word, { lang: "en", rate: 0.85 });
    Quiz.answer(parseInt(opt.dataset.opt, 10), opt);
    return;
  }

  const tf = e.target.closest("[data-tf]");
  if (tf) { Quiz.answer(tf.dataset.tf, tf); return; }
});

document.addEventListener("pointerdown", () => { Speech.unlock(); }, { once: true });

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", () => {
  if (!location.hash) location.hash = "#/";
  render();
  /* warm up the voice list */
  setTimeout(() => { try { window.speechSynthesis && window.speechSynthesis.getVoices(); } catch (e) {} }, 300);
});
