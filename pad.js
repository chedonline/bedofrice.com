// A controller on the front screen: any controller, and as many as are plugged in.
// A (or any face button) or Start plays. The d-pad or left stick picks a friend, A changes their outfit.
// Play by controller opens the game in a frame on this page. Browsers hide controllers from every new page until a button
// is pressed on it, so a plain link would leave the stick dead in the first field; the game reads this page's list instead.
(() => {
  if (!navigator.getGamepads) return;
  const plays = [...document.querySelectorAll('a.play')], targets = [...document.querySelectorAll('.cast .friend'), ...plays];
  const style = document.createElement('style');
  style.textContent = `.friend.pad-on .name, .play.pad-on { outline: 4px solid var(--blue); outline-offset: 4px; } .game .play.pad-on { outline-color: var(--yellow); }
    #playing { position: fixed; inset: 0; z-index: 50; width: 100%; height: 100%; border: 0; background: #ffd21f; }`;
  document.head.append(style);
  const was = {}, needs = document.querySelector('.needs'), usual = needs.innerHTML;
  let at = null, frame = null, told = false;

  const list = () => { try { return [...navigator.getGamepads()].filter(p => p && p.connected !== false); } catch (e) { return []; } };
  // what is held: go, start, up, down, left, right. Layouts the browser doesn't know often put the d-pad on one "hat" axis
  function held(p) {
    const on = i => !!(p.buttons[i] && (p.buttons[i].pressed || p.buttons[i].value > .5)), std = p.mapping === 'standard', x = p.axes[0] || 0, y = p.axes[1] || 0;
    const dpad = std || p.buttons.length >= 16, n = !std && p.axes.length > 9 ? (p.axes[9] + 1) * 3.5 : -1, k = Math.abs(n - Math.round(n)) < .1 ? Math.round(n) : -1, hat = (...a) => a.includes(k);
    return { go: on(0) || on(1) || on(2) || on(3), start: on(9) || (!std && p.buttons.length <= 10 && on(7)),
      up: y < -.6 || (dpad && on(12)) || hat(7, 0, 1), down: y > .6 || (dpad && on(13)) || hat(3, 4, 5), left: x < -.6 || (dpad && on(14)) || hat(5, 6, 7), right: x > .6 || (dpad && on(15)) || hat(1, 2, 3) };
  }
  function pick(el) {
    if (at) at.classList.remove('pad-on');
    at = el; if (!el) return;
    el.classList.add('pad-on'); el.focus({ preventScroll: true }); el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  const mid = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  function move(dx, dy) {   // the nearest thing that way
    if (!at) return pick(plays[0]);
    const [x, y] = mid(at); let best = null, d = 1e9;
    for (const el of targets) {
      if (el === at) continue;
      const [ex, ey] = mid(el), along = (ex - x) * dx + (ey - y) * dy, across = Math.abs((ex - x) * dy) + Math.abs((ey - y) * dx);
      if (along > 8 && along + across * 2 < d) { d = along + across * 2; best = el; }
    }
    if (best) pick(best);
  }
  function play(p) {
    window.padPlay = p.index;
    frame = document.createElement('iframe');
    frame.id = 'playing'; frame.title = 'Paddy Panic'; frame.allow = 'gamepad; fullscreen; autoplay; clipboard-write; web-share';
    frame.src = plays[0].getAttribute('href');
    frame.addEventListener('load', () => frame && frame.contentWindow.focus());
    document.body.append(frame); document.documentElement.style.overflow = 'hidden';
    history.pushState({ playing: 1 }, '');
  }
  addEventListener('popstate', () => {   // Back: out of the game, to this page
    if (!frame) return;
    frame.remove(); frame = null; document.documentElement.style.overflow = '';
    for (const p of list()) was[p.index] = held(p);
  });
  addEventListener('pointerdown', () => pick(null));

  function look() {
    requestAnimationFrame(look);
    if (frame) return;
    const pads = list();
    for (const i in was) if (!pads.some(p => p.index === +i)) delete was[i];
    if (told && !pads.length) { told = false; needs.innerHTML = usual; }
    for (const p of pads) {
      const now = held(p), old = was[p.index] || (p.mapping === 'standard' ? {} : now), hit = k => now[k] && !old[k];
      was[p.index] = now;
      if (!told) {
        told = true;
        const a = /054c|dualshock|dualsense|playstation/i.test(p.id) ? '✕' : 'A';
        needs.textContent = `Controller ready. Press ${a} to play.`;
      }
      if (hit('start')) return play(p);
      if (hit('go')) { if (at && !plays.includes(at)) at.click(); else return play(p); }
      else if (hit('left')) move(-1, 0); else if (hit('right')) move(1, 0); else if (hit('up')) move(0, -1); else if (hit('down')) move(0, 1);
    }
  }
  look();
})();
