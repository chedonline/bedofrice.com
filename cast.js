/* The rice friends at work in a strip of paddy, under the game on the landing page.
   The friends, sickle and rice are Paddy Panic's own drawings (onigiri, drawRiceBody,
   drawSickle, makeTuft, makeSheaf in _toys/harvest-race/index.html): change them there first. Their outfits come from friends.js.
   Click or tap the rice: the nearest friend runs over and cuts it. Click a friend: they show off. */
(function () {
  'use strict';
  const cv = document.getElementById('field'), hero = document.getElementById('hero');
  if (!cv || !cv.getContext) return;
  const ctx = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  const chip = document.getElementById('cut'), chipN = document.getElementById('cut-n');
  const INK = '#3a2b24', CELL = 24, ROWH = 19, SPR_W = 44, SPR_H = 60, AX = 22, AY = 56;
  const rand = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const COLORS = [
    { c: '#ff7b6b', d: '#c4473b', n: 'Salmon' }, { c: '#38b7a8', d: '#1f7d72', n: 'Matcha' },
    { c: '#f2b632', d: '#b07d10', n: 'Tamago' }, { c: '#9a85ef', d: '#5f4bb5', n: 'Ube' },
  ];

  // ---- the game's drawings ----
  function mk(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function makeTuft(seed, gold) {
    const c = mk(SPR_W * 3, SPR_H * 3), g = c.getContext('2d'); g.scale(3, 3);
    let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    g.fillStyle = 'rgba(60,40,10,.28)'; g.beginPath(); g.ellipse(AX, AY, 13, 5, 0, 0, 7); g.fill();
    g.lineCap = 'round'; g.strokeStyle = '#8f8a3a'; g.lineWidth = 1.8;
    for (const d of [-1, 1]) { g.beginPath(); g.moveTo(AX, AY - 2); g.quadraticCurveTo(AX + d * 10, AY - 18, AX + d * 16, AY - 13); g.stroke(); }
    for (let i = 0; i < 9; i++) {
      const bx = AX + (i - 4) * 2.2 + (rnd() - .5) * 2, lean = (i - 4) * 1.6 + (rnd() - .5) * 4, h = 40 + rnd() * 12, tx = bx + lean, ty = AY - h;
      g.strokeStyle = i % 2 ? '#a88a34' : '#c4a447'; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(bx, AY - 1); g.quadraticCurveTo(bx + lean * .3, AY - h * .6, tx, ty); g.stroke();
      const dir = lean >= 0 ? 1 : -1;
      for (let k = 0; k < 6; k++) {
        const u = k / 5;
        g.fillStyle = gold ? (k % 2 ? '#ffd84a' : '#fff3a8') : (k % 2 ? '#e2b43c' : '#f2cf63');
        g.beginPath(); g.ellipse(tx + dir * u * 7, ty + u * u * 12 - 1, 2.1, 1.4, dir * (.6 + u), 0, 7); g.fill();
      }
    }
    return c;
  }
  const TUFTS = [1, 2, 3, 4].map(k => makeTuft(k * 7919)), GOLD = makeTuft(5 * 7919, true);
  const SHEAF = (() => {
    const c = mk(48, 60), g = c.getContext('2d'); g.scale(3, 3); g.lineCap = 'round';
    for (let i = 0; i < 7; i++) {
      const bx = 8 + (i - 3) * .8, tx = 8 + (i - 3) * 2.3;
      g.strokeStyle = i % 2 ? '#b8963c' : '#d3b04f'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(bx, 19); g.lineTo(tx, 4); g.stroke();
      g.fillStyle = i % 2 ? '#e9bd45' : '#f6d777'; g.beginPath(); g.ellipse(tx, 3.5, 1.7, 3.1, (i - 3) * .15, 0, 7); g.fill();
    }
    g.fillStyle = '#8a5a2b'; g.fillRect(4.3, 11, 7.4, 2.4); return c;
  })();
  function onigiri(c, w, h) {
    c.beginPath(); c.moveTo(-w * .12, -h * .94); c.quadraticCurveTo(0, -h * 1.04, w * .12, -h * .94);
    c.quadraticCurveTo(w * .5, -h * .4, w * .48, -h * .14); c.quadraticCurveTo(w * .46, 0, w * .3, 0);
    c.lineTo(-w * .3, 0); c.quadraticCurveTo(-w * .46, 0, -w * .48, -h * .14);
    c.quadraticCurveTo(-w * .5, -h * .4, -w * .12, -h * .94); c.closePath();
  }
  const WARDROBE = window.WARDROBE, LEG = WARDROBE ? WARDROBE.LEG : 0, mine = WARDROBE && WARDROBE.saved();
  addEventListener('dressed', e => { mine.looks = e.detail; });   // change an outfit on the cover and they change here too
  function drawBody(col, lx, ly, happy, feet) {
    const k = col.n[0].toLowerCase(); if (WARDROBE && WARDROBE.draw(ctx, k, WARDROBE.lookOf(k, mine.looks), { lx, ly, mood: happy ? 'happy' : 0, feet })) return;
    onigiri(ctx, 34, 34); ctx.fillStyle = '#fffaf0'; ctx.fill();
    ctx.save(); onigiri(ctx, 34, 34); ctx.clip();
    ctx.fillStyle = col.c; ctx.fillRect(-20, -37, 40, 12); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-20, -27, 40, 2);
    ctx.fillStyle = '#24342a'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-8, -8, 16, 9, 2) : ctx.rect(-8, -8, 16, 9); ctx.fill(); ctx.restore();
    onigiri(ctx, 34, 34); ctx.strokeStyle = INK; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.fillStyle = 'rgba(255,140,140,.55)'; ctx.beginPath(); ctx.ellipse(-10 + lx * .5, -12, 3.2, 2, 0, 0, 7); ctx.ellipse(10 + lx * .5, -12, 3.2, 2, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = ctx.fillStyle = '#2a1f1a'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
    if (happy) for (const ex of [-6, 6]) { ctx.beginPath(); ctx.arc(ex + lx, -15.5 + ly, 2.6, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(-6 + lx, -16 + ly, 2.3, 0, 7); ctx.arc(6 + lx, -16 + ly, 2.3, 0, 7); ctx.fill(); }
    ctx.beginPath(); ctx.arc(lx, -12 + ly, 2.6, .15 * Math.PI, .85 * Math.PI); ctx.stroke();
  }
  function drawSickle(x, y, ang) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.lineCap = 'round';
    ctx.strokeStyle = '#6b4022'; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(0, 3); ctx.lineTo(0, 13); ctx.stroke();
    ctx.strokeStyle = '#3a3f46'; ctx.lineWidth = 5.2; ctx.beginPath(); ctx.arc(6, 0, 7, Math.PI, Math.PI * 2.15); ctx.stroke();
    ctx.strokeStyle = '#e8edf2'; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(6, 0, 7, Math.PI, Math.PI * 2.15); ctx.stroke(); ctx.restore();
  }

  // ---- the scene (in game units; S = pixels per unit) ----
  let S = 2, DPR = 1, W = 0, H = 0, rows = 5, y0 = 0, cells = [], hills = [], t = 0, total = 0, ptr = null, touched = false;
  const falls = [], bits = [], sheaves = [], notes = [];
  const pals = COLORS.map((col, i) => ({ col, i, x: 0, y: 0, vx: 0, face: 1, tx: 0, ty: 0, job: null, wait: 1 + i * .9, walk: 0, hop: 0, twirl: 0, slash: 0, squash: 0, happy: 0 }));
  const home = i => W * [.13, .37, .61, .85][i], front = () => y0 + rows * ROWH + 14;

  function layout() {
    const b = cv.getBoundingClientRect(), first = !W; if (!b.width || !b.height) return;
    DPR = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(b.width * DPR); cv.height = Math.round(b.height * DPR);
    S = Math.min(clamp(b.width / 240, 1.5, 2.5), b.height / 140); const w = b.width / S, h = b.height / S;
    if (!first && Math.abs(w - W) < 1 && Math.abs(h - H) < 1) return;
    const old = W; W = w; H = h;
    rows = clamp(Math.floor((H - 96) / ROWH), 3, 6); y0 = H - 40 - (rows - 1) * ROWH;
    cells = [];
    for (let r = 0; r < rows; r++) for (let c = -1; c <= W / CELL + 1; c++)
      cells.push({ x: c * CELL + (r & 1 ? CELL / 2 : 0) + rand(-3, 3), y: y0 + r * ROWH + rand(-2, 2), v: (Math.random() * 4) | 0, gold: Math.random() < .05, ph: Math.random() * 6, up: 1, cut: 0, rust: 0 });
    hills = [0, 1].map(L => { const p = []; let x = -10, y = L ? 20 : 34; while (x < W + 60) { p.push([x, y]); x += 26 + Math.random() * 50; p.push([x, y]); y = clamp(y + rand(-8, 8), L ? 12 : 26, L ? 28 : 44); } return p; });
    pals.forEach(p => { p.x = p.tx = first ? home(p.i) : p.x / old * W; p.y = p.ty = front(); p.job = null; });
    falls.length = sheaves.length = bits.length = 0;
  }
  function send(p, x, y, job) { p.job = job; p.tx = clamp(x, 28, W - 30); p.ty = clamp(y, y0 - 4, front()); }
  function cut(p) {
    p.slash = .32; p.squash = -.25; p.hop = .2; let n = 0;
    for (const c of cells) {
      if (c.up < .8 || c.cut || Math.hypot(c.x - p.x, (c.y - p.y) * 1.15) > 46) continue;
      c.cut = rand(7, 11); c.up = 0; n++;
      const d = c.x >= p.x ? 1 : -1; falls.push({ c, d, k: 0 });
      sheaves.push({ x: c.x, y: c.y, z: 20, vx: d * rand(15, 60), vz: rand(120, 190), t: 0, p });
      for (let i = 0; i < 2; i++) bits.push({ x: c.x, y: c.y, z: rand(10, 40), vx: rand(-80, 80), vz: rand(50, 170), k: 0, c: i ? '#f2cf63' : '#c4a447' });
    }
    if (n) p.happy = 1.2;
  }
  function add() {
    total++; if (!touched || !chip) return;
    chipN.textContent = total; chip.classList.add('on');
  }
  function think(p, dt) {
    p.wait -= dt; if (p.job || p.wait > 0) return;
    p.wait = rand(2, 5); const r = Math.random();
    if (r < .45) {   // go and cut some: somewhere near that has rice standing
      const near = cells.filter(c => c.up >= 1 && !c.cut && Math.abs(c.x - p.x) < 90 && c.x > 10 && c.x < W - 10 && c.y > y0 + ROWH);
      const c = near[(Math.random() * near.length) | 0]; if (c) return send(p, c.x, c.y + 4, 'cut');
    }
    if (r < .8) send(p, home(p.i) + rand(-35, 35), front(), 'walk'); else { p.hop = .3; p.happy = .8; }
  }
  function step(dt) {
    t += dt;
    for (const p of pals) {
      if (!calm.matches) think(p, dt);
      const dx = p.tx - p.x, dy = p.ty - p.y, d = Math.hypot(dx, dy);
      if (p.job && d > 3) {
        const inRice = p.y < front() - 8, v = Math.min(d, (inRice ? 105 : 165) * dt); p.x += dx / d * v; p.y += dy / d * v;
        p.walk += v * .055; p.moving = true; if (Math.abs(dx) > 2) p.face = Math.sign(dx);
        for (const c of cells) if (c.up && Math.hypot(c.x - p.x, c.y - p.y) < 22) c.rust = 1;
      } else {
        p.moving = false;
        if (p.job === 'cut') { cut(p); p.job = null; p.wait = .7; p.back = true; }
        else if (p.job) { p.job = null; p.back = false; }
      }
      if (p.back && !p.job && p.wait < .1) { p.back = false; send(p, home(p.i) + rand(-25, 25), front(), 'walk'); }
      for (const k of ['hop', 'twirl', 'slash', 'happy']) p[k] = Math.max(0, p[k] - dt);
      p.squash *= Math.exp(-dt * 10);
    }
    for (const c of cells) {
      c.rust *= Math.exp(-dt * 4);
      if (c.cut) { c.cut = Math.max(0, c.cut - dt); } else if (c.up < 1) c.up = Math.min(1, c.up + dt * 1.6);
    }
    for (const f of falls) f.k += dt * 2;
    for (const b of bits) { b.k += dt * 1.6; b.vz -= 600 * dt; b.z = Math.max(0, b.z + b.vz * dt); b.x += b.vx * dt; }
    for (const s of sheaves) {
      s.t += dt;
      if (s.t < .5) { s.vz -= 700 * dt; s.z = Math.max(0, s.z + s.vz * dt); s.x += s.vx * dt; }
      else { const k = 1 - Math.exp(-dt * 11); s.x += (s.p.x - s.x) * k; s.y += (s.p.y - s.y) * k; s.z += (16 - s.z) * k; if (Math.hypot(s.p.x - s.x, s.p.y - s.y) < 9) { s.gone = true; s.p.squash = .1; add(); } }
    }
    for (const n of notes) n.k += dt;
    const keep = (a, f) => { for (let i = a.length; i--;) if (!f(a[i])) a.splice(i, 1); };
    keep(falls, f => f.k < 1); keep(bits, b => b.k < 1); keep(sheaves, s => !s.gone); keep(notes, n => n.k < 1.4);
  }
  const at = (x, y) => ctx.setTransform(S * DPR, 0, 0, S * DPR, x * S * DPR, y * S * DPR);
  function tuft(c, ang, alpha) {
    const k = S * DPR, up = c.up < 1 ? 1 - Math.pow(1 - c.up, 3) : 1;
    if (ang) ctx.setTransform(k * Math.cos(ang), k * Math.sin(ang), -k * Math.sin(ang), k * Math.cos(ang), k * c.x, k * c.y);
    else {
      const sway = calm.matches ? 0 : .06 * Math.sin(t * 1.3 + c.x * .02 + c.y * .01) + c.rust * .3 * Math.sin(t * 24 + c.ph);
      ctx.setTransform(k, 0, k * sway, k * up, k * c.x, k * c.y);
    }
    ctx.globalAlpha = alpha; ctx.drawImage(c.gold ? GOLD : TUFTS[c.v], -AX, -AY, SPR_W, SPR_H); ctx.globalAlpha = 1;
  }
  function pal(p) {
    at(p.x, p.y); ctx.scale(1.12, 1.12);
    ctx.fillStyle = 'rgba(30,20,5,.3)'; ctx.beginPath(); ctx.ellipse(0, 0, 15, 5, 0, 0, 7); ctx.fill();
    const breathe = calm.matches ? 0 : Math.sin(t * 2.4 + p.i * 1.7) * .018;
    let bob = LEG + (p.moving ? Math.abs(Math.sin(p.walk * Math.PI)) * 4 : 0);
    if (p.hop > 0) bob += Math.sin(Math.PI * Math.min(1, p.hop / .3)) * 13;
    let lx = p.face * 3, ly = 0;
    if (!p.moving && ptr) { const dx = ptr.x - p.x, dy = ptr.y - p.y + 18, d = Math.hypot(dx, dy) || 1; lx = dx / d * 3.4; ly = clamp(dy / d * 2.4, -2.4, 2); }
    ctx.save(); ctx.translate(0, -bob); ctx.scale(1 + p.squash * .6 + breathe, 1 - p.squash * .6 - breathe);
    const turn = p.twirl > 0 ? p.twirl / .5 : p.slash > 0 ? p.slash / .32 : 0;
    if (p.moving) { ctx.translate(0, -16); ctx.rotate(p.face * .08 + Math.sin(p.walk * Math.PI * 2) * .05); ctx.translate(0, 16); }
    if (turn) { const c = Math.cos(turn * Math.PI * 2); ctx.scale((c < 0 ? -1 : 1) * Math.max(.2, Math.abs(c)), 1); }
    const f = Math.sin(t * (p.moving ? 12 : 3) + p.i) * (calm.matches ? 0 : p.moving ? 3 : 1.4), sd = p.face;
    ctx.lineCap = 'round';
    for (const [c, w] of [[INK, 6], [p.col.d, 3.4]]) for (const [x, y] of [[20, -21 + f * .6], [24, -28 + f]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(-sd * 12, -30); ctx.quadraticCurveTo(-sd * (x - 4), y - 5, -sd * x, y); ctx.stroke(); }
    drawBody(p.col, lx, ly, p.happy > 0, p.moving ? p.walk : 0); ctx.restore();
    if (p.slash > 0) {
      const k = 1 - p.slash / .32, e = 1 - Math.pow(1 - k, 3), a = e * Math.PI * 2;
      drawSickle(Math.cos(a) * 24, -12 - bob + Math.sin(a) * 14, a + Math.PI / 2);
      ctx.save(); ctx.translate(0, -8); ctx.scale(1, .62); ctx.strokeStyle = `rgba(255,255,235,${.85 * (1 - k * k)})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 42, a - 3.2, a); ctx.stroke(); ctx.restore();
    } else drawSickle(sd * 17, -14 - bob, sd * .3);
  }
  let font = '';
  function draw() {
    font = font || `900 13px ${getComputedStyle(document.body).fontFamily}`;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); at(0, 0);
    const g0 = y0 - 34;
    // back to front: the far hills are the taller ones
    [0, 1].forEach(L => { ctx.fillStyle = L ? '#86ad6e' : '#a9c793'; ctx.beginPath(); ctx.moveTo(-10, g0 + 2); for (const [x, y] of hills[L]) ctx.lineTo(x, g0 - y); ctx.lineTo(W + 60, g0 + 2); ctx.closePath(); ctx.fill(); });
    ctx.fillStyle = '#86a24a'; ctx.fillRect(0, g0, W, H); ctx.fillStyle = '#ab935a'; ctx.fillRect(0, y0 - 14, W, H); ctx.fillStyle = '#8a7443'; ctx.fillRect(0, y0 - 8, W, H);
    ctx.lineCap = 'round'; ctx.lineWidth = 1.5;
    for (const c of cells) if (c.up < 1) { ctx.fillStyle = 'rgba(70,50,20,.22)'; ctx.beginPath(); ctx.ellipse(c.x, c.y, 9, 3.5, 0, 0, 7); ctx.fill(); for (let k = 0; k < 5; k++) { ctx.strokeStyle = k % 2 ? '#c2a456' : '#9b7f36'; ctx.beginPath(); ctx.moveTo(c.x + (k - 2) * 2.6, c.y); ctx.lineTo(c.x + (k - 2) * 3, c.y - 4 - (k * 7 + c.v) % 4); ctx.stroke(); } }
    for (const f of falls) tuft({ x: f.c.x, y: f.c.y, v: f.c.v, gold: f.c.gold, up: 1 }, f.d * Math.min(1.45, f.k * f.k * 3.2) || .001, 1 - f.k * f.k);
    const ents = [...cells.filter(c => c.up > 0).map(c => ({ y: c.y, c })), ...pals.map(p => ({ y: p.y, p }))].sort((a, b) => a.y - b.y);
    for (const e of ents) e.c ? tuft(e.c, 0, 1) : pal(e.p);
    for (const s of sheaves) { at(s.x, s.y - s.z); ctx.drawImage(SHEAF, -8, -18, 16, 20); }
    at(0, 0); for (const b of bits) { ctx.globalAlpha = 1 - b.k; ctx.fillStyle = b.c; ctx.fillRect(b.x - 1.5, b.y - b.z, 3, 2); }
    for (const n of notes) {
      ctx.globalAlpha = clamp((1.4 - n.k) / .4, 0, 1); ctx.font = font; ctx.textAlign = 'center'; ctx.lineJoin = 'round'; ctx.lineWidth = 4;
      const y = n.p.y - (LEG ? 72 : 50) - Math.min(n.k * 60, 12); ctx.strokeStyle = '#fffaf0'; ctx.strokeText(n.s, clamp(n.p.x, 26, W - 26), y); ctx.fillStyle = n.p.col.d; ctx.fillText(n.s, clamp(n.p.x, 26, W - 26), y);
    }
    ctx.globalAlpha = 1;
  }

  // ---- pointer ----
  const spot = e => { const b = cv.getBoundingClientRect(); return { x: (e.clientX - b.left) / S, y: (e.clientY - b.top) / S }; };
  const palAt = q => pals.find(p => Math.abs(p.x - q.x) < 23 && q.y > p.y - (LEG ? 66 : 50) && q.y < p.y + 10);
  hero.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    ptr = spot(e); for (const c of cells) if (Math.hypot(c.x - ptr.x, c.y - 24 - ptr.y) < 20) c.rust = Math.max(c.rust, .5);
    wake();
  });
  hero.addEventListener('pointerleave', () => { ptr = null; });
  cv.addEventListener('click', e => {
    const q = spot(e), p = palAt(q); touched = true;
    if (p) { p.hop = .3; p.twirl = .5; p.happy = 1.4; p.squash = -.2; if (!notes.some(n => n.p === p)) notes.push({ p, s: p.col.n + '!', k: 0 }); }
    else if (q.y > y0 - 50) {
      const free = pals.filter(a => a.job !== 'cut'), list = free.length ? free : pals;
      send(list.reduce((a, b) => Math.abs(a.x - q.x) < Math.abs(b.x - q.x) ? a : b), q.x, q.y + 18, 'cut');
    }
    wake();
  });

  // ---- loop: only while the scene is on screen; with reduced motion, only right after a click ----
  let on = true, raf = 0, last = 0, until = 0;
  function frame(now) {
    raf = 0; const dt = Math.min(1 / 30, (now - last) / 1000 || 0); last = now; step(dt); draw();
    if (on && !document.hidden && (!calm.matches || now < until)) raf = requestAnimationFrame(frame);
  }
  function wake() { until = performance.now() + 14000; if (!raf && on) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  new IntersectionObserver(es => { on = es[0].isIntersecting; if (on) wake(); }).observe(cv);
  document.addEventListener('visibilitychange', wake); calm.addEventListener && calm.addEventListener('change', wake);
  new ResizeObserver(() => { layout(); draw(); wake(); }).observe(cv);
  layout(); draw(); wake();
})();
