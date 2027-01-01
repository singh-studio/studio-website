/* Homepage only: the portrait move, the statement, the thirteen screens, the work video and the touch screen snapping. */
(() => {
const root = document.documentElement, $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const motion = root.classList.contains('motion');
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const span = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };
const easeOut = t => 1 - Math.pow(1 - t, 3);
const inOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const isPhone = () => matchMedia('(max-width:760px),(max-aspect-ratio:4/5)').matches;
const docTop = el => { let t = 0; for (; el; el = el.offsetParent) t += el.offsetTop; return t; };

const top_ = $('#nav'), hero = $('.hero'), say = $('.say'), stick = $('.say-stick'), sayIn = $('.say-in'), line = $('.statement'),
  room = $('.cam-room'), krisCam = $('.cam-kris'), name = $('.cam-name'), intro = $('.intro'),
  skills = $('.skills'), panels = $$('.skill'), after = $('.work');
const filmAt = panels.findIndex(p => p.id === 'film');
skills.style.setProperty('--n', panels.length);
let W = 0, H = 0, hdr = 74, phone = false, move = false, snapping = false, T = 0, sayTop = 0, hold = 0, first = 0, restAt = Infinity;

/* ---------- words ---------- */
if (motion) line.innerHTML = line.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(' ');
const spans = $$('span', line);

/* ---------- one frame: the portrait move, the words, the footer's small rise ---------- */
const rises = $$('[data-rise]'), born = new Map();
let sy = scrollY, vy = 0, last = 0, raf = 0;
/* the reveal trails the scroll like a critically damped spring with a top speed, so a hard flick never races.
   It is never more than one panel behind */
const PULL = 19, TOP = 2.1;
function follow(y, dt) {
  const unit = stuck() ? panels[0].offsetHeight : H || innerHeight;
  if (Math.abs(y - sy) > unit * 1.02) sy = y - Math.sign(y - sy) * unit;
  const x = sy - y, c = vy + PULL * x, e = Math.exp(-PULL * dt), max = TOP * unit * dt;
  let nx = (x + c * dt) * e; vy = (vy - c * PULL * dt) * e;
  if (Math.abs(nx - x) > max) { vy = Math.sign(nx - x) * TOP * unit; nx = x + Math.sign(nx - x) * max; }
  sy = y + nx;
  if (Math.abs(nx) < .5 && Math.abs(vy) < 12) { sy = y; vy = 0; }
}
/* the stage: each panel rises over the one before */
function deck() {
  if (!stuck()) return;
  const ph = panels[0].offsetHeight, p = clamp((sy - first) / ph, 0, panels.length - 1);
  panels.forEach((el, i) => {
    const ty = Math.round(clamp(i - p) * ph * 2) / 2;
    /* eight full screens held at once made Safari reload the page for using too much memory. It lets go of the ones
       well off to the side, and they can still be tabbed to and read aloud */
    const far = Math.abs(i - p) >= 1.5;
    if (el._ty !== ty || el._far !== far) { el._ty = ty; el._far = far; el.style.transform = `translate3d(${far ? '-300%' : 0},${ty}px,0)`; }
    el.style.pointerEvents = i < Math.floor(p + .001) ? 'none' : '';
    if (i > 2 && !el._here && p > i - .5) { el._here = true; el.classList.add('here'); }
  });
  if (shade) turn.style.setProperty('--my', (shade.y + panels[2]._ty).toFixed(1) + 'px');
  turnTo(clamp((sy - first) / ph, -1, panels.length - 1), ph);
  if (Math.abs(p - 2) < .004 && sy - first > ph) lampOn();
}
function undeck() { panels.forEach(el => { el._ty = undefined; el.style.transform = el.style.pointerEvents = ''; }); }

/* ---------- the product's name arrives, and turns into the next, between the website screens ---------- */
const COLOURS = ['#141210', '#fff', '#fff'];
const turn = $('.deck').appendChild(document.createElement('div'));
turn.className = 'turn'; turn.setAttribute('aria-hidden', 'true');
let shade = null, layers = [], line_ = 0, wordTop = 0, kickTop = 0, kickH = 0, turned = '';
/* every letter is placed where the browser set it in the plain name, so nothing shifts */
function buildTurn() {
  turn.textContent = ''; turned = ''; layers = [];
  if (!stuck()) return;
  const names = panels.slice(0, 3).map(p => $('h3.word', p)), kicker = $('.kicker', panels[0]), box = kicker.parentElement;
  const sizes = names.map(h => parseFloat(getComputedStyle(h).fontSize));
  line_ = Math.max(...names.map(h => h.offsetHeight)); wordTop = box.offsetTop + names[0].offsetTop;
  kickTop = box.offsetTop + kicker.offsetTop; kickH = kicker.offsetHeight;
  const set = names.map(h => {
    const text = h.firstChild, at = h.getBoundingClientRect(), range = document.createRange();
    return [...text.data].map((c, i) => { range.setStart(text, i); range.setEnd(text, i + 1); return { c, x: range.getBoundingClientRect().left - at.left }; });
  });
  const left = box.offsetLeft + names[0].offsetLeft;
  layers = [0, 1].map(() => {
    const word = turn.appendChild(document.createElement('div')), kick = turn.appendChild(document.createElement('div'));
    word.className = 't-name'; kick.className = 't-kick';
    Object.assign(word.style, { left: left + 'px', top: wordTop + 'px', width: Math.max(...names.map(h => h.offsetWidth)) + 'px', height: line_ + 'px', lineHeight: line_ + 'px', fontSize: sizes[0] + 'px' });
    Object.assign(kick.style, { left: box.offsetLeft + kicker.offsetLeft + 'px', top: kickTop + 'px', height: kickH + 'px', fontSize: getComputedStyle(kicker).fontSize });
    kick.textContent = kicker.textContent;
    const letters = set.map((w, g) => w.map(({ c, x }) => {
      const l = word.appendChild(document.createElement('i')); l.textContent = c; l._x = x; l.style.fontSize = sizes[g] + 'px'; if (g === 2) l.className = 'by-lamp'; return l;
    }));
    return { word, kick, letters };
  });
}
/* letters rise into the line one after another and the last name's leave above it. Everything is drawn twice, cut
   where the rising screen's edge is, so each part is in the colour that suits what's behind */
function turnTo(p, ph) {
  if (!layers.length) return;
  const from = p < 0 ? -1 : Math.min(1, Math.floor(p)), to = from + 1, f = clamp(p - from);
  const key = from + ':' + f.toFixed(4);
  if (key === turned) return; turned = key;
  const t = from < 0 ? clamp((f - .3) / .7) : clamp((f - .2) / .78);
  const edge = from < 0 ? 1e6 : clamp(to - p) * ph;
  layers.forEach(({ word, kick, letters }, layer) => {
    const colour = COLOURS[layer ? to : Math.max(0, from)];
    const cut = (top, h) => { const c = clamp(edge - top, 0, h); return layer ? `inset(${c}px -.3em 0 -.3em)` : `inset(0 -.3em ${h - c}px -.3em)`; };
    word.style.color = kick.style.color = colour;
    word.style.clipPath = cut(wordTop, line_); kick.style.clipPath = cut(kickTop, kickH);
    letters.forEach((group, g) => {
      const n = group.length, lag = .4 / (n - 1);
      /* the old name leads, so the two are less on top of one another */
      group.forEach((l, i) => {
        const k = inOut(clamp((t - (g === to && from >= 0 ? .25 : 0) - i * lag) / (from < 0 ? .6 : .35)));
        const y = g === to ? (1 - k) * line_ : g === from ? -k * line_ : line_;
        l.style.visibility = (g === to && k > 0) || (g === from && k < 1) ? '' : 'hidden';
        l.style.transform = `translate3d(${l._x}px,${y.toFixed(1)}px,0)`;
      });
    });
  });
}
/* iPhone Safari: the page shows below the studio, behind its bar. A sheet of the floor's own colour lies there and
   fades with the studio, which is taken away once it can't be seen */
const finger = matchMedia('(hover:none) and (pointer:coarse)').matches, pin = $('.pin'), ground = document.createElement('i');
ground.className = 'ground'; ground.setAttribute('aria-hidden', 'true'); hero.prepend(ground);
let lampOn = () => {};
function frame(now, snap) {
  const y = scrollY, dt = Math.min(64, now - last || 16); last = now;
  if (snap || !motion) { sy = y; vy = 0; } else follow(y, dt / 1000);
  let busy = sy !== y || vy !== 0;
  top_.classList.toggle('solid', y > (move ? 8 : 30));
  if (!motion) return false;
  deck();

  rises.forEach(e => {
    if (!born.has(e)) { const r = e.getBoundingClientRect(); if (r.top < H * .94) born.set(e, r.bottom < 0 ? -1e9 : now); else return; }
    const t = clamp((now - born.get(e)) / 500);
    if (e._in !== t) { e._in = t; e.style.setProperty('--in', easeOut(t).toFixed(3)); }
    if (t < 1) busy = true;
  });

  if (move) {
    const p = clamp(sy / T);
    const push = span(p, 0, .5), go = span(p, .24, .84), up = span(p, .06, .48), out = span(p, .02, .22);
    const k = 1 + .14 * push + .14 * go, dx = go * W * (phone ? 1.15 : .8);
    krisCam.style.transform = `translate3d(${dx}px,0,0) scale(${k})`;
    /* gone by the time the page moves on, however far behind a hard flick has left the move */
    const lit = Math.min(1 - span(p, .54, .88), 1 - span((y - T) / (hold || 1), .2, .8));
    room.style.opacity = ground.style.opacity = lit;
    pin.style.visibility = lit > 0 ? '' : 'hidden'; pin.style.position = lit > 0 ? '' : 'absolute';
    name.style.transform = `translate3d(0,${-up * H * .95}px,0)`;
    /* the words sit below and beside him, so they leave downward and never cross his face. On a phone there is no
       room below, so they fade where they are */
    intro.style.transform = `translate3d(0,${out * (finger ? 8 : H * .34)}px,0)`;
    intro.style.opacity = 1 - (finger ? span(out, 0, .7) : out);
    intro.style.visibility = out >= 1 ? 'hidden' : '';
    const arrive = span(p, .28, .92);
    sayIn.style.transform = `translate3d(${-(1 - arrive) * W}px,0,0)`;
  }

  /* the words light one by one with the scroll, while the sentence holds still */
  const n = spans.length;
  /* and are all lit before the sentence has gone far, however fast the flick */
  const q = hold ? Math.max(clamp((sy - sayTop) / (hold * .85)), clamp((y - sayTop - hold * .85) / (H * .3))) : clamp((H * .86 - line.getBoundingClientRect().top) / (H * .6));
  spans.forEach((w, i) => { w.style.opacity = (.3 + .7 * clamp(q * (n + 3) - i, 0, 3) / 3).toFixed(3); });
  return busy;
}
function loop(t) { raf = 0; if (frame(t, false)) kick(); }
function kick() { if (!raf && !window.__stepping) raf = requestAnimationFrame(loop); }

/* ---------- reset, fit, measure ---------- */
/* a panel of text takes the largest size that fits its box */
function sizePages() {
  $$('.page', skills).forEach(page => {
    page.classList.remove('sized', 'trim', 'tight');
    if (!motion || !root.classList.contains('snap')) return;
    const fits = () => page.scrollHeight <= page.clientHeight + 1 && page.scrollWidth <= page.clientWidth + 1;
    const narrow = isPhone(), w = page.clientWidth, vw = innerWidth, vh = innerHeight;
    const set = (text, head) => { page.style.setProperty('--tc', text + 'px'); page.style.setProperty('--th', head + 'px'); page.style.setProperty('--tn', head + 'px'); return fits(); };
    page.classList.add('sized');
    if (page.classList.contains('offers')) {
      /* names big, lines small: smaller type, then closer rows, and only then the lines go */
      const top = narrow ? (w < 560 ? Math.min(34, w * .095) : Math.min(52, w * .075)) : Math.min(58, vw * .036, vh * .065);
      for (const [tight, trim] of [[false, false], [true, false], [true, true]]) {
        page.classList.toggle('tight', tight); page.classList.toggle('trim', trim);
        for (let n = Math.max(20, top); n >= (tight ? 18 : 22); n -= 1) if (set(Math.round(clamp(n * .6, 16, narrow && w < 560 ? 18 : 24) * 2) / 2, n)) return;
      }
      return;
    }
    for (const trim of [false, true]) {
      page.classList.toggle('trim', trim);
      const top = narrow ? 19 : Math.min(26, vw * .016, vh * .03);
      for (let c = Math.max(16, top); c >= 16; c -= .5) if (set(c, narrow ? Math.min(c * 2.9, w * .128) : Math.min(c * 3.4, vw * .06, vh * .1))) return;
    }
  });
}
/* the big words share one size; a long one is brought down until it fits */
function sizeWords() {
  $$('.wordbox>*:not(.kicker)', skills).forEach(w => {
    w.style.fontSize = '';
    const box = w.parentElement.parentElement, cs = getComputedStyle(box);
    const room_ = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    if (w.offsetWidth > room_) w.style.fontSize = Math.floor(parseFloat(getComputedStyle(w).fontSize) * room_ / w.offsetWidth) + 'px';
  });
  const names = $$('h3.word', skills), least = Math.min(...names.map(w => parseFloat(getComputedStyle(w).fontSize)));
  names.forEach(w => { w.style.fontSize = least + 'px'; w.style.lineHeight = ''; });
  /* phones: Experience runs the full measure, on the same line as the others */
  const last = names[2], room_ = $('.w-exp .sk-copy').offsetWidth;
  if (isPhone() && last.offsetWidth < room_) { last.style.fontSize = Math.floor(least * Math.min(1.14, room_ / last.offsetWidth) * 10) / 10 + 'px'; last.style.lineHeight = least * 1.2 + 'px'; }
}
/* the wall is cut part way down a row, never a sliver of one */
function trimWall() {
  const wall = $('.wall'), inner = $('.wall-in'), img = $('img', inner);
  inner.style.top = '';
  const gap = parseFloat(getComputedStyle(inner).columnGap) || 0, row = img.offsetWidth * 10 / 16 + gap;
  const top = parseFloat(getComputedStyle(inner).top), left = (wall.clientHeight - top) % row;
  if (left < row * .4) inner.style.top = top - (row * .4 - left) + 'px';
}
/* the dancer: whole and clear of the words at any shape, with her studio carried on as gradients
   sampled down the left and right edges of the photograph */
const EDGE_L = '1a1613 1c1814 1d1916 1e1a16 1e1a17 1e1a17 1f1b18 201c19 211d1a 221e1b 221d1a 231e1b 241e1b 241e1b 241f1c 231e1b 231e1b 221e1b 211d1a 201c19 1e1a17 1d1915 1a1613 16120f 14100d 16120f 3d3535 5f5656 6d6261 766a68 807070 7c6765 473331 3f2827 654342 764f4d 906360 8b5c5a 845e5c 7d5f5d'.split(' ');
const EDGE_R = '201816 221a18 241b1a 261d1a 281d1b 291e1b 291e1b 2a1f1b 2a1f1c 2a1f1b 2b201b 2b211b 2c211c 2c211c 2c211b 2c211b 2b201b 291f1b 281d1a 271c19 251b19 211917 1e1712 1a110e 180f0c 18100c 2e2624 635856 80716f 94837f a69693 b19e9b bb9d9b c09692 c4928e c88f8a c39993 bc9e98 b49c96 a8938c'.split(' ');
function placeDancer() {
  const panel = $('.w-sig'), stage = $('.stage', panel), frame_ = $('.frame', stage), copy = $('.sk-copy', panel), button = $('.cta-wrap', panel), box = $('.wordbox', panel);
  const w = panel.clientWidth, h = panel.clientHeight, tall = isPhone();
  /* head .357, feet .89, hand to hand .38 to .83 of the photograph, which is 3 by 4 */
  const top0 = tall ? copy.offsetTop + copy.offsetHeight + 12 : box.offsetTop + box.offsetHeight + 8;
  const foot = tall ? button.offsetTop - 8 : h - 32;
  const left0 = tall ? 0 : copy.offsetLeft + copy.offsetWidth + 24;
  const ih = Math.max(120, Math.min((foot - top0) / .533, (w - left0 - 12) / .36, h * 1.3)), iw = ih * .75;
  const cx = tall ? w * .5 : Math.min(Math.max(w * .72, left0 + .14 * iw), w - .3 * iw);
  const x = cx - (tall ? .56 : .52) * iw, y = foot - .89 * ih;
  stage.classList.add('placed');
  Object.assign(frame_.style, { left: x + 'px', top: y + 'px', width: iw + 'px', height: ih + 'px' });
  const fade = c => `linear-gradient(${c.map((v, i) => `#${v} ${(y + (i + .5) / c.length * ih).toFixed(1)}px`).join(',')})`;
  const [l, r] = $$('.ground', stage), m = `linear-gradient(90deg,transparent ${x + iw * .2}px,#000 ${x + iw * .9}px)`;
  l.style.background = fade(EDGE_L); r.style.background = fade(EDGE_R); r.style.maskImage = r.style.webkitMaskImage = m;
}
/* phones: the lamp stands in front of its name. The shade starts a little above the foot of the letters and the
   lamp is as big as the room above the words allows. lamp-shade.svg is the shade's outline in the same photograph */
function placeLamp() {
  const panel = $('.w-exp'), box = $('.lamp', panel), word = $('h3.word', panel), copy = $('.sk-copy', panel);
  shade = null;
  const on = isPhone() && stuck();
  box.classList.toggle('placed', on); turn.classList.toggle('behind', on);
  if (!on) return;
  const w = panel.clientWidth, size = parseFloat(getComputedStyle(word).fontSize);
  const top = word.parentElement.offsetTop + word.offsetTop + size * (.965 - .23);
  const k = w * .93 / 587;
  box.classList.toggle('cut', top + 655 * k > copy.offsetTop + 10);
  shade = { x: w / 2 - 451 * k, y: Math.min(0, top - 246 * k) };
  [box, turn].forEach(e => Object.entries({ '--lx': shade.x, '--ly': shade.y, '--lw': 900 * k, '--lh': 1500 * k }).forEach(([n, v]) => e.style.setProperty(n, v.toFixed(1) + 'px')));
}
/* sticky panels, only when every panel holds all of its content at this size */
function fit() {
  undeck();
  root.classList.toggle('snap', motion);
  sizeWords(); sizePages();
  if (motion && !panels.every(p => p.scrollHeight <= p.clientHeight + 1 && p.scrollWidth <= p.clientWidth + 1 &&
      $$('.page', p).every(g => g.scrollHeight <= g.clientHeight + 1))) { root.classList.remove('snap'); sizeWords(); sizePages(); }
  trimWall();
  placeDancer();
  placeLamp();
  buildTurn();
}
/* Safari can report the small viewport late, after the first measure: size the cards again when their boxes change */
const repage = new ResizeObserver(() => requestAnimationFrame(sizePages));
$$('.sk-pic.type', skills).forEach(e => repage.observe(e));
/* Safari sometimes hands a page the whole screen as 100svh. The small viewport can never be taller than the
   window, so when it claims to be, both units are taken from the window instead, with room to spare for the
   address bar: content stays 40px clear of the bottom, and the panel runs 60px past it. */
const probe = document.body.appendChild(document.createElement('div'));
probe.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:100svh;visibility:hidden;pointer-events:none';
function units() {
  const bad = probe.offsetHeight > innerHeight + 1, v = bad ? innerHeight - 40 + 'px' : '';
  if (root.style.getPropertyValue('--svh') === v) return false;
  if (bad) { root.style.setProperty('--svh', v); root.style.setProperty('--lvh', innerHeight + 60 + 'px'); }
  else { root.style.removeProperty('--svh'); root.style.removeProperty('--lvh'); }
  return true;
}

/* ---------- where each panel starts ---------- */
const stuck = () => root.classList.contains('snap');
const panelTop = i => stuck() ? docTop(skills) - hdr + i * panels[0].offsetHeight : docTop(panels[i]) - hdr;
const panelFor = hash => panels.findIndex(p => p.id && '#' + p.id === hash);
/* a jump goes straight there, without riffling through the panels between */
function settle() { sy = scrollY; vy = 0; frame(performance.now(), true); }
function jump(y) { loosen(y); scrollTo({ top: y, behavior: 'instant' }); settle(); }
function goPanel(i) { jump(panelTop(i)); }
/* a sticky panel can't be found by the browser once it has stuck, so its links are placed by hand */
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'), i = a ? panelFor(a.getAttribute('href')) : -1;
  if (e.metaKey || e.ctrlKey || e.shiftKey) return;
  if (i < 0) {
    /* a jump elsewhere on the page: snapping comes off first, or Safari sends it to the nearest stop */
    const to = a && a.getAttribute('href').length > 1 && document.getElementById(a.getAttribute('href').slice(1));
    if (!to) return;
    loosen(docTop(to));
    /* if the way there crosses the stage, go straight there */
    const end = first + (panels.length - 1) * panels[0].offsetHeight;
    if (stuck() && Math.min(scrollY, docTop(to)) < end && Math.max(scrollY, docTop(to)) > first) {
      e.preventDefault(); history.pushState(null, '', a.getAttribute('href'));
      if (!to.matches('a,button,input,select,textarea,[tabindex]')) to.tabIndex = -1;
      to.focus({ preventScroll: true }); to.scrollIntoView({ behavior: 'instant' }); settle();
    }
    return;
  }
  e.preventDefault();
  history.pushState(null, '', a.getAttribute('href'));
  panels[i].tabIndex = -1; panels[i].focus({ preventScroll: true });
  goPanel(i);
});
addEventListener('hashchange', () => { const i = panelFor(location.hash); if (i >= 0) goPanel(i); });

let touched = false;
addEventListener('touchstart', () => { touched = true; }, { passive: true, once: true });
/* a link straight to a section: land on it again after the sizes move, unless the visitor has already moved */
function land() {
  if (touched || !location.hash) return;
  const i = panelFor(location.hash);
  if (i >= 0) { goPanel(i); return; }
  const to = document.getElementById(location.hash.slice(1));
  if (to) { loosen(docTop(to)); to.scrollIntoView({ behavior: 'instant' }); settle(); }
}
/* Safari returns to the last stop when anything below it moves, and sends a jump to a section to the nearest stop, so
   snapping is switched off once well inside the free areas above and below the panels */
function loosen(y) { root.classList.toggle('free', snapping && (y > restAt + 8 || y < first - 8)); }
new ResizeObserver(() => requestAnimationFrame(() => {
  if (units()) layout();
  land(); sy = scrollY; kick();
})).observe(probe);
function layout() {
  if (units()) requestAnimationFrame(land);
  W = root.clientWidth; H = innerHeight; phone = isPhone();
  root.style.removeProperty('--hdr'); hdr = top_.offsetHeight; root.style.setProperty('--hdr', hdr + 'px');
  move = motion && H >= 560;
  root.classList.toggle('move', move);
  [room, krisCam, name, intro, sayIn].forEach(e => { e.style.cssText = ''; });
  pin.style.cssText = ground.style.cssText = '';
  /* the sentence holds only where all of it fits the screen */
  say.classList.toggle('hold', motion && (move || sayIn.offsetHeight <= H - hdr - 20));
  T = H * .75;                                    /* the length of the move; the rest of the opening is the sentence */
  snapping = false; root.classList.remove('snapping');
  fit();
  /* snapping: touch screens only, and only when every panel holds its content at this size */
  snapping = touch.matches && root.classList.contains('snap') && (window.visualViewport?.scale || 1) <= 1.01 &&
    parseFloat(getComputedStyle(root).fontSize) <= 18;
  root.classList.toggle('snapping', snapping);
  stops();
}
/* ---------- the stops: one marker for each panel, plus a tall one above and below so the rest scrolls freely ---------- */
function stops() {
  hold = say.classList.contains('hold') ? say.offsetHeight - stick.offsetHeight - (move ? T : 0) : 0;
  sayTop = move ? T : docTop(say);
  first = panelTop(0);
  restAt = snapping ? docTop(after) - hdr : Infinity; loosen(scrollY); kick();
  let at = [];
  if (snapping) {
    at.push([0, first]);                                     /* above: ends where the first panel begins */
    panels.forEach((_, i) => at.push([panelTop(i), 1]));
    at.push([restAt, Math.max(1, document.documentElement.scrollHeight - restAt - hdr)]);
  }
  while (pool.length < at.length) { const e = document.body.appendChild(document.createElement('div')); e.className = 'stop'; e.setAttribute('aria-hidden', 'true'); pool.push(e); }
  pool.forEach((e, i) => {
    e.style.display = i < at.length ? '' : 'none';
    if (i >= at.length) return;
    e.style.top = Math.round(at[i][0] + hdr) + 'px';
    e.style.height = Math.round(at[i][1]) + 'px';
  });
}

const touch = matchMedia('(hover: none) and (pointer: coarse)'), pool = [];
/* what is below can change height (a note opening, the sent screen), and the free area has to follow */
let tall = 0;
new ResizeObserver(() => { const h = document.body.offsetHeight; if (h !== tall) { tall = h; if (W) requestAnimationFrame(stops); } }).observe(document.body);
window.visualViewport?.addEventListener('resize', () => { if (touch.matches && snapping !== (window.visualViewport.scale <= 1.01)) requestAnimationFrame(layout); });

/* keyboard: a link that would otherwise be out of sight is brought into view */
const go = top => scrollTo({ top, behavior: 'instant' });
panels.forEach((p, i) => p.addEventListener('focusin', e => {
  if (stuck() && e.target.matches(':focus-visible')) requestAnimationFrame(() => jump(panelTop(i)));
}));
/* and tabbing back to the opening buttons returns to the top */
intro.addEventListener('focusin', e => { if (move && e.target.matches(':focus-visible')) requestAnimationFrame(() => { $('.pin').scrollTop = 0; go(0); }); });
sayIn.addEventListener('focusin', e => { if (move && e.target.matches(':focus-visible')) requestAnimationFrame(() => go(T + hold)); });

/* ---------- each project's picture settles in once, and is never blank ---------- */
if (motion && 'IntersectionObserver' in window) {
  const arrive = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.remove('wait'); arrive.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.wk-media').forEach(m => { if (!m.closest('.wk-ndcu') && m.getBoundingClientRect().top > innerHeight) { m.classList.add('wait'); arrive.observe(m); } });
}
/* the client's words rise a line at a time, once, and are never left hidden */
{
  const v = $('.voice:not([hidden])'), p = v && $('blockquote p', v);
  if (p && motion && 'IntersectionObserver' in window && v.getBoundingClientRect().top > innerHeight * .7) {
    const text = p.textContent;
    p.innerHTML = text.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
    v.classList.add('wait');
    const go = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      go.disconnect();
      let y = null, l = -1;
      $$('.w', p).forEach(w => { if (w.offsetTop !== y) { y = w.offsetTop; l++; } w.style.setProperty('--l', l); });
      void v.offsetWidth;
      v.classList.remove('wait');
      setTimeout(() => { p.textContent = text; }, 2600);
    }, { rootMargin: '0px 0px -30% 0px' });
    go.observe(p);
    v.addEventListener('focusin', () => v.classList.remove('wait'), { once: true });
  }
}
/* the app's own lettering is fetched only as its screen comes near */
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { e.target.classList.add('near'); o.disconnect(); } }, { rootMargin: '600px' }).observe($('.nk-art'));
/* ---------- the Tino Taonga animation: under five seconds, plays once when it is mostly in view ---------- */
(() => {
  const box = $('.wk-tt .wk-media'), v = box && $('video', box), again = box && $('.wk-again', box);
  if (!v || !motion || navigator.connection?.saveData || !('IntersectionObserver' in window)) return;
  const play = () => { if (!v.src) v.src = matchMedia('(max-width: 800px)').matches ? v.dataset.srcSm : v.dataset.src; again.hidden = true; v.currentTime = 0; v.play().catch(() => { again.hidden = false; }); };
  v.addEventListener('playing', () => box.classList.add('on'));
  v.addEventListener('ended', () => { again.hidden = false; });
  again.addEventListener('click', play);
  const seen = new IntersectionObserver(es => { if (es.some(e => e.intersectionRatio >= .6)) { seen.disconnect(); play(); } }, { threshold: .6 });
  seen.observe(box);
  /* once it is well out of view the recording is let go, which frees its memory. The still and Play again wait there */
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting || !v.src) return;
    v.pause(); v.removeAttribute('src'); v.load(); box.classList.remove('on'); again.hidden = false;
  }, { rootMargin: '300px' }).observe(box);
})();

/* ---------- sound and film ---------- */
const PEAKS = [4,14,9,59,69,64,35,67,23,67,49,59,60,47,50,4,15,58,54,52,39,23,31,43,39,65,62,30,77,71,24,88,76,33,71,47,49,29,53,89,58,43,50,61,39,8,49,58,35,47,53,50,70,28,32,54,74,63,77,38,74,45,41,60,39,81,41,45,72,47,43,74,74,40,25,55,43,58,23,71,22,65,90,80,58,81,76,52,50,33,70,88,87,63,64,73,50,34,72,52,58,38,63,45,73,22,82,74,57,39,35,35,68,72,68,66,67,65,61,47,52,54,11,9,55,82,87,64,73,36,53,56,54,56,34,33,43,49,46,45,69,40,70,17,8,65,41,59,36,78,48,19,29,37,25,31,22,18,65,100,79,53,21,67,86,52,47,80,38,39,67,67,40,74,74,49,61,47,62,61,61,45,70,23,19,37,51,63,66,70,73,52,60,66,29,4,7,4,2,2];
const wave = PEAKS.map((v, i) => `M${i * 4 + 2} ${(20 - v * .19).toFixed(1)}V${(20 + v * .19).toFixed(1)}`).join('');
$$('.wave path').forEach(p => p.setAttribute('d', wave));
function player(link, make) {
  const label = link.textContent; let media;
  link.setAttribute('role', 'button'); link.setAttribute('aria-pressed', 'false');
  const state = playing => { link.setAttribute('aria-pressed', playing); link.textContent = playing ? 'Pause' : label; };
  const toggle = e => {
    e.preventDefault();
    if (!media) { media = make(link.getAttribute('href')); media.addEventListener('play', () => state(true)); ['pause', 'ended'].forEach(t => media.addEventListener(t, () => state(false))); }
    if (media.paused) media.play().catch(() => {}); else media.pause();
  };
  link.addEventListener('click', toggle);
  link.addEventListener('keydown', e => { if (e.key === ' ') toggle(e); });
}
player($('.play-a'), src => {
  const a = new Audio(src), on = $('.wave .w-on');
  a.addEventListener('timeupdate', () => on.style.setProperty('--prog', (a.currentTime / (a.duration || 95.46) * 100).toFixed(2) + '%'));
  return a;
});
/* the film is never cropped. On a phone it opens in the phone's own full-screen player; elsewhere it fills the
   screen it's on, in its own shape, on black */
(() => {
  const link = $('.play-v'), panel = $('#film');
  const still = $('.sk-pic.film img'), tallShape = matchMedia('(max-aspect-ratio:1/1)');
  const describe = () => { still.alt = tallShape.matches ? 'Hands arranging roses, from a film for Joy Florals' : 'A florist beside her flowers in the sun, from a film for Joy Florals'; };
  tallShape.addEventListener('change', describe); describe();
  link.setAttribute('role', 'button');
  let v, shut;
  const close = () => {
    if (!v || v.hidden) return;
    v.pause(); v.hidden = shut.hidden = true; panel.classList.remove('playing');
    if (document.fullscreenElement === v) document.exitFullscreen().catch(() => {});
    if (stuck()) goPanel(filmAt);
    link.focus({ preventScroll: true });
  };
  const open = e => {
    e.preventDefault();
    const small = touch.matches && Math.min(innerWidth, innerHeight) < 600;
    if (!v) {
      v = panel.appendChild(document.createElement('video')); v.className = 'film-player'; v.controls = true; v.src = link.getAttribute('href');
      v.setAttribute('aria-label', 'Joy Florals brand feature film');
      if (!small) v.playsInline = true;
      shut = panel.appendChild(document.createElement('button')); shut.type = 'button'; shut.className = 'film-close'; shut.textContent = 'Close';
      shut.addEventListener('click', close);
      v.addEventListener('ended', () => { if (v.webkitDisplayingFullscreen) v.webkitExitFullscreen(); close(); });
      v.addEventListener('webkitendfullscreen', close);
      v.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) close(); });
      addEventListener('keydown', k => { if (k.key === 'Escape') close(); });
    }
    v.hidden = shut.hidden = false; panel.classList.add('playing');
    if (small && v.requestFullscreen) v.requestFullscreen().catch(() => {});
    v.play().catch(() => {});
  };
  link.addEventListener('click', open);
  link.addEventListener('keydown', e => { if (e.key === ' ') open(e); });
})();

/* a flick from the top that runs out just short of the first screen is carried on to it */
let down = false, going = false, was = scrollY, stopped;
const rested = () => {
  const gap = first - scrollY;
  if (snapping && going && !down && gap > 8 && gap < panels[0].offsetHeight / 3) scrollTo({ top: first, behavior: 'smooth' });
};
addEventListener('touchstart', () => { down = true; }, { passive: true });
['touchend', 'touchcancel'].forEach(n => addEventListener(n, () => { down = false; clearTimeout(stopped); stopped = setTimeout(rested, 180); }, { passive: true }));
addEventListener('scroll', () => { if (scrollY !== was) going = scrollY > was; was = scrollY; clearTimeout(stopped); stopped = setTimeout(rested, 180); }, { passive: true });

addEventListener('scroll', () => { loosen(scrollY); kick(); }, { passive: true });
/* the last screen and the top of the work are each a place to rest. Touch snapping holds most flicks there; this
   finishes the rest, and does the same for wheel, trackpad and keys. Links and scripted jumps are left alone */
/* where the page last came to rest, and whether the visitor has scrolled since. A wheel event can arrive after the
   page has already moved, so the start is the last rest, not the position when the event lands */
let still = scrollY, armed = false, idle;
const wait = () => { clearTimeout(idle); idle = setTimeout(settleAtWork, 180); };
const arm = () => { armed = true; wait(); };
function settleAtWork() {
  if (down) { wait(); return; }
  const start = still, y = scrollY, mine = armed; still = y; armed = false;
  if (!mine || !stuck()) return;
  const top = docTop(after) - hdr, prev = top - panels[0].offsetHeight;
  if (start < prev - 8 || y === start) return;
  let to = null;
  if (start > top + 8) to = y < top - 2 ? top : null;              /* coming back up through the work */
  else if (y <= prev + 8) return;                                  /* left upwards, past the last screen */
  else if (start >= top - 8) to = y < top - 2 ? prev : null;       /* up from the work */
  else if (y > top + 2) to = top;                                  /* overshot from the last screen */
  else if (y < top - 2) to = y > start || start <= prev + 8 ? top : prev;
  if (to !== null) scrollTo({ top: to, behavior: 'smooth' });
}
addEventListener('wheel', e => { if (e.deltaY && !e.ctrlKey) arm(); }, { passive: true });
addEventListener('touchstart', arm, { passive: true });
addEventListener('keydown', e => { if ([' ', 'PageDown', 'PageUp', 'ArrowDown', 'ArrowUp'].includes(e.key) && !e.target.closest('input,select,textarea,button,a,[role=button],video')) arm(); });
addEventListener('click', () => { armed = false; }, true);
addEventListener('scroll', wait, { passive: true });
/* a change of height alone, as when a phone's address bar comes and goes, is left to svh */
let rw = innerWidth, rh = innerHeight, rt;
addEventListener('resize', () => {
  if (innerWidth === rw && Math.abs(innerHeight - rh) < 120) return;
  rw = innerWidth; rh = innerHeight; clearTimeout(rt); rt = setTimeout(() => { layout(); sy = scrollY; kick(); }, 80);
});
window.__ready = document.fonts.load('800 100px Switzer').then(() => document.fonts.ready).then(() => { layout(); land(); frame(performance.now(), true); kick(); });

/* ---------- the three website screens ---------- */
(() => {
  if (!('IntersectionObserver' in window)) return;
  const once = (el, at, fn) => { const o = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting && e.intersectionRatio >= at - .01)) { o.disconnect(); fn(); } }, { threshold: at }); o.observe(el); };
  /* fetch the pictures a screen early, so a fast flick never lands on an empty panel */
  const early = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { early.disconnect(); $$('img[loading=lazy]', skills).forEach(i => { if (i.offsetParent) i.loading = 'eager'; }); } }, { rootMargin: '100% 0px' });
  /* only once the page is laid out: before that everything sits near the top */
  window.__ready.then(() => requestAnimationFrame(() => { early.observe($('#what')); early.observe(skills); }));
  const wall = $('.wall');
  once(wall, .35, () => wall.classList.add('in'));
  /* the lamp: the lit picture is the still. With motion it starts unlit and comes on once */
  const box = $('.lamp'), img = box && $('img', box), source = box && $('source', box);
  if (!img || !motion || navigator.connection?.saveData) return;
  const lit = [source.getAttribute('srcset'), img.getAttribute('src')], v = document.createElement('video');
  source.srcset = source.dataset.off; img.src = img.dataset.off;
  v.muted = true; v.playsInline = true; v.preload = 'none'; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
  const light = () => turn.classList.add('lit');
  turn.classList.add('dim');
  const still = () => { light(); source.srcset = lit[0]; img.src = lit[1]; v.remove(); };
  let loaded = false, played = false;
  const load = () => {
    if (loaded) return; loaded = true;
    v.src = isPhone() ? 'assets/video/lamp-tall.mp4' : 'assets/video/lamp-wide.mp4';
    box.appendChild(v); v.preload = 'auto'; v.load();
  };
  v.addEventListener('playing', () => { v.classList.add('on'); light(); });
  lampOn = () => { if (played) return; played = true; load(); v.play().catch(still); };
  once($('.w-sig'), .01, load);
  once($('.w-exp'), .6, () => { if (!stuck()) lampOn(); });
})();
})();
