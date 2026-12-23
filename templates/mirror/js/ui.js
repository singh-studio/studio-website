/* The page: opening line, next chair, the finder, the price list, menu and booking form. */
(function () {
  'use strict';
  var WT = window.WT, doc = document, el = doc.getElementById('wt-data');
  if (!WT || !el) return;
  var data = JSON.parse(el.textContent);
  var TZ = 'Pacific/Auckland';
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  function now() { return WT.now(new Date(), TZ); }
  function setupKey() { return window.TIO ? TIO.value('setup') : 'salon'; }
  function h(html) { var t = doc.createElement('template'); t.innerHTML = html; return t.content; }
  function opt(v, label, sel) { return '<option value="' + v + '"' + (sel ? ' selected' : '') + '>' + label + '</option>'; }
  var OPT_DEFAULT = { salon: 1, barber: 0, beauty: 0 }, SVC_DEFAULT = { barber: 'fade' };
  var LEGEND = { salon: 'Length', barber: 'Since the last one', beauty: 'To take off first' };

  /* opening line and next chair */
  function clock() {
    var at = now(), line = WT.notice(at, data);
    $$('[data-notice]').forEach(function (n) { n.textContent = line; });
    var open = $('[data-open]');
    if (open) {
      var hrs = WT.hoursOn(at.day, data), day = WT.DAYS[at.day.getUTCDay()];
      open.textContent = hrs && at.mins >= hrs.open && at.mins < hrs.close ? 'Open now' : 'Closed now';
      $$('[data-day]').forEach(function (r) { r.classList.toggle('today', r.getAttribute('data-day').indexOf(day) > -1); });
    }
  }
  function chairs() {
    var at = now(), key = setupKey(), setup = WT.setupOf(data, key), svc = WT.serviceOf(setup, SVC_DEFAULT[key]), o = OPT_DEFAULT[key] || 0;
    var when = $('[data-sq-when]');
    if (when) {
      var r = WT.result(data, key, svc.id, o, '', at.day);
      when.textContent = r.chair.date + ', ' + r.chair.time;
      $('[data-sq-who]').textContent = 'with ' + r.who;
    }
    $$('[data-next]').forEach(function (n) {
      var p = data.people.filter(function (x) { return x.id === n.getAttribute('data-next'); })[0];
      var s = WT.does(p, setup, svc) ? svc : setup.services.filter(function (x) { return WT.does(p, setup, x); })[0];
      var r = WT.forPerson(data, p, s, o, at.day);
      n.textContent = 'Next chair: ' + r.chair.date + ', ' + r.chair.time;
    });
  }

  /* the finder */
  var box = $('[data-finder]'), state = null;
  function sel(id, label, options) {
    return '<span class="pick"><label for="' + id + '">' + label + '</label><select id="' + id + '">' + options + '</select></span>';
  }
  function fit(s) {
    var m = $('.measure', box); if (!m || !s) return;
    m.textContent = s.options[s.selectedIndex].text;
    s.style.setProperty('--w', Math.ceil(m.getBoundingClientRect().width) + 'px');
  }
  function buildFinder() {
    var key = setupKey(), setup = WT.setupOf(data, key);
    state = { key: key, service: WT.serviceOf(setup, SVC_DEFAULT[key]).id, option: OPT_DEFAULT[key] || 0, who: '' };
    var service = sel('w-service', 'Service', setup.services.map(function (s) { return opt(s.id, s.inSentence, s.id === state.service); }).join(''));
    var option = sel('w-option', LEGEND[key], setup.options.map(function (o, i) { return opt(i, o, i === state.option); }).join(''));
    var who = sel('w-who', 'Who', opt('', 'whoever’s free first', true) + data.people.map(function (p) { return opt(p.id, p.name.split(' ')[0]); }).join(''));
    var sentence = key === 'salon' ? '<span class="words">I’d like </span>' + service + '<span class="words"> for </span>' + option + '<span class="words"> hair, with </span>' + who + '<span class="words">.</span>'
      : key === 'barber' ? '<span class="words">I’d like </span>' + service + '<span class="words">. My last cut was </span>' + option + '<span class="words">. With </span>' + who + '<span class="words">.</span>'
      : '<span class="words">I’d like </span>' + service + '<span class="words">. There’s </span>' + option + '<span class="words"> to take off first. With </span>' + who + '<span class="words">.</span>';
    box.innerHTML = '<div class="sentence">' + sentence + '</div><span class="measure" aria-hidden="true"></span>' +
      '<div class="result"><div class="r-price"><p class="sorry" data-sorry hidden></p><p class="price" data-price></p></div>' +
      '<div class="r-time"><p class="allow" data-allow></p><p class="book-line" data-bring hidden>Bring a book, or borrow one of ours.</p><div data-comb></div><p class="small">One tooth is fifteen minutes.</p></div>' +
      '<div class="r-chair"><p class="small">' + (key === 'beauty' ? 'Next free time' : 'Next chair free') + '</p><p class="when" data-when></p></div></div>' +
      '<p class="included" data-note></p><p class="actions"><a class="btn inv" data-ask href="book/">' + (key === 'beauty' ? 'Ask for this time' : 'Ask for this chair') + '</a><a class="textbtn" href="prices/">Every price, by person</a></p>' +
      '<p class="sr" role="status" aria-live="polite" data-live></p>';
    render(false);
    $$('select', box).forEach(fit);
  }
  function comb(n) {
    function svg(from, to) {
      var w = (to - from) * 20 - 10, p = '';
      for (var i = from; i < to; i++) p += '<rect class="tooth" style="--i:' + i + '" x="' + (i - from) * 20 + '" y="6" width="10" height="' + ((i + 1) % 4 ? 50 : 66) + '"/>';
      return '<svg viewBox="0 0 ' + w + ' 72" width="' + w + '" height="72" aria-hidden="true" focusable="false"><rect width="' + w + '" height="6"/>' + p + '</svg>';
    }
    var per = matchMedia('(max-width: 767px)').matches ? 8 : 16, out = '';
    for (var a = 0; a < n; a += per) out += svg(a, Math.min(n, a + per));
    return out;
  }
  function render(say) {
    var at = now(), setup = WT.setupOf(data, state.key);
    var r = WT.result(data, state.key, state.service, state.option, state.who, at.day);
    var sorry = $('[data-sorry]', box);
    sorry.hidden = !r.sorry;
    sorry.innerHTML = '';
    if (r.sorry) {
      sorry.appendChild(doc.createTextNode(r.sorry + ' doesn’t do this one. ' + r.who + ' has the next chair for it. '));
      var b = doc.createElement('button'); b.type = 'button'; b.className = 'textbtn'; b.textContent = 'Switch to ' + r.who;
      b.addEventListener('click', function () { var s = $('#w-who', box); s.value = r.person.id; state.who = r.person.id; fit(s); render(true); s.focus(); });
      sorry.appendChild(b);
    }
    var pr = $('[data-price]', box);
    pr.textContent = '$' + r.price;
    pr.classList.remove('fade'); void pr.offsetWidth; if (say) pr.classList.add('fade');
    $('[data-allow]', box).textContent = 'Allow ' + WT.words(r.minutes) + '.';
    $('[data-bring]', box).hidden = r.minutes < 180;
    $('[data-comb]', box).innerHTML = comb(WT.teeth(r.minutes));
    $('[data-when]', box).textContent = r.chair.date + ', ' + r.chair.time + ', with ' + r.who;
    $('[data-note]', box).textContent = r.price === 0 ? 'Fringe trims are free between cuts. Call in.'
      : state.key === 'salon' ? 'The wash, the blow-dry and the tea are in the price.' : 'GST is in the price.';
    var header = $('header [data-book]');
    var base = header ? header.getAttribute('href') : 'book/';
    $('[data-ask]', box).setAttribute('href', base + '?service=' + state.service + '&option=' + state.option + '&who=' + (r.sorry ? r.person.id : state.who));
    if (say) $('[data-live]', box).textContent = (r.sorry ? sorry.firstChild.textContent : '') + r.price + ' dollars. Allow ' + WT.words(r.minutes) + '. Next chair free ' + r.chair.date + ' at ' + r.chair.time + ' with ' + r.who + '.';
  }
  if (box) {
    box.addEventListener('change', function (e) {
      var s = e.target;
      if (s.tagName !== 'SELECT') return;
      if (s.id === 'w-service') state.service = s.value;
      if (s.id === 'w-option') state.option = +s.value;
      if (s.id === 'w-who') state.who = s.value;
      fit(s); render(true);
    });
    buildFinder();
    var refit = function () { $$('select', box).forEach(fit); };
    if (doc.fonts) doc.fonts.ready.then(refit);
    if (doc.fonts && doc.fonts.addEventListener) doc.fonts.addEventListener('loadingdone', refit);
    addEventListener('resize', function () { refit(); render(false); });
  }

  /* price list and salon-only notes follow the setup */
  var tableBox = $('[data-table]'), drawn = 'salon';
  function prices() {
    var key = setupKey();
    if (tableBox && key !== drawn) { tableBox.innerHTML = WT.table(data, key); drawn = key; if (window.TIO) TIO.apply(tableBox); }
    $$('[data-in]').forEach(function (n) { n.hidden = n.getAttribute('data-in').split(' ').indexOf(key) < 0; });
    $$('[data-faces]').forEach(function (n) { n.classList.toggle('flat', key !== 'salon'); });
    $$('[data-salon]').forEach(function (n) { n.hidden = key !== 'salon'; });
    $$('[data-other]').forEach(function (n) { n.hidden = key === 'salon'; });
  }

  /* booking form */
  var form = $('#book'), done = $('.done');
  function formSetup(keep) {
    var key = setupKey(), setup = WT.setupOf(data, key), q = new URLSearchParams(location.search);
    var svc = keep ? null : q.get('service'), o = keep ? null : q.get('option'), who = keep ? null : q.get('who');
    svc = WT.serviceOf(setup, svc || SVC_DEFAULT[key]).id;
    o = o !== null && o >= 0 && o <= 2 ? +o : OPT_DEFAULT[key] || 0;
    $('#f-service').innerHTML = setup.services.map(function (s) { return opt(s.id, s.name, s.id === svc); }).join('');
    $('[data-optlegend]').textContent = LEGEND[key];
    $('[data-options]').innerHTML = setup.options.map(function (label, i) {
      return '<label><input type="radio" name="option" value="' + i + '"' + (i === o ? ' checked' : '') + '>' + label.charAt(0).toUpperCase() + label.slice(1) + '</label>';
    }).join('');
    if (who && data.people.some(function (p) { return p.id === who; })) $('#f-who').value = who;
  }
  function fail(id, field, msg) {
    var e = $('#e-' + id); e.textContent = msg;
    if (field.tagName === 'INPUT') { field.setAttribute('aria-invalid', msg ? 'true' : 'false'); field.setAttribute('aria-describedby', 'e-' + id); }
  }
  if (form) {
    formSetup(false);
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = $('#f-name'), contact = $('#f-contact'), days = $$('input[name="days"]', form).filter(function (c) { return c.checked; });
      var bad = [];
      var n = name.value.trim(), c = contact.value.trim();
      fail('name', name, n ? '' : 'Tell us your name so we know who to ask for.'); if (!n) bad.push(name);
      var ok = /\S+@\S+\.\S+/.test(c) || c.replace(/\D/g, '').length >= 7;
      fail('contact', contact, ok ? '' : 'We need a phone number or an email to reply to.'); if (!ok) bad.push(contact);
      fail('days', $('#f-days'), days.length ? '' : 'Pick at least one day that suits.'); if (!days.length) bad.push($('input[name="days"]', form));
      if (bad.length) { bad[0].focus(); return; }
      var s = $('#f-service'), service = s.options[s.selectedIndex].text, w = $('#f-who'), whoText = w.value ? w.options[w.selectedIndex].text : 'whoever’s free first';
      var option = form.querySelector('input[name="option"]:checked').parentNode.textContent;
      var rows = [['What', service], [$('[data-optlegend]').textContent, option], ['Who', w.options[w.selectedIndex].text], ['Days', days.map(function (d) { return d.value; }).join(', ')], ['Time of day', form.querySelector('input[name="when"]:checked').value], ['Contact', c]];
      var note = $('#f-note').value.trim(); if (note) rows.push(['Note', note]);
      done.innerHTML = '';
      var head = doc.createElement('h2'); head.tabIndex = -1; head.textContent = 'Thanks, ' + n + '. This is a demo, so nothing was sent.';
      var p = doc.createElement('p'); p.textContent = 'On a real site, ' + (window.TIO ? TIO.value('name') : '') + ' would now have your request for ' + service.toLowerCase() + ' with ' + whoText + ', and you’d hear back by ' + WT.nextOpenDay(now(), data) + '.';
      var dl = doc.createElement('dl');
      rows.forEach(function (r) { var d = doc.createElement('div'), t = doc.createElement('dt'), v = doc.createElement('dd'); t.textContent = r[0]; v.textContent = r[1]; d.append(t, v); dl.appendChild(d); });
      var again = doc.createElement('button'); again.type = 'button'; again.className = 'textbtn'; again.textContent = 'Start another request';
      again.addEventListener('click', function () { form.reset(); formSetup(true); done.hidden = true; form.hidden = false; name.focus(); });
      done.append(head, p, dl, again);
      form.hidden = true; done.hidden = false; head.focus(); head.scrollIntoView({ block: 'center' });
    });
  }

  /* menu */
  var menu = $('#menu'), openBtn = $('[data-menu-open]');
  if (menu && menu.showModal) {
    openBtn.addEventListener('click', function () { menu.showModal(); openBtn.setAttribute('aria-expanded', 'true'); });
    $('[data-menu-close]', menu).addEventListener('click', function () { menu.close(); });
    menu.addEventListener('close', function () { openBtn.setAttribute('aria-expanded', 'false'); });
  }

  var last = setupKey();
  clock(); chairs(); prices();
  setInterval(clock, 60000);
  doc.addEventListener('tio:change', function () {
    var key = setupKey();
    if (key === last) return;
    last = key; chairs(); prices(); if (box) buildFinder(); if (form) formSetup(true);
  });
})();
