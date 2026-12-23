/* Treatment Room. 1 dates (New Zealand time), 2 leader lines, 3 the chart, 4 booking, 5 menu and dock. */
(function () {
  'use strict';
  var doc = document, html = doc.documentElement, TIO = window.TIO;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var clinic = JSON.parse($('#clinic').textContent);
  var chartData = clinic.chart;
  function setupKey() { return TIO.value('setup'); }

  /* ================= 1. dates ================= */
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var HOURS = { 1: [450, 1110], 2: [450, 1110], 3: [450, 1110], 4: [450, 1110], 5: [450, 1020], 6: [480, 720] };
  var MATARIKI = ['2027-5-25', '2028-6-14', '2029-6-6'];
  var now = {};
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Pacific/Auckland', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
    .formatToParts(new Date()).forEach(function (p) { now[p.type] = +p.value; });
  function date(y, m, d) { return new Date(Date.UTC(y, m, d)); }
  function add(d, n) { return new Date(d.getTime() + n * 864e5); }
  var today = date(now.year, now.month - 1, now.day), minutes = now.hour * 60 + now.minute;
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
      h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    return date(y, Math.floor((h + l - 7 * m + 114) / 31) - 1, (h + l - 7 * m + 114) % 31 + 1);
  }
  function mondayised(y, m, d) { var x = date(y, m, d), w = x.getUTCDay(); return w === 6 ? add(x, 2) : w === 0 ? add(x, 1) : x; }
  function nthMonday(y, m, n) { var x = date(y, m, 1); return add(x, (8 - x.getUTCDay()) % 7 + (n - 1) * 7); }
  /* 24 December to 4 January, then reopen the first weekday after 4 January */
  function closure(d) {
    var y = d.getUTCFullYear(), m = d.getUTCMonth(), n = d.getUTCDate(), w = d.getUTCDay();
    if (m === 11 && n >= 24) return true;
    if (m !== 0) return false;
    var first = date(y, 0, 5); while (first.getUTCDay() % 6 === 0) first = add(first, 1);
    return d < first;
  }
  function holiday(d) {
    var y = d.getUTCFullYear(), t = d.getTime(), a = date(y, 1, 1), off = (1 - a.getUTCDay() + 7) % 7, e = easter(y);
    var anni = add(a, off > 3 ? off - 7 : off);
    var list = [anni, mondayised(y, 1, 6), add(e, -2), add(e, 1), mondayised(y, 3, 25), nthMonday(y, 5, 1), nthMonday(y, 9, 4)];
    return list.some(function (x) { return x.getTime() === t; }) || MATARIKI.indexOf(y + '-' + d.getUTCMonth() + '-' + d.getUTCDate()) > -1;
  }
  function isOpen(d) { return !!HOURS[d.getUTCDay()] && !closure(d) && !holiday(d); }
  function nextOpen(from) { var d = from; while (!isOpen(d)) d = add(d, 1); return d; }
  function longDate(d) { return DAYS[d.getUTCDay()] + ' ' + d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()]; }
  function clock(m) { var h = Math.floor(m / 60), n = m % 60; return ((h + 11) % 12 + 1) + (n ? '.' + (n < 10 ? '0' : '') + n : '') + (h < 12 ? 'am' : 'pm'); }

  var openToday = isOpen(today) && minutes < HOURS[today.getUTCDay()][1];
  var openDay = openToday ? today : nextOpen(add(today, 1));
  var status;
  if (closure(today)) status = 'Closed until ' + longDate(openDay);
  else if (openToday && minutes >= HOURS[today.getUTCDay()][0]) status = 'Open till ' + clock(HOURS[today.getUTCDay()][1]);
  else if (closure(add(today, 1)) && !openToday) status = 'Closed until ' + longDate(openDay);
  else status = 'Closed, opens ' + clock(HOURS[openDay.getUTCDay()][0]) + ' ' + (openToday ? 'today' : DAYS[openDay.getUTCDay()]);
  $$('[data-status]').forEach(function (el) { el.textContent = status; });
  $$('[data-nextopen]').forEach(function (el) { el.textContent = 'The next open day is ' + longDate(openDay) + '.'; });
  $$('[data-whoin]').forEach(function (el) {
    var label = openToday ? 'today' : 'on ' + DAYS[openDay.getUTCDay()], col = openDay.getUTCDay();
    el.textContent = 'Who’s in ' + label;
    var t = el.parentNode.querySelector('table');
    $$('tr', t).forEach(function (tr) { if (tr.children[col]) tr.children[col].classList.add('today'); });
  });

  /* ================= 2. leader lines ================= */
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  var wide = window.matchMedia('(min-width: 900px)');
  /* where a point in the original picture lands once it is cropped to its box */
  function inPhoto(img, box, x, y) {
    var r = img.parentNode.localName === 'figure' ? img.parentNode.getBoundingClientRect() : img.getBoundingClientRect(), b = box.getBoundingClientRect();
    var nw = +img.getAttribute('width'), nh = +img.getAttribute('height');
    var alt = img.getAttribute('src') || '';
    var sizes = { 'hero-counselling': [2000, 2667], 'hero-physio': [2000, 3001], 'hero-massage': [2000, 3000] };
    Object.keys(sizes).forEach(function (k) { if (alt.indexOf(k) > -1) { nw = sizes[k][0]; nh = sizes[k][1]; } });
    var s = Math.max(r.width / nw, r.height / nh), pos = getComputedStyle(img).objectPosition.split(' ').map(parseFloat);
    var px = r.left - b.left + (r.width - nw * s) * pos[0] / 100 + nw * s * x;
    var py = r.top - b.top + (r.height - nh * s) * pos[1] / 100 + nh * s * y;
    return [px, py];
  }
  function line(svg, d, p) {
    var path = $('path', svg), c = $('circle', svg);
    path.setAttribute('pathLength', '1'); path.setAttribute('d', d);
    c.setAttribute('cx', p[0]); c.setAttribute('cy', p[1]);
    svg.classList.add('on');
  }
  var HERO = { physio: [.25, .49, .6, .79], massage: [.25, .58, .3, .67], counselling: [.22, .66, .22, .66] };
  function placeLeader(box) {
    var img = $('img', box), cap = $('.leader-cap', box), svg = $('.leader-svg', box);
    if (!img || !cap) return;
    var own = img.getAttribute('src').indexOf('data:') === 0;
    box.classList.toggle('no-leader', own);
    if (own) return;
    var d = box.getAttribute.bind(box), at = [+d('data-x'), +d('data-y'), +d('data-px'), +d('data-py')];
    if (img.hasAttribute('data-t-photo')) at = HERO[setupKey()] || at;
    var b = box.getBoundingClientRect(), side = d('data-side') === 'up' ? 'down' : wide.matches ? 'left' : 'down';
    if (side === 'left') {
      var p = inPhoto(img, box, at[0], at[1]);
      var h1 = $('h1', box).getBoundingClientRect(), above = h1.bottom - b.top;
      var text = $('.hero-text, .intro', box);
      cap.style.top = '0px';
      var h = cap.offsetHeight, top = p[1] - 11;
      var capBox = cap.getBoundingClientRect();
      if (h1.right > capBox.left) top = Math.max(top, above + 24);
      if (text && text.getBoundingClientRect().right > capBox.left) top = Math.max(top, text.getBoundingClientRect().bottom - b.top + 24);
      cap.style.top = top + 'px';
      var c = cap.getBoundingClientRect(), x = c.right - b.left + 10, y = c.top - b.top + 11;
      var mid = x + Math.max(16, (p[0] - x) / 2);
      line(svg, Math.abs(p[1] - y) < 2 ? 'M' + p[0] + ' ' + p[1] + 'H' + x : 'M' + p[0] + ' ' + p[1] + 'H' + mid + 'V' + y + 'H' + x, p);
    } else {
      var q = inPhoto(img, box, at[2], at[3]);
      cap.style.top = ''; cap.style.marginLeft = '';
      if (d('data-side') === 'up') {
        var room = b.width - cap.offsetWidth, ml = Math.max(parseFloat(getComputedStyle(html).getPropertyValue('--side')) || 20, 20);
        var sideW = Math.min(Math.max(b.width * .06, 20), 96);
        cap.style.display = 'inline-block';
        ml = Math.max(sideW, Math.min(q[0] - 1, b.width - cap.offsetWidth));
        cap.style.marginLeft = ml + 'px';
        room = ml;
      }
      var k = cap.getBoundingClientRect(), end = k.top - b.top - 8;
      var x2 = Math.max(q[0], k.left - b.left + 1);
      line(svg, 'M' + q[0] + ' ' + q[1] + 'V' + end, q);
    }
  }
  var boxes = $$('[data-leader]');
  function leaders() { boxes.forEach(placeLeader); }
  function reveal(box) { box.classList.add('said'); var s = $('.leader-svg', box); if (s) s.classList.add('drawn'); }
  if (window.IntersectionObserver && !still.matches) {
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (e) { if (e.isIntersecting) { var box = e.target.closest('[data-leader]'); setTimeout(function () { reveal(box); }, 300); io.unobserve(e.target); } });
    }, { threshold: .5 });
    boxes.forEach(function (b) { var i = $('img', b); if (i) io.observe(i); });
  } else boxes.forEach(reveal);
  boxes.forEach(function (b) { var i = $('img', b); if (i) i.addEventListener('load', function () { placeLeader(b); }); });
  if (window.ResizeObserver) { var ro = new ResizeObserver(function () { requestAnimationFrame(leaders); }); boxes.forEach(function (b) { ro.observe(b); }); }
  window.addEventListener('resize', leaders);
  window.addEventListener('beforeprint', function () { boxes.forEach(reveal); });
  if (doc.fonts) doc.fonts.ready.then(leaders);
  leaders();

  /* ================= 3. the chart ================= */
  var chart = $('[data-chart]'), onBook = !!$('#book'), fillBooking = null;
  if (chart) {
    var go = $('[data-go]', chart), why = $('[data-why]', chart), lines = $('[data-lines]', chart), prompt = $('[data-prompt]', chart),
      svg = $('.chart-leader', chart), figname = $('[data-figname]', chart), last = '';
    var val = function (n) { var r = $('input[name="' + n + '"]:checked', chart); return r ? r.value : ''; };
    var find = function (list, k) { return list.filter(function (i) { return i.key === k; })[0]; };
    var answer = function () {
      var mode = setupKey(), A = chartData.answers[mode];
      if (mode === 'counselling') {
        var p = find(chartData.counselling.phrases, val('phrase'));
        if (!p) return null;
        return { see: A.see, allow: A.allow.replace('{first}', p.first), pay: A.pay, button: A.button, choice: { for: mode, who: 'ruth', label: p.label } };
      }
      var r = find(chartData.regions, val('region'));
      if (!r) return null;
      var other = r.key === 'other', on = val('onset'), o = other ? A.other : A;
      var who = mode === 'massage' ? 'meilin' : r.key === 'head' ? 'anneke' : r.key === 'arm' ? 'jonty' : '';
      return {
        see: o.see.replace('{physioWho}', r.physioWho), allow: o.allow.replace('{note}', r.note || ''),
        pay: on ? A.pay[on] : chartData.payPrompt, button: o.button,
        choice: { for: mode, who: who, label: r.label, onset: on, onsetLabel: on ? find(chartData.onset, on).label : '' }
      };
    };
    var regionEls = function (k) { return $$('.reg[data-region="' + k + '"]', chart); };
    var drawChart = function (redraw) {
      if (!wide.matches || chart.offsetParent === null || !chart.classList.contains('has-answer')) { svg.classList.remove('on'); return; }
      var b = chart.getBoundingClientRect(), dt = $('[data-l="see"] dt', chart).getBoundingClientRect(), col = $('.chart-answer', chart).getBoundingClientRect();
      var sx = dt.left - b.left - 4, sy = dt.top - b.top + dt.height / 2, gx = col.left - b.left - 16, d, p;
      if (chart.getAttribute('data-mode') === 'talk') {
        var span = $('input[name="phrase"]:checked + span', chart);
        if (!span) return;
        var s = span.getBoundingClientRect();
        p = [s.right - b.left + 14, s.top - b.top + s.height / 2];
        d = 'M' + p[0] + ' ' + p[1] + 'H' + gx + 'V' + sy + 'H' + sx;
      } else {
        var els = regionEls(val('region'));
        if (!els.length) { svg.classList.remove('on'); return; }
        var g = els[els.length - 1], shape = g.firstElementChild.getBoundingClientRect(), fig = $('.chart-fig', chart).getBoundingClientRect();
        /* for a pair, start on the right-hand one */
        var shapes = $$('*', g).map(function (n) { return n.getBoundingClientRect(); });
        shape = shapes.reduce(function (a, c) { return c.right > a.right ? c : a; }, shape);
        p = [shape.left - b.left + shape.width / 2, shape.top - b.top + shape.height / 2];
        var g1 = fig.right - b.left + 16;
        d = 'M' + p[0] + ' ' + p[1] + 'H' + g1 + 'V12H' + gx + 'V' + sy + 'H' + sx;
      }
      if (redraw) { svg.classList.remove('drawn'); line(svg, d, p); svg.getBoundingClientRect(); svg.classList.add('drawn'); }
      else { line(svg, d, p); svg.classList.add('drawn'); }
    };
    var render = function () {
      var mode = setupKey(), talk = mode === 'counselling', A = answer();
      chart.setAttribute('data-mode', talk ? 'talk' : 'body');
      $('[data-safety]', chart).textContent = chartData.safety[mode];
      $('legend', $('.chart-q', chart)).textContent = TIO.value('chartHeading');
      $$('.reg', chart).forEach(function (g) { g.classList.toggle('sel', g.getAttribute('data-region') === val('region') && !talk); });
      chart.classList.toggle('has-answer', !!A);
      prompt.hidden = !!A; lines.hidden = !A;
      if (A) ['see', 'allow', 'pay'].forEach(function (k) { $('[data-l="' + k + '"] dd', chart).textContent = A[k]; });
      go.disabled = !A;
      go.textContent = A ? A.button : 'Book an appointment';
      why.hidden = !!A;
      why.textContent = talk ? 'Choose one to continue.' : 'Choose an area to continue.';
      prompt.textContent = talk ? 'Choose the one that sounds most like you.' : chartData.prompt;
      figname.textContent = val('region') && val('region') !== 'other' ? find(chartData.regions, val('region')).label : 'Front and back';
      var key = mode + val('region') + val('phrase');
      drawChart(key !== last); last = key;
    };
    chart.addEventListener('change', render);
    var hover = function (k, on) {
      regionEls(k).forEach(function (g) { g.classList.toggle('hover', on); });
      var r = find(chartData.regions, on && k !== 'other' ? k : val('region'));
      figname.textContent = r && r.key !== 'other' ? r.label : 'Front and back';
    };
    $$('.reg', chart).forEach(function (g) {
      var k = g.getAttribute('data-region');
      g.addEventListener('mouseenter', function () { hover(k, true); });
      g.addEventListener('mouseleave', function () { hover(k, false); });
      g.addEventListener('click', function () { var r = $('input[name="region"][value="' + k + '"]', chart); r.checked = true; hover(k, false); render(); });
    });
    $$('input[name="region"]', chart).forEach(function (r) {
      var l = r.closest('label');
      l.addEventListener('mouseenter', function () { hover(r.value, true); });
      l.addEventListener('mouseleave', function () { hover(r.value, false); });
      r.addEventListener('focus', function () { if (r.matches(':focus-visible')) hover(r.value, true); });
      r.addEventListener('blur', function () { hover(r.value, false); });
    });
    go.addEventListener('click', function () {
      var A = answer();
      if (!A) return;
      if (onBook) { fillBooking(A.choice); $('.pointfirst').open = false; $('#book').scrollIntoView(); $('input[name="for"]:checked').focus({ preventScroll: true }); return; }
      try { sessionStorage.setItem('tr:chart', JSON.stringify(A.choice)); } catch (e) {}
      location.href = $('.headbtn').getAttribute('href');
    });
    window.addEventListener('resize', function () { drawChart(false); });
    window.addEventListener('scroll', function () { requestAnimationFrame(function () { drawChart(false); }); }, { passive: true });
    if (window.ResizeObserver) new ResizeObserver(function () { requestAnimationFrame(function () { drawChart(false); }); }).observe(chart);
    doc.addEventListener('tio:change', function () { render(); });
    render();
  }

  /* ================= 4. booking ================= */
  var form = $('#book');
  if (form) {
    var TEAM = { physio: ['anneke', 'jonty'], massage: ['meilin'], counselling: ['ruth'] };
    var who = $('#who'), daysBox = $('[data-days]'), timesBox = $('[data-times]'), step3 = $('[data-step="3"]');
    var person = function (k) { return clinic.people.filter(function (p) { return p.key === k; })[0]; };
    var chosen = function (n) { var r = $('input[name="' + n + '"]:checked', form); return r ? r.value : ''; };
    var chip = function (name, value, text) {
      var l = doc.createElement('label'); l.className = 'chip';
      var i = doc.createElement('input'); i.type = 'radio'; i.name = name; i.value = value;
      var s = doc.createElement('span'); s.textContent = text;
      l.append(i, s); return l;
    };
    var openDays = [];
    var buildDays = function () {
      var kind = chosen('for'), team = who.value ? [who.value] : TEAM[kind], keep = chosen('day');
      var d = add(today, 1), out = [];
      while (out.length < 6) {
        var sh = SHORT[d.getUTCDay()];
        if (isOpen(d) && clinic.booking[sh] && team.some(function (k) { return person(k).days.indexOf(sh) > -1; })) out.push(d);
        d = add(d, 1);
      }
      openDays = out;
      daysBox.replaceChildren.apply(daysBox, out.map(function (x, i) {
        return chip('day', i, SHORT[x.getUTCDay()] + ' ' + x.getUTCDate() + ' ' + MONTHS[x.getUTCMonth()].slice(0, 3));
      }));
      var pick = $('input[value="' + keep + '"]', daysBox) || $('input', daysBox);
      pick.checked = true;
      buildTimes();
    };
    var buildTimes = function () {
      var d = openDays[+chosen('day')], list = clinic.booking[SHORT[d.getUTCDay()]], keep = chosen('time');
      if (chosen('for') === 'counselling') list = list.slice(1, 3);
      $('[data-timeh]').textContent = 'Times on ' + longDate(d);
      timesBox.replaceChildren.apply(timesBox, list.map(function (t) { return chip('time', t, t); }));
      var same = $('input[value="' + keep + '"]', timesBox);
      if (same) same.checked = true;
      if (!chosen('time')) step3.hidden = true;
    };
    var people = function () {
      var kind = chosen('for'), keep = who.value;
      var first = doc.createElement('option'); first.value = ''; first.textContent = 'No preference';
      who.replaceChildren.apply(who, [first].concat(TEAM[kind].map(function (k) {
        var o = doc.createElement('option'); o.value = k; o.textContent = person(k).name; return o;
      })));
      who.value = TEAM[kind].indexOf(keep) > -1 ? keep : '';
      $('[data-physio]').hidden = kind !== 'physio';
    };
    var setKind = function (k) { $('input[name="for"][value="' + k + '"]', form).checked = true; people(); };
    fillBooking = function (c) {
      setKind(c.for);
      who.value = c.who || '';
      if (c.onset) $('input[name="accident"][value="' + (c.onset === 'accident' ? 'yes' : c.onset === 'gradual' ? 'no' : 'unsure') + '"]').checked = true;
      var note = $('[data-fromchart]');
      var length = c.for === 'physio' ? 'A first appointment, 45 minutes.' : c.for === 'massage' ? '60 minutes with Mei-Lin.' : 'A first session, 60 minutes.';
      note.textContent = 'From the chart: ' + c.label + (c.onsetLabel ? '. ' + c.onsetLabel : '') + '. ' + length;
      note.hidden = false;
      buildDays();
    };
    step3.hidden = true;
    form.querySelector('[type=submit]').disabled = false;
    setKind(setupKey()); buildDays();
    try {
      var saved = JSON.parse(sessionStorage.getItem('tr:chart') || 'null');
      sessionStorage.removeItem('tr:chart');
      if (saved && TEAM[saved.for]) fillBooking(saved);
    } catch (e) {}
    form.addEventListener('change', function (e) {
      var n = e.target.name;
      if (n === 'for') { people(); $('[data-fromchart]').hidden = true; buildDays(); }
      if (n === 'who') buildDays();
      if (n === 'day') buildTimes();
      if (n === 'time') { step3.hidden = false; $('#e-time').textContent = ''; }
    });
    var invalid = function (el, msg) {
      $('#e-' + el.id).textContent = msg;
      if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    };
    form.addEventListener('input', function (e) { if (e.target.getAttribute('aria-invalid')) invalid(e.target, ''); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('#name'), mobile = $('#mobile'), bad = [];
      if (!chosen('time')) { $('#e-time').textContent = 'Please choose a time.'; bad.push($('input', timesBox)); }
      invalid(name, name.value.trim() ? '' : 'Please enter your name.');
      invalid(mobile, mobile.value.replace(/\D/g, '').length >= 7 ? '' : 'Please enter a mobile number so we can text to confirm.');
      if (!name.value.trim()) bad.push(name);
      if (mobile.getAttribute('aria-invalid')) bad.push(mobile);
      if (bad.length) { if (step3.hidden) step3.hidden = false; bad[0].focus(); return; }
      var done = $('[data-done]'), w = who.value ? person(who.value).name : 'whoever is free';
      $('[data-done-text]').textContent = 'This is a demo, so nothing was booked and nobody was told. On a real site, Sal would text you to confirm ' + longDate(openDays[+chosen('day')]) + ' at ' + chosen('time') + ' with ' + w + '.';
      form.hidden = true; done.hidden = false; done.focus(); done.scrollIntoView({ block: 'center' });
    });
    $('[data-again]').addEventListener('click', function () {
      form.reset(); $$('[aria-invalid]', form).forEach(function (el) { invalid(el, ''); });
      $('[data-fromchart]').hidden = true; step3.hidden = true; form.hidden = false; $('[data-done]').hidden = true;
      setKind(setupKey()); buildDays(); $('input[name="for"]:checked').focus();
    });
    doc.addEventListener('tio:change', function () { if (form.hidden || chosen('time')) return; setKind(setupKey()); buildDays(); });
    var point = $('.pointfirst');
    point.addEventListener('toggle', function () { if (point.open) window.dispatchEvent(new Event('resize')); });
  }

  /* ================= 5. setup, menu, dock ================= */
  function mark() { html.setAttribute('data-setup', setupKey()); leaders(); }
  doc.addEventListener('tio:change', function () { mark(); });
  mark();
  var menu = $('#menu'), opener = $('[data-menu-open]');
  opener.addEventListener('click', function () { menu.showModal(); opener.setAttribute('aria-expanded', 'true'); });
  $('[data-menu-close]').addEventListener('click', function () { menu.close(); });
  menu.addEventListener('close', function () { opener.setAttribute('aria-expanded', 'false'); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) menu.close(); });
  var dock = $('.dock');
  var watch = $$('[data-first-action], .chart-answer, .bookbox');
  if (window.IntersectionObserver && watch.length) {
    var seen = new Set();
    var dio = new IntersectionObserver(function (list) {
      list.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
      dock.classList.toggle('is-away', seen.size > 0);
    }, { rootMargin: '-68px 0px -140px 0px' });
    watch.forEach(function (w) { dio.observe(w); });
  }
})();
