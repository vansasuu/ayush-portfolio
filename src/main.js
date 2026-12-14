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

// ---- Motion 5: SchemaAdvisor pipeline (hover reveals + ▶ run sequence) ------

let pipelineReady = false;

function countUp(el, target) {
  if (reduceMotionMatches()) {
    el.textContent = target + ' ms';
    return;
  }
  const t0 = performance.now();
  const dur = 650;
  const step = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    el.textContent = Math.round(target * p) + ' ms';
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initPipeline() {
  if (pipelineReady) return;
  const stages = doc.querySelectorAll('.pipe-stage');
  const metric = doc.querySelector('.pipe-metric');
  if (!stages.length) return;
  pipelineReady = true;

  const run = () => {
    if (reduceMotionMatches()) {
      lightAll();
      if (metric) metric.textContent = '173 ms';
      return;
    }
    stages.forEach((s) => s.classList.remove('is-lit'));
    stages.forEach((s, i) => {
      setTimeout(() => s.classList.add('is-lit'), 110 * i);
    });
    if (metric) {
      setTimeout(() => countUp(metric, 173), stages.length * 110);
    }
  };

  const btn = doc.querySelector('.run-btn');
  if (btn) btn.addEventListener('click', run);

  // one-time preview when the set-piece scrolls into view
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          run();
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    const setpiece = doc.querySelector('.setpiece');
    if (setpiece) obs.observe(setpiece);
  } else {
    run();
  }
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
    initPipeline();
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
  const dot = doc.querySelector('.cursor');
  const ring = doc.querySelector('.cursor-ring');
  if (!dot || !ring || reduceMotionMatches()) return;
  if (window.matchMedia('(pointer: coarse)').matches) return;
  let mx = -100, my = -100, rx = -100, ry = -100;
  window.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.transform = 'translate(' + mx + 'px,' + my + 'px) translate(-50%,-50%)';
  }, { passive: true });
  const loop = () => {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px) translate(-50%,-50%)';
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

initClock();
initCursor();
initHeroTyping();

export { initReveal, initSeasonTicker, initPitchDrift, initPipeline };
