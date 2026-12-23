/* Dates, the wordmark, the countdown, My timetable and the demo forms. dates.js loads after this file. */
document.addEventListener('DOMContentLoaded', function () {
  'use strict';
  var G = window.GDATES, doc = document, html = doc.documentElement, TIO = window.TIO;
  if (!G) return;
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  function el(tag, cls, text) { var e = doc.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function json(s) { var n = $(s); try { return n ? JSON.parse(n.textContent) : null; } catch (e) { return null; } }
  function fillText(t, map) { return t.replace(/\{([^}]+)\}/g, function (m, k) { return k in map ? map[k] : m; }); }
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var now = Date.now(), ev = G.eventFor(now), S = G.strings(ev), copy = json('[data-copy-json]') || {};
  var root = (function () { var a = $('header .brand'); return a ? a.getAttribute('href').replace(/index\.html$/, '') : ''; })();

  /* ---------- dates ---------- */
  $$('[data-date]').forEach(function (n) { var v = S[n.getAttribute('data-date')]; if (v) n.textContent = v; });
  var daysEl = $('[data-days]');
  function notice() {
    var n = Math.floor((target() - Date.now()) / G.DAY);
    if (daysEl) { daysEl.hidden = n < 1; daysEl.textContent = n + (n === 1 ? ' day' : ' days') + ' to go.'; }
  }

  /* ---------- setup ---------- */
  function setSetup() { html.setAttribute('data-setup', TIO ? TIO.value('setup') : 'conference'); }
  function setupKey() { return html.getAttribute('data-setup'); }
  /* what the countdown runs to: conference 9am, music at noon, drinks at six, all on day 1 */
  function target() {
    var hour = { festival: 12, awards: 18 }[setupKey()];
    return hour ? G.nzToUtc(ev.day1.y, ev.day1.m, ev.day1.d, hour, 0) : ev.targetUtc;
  }
  setSetup();
  notice();

  /* ---------- wordmark fitting ---------- */
  var fitEl = $('[data-fit]');
  function fit() {
    if (!fitEl) return;
    var name = $('.fitname', fitEl); if (!name) return;
    var probe = el('span', 'probe');
    fitEl.appendChild(probe);
    probe.style.fontSize = '100px';
    probe.style.letterSpacing = 'var(--head-track)';
    var widest = 0;
    name.textContent.trim().split(/\s+/).concat(S.year).forEach(function (w, i, all) {
      probe.textContent = w;
      if (i < all.length - 1) widest = Math.max(widest, probe.getBoundingClientRect().width);
    });
    probe.remove();
    if (!widest) return;
    var size = Math.max(40, Math.min(420, 100 * (fitEl.clientWidth - 8) / widest));
    /* a narrow face would otherwise push the dates off a desktop first screen */
    if (window.innerWidth >= 900) size = Math.max(40, Math.min(size, window.innerHeight * .26));
    fitEl.style.fontSize = size + 'px';
  }
  /* extra-wide faces: a heading gets smaller before any word is broken in two */
  function fitWords() {
    $$('h1:not([data-fit]),h2,.ticket-rows h3,.tile-type b,.hname,.aname,.tier .tname').forEach(function (h) {
      h.style.fontSize = '';
      var room = h.clientWidth;
      if (!room || getComputedStyle(h).position === 'absolute') return;
      var probe = el('span', 'probe'), widest = 0;
      probe.style.letterSpacing = 'var(--head-track)';
      h.appendChild(probe);
      (h.innerText.trim().split(/(?<=-)|\s+/)).forEach(function (w) { probe.textContent = w; widest = Math.max(widest, probe.getBoundingClientRect().width); });
      var before = h.matches('.ticket-rows h3') ? parseFloat(getComputedStyle(h).fontSize) * .7 : 0;
      probe.remove();
      if (widest + before > room) h.style.fontSize = (parseFloat(getComputedStyle(h).fontSize) * (room - 4) / (widest + before)).toFixed(1) + 'px';
    });
  }
  function fitAll() { fit(); fitWords(); }
  fitAll();
  if (doc.fonts) { doc.fonts.ready.then(fitAll); doc.fonts.addEventListener && doc.fonts.addEventListener('loadingdone', fitAll); }
  window.addEventListener('resize', fitAll);
  doc.addEventListener('tio:change', function () { setSetup(); notice(); setTimeout(fitAll, 0); });

  /* ---------- progress bar ---------- */
  var bar = $('[data-bar]');
  if (bar) {
    var share = (G.progress(now, ev) * 100).toFixed(1) + '%';
    if (reduced) bar.style.width = share;
    else { bar.style.width = '0'; requestAnimationFrame(function () { requestAnimationFrame(function () { bar.classList.add('draws'); bar.style.width = share; }); }); setTimeout(function () { bar.style.width = share; }, 1500); }
  }

  /* ---------- countdown ---------- */
  var count = $('[data-countdown]');
  if (count) {
    var cells = $('[data-cells]', count), list = json('[data-onnow]') || [], outs = {};
    var build = function () {
      cells.textContent = '';
      count.classList.remove('is-on');
      ['days', 'hours', 'minutes', 'seconds'].forEach(function (k) {
        var c = el('div', 'cell'); outs[k] = el('b'); c.append(outs[k], el('span', null, k)); cells.appendChild(c);
      });
    };
    build();
    var tick = function () {
      var t = Date.now();
      if (t >= ev.endUtc) { location.reload(); return; }
      var goal = target(), key = setupKey();
      if (t >= goal) {
        count.classList.add('is-on');
        if (key === 'festival') cells.textContent = 'The gates are open.';
        else if (key === 'awards') cells.textContent = t < G.nzToUtc(ev.day2.y, ev.day2.m, ev.day2.d, 0, 0) ? 'The doors are open.' : 'Thanks for coming. See you next March.';
        else { var on = G.onNow(t, ev, list); if (on) cells.textContent = on.now ? 'On now in the main hall: ' + on.now : 'Back at ' + on.back; }
        return;
      }
      if (!cells.querySelector('.cell')) build();
      var v = G.countdown(t, { targetUtc: goal });
      Object.keys(outs).forEach(function (k) {
        var s = String(v[k]); if (s.length < 2) s = '0' + s;
        if (outs[k].getAttribute('data-v') === s) return;
        outs[k].setAttribute('data-v', s);
        outs[k].replaceChildren.apply(outs[k], s.split('').map(function (d) { return el('i', null, d); }));
      });
    };
    count.setAttribute('aria-live', 'off');
    tick(); setInterval(tick, 1000);
    doc.addEventListener('tio:change', function () { build(); tick(); });
  }

  /* ---------- menu ---------- */
  var menu = $('#menu'), opener = $('[data-menu-open]');
  if (menu && opener && menu.showModal) {
    opener.addEventListener('click', function () { menu.showModal(); opener.setAttribute('aria-expanded', 'true'); });
    $('[data-menu-close]', menu).addEventListener('click', function () { menu.close(); });
    menu.addEventListener('close', function () { opener.setAttribute('aria-expanded', 'false'); });
  }

  /* ---------- picks ---------- */
  var KEY = 'programme:picks', query = new URLSearchParams(location.search), memory = [];
  function readPicks() {
    try { var v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : []; } catch (e) { return memory; }
  }
  function writePicks(v) { memory = v; try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* private mode: picks last for this page */ } }
  var fromLink = query.get('mine');
  if (fromLink) writePicks(fromLink.split(',').filter(function (i) { return /^d[12]-[a-z0-9]+$/.test(i); }));
  var picks = fromLink ? memory.slice() : readPicks();
  function plural(n) { return n + (n === 1 ? ' session' : ' sessions'); }

  /* ---------- home ---------- */
  var picked = $('[data-picked]');
  if (picked && picks.length) { picked.hidden = false; $('[data-picked-text]', picked).textContent = 'You’ve picked ' + plural(picks.length) + '.'; }
  var panes = $$('[data-pane]');
  if (panes.length) {
    var show = function (id) { panes.forEach(function (p) { p.classList.toggle('is-on', p.getAttribute('data-pane') === id); }); };
    show((panes.filter(function (p) { return $('img', p); })[0] || panes[0]).getAttribute('data-pane'));
    $$('[data-head]').forEach(function (li) {
      var id = li.getAttribute('data-head');
      li.addEventListener('pointerenter', function () { show(id); });
      li.addEventListener('focusin', function () { show(id); });
    });
  }

  /* ---------- My timetable ---------- */
  var tt = $('[data-timetable]');
  if (tt) (function () {
    var T = copy.tt, days = $$('[data-daysheet]', tt), tray = $('[data-tray]', tt), live = $('[data-live]', tt), said = $('[data-said]', tt);
    var rows = $$('.ses', tt), byId = {}, view = 'all', day = 1;
    rows.forEach(function (r) {
      var id = r.getAttribute('data-id'), who = $('.who', r);
      byId[id] = { el: r, id: id, day: +r.getAttribute('data-day'), start: r.getAttribute('data-start'), end: r.getAttribute('data-end'), room: r.getAttribute('data-room'), title: $('h3', r).textContent, who: who ? who.textContent : '', pick: $('.pick', r) };
    });
    var pickable = function (id) { return byId[id] && byId[id].pick; };
    picks = picks.filter(pickable);
    tt.classList.add('is-live');
    function say(t) { live.textContent = ''; setTimeout(function () { live.textContent = t; }, 30); }
    function note(t) { said.textContent = t; say(t); }
    function render() {
      var chosen = picks.map(function (i) { return byId[i]; }), over = G.overlaps(chosen), n = chosen.length;
      rows.forEach(function (r) {
        var s = byId[r.getAttribute('data-id')], on = picks.indexOf(s.id) > -1, clash = $('.clash', r);
        r.classList.toggle('is-picked', on);
        if (s.pick) { s.pick.setAttribute('aria-pressed', String(on)); s.pick.setAttribute('aria-label', 'Add ' + s.title + ' to my timetable'); }
        clash.hidden = !over[s.id];
        clash.textContent = over[s.id] ? over[s.id].map(function (o) { return fillText(T.clash, { 'other title': byId[o].title }); }).join('. ') : '';
        r.hidden = view === 'mine' && !on;
      });
      days.forEach(function (d) {
        d.hidden = +d.getAttribute('data-daysheet') !== day;
        $$('.slot', d).forEach(function (sl) { sl.hidden = !$('.ses:not([hidden])', sl); });
      });
      $('[data-empty]', tt).hidden = !(view === 'mine' && !n);
      $('.day:not([hidden]) .colheads', tt).hidden = view === 'mine' && !n;
      $$('[data-daybtn]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-daybtn') === day)); });
      $$('[data-view]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-view') === view)); });
      tray.hidden = !n;
      var c = Object.keys(over).length;
      $('[data-count-text]', tray).textContent = fillText(T.tray, { n: n, c: c }).replace(/^1 sessions/, '1 session');
      $('[data-buy]', tray).setAttribute('href', root + 'tickets/?mine=' + picks.join(','));
      drawNow();
    }
    function drawNow() {
      $$('.nowline', tt).forEach(function (n) { n.remove(); });
      var t = Date.now(), c = day === 1 ? ev.day1 : ev.day2;
      var from = G.nzToUtc(c.y, c.m, c.d, 8, 0), to = G.nzToUtc(c.y, c.m, c.d, 21, 0);
      if (t < from || t > to || view === 'mine') return;
      var next = $$('.slot', days[day - 1]).filter(function (sl) { var p = sl.getAttribute('data-start').split(':'); return G.nzToUtc(c.y, c.m, c.d, +p[0], +p[1]) > t; })[0];
      var line = el('li', 'nowline'); line.appendChild(el('span', null, 'Now'));
      var ol = $('.sheet', days[day - 1]);
      if (next) ol.insertBefore(line, next); else ol.appendChild(line);
    }
    rows.forEach(function (r) {
      var s = byId[r.getAttribute('data-id')];
      if (!s.pick) return;
      s.pick.addEventListener('click', function () {
        var i = picks.indexOf(s.id);
        if (i > -1) picks.splice(i, 1); else picks.push(s.id);
        writePicks(picks);
        render();
        said.textContent = '';
        say(fillText(i > -1 ? T.removed : T.added, { title: s.title, weekday: G.weekday(s.day === 1 ? ev.day1 : ev.day2), time: s.start, n: picks.length }));
        if (view === 'mine' && i > -1) $('[data-view="mine"]').focus();
      });
    });
    $$('[data-daybtn]').forEach(function (b) { b.addEventListener('click', function () { day = +b.getAttribute('data-daybtn'); render(); }); });
    $$('[data-view]').forEach(function (b) { b.addEventListener('click', function () { view = b.getAttribute('data-view'); render(); }); });
    $('[data-ics]', tray).addEventListener('click', function () {
      var venue = tt.getAttribute('data-venue');
      var text = G.ics(picks.map(function (i) { return byId[i]; }), ev, { venue: venue, stamp: Date.now(), domain: 'programme.example' });
      var a = el('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/calendar;charset=utf-8' })); a.download = T.exportName;
      doc.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      note(fillText(T.exportDone, { n: picks.length }).replace('all 1 sessions', 'your session'));
    });
    $('[data-copy]', tray).addEventListener('click', function () {
      var url = location.origin + location.pathname + '?mine=' + picks.join(',');
      var fail = function () { said.textContent = 'Copy this link: ' + url; say('Copy this link'); };
      if (!navigator.clipboard || !navigator.clipboard.writeText) return fail();
      navigator.clipboard.writeText(url).then(function () { note(T.copied); }, fail);
    });
    $('[data-clear]', tray).addEventListener('click', function () { picks = []; writePicks(picks); render(); say('0 in your timetable.'); $('[data-view="all"]').focus(); });
    var target = byId[query.get('s')];
    if (target) day = target.day;
    else if (G.nzToUtc(ev.day2.y, ev.day2.m, ev.day2.d, 0, 0) <= now) day = 2;
    render();
    if (target) { target.el.classList.add('is-target'); setTimeout(function () { target.el.scrollIntoView({ block: 'center' }); target.el.focus({ preventScroll: true }); }, 60); }
    if (fromLink) { query.delete('mine'); var q = query.toString(); try { history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash); } catch (e) { /* file:// */ } }
    setInterval(drawNow, 60000);
  })();

  /* ---------- demo forms: nothing leaves the page ---------- */
  var emailOk = function (v) { return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim()); };
  function setErr(input, box, msg) {
    box.textContent = msg || '';
    if (input) { if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); }
  }

  var mail = $('[data-mail]');
  if (mail) mail.addEventListener('submit', function (e) {
    e.preventDefault();
    var i = mail.elements.email, ok = emailOk(i.value);
    setErr(i, $('.err', mail), ok ? '' : copy.tickets.email);
    if (!ok) return i.focus();
    var done = $('.done', mail);
    $('label', mail).hidden = true; $('.inline', mail).hidden = true;
    done.textContent = 'Done. This is a demo, so nothing was sent.'; done.focus();
  });

  var contact = $('[data-contact]');
  if (contact) (function () {
    var about = query.get('about'), sel = contact.elements.about;
    if (about && $$('option', sel).some(function (o) { return o.value === about; })) sel.value = about;
    contact.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = null, f = contact.elements;
      [['name', !!f.name.value.trim()], ['email', emailOk(f.email.value)], ['message', !!f.message.value.trim()]].forEach(function (c) {
        setErr(f[c[0]], $('[data-err="' + c[0] + '"]', contact), c[1] ? '' : copy.contact[c[0]]);
        if (!c[1] && !first) first = f[c[0]];
      });
      if (first) return first.focus();
      var done = $('[data-done]');
      done.textContent = fillText(copy.contactDone, { 'first name': f.name.value.trim().split(/\s+/)[0] });
      contact.hidden = true; done.focus();
    });
  })();

  var order = $('[data-order]');
  if (order) (function () {
    var f = order.elements, qty = 1, names = $('[data-names]', order), review = $('[data-review]', order), reviewBtn = $('[data-review-btn]', order);
    var radios = $$('input[name="tier"]', order);
    var money = function (n) { return '$' + n.toLocaleString('en-NZ'); };
    var tier = function () { return radios.filter(function (r) { return r.checked; })[0]; };
    var seats = function () { var t = tier(); return t && +t.getAttribute('data-seats') > 1 ? +t.getAttribute('data-seats') : qty; };
    var sumText = function () {
      var t = tier(); if (!t) return 'Choose a ticket to see the total.';
      var p = +t.getAttribute('data-price'), group = +t.getAttribute('data-seats') > 1, n = group ? 1 : qty;
      var one = t.getAttribute('data-one');
      if (one) return n + ' ' + (n > 1 ? t.getAttribute('data-many') : one) + ' at ' + money(p) + ' is ' + money(p * n) + ', including GST.';
      return n + ' ' + t.getAttribute('data-name') + (group ? (n > 1 ? 's' : '') : (n > 1 ? ' tickets' : ' ticket')) + ' at ' + money(p) + ' is ' + money(p * n) + ', including GST.';
    };
    var tag = function () { return { festival: 'wristband', awards: 'seat' }[setupKey()] || 'lanyard'; };
    var wanted_names = function () { var t = tier(); return t && t.getAttribute('data-lanyards') ? +t.getAttribute('data-lanyards') : seats(); };
    function update() {
      var t = tier(), group = t && +t.getAttribute('data-seats') > 1;
      if (t && !group) qty = Math.min(qty, +t.getAttribute('data-max'));
      $('[data-qtybox]', order).hidden = !!group;
      $('[data-qty]', order).textContent = qty;
      var n = wanted_names();
      $('[data-daybox]', order).hidden = !(t && t.hasAttribute('data-day-pick'));
      var noun = { festival: 'wristband', awards: 'seat' }[setupKey()] || 'ticket';
      $('[data-step="-1"]', order).setAttribute('aria-label', 'One fewer ' + noun);
      $('[data-step="1"]', order).setAttribute('aria-label', 'One more ' + noun);
      while (names.children.length < n) {
        var k = names.children.length + 1, box = el('div', 'field'), l = el('label', null, 'Name for lanyard ' + k), i = el('input'), err = el('p', 'err');
        i.id = 'o-name-' + k; i.name = 'lanyard' + k; l.htmlFor = i.id; i.autocomplete = k === 1 ? 'name' : 'off'; err.id = i.id + '-err'; i.setAttribute('aria-describedby', err.id);
        box.append(l, i, err); names.appendChild(box);
      }
      Array.prototype.forEach.call(names.children, function (box, i) {
        box.hidden = i >= n;
        $('label', box).textContent = ((t && t.getAttribute('data-label')) || 'Name for ' + tag() + ' {k}').replace('{k}', i + 1);
      });
      $('[data-sum]', order).textContent = sumText();
      review.hidden = true; reviewBtn.parentNode.hidden = false;
    }
    radios.forEach(function (r) { r.addEventListener('change', function () { setErr(null, $('[data-err="tier"]', order)); update(); }); });
    $$('[data-step]', order).forEach(function (b) {
      b.addEventListener('click', function () {
        var t = tier(), max = t ? +t.getAttribute('data-max') : 8;
        qty = Math.max(1, Math.min(max, qty + +b.getAttribute('data-step'))); update();
      });
    });
    order.addEventListener('input', function (e) {
      if (e.target.name === 'tier') return;
      if (!review.hidden) { review.hidden = true; reviewBtn.parentNode.hidden = false; }
    });
    var wanted = query.get('tier');
    if (wanted === 'early' && setupKey() === 'conference') setErr(null, $('[data-err="tier"]', order), copy.tickets.soldout);
    else radios.forEach(function (r) { if (r.value === wanted) r.checked = true; });

    /* a timetable chosen on the way here comes with the order */
    var titles = [];
    var mine = $('[data-mine]', order);
    if (picks.length) {
      mine.classList.add('conf');
      mine.hidden = false;
      mine.textContent = 'You’ve picked ' + plural(picks.length) + '. ';
      var a = el('a', null, 'View timetable'); a.href = root + 'timetable/'; mine.appendChild(a);
    }
    update();

    order.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = null, t = tier();
      setErr(null, $('[data-err="tier"]', order), t ? '' : copy.tickets.tier);
      if (!t) first = radios.filter(function (r) { return !r.disabled && r.offsetParent; })[0];
      $$('input', names).slice(0, wanted_names()).forEach(function (i) {
        var bad = !i.value.trim();
        setErr(i, i.parentNode.querySelector('.err'), bad ? (t && t.getAttribute('data-need')) || copy.tickets.name.replace('lanyard', tag()) : '');
        if (bad && !first) first = i;
      });
      var bad = !emailOk(f.email.value);
      setErr(f.email, $('[data-err="email"]', order), bad ? copy.tickets.email : '');
      if (bad && !first) first = f.email;
      if (first) return first.focus();
      var lines = [sumText(), 'For: ' + $$('input', names).slice(0, wanted_names()).map(function (i) { return i.value.trim(); }).join(', '), 'Email: ' + f.email.value.trim()];
      if (f.notes.value.trim()) lines.push('We should know: ' + f.notes.value.trim());
      if (f.invoice.checked) lines.push('Send an invoice to my organisation');
      if (t.hasAttribute('data-day-pick')) lines.splice(1, 0, 'Day: ' + f.day.options[f.day.selectedIndex].text);
      if (picks.length && setupKey() === 'conference') lines.push('Your timetable: ' + plural(picks.length) + ' picked');
      $('[data-review-list]', order).replaceChildren.apply($('[data-review-list]', order), lines.map(function (l) { return el('li', null, l); }));
      review.hidden = false; reviewBtn.parentNode.hidden = true; review.focus();
    });
    $('[data-change]', order).addEventListener('click', function () { review.hidden = true; reviewBtn.parentNode.hidden = false; reviewBtn.focus(); });
    $('[data-confirm]', order).addEventListener('click', function () {
      var done = $('[data-confirmed]');
      $('[data-confirm-text]', done).textContent = fillText((copy[setupKey()] || {}).done || copy.ticketDone, { 'first name': f.lanyard1.value.trim().split(/\s+/)[0] });
      order.hidden = true; done.hidden = false; done.focus(); done.scrollIntoView({ block: 'center' });
    });
    /* a different setup sells different things, so the order starts again */
    var was = setupKey();
    doc.addEventListener('tio:change', function () {
      if (setupKey() === was) return;
      was = setupKey(); qty = 1;
      order.reset(); names.textContent = '';
      $$('.err', order).forEach(function (e) { e.textContent = ''; });
      $$('[aria-invalid]', order).forEach(function (e) { e.removeAttribute('aria-invalid'); });
      order.hidden = false; $('[data-confirmed]').hidden = true;
      update();
    });
  })();
});
