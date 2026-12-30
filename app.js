/* ============================================================
   English for Grade 1 — app logic
   ============================================================ */

const $ = (sel, root = document) => root.querySelector(sel);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* Mixed Arabic + English on one line: wrap each English run in its own
   isolated LTR span so the bidi algorithm cannot pull it out of place and
   its full stop / separator cannot jump to the other end of the line. */
const LATRUN = /[A-Za-z][A-Za-z0-9'\u2019\-]*(?:(?:[ \t\u00a0]*[\u00b7,;:.!?\-][ \t\u00a0]*|[ \t\u00a0]+)[A-Za-z0-9][A-Za-z0-9'\u2019\-]*)*[.!?]?/g;
const mix = s => esc(s)
  .replace(/\s*\u00b7\s*/g, "\u00a0\u00b7 ")
  .replace(LATRUN, m => `<bdi dir="ltr">${m}</bdi>`);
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
/* ------------------------------------------------------------
   Clips — recorded pronunciations, played from the tap itself.
   Works in every browser, including the in-app browsers where the
   built-in voice is missing. Anything not recorded falls back to it.
   ------------------------------------------------------------ */
const Clips = (() => {
  const map = (typeof window !== "undefined" && window.AUDIO_MAP) || {};
  let el = null, cur = null;

  /* One <audio> that lives in the page. The in-app browsers on Android and iOS
     (the ones a link opens inside WhatsApp, Facebook or Instagram) often refuse
     a detached new Audio(), while an element in the document plays normally. */
  function player() {
    if (el && document.contains(el)) return el;
    el = document.getElementById("clipPlayer");
    if (!el) {
      el = document.createElement("audio");
      el.id = "clipPlayer";
      el.setAttribute("playsinline", "");
      el.setAttribute("webkit-playsinline", "");
      el.setAttribute("preload", "auto");
      el.style.display = "none";
      (document.body || document.documentElement).appendChild(el);
    }
    return el;
  }

  /* Last resort when the browser refuses to play: show its own player, so the
     word can still be heard with one more tap instead of silence. */
  function showFallback(src) {
    let box = document.getElementById("clipFallback");
    if (!box) {
      box = document.createElement("div");
      box.id = "clipFallback";
      box.className = "clip-fallback";
      (document.body || document.documentElement).appendChild(box);
    }
    box.innerHTML = '<div class="cf-line">اضغط تشغيل لتسمع الكلمة</div>';
    const a = document.createElement("audio");
    a.src = src;
    a.controls = true;
    a.autoplay = true;
    a.setAttribute("playsinline", "");
    box.appendChild(a);
    box.classList.add("on");
    clearTimeout(box._t);
    box._t = setTimeout(() => box.classList.remove("on"), 12000);
  }

  function play(text, opt = {}) {
    const src = map[text];
    if (!src) return false;
    try {
      const a = player();
      a.onended = () => { if (opt.onend) opt.onend(); };
      a.onerror = () => { if (opt.onerror) opt.onerror(); };
      a.src = src;
      try { a.currentTime = 0; } catch (e) {}
      const retry = () => {
        const p2 = a.play();
        if (p2 && p2.catch) p2.catch(() => { showFallback(src); if (opt.onerror) opt.onerror(); });
      };
      const pr = a.play();
      if (pr && pr.catch) pr.catch(() => setTimeout(retry, 60));
      cur = a;
      return true;
    } catch (e) { return false; }
  }

  function stop() { if (cur) { try { cur.pause(); } catch (e) {} } }
  return { play, stop, has: t => !!map[t], size: Object.keys(map).length };
})();

const Speech = (() => {
  const synth = window.speechSynthesis || null;
  let voices = [];

  function load() { try { voices = synth ? synth.getVoices() : []; } catch (e) { voices = []; } }
  /* iPhone pauses the speech engine when the page is hidden: wake it again */
  function wake() { try { if (synth && synth.paused) synth.resume(); } catch (e) {} }
  if (synth) {
    load();
    if (typeof synth.addEventListener === "function") synth.addEventListener("voiceschanged", load);
    else synth.onvoiceschanged = load;
    document.addEventListener("visibilitychange", () => { if (!document.hidden) wake(); });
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

  /* iPhone Safari only lets the first utterance start inside a real tap, so the
     first tap is never spent on a silent utterance: we only wake the engine. */
  function unlock() { wake(); }

  function say(text, opt = {}) {
    if (!text) { if (opt.onend) setTimeout(opt.onend, 300); return null; }
    /* a recorded pronunciation starts inside the tap and needs no permission;
       if it cannot play, the browser voice takes over instead of silence */
    if (Clips.play(text, { onend: opt.onend, onerror: () => voice(text, opt) })) return null;
    return voice(text, opt);
  }

  function voice(text, opt = {}) {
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
    /* Speak in the SAME tick as the tap. Any timer here (the old code waited
       80ms) moves the call out of the tap, and iPhone Safari and the in-app
       browsers of WhatsApp, Instagram and Facebook then drop it in silence.
       That is the "no sound" the teacher hears. */
    try { if (synth.speaking || synth.pending) synth.cancel(); } catch (e) {}
    wake();
    try { synth.speak(u); } catch (e) { if (opt.onend) opt.onend(); }
    return u;
  }

  /* how long this line will probably take to say */
  function estimate(it) {
    const words = String(it.t || "").trim().split(/\s+/).filter(Boolean).length;
    const rate = it.rate || 0.9;
    return 900 + (words * 340) / rate;
  }

  /* speak every line in order and call done after the LAST word.
     A safety timer covers browsers that never fire onend. */
  function speakList(list, done) {
    const items = (list || []).filter(x => x && x.t);
    let i = 0, finished = false, timer = null;
    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      if (done) done();
    };
    if (!synth || !items.length) { setTimeout(finish, 150); return; }
    const step = () => {
      if (finished) return;
      if (i >= items.length) { finish(); return; }
      const it = items[i++];
      const u = new SpeechSynthesisUtterance(it.t);
      const lang = it.lang || "en";
      const v = pick(lang);
      if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = lang === "ar" ? "ar-EG" : "en-GB"; }
      u.rate = it.rate || 0.88;
      u.pitch = it.pitch || 1;
      u.volume = 1;
      let settled = false;
      const next = () => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        if (finished) return;
        setTimeout(step, it.gap == null ? 200 : it.gap);
      };
      u.onend = next;
      u.onerror = next;
      timer = setTimeout(next, estimate(it) * 2 + 2600);
      wake();
      try { synth.speak(u); } catch (e) { next(); }
    };
    step();
  }

  function stop() { Clips.stop(); try { synth && synth.cancel(); } catch (e) {} }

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

  function busy() { try { return !!synth && (synth.speaking || synth.pending); } catch (e) { return false; } }

  return { say, seq, speakList, stop, unlock, wake, busy, clips: Clips, available: () => !!synth || Clips.size > 0, hasVoices: () => !!synth && voices.length > 0 };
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

const AUTHOR_PHOTO = "data:image/jpeg;base64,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";

const STAR = (f, sz) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" style="vertical-align:-0.18em;margin:0 1.5px"><path d="M12 2.6l2.9 5.9 6.5 0.9-4.7 4.6 1.1 6.5L12 17.4 6.2 20.5l1.1-6.5L2.6 9.4l6.5-0.9z" fill="${f}" stroke="#3B3B4F" stroke-width="1.1" stroke-linejoin="round"/></svg>`;
const starRow = (n, sz = 26) => Array.from({length:3},(_,i)=>STAR(i < n ? "#F5B93B" : "#FFFFFF", sz)).join("");

function footer() {
  return `<div class="footer">
    <div class="name">${esc(APP.author)}</div>
    <div class="sub">${esc(APP.ar)} · ${esc(APP.term)} · <bdi dir="ltr">v3</bdi></div>
    <a class="tel" href="tel:${esc(APP.phone)}" style="display:inline-block;margin-top:6px;font-size:12px;font-weight:800;color:#3573BE;text-decoration:none">للتواصل: ${esc(APP.phone)}</a>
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
   Access codes: the test screens open only after a valid code.
   Only hashes are stored here; the plain codes are with the teacher.
   ------------------------------------------------------------ */
const rr = (x, n) => (x >>> n) | (x << (32 - n));

function sha256hex(str) {
  const K = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ];
  const bytes = [];
  for (let i = 0; i < str.length; i++) {
    const c = str.charCodeAt(i);
    if (c < 0x80) bytes.push(c);
    else if (c < 0x800) { bytes.push(0xc0 | (c >> 6), 0x80 | (c & 63)); }
    else { bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)); }
  }
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 4294967296), lo = bitLen >>> 0;
  bytes.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255);
  bytes.push((lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const w = new Array(64);
  for (let i = 0; i < bytes.length; i += 64) {
    for (let j = 0; j < 16; j++) {
      w[j] = (bytes[i + j * 4] << 24) | (bytes[i + j * 4 + 1] << 16) | (bytes[i + j * 4 + 2] << 8) | bytes[i + j * 4 + 3];
    }
    for (let j = 16; j < 64; j++) {
      const x = w[j - 15], y = w[j - 2];
      const s0 = rr(x, 7) ^ rr(x, 18) ^ (x >>> 3);
      const s1 = rr(y, 17) ^ rr(y, 19) ^ (y >>> 10);
      w[j] = (w[j - 16] + s0 + w[j - 7] + s1) | 0;
    }
    let a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
    for (let j = 0; j < 64; j++) {
      const S1 = rr(e, 6) ^ rr(e, 11) ^ rr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[j] + w[j]) | 0;
      const S0 = rr(a, 2) ^ rr(a, 13) ^ rr(a, 22);
      const mj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + mj) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
    H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  return H.map(x => (x >>> 0).toString(16).padStart(8, "0")).join("");
}

const Codes = {
  KEY: "eng1.student.v1",
  get() { try { return JSON.parse(localStorage.getItem(this.KEY) || "null"); } catch (e) { return null; } },
  has() { const v = this.get(); return !!(v && v.code); },
  set(code, n) { try { localStorage.setItem(this.KEY, JSON.stringify({ code: code, n: n, at: Date.now() })); } catch (e) {} },
  clear() { try { localStorage.removeItem(this.KEY); } catch (e) {} },
  verify(input) {
    const c = String(input || "").toUpperCase().replace(/[^A-Z]/g, "");
    if (c.length < 4) return -1;
    const h = sha256hex(CODE_SALT + c).slice(0, 16);
    let from = 0, at = -1;
    while ((at = CODE_HASHES.indexOf(h, from)) !== -1) {
      if (at % 16 === 0) return at / 16 + 1;
      from = at + 1;
    }
    return -1;
  }
};

function viewGate() {
  return `<div class="screen">
    ${topbar("#/", "الدخول للاختبار", "Access code")}
    <div style="flex:1;display:flex;align-items:center;justify-content:center;padding:18px 12px 6px">
      <div style="width:100%;max-width:380px;background:#fff;border:3px solid #2E2745;border-radius:26px;padding:22px 18px 20px;text-align:center;box-shadow:0 8px 0 rgba(46,39,69,.10)">
        <div style="width:64px;height:64px;margin:0 auto 10px;border-radius:50%;background:#FFF3D6;border:2.6px solid #2E2745;display:flex;align-items:center;justify-content:center">
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#2E2745" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="4" y="10" width="16" height="10" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15" r="1.6"/>
          </svg>
        </div>
        <h2 style="font-size:19px;margin:0 0 6px;color:#2E2745">اكتب كود الاختبار</h2>
        <p style="font-size:13.5px;color:#7A7290;margin:0 0 14px;line-height:1.5">الكود مع المدرّس. تكتبه مرة واحدة فقط، وبعدها لن تحتاجه.</p>
        <input id="codeIn" inputmode="latin" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="6"
          style="width:100%;box-sizing:border-box;text-align:center;font-family:'Baloo Bhaijaan 2',system-ui,sans-serif;font-size:26px;font-weight:800;letter-spacing:6px;text-transform:uppercase;direction:ltr;padding:12px 10px;border:3px solid #2E2745;border-radius:16px;background:#FFFDF7;color:#2E2745;outline:none"
          placeholder="ABCXYZ">
        <div id="codeErr" style="min-height:20px;font-size:13px;font-weight:800;color:#E8524B;margin-top:8px"></div>
        <button id="codeGo" style="width:100%;padding:14px;border:3px solid #2E2745;border-radius:16px;background:#FFC53D;color:#2E2745;font-family:'Baloo Bhaijaan 2',system-ui,sans-serif;font-size:18px;font-weight:800;box-shadow:0 5px 0 rgba(46,39,69,.18);cursor:pointer">دخول</button>
      </div>
    </div>
    ${footer()}
  </div>`;
}

function initGate() {
  const inp = document.getElementById("codeIn");
  const err = document.getElementById("codeErr");
  const go = document.getElementById("codeGo");
  if (!inp || !go) return;
  const tryGo = () => {
    const n = Codes.verify(inp.value);
    if (n > 0) {
      Codes.set(inp.value.toUpperCase().replace(/[^A-Z]/g, ""), n);
      render();
    } else {
      err.textContent = "الكود غير صحيح. راجع الكود مع المدرّس.";
      inp.style.borderColor = "#E8524B";
      inp.select && inp.select();
    }
  };
  inp.addEventListener("input", () => {
    inp.value = inp.value.toUpperCase().replace(/[^A-Za-z]/g, "");
    err.textContent = "";
    inp.style.borderColor = "#2E2745";
  });
  inp.addEventListener("keydown", e => { if (e.key === "Enter") tryGo(); });
  go.addEventListener("click", tryGo);
  setTimeout(() => inp.focus(), 120);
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
        <div style="display:block"><div class="credit-line" style="margin-top:10px;display:inline-flex;align-items:center;gap:9px;max-width:94%;background:#FFF3D6;border:2.4px solid #2E2745;border-radius:20px;padding:6px 12px 6px 6px;box-shadow:0 3px 0 rgba(46,39,69,.10)">
          <img src="${AUTHOR_PHOTO}" alt="" style="width:44px;height:44px;border-radius:50%;object-fit:cover;border:2.2px solid #2E2745;flex:0 0 auto;display:block">
          <div style="text-align:right;line-height:1.35">
            <div dir="ltr" style="font-weight:800;font-size:13.5px;color:#2E2745;text-align:left">${esc(APP.credit || APP.author)}</div>
            <a href="tel:${esc(APP.phone)}" style="display:inline-block;margin-top:2px;font-size:12px;font-weight:800;color:#3573BE;text-decoration:none">للتواصل: ${esc(APP.phone)}</a>
          </div>
        </div></div>
      </div>
      <div class="mascot floaty">${ART.tigerHead}</div>
    </div>
    <div class="section-title"><span class="dot"></span> الوحدات</div>
    <div class="units">${cards}</div>
    ${typeof BANK !== "undefined" && BANK.groups.length ? `
    <div class="section-title"><span class="dot"></span> التقييمات</div>
    <div class="lessons">
      <button class="lesson-card test" data-go="#/bank">
        <div class="thumb">${ART.assess || ART.board}</div>
        <div class="txt"><div class="kicker">التقييمات · ${BANK.groups.length} تدريبًا</div>
          <div class="name">${esc(BANK.en)}<small>${esc(BANK.note)}</small></div></div>
        <div class="go">›</div></button>
    </div>` : ""}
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
        <div class="kicker">الدرس ${L.n} ${pr ? "· " + starRow(pr.stars, 12) : ""}</div>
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
      ${UNITTESTS[u.n] ? `<button class="lesson-card test" data-go="#/test/${u.n}">
        <div class="thumb">${ART.assess || ART.board}</div>
        <div class="txt"><div class="kicker">اختبار الوحدة</div>
          <div class="name">${esc(UNITTESTS[u.n].en)}<small>أسئلة على الوحدة كلها</small></div></div>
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
  const goals = `<div class="card"><h3><span class="n">•</span> في هذا الدرس</h3>
    <div class="hint">${L.goals.map(g => `<div class="goal" dir="rtl"><span class="b">•</span><span class="t">${mix(g)}</span></div>`).join("")}</div></div>`;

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

  const lt = (L.kind === "phonics" && L.letter) ? L.letter : null;
  const trace = lt ? `<div class="card">
      <h3><span class="n">${L.dialog ? 4 : 2}</span> اكتب الحرف بإصبعك</h3>
      <div class="hint">اكتب فوق الحرف الرمادي بإصبعك أو بالماوس.</div>
      <div class="trace-wrap"><canvas id="trace"></canvas></div>
      <div class="trace-bar">
        <button class="btn ghost" id="trace-clear">${IC.eraser} امسح</button>
        <button class="btn primary" data-say="${lt.up}. ${lt.low}." data-lang="en" data-rate="0.7">${IC.spk} اسمع الحرف</button>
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

function viewTest(T) {
  return `<div class="screen">
    ${topbar("#/unit/" + T.unit, "اختبار الوحدة " + T.unit, T.en)}
    <div class="unit-head">
      <div class="badge">${ART.assess || ART.board}</div>
      <div><h2>${esc(T.en)}</h2><p>${esc(T.ar)}</p></div>
    </div>
    <div id="quizRoot"></div>
    ${footer()}
  </div>`;
}

/* ---------- assessments (the question bank) ---------- */
function viewBank() {
  const cards = BANK.groups.map(g => {
    const pr = Progress.get(g.id);
    return `<button class="lesson-card" data-go="#/bank/${g.id}">
      <div class="thumb">${ART.assess || ART.board}</div>
      <div class="txt">
        <div class="kicker">تدريب ${g.n} ${pr ? "· " + starRow(pr.stars, 12) : ""}</div>
        <div class="name">${esc(g.en)}<small>${g.quiz.length} سؤال · مثل اختبار صغير</small></div>
      </div>
      <div class="go">›</div>
    </button>`;
  }).join("");

  return `<div class="screen">
    ${topbar("#/", "التقييمات", BANK.en)}
    <div class="unit-head">
      <div class="badge">${ART.assess || ART.board}</div>
      <div><h2>${esc(BANK.en)}</h2><p>${esc(BANK.ar)}</p></div>
    </div>
    <div class="section-title"><span class="dot"></span> تدريبات على كل الوحدات</div>
    <div class="lessons">${cards}</div>
    ${footer()}
  </div>`;
}

function viewBankGroup(G) {
  return `<div class="screen">
    ${topbar(G.back || "#/bank", G.kicker || ("تدريب " + G.n), G.en)}
    <div class="unit-head">
      <div class="badge">${ART.assess || ART.board}</div>
      <div><h2>${esc(G.en)}</h2><p>${esc(G.ar)}</p></div>
    </div>
    <div id="quizRoot"></div>
    ${footer()}
  </div>`;
}

/* ------------------------------------------------------------
   Video player
   ------------------------------------------------------------ */
const Player = {
  L: null, i: 0, playing: false, speaking: false, timer: null, tick: null, token: 0, started: false,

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
    clearInterval(this.tick);
    const busy = this.speaking || Speech.busy();
    this.speaking = false;
    if (busy) Speech.stop();
    this.show(this.i);

    const t0 = Date.now();
    const minHold = Math.max(1200, sc.hold || 0);
    let done = false;

    /* progress bar */
    clearInterval(this.tick);
    this.tick = setInterval(() => {
      const p = Math.min(1, (Date.now() - t0) / Math.max(minHold, 1200));
      const prog = el("vprog");
      if (prog) prog.style.width = ((this.i + p) / this.L.video.length * 100) + "%";
    }, 100);

    const goNext = () => {
      if (done || my !== this.token) return;
      done = true;
      clearInterval(this.tick);
      const wait = Math.max(0, minHold - (Date.now() - t0));
      this.timer = setTimeout(() => {
        if (my !== this.token) return;
        if (this.i < this.L.video.length - 1) {
          this.show(this.i + 1);
          this.playScene();
        } else {
          this.finish();
        }
      }, wait);
    };

    const narrate = () => {
      if (my !== this.token) return;
      const list = (sc.say || []).slice();
      if (!list.length) { goNext(); return; }
      this.speaking = true;
      Speech.speakList(list, () => {
        if (my !== this.token) return;
        this.speaking = false;
        /* a short breath after the last word, then move on */
        this.timer = setTimeout(goNext, 420);
      });
    };

    if (busy) setTimeout(narrate, 140); else narrate();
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
        <div class="caption"><div class="cap">Great job!</div><div class="arcap">انتهى الفيديو — تفضل بمراجعة الشرح أو حل الأسئلة</div></div>`;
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
          <span>${mix(q.prompt)}</span></div>
        <div class="opts">${q.options.map((k, idx) => `
          <button class="opt" data-opt="${idx}"><div class="pic">${ART[k] || ""}</div></button>`).join("")}</div>`;

    } else if (q.type === "listenWord") {
      this.ansIndex = q.ans;
      inner = `<div class="q-prompt"><button class="spk-big" data-say="${esc(q.say)}" data-lang="en" data-rate="0.8">${IC.spk}</button>
          <span>${mix(q.prompt)}</span></div>
        <div class="pic-hero">${ART[q.pic] || ""}</div>
        <div class="opts ${q.options.length === 2 ? "two" : ""}" style="margin-top:10px">
          ${q.options.map((w, idx) => `<button class="opt word-opt" data-opt="${idx}" data-word="${esc(w)}">${esc(w)}</button>`).join("")}</div>`;

    } else if (q.type === "word") {
      this.ansIndex = q.ans;
      inner = `<div class="q-prompt"><span>${mix(q.prompt)}</span></div>
        <div class="pic-hero">${ART[q.art] || ""}</div>
        <div class="opts" style="margin-top:10px">${q.options.map((w, idx) => `
          <button class="opt word-opt" data-opt="${idx}" data-word="${esc(w)}">${esc(w)}</button>`).join("")}</div>`;

    } else if (q.type === "tf") {
      inner = `<div class="q-prompt"><span>${mix(q.prompt)}</span></div>
        <div class="pic-hero">${ART[q.art] || ""}</div>
        <div style="text-align:center;font-size:24px;font-weight:800;direction:ltr;margin:6px 0 10px">${esc(q.label)}</div>
        <div class="tf-row">
          <button class="tf-btn" data-tf="1"><svg viewBox="0 0 24 24" width="26" height="26" style="vertical-align:-0.2em"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg><small>يناسب</small></button>
          <button class="tf-btn" data-tf="0"><svg viewBox="0 0 24 24" width="26" height="26" style="vertical-align:-0.2em"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg><small>لا يناسب</small></button>
        </div>`;

    } else if (q.type === "letter") {
      this.ansIndex = q.ans;
      inner = `<div class="q-prompt"><span>${mix(q.prompt)}</span></div>
        <div class="opts text">${q.options.map((w, idx) => `
          <button class="opt text-opt" data-opt="${idx}" data-word="${esc(w)}">${esc(w)}</button>`).join("")}</div>`;

    } else if (q.type === "reply") {
      this.ansIndex = q.ans;
      inner = `<div class="q-prompt"><button class="spk-big" data-say="${esc(q.say)}" data-lang="en" data-rate="0.85">${IC.spk}</button>
          <span>${mix(q.prompt)}</span></div>
        <div class="opts text">${q.options.map((w, idx) => `
          <button class="opt text-opt" data-opt="${idx}" data-word="${esc(w)}">${esc(w)}</button>`).join("")}</div>`;

    } else if (q.type === "count") {
      this.ansIndex = q.n - 1;
      const items = Array.from({ length: q.n }, () => `<div class="count-item">${ART[q.art] || ""}</div>`).join("");
      const nums = Array.from({ length: Math.max(5, q.n) }, (_, k) => k + 1);
      inner = `<div class="q-prompt"><span>${mix(q.prompt)}</span></div>
        <div class="count-box">${items}</div>
        <div class="opts nums">${nums.map((n, idx) => `
          <button class="opt num-opt" data-opt="${idx}">${n}</button>`).join("")}</div>`;

    } else if (q.type === "missing") {
      const m = missingOptions(q);
      this.ansIndex = m.ans;
      const chars = q.word.split("").map((c, i) =>
        i === q.idx ? `<span class="gap">?</span>` : `<span>${esc(c)}</span>`).join("");
      inner = `<div class="q-prompt"><span>${mix(q.prompt)}</span></div>
        <div class="pic-hero">${ART[q.art] || ""}</div>
        <div class="miss-word" dir="ltr">${chars}</div>
        <div class="opts letters">${m.opts.map((c, idx) => `
          <button class="opt letter-opt" data-opt="${idx}">${esc(c)}</button>`).join("")}</div>`;

    } else if (q.type === "match") {
      const pairs = q.pairs;
      const words = shuffleSeeded(pairs.map((p, i) => ({ w: p.w, i })), pairs.length * 3 + 1);
      const pics = shuffleSeeded(pairs.map((p, i) => ({ art: p.art, i })), pairs.length * 5 + 7);
      this.matchState = { sel: null, matched: [], mistakes: 0, total: pairs.length };
      inner = `<div class="q-prompt"><span>${mix(q.prompt)}</span></div>
        <div class="match" id="matchBox">
          <div class="mcol">${words.map(o => `<button class="mchip mw" data-mw="${o.i}">${esc(o.w)}</button>`).join("")}</div>
          <div class="mcol pics">${pics.map(o => `<button class="mchip mp" data-mp="${o.i}">${ART[o.art] || ""}</button>`).join("")}</div>
        </div>`;

    } else if (q.type === "copy") {
      inner = `<div class="q-prompt"><span>${mix(q.prompt)}</span></div>
        <div class="copy-say" dir="ltr">${esc(q.sentence)}</div>
        <div class="trace-wrap"><canvas id="copyPad"></canvas></div>
        <div class="row" style="margin-top:10px"><button class="btn green wide" id="copyDone">تم</button></div>`;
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
        if (fb) { fb.textContent = "أحسنت!"; fb.className = "feedback ok"; }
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
        if (fb) { fb.textContent = "تمام!"; fb.className = "feedback ok"; }
        setTimeout(() => { this.i++; this.render(); }, 800);
      }
    } else {
      st.mistakes++;
      Sfx.no();
      const fb = el("fb");
      if (fb) { fb.textContent = "جرّب صورة تانية"; fb.className = "feedback no"; }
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
      if (fb) { fb.textContent = "أحسنت!"; fb.className = "feedback ok"; }
      setTimeout(() => { this.i++; this.render(); }, 850);
    } else {
      Sfx.no();
      if (btn) { btn.classList.add("wrong"); setTimeout(() => btn.classList.remove("wrong"), 600); }
      if (fb) { fb.textContent = "حاول مرة أخرى"; fb.className = "feedback no"; }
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
      <h2>${stars === 3 ? "ممتاز!" : stars === 2 ? "عمل رائع!" : "أحسنت المحاولة!"}</h2>
      <p>أجبت إجابة صحيحة عن ${this.score} من ${total}</p>
      <div class="row">
        <button class="btn ghost" id="again">${IC.redo} أعد الأسئلة</button>
        ${nextL ? `<button class="btn primary" data-go="#/lesson/${nextL}/learn">الدرس التالي ›</button>`
                : this.L.back ? `<button class="btn primary" data-go="${this.L.back}">كل التقييمات ›</button>`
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
  if (p[0] === "bank") return { view: "bank", id: p[1] };
  return { view: "home" };
}

let current = { view: "", id: "", tab: "" };

function render() {
  const r = parse();
  const app = el("app");
  Player.stop();

  if (r.view === "home") { app.innerHTML = viewHome(); }
  else if (r.view === "unit") { app.innerHTML = viewUnit(r.n); }
  else if (r.view === "test") {
    const T = UNITTESTS[r.n];
    if (!T) { location.hash = "#/"; return; }
    app.innerHTML = viewTest(T);
    Quiz.init(T);
  }
  else if (r.view === "bank") {
    if (typeof BANK === "undefined") { location.hash = "#/"; return; }
    if (!r.id) { app.innerHTML = viewBank(); }
    else {
      const G = BANK.groups.find(g => g.id === r.id);
      if (!G) { location.hash = "#/bank"; return; }
      app.innerHTML = viewBankGroup(G);
      Quiz.init(G);
    }
  }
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

/* If the browser has no speech engine at all (the WhatsApp, Instagram and
   Facebook in-app browsers often do not), say so instead of staying silent. */
if (!Speech.available()) {
  document.addEventListener("DOMContentLoaded", () => {
    const n = document.createElement("div");
    n.className = "audio-note";
    n.textContent = "الصوت غير متاح في هذا المتصفح. افتح الرابط في سفاري أو كروم ليشتغل.";
    document.body.appendChild(n);
  });
}

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", () => {
  if (!location.hash) location.hash = "#/";
  render();
  /* warm up the voice list */
  setTimeout(() => { try { window.speechSynthesis && window.speechSynthesis.getVoices(); } catch (e) {} }, 300);
});
