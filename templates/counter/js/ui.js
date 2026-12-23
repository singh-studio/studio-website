/* Little Harbour: puts the clock on the page. */
(function () {
  'use strict';
  var C = window.CLOCK, doc = document, html = doc.documentElement;
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var looking = null, menuPart = null, photoKey = 'board-morning', boardKey = 'cafe:morning', ready = false;
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  function town() { return window.TIO ? TIO.value('town') : 'Petone'; }
  function apply(el) { if (window.TIO) TIO.apply(el); }

  /* words that follow the clock fade in when they change */
  function words(key, text) {
    $$('[data-clock="' + key + '"]').forEach(function (el) {
      if (el.textContent === text) return;
      el.textContent = text;
      if (ready && !reduced && el.animate) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 240, easing: 'cubic-bezier(.2,.7,.2,1)' });
    });
  }

  /* what the setup says for itself; the café has none of these and uses the clock's own words */
  function own(key) { return (window.TIO && TIO.value(key)) || null; }
  function setupKey() { return window.TIO ? TIO.value('setup') : 'cafe'; }
  function tell(text, s) {
    var d = s.d, n = C.nextOpen(d.iso), scones = d.open + C.HOURS.sconesAfter;
    var v = { open: C.bare(d.open), close: C.bare(d.close), kitchen: C.bare(d.kitchen), next: C.bare(n.open) + ' ' + n.on, nextOpen: C.bare(s.part === 'early' && !d.closed ? d.open : n.open),
      sconesAt: C.bare(scones), scones: !s.looking && s.mins < scones ? 'are due out' : s.mins < scones ? 'are due out' : 'came out' };
    return text.replace(/\{(\w+)\}/g, function (m, k) { return k in v ? v[k] : m; });
  }
  function greeting(s) {
    var say = own('say');
    return say && !(!s.looking && s.d.closed) ? tell(say[s.part], s) : C.greeting(s);
  }
  function spoken(s) {
    var base = C.spoken(s), say = own('say');
    if (!say) return base;
    var text = tell(say[s.part], s);
    return { say: 'Showing ' + C.fmt(s.mins) + '. ' + text, valuetext: C.fmt(s.mins) + '. ' + text };
  }
  function boardRow(it) {
    var li = doc.createElement('li'); li.className = 'mi';
    li.innerHTML = '<div class="mi-line"><span class="mi-name"></span><span class="leader" aria-hidden="true"></span><span class="mi-price"></span></div>';
    $('.mi-name', li).textContent = it[0]; $('.mi-price', li).textContent = it[1];
    return li;
  }

  function board(s) {
    var rows = $('[data-board-rows]');
    if (!rows) return;
    var b = C.board(s), data = own('board'), mine = data && data[b.key];
    words('board-title', (mine && mine.title) || b.title);
    words('board-line', mine && mine.line ? tell(mine.line, s) : b.line);
    var key = setupKey() + ':' + b.key, tpl = $('template[data-board="' + b.key + '"]');
    if (key !== boardKey && (mine || tpl)) {
      boardKey = key;
      if (mine) { var ul = doc.createElement('ul'); ul.className = 'rows'; mine.items.forEach(function (it) { ul.appendChild(boardRow(it)); }); rows.replaceChildren(ul); }
      else rows.replaceChildren(tpl.content.cloneNode(true));
      apply(rows);
    }
    var pk = mine ? mine.photo : 'board-' + (b.key === 'morning' || b.key === 'lunch' ? b.key : 'cabinet'), ph = $('template[data-photo="' + pk + '"]');
    if (pk !== photoKey && ph) { photoKey = pk; var box = $('[data-board-photo]'); box.replaceChildren(ph.content.cloneNode(true)); apply(box); }
  }

  function dayList(s) {
    var ul = $('.day-list ul');
    if (!ul) return;
    var list = (window.TIO && TIO.value('services')) || [], byName = {};
    list.forEach(function (x) { byName[x.name] = x; if (x.weekend && x.weekend.name) byName[x.weekend.name] = x; });
    var rows = $$('.day-row', ul).map(function (li) {
      var x = byName[$('[data-f="name"]', li).textContent];
      var w = x && x.weekend, t, text = x && x.text;
      /* a row with its own weekend words is not shifted by rule */
      if (w) {
        t = C.listTime(s.d.short ? w.time : x.time, { short: false });
        $('[data-f="name"]', li).textContent = (s.d.short && w.name) || x.name;
        if (s.d.short && w.text) text = w.text;
      } else {
        t = C.listTime(x ? x.time : $('[data-f="time"]', li).textContent, s.d);
        if (x) text = C.listText(x.text, s.d);
      }
      $('[data-f="time"]', li).textContent = t.text;
      if (x) $('[data-f="text"]', li).textContent = text;
      li.classList.toggle('is-past', t.mins <= s.mins);
      return { li: li, m: t.mins };
    });
    var sorted = rows.slice().sort(function (a, b) { return a.m - b.m; });
    if (sorted.some(function (r, i) { return r !== rows[i]; })) sorted.forEach(function (r) { ul.appendChild(r.li); });
  }

  function menu(s) {
    var grid = $('[data-menu-grid]');
    if (!grid) return;
    var shut = !s.looking && s.d.closed, p = s.part, key = p + shut + s.d.iso;
    if (key === menuPart) return;
    menuPart = key;
    var order = ['morning', 'lunch', 'cabinet', 'coffee'];
    var on = shut ? null : { morning: 'morning', lunch: 'lunch', last: 'cabinet' }[p];
    if (on) order = [on].concat(order.filter(function (k) { return k !== on; }));
    var secs = order.map(function (k) { return $('[data-sec="' + k + '"]', grid); }), plate = $('[data-plate]', grid);
    [secs[0], secs[1], plate, secs[2], secs[3]].forEach(function (el) { grid.appendChild(el); });
    var open = 'From ' + C.bare(s.d.open);
    secs.forEach(function (sec) {
      var k = sec.getAttribute('data-sec'), note = $('[data-note]', sec), text = '';
      if (!shut) {
        if (k === on) text = 'On now';
        else if (p === 'early') text = k === 'lunch' ? 'From 11' : open;
        else if (p === 'shut') text = 'Finished for today';
        else if (p === 'morning' && k === 'lunch') text = 'From 11';
        else if ((p === 'lunch' && k === 'morning') || (p === 'last' && (k === 'morning' || k === 'lunch'))) text = 'Finished for today';
      }
      note.textContent = text;
      note.classList.toggle('is-on', text === 'On now');
    });
  }

  /* the badge, hours and doors: always the real time */
  function real(now) {
    var st = C.status(now), n = C.nz(now), d = C.day(n.iso);
    var hours = C.fmt(d.open) + ' to ' + C.fmt(d.close);
    words('badge', st.text);
    $$('.badge').forEach(function (b) { b.classList.toggle('is-open', st.open); });
    words('sentence', st.text);
    words('word', st.open ? 'OPEN' : 'CLOSED');
    $$('[data-clock="word"]').forEach(function (el) { el.classList.toggle('is-open', st.open); });
    words('today', d.closed ? 'Closed today' : 'Today ' + hours);
    Array.prototype.forEach.call(document.querySelectorAll('[data-clock="today"]'), function (e) { e.classList.add('is-live'); });
    $$('[data-clock="closed"]').forEach(function (el) { el.hidden = !d.closed; el.textContent = d.closed ? st.text : ''; });
    $$('[data-foot]').forEach(function (row) {
      var today = !d.closed && row.getAttribute('data-foot') === (d.short ? 'weekend' : 'week');
      var tag = $('.today-tag', row);
      if (today && !tag) { tag = doc.createElement('span'); tag.className = 'today-tag'; tag.textContent = 'today'; $('dt', row).append(' ', tag); }
      if (!today && tag) tag.remove();
    });
    $$('tr[data-dow]').forEach(function (tr) {
      var w = +tr.getAttribute('data-dow'), today = w === d.dow;
      var h = w === 0 || w === 6 ? C.HOURS.weekend : C.HOURS.week;
      var text = h.map(function (t) { var p = t.split(':'); return C.fmt(+p[0] * 60 + +p[1]); }).join(' to ');
      if (today && d.closed) text = 'Closed today';
      else if (today && d.holiday && !d.weekend) text = hours + ', public holiday';
      $('td', tr).textContent = text;
      tr.classList.toggle('is-today', today);
      if (today) tr.setAttribute('aria-current', 'date'); else tr.removeAttribute('aria-current');
    });
  }

  /* ---------- the day strip ---------- */
  var strip = $('[data-strip]'), range = $('[data-range]'), lookBtn = $('[data-look]'), live = $('[data-live]'), sayTimer;

  /* parts of a page that belong to some setups only: data-for lists them */
  function parts() {
    var key = setupKey();
    $$('[data-for]').forEach(function (el) { el.hidden = el.getAttribute('data-for').split(' ').indexOf(key) < 0; });
  }

  function render() {
    var now = new Date(), s = C.state(now, looking);
    html.setAttribute('data-part', s.part);
    html.toggleAttribute('data-rest', s.rest);
    html.toggleAttribute('data-dusk', !s.light);
    html.style.setProperty('--f', s.f);
    parts();
    words('greeting', greeting(s));
    real(now);
    board(s);
    dayList(s);
    menu(s);
    if (strip) {
      words('strip', s.looking ? 'Looking at ' + C.fmt(s.mins) + '.' : 'It’s ' + C.fmt(s.now.mins) + ' on ' + s.d.name + ' in ' + town() + '.');
      strip.style.setProperty('--p', Math.min(1, Math.max(0, (s.mins - 300) / 720)));
      if (!range.hidden) range.setAttribute('aria-valuetext', spoken(s).valuetext);
    }
    return s;
  }

  function announce(s) {
    clearTimeout(sayTimer);
    sayTimer = setTimeout(function () { live.textContent = spoken(s).say; }, 400);
  }
  function clamp(m) { return Math.min(1020, Math.max(300, Math.round(m / 15) * 15)); }
  function setLook(m) { looking = m; range.value = m; announce(render()); }
  function showRange(m) {
    range.hidden = false; strip.classList.add('is-looking'); lookBtn.textContent = 'Back to now';
    setLook(clamp(m));
  }
  function backToNow() {
    looking = null; clearTimeout(sayTimer); live.textContent = '';
    range.hidden = true; strip.classList.remove('is-looking'); lookBtn.textContent = 'Look at another hour';
    render(); lookBtn.focus();
  }
  if (strip) {
    strip.hidden = false;
    lookBtn.addEventListener('click', function () {
      if (!range.hidden) return backToNow();
      showRange(C.nz(new Date()).mins); range.focus();
    });
    range.addEventListener('input', function () { setLook(+range.value); });
    range.addEventListener('keydown', function (e) {
      var step = e.key === 'PageUp' ? 60 : e.key === 'PageDown' ? -60 : 0;
      if (!step) return;
      e.preventDefault(); setLook(clamp(+range.value + step));
    });
    strip.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !range.hidden) { e.preventDefault(); e.stopPropagation(); backToNow(); } });
  }

  /* the hour being looked at goes with you from the board to the menu, in the link only */
  doc.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.board-go');
    if (!a || looking == null || !/menu\/$/.test(a.getAttribute('href'))) return;
    e.preventDefault(); location.href = a.getAttribute('href') + '?at=' + looking;
  });

  /* ---------- menu dialog and slim bar ---------- */
  var dlg = $('[data-menu]');
  if (dlg && dlg.showModal) {
    var opener;
    window.COUNTER_UI = true;
    html.classList.add('ui');
    $$('[data-open-menu]').forEach(function (b) {
      b.addEventListener('click', function () { opener = b; dlg.showModal(); $('[data-close-menu]', dlg).focus(); });
    });
    $('[data-close-menu]', dlg).addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('close', function () { if (opener) opener.focus({ preventScroll: true }); });
  }
  var slim = $('[data-slim]'), head = $('.masthead');
  if (slim && head && window.IntersectionObserver) {
    new IntersectionObserver(function (l) { slim.hidden = l[0].isIntersecting || l[0].boundingClientRect.top > 0; }).observe(head);
  }

  /* ---------- forms: nothing is sent ---------- */
  function money(n) { return '$' + (n % 1 ? n.toFixed(2) : n); }
  function fillTimes(select, from, to) {
    var keep = +select.value, list = C.slots(from, to);
    select.replaceChildren.apply(select, list.map(function (m) { var o = doc.createElement('option'); o.value = m; o.textContent = C.fmt(m); return o; }));
    if (list.indexOf(keep) > -1) select.value = keep;
  }
  function form(name, rules, done) {
    var f = $('[data-form="' + name + '"]');
    if (!f) return;
    var out = $('[data-done="' + name + '"]'), dayIn = f.elements.day, time = f.elements.time;
    var today = C.nz(new Date()).iso;
    dayIn.min = name === 'order' ? C.earliestOrder(today) : today;
    function times() {
      var d = C.day(dayIn.value || (name === 'order' ? C.earliestOrder(today) : today));
      if (name === 'order') fillTimes(time, d.open + 30, d.close - 30); else fillTimes(time, d.open, d.close - 90);
    }
    dayIn.addEventListener('change', times);
    times();
    $('[type="submit"]', f).disabled = false;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = null;
      rules.forEach(function (r) {
        var el = f.elements[r[0]], msg = r[1](el.value, C.nz(new Date())), err = doc.getElementById(el.id + '-err');
        err.textContent = msg || ''; err.hidden = !msg;
        if (msg) { el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', err.id); first = first || el; }
        else { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); }
      });
      apply(f);
      if (first) return first.focus();
      if (done) done(f, out);
      f.hidden = true; out.hidden = false; apply(out); $('h2', out).focus(); $('h2', out).scrollIntoView({ block: 'nearest' });
    });
    var change = $('[data-change]', out);
    if (change) change.addEventListener('click', function () { out.hidden = true; f.hidden = false; f.elements[0].focus(); });
  }
  function need(msg) { return function (v) { return v.trim() ? '' : msg; }; }
  function phone(msg) { return function (v) { return v.replace(/\D/g, '').length >= 8 ? '' : msg; }; }
  form('order', [
    ['what', need('Choose something from the list.')],
    ['day', function (v, now) {
      var first = C.earliestOrder(now.iso);
      if (!v || v < first) return 'We need two days to bake it, so the earliest is ' + C.longDate(first) + '.';
      if (C.day(v).closed) return 'We’re closed that day. We’re back on ' + C.longDate(C.nextOpen(v).iso) + '.';
      return '';
    }],
    ['who', need('Please enter your name.')],
    ['mobile', phone('We need a mobile number, with at least 8 digits, so we can ring to confirm.')]
  ], function (f, out) {
    var o = f.elements.what.selectedOptions[0], qty = +f.elements.qty.value, sum = $('[data-summary]', out);
    var lines = [['What', o.textContent.replace(/, \$[\d.]+$/, '')], ['How many', String(qty)],
      ['Pickup', C.longDate(f.elements.day.value) + ', ' + C.fmt(+f.elements.time.value)], ['Total', money(qty * +o.getAttribute('data-price'))]];
    sum.replaceChildren.apply(sum, lines.map(function (l) {
      var li = doc.createElement('li'); li.className = 'mi';
      li.innerHTML = '<div class="mi-line"><span class="mi-name"></span><span class="leader" aria-hidden="true"></span><span class="mi-price"></span></div>';
      $('.mi-name', li).textContent = l[0]; $('.mi-price', li).textContent = l[1];
      return li;
    }));
  });
  form('table', [
    ['day', function (v, now) { if (!v || v < now.iso) return 'Pick a day.'; if (C.day(v).closed) return 'We’re closed that day.'; return v === now.iso && +doc.getElementById('t-time').value <= now.mins ? 'That time has passed. Pick a later one, or another day.' : ''; }],
    ['who', need('Please enter your name.')],
    ['mobile', phone('We need a mobile number, with at least 8 digits.')]
  ]);

  var at = /[?&]at=(\d{3,4})(&|$)/.exec(location.search);
  render();
  if (at && strip) showRange(+at[1]);
  ready = true;
  doc.addEventListener('tio:change', function () { menuPart = null; render(); });
  setInterval(render, 20000);
  doc.addEventListener('visibilitychange', function () { if (!doc.hidden) render(); });
})();
