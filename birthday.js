A Magical Little World for Fizza 🎀  —  script.js
   Sab editable cheezein sab se upar CONFIG mein hain.
   =========================================================== */

const CONFIG = {
  // ---- Game 1: kitne points par jeet ----
  targetScore: 150,

  // ---- Memory Lane: captions (page par tap karke bhi edit ho jate hain) ----
  captions: [
    "My Forever Favourite Person",
    "From Childhood Memories to Forever Love",
    "My First Best Friend",
    "Partners in Every Little Mischief",
    "No Distance Can Change Our Bond"
  ],
  // ---- Photos ko hamesha ke liye lagana ho to apni images ek "photos" folder mein rakh kar yahan likhein ----
  // Example: photos: ["photos/1.jpg","photos/2.jpg","photos/3.jpg","photos/4.jpg","photos/5.jpg"]
  photos: ["", "", "", "", ""],

  // ---- Game 2: Sisterhood quiz (answer = sahi option ka number, 0 se shuru. -1 = har jawab sahi) ----
  quiz: [
    {
      q: "Jab Ammi poochti hain 'Yeh kisne kiya?', hum dono kya karte hain? 😂",
      options: ["Fizza ko blame karti hoon 😇", "Main khud ko bachati hoon 🙈", "Dono ek doosre ki taraf ishara 🤝", "Billi par ilzaam 🐱"],
      answer: 2,
      ok: "Bilkul sahi! Hum dono ek hi team hain, mischief mein bhi! 😂",
      no: "Hahaha nahi! Sach ye hai ke hum dono ek doosre ki taraf ishara karte thay! 😂"
    },
    {
      q: "Hum dono ka sab se favourite kaam kaunsa hai? 🍫",
      options: ["Raat ko chupke se kuch khana 🍫", "Ghanton baatein karna 💬", "Chhoti si baat par hans hans kar lot pot 😂", "In sab ka mix! ✨"],
      answer: 3,
      ok: "Ding ding ding! Sab kuch! Hum multitasking queens hain 👑",
      no: "Close! Magar sach ye hai ke hum ye sab karte hain 😄"
    },
    {
      q: "Bachpan mein kiske kapde kaun chupke se pehnta tha? 👗",
      options: ["Fizza mere 😤", "Main Fizza ke 🙈", "Dono ek doosre ke! 😆", "Kisi ke nahi, hum masoom thay 😇"],
      answer: 2,
      ok: "Haan haan! Wardrobe sharing ka asli matlab humne seekha 👗😂",
      no: "Nahi nahi, asli jawab: DONO! Koi bhi bach nahi sakta tha 😂"
    },
    {
      q: "Jab main udaas hoti hoon to Fizza kya karti hai? 🥺",
      options: ["Mujhe hansa deti hai 😄", "Gale laga kar sunti hai 🤗", "Meri favourite cheez le aati hai 🍰", "Ye sab, kyunki wo best hai! 💗"],
      answer: 3,
      ok: "Yes! Meri sab se pyari Fizza ye sab karti hai 💗",
      no: "Aww, sach ye hai ke wo ye sab karti hai! Best sister ever 💗"
    },
    {
      q: "Poori duniya ki sab se pyari behan kaun hai? 👑",
      options: ["Fizza 👑", "Fizza 🎀", "Fizza 💗", "Obviously Fizza ✨"],
      answer: -1,
      ok: "100% sahi! Ye sawaal tha hi trick question 😍",
      no: ""
    }
  ],
  quizLevels: [
    "Hmm... thori si aur practice chahiye 😜",
    "Achha khaasa! Hamari bonding strong hai 💪",
    "Wah! Tum to meri mind reader ho 🔮",
    "Perfect! Sisterhood Master! 👑"
  ],

  // ---- Game 3: Mystery gifts ----
  gifts: [
    { title: "A Sweet Compliment 🌸", text: "Tumhari muskurahat mein wo jadoo hai jo kisi ka bhi din roshan kar de. Tum sach mein bohat pyari ho, andar se bhi aur bahar se bhi! ✨" },
    { title: "A Beautiful Dua 🤲🏻", text: "Ya Allah, meri pyari behan Fizza ki zindagi ko khushiyon, sehat, kamyabi aur sukoon se bhar de. Uski har dua qabool farma. Ameen! 🤍" },
    { title: "A Special Sisterly Love Message 💗", text: "Tum meri behan hi nahi, meri sab se pehli dost ho. Duniya kitni bhi badal jaye, tumhari chhoti behan hamesha tumhare saath khadi rahegi! 💞" }
  ],

  // ---- Section 5: 10 reasons ----
  reasons: [
    ["Your beautiful smile", "It can fix my worst day in one second."],
    ["Your caring heart", "You care for everyone, even before yourself."],
    ["Your endless love", "It never runs out, no matter what."],
    ["Your beautiful soul", "Pure, gentle and full of light."],
    ["Your support", "You are always standing right behind me."],
    ["Your kindness", "You make the world softer just by being in it."],
    ["Your silly moments", "My favourite memories are our silly laughs."],
    ["Your protective nature", "You protect me like I'm made of glass."],
    ["Your presence in my life", "Everything feels brighter with you around."],
    ["Simply because you are MY FIZZA!", "No other reason needed. 💗"]
  ]
};

/* ----------------- helpers ----------------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rand = (a, b) => Math.random() * (b - a) + a;
const store = {
  get(k, d) { try { const v = localStorage.getItem('fizza_' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('fizza_' + k, JSON.stringify(v)); } catch (e) { /* storage full / blocked */ } },
  del(k) { try { localStorage.removeItem('fizza_' + k); } catch (e) {} }
};
const resetters = [];
let toastT;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600);
}

/* ===========================================================
   CANVAS: floating background + confetti + fireworks
   =========================================================== */
const bg = $('#bg'), fx = $('#fx');
const bctx = bg.getContext('2d'), fctx = fx.getContext('2d');
let W = innerWidth, H = innerHeight, DPR = 1;
function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  [bg, fx].forEach(c => { c.width = W * DPR; c.height = H * DPR; c.style.width = W + 'px'; c.style.height = H + 'px'; });
}
addEventListener('resize', resize); resize();

const EMOJIS = ['💗', '🦋', '✨', '🌸', '⭐', '💕', '🌷', '🤍'];
const floaters = Array.from({ length: W < 600 ? 20 : 34 }, () => newFloater(true));
function newFloater(initial) {
  return {
    x: rand(0, W), y: initial ? rand(0, H) : H + 40,
    s: rand(14, 32), v: rand(.15, .55), sw: rand(.4, 1.4), ph: rand(0, 6.28),
    e: EMOJIS[Math.floor(Math.random() * EMOJIS.length)], a: rand(.35, .85)
  };
}

const parts = []; // confetti + sparks
const COLORS = ['#ffc2dc', '#ff8fbf', '#e1d2ff', '#b392f0', '#fff', '#ffd6ea', '#f7b8ff'];
function confetti(n = 90, x = W / 2, y = H * .4, spread = 9) {
  for (let i = 0; i < n; i++) {
    const a = rand(0, Math.PI * 2), sp = rand(2, spread);
    parts.push({ t: 'c', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 4, g: .16, rot: rand(0, 6), vr: rand(-.3, .3),
      w: rand(6, 11), h: rand(8, 15), col: COLORS[Math.floor(Math.random() * COLORS.length)], life: rand(110, 190) });
  }
}
function confettiRain(ms = 3500) {
  const end = performance.now() + ms;
  (function drop() {
    for (let i = 0; i < 5; i++) {
      parts.push({ t: 'c', x: rand(0, W), y: -20, vx: rand(-1, 1), vy: rand(2, 4.5), g: .02, rot: rand(0, 6), vr: rand(-.2, .2),
        w: rand(6, 10), h: rand(9, 14), col: COLORS[Math.floor(Math.random() * COLORS.length)], life: 260 });
    }
    if (performance.now() < end) requestAnimationFrame(drop);
  })();
}
function heartBurst(x, y, n = 14) {
  for (let i = 0; i < n; i++) {
    const a = rand(0, Math.PI * 2), sp = rand(1.5, 5.5);
    parts.push({ t: 'e', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2, g: .06, e: ['💗', '✨', '💖', '🌸', '🦋'][Math.floor(Math.random() * 5)], s: rand(16, 30), life: rand(60, 110) });
  }
}
function firework() {
  const x = rand(W * .15, W * .85), y = rand(H * .12, H * .5);
  const col = COLORS[Math.floor(Math.random() * 5)];
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * Math.PI * 2, sp = rand(2, 5.5);
    parts.push({ t: 's', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: .05, col, life: rand(50, 85), r: rand(1.6, 3) });
  }
}

function frame() {
  bctx.setTransform(DPR, 0, 0, DPR, 0, 0); bctx.clearRect(0, 0, W, H);
  const t = performance.now() / 1000;
  for (const f of floaters) {
    f.y -= f.v; f.x += Math.sin(t * f.sw + f.ph) * .4;
    if (f.y < -40) Object.assign(f, newFloater(false), { x: rand(0, W) });
    bctx.globalAlpha = f.a; bctx.font = f.s + 'px serif'; bctx.fillText(f.e, f.x, f.y);
  }
  bctx.globalAlpha = 1;

  fctx.setTransform(DPR, 0, 0, DPR, 0, 0); fctx.clearRect(0, 0, W, H);
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.vy += p.g; p.x += p.vx; p.y += p.vy; p.life--;
    if (p.t === 'c') { p.rot += p.vr; p.vx *= .99; }
    if (p.life <= 0 || p.y > H + 40) { parts.splice(i, 1); continue; }
    if (p.t === 'c') {
      fctx.save(); fctx.translate(p.x, p.y); fctx.rotate(p.rot); fctx.fillStyle = p.col;
      fctx.globalAlpha = Math.min(1, p.life / 40); fctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); fctx.restore();
    } else if (p.t === 's') {
      fctx.globalAlpha = Math.min(1, p.life / 30); fctx.fillStyle = p.col;
      fctx.shadowColor = p.col; fctx.shadowBlur = 10;
      fctx.beginPath(); fctx.arc(p.x, p.y, p.r, 0, 6.3); fctx.fill(); fctx.shadowBlur = 0;
    } else {
      fctx.globalAlpha = Math.min(1, p.life / 30); fctx.font = p.s + 'px serif'; fctx.fillText(p.e, p.x, p.y);
    }
  }
  fctx.globalAlpha = 1;
  requestAnimationFrame(frame);
}
frame();

/* Balloons (CSS-driven) */
$$('.balloons').forEach(box => {
  const cols = ['#ffb3d4', '#d9c4ff', '#ffd0e5', '#c9afff', '#ff9ac7'];
  for (let i = 0; i < 9; i++) {
    const b = document.createElement('div'); b.className = 'balloon';
    b.style.left = rand(2, 94) + '%';
    b.style.background = `radial-gradient(circle at 30% 30%, #fff8 0, transparent 35%), ${cols[i % cols.length]}`;
    b.style.animationDuration = rand(11, 20) + 's';
    b.style.animationDelay = -rand(0, 18) + 's';
    b.style.transform = `scale(${rand(.8, 1.3)})`;
    box.appendChild(b);
  }
});

/* ===========================================================
   MUSIC  (browser ke andar bana hua soft "Happy Birthday" tune)
   =========================================================== */
const Music = {
  ctx: null, master: null, on: false, timer: null, i: 0,
  N: { G4: 392, A4: 440, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 },
  tune: null,
  init() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    const N = this.N;
    this.tune = [
      [N.G4, .75], [N.G4, .25], [N.A4, 1], [N.G4, 1], [N.C5, 1], [N.B4, 2],
      [N.G4, .75], [N.G4, .25], [N.A4, 1], [N.G4, 1], [N.D5, 1], [N.C5, 2],
      [N.G4, .75], [N.G4, .25], [N.G5, 1], [N.E5, 1], [N.C5, 1], [N.B4, 1], [N.A4, 1],
      [N.F5, .75], [N.F5, .25], [N.E5, 1], [N.C5, 1], [N.D5, 1], [N.C5, 2], [0, 3]
    ];
    this.ctx = new AC();
    this.master = this.ctx.createGain(); this.master.gain.value = 0;
    const d = this.ctx.createDelay(); d.delayTime.value = .32;
    const fb = this.ctx.createGain(); fb.gain.value = .38;
    d.connect(fb); fb.connect(d);
    this.master.connect(this.ctx.destination);
    this.master.connect(d); d.connect(this.ctx.destination);
    return true;
  },
  note(freq, dur) {
    if (!freq) return;
    const c = this.ctx, t = c.currentTime;
    [[freq, 'triangle', .22], [freq / 2, 'sine', .12]].forEach(([f, type, vol]) => {
      const o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol, t + .03);
      g.gain.exponentialRampToValueAtTime(.0008, t + dur * .95);
      o.connect(g); g.connect(this.master);
      o.start(t); o.stop(t + dur);
    });
  },
  step() {
    if (!this.on) return;
    const [f, beats] = this.tune[this.i % this.tune.length];
    const dur = beats * .62;
    this.note(f, Math.max(dur, .3));
    this.i++;
    this.timer = setTimeout(() => this.step(), dur * 1000);
  },
  start() {
    if (!this.ctx && !this.init()) { toast('Is browser mein music support nahi'); return; }
    this.ctx.resume();
    this.master.gain.setTargetAtTime(.55, this.ctx.currentTime, .25);
    this.on = true; clearTimeout(this.timer); this.step(); this.ui();
  },
  stop() {
    if (this.master) this.master.gain.setTargetAtTime(0, this.ctx.currentTime, .1);
    this.on = false; clearTimeout(this.timer); this.ui();
  },
  toggle() { this.on ? this.stop() : this.start(); },
  ui() { const b = $('#musicBtn'); b.textContent = this.on ? '🔊' : '🔇'; b.classList.toggle('on', this.on); }
};
$('#musicBtn').addEventListener('click', () => Music.toggle());

/* ===========================================================
   NAVIGATION + PROGRESS
   =========================================================== */
const TOTAL = 7;
let cur = 1, maxReached = 1, fwTimer = null;
const progress = $('#progress');
for (let i = 1; i <= TOTAL; i++) {
  const b = document.createElement('button');
  b.className = 'dot'; b.textContent = i; b.setAttribute('aria-label', 'Section ' + i);
  b.addEventListener('click', () => { if (i <= maxReached) go(i); });
  progress.appendChild(b);
  if (i < TOTAL) { const l = document.createElement('span'); l.className = 'line'; l.innerHTML = '<i></i>'; progress.appendChild(l); }
}
function updateProgress() {
  $$('.dot', progress).forEach((d, idx) => {
    const n = idx + 1;
    d.classList.toggle('now', n === cur);
    d.classList.toggle('seen', n < cur || (n <= maxReached && n !== cur));
    d.disabled = n > maxReached;
  });
  $$('.line', progress).forEach((l, idx) => l.classList.toggle('fill', idx + 1 < maxReached));
}
const onEnter = {
  2() { setTimeout(() => confetti(120, W / 2, H * .3), 250); },
  3() { /* games ready */ },
  6() { /* letter ready */ },
  7() {
    confettiRain(5000);
    firework();
    fwTimer = setInterval(() => { firework(); if (Math.random() > .5) setTimeout(firework, 300); }, 1100);
  }
};
function go(n) {
  if (n === cur && $('#s' + n).classList.contains('active')) return;
  const from = $('#s' + cur);
  from.classList.add('leave');
  clearInterval(fwTimer);
  setTimeout(() => {
    from.classList.remove('active', 'leave');
    cur = n; maxReached = Math.max(maxReached, n);
    $('#s' + n).classList.add('active');
    window.scrollTo(0, 0);
    updateProgress();
    onEnter[n] && onEnter[n]();
  }, 350);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-go]');
  if (b) go(+b.dataset.go);
});
updateProgress();

/* ===========================================================
   SECTION 1: GIFT
   =========================================================== */
const gift = $('#gift');
$('#openGift').addEventListener('click', e => {
  e.currentTarget.disabled = true;
  if (!Music.on) Music.start();
  gift.classList.add('open');
  const r = gift.getBoundingClientRect();
  setTimeout(() => { heartBurst(r.left + r.width / 2, r.top + 40, 26); confetti(140, r.left + r.width / 2, r.top + 30, 11); }, 350);
  setTimeout(() => { confetti(100, W * .25, H * .4); confetti(100, W * .75, H * .4); }, 1000);
  setTimeout(() => go(2), 2300);
});
resetters.push(() => { gift.classList.remove('open'); $('#openGift').disabled = false; });

/* ===========================================================
   CAKE (tap to blow candles)
   =========================================================== */
$$('[data-cake]').forEach(cake => {
  cake.addEventListener('click', () => {
    if (cake.classList.contains('out')) return;
    cake.classList.add('out');
    const r = cake.getBoundingClientRect();
    heartBurst(r.left + r.width / 2, r.top + 20, 18);
    confetti(60, r.left + r.width / 2, r.top, 7);
    toast('Make a wish, Fizza! 🌟💗');
    setTimeout(() => cake.classList.remove('out'), 3200);
  });
});

/* ===========================================================
   SECTION 3: GAMES
   =========================================================== */
$$('.tab').forEach(t => t.addEventListener('click', () => {
  $$('.tab').forEach(x => x.classList.toggle('active', x === t));
  $$('.game').forEach(g => g.classList.toggle('active', g.id === t.dataset.game));
}));

/* ---- GAME 1: Catch My Love ---- */
(() => {
  const area = $('#catchArea'), overlay = $('#catchOverlay'), msg = $('#catchMsg');
  const scoreEl = $('#catchScore'), bar = $('#catchBar'), bestEl = $('#catchBest');
  const TARGET = CONFIG.targetScore;
  $('#targetTxt').textContent = TARGET;
  let running = false, score = 0, items = [], last = 0, spawn = 0, startT = 0;

  const showBest = () => { const b = store.get('catchBest', null); bestEl.textContent = b ? b.toFixed(1) + 's' : '–'; };
  showBest();

  function start() {
    $$('.fall,.pop', area).forEach(n => n.remove()); items = [];
    score = 0; scoreEl.textContent = 0; bar.style.width = '0%';
    overlay.classList.add('hidden'); overlay.classList.remove('win');
    running = true; last = performance.now(); startT = last; spawn = 0;
    requestAnimationFrame(loop);
  }
  function add() {
    const gold = Math.random() < .15;
    const el = document.createElement('div');
    el.className = 'fall' + (gold ? ' gold' : '');
    el.textContent = gold ? '💛' : ['💗', '💖', '💕', '❤️'][Math.floor(Math.random() * 4)];
    const it = { el, x: rand(0, Math.max(10, area.clientWidth - 56)), y: -56, v: rand(.12, .24) + score / 2500, pts: gold ? 20 : 10 };
    el.addEventListener('pointerdown', ev => {
      ev.preventDefault(); if (!running) return;
      catchIt(it, ev);
    });
    area.appendChild(el); items.push(it);
  }
  function catchIt(it, ev) {
    items = items.filter(x => x !== it); it.el.remove();
    score += it.pts; scoreEl.textContent = score;
    bar.style.width = Math.min(100, score / TARGET * 100) + '%';
    const p = document.createElement('div'); p.className = 'pop'; p.textContent = '+' + it.pts;
    p.style.left = it.x + 'px'; p.style.top = it.y + 'px'; area.appendChild(p); setTimeout(() => p.remove(), 800);
    const r = it.el.getBoundingClientRect() || { left: ev.clientX, top: ev.clientY };
    heartBurst(ev.clientX, ev.clientY, 5);
    if (score >= TARGET) win();
  }
  function win() {
    running = false;
    const secs = (performance.now() - startT) / 1000;
    const best = store.get('catchBest', null);
    if (!best || secs < best) store.set('catchBest', secs);
    store.set('catchWins', store.get('catchWins', 0) + 1);
    showBest();
    $$('.fall', area).forEach(n => n.remove());
    msg.textContent = 'You caught all my love! Because all my love belongs to you! 💗';
    overlay.classList.add('win'); overlay.classList.remove('hidden');
    $('#catchStart').textContent = 'Play Again 💗';
    confettiRain(3000); confetti(120, W / 2, H * .4);
  }
  function loop(t) {
    if (!running) return;
    if (!area.offsetParent) { running = false; overlay.classList.remove('hidden'); msg.textContent = 'Game paused. Ready?'; return; }
    const dt = Math.min(t - last, 50); last = t;
    spawn += dt;
    if (spawn > Math.max(380, 760 - score * 2)) { spawn = 0; add(); }
    const hh = area.clientHeight;
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i]; it.y += it.v * dt;
      it.el.style.transform = `translate(${it.x}px,${it.y}px)`;
      if (it.y > hh) { it.el.remove(); items.splice(i, 1); }
    }
    requestAnimationFrame(loop);
  }
  $('#catchStart').addEventListener('click', start);
  resetters.push(() => { running = false; $$('.fall,.pop', area).forEach(n => n.remove()); overlay.classList.remove('hidden', 'win'); msg.textContent = 'Ready? Catch as many hearts as you can!'; $('#catchStart').textContent = 'Start Catching 💗'; scoreEl.textContent = 0; bar.style.width = '0%'; });
})();

/* ---- GAME 2: Sisterhood Quiz ---- */
(() => {
  const box = $('#quiz'); let qi = 0, score = 0;
  function render() {
    if (qi >= CONFIG.quiz.length) return finish();
    const q = CONFIG.quiz[qi];
    box.innerHTML = `
      <p class="q-count">Question ${qi + 1} of ${CONFIG.quiz.length}</p>
      <div class="bar"><i style="width:${qi / CONFIG.quiz.length * 100}%"></i></div>
      <p class="q-text"></p>
      <div class="opts"></div>
      <div class="q-fb"></div>
      <p class="q-score">Score: ${score} / ${CONFIG.quiz.length} 💗</p>`;
    $('.q-text', box).textContent = q.q;
    const opts = $('.opts', box);
    q.options.forEach((o, idx) => {
      const b = document.createElement('button'); b.className = 'opt'; b.textContent = o;
      b.addEventListener('click', () => answer(idx));
      opts.appendChild(b);
    });
  }
  function answer(idx) {
    const q = CONFIG.quiz[qi];
    const good = q.answer === -1 || idx === q.answer;
    $$('.opt', box).forEach((b, i) => {
      b.disabled = true;
      if (i === idx) b.classList.add(good ? 'right' : 'wrong');
      else if (i === q.answer) b.classList.add('right');
    });
    if (good) { score++; const r = $$('.opt', box)[idx].getBoundingClientRect(); heartBurst(r.left + r.width / 2, r.top, 10); }
    $('.q-score', box).textContent = `Score: ${score} / ${CONFIG.quiz.length} 💗`;
    const fb = $('.q-fb', box);
    fb.innerHTML = `<div class="feedback"></div><div class="nav-row" style="margin-top:14px"><button class="btn">${qi === CONFIG.quiz.length - 1 ? 'See My Result 💗' : 'Next Question →'}</button></div>`;
    $('.feedback', fb).textContent = (good ? '✅ ' : '😝 ') + (good ? q.ok : q.no);
    $('.btn', fb).addEventListener('click', () => { qi++; render(); });
  }
  function finish() {
    const n = CONFIG.quiz.length;
    const lvl = CONFIG.quizLevels[Math.min(CONFIG.quizLevels.length - 1, Math.floor(score / n * (CONFIG.quizLevels.length - 1) + .5))];
    const best = Math.max(store.get('quizBest', 0), score); store.set('quizBest', best);
    box.innerHTML = `
      <p class="q-count">Final Score</p>
      <p class="result-big">${score} / ${n}</p>
      <p>${lvl}</p>
      <p class="result-big">No matter your score, you will always be my favourite sister! 💗</p>
      <p class="q-score">Best score: ${best} / ${n}</p>
      <div class="nav-row"><button class="btn">Play Again 🔁</button></div>`;
    $('.btn', box).addEventListener('click', () => { qi = 0; score = 0; render(); });
    confetti(110, W / 2, H * .35);
  }
  render();
  resetters.push(() => { qi = 0; score = 0; render(); });
})();

/* ---- GAME 3: Mystery gifts ---- */
(() => {
  const boxes = $('#mboxes'), out = $('#giftMsg');
  function build() {
    boxes.innerHTML = ''; out.innerHTML = '';
    CONFIG.gifts.forEach((g, i) => {
      const b = document.createElement('button'); b.className = 'mbox';
      b.setAttribute('aria-label', 'Gift box ' + (i + 1));
      b.innerHTML = `<span class="n">Gift ${i + 1}</span><div class="mgift"></div>`;
      b.addEventListener('click', () => {
        if (b.classList.contains('opened')) return;
        b.classList.add('opened');
        const r = b.getBoundingClientRect();
        heartBurst(r.left + r.width / 2, r.top + 50, 16); confetti(50, r.left + r.width / 2, r.top + 40, 7);
        setTimeout(() => {
          const d = document.createElement('div'); d.className = 'gm';
          d.innerHTML = '<h4></h4><p></p>'; $('h4', d).textContent = g.title; $('p', d).textContent = g.text;
          out.prepend(d);
        }, 700);
      });
      boxes.appendChild(b);
    });
  }
  build(); resetters.push(build);
})();

/* ===========================================================
   SECTION 4: MEMORY LANE
   =========================================================== */
(() => {
  const gal = $('#gallery'), rot = [-3, 2.5, -1.5, 3, -2.5];
  function shrink(file, cb) {
    const fr = new FileReader();
    fr.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 720, sc = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas'); c.width = img.width * sc; c.height = img.height * sc;
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        cb(c.toDataURL('image/jpeg', .8));
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  }
  CONFIG.captions.forEach((cap, i) => {
    const fig = document.createElement('figure'); fig.className = 'polaroid';
    fig.style.setProperty('--r', rot[i % rot.length] + 'deg');
    fig.innerHTML = `
      <span class="tape"></span><span class="heart a">💗</span><span class="heart b">🌸</span>
      <label class="photo" for="ph${i}"><img alt="Our memory ${i + 1}"><span class="ph-empty">📷<small>Tap to add photo</small></span>
        <input id="ph${i}" type="file" accept="image/*" hidden></label>
      <button class="clr" aria-label="Remove photo">✕</button>
      <figcaption contenteditable="true" spellcheck="false"></figcaption>`;
    const photo = $('.photo', fig), img = $('img', fig), input = $('input', fig), cp = $('figcaption', fig);
    cp.textContent = store.get('cap' + i, cap);
    cp.addEventListener('blur', () => store.set('cap' + i, cp.textContent.trim() || cap));
    cp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); cp.blur(); } });
    const show = src => { if (src) { img.src = src; photo.classList.add('has'); } else { img.removeAttribute('src'); photo.classList.remove('has'); } };
    show(store.get('photo' + i, '') || CONFIG.photos[i]);
    input.addEventListener('change', () => {
      const f = input.files[0]; if (!f) return;
      shrink(f, data => { show(data); store.set('photo' + i, data); heartBurst(innerWidth / 2, innerHeight / 2, 12); });
    });
    $('.clr', fig).addEventListener('click', () => { store.del('photo' + i); input.value = ''; show(CONFIG.photos[i]); });
    gal.appendChild(fig);
  });
})();

/* ===========================================================
   SECTION 5: 10 REASONS
   =========================================================== */
(() => {
  const wrap = $('#reasons'), cnt = $('#reasonCount'), done = $('#reasonDone');
  let n = 0;
  function build() {
    n = 0; cnt.textContent = 0; done.classList.add('hidden'); wrap.innerHTML = '';
    CONFIG.reasons.forEach(([title, text], i) => {
      const c = document.createElement('div'); c.className = 'rcard'; c.tabIndex = 0; c.setAttribute('role', 'button');
      c.innerHTML = `<div class="rinner">
        <div class="rface rfront"><span>${['🌸', '💗', '🦋', '✨', '🎀', '🌷', '😄', '🛡️', '🤍', '👑'][i % 10]}</span><b>${i + 1}</b><small>Tap to reveal</small></div>
        <div class="rface rback"><h4></h4><p></p></div></div>`;
      $('h4', c).textContent = `${i + 1}. ${title}`; $('p', c).textContent = text;
      const flip = () => {
        if (c.classList.contains('flip')) return;
        c.classList.add('flip'); n++; cnt.textContent = n;
        const r = c.getBoundingClientRect(); heartBurst(r.left + r.width / 2, r.top + 40, 8);
        if (n === CONFIG.reasons.length) { done.classList.remove('hidden'); confetti(110, W / 2, H * .4); }
      };
      c.addEventListener('click', flip);
      c.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
      wrap.appendChild(c);
    });
  }
  build(); resetters.push(build);
})();

/* ===========================================================
   SECTION 6: THE LETTER
   =========================================================== */
(() => {
  const env = $('#envelope'), scene = $('#envScene'), paper = $('#paper'), next = $('#letterNext'), head = $('#letterHead');
  const lines = $$('.ln', paper); let timers = [];
  $('#openLetter').addEventListener('click', e => {
    e.currentTarget.disabled = true;
    env.classList.add('open');
    const r = env.getBoundingClientRect(); heartBurst(r.left + r.width / 2, r.top + 60, 20);
    timers.push(setTimeout(() => scene.classList.add('gone'), 2100));
    timers.push(setTimeout(() => {
      scene.classList.add('hidden'); head.classList.add('hidden');
      paper.classList.add('show'); window.scrollTo({ top: 0, behavior: 'smooth' });
      confetti(80, W / 2, H * .3, 8);
      lines.forEach((l, i) => timers.push(setTimeout(() => l.classList.add('show'), 1000 + i * 1300)));
      timers.push(setTimeout(() => { next.classList.remove('hidden'); heartBurst(W / 2, H * .6, 20); }, 1000 + lines.length * 1300));
    }, 2800));
  });
  resetters.push(() => {
    timers.forEach(clearTimeout); timers = [];
    env.classList.remove('open'); scene.classList.remove('gone', 'hidden'); head.classList.remove('hidden');
    paper.classList.remove('show'); lines.forEach(l => l.classList.remove('show'));
    next.classList.add('hidden'); $('#openLetter').disabled = false;
  });
})();

/* ===========================================================
   SECTION 7: RESTART
   =========================================================== */
$('#again').addEventListener('click', () => {
  clearInterval(fwTimer);
  confetti(100, W / 2, H * .5);
  resetters.forEach(fn => fn());
  maxReached = 1;
  $$('.tab').forEach((t, i) => t.classList.toggle('active', i === 0));
  $$('.game').forEach((g, i) => g.classList.toggle('active', i === 0));
  go(1);
});