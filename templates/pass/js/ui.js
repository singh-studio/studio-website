/* What every page shares: the clock on the rail, the docket tab, the menu sheet and the small entrances. */
(function () {
  'use strict';
  var doc = document, html = doc.documentElement, NC = window.NC;
  var $ = function (s) { return doc.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(doc.querySelectorAll(s)); };
  var root = $('.statusline').dataset.root;
  function text(s, t) { $$(s).forEach(function (e) { if (e.textContent !== t) e.textContent = t; }); }

  var top = $('.top');
  function measure() { html.style.setProperty('--head-h', top.offsetHeight + 'px'); }
  addEventListener('resize', measure);
  addEventListener('load', measure);
  if (window.ResizeObserver) new ResizeObserver(measure).observe(top);
  measure();

  function tab(now) {
    var o = null, el = $('#tab');
    try { o = JSON.parse(sessionStorage.getItem('nc:order')); } catch (e) {}
    var words = o ? NC.words(now.getTime(), o.at) : null;
    if (o && words === null) { try { sessionStorage.removeItem('nc:order'); } catch (e) {} }
    el.hidden = !words;
    html.classList.toggle('has-tab', !!words);
    if (!words) return;
    var day = o.ymd !== NC.parts(now).ymd ? o.day.slice(0, 3) + ' ' : '';
    el.firstElementChild.textContent = o.num + ' · ' + day + NC.time(o.min) + ' · ' + words;
  }

  function week(s) {
    var monday = NC.addDays(s.today, -((NC.dow(s.today) + 6) % 7));
    $$('[data-week] tr').forEach(function (tr) {
      var day = NC.addDays(monday, (+tr.dataset.dow + 6) % 7), cell = tr.lastElementChild, h = NC.hoursOn(day), today = day === s.today;
      var t = h ? NC.clock(h.open) + ' to ' + NC.clock(h.close) : 'Shut' + (NC.holiday(day) ? ', ' + NC.holiday(day) : '');
      tr.classList.toggle('is-today', today);
      cell.textContent = t + (today ? (h ? ', tonight' : ' tonight') : '');
    });
  }

  function clock() {
    var now = new Date(), s = NC.status(now), p = NC.plan(now, 0), h = s.hours;
    var backAt = s.backDay + ' at ' + NC.clock(s.backAt);
    text('[data-status]', s.open ? 'OPEN · last orders ' + NC.clock(h.last) : 'SHUT · back ' + s.backDay + ' ' + NC.clock(s.backAt));
    text('[data-big]', s.open ? 'OPEN' : 'SHUT');
    text('[data-big-sub]', s.open ? 'Last orders ' + NC.clock(h.last) : 'Back ' + backAt);
    text('[data-today]', NC.longDate(s.today));
    text('[data-todayline]', h ? window.TIO.value('doors') : 'Shut tonight. Back ' + backAt + '.');
    text('[data-tonight]', h ? 'Tonight ' + NC.clock(h.open) + ' to ' + NC.clock(h.close) : 'Shut tonight. Back ' + backAt + '.');
    var from = NC.time(p.earliest);
    text('[data-pickline]', p.mode === 'next' ? 'Order now, pick up ' + p.day + ' from ' + from : 'Order now, pick up from ' + from);
    NC.timeline(now).forEach(function (m, i) { text('[data-step="' + i + '"]', NC.time(m)); });
    var shutBack = 'back ' + NC.dayName(s.back) + ' at ' + (s.backAt % 60 ? NC.clock(s.backAt) : NC.clock(s.backAt).replace('pm', ''));
    text('[data-openline]', h && (s.open || s.before) ? 'Open till ' + NC.clock(h.close) + ' tonight'
      : s.monday ? 'Shut on Mondays, ' + shutBack
      : s.holiday ? 'Shut for ' + s.holiday + ', ' + shutBack
      : 'Shut for tonight, ' + shutBack);
    week(s);
    tab(now);
  }
  clock();
  setInterval(clock, 20000);
  doc.addEventListener('nc:sent', clock);
  doc.addEventListener('visibilitychange', function () { if (!doc.hidden) clock(); });

  /* the ways to eat: the control swaps the words, this keeps each link with its row */
  function ways() {
    var cfg = window.TRYON, key = window.TIO.value('setup');
    var setup = cfg.setups.filter(function (s) { return s.key === key; })[0];
    $$('[data-t="services"]>li').forEach(function (li, i) {
      var a = li.querySelector('a'), s = setup.services[i];
      if (!a || !s) return;
      a.setAttribute('href', root + s.href);
      a.setAttribute('aria-label', li.querySelector('[data-f="name"]').textContent);
    });
  }
  ways();
  /* parts of a page that belong to some setups only: data-for lists them */
  function parts() {
    var key = window.TIO.value('setup');
    $$('[data-for]').forEach(function (el) { el.hidden = el.dataset.for.split(' ').indexOf(key) < 0; });
  }
  parts();
  /* a long business name takes its own line in the header on a phone */
  function brand() { html.classList.toggle('long-name', $('.brand-name').textContent.trim().length > 20); measure(); }
  brand();
  doc.addEventListener('tio:change', function () { parts(); ways(); clock(); brand(); });

  var sheet = $('dialog.navsheet'), opener = $('.menu-open');
  opener.addEventListener('click', function () { sheet.showModal(); });
  sheet.querySelector('.navsheet-close').addEventListener('click', function () { sheet.close(); });
  sheet.addEventListener('close', function () { opener.focus({ preventScroll: true }); });

  /* dockets drop from the rail once */
  if (window.IntersectionObserver && !matchMedia('(prefers-reduced-motion: reduce)').matches && !doc.hidden) {
    var io = new IntersectionObserver(function (list) {
      var i = 0;
      list.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.style.setProperty('--i', i++);
        e.target.classList.remove('will-hang');
        io.unobserve(e.target);
      });
    }, { threshold: .2 });
    $$('[data-docket]').forEach(function (el) { el.classList.add('will-hang', 'is-hung'); io.observe(el); });
    addEventListener('beforeprint', function () { $$('.will-hang').forEach(function (el) { el.classList.remove('will-hang'); }); });
  }

  var cats = $$('.cats a');
  if (cats.length) {
    var mark = function () {
      var line = top.offsetHeight + 140, on = 0;
      cats.forEach(function (a, i) { if ($(a.getAttribute('href')).getBoundingClientRect().top < line) on = i; });
      cats.forEach(function (a, i) { if (i === on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    };
    addEventListener('scroll', mark, { passive: true });
    mark();
  }
})();
