/* Folio. 1 setup, 2 dates, 3 menu, 4 the book, 5 the enquiry form. */
(function () {
  'use strict';
  var doc = document, html = doc.documentElement;
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. setup: the stylesheet shows the matching words; a visitor's own photo has no caption of ours */
  function setup() {
    if (!window.TIO) return;
    html.setAttribute('data-setup', TIO.value('setup'));
    var hero = $('.cover-plate img'), cap = $('.cover-plate .cap');
    if (hero && cap) cap.hidden = hero.getAttribute('alt') === 'Your photo';
  }
  /* painter and maker sections live in templates; put in only the chosen setup's, take the rest out */
  var shown = 'photographer', added = [];
  function sections() {
    var key = window.TIO ? TIO.value('setup') : 'photographer';
    if (key === shown) return;
    shown = key;
    added.forEach(function (n) { n.remove(); });
    added = [];
    $$('template[data-setup-only="' + key + '"]').forEach(function (t) {
      Array.prototype.slice.call(t.content.children).forEach(function (n) {
        var copy = doc.importNode(n, true);
        t.parentNode.insertBefore(copy, t);
        added.push(copy);
        TIO.apply(copy);
      });
    });
  }
  /* the enquiry form says painting or piece */
  function pieceWord() { var w = $('[data-piece-word]'); if (w) w.textContent = window.TIO && TIO.value('setup') === 'maker' ? 'A piece' : 'A painting'; }
  setup(); sections(); pieceWord();
  doc.addEventListener('tio:change', function () { setup(); sections(); pieceWord(); });

  /* 2. dates, worked out from today */
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var now = new Date();
  function from(n) { return new Date(now.getFullYear(), now.getMonth() + n, 1); }
  $$('[data-years]').forEach(function (e) { e.textContent = now.getFullYear() - Number(e.getAttribute('data-years')); });
  $$('[data-booking]').forEach(function (e) { e.textContent = MONTHS[from(2).getMonth()]; });
  $$('[data-ago]').forEach(function (e) { var d = from(-Number(e.getAttribute('data-ago'))); e.textContent = MONTHS[d.getMonth()] + ' ' + d.getFullYear(); });

  /* 3. menu */
  var menu = $('#menu'), opener = $('[data-menu-open]');
  if (menu && opener && menu.showModal) {
    opener.addEventListener('click', function () { menu.showModal(); opener.setAttribute('aria-expanded', 'true'); });
    $('[data-menu-close]', menu).addEventListener('click', function () { menu.close(); });
    menu.addEventListener('close', function () { opener.setAttribute('aria-expanded', 'false'); });
  }

  /* 4. the book */
  var book = $('.book');
  if (book) (function () {
    var track = $('.track', book), prev = $('[data-prev]', book), next = $('[data-next]', book);
    var label = $('[data-count-label]', book), live = $('[data-live]', book), dialog = $('.contact', book), all = $('[data-all]', book);
    var narrow = window.matchMedia('(max-width:899px)');
    var spreads = $$('.spread', track), at = 0, timer;
    function items() { return narrow.matches ? $$('.page:not(.blank)', track) : spreads; }
    function width() { return track.clientWidth; }
    function spreadOf(el) { return el.classList.contains('spread') ? el : el.parentNode; }
    function show(i) {
      var n = items().length;
      label.textContent = (i + 1) + ' of ' + n;
      prev.setAttribute('aria-disabled', i === 0 ? 'true' : 'false');
      next.setAttribute('aria-disabled', i === n - 1 ? 'true' : 'false');
    }
    function describe(el) {
      var figs = $$('figure .plate', el);
      if (figs.length) return figs.map(function (img) {
        var cap = $('figcaption', img.parentNode);
        return 'Plate ' + $('.n', cap).textContent + ', ' + $('.n', cap).nextElementSibling.textContent;
      }).join(' ');
      if ($('h1', el)) return 'Title page';
      if ($('.textpage, .lead', el) && !$('.colophon', el) && !el.classList.contains('colophon')) return $('.lead', el).textContent;
      return el.classList.contains('colophon') || $('.colophon', el) ? 'Colophon' : 'Contact sheet';
    }
    function settle() {
      var i = Math.max(0, Math.min(items().length - 1, Math.round(track.scrollLeft / width())));
      book.classList.remove('turning');
      if (i === at) return;
      at = i; show(i);
      var el = items()[i], n = spreadOf(el).getAttribute('data-n');
      live.textContent = describe(el);
      history.replaceState(null, '', n === '1' ? location.pathname + location.search : '#' + n);
    }
    function go(i, instant) {
      i = Math.max(0, Math.min(items().length - 1, i));
      track.scrollTo({ left: i * width(), behavior: instant || still ? 'instant' : 'smooth' });
      show(i);
    }
    function current() { return Math.round(track.scrollLeft / width()); }
    track.addEventListener('scroll', function () {
      if (Math.abs(track.scrollLeft - at * width()) > 4) book.classList.add('turning');
      clearTimeout(timer); timer = setTimeout(settle, 120);
    });
    var want = 0, wanted = 0;
    function step(d) { var t = Date.now(); want = (t - wanted < 500 ? want : current()) + d; want = Math.max(0, Math.min(items().length - 1, want)); wanted = t; go(want); }
    prev.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
    book.addEventListener('keydown', function (e) {
      if (dialog.open || e.altKey || e.ctrlKey || e.metaKey) return;
      var k = e.key;
      if (k === ' ' && /^(BUTTON|A)$/.test(e.target.tagName)) return;
      if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !e.shiftKey)) step(1);
      else if (k === 'ArrowLeft' || k === 'PageUp' || (k === ' ' && e.shiftKey)) step(-1);
      else if (k === 'Home') go(0);
      else if (k === 'End') go(items().length - 1);
      else return;
      e.preventDefault();
    });
    function toPlate(num) {
      var list = items();
      for (var i = 0; i < list.length; i++) {
        var hit = $$('figure .n', list[i]).some(function (s) { return s.textContent === num; });
        if (hit) { go(i); return; }
      }
    }
    all.addEventListener('click', function () { dialog.showModal(); });
    $('[data-close]', dialog).addEventListener('click', function () { dialog.close(); });
    var chosen = null;
    dialog.addEventListener('close', function () { if (chosen) { var n = chosen; chosen = null; track.focus({ preventScroll: true }); toPlate(n); } else all.focus({ preventScroll: true }); });
    $$('button[data-plate]', dialog).forEach(function (b) { b.addEventListener('click', function () { chosen = b.getAttribute('data-plate'); dialog.close(); }); });
    $$('a[data-plate]', track).forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); toPlate(a.getAttribute('data-plate')); }); });
    /* a shared address, #3, opens at that spread without animation */
    function fromHash() {
      var n = parseInt(location.hash.slice(1), 10);
      if (!n || !spreads[n - 1]) return;
      var target = narrow.matches ? $('.page:not(.blank)', spreads[n - 1]) : spreads[n - 1];
      var i = items().indexOf(target);
      go(i, true); at = i;
    }
    fromHash(); show(at);
    window.addEventListener('load', function () { fromHash(); if (location.hash.length > 1) window.scrollTo({ top: 0, behavior: 'instant' }); });
    window.addEventListener('resize', function () { go(Math.min(at, items().length - 1), true); });
    narrow.addEventListener('change', function () { at = 0; go(0, true); });
  })();

  /* 5. the enquiry form */
  var form = $('form');
  if (form) (function () {
    var q = new URLSearchParams(location.search), sent = $('.sent');
    var radios = $$('input[name="about"]', form);
    function choose(v) { radios.forEach(function (r) { r.checked = r.value === v; }); }
    function sync() {
      var v = radios.filter(function (r) { return r.checked; })[0].value;
      $$('[data-for]', form).forEach(function (d) { d.hidden = d.getAttribute('data-for') !== v; });
    }
    if (q.get('piece')) {
      $('[data-piece-radio]').hidden = false; choose('piece'); $('#f-piece').value = q.get('piece').slice(0, 80).trim();
    }
    else if (q.get('plate')) { choose('print'); $('#f-plate').value = q.get('plate').slice(0, 60).trim(); }
    else if (/^(commission|print|other)$/.test(q.get('about') || '')) choose(q.get('about'));
    radios.forEach(function (r) { r.addEventListener('change', sync); });
    sync();
    function error(input, message) {
      var id = input.id + '-err', el = doc.getElementById(id);
      if (!message) { if (el) el.remove(); input.removeAttribute('aria-invalid'); input.removeAttribute('aria-describedby'); return; }
      if (!el) { el = doc.createElement('span'); el.className = 'error'; el.id = id; input.parentNode.appendChild(el); }
      el.textContent = message; input.setAttribute('aria-invalid', 'true'); input.setAttribute('aria-describedby', id);
    }
    function check(input) {
      var v = input.value.trim(), m = '';
      if (input.id === 'f-name' && !v) m = 'Please add your name.';
      if (input.id === 'f-email') m = !v ? 'I need an email address to reply.' : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'That email address doesn’t look right.';
      error(input, m); return !m;
    }
    form.addEventListener('input', function (e) { if (e.target.getAttribute('aria-invalid')) check(e.target); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = [$('#f-name'), $('#f-email')].filter(function (i) { return !check(i); });
      if (bad.length) { bad[0].focus(); return; }
      form.hidden = true; sent.hidden = false; sent.focus();
    });
  })();
})();
