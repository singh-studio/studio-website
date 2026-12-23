/* Sandpit: 1 dates, 2 header and menu, 3 placed motion, 4 the day, 5 visit form. */
(function () {
  'use strict';
  var doc = document, html = doc.documentElement;
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  function apply(el) { if (window.TIO) window.TIO.apply(el); }

  /* the home-based and after-school setups only keep what is true of them: see .gg-alt in site.css */
  function setup(key) {
    html.classList.toggle('gg-alt', !!key && key !== 'centre');
    ['home', 'oscar'].forEach(function (k) { html.classList.toggle('gg-s-' + k, key === k); });
  }
  setup(window.TIO && window.TIO.value('setup'));
  doc.addEventListener('tio:change', function (e) { setup(e.detail.setup); });

  /* ================= 1. dates, in New Zealand time ================= */
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var MATARIKI = { 2027: '06-25', 2028: '07-14', 2029: '07-06', 2030: '06-21', 2031: '07-11', 2032: '07-02' };
  function utc(y, m, d) { return new Date(Date.UTC(y, m - 1, d)); }
  function add(date, n) { return new Date(date.getTime() + n * 864e5); }
  function iso(date) { return date.toISOString().slice(0, 10); }
  function nthMonday(y, m, n) { var first = utc(y, m, 1); return add(first, (8 - first.getUTCDay()) % 7 + 7 * (n - 1)); }
  function mondayise(date) { var w = date.getUTCDay(); return w === 6 ? add(date, 2) : w === 0 ? add(date, 1) : date; }
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
      h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
    return utc(y, month, day);
  }
  function holidays(y) {
    var out = {};
    function put(date, name) { out[iso(date)] = name; }
    /* two days in a row: a weekend one moves to the next free weekday */
    function pair(a, an, b, bn) {
      var x = mondayise(a), z = mondayise(b);
      if (iso(x) === iso(z)) z = add(z, 1);
      if (b.getUTCDay() === 0 && a.getUTCDay() === 6) z = add(x, 1);
      if (a.getUTCDay() === 0) { z = b; x = add(b, 1); }
      put(x, an); put(z, bn);
    }
    pair(utc(y, 1, 1), 'New Year’s Day', utc(y, 1, 2), 'the day after New Year’s Day');
    var w = utc(y, 1, 22), wd = w.getUTCDay();
    put(add(w, wd <= 4 ? 1 - wd : 8 - wd), 'Wellington Anniversary Day');
    put(mondayise(utc(y, 2, 6)), 'Waitangi Day');
    put(add(easter(y), -2), 'Good Friday');
    put(add(easter(y), 1), 'Easter Monday');
    put(mondayise(utc(y, 4, 25)), 'Anzac Day');
    put(nthMonday(y, 6, 1), 'King’s Birthday');
    if (MATARIKI[y]) out[y + '-' + MATARIKI[y]] = 'Matariki';
    put(nthMonday(y, 10, 4), 'Labour Day');
    pair(utc(y, 12, 25), 'Christmas Day', utc(y, 12, 26), 'Boxing Day');
    return out;
  }
  function inBreak(date) {
    var y = date.getUTCFullYear(), m = date.getUTCMonth() + 1, d = date.getUTCDate();
    if (m === 12 && d >= 24) return true;
    return m === 1 && date < nthMonday(y, 1, 2);
  }
  function holiday(date) { return holidays(date.getUTCFullYear())[iso(date)]; }
  function isOpenDay(date) { var w = date.getUTCDay(); return w > 0 && w < 6 && !inBreak(date) && !holiday(date); }
  function nextOpen(date) { var n = add(date, 1); while (!isOpenDay(n)) n = add(n, 1); return n; }
  function now() {
    var p = {};
    new Intl.DateTimeFormat('en-NZ', { timeZone: 'Pacific/Auckland', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = +x.value; });
    return { date: utc(p.year, p.month, p.day), mins: p.hour * 60 + p.minute };
  }
  function longDate(date) { return DAYS[date.getUTCDay()] + ' ' + date.getUTCDate() + ' ' + MONTHS[date.getUTCMonth()]; }
  function dayName(date, from) { return (date - from) / 864e5 > 6 ? longDate(date) : DAYS[date.getUTCDay()]; }
  function status() {
    var n = now(), d = n.date, w = d.getUTCDay(), next = nextOpen(d);
    if (inBreak(d)) return 'We’re closed for the summer break and open again on ' + longDate(isOpenDay(d) ? d : next) + '.';
    if (w === 0 || w === 6) return 'Closed for the weekend. We open at 7.30am on ' + dayName(next, d) + '.';
    if (holiday(d)) return 'Closed today for ' + holiday(d) + '. We open at 7.30am on ' + dayName(next, d) + '.';
    if (n.mins < 450) return 'We open at 7.30 this morning.';
    if (n.mins < 1050) return 'Open today until 5.30pm.';
    return 'Closed for the day. We open at 7.30am on ' + dayName(next, d) + '.';
  }
  function slots(count) {
    var out = [], d = add(now().date, 2);
    while (out.length < count) {
      var w = d.getUTCDay();
      if ((w === 2 || w === 4) && isOpenDay(d)) out.push({ id: iso(d), label: longDate(d) + ', 9.45am' });
      d = add(d, 1);
    }
    return out;
  }
  function isoWeek(date) {
    var t = add(date, 4 - (date.getUTCDay() || 7));
    return Math.ceil(((t - utc(t.getUTCFullYear(), 1, 1)) / 864e5 + 1) / 7);
  }

  $$('[data-status]').forEach(function (el) { el.textContent = status(); });

  var today = now().date;
  var weekDate = inBreak(today) ? (isOpenDay(today) ? today : nextOpen(today)) : today;
  var weekKey = 'ABCD'[isoWeek(weekDate) % 4];
  var list = $('[data-week]');
  if (list) {
    var source = WEEKS();
    $$('li', list).forEach(function (li, i) {
      $('.dish', li).textContent = source[weekKey][i];
      if (+li.getAttribute('data-day') === today.getUTCDay() && isOpenDay(today)) { li.classList.add('is-today'); $('.today', li).hidden = false; }
    });
    apply(list);
  }
  $$('[data-wk]').forEach(function (t) { if (t.getAttribute('data-wk') === weekKey) { t.classList.add('is-now'); $('.thisweek', t).hidden = false; } });
  function WEEKS() { return {"A": ["Lentil and kūmara dhal with rice", "Chicken and vegetable pie", "Mince and bean nachos with avocado", "Fish pie with peas", "Macaroni cheese with broccoli"], "B": ["Pumpkin soup with cheese scones", "Spaghetti bolognese with hidden courgette", "Chickpea curry with rice", "Roast chicken, potatoes and carrots", "Vegetable fried rice with egg"], "C": ["Minestrone with toast", "Lamb and barley stew", "Vegetable frittata with cucumber", "Mild butter chicken with rice", "Home-made baked beans on toast"], "D": ["Kūmara-topped shepherd’s pie", "Chicken noodle stir-fry", "Tomato and vegetable pasta bake", "Fish cakes with mash", "Corn fritters with tomato relish"]}; }

  /* ================= 2. notice and menu ================= */
  var notice = $('[data-notice]'), x = $('[data-notice-x]');
  if (notice && x) {
    var key = 'sandpit:notice';
    try { if (sessionStorage.getItem(key)) notice.hidden = true; } catch (e) { /* storage off */ }
    x.hidden = false;
    x.addEventListener('click', function () { notice.hidden = true; try { sessionStorage.setItem(key, '1'); } catch (e) { /* storage off */ } var b = $('.brand'); if (b) b.focus(); });
  }
  var menu = $('#menu'), opener = $('[data-menu-open]');
  if (menu && opener && menu.showModal) {
    opener.setAttribute('role', 'button');
    opener.addEventListener('click', function (e) { e.preventDefault(); menu.showModal(); });
    opener.addEventListener('keydown', function (e) { if (e.key === ' ') { e.preventDefault(); menu.showModal(); } });
    $('[data-menu-close]', menu).addEventListener('click', function () { menu.close(); });
  }

  /* ================= 3. placed ================= */
  var placed = $$('.place');
  function setAll() { placed.forEach(function (el) { el.classList.add('is-in'); }); }
  if (!window.IntersectionObserver || doc.hidden) setAll();
  else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
        e.target.classList.add('is-in'); io.unobserve(e.target);
      });
    }, { threshold: 0.25 });
    placed.forEach(function (el) { io.observe(el); });
    window.addEventListener('beforeprint', setAll);
    doc.addEventListener('visibilitychange', function () { if (doc.hidden) setAll(); });
  }

  /* slot tabs on the home page */
  var tabs = $('[data-slots]');
  if (tabs) {
    var root = $('.brand').getAttribute('href').replace(/index\.html$/, '');
    tabs.innerHTML = slots(3).map(function (s) { return '<li><a href="' + root + 'visit/?slot=' + s.id + '">' + s.label + '</a></li>'; }).join('');
  }

  /* ================= 4. the day ================= */
  var day = $('.gg-day');
  $$('.gg-day').forEach(function (box) { try { buildDay(box); } catch (e) { if (window.console) console.error(e); } });

  function mins(s) { var p = s.split(':'); return +p[0] * 60 + +p[1]; }
  function clockText(m) { var h = Math.floor(m / 60), mm = m % 60; return ((h + 11) % 12 + 1) + '.' + (mm < 10 ? '0' : '') + mm + (h < 12 ? 'am' : 'pm'); }

  /* one day feature per box; each table is a tab, and carries its own range, ticks and column names */
  function buildDay(box) {
    var data = {}, meta = {}, keys = [];
    var TABS = { nest: 'Under two', burrow: 'Two to three', orchard: 'Three to five' };
    $$('table[data-room]', box).forEach(function (t) {
      var key = t.getAttribute('data-room');
      keys.push(key);
      data[key] = $$('tbody tr', t).map(function (r) {
        return { from: mins(r.getAttribute('data-from')), to: mins(r.getAttribute('data-to')), scene: r.getAttribute('data-scene'), text: $$('td', r).map(function (c) { return c.textContent; }) };
      });
      var ticks = t.getAttribute('data-ticks');
      meta[key] = {
        tab: t.getAttribute('data-tab') || TABS[key],
        def: mins(t.getAttribute('data-default') || '10:15'),
        ticks: ticks ? ticks.split(',').map(mins) : [450, 600, 750, 900, 1050],
        cols: $$('thead th', t).slice(1).map(function (h) { return h.textContent; })
      };
    });
    var centre = !!data.burrow, START, END;
    var WORDS = { arrive: 'arriving', inside: 'playing inside', kai: 'at the table', yard: 'outside in the yard', sleep: 'sleep and rest time', story: 'on the mat with stories', home: 'getting ready for home' };
    function u(n, x, y, w, h, cls, extra) { return '<g class="piece"><use href="#p-' + n + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" class="' + cls + '"' + (extra || '') + '/></g>'; }
    var SCENES = {
      arrive: u('arch', 300, 215, 160, 240, 'f-main') + u('block', 480, 385, 70, 70, 'f-accent') + u('leaf', 210, 380, 70, 75, 'f-second'),
      inside: u('block', 280, 350, 105, 105, 'f-main') + u('block', 395, 350, 105, 105, 'f-paper') + u('block', 335, 248, 100, 100, 'f-accent'),
      kai: u('hill', 180, 345, 400, 110, 'f-paper') + [235, 300, 358, 420, 485].map(function (x, i) { return u('sun', x, i % 4 ? 322 : 346, 42, 42, i % 2 ? 'f-accent' : 'f-main'); }).join(''),
      yard: u('hill', 140, 370, 480, 90, 'f-main') + u('block', 425, 315, 30, 110, 'f-dark') + u('plum', 372, 232, 110, 110, 'f-main') + u('plum', 430, 250, 95, 95, 'f-accent') + u('block', 270, 385, 55, 50, 'f-second'),
      sleep: u('moon', 320, 210, 120, 120, 'f-paper') + u('hill', 150, 380, 240, 80, 'f-main') + u('hill', 300, 360, 220, 100, 'f-main') + u('hill', 440, 390, 200, 70, 'f-main'),
      story: u('arch', 290, 270, 96, 180, 'f-main', ' transform="rotate(-24 386 450)"') + u('arch', 374, 270, 96, 180, 'f-paper', ' transform="rotate(24 374 450)"') + u('leaf', 210, 385, 65, 70, 'f-accent') + u('leaf', 490, 385, 65, 70, 'f-second'),
      home: u('arch', 270, 215, 160, 240, 'f-main') + u('arch', 472, 335, 52, 60, 'f-dark') + u('block', 450, 365, 100, 90, 'f-accent')
    };
    function pos(m) { var t = (m - START) / (END - START); return { x: 60 + 640 * t, y: 380 - 320 * 4 * t * (1 - t) }; }
    var arc = 'M';
    START = 0; END = 1;
    for (var i = 0; i <= 40; i++) { var p = pos(i / 40); arc += p.x.toFixed(1) + ' ' + p.y.toFixed(1) + (i < 40 ? ' L' : ''); }
    var uid = centre ? 'gg-age' : 'gg-' + keys[0];

    var ages = doc.createElement('fieldset');
    ages.className = 'ages-pick' + (keys.length === 2 ? ' two' : '');
    ages.innerHTML = '<legend class="sr">' + (centre ? 'Age' : 'Kind of day') + '</legend>' + keys.map(function (k) {
      return '<label><input type="radio" name="' + uid + '" value="' + k + '"><span>' + meta[k].tab + '</span></label>';
    }).join('');
    var stage = doc.createElement('div');
    stage.className = 'stagewrap';
    stage.innerHTML = '<div class="stage"><svg viewBox="0 0 760 480" aria-hidden="true"><path class="arcline" d="' + arc + '"/><g class="scene"></g><use href="#p-block" x="0" y="0" width="760" height="480" class="dim"/></svg><div class="sunh" aria-hidden="true"><svg><use href="#p-sun"/></svg></div></div>' +
      '<div class="track"><button type="button" data-step="-1">Earlier</button><div class="strip"><input type="range" step="15" aria-label="Time of day"><div class="ticks" aria-hidden="true"></div></div><button type="button" data-step="1">Later</button></div>';
    var info = doc.createElement('div');
    info.className = 'info';
    info.innerHTML = '<p class="clock" aria-hidden="true"></p><dl>' + meta[keys[0]].cols.map(function (c, i) { return '<div><dt>' + c + '</dt><dd data-k="' + i + '"></dd></div>'; }).join('') + '</dl><p class="sr" role="status"></p>';
    var more = doc.createElement('details');
    more.className = 'daymore';
    more.innerHTML = '<summary>See the whole day as a timetable</summary>';
    var tables = $('.day-tables', box), h2 = $('h2', box), shift = $('.shift', box);
    more.appendChild(tables);
    if (keys.length > 1) h2.after(ages, stage, info); else h2.after(stage, info);
    box.appendChild(more);
    box.classList.add('is-on');

    var range = $('input[type=range]', stage), sun = $('.sunh', stage), scene = $('.scene', stage), dim = $('.dim', stage), live = $('[role=status]', info);
    var wanted = new URLSearchParams(location.search).get('room');
    var room = data[wanted] ? wanted : centre ? 'burrow' : keys[0];
    var n = now(), time, last = null, timer;
    function span() {
      var b = data[room], m = meta[room];
      START = b[0].from; END = b[b.length - 1].to;
      range.min = START; range.max = END;
      $('.ticks', stage).innerHTML = m.ticks.map(function (t) {
        var c = clockText(t).replace('.00', '');
        return '<span style="left:' + (t - START) / (END - START) * 100 + '%">' + c + '</span>';
      }).join('');
      if (time != null) time = Math.max(START, Math.min(END, time));
    }
    span();
    time = isOpenDay(n.date) && n.mins >= START && n.mins <= END ? Math.round(n.mins / 15) * 15 : meta[room].def;
    var cta = centre && $('.dayact .btn', box.parentNode), base = cta && cta.getAttribute('href').split('?')[0];

    function block() { var b = data[room]; return b.filter(function (k) { return time >= k.from && time < k.to; })[0] || b[b.length - 1]; }
    function draw(speak) {
      var b = block(), p = pos(time), id = room + b.from;
      range.value = time;
      range.setAttribute('aria-valuetext', clockText(time) + ', ' + WORDS[b.scene]);
      sun.style.left = p.x / 7.6 + '%'; sun.style.top = p.y / 4.8 + '%';
      var c = clockText(time);
      $('.clock', info).innerHTML = c.slice(0, -2) + '<small>' + c.slice(-2) + '</small>';
      if (id !== last) {
        scene.innerHTML = SCENES[b.scene];
        $$('.piece', scene).forEach(function (g, i) { g.style.animationDelay = i * 40 + 'ms'; });
        dim.style.display = b.scene === 'sleep' ? '' : 'none';
        b.text.forEach(function (x, i) { $('[data-k="' + i + '"]', info).textContent = x; });
        var dl = $('dl', info); dl.classList.remove('fade'); void dl.offsetWidth; if (last) dl.classList.add('fade');
        apply(dl);
        last = id;
      }
      $('[data-step="-1"]', stage).disabled = time <= START;
      $('[data-step="1"]', stage).disabled = time >= END;
      if (cta) cta.setAttribute('href', base + '?room=' + room + '&at=' + clockText(time));
      clearTimeout(timer);
      if (speak) timer = setTimeout(function () { live.textContent = meta[room].cols.map(function (c, i) { return c + ': ' + $('[data-k="' + i + '"]', info).textContent; }).join(' '); }, 300);
    }
    function set(m) { time = Math.max(START, Math.min(END, Math.round(m / 15) * 15)); draw(true); }
    $$('input', ages).forEach(function (r) {
      r.checked = r.value === room;
      r.addEventListener('change', function () { room = r.value; span(); draw(true); });
    });
    range.addEventListener('input', function () { set(+range.value); });
    range.addEventListener('keydown', function (e) {
      if (e.key === 'PageUp') { e.preventDefault(); set(time + 60); }
      if (e.key === 'PageDown') { e.preventDefault(); set(time - 60); }
    });
    $$('[data-step]', stage).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var b = data[room], at = b.indexOf(block()), dir = +btn.getAttribute('data-step');
        if (dir < 0) set(at > 0 ? b[at - 1].from : START);
        else set(at < b.length - 1 ? b[at + 1].from : END);
      });
    });
    var drag = false;
    function fromX(e) { var r = $('.stage', stage).getBoundingClientRect(); set(START + (END - START) * ((e.clientX - r.left) / r.width * 760 - 60) / 640); }
    sun.addEventListener('pointerdown', function (e) { drag = true; try { sun.setPointerCapture(e.pointerId); } catch (x) { /* synthetic */ } e.preventDefault(); });
    sun.addEventListener('pointermove', function (e) { if (drag) fromX(e); });
    ['pointerup', 'pointercancel'].forEach(function (t) { sun.addEventListener(t, function () { drag = false; }); });
    draw(false);
    void shift;
  }
  if (location.hash === '#day' && day) setTimeout(function () { $('#day').scrollIntoView(); }, 50);

  /* ================= 5. visit form ================= */
  var form = $('#visit');
  if (form) {
    var q = new URLSearchParams(location.search);
    var rooms = { nest: 'the Nest', burrow: 'the Burrow', orchard: 'the Orchard' };
    var at = /^\d{1,2}\.\d\d(am|pm)$/.test(q.get('at') || '') ? q.get('at') : '';
    var carried = rooms[q.get('room')] ? 'You were looking at ' + rooms[q.get('room')] + (at ? ' at ' + at : '') + '. Nicola can show you that room.' : '';
    if (carried) { var c = $('[data-carried]', form); c.textContent = carried; c.hidden = false; }
    var wrap = $('[data-slotradios]', form);
    wrap.innerHTML = slots(6).map(function (s) {
      return '<label><input type="radio" name="slot" value="' + s.id + '"' + (q.get('slot') === s.id ? ' checked' : '') + ' data-label="' + s.label + '"><span>' + s.label + '</span></label>';
    }).join('');
    var ids = ['name', 'email', 'born', 'slot'];
    function controls(id) { return id === 'born' ? $$('select', form) : id === 'slot' ? $$('input[name=slot]', form) : [$('#f-' + id)]; }
    function ok(id) {
      var c = controls(id);
      if (id === 'born') return c.every(function (s) { return s.value; });
      if (id === 'slot') return c.some(function (r) { return r.checked; });
      var v = c[0].value.trim();
      return id === 'email' ? /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) : !!v;
    }
    function mark(id) {
      var good = ok(id), err = $('#e-' + id);
      err.hidden = good;
      controls(id).forEach(function (el) {
        if (good) { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); }
        else { el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', 'e-' + id); }
      });
      return good;
    }
    form.addEventListener('change', function (e) {
      ids.forEach(function (id) { if (controls(id).indexOf(e.target) > -1 && !$('#e-' + id).hidden) mark(id); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = ids.filter(function (id) { return !mark(id); });
      if (bad.length) {
        var c = controls(bad[0]);
        (c.filter(function (el) { return el.tagName === 'SELECT' && !el.value; })[0] || c[0]).focus();
        return;
      }
      var slot = $('input[name=slot]:checked', form).getAttribute('data-label');
      var first = $('#f-name').value.trim().split(/\s+/)[0];
      var h = $('#done-h');
      h.textContent = 'You’re booked in for ' + slot + ', ' + first + '.';
      var dc = $('[data-done-carried]'); dc.textContent = carried; dc.hidden = !carried;
      form.hidden = true; $('#done').hidden = false; h.focus();
    });
    $('[data-again]').addEventListener('click', function () { $('#done').hidden = true; form.hidden = false; ($('input[name=slot]:checked', form) || $('#f-name')).focus(); });
  }
})();
