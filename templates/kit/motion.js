/* data-rise, data-reveal, data-draw, data-count. */
(function () {
  'use strict';
  window.MOTION = true;
  var doc = document, html = doc.documentElement;
  var els = Array.prototype.slice.call(doc.querySelectorAll('[data-rise],[data-reveal],[data-draw],[data-count]'));
  if (!els.length) return;
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  els.forEach(function (el) {
    if (el.hasAttribute('data-rise') && el.querySelector('[data-line]')) el.setAttribute('data-rise-lines', '');
    if (el.hasAttribute('data-draw')) el.querySelectorAll('path,line,polyline,circle,rect,ellipse').forEach(function (p) { p.setAttribute('pathLength', '1'); });
  });
  if (reduced || !window.IntersectionObserver) { html.classList.add('motion-off'); return; }

  function count(el) {
    var final = el.textContent, m = /\d[\d,]*(\.\d+)?/.exec(el.getAttribute('data-count') || final);
    if (!m || doc.hidden || html.classList.contains('motion-off')) return;
    var shown = /\d[\d,]*(\.\d+)?/.exec(final);
    if (!shown) return;
    var target = parseFloat(m[0].replace(/,/g, '')), dp = m[1] ? m[1].length - 1 : 0, commas = m[0].indexOf(',') > -1, t0 = null;
    function frame(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / 900);
      if (k === 1 || doc.hidden) { el.textContent = final; return; }
      var v = target * (1 - Math.pow(1 - k, 3));
      var s = v.toLocaleString('en-NZ', { minimumFractionDigits: dp, maximumFractionDigits: dp, useGrouping: commas });
      el.textContent = final.slice(0, shown.index) + s + final.slice(shown.index + shown[0].length);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  var watch = new Map(), done = new Set(), fired = false;
  function show(el) {
    if (done.has(el)) return;
    done.add(el);
    el.classList.add('is-in');
    if (el.hasAttribute('data-count')) count(el);
  }
  var io = new IntersectionObserver(function (list) {
    fired = true;
    list.forEach(function (e) {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      (watch.get(e.target) || []).forEach(show);
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  els.forEach(function (el) {
    /* a fully clipped element never intersects, so watch its parent */
    var t = el.hasAttribute('data-reveal') ? el.parentElement : el;
    if (!watch.has(t)) { watch.set(t, []); io.observe(t); }
    watch.get(t).push(el);
  });
  function allNow() { html.classList.add('motion-off'); io.disconnect(); els.forEach(function (el) { el.classList.add('is-in'); done.add(el); }); }
  if (doc.hidden) allNow();
  doc.addEventListener('visibilitychange', function () { if (doc.hidden) allNow(); });
  window.addEventListener('beforeprint', allNow);
  setTimeout(function () {
    if (!fired) return allNow();
    els.forEach(function (el) { if (el.getBoundingClientRect().top < window.innerHeight) show(el); });
  }, 2500);
})();
