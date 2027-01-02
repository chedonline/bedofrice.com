/* The rice friends on the cover, dressed for a street snap.
   Same body, face and colours as in Paddy Panic (onigiri() in _toys/harvest-race/index.html); only the outfits are new.
   Click or tap a friend: snap, and they change into their next look.
   Below the cover, "Meet the friends" shows one of them large, with a profile and "Play as". */
(function () {
  'use strict';
  const INK = '#3a2b24';
  const COL = { s: ['#ff7b6b', '#c4473b'], m: ['#38b7a8', '#1f7d72'], t: ['#f2b632', '#b07d10'], u: ['#9a85ef', '#5f4bb5'] };
  const BODY = 'M-4.08-31.96Q0-35.36 4.08-31.96Q17-13.6 16.32-4.76Q15.64 0 10.2 0L-10.2 0Q-15.64 0-16.32-4.76Q-17-13.6-4.08-31.96Z';
  const put = (x, y, s, r, g) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" style="--e:${(9.4 / s).toFixed(1)}px">${g}</g>`;
  const p = (d, f, s = INK, w = 6) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const line = (d, s, w, o = 1) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;

  // ---- things to wear, each about 100 units, centred ----
  const starPath = (() => { const a = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 25 : 46, t = -Math.PI / 2 + i * Math.PI / 5; a.push((r * Math.cos(t)).toFixed(1) + ' ' + (r * Math.sin(t)).toFixed(1)); } return `M${a.join('L')}Z`; })();
  const star = (f = '#ffd84a', w = 6) => p(starPath, f, INK, w + 12) + p(starPath, f, f, 10) + line('M-18-12L-8-14', '#fff', 7, .85);
  const heart = (f = '#ff6fa5', s = INK, w = 6) => p('M0 40C-60 0-46-40-20-38-8-37 0-26 0-20 0-26 8-37 20-38 46-40 60 0 0 40Z', f, s, w) + line('M-30-14Q-29-24-20-26', '#fff', 7, .85);
  const bow = (f, d) => p('M-6 6L-26 44-10 38-2 46 2 8ZM6 6L26 44 10 38 2 46-2 8Z', d, INK, 5) + p('M0 0C-20-34-52-32-52-20-56 0-54 14-48 22-36 28-14 14 0 0ZM0 0C20-34 52-32 52-20 56 0 54 14 48 22 36 28 14 14 0 0Z', f, INK, 5) + line('M-14-2Q-28-8-38-8M14-2Q28-8 38-8M-14 4Q-26 8-34 8M14 4Q26 8 34 8', d, 4) + `<rect x="-11" y="-13" width="22" height="26" rx="8" fill="${f}" stroke="${INK}" stroke-width="5"/>`;
  const berry = p('M0 46C-30 34-44 2-34-16-22-30 22-30 34-16 44 2 30 34 0 46Z', '#ff4b5c') + [[-16, -2], [4, -6], [20, 4], [-8, 16], [10, 20], [-22, 14]].map(q => `<ellipse cx="${q[0]}" cy="${q[1]}" rx="2.6" ry="4" fill="#ffe08a"/>`).join('') + p('M0-20L-30-30-14-34-8-48 0-36 8-48 14-34 30-30Z', '#5cc26e', INK, 5);
  const ring = (n, d, r, f, s) => Array.from({ length: n }, (_, i) => `<circle cx="${(d * Math.cos(i * 6.2832 / n)).toFixed(1)}" cy="${(d * Math.sin(i * 6.2832 / n)).toFixed(1)}" r="${r}" fill="${f}" stroke="${s}" stroke-width="6"/>`).join('');
  const daisy = ring(6, 26, 17, '#fff', INK) + ring(6, 22, 13, '#fff', '#fff') + `<circle r="13" fill="#ffd84a" stroke="${INK}" stroke-width="4"/>`;
  const candy = f => p('M-24 0L-52-20V20ZM24 0L52-20V20Z', '#fff', INK, 5) + `<circle r="26" fill="${f}" stroke="${INK}" stroke-width="6"/>` + line('M-12-22Q4 0-12 22M10-23Q26 0 10 23', '#fff', 7);
  const smile = `<circle r="38" fill="#ffe23f" stroke="${INK}" stroke-width="6"/><ellipse cx="-12" cy="-8" rx="5" ry="8" fill="${INK}"/><ellipse cx="12" cy="-8" rx="5" ry="8" fill="${INK}"/>` + line('M-18 10Q0 30 18 10', INK, 6);
  const lolly = `<path d="M0 10V62" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M0 10V62" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cy="-8" r="34" fill="#ff8fb8" stroke="${INK}" stroke-width="6"/>` + line('M0-8a6 6 0 0 1 12 0a14 14 0 0 1-28 0a20 20 0 0 1 40 0a26 26 0 0 1-26 26', '#fff', 6);

  // ---- hats and headgear, in the friend's own units ----
  const beret = f => `<ellipse cx="1" cy="-31" rx="13" ry="5.5" fill="${f}" stroke="${INK}" stroke-width="2"/>` + line('M1-36V-40', INK, 2.4);
  const bucket = p('M-12-25L-9-37Q0-41 9-37L12-25Z', '#8cf04a', INK, 2) + p('M-17-23Q0-31 17-23Q0-19-17-23Z', '#8cf04a', INK, 2) + put(0, -32, .12, 0, smile);
  const phones = f => line('M-14-21Q0-46 14-21', INK, 5.2) + line('M-14-21Q0-46 14-21', f, 2.8) + [-19, 11].map(x => `<rect x="${x}" y="-24" width="8" height="12" rx="4" fill="${f}" stroke="${INK}" stroke-width="1.8"/>`).join('');
  const cream = p('M-11-29Q-14-36-6-37-6-44 2-43 9-43 8-37 14-35 11-29 6-26 0-28-6-26-11-29Z', '#fff', INK, 1.8);
  const ears = f => p('M-12-24L-14-39-4-33ZM12-24L14-39 4-33Z', f, INK, 2) + p('M-11-28L-11.8-34.500-7.500-32ZM11-28L11.8-34.500 7.500-32Z', '#ffc4d6', 'none', 0) + line('M-10.500-25Q0-34 10.500-25', INK, 4.400) + line('M-10.500-25Q0-34 10.500-25', f, 2.200);
  const nightcap = p('M-9-25Q-6-40 6-40 20-40 21-27 14-32 9-25Q0-28-9-25Z', '#8fdcff', INK, 1.8) + `<circle cx="21" cy="-25" r="3.4" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
  const shades = [-6.2, 6.2].map(x => put(x, -15.6, .125, 0, heart('#ff2e4c', INK, 14))).join('') + line('M-1.500-17H1.500', INK, 1.800);

  // ---- clothes: a band round the bottom, and what's on their feet ----
  const cloth = (f, x = '') => `<rect x="-20" y="-9" width="40" height="11" fill="${f}"/>${x}`;
  const zig = (a, b) => cloth(a, line('M-20-9L-14-3-8-9-2-3 4-9 10-3 16-9 22-3', b, 1.7));
  const stripes = f => cloth('#fff', line('M-20-6H20M-20-2H20', f, 2));
  const checks = cloth('url(#check)', line('M-20-9H20', INK, 1.4) + p('M-7-9Q0-3 7-9Z', '#fff', INK, 1.2)), leopard = cloth('url(#leopard)');
  const feet = l => [-7, 7].map(x => `<g transform="translate(${x} 0)"><rect x="-3" y="-2" width="6" height="12" fill="#fff" stroke="${INK}" stroke-width="1.6"/>${l.warm ? p('M-5.4 2Q0 0 5.4 2L6.4 10Q0 12-6.4 10Z', l.warm, INK, 1.6) + line('M-5 5Q0 7 5 5M-5.6 8Q0 10 5.6 8', '#fff', 1.1, .8) : `<path d="M-3 2H3M-3 5.4H3M-3 8.6H3" stroke="${l.sock}" stroke-width="1.7"/>`}${p('M-5 10H4Q8 11 8 15H-5Z', l.shoe, INK, 1.7)}<rect x="-5.6" y="15" width="14.2" height="5" rx="1.4" fill="${l.sole || '#fff'}" stroke="${INK}" stroke-width="1.7"/></g>`).join('');

  // ---- the looks ----
  const pink = ['#ff4fa0', '#c21d6d'], RED = '#ff2e4c', BLUE = '#1b4dff', LIME = '#8cf04a';
  const CAST = [
    { k: 's', name: 'Salmon', looks: [
      { t: 'beret, checks', wear: checks, top: beret(RED) + put(9, -26, .1, 0, heart('#fff')), feet: { shoe: RED, sock: RED } },
      { t: 'headphones, leopard', eyes: 'happy', mouth: 'open', wear: leopard, top: phones('#18c2d8'), feet: { shoe: '#18c2d8', warm: '#ffe23f' } },
      { t: 'cream hat, stripes', eyes: 'wink', mouth: 'open', wear: stripes('#ff4fa0'), top: cream + put(1, -44, .16, 0, berry), feet: { shoe: '#ff8fb8', sock: '#ff4fa0' } }] },
    { k: 'm', name: 'Matcha', looks: [
      { t: 'bucket hat, stripes', eyes: 'heart', mouth: 'open', wear: stripes(BLUE), top: bucket, feet: { shoe: '#2a1f3d', sole: LIME, warm: '#ff8fd0' } },
      { t: 'star clip, checks', mouth: 'cat', wear: checks, top: put(-6, -30, .19, -12, star()) + put(8, -26, .1, 0, daisy), feet: { shoe: '#ffb21f', sock: RED } },
      { t: 'cat ears, zigzag', eyes: 'happy', mouth: 'cat', wear: zig('#ff4fa0', '#fff'), top: ears('#2a1f3d'), feet: { shoe: '#ff4fa0', sole: '#2a1f3d', warm: '#fff3dc' } }] },
    { k: 't', name: 'Tamago', looks: [
      { t: 'big bow, leopard', mouth: 'cat', wear: leopard, top: put(-1, -34, .27, 0, bow(...pink)) + put(10, -22, .12, 0, star('#7fdcff')), feet: { shoe: '#ff4fa0', warm: '#fff3dc' } },
      { t: 'heart shades, zigzag', eyes: 'none', mouth: 'open', wear: zig('#2a1f3d', '#ffe23f'), top: shades + beret('#9a85ef'), feet: { shoe: '#2a1f3d', sole: '#ffe23f', sock: '#9a85ef' } },
      { t: 'berry on top, stripes', eyes: 'star', mouth: 'open', wear: stripes(RED), top: put(1, -36, .25, 6, berry), feet: { shoe: RED, sole: LIME, warm: '#b8efe0' } }] },
    { k: 'u', name: 'Ube', looks: [
      { t: 'every clip at once', eyes: 'wink', mouth: 'open', wear: zig('#2a1f3d', '#fff'), top: put(-8, -28, .12, 0, daisy) + put(-1, -32, .13, 0, berry) + put(7, -29, .12, 10, candy('#7fdcff')) + put(11, -23, .09, 0, heart(RED)), feet: { shoe: BLUE, sole: '#ffe23f', sock: '#8a4dff' } },
      { t: 'nightcap at noon', eyes: 'sleep', mouth: 'o', wear: stripes('#9a85ef'), top: nightcap, feet: { shoe: '#8fdcff', warm: '#ffc4dc' } },
      { t: 'lollipop, checks', eyes: 'star', mouth: 'open', wear: checks, top: put(5, -37, .22, 16, lolly) + put(-6, -28, .13, -10, bow('#ffe23f', '#e8a800')), feet: { shoe: '#ff8fb8', sole: BLUE, sock: BLUE } }] },
  ];

  const eye = (x, e) => e === 'happy' ? line(`M${x - 2.7}-15.2Q${x}-19.4 ${x + 2.7}-15.2`, INK, 1.7) : e === 'sleep' ? line(`M${x - 2.7}-16.6Q${x}-13.4 ${x + 2.7}-16.6`, INK, 1.7)
    : e === 'star' ? put(x, -16, .075, 0, star('#ffd84a', 9)) : e === 'heart' ? put(x, -16, .07, 0, heart('#ff4f8b', INK, 9))
    : `<g class="blink"><ellipse cx="${x}" cy="-16" rx="2.5" ry="2.9" fill="${INK}"/><circle cx="${x + .8}" cy="-17.1" r="1" fill="#fff"/><circle cx="${x - .9}" cy="-14.7" r=".5" fill="#fff"/></g>`;
  const MOUTH = {
    smile: line('M2.4-11.2A2.6 2.6 0 0 1-2.4-11.2', INK, 1.6), cat: line('M-3.4-11.6Q-1.7-9 0-11.4Q1.7-9 3.4-11.6', INK, 1.5), o: `<ellipse cy="-10.6" rx="1.2" ry="1" fill="${INK}"/>`,
    open: p('M-3-11.8Q0-12.4 3-11.8Q2.6-7.6 0-7.6Q-2.6-7.6-3-11.8Z', '#8c2f35', INK, 1) + '<ellipse cy="-8.7" rx="1.5" ry=".8" fill="#ff8f9c"/>',
  };
  function drawing(c, l) {
    const [col, dark] = COL[c.k], e = l.eyes || 'open', id = 'rice-' + c.k;
    const eyes = e === 'none' ? '' : e === 'wink' ? eye(-6, 'open') + eye(6, 'happy') : eye(-6, e) + eye(6, e);
    return `${feet(l.feet)}${line('M-8-27Q-15-30-20-26M-8-26Q-14-25-17-20', INK, 5)}${line('M-8-27Q-15-30-20-26M-8-26Q-14-25-17-20', dark, 2.8)}
      <path d="${BODY}" fill="#fffaf0"/><g clip-path="url(#${id})"><rect x="-20" y="-37" width="40" height="12" fill="${col}"/><rect x="-20" y="-27" width="40" height="2" fill="#fff" opacity=".35"/>${l.wear}<path d="M9-30Q17-14 14-1L22 0 20-34Z" fill="#e9b9a0" opacity=".28"/></g>
      <path d="${BODY}" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="-10.4" cy="-11.6" rx="3" ry="2" fill="#ff8c9a" opacity=".7"/><ellipse cx="10.4" cy="-11.6" rx="3" ry="2" fill="#ff8c9a" opacity=".7"/>
      <g class="look">${eyes}${MOUTH[l.mouth || 'smile']}</g>${l.top}`;
  }
  // the white edge of a cut-out photo is the same drawing underneath, all white, with a fat outline
  const svg = (c, l) => { const d = drawing(c, l); return `<clipPath id="rice-${c.k}"><path d="${BODY}"/></clipPath><g class="edge">${d}</g>${d}`; };

  const cover = document.getElementById('cover'), found = document.getElementById('found'), seen = new Set();
  let meet = null, changed = null;   // the profile below follows the cover
  const friends = CAST.map((c, i) => {
    const b = document.getElementById('f-' + c.k), s = b.querySelector('svg'), t = b.querySelector('.wearing');
    const f = { b, i: 0 };
    f.dress = n => { f.i = n; const l = c.looks[n]; s.innerHTML = svg(c, l); t.textContent = l.t; b.setAttribute('aria-label', `${c.name}, wearing: ${l.t}. Change outfit.`); seen.add(c.k + n); f.face = [...s.querySelectorAll('.look')]; if (changed) changed(i); };
    f.dress(0);
    b.addEventListener('click', () => {
      f.dress((f.i + 1) % c.looks.length); if (meet) meet(i);
      b.classList.remove('snap'); void b.offsetWidth; b.classList.add('snap');
      const all = CAST.reduce((n, a) => n + a.looks.length, 0);
      found.textContent = seen.size === all ? `All ${all} looks!` : `${seen.size} of ${all} looks`; found.parentNode.classList.add('on');
    });
    b.addEventListener('animationend', e => { if (e.animationName === 'frame') b.classList.remove('snap'); });
    return f;
  });
  // eyes follow the pointer
  cover.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    for (const f of friends) {
      const r = f.b.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height * .5, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 120);
      for (const g of f.face) g.setAttribute('transform', `translate(${(dx / d * 2.4 * k).toFixed(2)} ${(dy / d * 1.2 * k).toFixed(2)})`);
    }
  });

  // ---- meet the friends: who they are, what they wear, their move (each one is a real move in the game) ----
  const BIO = {
    s: { c: '#ff9d90', says: 'First into the rice. Never first to look.', move: 'The big spin', how: 'Three quick swings. The third one cuts all the way around.', go: 'spin' },
    m: { c: '#5fd6c6', says: 'Has a plan. Panics right on schedule.', move: 'The long throw', how: 'Hold the sickle, then let go. The longer the hold, the farther it flies.', go: 'throw' },
    t: { c: '#ffb52e', says: 'Small field. Big entrance.', move: 'The call back', how: 'Throw the sickle, then tap. It turns around and comes home.', go: 'call' },
    u: { c: '#b3a1ff', says: 'Fast asleep until somebody says race.', move: 'The double spin', how: 'In Co-op days, swing at the same moment as a friend standing close.', go: 'both' },
  };
  const $ = id => document.getElementById(id), tabs = $('tabs'), stage = $('stage'), big = $('big');
  const own = (html, k, name) => html.replaceAll('rice-' + k, name + '-' + k);   // each drawing needs its own clip name
  const drawn = (i, name) => { const c = CAST[i]; return `<svg viewBox="-19 -44 38 66" aria-hidden="true">${own(svg(c, c.looks[friends[i].i]), c.k, name)}</svg>`; };
  let now = -1;
  const tab = CAST.map((c, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'tab'; b.id = 'tab-' + c.k; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'profile');
    b.addEventListener('click', () => meet(i)); tabs.append(b); return b;
  });
  const face = i => { const c = CAST[i]; tab[i].innerHTML = `<svg viewBox="-24 -47 48 48.5" aria-hidden="true">${own(svg(c, c.looks[friends[i].i]), c.k, 'face')}</svg>${c.name}`; };
  const wear = () => { const c = CAST[now], l = c.looks[friends[now].i]; big.innerHTML = drawn(now, 'big'); $('p-wear').textContent = l.t[0].toUpperCase() + l.t.slice(1); big.setAttribute('aria-label', `${c.name}, wearing: ${l.t}. Change outfit.`); };
  const play = (el, cl) => { el.classList.remove(cl); void el.offsetWidth; el.classList.add(cl); };
  const still = () => { stage.className = 'stage'; big.classList.remove('in'); };
  changed = i => { face(i); if (i === now) { still(); wear(); play(big, 'in'); } };
  meet = i => {
    if (i === now) return;
    now = i; const c = CAST[i], b = BIO[c.k]; still(); wear(); play(big, 'in');
    $('meet').style.setProperty('--c', b.c); $('p-name').textContent = c.name; $('p-says').textContent = b.says; $('p-move').textContent = b.move; $('p-how').textContent = b.how;
    $('p-as').textContent = 'Play as ' + c.name; $('p-play').href = `/_toys/harvest-race/?friend=${c.name.toLowerCase()}#play`;
    $('profile').setAttribute('aria-labelledby', tab[i].id); tab.forEach((t, j) => { t.setAttribute('aria-selected', j === i); t.tabIndex = j === i ? 0 : -1; });
  };
  const dress = () => friends[now].dress((friends[now].i + 1) % CAST[now].looks.length);
  big.addEventListener('click', dress); $('p-dress').addEventListener('click', dress);
  $('p-show').addEventListener('click', () => { still(); const go = BIO[CAST[now].k].go; if (go === 'both') $('pal').innerHTML = drawn((now + 1) % 4, 'pal'); play(stage, 'm-' + go); stage.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
  stage.addEventListener('animationend', e => { if (e.target === big && e.animationName.startsWith('m-')) still(); });
  tabs.addEventListener('keydown', e => {
    const n = { ArrowRight: now + 1, ArrowDown: now + 1, ArrowLeft: now + 3, ArrowUp: now + 3, Home: 0, End: 3 }[e.key]; if (n === undefined) return;
    e.preventDefault(); meet(n % 4); tab[now].focus();
  });
  CAST.forEach((c, i) => face(i)); meet(0); $('meet').hidden = false;
})();
