'use strict';
(() => {
const D = JSON.parse(document.getElementById('data').textContent);
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)');
const bySlug = new Map(D.regions.map(r => [r.slug, r]));
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const m = t => (t < 0 ? '−' : '') + (Math.abs(t) / 10).toLocaleString('en-NZ', {minimumFractionDigits:1, maximumFractionDigits:1});
const money = t => t ? `NZ$${m(t)}m` : 'NZ$0';
const millions = t => `NZ$${m(t)} million`;
const nation = D.regions[0];
const table = (caption, head, rows, foot) => {
  const tr = r => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map(c => `<td>${esc(c)}</td>`).join('')}</tr>`;
  return `<table><caption>${esc(caption)}</caption><thead><tr>${head.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(tr).join('')}</tbody>${foot ? `<tfoot>${tr(foot)}</tfoot>` : ''}</table>`;
};
const img = (name, sizes, extra = '') => {
  const p = D.photos[name];
  return `<img class="photo" src="img/${name}-700.webp" srcset="img/${name}-700.webp 700w, img/${name}-1400.webp ${p.w}w" sizes="${sizes}" width="${p.w}" height="${p.h}" alt="${esc(p.alt)}" ${extra}>`;
};
/* line chart, zero baseline, every point labelled */
function chartSVG(values, W, H, label) {
  const small = W < 480, fs = small ? 16 : 17, vs = small ? 16 : 22;
  const l = small ? 36 : 56, r = small ? 26 : 34, t = vs + 22, b = H - fs - 14;
  const max = Math.max(...values) * 1.03;
  const x = i => l + i * (W - l - r) / 4, y = v => b - v / max * (b - t);
  const pts = values.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}" font-family="Hanken, sans-serif">`;
  s += `<polygon fill="#d8ddf1" points="${pts} ${x(4)},${b} ${x(0)},${b}"/><line x1="0" x2="${W}" y1="${b}" y2="${b}" stroke="#0d1222"/><text x="0" y="${b - 8}" font-size="${fs}" fill="#4c5466">0</text>`;
  s += `<polyline class="line" pathLength="1" fill="none" stroke="#1b35b0" stroke-width="${small ? 3 : 4}" points="${pts}"/>`;
  values.forEach((v, i) => {
    const last = i === 4;
    s += `<circle cx="${x(i)}" cy="${y(v)}" r="${last ? 7 : 5}" fill="#1b35b0"/>`;
    s += `<text x="${x(i)}" y="${y(v) - 16}" text-anchor="middle" font-family="Sora, sans-serif" font-weight="${last ? 600 : 300}" font-size="${vs}" fill="${last ? '#1b35b0' : '#0d1222'}">${m(v)}</text>`;
    s += `<text x="${x(i)}" y="${H - 4}" text-anchor="middle" font-size="${fs}" fill="#4c5466">${D.years[i]}</text>`;
  });
  return s + '</svg>';
}
const chartLabel = r => `Line chart of giving, ${r.name}. ${r.history.map((v, i) => `${D.years[i]}: ${millions(v)}`).join('. ')}.`;
/* A4 pages */
const SECTIONS = ['summary', 'went', 'region', 'invest', 'gov', 'fin'];
const chosen = () => SECTIONS.filter(k => $(`.ticks input[value=${k}]`).checked);
const title = k => ({summary:'Summary', went:'Where it went', region:'The regions', invest:'Investments', gov:'Governance', fin:'Financial statements'}[k]);
function body(k) {
  const r = nation, s = r.story;
  if (k === 'summary') return `<h2>The year in four figures</h2><div class="quad"><div><b>${money(r.given)}</b>given to community projects</div><div><b>${r.projects}</b>projects</div><div><b>NZ$1.24b</b>invested</div><div><b>7.1%</b>return after costs</div></div><h3>Giving over five years, NZ$ millions</h3>${chartSVG(r.history, 666, 330, chartLabel(r))}`;
  if (k === 'went') return `<h2>Where ${millions(r.given)} went</h2>` + D.themes.map((t, i) => `<div class="pbar"><div><span>${esc(t.name)}</span><span>${money(r.themes[i])}</span></div><i style="width:${r.themes[i] / Math.max(...r.themes) * 100}%"></i><p>${esc(t.text)}</p></div>`).join('');
  if (k === 'region') {
    const story = `<h3>${esc(s.head)}</h3><p>${esc(s.a)} ${esc(s.b)}</p><p class="big">NZ$${s.amount.toLocaleString('en-NZ')}</p><p>${esc(s.use)}</p>`;
    return `<h2>The regions</h2>${table('Grants by region', ['Region', 'Projects', 'NZ$ millions'], D.regions.slice(1).map(x => [x.name, x.projects, m(x.given)]), ['All of Aotearoa', r.projects, m(r.given)])}${story}`;
  }
  if (k === 'invest') return `<h2>How the fund is invested</h2><p>The capital is kept and invested. What it earns pays for the grants and for running the Fund.</p><div style="margin-top:28px">${D.assets.map(a => `<div class="pbar"><div><span>${esc(a[0])}</span><span>${a[1]}%</span></div><i style="width:${a[1] / 46 * 100}%"></i></div>`).join('')}</div><h3>30 June 2026</h3>${table('NZ$ millions by asset class', ['Asset class', 'Share', 'NZ$ millions'], D.assets.map(a => [a[0], a[1] + '%', m(a[2])]), ['Total', '100%', m(12400)])}`;
  if (k === 'gov') return `<h2>Who decides</h2><dl class="roles">${D.roles.map(x => `<div><dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd></div>`).join('')}</dl>`;
  return `<h2>Financial summary</h2>${table('What changed in the year to 30 June 2026', ['', 'NZ$ millions'], D.move.map(x => [x[0], m(x[1])]), [D.close[0], m(D.close[1])])}${table('What the Fund owned and owed at 30 June 2026', ['', 'NZ$ millions'], D.bal.map(x => [x[0], m(x[1])]), ['Net funds', m(12400)])}<p>A summary only. The full statements would be published with the auditor’s report. All amounts are made up.</p>`;
}
let near_ = false;
function paper() {
  const list = chosen(), pages = list.length + 2;
  $('#total').textContent = `${pages} pages, with the cover and contents.`;
  $('#print').textContent = `Print or save as PDF, ${pages} pages`;
  if (!near_) return;
  const foot = n => `<div class="foot"><span>The Fairlead Fund annual report 2026. Made up, as an example.</span><span>${n}</span></div>`;
  const cover = `<div class="sheet cover"><div class="top">${img(nation.photo, '794px', '')}</div><div class="low"><h2>Annual report 2026</h2><span class="mark">The Fairlead Fund</span><small>A made-up fund</small></div></div>`;
  const contents = `<div class="sheet"><span class="mark">The Fairlead Fund</span><h2 style="margin-top:96px">Contents</h2><ol class="toc" style="list-style:none">${list.map((k, i) => `<li>${esc(title(k))}<b>${i + 3}</b></li>`).join('')}</ol><p style="margin-top:20px">${pages} pages, with the cover.</p>${foot(2)}</div>`;
  $('#paper').innerHTML = cover + contents + list.map((k, i) => `<div class="sheet${k === 'region' ? ' dense' : ''}"><span class="mark">The Fairlead Fund</span>${body(k)}${foot(i + 3)}</div>`).join('');
  $('#cover').innerHTML = cover;
  placeCover();
}
/* ---- scrolling chapters ---------------------------------------------- */
const root = document.documentElement; root.classList.add('js');
const NAVY = '#0b1440', OFF = '#f6f3ea', COBALT = '#3157e0', YELLOW = '#ffd23f';
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const ease = v => { v = clamp(v); return v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; };
const lerp = (a, b, t) => a + (b - a) * t;
const mix = (a, b, t) => { const h = c => [1,3,5].map(i => parseInt(c.slice(i, i + 2), 16)); const x = h(a), y = h(b); return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], clamp(t))))})`; };
const textOn = i => i === 3 ? OFF : NAVY;                       // only cobalt takes light text
const NS = 'http://www.w3.org/2000/svg';
const S = (tag, attrs, parent) => { const el = document.createElementNS(NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); if (parent) parent.appendChild(el); return el; };
const H = (tag, cls, parent) => { const el = document.createElement(tag); if (cls) el.className = cls; if (parent) parent.appendChild(el); return el; };
const set = (el, attrs) => { for (const k in attrs) el.setAttribute(k, attrs[k]); };
const fmt = n => n.toLocaleString('en-NZ');
const themes = nation.themes, TOTAL = nation.given;

let W = 0, VH = 0, TW = 420, phone = false, short = false;
const chapters = $$('.chapter').map(el => ({el, pin:$('.pin', el), n:+el.dataset.steps, p:-1, t:-1, top:0, range:1}));
const [story, paid, money_, next] = chapters;
const stepEls = $$('#story .step');

/* ======== chapters 2 to 4: line, columns, bands, bubbles, map ========= */
const chart = $('#chart'), yearfig = $('.yearfig'), storySteps = $('#story .steps');
const under = S('svg', {'aria-hidden':'true'}, chart);
const areaPath = S('path', {fill:YELLOW}, under), basePath = S('path', {stroke:OFF, 'stroke-width':2}, under);
const linePath = S('path', {fill:'none', stroke:YELLOW, 'stroke-width':4, 'stroke-linejoin':'round', 'stroke-linecap':'round'}, under);
const dots = nation.history.map((v, i) => {
  const g = S('g', {}, under); g.c = S('circle', {r:9, fill:YELLOW}, g);
  g.v = S('text', {'text-anchor':'middle', class:'val'}, g); g.v.textContent = money(v); g.money = v;
  g.y = S('text', {'text-anchor':'middle', class:'b'}, g); g.y.textContent = D.years[i]; return g;
});
const shapes = D.themes.map((th, j) => {
  const b = H('button', 'shape', chart); b.type = 'button'; b.style.background = D.colours[j];
  b.setAttribute('aria-expanded', 'false');
  b.setAttribute('aria-label', `${th.name}, ${millions(themes[j])}. ${th.text}`);
  return b;
});
const insides = D.themes.map((th, j) => {
  const d = H('div', 'inside', chart); d.style.background = D.colours[j]; d.style.color = textOn(j);
  d.innerHTML = `<p></p>`; d.firstChild.textContent = th.text; return d;
});
const tags = D.themes.map((th, j) => { const t = H('div', 'tag', chart); t.setAttribute('aria-hidden', 'true'); t.innerHTML = `${esc(th.name)} <b>${money(themes[j])}</b>`; return t; });
const over = S('svg', {}, chart);
over.style.cssText = 'position:absolute;inset:0;pointer-events:none';
const camLayer = S('g', {}, over);
const bubbleLayer = S('g', {'aria-hidden':'true'}, over);
const land = S('path', {fill:NAVY, stroke:NAVY, 'stroke-width':1.5, 'vector-effect':'non-scaling-stroke'}, camLayer);
const pieLayer = S('g', {}, over), nameLayer = S('g', {'aria-hidden':'true'}, over);
const list = D.regions.slice(1);
const bubbles = [];
for (let j = 0; j < 5; j++) list.forEach((r, i) => { if (r.themes[j]) bubbles.push({i, j, v:r.themes[j], el:S('circle', {fill:D.colours[j], stroke:OFF, 'stroke-width':1}, bubbleLayer)}); });
const pies = list.map((r, i) => {
  const g = S('g', {class:'pie', 'aria-hidden':'true'}, pieLayer);
  g.hit = S('circle', {fill:'transparent'}, g);
  g.solid = S('circle', {class:'solid', r:100, fill:YELLOW}, g);
  S('circle', {class:'ring', r:100, fill:'none', stroke:OFF, 'stroke-width':2, 'vector-effect':'non-scaling-stroke'}, g);
  g.name = S('text', {class:'rname', opacity:0}, nameLayer); g.name.textContent = r.name;
  g.addEventListener('pointerenter', () => { hover = i; dirty = true; wake(); });
  g.addEventListener('pointerleave', () => { hover = -1; dirty = true; wake(); });
  return g;
});
const marks = S('g', {'aria-hidden':'true'}, over);              // amounts beside the larger bubbles

let G = null, openBand = -1, hover = -1, weights = null, dirty = true;
const slotAZ = [4, 1, 0, 2, 3];                                  // where each theme starts, in A to Z order
// a rectangle cut by parallel lines that turn from upright to level: the pieces never overlap
function turned(A, t, from, to) {
  const inv = a => {                                    // the line value below which a share a of the box lies
    if (a <= 0) return 0;
    if (a >= .999999) return 1;
    let l = 0, h = 1;
    for (let n = 0; n < 22; n++) {
      const c = (l + h) / 2; let area = 0;
      for (let i = 0; i < 48; i++) { const u = (i + .5) / 48; area += t < .001 ? (u < c ? 1 : 0) : clamp((c - (1 - t) * u) / t); }
      if (area / 48 < a) l = c; else h = c;
    }
    return l;
  };
  const cut = (pts, sign, c) => {
    const f = q => sign * ((1 - t) * q[0] + t * q[1] - c), out = [];
    pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], fa = f(a), fb = f(b); if (fa >= 0) out.push(a); if (fa * fb < 0) { const k = fa / (fa - fb); out.push([lerp(a[0], b[0], k), lerp(a[1], b[1], k)]); } });
    return out;
  };
  return cut(cut([[0,0],[1,0],[1,1],[0,1]], 1, inv(from)), -1, inv(to)).map(q => [A.x + q[0] * A.w, A.y + q[1] * A.h]);
}
function layoutStory() {
  const A = phone ? {x:12, y:68, w:W - 24, h:cuts.bands - 76} : {x:TW, y:60, w:W - TW, h:VH - 60};
  const Am = phone ? {x:8, y:64, w:W - 16, h:VH * (VH < 700 ? .42 : .48) - 68} : A;
  // the line runs the whole width of the screen
  const bx = phone ? 40 : 170, bw = W - bx * 2;
  const base = phone ? cuts.years - 40 : VH - 48, top = phone ? 112 : 60 + (VH - 60) * (short ? .5 : .44);
  const tall = base - top;
  const pts = nation.history.map((v, i) => [bx + i * bw / 4, base - v / TOTAL * tall]);
  const yAt = x => { const i = Math.max(0, Math.min(3, Math.floor((x - bx) / bw * 4))), t = clamp((x - pts[i][0]) / (bw / 4)); return lerp(pts[i][1], pts[i + 1][1], t); };
  const strips = D.themes.map((t, j) => {
    const x0 = j * W / 5, x1 = (j + 1) * W / 5, xm = (x0 + x1) / 2;
    return [[x0, yAt(x0)], [xm, yAt(xm)], [x1, yAt(x1 - .01)], [x1, base], [x0, base]];
  });
  const flat = phone || A.w / 5 < 175;
  const gap = 8, cw = (A.w - gap * 4) / 5, floor = A.y + A.h;
  const lie = (j, slot) => { const rh = A.h / 5, y = A.y + slot * rh + (phone ? 28 : short ? 22 : 40), w = themes[j] / themes[0] * A.w; return [[A.x, y], [A.x + w / 2, y], [A.x + w, y], [A.x + w, y + rh - (phone ? 36 : short ? 28 : 48)], [A.x, y + rh - (phone ? 36 : short ? 28 : 48)]]; };
  const column = (j, slot) => { if (flat) return lie(j, slot); const x = A.x + slot * (cw + gap), t = floor - themes[j] / themes[0] * (floor - A.y - 40); return [[x, t], [x + cw / 2, t], [x + cw, t], [x + cw, floor], [x, floor]]; };
  // the map
  const KX = Math.cos(41 * Math.PI / 180);
  const xs = D.coast.flat().map(q => q[0] * KX), ys = D.coast.flat().map(q => -q[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const mw = Am.w - (phone ? 170 : short ? 260 : 390), mh = Am.h - (phone ? 8 : 48), k = Math.min(mw / (x1 - x0), mh / (y1 - y0));
  const mx = Am.x + Am.w / 2, my = Am.y + Am.h / 2;
  const project = (lon, lat) => [(lon * KX - (x0 + x1) / 2) * k + mx, (-lat - (y0 + y1) / 2) * k + my];
  set(land, {d:D.coast.map(poly => 'M' + poly.map(q => project(...q).map(v => v.toFixed(1)).join(' ')).join('L') + 'Z').join('')});
  const R = Math.min(mh * .066, mw * .1) / Math.sqrt(118);
  const at = list.map(r => { const [x, y] = project(...D.centres[r.slug]); return {x, y, ox:x, oy:y, r:Math.max(phone ? 4 : 8, R * Math.sqrt(r.given))}; });
  for (let n = 0; n < 240; n++) {
    at.forEach((a, i) => at.forEach((b, j) => {
      if (j <= i) return;
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || .1, need = a.r + b.r + 3;
      if (d < need) { const push = (need - d) / d / 2; a.x -= dx * push; a.y -= dy * push; b.x += dx * push; b.y += dy * push; }
    }));
    at.forEach(a => { a.x += (a.ox - a.x) * .02; a.y += (a.oy - a.y) * .02; });
  }
  // names and amounts for the larger regions, in clear space either side of the country
  marks.replaceChildren(); set(marks, {stroke:OFF, 'stroke-width':6, 'paint-order':'stroke', 'stroke-linejoin':'round'});
  const half = (x1 - x0) * k / 2, big = list.map((r, i) => i).sort((a, b) => list[b].given - list[a].given).slice(0, 5);
  [-1, 1].forEach(side => {
    let last = -1e9;
    big.filter(i => (at[i].x >= mx) === (side > 0)).sort((a, b) => at[a].y - at[b].y).forEach(i => {
      const y = Math.max(at[i].y, last + (phone || short ? 44 : 66)); last = y;
      const lx = phone ? (side > 0 ? W - 8 : 8) : mx + side * (half + 28);
      const anchor = (side > 0) === !phone ? 'start' : 'end';
      const tx = phone ? (side > 0 ? lx : lx) : lx;
      const x1_ = at[i].x + side * at[i].r, x2_ = lx - side * (phone ? 90 : 6), far = Math.hypot(x2_ - x1_, y - at[i].y) || 1, cut = phone ? 0 : 16 / far;
      const ex = x2_ - (x2_ - x1_) * cut, ey = y - (y - at[i].y) * cut;
      S('path', {d:`M${x1_} ${at[i].y}L${ex} ${ey}`, stroke:'#ff7a1a', 'stroke-width':phone ? 3 : 4, 'stroke-linecap':'round', fill:'none'}, marks);
      S('circle', {cx:ex, cy:ey, r:phone ? 5 : 7, fill:'#ff7a1a', stroke:'none'}, marks);
      const t = S('text', {x:tx, y:y - 3, 'text-anchor':anchor, class:'b'}, marks); t.style.fontSize = phone || short ? '16px' : '20px'; t.textContent = list[i].name.replace('Manawatū-Whanganui', phone ? 'Manawatū' : 'Manawatū-Whanganui');
      const v = S('text', {x:tx, y:y + (phone || short ? 17 : 28), 'text-anchor':anchor}, marks); v.textContent = money(list[i].given);
      v.style.font = `600 ${phone || short ? 18 : 32}px Sora, sans-serif`;
    });
  });
  set(linePath, {'stroke-width':phone ? 3 : 4}); dots.forEach(g => set(g.c, {r:phone ? 7 : 9}));
  G = {flat, A, Am, bx, bw, base, pts, strips, column, at};
  over.style.clipPath = `inset(${Am.y}px ${W - Am.x - Am.w}px ${Math.max(0, VH - Am.y - Am.h)}px ${Am.x}px)`;
  weights = null;
}
const poly = q => `polygon(${q.map(v => `${v[0].toFixed(1)}px ${v[1].toFixed(1)}px`).join(',')})`;
const between = (a, b, t) => a.map((v, i) => [lerp(v[0], b[i][0], t), lerp(v[1], b[i][1], t)]);
const AT = [0, 4, 5, 6, 7, 8, 10];   // where on the drawing's timeline each step of the words rests
function drawStory(p, dt) {
  const {A, bx, bw, base, pts, strips, column, at} = G;
  const s = clamp(p, 0, AT.length - 1), i0 = Math.min(AT.length - 2, Math.floor(s));
  const q = lerp(AT[i0], AT[i0 + 1], s - i0), draw = clamp(q, 0, 4);
  // background
  const bg = q < 8 ? mix(COBALT, NAVY, (q - 5.38) * 4.2) : mix(NAVY, OFF, (q - 8.38) * 4.2);
  story.pin.style.background = bg; story.pin.style.color = q > 8.5 ? NAVY : OFF;
  storySteps.style.top = !phone ? '' : `${q > 9 ? VH * (VH < 700 ? .42 : .48) : q < 5.5 ? cuts.years + cuts.fig : cuts.bands}px`;
  // one large figure that counts from year to year
  const n = Math.min(4, q), lo = Math.floor(n), v = lo >= 4 ? nation.history[4] : lerp(nation.history[lo], nation.history[lo + 1], ease((n - lo - .2) / .6));
  yearfig.firstElementChild.textContent = q > 4.5 ? '+NZ$12.4m' : money(Math.round(v));
  yearfig.style.opacity = 1 - clamp((q - 5.05) * 5);
  // line and area
  const full = Math.floor(draw), part = draw - full;
  const shown = pts.slice(0, full + 1);
  if (full < 4) shown.push([lerp(pts[full][0], pts[full + 1][0], part), lerp(pts[full][1], pts[full + 1][1], part)]);
  const d = `M0 ${pts[0][1]}L` + shown.map(v => v.join(' ')).join('L') + (draw >= 4 ? `L${W} ${pts[4][1]}` : '');
  set(linePath, {d, opacity:1 - clamp((q - 5) * 2)});
  set(basePath, {d:`M0 ${base}H${W}`, opacity:1 - clamp((q - 5) * 2)});
  const fill = ease((q - 4.2) / .7);
  set(areaPath, {d:`M0 ${lerp(base, pts[0][1], fill)}L${pts.map(v => `${v[0]} ${lerp(base, v[1], fill)}`).join('L')}L${W} ${lerp(base, pts[4][1], fill)}V${base}H0Z`, opacity:phone ? 1 - clamp((q - 5) * 4) : q < 5 ? 1 : 0});
  dots.forEach((g, i) => {
    const o = clamp((draw - i + .25) * 4) * (1 - clamp((q - 5) * 3));
    const [x, y] = pts[i]; set(g, {opacity:o}); set(g.c, {cx:x, cy:y, fill:mix(YELLOW, COBALT, fill)}); g.v.textContent = phone ? `$${m(g.money)}m` : money(g.money); set(g.v, {x, y:y - 24 - (1 - o) * 10}); set(g.y, {x, y:base + 26});
  });
  // five columns, then in order of size, then bands
  const want = D.themes.map((t, j) => openBand < 0 ? themes[j] / TOTAL : j === openBand ? (phone ? .6 : .58) : (phone ? .1 : .105));
  if (!weights) weights = want.slice();
  let moving = false;
  weights = weights.map((w, j) => { const v = still.matches ? want[j] : lerp(w, want[j], 1 - Math.exp(-dt * 9)); if (Math.abs(v - want[j]) > .001) moving = true; else return want[j]; return v; });
  let y = A.y;
  const bandsOn = q > 7.6 && q < 8.4;
  D.themes.forEach((th, j) => {
    const h = weights[j] * A.h, band = [[A.x, y], [A.x + A.w / 2, y], [A.x + A.w, y], [A.x + A.w, y + h - 3], [A.x, y + h - 3]];
    const slot = slotAZ[j];
    const grow = ease((q - 5.05 - slot * .11) / .5);
    const colA = column(j, slot), colB = column(j, j);
    let shape = between(G.flat ? [colA[0], colA[0], colA[0], colA[4], colA[4]] : strips[slot], colA, grow);
    // re-sorting: the columns slide past one another at full height
    const slide = ease((q - 6.15) / .7);
    if (slide > 0) shape = between(colA, colB, slide);
    // the columns close up into one block, then the cuts turn level to make bands
    const closeUp = ease((q - 7.12) / .28), turn = G.flat ? 0 : clamp((q - 7.42) / .46);
    const before = themes.slice(0, j).reduce((a, v) => a + v, 0) / TOTAL, share = themes[j] / TOTAL;
    const wx0 = A.x + A.w * before, wx1 = wx0 + A.w * share;
    const upright = [[wx0, A.y], [(wx0 + wx1) / 2, A.y], [wx1, A.y], [wx1, A.y + A.h], [wx0, A.y + A.h]];
    if (closeUp > 0) shape = between(colB, upright, closeUp);
    if (turn > 0 && turn < 1) shape = turned(A, ease(turn), before, before + share);
    if (turn >= 1) shape = band;
    if (G.flat) { const t = ease((q - 7.2 - j * .05) / .5); if (t > 0) shape = between(colB, band, t); }
    const el = shapes[j];
    el.style.clipPath = poly(shape);
    el.style.background = mix(YELLOW, D.colours[j], grow);
    const rank = 2 + Math.abs(slot - j) * 2;
    el.style.zIndex = rank; tags[j].style.zIndex = rank + 1;
    el.style.opacity = q < 5 ? 0 : 1 - clamp((q - 8.05) * 4);
    el.classList.toggle('live', bandsOn);
    // the name and figure
    const tag = tags[j], isBand = G.flat ? q > 7.5 : turn > .5;
    const above = G.flat && !isBand;
    tag.className = 'tag' + (!isBand && !G.flat ? ' col' : '') + ((isBand && (openBand !== j || phone)) || above ? ' row1' : '') + (above || j === 3 ? ' light' : '') + (document.activeElement === el ? ' focus' : '');
    tag.style.width = !isBand && !G.flat ? `${(A.w - 32) / 5 - 18}px` : '';
    const fade = q < 7.1 ? 1 : q < 7.5 ? 1 - clamp((q - 7.1) * 10) : clamp((q - 7.86) * 9);
    tag.style.opacity = clamp((grow - .9) * 10) * fade * (1 - clamp((q - 8.05) * 5)) * (1 - clamp(Math.min(slide, 1 - slide) * 12));
    const col = slide > 0 ? between(colA, colB, slide) : colA;
    const tx = isBand ? A.x + (phone ? 10 : 28) : above ? A.x : col[0][0] + 10;
    const ty = isBand ? (openBand === j ? y + (phone ? 6 : 24) : y + (h - 3 - tag.offsetHeight) / 2) : col[0][1] + (above ? (phone ? -24 : short ? -20 : -34) : 12);
    tag.style.transform = `translate(${tx}px,${ty}px)`;
    // what opens inside a band
    const ins = insides[j], openness = openBand === j ? clamp((weights[j] - .3) / .2) : 0;
    ins.style.opacity = openness * (bandsOn ? 1 : 0);
    const top = phone ? y + 32 : y;
    if (openBand === j) Object.assign(ins.style, {left:A.x + 'px', top:top + 'px', width:A.w + 'px', height:Math.max(0, y + h - 3 - top) + 'px', flexDirection:phone ? 'column' : 'row'});
    if (openBand === j && !ins.querySelector('img')) { ins.insertAdjacentHTML('afterbegin', img(th.photo, '60vw', '')); if (!phone) ins.appendChild(ins.querySelector('p')), ins.prepend(ins.querySelector('p')); }
    y += h;
  });
  // bubbles to the regions
  const arrive = ease((q - 9.3) / .5);
  let cum = [0,0,0,0,0], by = A.y;
  const bandY = themes.map(v => { const h = v / TOTAL * A.h, mid = by + h / 2; by += h; return [mid, h]; });
  bubbles.forEach(b => {
    const [mid, bh] = bandY[b.j], x0 = A.x + A.w * (cum[b.j] + b.v / 2) / themes[b.j]; cum[b.j] += b.v;
    const a = at[b.i], r = list[b.i], cx = a.x, cy = a.y, ang = b.j * Math.PI * .4 - 1;
    const t = ease((q - 8.1 - b.i * .022 - b.j * .02) / .75);
    const r0 = Math.min(bh * .42, A.w / 40 * Math.sqrt(b.v / 8) + 3), r1 = a.r * Math.sqrt(b.v / r.given);
    const tx = cx + Math.cos(ang) * a.r * .42, ty = cy + Math.sin(ang) * a.r * .42;
    const bend = Math.sin(t * Math.PI) * (b.j - 2) * 40;
    b.el.setAttribute('fill', t > .8 ? mix(D.colours[b.j], YELLOW, (t - .8) * 5) : D.colours[b.j]);
    set(b.el, {cx:lerp(x0, tx, t) + bend, cy:lerp(mid, ty, t), r:lerp(r0, r1, t), opacity:clamp((q - 8.05) * 4) * (1 - arrive)});
  });
  const mapIn = ease((q - 8.2) / .7);
  set(camLayer, {opacity:mapIn});
  pies.forEach((g, i) => {
    const {x, y, r:rr} = at[i];
    set(g, {transform:`translate(${x} ${y}) scale(${rr / 100})`, opacity:arrive});
    set(g.hit, {r:Math.max(rr, 22) * 100 / rr});
    g.style.pointerEvents = q > 9.6 ? 'auto' : 'none';
    set(g.name, {x, y:y + rr + 20, opacity:q > 9.6 && hover === i ? 1 : 0});
  });
  set(marks, {opacity:arrive});
  return moving;
}
shapes.forEach((el, j) => {
  el.addEventListener('click', () => {
    openBand = openBand === j ? -1 : j;
    shapes.forEach((b, i) => b.setAttribute('aria-expanded', String(i === openBand)));
    $('#say').textContent = openBand < 0 ? '' : `${D.themes[j].name}, ${millions(themes[j])}. ${D.themes[j].text}`;
    dirty = true; wake();
  });
  el.addEventListener('focus', () => { dirty = true; goStep(story, 5); });
  el.addEventListener('blur', () => { dirty = true; wake(); });
});

/* ======== chapter 5: four pictures made from their numbers ============ */
const scenes = $$('#paid .scene').map(el => ({el, art:$('.art', el), num:$('.count span', el), q:-1, draw:null}));
scenes.forEach(s => { s.svg = S('svg', {'aria-hidden':'true'}, s.art); });
{ const laneSay = $('#paid [data-k=lessons] .step p:not(.where)'); if (laneSay) laneSay.remove(); }   // with scripts the drawn lanes name themselves
/* one line weight: all geometry is worked out in screen pixels, so no stroke is ever scaled */
const phase = (q, a, b) => ease((q - a) / (b - a));
const stroke = (parent, d, c, w, extra = {}) => S('path', {d, fill:'none', stroke:c, 'stroke-width':w, 'stroke-linecap':'round', 'stroke-linejoin':'round', ...extra}, parent);
const trace = (el, t) => { set(el, {'stroke-dasharray':`${t} 2`, opacity:t > .001 ? 1 : 0}); };
const poly_ = q => 'M' + q.map(v => `${v[0].toFixed(2)} ${v[1].toFixed(2)}`).join('L');
const hypot = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const heading = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]);
const pol = (o, a, r) => [o[0] + Math.cos(a) * r, o[1] + Math.sin(a) * r];
const arclen = pts => pts.reduce((c, p, i) => { c.push(i ? c[i - 1] + hypot(pts[i - 1], p) : 0); return c; }, []);
function along(pts, c, s) {
  let i = 1; while (i < pts.length - 1 && c[i] < s - 1e-6) i++;
  const t = (s - c[i - 1]) / ((c[i] - c[i - 1]) || 1), a = pts[i - 1], b = pts[i];
  return [[lerp(a[0], b[0], t), lerp(a[1], b[1], t)], heading(a, b)];
}
/* design space (1440x840, or 390x784 on phones) to the screen */
function place(s, top) {
  if (!phone) { const k = Math.min(s.w / 1440, s.h / 840); return {k, X:x => s.w - (1440 - x) * k, Y:y => s.h - (840 - y) * k}; }
  const k = Math.min(s.w / 390, (s.h - s.wb - 14) / (784 - top), 1.6);
  return {k, X:x => s.w / 2 + (x - 195) * k, Y:y => s.h - (784 - y) * k};
}
const LW = () => phone ? 3 : 4;

/* ---- plants: stem and ribs are line, the 186 leaves are shape ---- */
function plants(s) {
  const lw = LW(), m = place(s, phone ? 320 : 230), k = m.k, svg = s.svg;
  const c4 = (phone ? [[430,790],[330,640],[200,450],[92,388]] : [[1520,200],[1190,430],[900,640],[450,628]]).map(p => [m.X(p[0]), m.Y(p[1])]);
  const [S0, LL, LWID, STEP, ANG, coil] = phone ? [210, 22, 8.8, 15.62, 64, [148,38,9]] : [175, 50, 21, 35, 58, [330,86,20]];
  const bez = t => { const u = 1 - t; return [0, 1].map(i => u*u*u*c4[0][i] + 3*u*u*t*c4[1][i] + 3*u*t*t*c4[2][i] + t*t*t*c4[3][i]); };
  const stem = Array.from({length:601}, (_, i) => bez(i / 600)), c = arclen(stem);
  // the koru: curvature grows evenly, so the curl tightens without a corner
  let a = heading(stem[598], stem[600]), [x, y] = stem[600];
  const curl = [], [L, r0, r1] = coil.map(v => v * k), n = 400, ds = L / n, k0 = 1 / (r0 * 1.6), k1 = 1 / r1;
  for (let i = 0; i < n; i++) { a += (k0 + (k1 - k0) * Math.pow((i + .5) / n, 1.7)) * ds; x += Math.cos(a) * ds; y += Math.sin(a) * ds; curl.push([x, y]); }
  const stemEl = stroke(svg, poly_(stem.concat(curl)), OFF, lw, {pathLength:1});
  const PAIRS = [7,7,6,6,5,4,3,2,2], f = PAIRS.map((_, i) => 1 - .56 * Math.pow(i / 8, 1.05));
  const gaps = f.slice(1).map((v, i) => (f[i] + v) / 2);
  const span = c[600] - S0 * k - (phone ? 8 : 28) * k, unit = span / (gaps.reduce((a, v) => a + v, 0) + f[8] * .45);
  const pos = gaps.reduce((a, g) => { a.push(a[a.length - 1] + g * unit); return a; }, [S0 * k]);
  const ribs = [], leaves = [];
  [1, -1].forEach(side => PAIRS.forEach((n2, i) => {
    const fk = f[i], [o, th] = along(stem, c, pos[i] + (side < 0 ? unit * fk * .12 : 0));
    const d = th + side * ANG * Math.PI / 180, R = (n2 + .62) * STEP * fk * k;
    const mid = pol(pol(o, d, R * .52), th, R * .02), end = pol(pol(o, d, R), th, R * .13);
    const rib = Array.from({length:61}, (_, q) => { const t = q / 60; return [0, 1].map(j => (1-t)*(1-t)*o[j] + 2*t*(1-t)*mid[j] + t*t*end[j]); }), rc = arclen(rib);
    const begin = .2 + .06 * i;
    ribs.push({el:stroke(svg, poly_(rib), OFF, lw, {pathLength:1}), begin});
    const l = LL * fk * k, wd = LWID * fk * k;
    const leaf = (base, ang, l, wd, gap, at) => {
      const g = S('g', {}, svg);
      const el = S('ellipse', {cx:gap + l / 2, cy:0, rx:l / 2, ry:wd / 2, fill:OFF, class:'mk'}, g);
      leaves.push({g, el, at, open:`translate(${base[0].toFixed(2)} ${base[1].toFixed(2)}) rotate(${(ang * 180 / Math.PI).toFixed(2)})`});
    };
    for (let j = 0; j < n2; j++) {
      const [q, h] = along(rib, rc, (j + .85) * STEP * fk * k), taper = 1 - .28 * Math.pow(j / Math.max(1, n2), 2);
      for (const sd of [1, -1]) leaf(q, h + sd * 62 * Math.PI / 180, l * taper, wd * (.5 + .5 * taper), lw / 2 + 1.5 * fk * k, begin + .04 + .18 * j / n2);
    }
    leaf(rib[60], heading(rib[57], rib[60]), l * .8, wd * .8, 0, begin + .22);
  }));
  leaves.sort((a, b) => a.at - b.at);                      // from the edge outwards
  s.count = leaves.length;
  s.draw = q => {
    trace(stemEl, phase(q, 0, .45));
    ribs.forEach(r => trace(r.el, phase(q, r.begin, r.begin + .2)));
    let n = 0;
    leaves.forEach(l => {
      const t = phase(q, l.at, l.at + .08);
      if (t >= .5) n++;
      set(l.g, {transform:`${l.open} scale(${t.toFixed(3)})`});
    });
    s.num.textContent = fmt(n * 1000);
  };
}

/* ---- track: contour lines are there, the route draws, the dots land ---- */
function spline(pts) {                                     // centripetal Catmull-Rom
  const ext = (a, b) => [2 * a[0] - b[0], 2 * a[1] - b[1]];
  const q = [ext(pts[0], pts[1]), ...pts, ext(pts[pts.length - 1], pts[pts.length - 2])], out = [];
  const L = (a, b, ta, tb, t) => [0, 1].map(j => a[j] * (tb - t) / (tb - ta) + b[j] * (t - ta) / (tb - ta));
  for (let i = 1; i < q.length - 2; i++) {
    const P = q.slice(i - 1, i + 3), T = [0];
    for (let j = 0; j < 3; j++) T.push(T[j] + Math.sqrt(hypot(P[j], P[j + 1])));
    for (let n = 0; n < 80; n++) {
      const t = T[1] + (T[2] - T[1]) * n / 80;
      const A = [0, 1, 2].map(j => L(P[j], P[j + 1], T[j], T[j + 1], t)), B = [0, 1].map(j => L(A[j], A[j + 1], T[j], T[j + 2], t));
      out.push(L(B[0], B[1], T[1], T[2], t));
    }
  }
  out.push(pts[pts.length - 1]); return out;
}
function track(s) {
  const lw = LW(), m = place(s, phone ? 325 : 150), k = m.k, svg = s.svg, u = clamp(k, .8, 1.5);
  const ring = (cx, cy, R, sx, sy, ph) => Array.from({length:361}, (_, i) => {
    const t = i / 360 * 2 * Math.PI, r = R * (1 + .085 * Math.cos(2 * t + ph) + .045 * Math.cos(3 * t + ph * 1.7));
    return [m.X(cx + r * sx * Math.cos(t)), m.Y(cy + r * sy * Math.sin(t))];
  });
  const rings = phone ? [50,112,174].map(R => ring(292,522,R,1,1.1,.9)).concat([62,118,174].map(R => ring(8,806,R,1.05,.95,2.4)))
    : [92,188,284,380].map(R => ring(1130,545,R,1.22,.98,.9)).concat([180,276,372].map(R => ring(90,930,R,1.2,.92,2.4)));
  const route = (phone ? [[-20,706],[92,668],[206,690],[300,612],[250,500],[150,440],[190,352],[310,336]]
    : [[-24,672],[200,614],[440,692],[680,656],[826,556],[916,414],[1080,320],[1264,370],[1350,520]]).map(p => [m.X(p[0]), m.Y(p[1])]);
  const rw = phone ? 9 : 10, dot = phone ? 9 : 12 * u, fs = phone ? 18 : Math.max(16, 20 * Math.min(k, 1.5));
  const mask = S('mask', {id:'gaps', maskUnits:'userSpaceOnUse', x:0, y:0, width:s.w, height:s.h}, svg);
  S('rect', {width:s.w, height:s.h, fill:'#fff'}, mask);
  const lines = S('g', {mask:'url(#gaps)'}, svg);
  rings.forEach(q => stroke(lines, poly_(q) + 'Z', NAVY, lw));
  let extra = 0, pts = spline(route);
  if (route[0][0] > -20) {                                 // wider than the drawing: the track still comes in from the edge
    const lead = [[-24, route[0][1] + 30], route[0]];
    pts = spline([lead[0], ...route]);
    const c0 = arclen(pts); extra = c0[80];
  }
  const c = arclen(pts), total = c[c.length - 1], at = km => extra + km / 214 * (total - extra);
  const d = poly_(pts);
  const done = stroke(svg, d, OFF, rw, {pathLength:1});
  const KMS = [50,100,150,200,214];
  let avoid = [], avoidDots = [], route_ = pts.filter((_, i) => !(i % 2));
  rings.forEach(q => { avoid = avoid.concat(q); });
  const dots = KMS.map(km => along(pts, c, at(km))[0]);
  dots.forEach(([x, y]) => { for (let i = 0; i < 76; i++) { const v = [x + (dot + lw / 2) * Math.cos(i / 12), y + (dot + lw / 2) * Math.sin(i / 12)]; avoid.push(v); avoidDots.push(v); } });
  const taken = [], keep = s.keep;
  const marks = KMS.map((km, n) => {
    const [x, y] = dots[n], g = S('g', {}, svg);
    const circle = S('circle', {cx:x, cy:y, r:dot, fill:km === 214 ? YELLOW : OFF, stroke:NAVY, 'stroke-width':lw}, g);
    const t = S('text', {class:'b'}, g); t.textContent = `${km} km`; t.style.fontSize = fs + 'px'; t.style.fill = NAVY;
    const tw = phone ? t.getComputedTextLength() : t.textContent.length * fs * .58, th = fs * 1.25;
    const near = (p, bx, by, mx, my) => p[0] > bx - mx && p[0] < bx + tw + mx && p[1] > by - my && p[1] < by + th + my;
    const free = (bx, by, soft) => {
      if (bx < 22 || bx + tw > s.w - 22 || by < 2 || by + th > s.h - 18) return false;
      if (keep.some(r => bx < r.r + 8 && bx + tw > r.x - 8 && by < r.b + 8 && by + th > r.y - 8)) return false;
      const clear = phone ? rw / 2 + 12.5 : 0;
      if (route_.some(p => near(p, bx, by, phone ? clear : 8 , phone ? clear : 6))) return false;
      if ((soft ? avoidDots : avoid).some(p => near(p, bx, by, phone ? 4 : 8, phone ? 1 : 6))) return false;
      return !taken.some(([a, b, cw, ch]) => bx < a + cw + 14 && a < bx + tw + 14 && by < b + ch + 6 && b < by + th + 6);
    };
    const find = (soft, from, to) => {
      for (let dist = from; dist < to; dist += 3) for (let deg = 0; deg < 360; deg += 10) {
        const ux = Math.cos(deg * Math.PI / 180), uy = Math.sin(deg * Math.PI / 180);
        const bx = x + ux * (dist + tw / 2 * Math.abs(ux)) - tw / 2, by = y + uy * (dist + th / 2 * Math.abs(uy)) - th / 2;
        if (free(bx, by, soft)) return [bx, by];
      }
    };
    // close to its own dot first; if the contours leave no room, sit across one and break the line there, as on a map
    let gap = null;
    const reach = dot + (!phone && k >= .8 ? 90 : 34);
    let best = find(false, dot + 6, reach);
    if (!best) { best = find(true, dot + 6, reach); if (best) gap = S('rect', {x:best[0] - 4, y:best[1], width:tw + 8, height:th, fill:'#000', opacity:0}, mask); }
    best = best || find(false, reach, 170);
    best = best || [x + 20, y - 30];
    taken.push([best[0], best[1], tw, th]);
    set(t, {x:best[0].toFixed(1), y:(best[1] + fs).toFixed(1)});
    return {g, km, circle, t, x, y, gap, at:at(km)};
  });
  s.draw = q => {
    const e = ease(q), L = total * e;
    trace(done, e); set(done, {opacity:e > .001 ? 1 : 0});
    marks.forEach(mk => {
      const t = ease((L - mk.at) / (total * .015) + 1);
      set(mk.g, {opacity:t > 0 ? 1 : 0});
      set(mk.circle, {r:dot * t, fill:mk.km === 214 ? YELLOW : OFF});
      mk.t.style.opacity = t;
      if (mk.gap) set(mk.gap, {opacity:t});               // the contour opens only as its label lands
    });
    s.num.textContent = `${Math.round(214 * clamp((L - extra) / (total - extra)))} km`;
  };
}

/* ---- halls: one plain hall, then the 38 squares ---- */
function halls(s) {
  const lw = LW(), m = place(s, phone ? 380 : 190), k = m.k, svg = s.svg;
  const [cx, half, apex, eave, gr, over, dw, dh, ww, wh, wy, xs] = phone ? [195,156,388,520,696,20,72,106,36,66,582,[72,119]] : [1010,340,196,476,742,44,150,204,78,132,548,[150,258]];
  const X = m.X, Y = m.Y, L = cx - half, R = cx + half, drop = over * (eave - apex) / half;
  const lines = [
    `M0 ${Y(gr)}H${s.w}`,
    `M${X(L)} ${Y(gr)}V${Y(eave)}`, `M${X(R)} ${Y(gr)}V${Y(eave)}`,
    `M${X(L - over)} ${Y(eave + drop)}L${X(cx)} ${Y(apex)}L${X(R + over)} ${Y(eave + drop)}`,
    `M${X(cx - dw / 2)} ${Y(gr)}V${Y(gr - dh)}H${X(cx + dw / 2)}V${Y(gr)}`, `M${X(cx)} ${Y(gr)}V${Y(gr - dh)}`
  ].map(d => stroke(svg, d, OFF, lw, {pathLength:1}));
  const wins = [];
  xs.forEach(off => [-1, 1].forEach(sd => wins.push(S('rect', {x:X(cx + sd * off - ww / 2), width:ww * k, fill:YELLOW}, svg))));
  const squares = [];
  if (phone) {
    const x0 = 20, x1 = s.w - 20, size = Math.min(13 * Math.min(k, 1.5), (x1 - x0) / 19 * .72), pitch = (x1 - x0 - size) / 18, y = Y(gr) + 20 * k;
    for (let i = 0; i < 38; i++) squares.push(S('rect', {x:x0 + (i % 19) * pitch, y:y + Math.floor(i / 19) * size * 1.55, width:size, height:size, fill:YELLOW, class:'mk'}, svg));
  } else {
    const x0 = 44 * clamp(k, .4, 1.8), x1 = s.w - x0, size = Math.min(22 * clamp(k, .4, 1.8), (x1 - x0) / 38 * .621), y = Y(gr) + 36 * k;
    for (let i = 0; i < 38; i++) squares.push(S('rect', {x:x0 + i * (x1 - x0 - size) / 37, y, width:size, height:size, fill:YELLOW, class:'mk'}, svg));
  }
  s.draw = q => {
    const t = phase(q, 0, .4), w = phase(q, .38, .56), n = Math.round(38 * phase(q, .55, 1));
    lines.forEach(l => trace(l, t));
    wins.forEach(el => set(el, {y:Y(wy + wh) - wh * k * w, height:wh * k * w}));
    squares.forEach((el, i) => set(el, {opacity:i < n ? 1 : 0}));
    s.num.textContent = n;
  };
}

/* ---- lessons: five lanes, a yellow line in each with a white dot at its front ---- */
function lessons(s) {
  const lw = LW(), svg = s.svg, u = s.u;
  const lanes = D.lanes.map(([name, slugs]) => ({name, slugs, total:slugs.reduce((a, v) => a + bySlug.get(v).lessons, 0)})).sort((a, b) => b.total - a.total);
  const k = phone ? Math.min(s.w / 390, 1.4) : Math.min(s.w / 1440, s.h / 840);
  const top = Math.max(s.wb + (phone ? 18 : 14), s.h - (phone ? 532 : 518) * k);
  const lane = Math.min((s.h - (phone ? 8 : 13 * k) - top) / 5, (phone ? 104 : 101) * Math.max(k, 1));
  const oneRow = !phone && lane < 62;
  const m = phone ? 20 : 44 * u, ns = phone ? Math.max(16, 18 * Math.min(u, 1.2)) : Math.max(16, 22 * u), vs = phone ? Math.max(18, 22 * Math.min(u, 1.2)) : Math.max(18, 30 * u);
  const th = phone ? 11 : Math.max(10, 14 * clamp(k, .6, 1.6)), r = phone ? 10 : th;
  let x0 = phone ? 25 : m + 7 * u;
  const rows = lanes.map((l, i) => {
    const y = s.h - (phone ? 8 : 13 * k) - (5 - i) * lane;
    if (i) stroke(svg, `M0 ${y}H${s.w}`, OFF, lw);
    const name = S('text', {class:'b'}, svg); name.textContent = l.name; name.style.fontSize = ns + 'px'; name.style.fill = OFF;
    return {...l, y, name};
  });
  let full = phone ? s.w - 60 : s.w - x0 - 173 * u;
  if (oneRow) { x0 = m + Math.max(...rows.map(l => l.name.getComputedTextLength())) + 24; full = s.w - x0 - 96; }
  rows.forEach(l => {
    l.ly = l.y + (oneRow ? lane / 2 : phone ? Math.min(66, lane * .65) : Math.min(68 * Math.max(k, 1), lane * .673));
    set(l.name, {x:m, y:oneRow ? l.ly + ns * .34 : l.y + Math.min(phone ? 19 : 19 * Math.max(k, 1), lane * .19) + ns * .95});
    l.bar = stroke(svg, '', YELLOW, th);
    l.dot = S('circle', {r, cy:l.ly, fill:OFF}, svg);
    l.val = S('text', {}, svg); l.val.style.cssText = `font:600 ${vs}px Sora,sans-serif;letter-spacing:-.03em;fill:${OFF}`;
    if (phone) {
      set(l.val, {x:s.w - 20, 'text-anchor':'end', y:l.y + Math.min(16, lane * .16) + vs});
      l.val.textContent = fmt(l.total);
      const room = s.w - m - 20 - l.val.getComputedTextLength() - 12;
      if (l.name.getComputedTextLength() > room) l.name.textContent = l.name.textContent.replace(' Island (', ' (');
      if (l.name.getComputedTextLength() > room) l.name.style.fontSize = '16px';
    }
  });
  const max = rows[0].total;
  s.draw = q => {
    const e = ease(q);
    rows.forEach(l => {
      const len = full * l.total / max * e, end = x0 + len;
      set(l.bar, {d:`M${x0} ${l.ly}H${end}`, opacity:e > .001 ? 1 : 0});
      set(l.dot, {cx:end});
      l.val.textContent = fmt(Math.round(l.total * e));
      if (!phone) set(l.val, {x:end + Math.max(r + 8, 30 * u), y:l.ly + vs * .36});
    });
    s.num.textContent = fmt(Math.round(94 * e) * 100);
  };
}
function layoutPaid() {
  const H_ = VH - 60;
  const u = phone ? Math.min(W / 390, H_ / 700, 1.3) : clamp(Math.min(W / 1440, H_ / 840), .4, 1.8);
  $('#paid').style.setProperty('--u', u.toFixed(4));
  scenes.forEach((s, k) => {
    s.el.style.transform = '';
    s.num.textContent = [fmt(186000), '214 km', '38', '9,400'][k];
    const a = s.art.getBoundingClientRect();
    s.w = a.width; s.h = a.height; s.u = u;
    s.keep = [...$('.step', s.el).children].filter(c => c.offsetHeight).map(c => { const g = document.createRange(); g.selectNodeContents(c); const r = g.getBoundingClientRect(); return {x:r.left - a.left, y:r.top - a.top, r:r.right - a.left, b:r.bottom - a.top}; });
    s.wb = Math.max(0, ...s.keep.map(r => r.b));
    s.svg.replaceChildren(); set(s.svg, {viewBox:`0 0 ${s.w} ${s.h}`});
    [plants, track, halls, lessons][k](s);
    s.q = -1;
  });
}
function drawPaid(p) {
  let changed = false;
  scenes.forEach((s, k) => {
    const cover = k ? ease((k - p - .3) / .55) : 0;
    s.el.style.transform = `translateY(${cover * 100}%)`;
    s.el.style.visibility = cover >= 1 ? 'hidden' : '';
    // each picture draws once its screen has arrived, and is finished at its step
    const span = k ? .42 : .35, q = still.matches ? 1 : clamp((p - k + span) / span);
    if (q === s.q || !s.draw) return;
    s.q = q; changed = true;
    s.draw(q);
  });
  return changed;
}

/* ======== chapter 6: how the fund works ================================ */
const flow = $('#flow'), flowSvg = S('svg', {'aria-hidden':'true'}, flow), curveSvg = S('svg', {role:'img', 'aria-label':'What NZ$1,000 could become'}, flow);
curveSvg.style.cssText = 'position:absolute';
flowSvg.style.cssText = 'position:absolute';
let F = null;
function layoutMoney() {
  const stack = phone || short;
  const A = phone ? {x:16, y:72, w:W - 32, h:cuts.money[2] - 84} : short ? {x:TW + 8, y:72, w:W - TW - 24, h:VH - 84}
    : {x:40, y:Math.max(300, VH * .36) + (W < 1380 ? 44 : 0), w:W - 80, h:VH - Math.max(300, VH * .36) - (W < 1380 ? 72 : 28)};
  for (const s of [flowSvg, curveSvg]) { Object.assign(s.style, {left:A.x + 'px', top:A.y + 'px', width:A.w + 'px', height:A.h + 'px'}); set(s, {viewBox:`0 0 ${A.w} ${A.h}`}); }
  const toy = phone ? cuts.money[3] - 84 : A.h;
  Object.assign(curveSvg.style, {height:toy + 'px'}); set(curveSvg, {viewBox:`0 0 ${A.w} ${toy}`});
  flowSvg.replaceChildren(); flowSvg.style.overflow = 'visible';
  const tints = ['#3157e0', '#7f97ec', '#b4c2f4', '#0b1440'], ink = [OFF, NAVY, NAVY, OFF];
  const [ret, grants, run] = [D.move[1][1], -D.move[2][1], -D.move[3][1]], stays = ret - grants - run;
  const text = (x, y, s, parent, attrs = {}, size) => { const t = S('text', {x, y, ...attrs}, parent); t.textContent = s; if (size) t.style.fontSize = size + 'px'; return t; };
  const g1 = S('g', {}, flowSvg), g2 = S('g', {}, flowSvg), g3 = S('g', {}, flowSvg), blocks = S('g', {}, flowSvg);
  const names = S('g', {}, flowSvg);
  // a label, always placed clear of the bands
  const plate = (x, y, lines, parent, anchor = 'start') => {
    const g = S('g', {}, parent);
    let dy = y;
    lines.forEach(([s, big]) => { dy += big ? 40 : 0; text(x, dy, s, g, {'text-anchor':anchor, class:big ? 'big' : 'b'}, big ? (phone ? 30 : 40) : (phone ? 16 : 18)); dy += big ? 8 : 22; });
    return g;
  };
  // where the four investments sit: as one block, then in place
  const horiz = !stack, segs = [], seg = [];
  let acc = 0, ay = 0;
  D.assets.forEach((x, i) => {
    const share = x[1] / 100;
    const whole = horiz ? {x:acc * A.w, y:0, w:share * A.w, h:A.h} : {x:0, y:acc * A.h, w:A.w, h:share * A.h};
    const gap = horiz ? {x:whole.x + (i ? 5 : 0), y:0, w:whole.w - (i ? 5 : 0), h:A.h} : {x:0, y:whole.y + (i ? 5 : 0), w:A.w, h:whole.h - (i ? 5 : 0)};
    const h = share * (A.h - 36), bar = {x:A.w * .18, y:ay, w:24, h};
    ay += h + 12; acc += share;
    const el = S('rect', {fill:tints[i]}, blocks), label = S('g', {}, blocks);
    const words = x[0] === 'New Zealand shares' ? ['New Zealand', 'shares'] : x[0] === 'Fixed interest and cash' ? ['Fixed interest', 'and cash'] : x[0] === 'International shares' ? ['International', 'shares'] : [x[0]];
    if (horiz) {
      const named = words.map((w, n) => { const t = text(14, 32 + n * 24, w, label, {class:'b', fill:ink[i]}, 20); t.style.fill = ink[i]; return t; });
      const widest = Math.max(...named.map(t => t.getComputedTextLength())), room = gap.w - 16;
      if (widest + 12 > room) named.forEach(t => { t.setAttribute('x', 8); t.style.fontSize = Math.min(20, Math.floor(20 * room / widest * 2) / 2) + 'px'; });
      const pc = text(14, A.h - 22, `${x[1]}%`, label, {class:'big'}, Math.min(64, A.w * share * .34)); pc.style.fill = ink[i];
    } else text(12, Math.max(20, share * A.h / 2 + 6), `${x[0]} ${x[1]}%`, label, {class:'b'}, 17).style.fill = ink[i];
    seg.push({el, label, whole, gap, bar});
  });
  const one = S('g', {}, blocks);
  const allRect = S('rect', {x:0, y:0, width:A.w, height:A.h, fill:COBALT}, one);
  const big = text(A.w / 2, A.h / 2 + (phone ? 4 : 24), 'NZ$1.24b', one, {class:'big', 'text-anchor':'middle'}, Math.min(phone ? 68 : 200, A.w * .18)); big.style.fill = OFF;
  text(A.w / 2, A.h / 2 + (phone ? 40 : 84), 'invested', one, {class:'b', 'text-anchor':'middle'}, phone ? 18 : 28).style.fill = OFF;
  F = {A, seg, one, blocks, g1, g2, g3, names, dash:[], clips:[], phone:stack, toy, first:phone ? cuts.money[0] - 84 : A.h, second:phone ? cuts.money[1] - 84 : A.h};
  const rows = [...D.themes.map((t, j) => [t.name, themes[j], D.colours[j]]), ['Running the Fund', run, '#8a93b8'], ['Stayed invested', stays, NAVY]];
  if (stack) {                                              // phones, either way up: plain bars
    text(0, A.h * .22, 'Return after costs', g2, {class:'b'}, 20); text(0, A.h * .22 + 66, 'NZ$85.9m', g2, {class:'big'}, 56);
    F.retBar = S('rect', {x:0, y:A.h * .22 + 92, height:Math.max(40, F.second - A.h * .22 - 96), fill:COBALT, width:0}, g2);
    const h2 = A.h / rows.length;
    F.bars = rows.map((row, i) => { text(0, i * h2 + 17, `${row[0]} ${money(row[1])}`, g3, {class:'b'}, 17); return {el:S('rect', {x:0, y:i * h2 + 24, height:Math.max(8, h2 - 30), fill:row[2], width:0}, g3), w:A.w * row[1] / stays}; });
    return;
  }
  const U = v => v * A.w, V = v => v * A.h, bar = 24, narrow = A.w < 1300, aX = U(.18), nX = U(narrow ? .38 : .42), sX = U(narrow ? .54 : .61), tX = U(A.w < 900 ? .66 : narrow ? .7 : .8);
  const clip = id => { const c = S('clipPath', {id}, flowSvg); return S('rect', {x:0, y:-100, height:A.h + 160, width:0}, c); };
  F.clips = [clip('clipA'), clip('clipB')];
  F.clips[1].setAttribute('x', nX);
  set(g2, {'clip-path':'url(#clipA)'}); set(g3, {'clip-path':'url(#clipB)'});
  const ribbon = (x0, a0, a1, x1, b0, b1, fill, parent, op) => {
    const mx = (x0 + x1) / 2;
    S('path', {d:`M${x0} ${a0}C${mx} ${a0} ${mx} ${b0} ${x1} ${b0}V${b1}C${mx} ${b1} ${mx} ${a1} ${x0} ${a1}Z`, fill, opacity:op}, parent);
    F.dash.push(S('path', {d:`M${x0} ${(a0 + a1) / 2}C${mx} ${(a0 + a1) / 2} ${mx} ${(b0 + b1) / 2} ${x1} ${(b0 + b1) / 2}`, fill:'none', stroke:'#fff', 'stroke-width':4, 'stroke-dasharray':'2 24', 'stroke-linecap':'round'}, parent));
  };
  // investments into the return
  let ny = V(.3);
  D.assets.forEach((x, i) => {
    const fh = x[1] / 100 * V(.6), b = seg[i].bar;
    ribbon(aX + bar, b.y, b.y + b.h, nX, ny, ny + fh, tints[i], g2, .42);
    const named = plate(aX - 14, b.y + b.h / 2 - 6, [[x[0]], [`${x[1]}%`]], names, 'end');
    if (named.firstChild.getComputedTextLength() > A.x + aX - 22) {
      named.remove();
      const cut = x[0].lastIndexOf(' and ') > 0 ? x[0].lastIndexOf(' and ') : x[0].lastIndexOf(' ');
      plate(aX - 14, b.y + b.h / 2 - 17, [[x[0].slice(0, cut)], [x[0].slice(cut + 1)], [`${x[1]}%`]], names, 'end');
    }
    ny += fh;
  });
  S('rect', {x:nX, y:V(.3), width:bar, height:V(.6), fill:NAVY}, g2);
  plate(nX + bar / 2 - (narrow ? 50 : 0), narrow ? -72 : 20, [['7.1% return (drawn larger)'], ['NZ$85.9m', true]], g2, 'middle');
  // the return: grants, running costs and what stayed
  const parts = [['Grants', grants, COBALT, V(.02)], ['Running the Fund', run, '#8a93b8', V(.7)], ['Stayed invested', stays, NAVY, V(.79)]];
  let from = V(.3);
  parts.forEach(([name, v, fill, at]) => {
    const h = v / ret * V(.6);
    ribbon(nX + bar, from, from + h, sX, at, at + h, fill, g3, .36);
    S('rect', {x:sX, y:at, width:bar, height:h, fill}, g3);
    from += h;
  });
  // grants out to the five themes
  let gy = V(.02), ty = 0;
  D.themes.forEach((t, j) => {
    const h = themes[j] / ret * V(.6), th = themes[j] / TOTAL * V(.62) - 4;
    ribbon(sX + bar, gy, gy + h, tX, ty, ty + th, D.colours[j], g3, .6);
    S('rect', {x:tX, y:ty, width:bar, height:th, fill:D.colours[j]}, g3);
    plate(tX + bar + 14, ty + th / 2 + 6, [[`${t.name} ${money(themes[j])}`]], g3);
    gy += h; ty += th + V(.02);
  });
  plate(sX + bar / 2 + (narrow ? 50 : 0), narrow ? -72 : V(.51), [['Grants'], [money(grants), true]], g3, 'middle');
  plate(sX + bar + 14, V(.7) + 12, [[`Running the Fund ${money(run)}`]], g3);
  plate(sX + bar + 14, V(.79) + V(.6) * stays / ret / 2 - 20, [['Stayed invested'], [money(stays), true]], g3);
}
const yrs = $('#yrs'), ret = $('#ret');
function drawCurve(q) {
  const {A} = F, n = +yrs.value, r = +ret.value / 100, value = t => 1000 * Math.pow(1 + r, t);
  const end = value(n), max = Math.max(end, 2000) * 1.1;
  curveSvg.replaceChildren();
  const h = F.toy, size = Math.round(Math.max(48, Math.min(h * .24, A.w * (phone ? .2 : .13), 180))), top = size + 66;
  const base = h - 30, x = t => 8 + t / n * (A.w - 40), y = v => base - v / max * (base - top);
  const pts = Array.from({length:61}, (_, i) => i / 60 * n * q).map(t => `${x(t)} ${y(value(t))}`);
  S('path', {d:`M${pts.join('L')}L${x(n * q)} ${base}H${x(0)}Z`, fill:'#ffd23f'}, curveSvg);
  S('path', {d:`M${pts.join('L')}`, fill:'none', stroke:COBALT, 'stroke-width':phone ? 3 : 4, 'stroke-linecap':'round'}, curveSvg);
  S('path', {d:`M${x(0)} ${base}H${x(n)}`, stroke:NAVY, 'stroke-width':2}, curveSvg);
  S('path', {d:`M${x(0)} ${y(1000)}H${x(n)}`, stroke:NAVY, 'stroke-dasharray':'4 8'}, curveSvg);
  S('circle', {cx:x(n * q), cy:y(value(n * q)), r:phone ? 7 : 9, fill:'#ff7a1a'}, curveSvg);
  const label = (tx, ty, s, attrs) => { S('text', {x:tx, y:ty, ...attrs}, curveSvg).textContent = s; };
  label(x(n), y(1000) + 24, 'NZ$1,000 to start', {class:'b', 'text-anchor':'end'});
  label(x(0), 22, `After ${n} year${n > 1 ? 's' : ''}`, {class:'b'});
  label(x(0), 34 + size, `NZ$${fmt(Math.round(end))}`, {class:'big', style:`font-size:${size}px`});
  label(x(0), base + 22, 'Now', {}); label(x(n), base + 22, `Year ${n}`, {'text-anchor':'end'});
  curveSvg.setAttribute('aria-label', `NZ$1,000 at ${ret.value}% a year for ${n} years could become NZ$${fmt(Math.round(end))}`);
}
[yrs, ret].forEach(s => { s.disabled = false; s.addEventListener('input', () => { $('#yrsOut').textContent = yrs.value; $('#retOut').textContent = `${ret.value}%`; dirty = true; wake(); }); s.addEventListener('focus', () => goStep(money_, 3)); });
function drawMoney(p) {
  const out = ease((p - 2.3) / .4);
  flowSvg.style.opacity = 1 - clamp(out * 2); curveSvg.style.opacity = clamp(out * 2 - 1);
  if (out > .5) drawCurve(still.matches ? 1 : clamp((p - 2.4) / .5));
  const split = still.matches ? 1 : ease((p + .42) / .36);      // one block becomes four
  const move = ease((p - .12) / .45), b = ease((p - .45) / .5), c = ease((p - 1.2) / .65);
  const rect = (a, z, t) => ({x:lerp(a.x, z.x, t), y:lerp(a.y, z.y, t), w:lerp(a.w, z.w, t), h:lerp(a.h, z.h, t)});
  if (F.phone) set(F.one, {transform:`scale(1 ${F.first / F.A.h})`});
  F.one.style.opacity = 1 - clamp(split * 4);
  F.seg.forEach(s => {
    const r = rect(s.whole, s.gap, split);
    if (!F.phone) { const t1 = clamp(move / .35), t2 = clamp((move - .35) / .3), t3 = clamp((move - .65) / .35); r.w = lerp(r.w, s.bar.w, t1); r.y = lerp(r.y, s.bar.y, t2); r.h = lerp(r.h, s.bar.h, t2); r.x = lerp(r.x, s.bar.x, t3); }
    const k = F.phone ? lerp(F.first, F.A.h, clamp((p - .1) / .3)) / F.A.h : 1;
    set(s.el, {x:r.x, y:r.y * k, width:Math.max(0, r.w), height:r.h * k});
    set(s.label, {transform:`translate(${r.x} ${r.y * k})`}); s.label.style.opacity = 1 - clamp(move * 10);
  });
  if (F.phone) {
    F.blocks.style.opacity = 1 - clamp((p - .4) * 5);
    F.g1.style.opacity = 0; F.names.style.opacity = 0;
    F.g2.style.opacity = clamp((p - .55) * 5) * (1 - clamp((p - 1.4) * 5)); F.g3.style.opacity = clamp((p - 1.6) * 5);
    set(F.retBar, {width:F.A.w * ease((p - .55) / .4)});
    const grow = ease((p - 1.55) / .4); F.bars.forEach(bar => set(bar.el, {width:bar.w * grow}));
  } else {
    F.names.style.opacity = clamp((p - .56) * 12);
    set(F.clips[0], {width:F.A.w * .62 * b});
    set(F.clips[1], {width:F.A.w * .66 * c});
    F.g2.style.opacity = b > 0 ? 1 : 0; F.g3.style.opacity = c > 0 ? 1 : 0;
    F.dash.forEach(d => set(d, {'stroke-dashoffset':-p * 260}));
  }
}

/* ======== chapter 7 ===================================================== */
const goalEls = $$('.goal');
function drawNext(p) {
  goalEls.forEach((el, i) => {
    const q = still.matches ? 1 : ease((p + .9 - i * .14) / .62), now = +el.dataset.now, goal = +el.dataset.goal;
    el.style.setProperty('--to', now / goal * q);
    const say = i === 0 ? money : v => fmt(v), end = i === 0 ? `NZ$${goal / 10}m` : fmt(goal);
    $('.rider', el).textContent = say(i === 1 ? Math.round(now * q / 1000) * 1000 : Math.round(now * q));
    $('.gap', el).textContent = `${say(goal - now)} to go to reach ${end}`;
  });
}

/* ======== the loop ====================================================== */
const sections = $$('main>section');
function stepTexts(ch, p, els) {
  const tall = el => [...el.children].reduce((a, c) => a + c.offsetHeight + 14, 0);
  const d0 = Math.max(0, p), lo = Math.floor(d0), gap = (tall(els[lo]) + tall(els[Math.min(els.length - 1, lo + 1)])) / 2 + 36;
  els.forEach((el, i) => {
    if (el.classList.contains('topcopy')) {          // copy above a chart cross-fades where it sits
      const on = Math.abs(d0 - i) <= .5 && i === Math.round(d0);
      el.style.opacity = on ? 1 : 0; el.style.transform = ''; el.classList.toggle('on', on); return;
    }
    const d = d0 - i, o = still.matches ? (Math.abs(d) < .5 ? 1 : 0) : clamp((.8 - Math.abs(d)) * 2.2);
    el.style.opacity = o; el.style.transform = still.matches ? '' : `translateY(${-d * gap}px)`;
    el.classList.toggle('on', Math.abs(d) < .5);
  });
}
const drawers = [
  (p, dt) => { stepTexts(story, p, stepEls); return drawStory(p, dt); },
  p => { drawPaid(p); },
  p => { stepTexts(money_, p, $$('#money .step')); drawMoney(p); },
  p => { drawNext(p); },
];
function target(ch) {
  const y = scrollY - ch.top;
  return y < 0 ? clamp(y / VH, -1, 0) : clamp(y / ch.range, 0, 1) * (ch.n - 1);
}
function goStep(ch, i) {
  if (Math.abs(target(ch) - i) > .3) scrollTo({top:ch.top + ch.range * i / (ch.n - 1), behavior:'auto'});
  wake();
}
const RATE = 3;
let raf = 0, last = 0;
function wake() { if (!raf && !document.hidden) raf = requestAnimationFrame(frame); }
function frame(now) {
  raf = 0;
  const dt = Math.min(.05, last ? (now - last) / 1000 : .016); last = now;
  let again = false;
  chapters.forEach((ch, i) => {
    const near = scrollY + VH > ch.top - 40 && scrollY < ch.top + ch.el.offsetHeight + 40;
    const t = target(ch), goal = still.matches ? Math.round(Math.max(0, t)) : t;
    let p = ch.p;
    if (still.matches || !near) p = goal;
    else {                                      // settles in about 150ms, and never plays more than RATE steps a second
      p += clamp((goal - p) * (1 - Math.exp(-dt / .05)), -RATE * dt, RATE * dt); if (Math.abs(goal - p) < .001) p = goal;
    }
    if (p !== ch.p || dirty) { ch.p = p; const more = drawers[i](p, dt); if (more) again = true; }
    if (p !== goal) again = true;
  });
  dirty = again && dirty;
  if (again) { dirty = dirty || !!storyBusy(); raf = requestAnimationFrame(frame); } else { last = 0; dirty = false; }
}
function storyBusy() {
  if (!weights) return false;
  return weights.some((w, j) => Math.abs(w - (openBand < 0 ? themes[j] / TOTAL : j === openBand ? (phone ? .6 : .58) : (phone ? .1 : .105))) > .001);
}
const tallies = $$('.interlude').map(el => ({el, b:$('.tally', el), q:-1}));
function tally() {
  tallies.forEach(t => {
    const q = still.matches ? 1 : clamp((innerHeight * .7 - t.el.getBoundingClientRect().top) / (innerHeight * .8));
    if (q === t.q) return;
    t.q = q;
    const n = +t.b.dataset.count, dp = +t.b.dataset.dp;
    t.b.textContent = (n * ease(q)).toFixed(dp);
  });
}
function onScroll() {
  tally();
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.transform = `scaleX(${max ? clamp(scrollY / max) : 0})`;
  current();
  loosen();
  wake();
}

/* ======== the sections ================================================== */
const IDS = ['open', 'story', 'paid', 'money', 'next', 'copy'];
const nav = $('#sections'), menu = $('#menu'), slider = $('#under');
const links = $$('a[href^="#"]', nav);
let here = null;
function underline() {
  const a = links.find(l => l.hasAttribute('aria-current'));
  slider.style.opacity = a ? 1 : 0;
  if (a) slider.style.transform = `translateX(${a.offsetLeft}px) scaleX(${a.offsetWidth / 100})`;
}
function current() {
  let id = null;
  sections.forEach(s => { if (s.id && s.id !== 'open' && s.getBoundingClientRect().top < VH * .5) id = s.id; });
  if (id === here) return;
  here = id;
  links.forEach(a => { if (a.hash === '#' + id) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
  const a = links.find(l => l.hash === '#' + id);
  $('#now').textContent = a ? a.textContent : 'Sections';
  underline();
}
function sheet(open, back) {
  if (open === nav.classList.contains('shown')) return;
  nav.classList.toggle('shown', open); menu.setAttribute('aria-expanded', String(open));
  if (!open && back) menu.focus({preventScroll:true});
}
menu.addEventListener('click', () => sheet(!nav.classList.contains('shown')));
addEventListener('pointerdown', e => { if (!e.target.closest('#sections,#menu')) { if (nav.classList.contains('shown')) { e.preventDefault(); sheet(false, true); } } });

/* a section starts at its first step; a jump goes straight there and lands fully drawn */
const startOf = id => id === 'open' ? 0 : Math.round($('#' + id).offsetTop);
function settle() { chapters.forEach(ch => { ch.p = target(ch); }); dirty = true; onScroll(); }
function jump(y) { aim = null; held = false; loosen(y); scrollTo({top:y, behavior:'instant'}); settle(); }
history.scrollRestoration = 'manual';
const keep = () => history.replaceState({y:scrollY}, '');
addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'), id = a && a.hash.slice(1);
  if (!a || !IDS.includes(id) || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  sheet(false);
  keep();
  if (location.hash === a.hash) history.replaceState(null, '', a.hash); else history.pushState(null, '', a.hash);
  jump(startOf(id));
  const h = $(`#${id} ${id === 'open' ? 'h1' : 'h2'}`); h.tabIndex = -1; h.focus({preventScroll:true});
});
addEventListener('popstate', e => {
  const id = location.hash.slice(1);
  sheet(false);
  if (e.state && e.state.y != null) jump(e.state.y); else if (IDS.includes(id)) jump(startOf(id)); else if (!id) jump(0);
});
addEventListener('pagehide', keep);

/* ======== the stops: each step, each photograph, the opening and Your copy ==== */
/* one flick moves one step on touch screens, up to the start of Your copy. The approach follows the homepage, with its
   Safari notes: snapping comes off once well inside the free area below, or Safari returns to the last stop when anything moves */
const touch = matchMedia('(hover: none) and (pointer: coarse)'), pool = [];
let stopsAt = [0], restAt = Infinity, fitting = false, snapping = false, held = false, down = false, aim = null, idle = 0, tall = 0;
function loosen(y = scrollY) { root.classList.toggle('free', snapping && !held && y > restAt + 8); }
function fits() {
  const need = el => { const s = getComputedStyle(el); return [...el.children].filter(c => c.offsetHeight).reduce((a, c) => a + c.offsetHeight + parseFloat(getComputedStyle(c).marginTop), parseFloat(s.paddingTop) + parseFloat(s.paddingBottom)); };
  const room = i => !phone ? VH - 60 : VH - (i < 3 ? cuts.years + cuts.fig : i < 6 ? cuts.bands : VH * (VH < 700 ? .42 : .48));
  return $('#open').offsetHeight <= VH + 2 &&
    stepEls.every((el, i) => need(el) <= room(i) + 1) &&
    (phone || $$('#money .step').every(el => need(el) <= VH - 59)) &&
    $$('#paid .scene .step').every(el => el.offsetTop + el.offsetHeight <= VH + 1) &&
    $('#next .goals').offsetHeight <= VH - 59;
}
function stops() {
  const at = [0];
  sections.forEach(s => {
    const ch = chapters.find(c => c.el === s);
    if (ch) for (let i = 0; i < ch.n; i++) at.push(Math.round(ch.top + ch.range * i / Math.max(1, ch.n - 1)));
    else if (s.classList.contains('interlude')) at.push(Math.round(s.offsetTop + (s.offsetHeight - VH) / 2));
  });
  restAt = startOf('copy'); at.push(restAt); stopsAt = at;
  snapping = fitting && !still.matches && touch.matches && (window.visualViewport?.scale || 1) <= 1.01 && parseFloat(getComputedStyle(root).fontSize) <= 18;
  pool.forEach(e => { e.style.display = 'none'; });
  const end = document.documentElement.scrollHeight;
  while (pool.length < at.length) { const e = H('div', 'stop', document.body); e.setAttribute('aria-hidden', 'true'); pool.push(e); }
  pool.forEach((e, i) => {
    if (!snapping || i >= at.length) return;
    e.style.display = '';
    e.style.top = at[i] + 'px';
    e.style.height = (at[i] === restAt ? Math.max(1, end - restAt - 1) : 1) + 'px';
  });
  root.classList.toggle('snapping', snapping);
  loosen();
}
new ResizeObserver(() => { const h = document.body.offsetHeight; if (h !== tall) { tall = h; if (W) requestAnimationFrame(stops); } }).observe(document.body);
window.visualViewport?.addEventListener('resize', () => { if (touch.matches && snapping !== (window.visualViewport.scale <= 1.01)) requestAnimationFrame(stops); });
/* snapping stays on for the whole of a touch and its glide, so a flick up from the free area still stops at Your copy */
const rest = () => { clearTimeout(idle); idle = setTimeout(() => { if (down) return; held = false; aim = null; loosen(); }, 220); };
addEventListener('touchstart', () => { down = held = true; aim = null; root.classList.remove('free'); }, {passive:true});
['touchend', 'touchcancel'].forEach(n => addEventListener(n, () => { down = false; rest(); }, {passive:true}));
addEventListener('scroll', rest, {passive:true});
addEventListener('wheel', () => { aim = null; }, {passive:true});
/* keys move one step at a time up to Your copy, so that no step is skipped unseen; below it they scroll as usual */
addEventListener('keydown', e => {
  if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || still.matches || !fitting || nav.classList.contains('shown')) return;
  const space = e.key === ' ';
  if (e.target.closest('input,select,textarea') || (space && e.target.closest('button,a,[role=button]'))) return;
  const dir = (space && !e.shiftKey) || e.key === 'PageDown' || e.key === 'ArrowDown' ? 1 : (space && e.shiftKey) || e.key === 'PageUp' || e.key === 'ArrowUp' ? -1 : 0;
  if (!dir) return;
  const at = aim ?? scrollY;
  let to;
  if (dir > 0) to = stopsAt.find(y => y > at + 4);
  else if (at <= restAt + 4) to = stopsAt.filter(y => y < at - 4).pop();
  else if (at - innerHeight < restAt) to = restAt;
  if (to === undefined) return;
  e.preventDefault();
  aim = to; loosen(to); scrollTo({top:to, behavior:'smooth'}); rest();
});

/* ======== your copy ===================================================== */
function placeCover() { const el = $('#cover'); if (el.firstElementChild) el.firstElementChild.style.transform = `scale(${el.clientWidth / 794})`; }
$$('.ticks input').forEach(i => { i.disabled = false; i.addEventListener('change', paper); });
const printButton = $('#print');
printButton.disabled = false;
const printReady = () => Promise.all([...$$('#paper img').map(i => i.decode().catch(() => {})), document.fonts.ready]);
printButton.addEventListener('click', async () => { near_ = true; paper(); await printReady(); window.print(); });
addEventListener('beforeprint', () => { if (!near_) { near_ = true; paper(); } });
new IntersectionObserver((es, o) => { if (es.some(e => e.isIntersecting)) { o.disconnect(); near_ = true; paper(); } }, {rootMargin:'900px'}).observe($('#copy'));

/* ======== start ========================================================= */
let seen = '', timer = 0;
// height of one step's copy on a phone, so the chart can have all the rest
let cuts = null;
function measure() {
  const tall = el => { const s = getComputedStyle(el), k = [...el.children].filter(c => c.offsetHeight); return k.reduce((a, c) => a + c.offsetHeight + parseFloat(getComputedStyle(c).marginTop), 0) + parseFloat(s.paddingTop) + parseFloat(s.paddingBottom) + 8; };
  const st = $$('#story .step'), mo = $$('#money .step');
  st.concat(mo).forEach(el => el.style.top = '');
  if (phone) $('.yearfig b').textContent ||= 'NZ$48.6m';
  const fig = phone ? $('.yearfig').offsetHeight + 6 : 0;
  cuts = !phone ? null : {
    fig, years:VH - Math.max(...st.slice(0, 3).map(tall)) - fig, bands:VH - Math.max(...st.slice(3, 6).map(tall)),
    money:mo.map(el => VH - tall(el))
  };
  $('.yearfig').style.top = phone ? `${cuts.years + 4}px` : '';
  $('#money .steps').style.top = phone ? `${Math.min(...cuts.money)}px` : '';
  if (phone) mo.forEach((el, i) => el.style.top = `${cuts.money[i] - Math.min(...cuts.money)}px`);
}
function layout() {
  W = root.clientWidth; VH = story.pin.offsetHeight;
  short = VH < 520 && W >= 600;
  phone = !short && (W <= 760 || (W < 1000 && innerHeight > W));
  TW = phone ? W : short ? Math.round(W * .44) : Math.round(clamp(W * .32, 360, 500));
  root.style.setProperty('--tw', TW + 'px');
  chapters.forEach(ch => { ch.top = ch.el.offsetTop; ch.range = Math.max(1, ch.el.offsetHeight - VH); });
  insides.forEach(el => { el.querySelector('img')?.remove(); });
  measure(); layoutStory(); layoutPaid(); layoutMoney(); placeCover();
  fitting = fits(); stops();
  here = undefined; settle();
}
function relayout() {
  const key = [root.clientWidth, story.pin.offsetHeight].join();
  if (key === seen) return;
  seen = key; layout();
}
addEventListener('scroll', onScroll, {passive:true});
addEventListener('resize', () => { clearTimeout(timer); const held = chapters.find(ch => ch.p > .2 && ch.p < ch.n - 1.2), step = held && Math.round(held.p);
  timer = setTimeout(() => { relayout(); if (held) scrollTo(0, held.top + held.range * step / (held.n - 1)); }, 150); });
addEventListener('keydown', e => { if (e.key === 'Escape') { if (nav.classList.contains('shown')) sheet(false, true); else if (openBand >= 0) shapes[openBand].click(); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else wake(); });
still.addEventListener('change', () => { stops(); dirty = true; wake(); });
{ // the figure counts up once as the blocks arrive
  const hero = $('#hero'), t0 = performance.now() + 100;
  const count = now => { const k = ease((now - t0) / 1000); hero.textContent = `NZ$${(48.6 * k).toFixed(1)} million`; if (k < 1) requestAnimationFrame(count); };
  if (!still.matches) requestAnimationFrame(count);
}
[...$('#stack').children].forEach((el, j) => { el.style.width = `${themes[j] / TOTAL * 100}%`; });
paper();
/* a link straight to a section, or a reload, lands there again once the sizes are known, unless the reader has moved */
const was = history.state?.y;
let moved = false;
['touchstart', 'wheel', 'keydown', 'pointerdown'].forEach(n => addEventListener(n, () => { moved = true; }, {passive:true, once:true}));
function landing() {
  const id = location.hash.slice(1);
  if (moved) return;
  if (was != null) jump(was); else if (IDS.includes(id)) jump(startOf(id));
}
relayout(); landing();
document.fonts.ready.then(() => { seen = ''; relayout(); landing(); underline(); });
})();
