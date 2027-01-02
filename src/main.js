// Ayush Wange — "Five Seasons" (v2) · motion layer.
// Scroll reveal, season ticker, pitch-line drift, set-piece stage lighting.
// Vanilla ES module: no imports, no libraries, no globals, defensive
// (missing nodes → no-op). Motion is gated behind prefers-reduced-motion.

const doc = document;
const root = doc.documentElement;

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const reduceMotion = window.matchMedia ? window.matchMedia(REDUCED_MOTION) : null;
const reduceMotionMatches = () => !!(reduceMotion && reduceMotion.matches);

// ---- shared helpers ------------------------------------------------------

function revealAll() {
  for (const el of doc.querySelectorAll('[data-reveal]')) el.classList.add('is-revealed');
}

function lightAll() {
  for (const el of doc.querySelectorAll('.pipe-stage')) el.classList.add('is-lit');
}

// ---- Motion 1: scroll reveal ---------------------------------------------

let revealReady = false;

function initReveal() {
  if (revealReady) return;
  const els = doc.querySelectorAll('[data-reveal]');
  if (!els.length) return;

  if (!('IntersectionObserver' in window)) {
    revealAll(); // never hide content when the observer is unavailable
    revealReady = true;
    return;
  }

  // 60ms stagger between siblings sharing a parent, capped at 300ms.
  for (const el of els) {
    let index = 0;
    for (let s = el.previousElementSibling; s; s = s.previousElementSibling) {
      if (s.matches('[data-reveal]')) index += 1;
    }
    const delay = Math.min(index * 60, 300);
    if (delay > 0) el.style.transitionDelay = delay + 'ms';
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
  );

  for (const el of els) observer.observe(el);
  revealReady = true;
}

// ---- Motion 2: season ticker ---------------------------------------------

let seasonReady = false;

function initSeasonTicker() {
  if (seasonReady) return;
  const current = doc.querySelector('.season-indicator .season-current');
  const scenes = doc.querySelectorAll('[data-season]');
  if (!current || !scenes.length || !('IntersectionObserver' in window)) return;

  // A narrow band around the viewport centre marks the "current" scene.
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const season = entry.target.getAttribute('data-season');
        if (season) current.textContent = season;
      }
    },
    { threshold: 0, rootMargin: '-45% 0px -45% 0px' },
  );

  for (const scene of scenes) observer.observe(scene);

  // Above the first scene no section is in the centre band, so reset to the opening number.
  const first = scenes[0].getAttribute('data-season') || '01';
  addEventListener('scroll', () => { if (scrollY < 40) current.textContent = first; }, { passive: true });

  seasonReady = true;
}

// ---- Motion 4: pitch-line drift ------------------------------------------

let driftHandler = null;

function startDrift() {
  if (driftHandler) return;
  const driftEl = doc.querySelector('.pitch-lines');
  if (!driftEl || !('requestAnimationFrame' in window)) return;

  let ticking = false;
  let lastY = -1;

  const update = () => {
    ticking = false;
    const y = window.scrollY || window.pageYOffset || 0;
    if (y === lastY) return;
    lastY = y;
    driftEl.style.transform = 'translateY(' + y * -0.08 + 'px)';
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };

  driftHandler = onScroll;
  window.addEventListener('scroll', onScroll, { passive: true });
  update();
}

function stopDrift() {
  if (driftHandler) {
    window.removeEventListener('scroll', driftHandler);
    driftHandler = null;
  }
  const driftEl = doc.querySelector('.pitch-lines');
  if (driftEl) driftEl.style.transform = '';
}

function initPitchDrift() {
  startDrift();
}

// ---- reduced-motion gate ---------------------------------------------------

function applyMotionPreference() {
  if (reduceMotionMatches()) {
    // Static, fully legible state: reveal + light everything immediately,
    // freeze the season counter, and stop the drift.
    revealAll();
    lightAll();
    stopDrift();
  } else {
    initReveal();
    initSeasonTicker();
    startDrift();
  }
}

function initReducedMotion() {
  applyMotionPreference();
  if (reduceMotion && typeof reduceMotion.addEventListener === 'function') {
    reduceMotion.addEventListener('change', applyMotionPreference);
  } else if (reduceMotion && typeof reduceMotion.addListener === 'function') {
    reduceMotion.addListener(applyMotionPreference);
  }
}

// ---- boot ------------------------------------------------------------------

root.classList.add('js'); // reveal hiding / stage dimming are scoped behind html.js
initReducedMotion();

// ---- interactive layer: clock, cursor, hero typing ------------------------

function initClock() {
  const el = doc.getElementById('clock');
  if (!el) return;
  const tick = () => {
    el.textContent = new Date().toLocaleTimeString('en-GB', { hour12: false });
  };
  tick();
  setInterval(tick, 1000);
}

function initCursor() {
  const dot = doc.querySelector('.cursor-dot');
  const ghost = doc.querySelector('.cursor-ghost');
  const line = doc.querySelector('.cursor-line');
  const coords = doc.querySelector('.cursor-coords');
  if (!dot || !ghost || !line || !coords) return;
  if (reduceMotionMatches()) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;

  let mx = -100, my = -100, gx = -100, gy = -100;

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.transform = 'translate(' + mx + 'px,' + my + 'px) translate(-50%,-50%)';
    coords.style.transform = 'translate(' + (mx + 14) + 'px,' + (my + 18) + 'px)';
    coords.textContent = mx + ' · ' + my;
  }, { passive: true });

  const loop = () => {
    gx += (mx - gx) * 0.09;
    gy += (my - gy) * 0.09;
    ghost.style.transform = 'translate(' + gx + 'px,' + gy + 'px) translate(-50%,-50%)';
    line.setAttribute('x1', mx);
    line.setAttribute('y1', my);
    line.setAttribute('x2', gx);
    line.setAttribute('y2', gy);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

function initHeroTyping() {
  const hero = doc.getElementById('hero-statement');
  if (!hero || reduceMotionMatches()) return;
  const text = hero.textContent.trim();
  if (text.length < 2) return;
  const caret = doc.createElement('span');
  caret.className = 'caret';
  hero.textContent = '';
  hero.appendChild(caret);
  let i = 0;
  const step = () => {
    if (i < text.length) {
      caret.insertAdjacentText('beforebegin', text[i]);
      i++;
      setTimeout(step, 24 + Math.random() * 26);
    } else {
      caret.classList.add('done');
    }
  };
  setTimeout(step, 350);
}

// Music: tap a cover to play that album with Spotify's official player (loaded only on click)
function initAlbums() {
  const player = doc.getElementById('album-player');
  if (!player) return;
  doc.querySelectorAll('.album-play').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.dataset.album;
      if (!id) return;
      e.preventDefault();
      const card = link.closest('.album-card');
      const already = card.classList.contains('is-playing');
      doc.querySelectorAll('.album-card.is-playing').forEach((c) => c.classList.remove('is-playing'));
      if (already) { player.hidden = true; player.replaceChildren(); return; }
      card.classList.add('is-playing');
      const frame = doc.createElement('iframe');
      frame.src = `https://open.spotify.com/embed/album/${id}?utm_source=generator&theme=0`;
      frame.title = link.getAttribute('aria-label') || 'Spotify player';
      frame.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
      frame.loading = 'lazy';
      player.replaceChildren(frame);
      player.hidden = false;
      player.scrollIntoView({ behavior: reduceMotionMatches() ? 'auto' : 'smooth', block: 'nearest' });
    });
  });
}

// Wander: a flat world you can spin like a globe, zoom (map only) and tap for each place
function initMap() {
  const fig = doc.querySelector('.wander-map');
  if (!fig) return;
  const svg = fig.querySelector('svg');
  const pins = [...fig.querySelectorAll('.pin')];
  const img = doc.getElementById('map-card-img');
  const kind = doc.getElementById('map-card-kind');
  const name = doc.getElementById('map-card-name');
  const dots = svg.querySelector('.map-dots');
  const dotsA = svg.querySelector('.dots-a');
  const dotsB = svg.querySelector('.dots-b');
  const W = 1080, H = 408, MAX = 8;

  // every marker's original map position (x, y) in map units
  const parse = (g) => { const m = g.getAttribute('transform').match(/translate\(([-\d.]+) ([-\d.]+)\)/); return { x: +m[1], y: +m[2] }; };
  const marks = [...fig.querySelectorAll('.pin, .home-static')].map((g) => ({ g, ...parse(g) }));
  const home = marks.find((m) => m.g.classList.contains('home-static'));
  const routes = [...fig.querySelectorAll('.route')].map((r) => ({ r, pin: marks.find((m) => m.g.dataset.i === r.dataset.i) }));

  // the world spins sideways (rot, wraps around like a globe); zoom is a centred window of width w
  let rot = 0, w = W, cy = H / 2;
  let tRot = 0, tW = W, tCy = H / 2, raf = 0;
  const mod = (a, n) => ((a % n) + n) % n;
  const zoom = () => W / w;
  const viewY = () => { const h = w * H / W; return Math.min(H - h, Math.max(0, cy - h / 2)); };
  const screenX = (x) => mod(x - rot, W);

  const paint = () => {
    const h = w * H / W;
    svg.setAttribute('viewBox', `${(W - w) / 2} ${viewY()} ${w} ${h}`);
    const r = mod(rot, W);
    dotsA.setAttribute('transform', `translate(${-r} 0)`);
    dotsB.setAttribute('transform', `translate(${W - r} 0)`);
    const z = zoom();
    dots.style.strokeWidth = (4.4 / Math.pow(z, 0.6)).toFixed(2);
    const sc = (1 / Math.sqrt(z)).toFixed(3);
    for (const m of marks) m.g.setAttribute('transform', `translate(${screenX(m.x).toFixed(1)} ${m.y}) scale(${sc})`);
    const hx = screenX(home.x);
    for (const { r: el, pin } of routes) {
      if (!pin) continue;
      let px = screenX(pin.x);
      if (px - hx > W / 2) px -= W; else if (hx - px > W / 2) px += W;   // take the short way round
      const mx = (px + hx) / 2, my = (pin.y + home.y) / 2;
      const lift = Math.max(12, Math.hypot(px - hx, pin.y - home.y) * 0.28);
      el.setAttribute('d', `M${hx.toFixed(1)} ${home.y}Q${mx.toFixed(1)} ${(my - lift).toFixed(1)} ${px.toFixed(1)} ${pin.y}`);
    }
    fig.classList.toggle('is-zoomed', z > 1.01);
    fig.querySelector('.mz-reset').hidden = z <= 1.01 && Math.abs(mod(rot + W / 2, W) - W / 2) < 1;
  };
  const clampW = (v) => Math.min(W, Math.max(W / MAX, v));
  const animate = () => {
    cancelAnimationFrame(raf);
    if (reduceMotionMatches()) { rot = tRot; w = tW; cy = tCy; paint(); return; }
    const step = () => {
      const k = 0.22;
      rot += (tRot - rot) * k; w += (tW - w) * k; cy += (tCy - cy) * k;
      const done = Math.abs(tRot - rot) < 0.2 && Math.abs(tW - w) < 0.2 && Math.abs(tCy - cy) < 0.2;
      if (done) { rot = tRot; w = tW; cy = tCy; }
      paint();
      if (!done) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  const setNow = () => { cancelAnimationFrame(raf); tRot = rot; tW = w; tCy = cy; paint(); };
  // map units under a screen point (in the un-spun world: add rot back)
  const toMap = (clientX, clientY) => {
    const b = svg.getBoundingClientRect();
    const h = w * H / W;
    return { sx: (W - w) / 2 + (clientX - b.left) / b.width * w, y: viewY() + (clientY - b.top) / b.height * h };
  };
  // zoom by f keeping the screen point (sx, y) still
  const zoomAt = (f, sx, y, instant) => {
    const w0 = instant ? w : tW, w1 = clampW(w0 / f);
    const cx = W / 2;
    const r0 = instant ? rot : tRot, c0 = instant ? cy : tCy;
    const nr = r0 + (sx - cx) * (1 - w1 / w0);
    const ncy = y - (y - c0) * (w1 / w0);
    if (instant) { rot = nr; w = w1; cy = ncy; setNow(); } else { tRot = nr; tW = w1; tCy = ncy; animate(); }
  };
  fig.querySelector('.mz-in').addEventListener('click', () => zoomAt(1.8, W / 2, tCy));
  fig.querySelector('.mz-out').addEventListener('click', () => zoomAt(1 / 1.8, W / 2, tCy));
  fig.querySelector('.mz-reset').addEventListener('click', () => { tW = W; tCy = H / 2; tRot = Math.round(tRot / W) * W; animate(); });

  // wheel: trackpad pinch (ctrlKey) zooms; a sideways swipe spins; plain vertical scroll stays with the page
  svg.addEventListener('wheel', (e) => {
    if (e.ctrlKey) {
      e.preventDefault();
      const p = toMap(e.clientX, e.clientY);
      zoomAt(Math.exp(-e.deltaY * 0.01), p.sx, p.y, true);
    } else if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      rot += e.deltaX * (w / svg.getBoundingClientRect().width);
      setNow();
    } else if (zoom() > 1.01) {
      e.preventDefault();
      const p = toMap(e.clientX, e.clientY);
      zoomAt(Math.exp(-e.deltaY * 0.002), p.sx, p.y, true);
    }
  }, { passive: false });

  // pointers: drag spins (and pans up/down when zoomed); two fingers pinch
  const pts = new Map();
  let last = null, pinch = null, moved = 0;
  svg.addEventListener('pointerdown', (e) => {
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    moved = 0;
    if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = Math.hypot(a.x - b.x, a.y - b.y); last = null; }
    else last = { x: e.clientX, y: e.clientY };
  });
  svg.addEventListener('pointermove', (e) => {
    if (!pts.has(e.pointerId)) return;
    pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const b = svg.getBoundingClientRect();
    if (pts.size === 2 && pinch) {
      const [p1, p2] = [...pts.values()];
      const d = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      const p = toMap((p1.x + p2.x) / 2, (p1.y + p2.y) / 2);
      zoomAt(d / pinch, p.sx, p.y, true);
      pinch = d; moved += 10;
    } else if (last) {
      const dx = e.clientX - last.x, dy = e.clientY - last.y;
      moved += Math.abs(dx) + Math.abs(dy);
      if (moved > 4) { fig.classList.add('is-dragging'); if (!svg.hasPointerCapture(e.pointerId)) svg.setPointerCapture(e.pointerId); }
      rot -= dx / b.width * w;
      if (zoom() > 1.01) cy -= dy / b.height * (w * H / W);
      setNow();
      last = { x: e.clientX, y: e.clientY };
    }
  });
  const end = (e) => {
    pts.delete(e.pointerId);
    if (pts.size < 2) pinch = null;
    if (!pts.size) { last = null; fig.classList.remove('is-dragging'); }
  };
  svg.addEventListener('pointerup', end);
  svg.addEventListener('pointercancel', end);
  svg.addEventListener('click', (e) => { const dragged = moved > 6; moved = 0; if (dragged) { e.stopPropagation(); e.preventDefault(); } }, true);

  // the place card
  const live = new Image();
  live.onload = () => { if (!fig.querySelector('.pin.is-on')) { img.src = live.src; img.alt = 'Sheffield'; img.hidden = false; } };
  live.src = 'src/place-sheffield.jpg';
  const show = (pin) => {
    fig.querySelectorAll('.is-on').forEach((el) => el.classList.remove('is-on'));
    pin.classList.add('is-on');
    const route = fig.querySelector(`.route[data-i="${pin.dataset.i}"]`);
    if (route) route.classList.add('is-on');
    const k = pin.dataset.kind;
    kind.textContent = { been: 'Been there', home: 'Home', hometown: 'Hometown' }[k] || 'On my list';
    name.textContent = pin.dataset.name;
    setWanderBg(pin.dataset.img);
    if (pin.dataset.img) {
      img.hidden = false;
      img.onerror = () => { img.hidden = true; };
      img.src = pin.dataset.img;
      img.alt = pin.dataset.name;
    } else {
      img.hidden = true;
      img.removeAttribute('src');
    }
  };
  pins.forEach((pin) => {
    const m = marks.find((x) => x.g === pin);
    pin.addEventListener('click', () => {
      show(pin);
      // spin the world so the place comes to the middle, and fly in a little
      const target = m.x - W / 2;
      tRot = rot + (mod(target - rot + W / 2, W) - W / 2);
      if (W / tW < 2.5) tW = W / 2.5;
      tCy = m.y;
      animate();
    });
    pin.addEventListener('mouseenter', () => show(pin));
    pin.addEventListener('focus', () => show(pin));
    pin.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pin.click(); } });
  });
  paint();
}

// Wander backdrop: crossfade the section background to the chosen place's photo
const wanderBg = (() => {
  const layers = [...doc.querySelectorAll('.wander-bg .wbg')];
  let front = 0, current = '';
  return (src) => {
    if (layers.length < 2 || !src || src === current) return;
    current = src;
    const next = layers[1 - front];
    const pre = new Image();
    pre.onload = () => {
      if (current !== src) return;
      next.src = src;
      layers[front].classList.remove('is-on');
      next.classList.add('is-on');
      front = 1 - front;
    };
    pre.src = src;
  };
})();
// Cycle: on its own the backdrop moves through every place every few seconds
// (only while Wander is on screen, never with reduced motion). Picking a place
// holds it for a while before the cycle carries on from there.
const wanderCycle = (() => {
  const CYCLE_EVERY = 6000, HOLD = 12000;
  const srcs = [...new Set([...doc.querySelectorAll('#wander .pin[data-img]')].map((p) => p.dataset.img))];
  const still = window.matchMedia(REDUCED_MOTION).matches;
  let i = 0, timer = 0, onScreen = false;
  const run = (delay) => {
    clearTimeout(timer);
    if (still || !onScreen || doc.hidden || srcs.length < 2) return;
    timer = setTimeout(() => { i = (i + 1) % srcs.length; wanderBg(srcs[i]); run(CYCLE_EVERY); }, delay);
  };
  const section = doc.getElementById('wander');
  if (section && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; run(CYCLE_EVERY); }, { threshold: 0.15 }).observe(section);
    doc.addEventListener('visibilitychange', () => run(CYCLE_EVERY));
  }
  return {
    picked(src) {
      const at = srcs.indexOf(src);
      if (at >= 0) i = at;
      run(HOLD);
    },
  };
})();

function setWanderBg(src) { wanderBg(src); wanderCycle.picked(src); }

function initWanderCards() {
  wanderBg('src/place-sheffield.jpg');
  doc.querySelectorAll('#wander .wander-item').forEach((item) => {
    const photo = item.querySelector('.wander-img');
    if (!photo) return;
    const src = photo.getAttribute('src');
    ['mouseenter', 'focusin', 'click'].forEach((ev) => item.addEventListener(ev, () => setWanderBg(src)));
  });
}

// A football you can kick with the mouse (or flick with a finger). Rolls with friction,
// bounces off the screen edges, and scores if it lands in one of the pitch's goals.
function initBall() {
  const ball = doc.querySelector('.ball');
  if (!ball) return;
  const toast = doc.querySelector('.goal-toast');
  const hint = doc.querySelector('.ball-hint');
  const R = ball.offsetWidth / 2 || 8;
  const HIT = Math.max(R + 4, 14); // small ball, but still easy to catch with the cursor
  const FRICTION = 0.986, BOUNCE = 0.72, MAX = 38;
  let x, y, vx = 0, vy = 0, spin = 0, running = false, last = 0, cooldown = 0, kicked = false;
  let px = null, py = null, pvx = 0, pvy = 0, pt = 0;

  // Wander has its own background: the pitch leaves while it sits in the middle of
  // the screen, and comes back once you scroll on to Study.
  const root = doc.documentElement;
  const off = () => root.classList.contains('ball-off');
  const wander = doc.getElementById('wander');
  if (wander && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      root.classList.toggle('pitch-off', e.isIntersecting);
    }, { rootMargin: '-50% 0px -50% 0px' }).observe(wander);
  }
  // The ball only plays on the opening screen, so it never covers text further down.
  const hero = doc.getElementById('hero');
  if (hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => {
      root.classList.toggle('ball-off', !e.isIntersecting);
      if (!e.isIntersecting) { vx = 0; vy = 0; }
    }, { rootMargin: '-50% 0px -50% 0px' }).observe(hero);
  }

  // home = the pitch's centre spot (falls back to the middle of the screen)
  const home = () => {
    const spot = doc.querySelector('.pitch-spot circle');
    const r = spot && spot.getBoundingClientRect();
    const ok = r && r.width && r.top > 0 && r.bottom < innerHeight;
    x = ok ? r.left + r.width / 2 : innerWidth / 2;
    y = ok ? r.top + r.height / 2 : innerHeight / 2;
    vx = vy = 0; draw();
  };
  const draw = () => {
    ball.style.transform = `translate(${x - R}px, ${y - R}px) rotate(${spin}rad)`;
    if (hint) hint.style.transform = `translate(${x}px, ${y}px)`;
  };
  const cheer = () => {
    if (!toast) return;
    toast.classList.remove('is-on'); void toast.offsetWidth; toast.classList.add('is-on');
  };

  // Each goal has one open side (the mouth, facing the pitch). The ball scores only by
  // crossing the mouth from the pitch side; from behind or the sides the goal is solid.
  const goals = () => [...doc.querySelectorAll('.goal-net')].map((g) => {
    const r = g.getBoundingClientRect();
    if (!r.width) return null;
    const across = r.height > r.width; // goal sits on a left/right goal line
    const towardCentre = across ? (r.left + r.width / 2 < innerWidth / 2 ? 1 : -1) : (r.top + r.height / 2 < innerHeight / 2 ? 1 : -1);
    return { r, across, dir: towardCentre }; // dir: which way the mouth faces
  }).filter(Boolean);

  const throughGoals = (ox, oy) => {
    for (const { r, across, dir } of goals()) {
      const inside = x > r.left - R && x < r.right + R && y > r.top - R && y < r.bottom + R;
      if (!inside) continue;
      if (across) {
        const mouth = dir > 0 ? r.right : r.left;
        const fromPitch = dir > 0 ? ox >= mouth : ox <= mouth;
        const betweenPosts = y > r.top && y < r.bottom;
        if (fromPitch && betweenPosts) return 'goal';
        // hit the back of the net or a post: bounce off it
        if (ox < r.left - R || ox > r.right + R) vx = -vx * BOUNCE; else vy = -vy * BOUNCE;
      } else {
        const mouth = dir > 0 ? r.bottom : r.top;
        const fromPitch = dir > 0 ? oy >= mouth : oy <= mouth;
        const betweenPosts = x > r.left && x < r.right;
        if (fromPitch && betweenPosts) return 'goal';
        if (oy < r.top - R || oy > r.bottom + R) vy = -vy * BOUNCE; else vx = -vx * BOUNCE;
      }
      x = ox; y = oy; // step back out of the frame
      return 'bounce';
    }
    return null;
  };

  const step = (t) => {
    const dt = Math.min(2.5, last ? (t - last) / 16.67 : 1);
    last = t;
    const ox = x, oy = y;
    x += vx * dt; y += vy * dt;
    spin += (vx * dt) / R;
    const f = Math.pow(FRICTION, dt); vx *= f; vy *= f;
    if (x < R) { x = R; vx = Math.abs(vx) * BOUNCE; }
    if (x > innerWidth - R) { x = innerWidth - R; vx = -Math.abs(vx) * BOUNCE; }
    if (y < R) { y = R; vy = Math.abs(vy) * BOUNCE; }
    if (y > innerHeight - R) { y = innerHeight - R; vy = -Math.abs(vy) * BOUNCE; }
    if (cooldown > 0) cooldown -= dt;
    else if (throughGoals(ox, oy) === 'goal') {
      cheer(); cooldown = 90; vx *= 0.2; vy *= 0.2;
      setTimeout(home, 900);
    }
    draw();
    if (Math.hypot(vx, vy) > 0.05) requestAnimationFrame(step);
    else { running = false; last = 0; }
  };
  const go = () => { if (!running) { running = true; requestAnimationFrame(step); } };

  const kick = (nx, ny, power) => {
    if (!kicked) { kicked = true; if (hint) hint.classList.add('is-gone'); }
    vx = Math.max(-MAX, Math.min(MAX, nx * power));
    vy = Math.max(-MAX, Math.min(MAX, ny * power));
    go();
  };

  // mouse: the cursor is the foot; kick strength follows how fast it moves
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || off()) return;
    const now = performance.now();
    if (px !== null) {
      const dtm = Math.max(1, now - pt) / 16.67;
      pvx = (e.clientX - px) / dtm; pvy = (e.clientY - py) / dtm;
    }
    px = e.clientX; py = e.clientY; pt = now;
    const dx = x - px, dy = y - py, d = Math.hypot(dx, dy);
    if (d < HIT && d > 0) {
      const nx = dx / d, ny = dy / d;
      x = px + nx * (HIT + 1); y = py + ny * (HIT + 1); // never let the foot sit inside the ball
      const push = Math.max(0, pvx * nx + pvy * ny);
      kick(nx + pvx * 0.02, ny + pvy * 0.02, 4 + push * 1.25);
    }
  }, { passive: true });

  // touch: tap near the ball to flick it away from your finger
  window.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' || off()) return;
    const dx = x - e.clientX, dy = y - e.clientY, d = Math.hypot(dx, dy);
    if (d < Math.max(R * 3, 40) && d > 0) kick(dx / d, dy / d, 22);
  }, { passive: true });

  window.addEventListener('resize', () => {
    x = Math.min(Math.max(x, R), innerWidth - R);
    y = Math.min(Math.max(y, R), innerHeight - R);
    draw();
  });
  home();
  ball.hidden = false;
}

// The project films load and play only while they can be seen. With reduced motion the still picture stays.
function initFilms() {
  const films = doc.querySelectorAll('.play-screen video');
  if (!films.length || !('IntersectionObserver' in window)) return;
  const seen = new Set();
  const update = (v) => {
    if (seen.has(v) && !reduceMotionMatches()) v.play().catch(() => {});
    else v.pause();
  };
  const observer = new IntersectionObserver((entries) => entries.forEach((e) => {
    seen[e.isIntersecting ? 'add' : 'delete'](e.target);
    update(e.target);
  }), { threshold: 0.35 });
  films.forEach((v) => observer.observe(v));
  reduceMotion?.addEventListener?.('change', () => films.forEach(update));
}

initFilms();
initClock();
initWanderCards();
initBall();
initCursor();
initHeroTyping();
initAlbums();
initMap();

export { initReveal, initSeasonTicker, initPitchDrift };
