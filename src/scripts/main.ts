/* Christmas in Finland — interactions. Vanilla TypeScript, no dependencies. */

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ------------------------------------------------------------------
 * 1. Narration: one shared audio element, availability check, queue
 * ------------------------------------------------------------------ */
const voices = $$<HTMLElement>('.voice');
const available = new Map<number, boolean>();
const audio = new Audio();
audio.preload = 'none';
let current: HTMLElement | null = null;
let queue: HTMLElement[] = [];

const player = $('[data-player]')!;
const pName = $('[data-player-name]')!;
const pWhere = $('[data-player-where]')!;
const pMark = $('[data-player-mark]')!;
const pProg = $<HTMLElement>('[data-player-progress]')!;
const pToggle = $('[data-player-toggle-label]')!;
const pNext = $<HTMLButtonElement>('[data-player-next]')!;

const chapterTitle = (id: string) => $(`#${id}-title`)?.textContent ?? '';

function setPlaying(v: HTMLElement | null, playing: boolean) {
  voices.forEach((x) => x.classList.remove('is-playing'));
  if (v && playing) v.classList.add('is-playing');
}

function play(v: HTMLElement) {
  const n = Number(v.dataset.line);
  if (available.get(n) === false) {
    const d = $<HTMLDetailsElement>('details', v)!;
    d.open = true;
    $('summary', v)!.focus();
    return;
  }
  if (current === v && !audio.paused) { audio.pause(); return; }
  if (current !== v) {
    current = v;
    audio.src = v.dataset.src!;
  }
  audio.play().catch(() => {
    available.set(n, false);
    v.classList.add('is-missing');
  });
  const mark = $('.mark', v)!.cloneNode(true) as HTMLElement;
  pMark.replaceChildren(mark);
  pName.textContent = v.dataset.name!;
  pWhere.textContent = `${chapterTitle(v.dataset.chapter!)} · line ${n}`;
  player.hidden = false;
  pNext.hidden = queue.length === 0;
}

audio.addEventListener('play', () => { setPlaying(current, true); pToggle.textContent = 'Pause'; });
audio.addEventListener('pause', () => { setPlaying(current, false); pToggle.textContent = 'Play'; });
audio.addEventListener('timeupdate', () => {
  pProg.style.width = audio.duration ? `${(audio.currentTime / audio.duration) * 100}%` : '0';
});
audio.addEventListener('ended', () => {
  setPlaying(current, false);
  const next = queue.shift();
  if (next) play(next); else { pToggle.textContent = 'Play'; pNext.hidden = true; }
});

voices.forEach((v) => {
  available.set(Number(v.dataset.line), v.dataset.hasAudio === 'true');
  $('[data-play]', v)!.addEventListener('click', () => { queue = []; play(v); });
});

$('[data-player-toggle]')!.addEventListener('click', () => {
  if (!current) return;
  if (audio.paused) audio.play().catch(() => {}); else audio.pause();
});
pNext.addEventListener('click', () => { const next = queue.shift(); if (next) play(next); });
$('[data-player-close]')!.addEventListener('click', () => {
  audio.pause(); queue = []; player.hidden = true; setPlaying(null, false);
});

$$<HTMLButtonElement>('[data-play-chapter]').forEach((b) => {
  b.addEventListener('click', () => {
    const list = voices.filter((v) => v.dataset.chapter === b.dataset.playChapter && available.get(Number(v.dataset.line)));
    if (!list.length) {
      b.classList.add('is-empty');
      b.lastElementChild!.textContent = 'no recordings yet';
      return;
    }
    list.sort((a, c) => Number(a.dataset.line) - Number(c.dataset.line));
    queue = list.slice(1);
    current = null;
    play(list[0]);
  });
});

updateRoster();
function updateRoster() {
  const by = new Map<string, { ok: number; all: number }>();
  voices.forEach((v) => {
    const id = v.dataset.speaker!, n = Number(v.dataset.line);
    if (!available.has(n)) return;
    const e = by.get(id) ?? { ok: 0, all: 0 };
    e.all += 1; if (available.get(n)) e.ok += 1;
    by.set(id, e);
  });
  by.forEach((e, id) => {
    const el = $(`[data-roster-status="${id}"]`);
    if (el) el.textContent = `recordings: ${e.ok} of 4 added`;
  });
}

/* ------------------------------------------------------------------
 * 2. Tabs (timeline, traditions): roving tabindex + arrow keys
 * ------------------------------------------------------------------ */
$$('[data-tabs]').forEach((root) => {
  const tabs = $$<HTMLButtonElement>('[role="tab"]', root);
  const vertical = root.hasAttribute('data-tabs-vertical');
  const select = (t: HTMLButtonElement, focus = true) => {
    tabs.forEach((x) => {
      const on = x === t;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(x.getAttribute('aria-controls')!);
      if (panel) panel.hidden = !on;
    });
    if (focus) t.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t, false));
    t.addEventListener('keydown', (e) => {
      const keys = vertical ? ['ArrowUp', 'ArrowDown'] : ['ArrowLeft', 'ArrowRight'];
      let j = -1;
      if (e.key === keys[0]) j = (i - 1 + tabs.length) % tabs.length;
      if (e.key === keys[1]) j = (i + 1) % tabs.length;
      if (e.key === 'Home') j = 0;
      if (e.key === 'End') j = tabs.length - 1;
      if (j >= 0) { e.preventDefault(); select(tabs[j]); }
    });
  });
});

/* ------------------------------------------------------------------
 * 3. Single-choice pickers (dishes, map pins)
 * ------------------------------------------------------------------ */
function picker(btnAttr: string, cardAttr: string) {
  const btns = $$<HTMLButtonElement>(`[${btnAttr}]`);
  btns.forEach((b) => b.addEventListener('click', () => {
    const id = b.getAttribute(btnAttr)!;
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $$(`[${cardAttr}]`).forEach((c) => { c.hidden = c.getAttribute(cardAttr) !== id; });
  }));
}
picker('data-dish', 'data-dish-card');
picker('data-pin', 'data-pin-card');

/* ------------------------------------------------------------------
 * 4. Find the almond
 * ------------------------------------------------------------------ */
const almond = $('[data-almond]');
if (almond) {
  const bowls = $$<HTMLButtonElement>('[data-bowl]', almond);
  const result = $('[data-almond-result]', almond)!;
  const reset = $<HTMLButtonElement>('[data-almond-reset]', almond)!;
  let winner = 1 + Math.floor(Math.random() * 3);
  bowls.forEach((b) => b.addEventListener('click', () => {
    if (almond.classList.contains('is-done')) return;
    const n = Number(b.dataset.bowl);
    almond.classList.add('is-done');
    bowls.forEach((x) => { x.disabled = true; x.classList.toggle('has-almond', Number(x.dataset.bowl) === winner); });
    b.classList.add('is-chosen');
    result.textContent = n === winner
      ? 'You found the almond! Good luck for the new year — and the first gift is yours.'
      : `No almond in this bowl. It was in bowl ${winner}. Maybe next Christmas!`;
    reset.hidden = false;
  }));
  reset.addEventListener('click', () => {
    winner = 1 + Math.floor(Math.random() * 3);
    almond.classList.remove('is-done');
    bowls.forEach((x) => { x.disabled = false; x.classList.remove('has-almond', 'is-chosen'); });
    result.textContent = ''; reset.hidden = true; bowls[0].focus();
  });
}

/* ------------------------------------------------------------------
 * 5. Daylight dial
 * ------------------------------------------------------------------ */
const dial = $('[data-dial]');
if (dial) $$<HTMLButtonElement>('[data-dial-set]', dial).forEach((b, _, all) => b.addEventListener('click', () => {
  dial.dataset.place = b.dataset.dialSet;
  all.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
}));

/* ------------------------------------------------------------------
 * 6. Christmas Eve sky follows the scroll
 * ------------------------------------------------------------------ */
const sky = $('[data-sky]');
const skyLabel = $('[data-sky-label]');
const steps = $$('[data-step]');
if (sky && steps.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      sky.dataset.sky = el.dataset.step;
      if (skyLabel) skyLabel.textContent = el.dataset.time ?? '';
      steps.forEach((s) => s.classList.toggle('is-active', s === el));
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  steps.forEach((s) => io.observe(s));
}

/* ------------------------------------------------------------------
 * 7. Chapter lights (progress) + menu
 * ------------------------------------------------------------------ */
const lightLinks = $$<HTMLAnchorElement>('[data-light]');
const visited = new Set<string>();
const chapterIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const id = e.target.id;
    visited.add(id);
    lightLinks.forEach((a) => {
      const cid = a.dataset.light!;
      a.classList.toggle('is-lit', visited.has(cid));
      if (cid === id) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });
$$('[data-chapter]').forEach((s) => chapterIO.observe(s));

const menu = $<HTMLDialogElement>('#menu')!;
$('[data-menu-open]')!.addEventListener('click', () => menu.showModal());
$('[data-menu-close]')!.addEventListener('click', () => menu.close());
menu.addEventListener('click', (e) => { if (e.target === menu) menu.close(); });
$$('[data-menu-link]', menu).forEach((a) => a.addEventListener('click', () => menu.close()));

/* ------------------------------------------------------------------
 * 8. Candles for each voice
 * ------------------------------------------------------------------ */
const vigil = $('[data-vigil]');
if (vigil) {
  const candles = $$<HTMLButtonElement>('[data-candle]', vigil);
  const end = $('[data-vigil-end]', vigil)!;
  const check = () => {
    if (candles.every((c) => c.getAttribute('aria-pressed') === 'true') && end.hidden) {
      end.hidden = false;
      vigil.classList.add('is-complete');
    }
  };
  const light = (c: HTMLButtonElement) => {
    c.setAttribute('aria-pressed', 'true');
    $('[data-candle-state]', c)!.textContent = ', lit';
  };
  candles.forEach((c) => c.addEventListener('click', () => { light(c); check(); }));
  $('[data-candle-all]', vigil)!.addEventListener('click', () => {
    candles.forEach((c, i) => setTimeout(() => { light(c); if (i === candles.length - 1) check(); }, reduceMotion.matches ? 0 : i * 220));
  });
}

/* ------------------------------------------------------------------
 * 9. Snowfall (off with reduced motion; toggle in the top bar)
 * ------------------------------------------------------------------ */
const canvas = $<HTMLCanvasElement>('[data-snow]')!;
const ctx = canvas.getContext('2d')!;
const snowBtn = $<HTMLButtonElement>('[data-snow-toggle]')!;
const snowLabel = $('[data-snow-label]')!;
let flakes: { x: number; y: number; r: number; s: number; w: number }[] = [];
let snowOn = !reduceMotion.matches;
let raf = 0;

function sizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = Math.round(Math.min(innerWidth, 1600) / 14);
  flakes = Array.from({ length: count }, () => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    r: 0.6 + Math.random() * 1.9, s: 0.25 + Math.random() * 0.7, w: Math.random() * Math.PI * 2,
  }));
}
function tick() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  ctx.fillStyle = 'rgba(235,242,250,0.8)';
  for (const f of flakes) {
    f.y += f.s; f.w += 0.01; f.x += Math.sin(f.w) * 0.3;
    if (f.y > innerHeight + 4) { f.y = -4; f.x = Math.random() * innerWidth; }
    ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
  }
  raf = requestAnimationFrame(tick);
}
function setSnow(on: boolean) {
  snowOn = on;
  snowBtn.setAttribute('aria-pressed', String(on));
  snowLabel.textContent = on ? 'Snow on' : 'Snow off';
  cancelAnimationFrame(raf);
  if (on) { canvas.hidden = false; tick(); } else { ctx.clearRect(0, 0, innerWidth, innerHeight); canvas.hidden = true; }
}
sizeCanvas();
addEventListener('resize', sizeCanvas);
snowBtn.addEventListener('click', () => setSnow(!snowOn));
reduceMotion.addEventListener('change', (e) => { if (e.matches) setSnow(false); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) cancelAnimationFrame(raf); else if (snowOn) { cancelAnimationFrame(raf); tick(); }
});
setSnow(snowOn);

/* ------------------------------------------------------------------
 * 10. Reveal on scroll (skipped with reduced motion)
 * ------------------------------------------------------------------ */
if (!reduceMotion.matches && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('can-reveal');
  const rio = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); rio.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px' });
  $$('.chead, .lede, .reveal').forEach((el) => rio.observe(el));
}
