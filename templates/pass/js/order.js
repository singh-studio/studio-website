/* The docket. In a real shop only send() changes: it is the one place an order would leave the page. */
(function () {
  'use strict';
  var doc = document, html = doc.documentElement, NC = window.NC, F = window.NCForm;
  var panel = doc.getElementById('docket');
  if (!panel) return;
  var $ = function (s, r) { return (r || panel).querySelector(s); };
  var home = doc.getElementById('panel-home'), sheet = doc.querySelector('dialog.sheet'), bar = doc.querySelector('.orderbar'), live = doc.querySelector('[data-say]');
  var rows = {}, cart = [], done = null, printing = false;
  var form = $('form.details'), f = form.elements, lines = $('[data-lines]'), paper = $('.order-docket'), send = form.querySelector('[type="submit"]');
  var reduced = matchMedia('(prefers-reduced-motion: reduce)');
  Array.prototype.forEach.call(doc.querySelectorAll('.row[data-id]'), function (r) {
    rows[r.dataset.id] = { el: r, name: r.dataset.name, price: +r.dataset.price, qty: r.querySelector('[data-qty]'), shown: 'add' };
  });

  function count() { return cart.reduce(function (n, c) { return n + c.n; }, 0); }
  function total() { return cart.reduce(function (n, c) { return n + c.n * rows[c.id].price; }, 0); }
  function find(id) { return cart.filter(function (c) { return c.id === id; })[0]; }
  function items(n) { return n + (n === 1 ? ' item' : ' items'); }
  function say(text) { live.textContent = text; }
  function el(tag, text, cls) { var e = doc.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; }
  function button(act, label, sign) {
    var b = el('button'); b.type = 'button'; b.dataset.act = act; b.setAttribute('aria-label', label);
    var s = el('span', sign); s.setAttribute('aria-hidden', 'true'); b.appendChild(s); return b;
  }

  /* menu rows: a plus, a stepper, or gone for tonight */
  function drawRow(id, gone) {
    var r = rows[id], c = find(id), want = gone ? 'gone' : c ? 'step' : 'add', low = r.name.charAt(0).toLowerCase() + r.name.slice(1);
    if (r.name === 'The Table') low = r.name;
    if (r.shown !== want) {
      var had = r.qty.contains(doc.activeElement);
      r.shown = want;
      if (want === 'add') r.qty.replaceChildren(button('add', 'Add ' + r.name, '+'));
      if (want === 'gone') r.qty.replaceChildren(el('span', 'Gone for tonight', 'gone'));
      if (want === 'step') r.qty.replaceChildren(button('less', 'One fewer ' + low, '−'), el('output'), button('add', 'One more ' + low, '+'));
      r.qty.firstChild.classList.add('js-only');
      if (had) { var to = r.qty.querySelector('[data-act="add"]'); if (to) to.focus(); }
    }
    if (c && want === 'step') r.qty.querySelector('output').textContent = c.n;
  }

  function lineFor(q, name, price) {
    var li = el('li'); li.append(el('span', q), el('span', name), el('span', '$' + q * price)); return li;
  }
  function drawLines(list) {
    var old = {};
    Array.prototype.forEach.call(lines.children, function (li) { old[li.dataset.id] = li.dataset.q; });
    lines.replaceChildren.apply(lines, list.map(function (c) {
      var li = lineFor(c.n, rows[c.id].name, rows[c.id].price);
      li.dataset.id = c.id; li.dataset.q = c.n;
      if (old[c.id] !== String(c.n)) li.className = 'is-new';
      return li;
    }));
  }
  function money(sum) { $('[data-total]').textContent = '$' + sum; $('[data-gst]').textContent = '$' + NC.gst(sum); }
  function chosen(plan) {
    var v = +f.time.dataset.picked;
    return v && plan.slots.indexOf(v) > -1 ? v : plan.earliest;
  }
  function when(plan, min) { return (plan.mode === 'next' ? plan.day + ' ' : '') + NC.time(min); }
  function pickupWords(plan) { return 'pickup ' + (plan.mode === 'next' ? plan.day + ' ' : '') + 'from ' + NC.time(plan.earliest); }

  function draw() {
    var plan = NC.plan(new Date(), count()), dropped = [];
    cart = cart.filter(function (c) { if (plan.gone.indexOf(c.id) < 0) return true; dropped.push(rows[c.id].name); return false; });
    if (dropped.length) { plan = NC.plan(new Date(), count()); say(dropped.join(' and ') + ': gone for tonight.'); }
    Object.keys(rows).forEach(function (id) { drawRow(id, plan.gone.indexOf(id) > -1); });
    if (done || printing) return plan;
    var n = count(), at = chosen(plan);
    $('[data-empty]').hidden = n > 0;
    $('[data-full]').hidden = !n;
    $('[data-num]').textContent = plan.number;
    $('[data-who]').textContent = f.name.value.trim();
    $('[data-when]').textContent = when(plan, at);
    drawLines(cart);
    money(total());
    $('[data-chilli]').textContent = 'Chilli: ' + f.chilli.value.toLowerCase();
    $('[data-note]').textContent = f.note.value.trim() ? '“' + f.note.value.trim() + '”' : '';
    var under = $('[data-under]');
    under.hidden = n > 0 && plan.mode === 'tonight';
    under.textContent = plan.mode === 'early' ? 'We open at 5. Order now and yours is first on the rail, ready from ' + NC.time(plan.earliest) + '.'
      : plan.mode === 'next' ? 'The kitchen’s closed tonight. This order is for ' + plan.day + ', ready from ' + NC.time(plan.earliest) + '.'
      : 'Order now and it’s on the pass from ' + NC.time(plan.earliest) + '.';
    var opts = plan.slots.map(function (m, i) { return [m, i ? NC.time(m) : 'As soon as it’s ready, ' + NC.time(m)]; });
    var key = JSON.stringify(opts);
    if (f.time.dataset.key !== key) {
      f.time.dataset.key = key;
      f.time.replaceChildren.apply(f.time, opts.map(function (o) { return new Option(o[1], o[0]); }));
    }
    f.time.value = at;
    form.hidden = !n;
    bar.textContent = items(n) + ' · $' + total() + ' · See your docket';
    return plan;
  }

  function change(id, by) {
    if (done) again(false);
    var c = find(id);
    if (!c) { if (by < 0) return; c = { id: id, n: 0 }; cart.push(c); }
    c.n += by;
    if (!c.n) cart.splice(cart.indexOf(c), 1);
    var plan = draw();
    say(rows[id].name + (by > 0 ? ' added. ' : ' removed. ') + items(count()) + ', $' + total() + ', ' + pickupWords(plan) + '.');
  }
  doc.querySelector('.menu-col').addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]');
    if (b) change(b.closest('.row').dataset.id, b.dataset.act === 'add' ? 1 : -1);
  });
  f.time.addEventListener('change', function () { f.time.dataset.picked = f.time.selectedIndex ? f.time.value : ''; draw(); });
  form.addEventListener('input', function (e) { if (e.target.name !== 'time') draw(); });

  function stored() { try { return JSON.parse(sessionStorage.getItem('nc:order')); } catch (e) { return null; } }
  function keep(o) { try { sessionStorage.setItem('nc:order', JSON.stringify(o)); } catch (e) {} }

  /* state 6: fill the docket from what was sent and hang it on the rail */
  function showDone(o, rise) {
    done = o; printing = false;
    var from = paper.getBoundingClientRect().top;
    $('[data-empty]').hidden = true;
    $('[data-full]').hidden = false;
    $('[data-num]').textContent = o.num;
    $('[data-who]').textContent = o.name;
    $('[data-when]').textContent = (o.later ? o.day + ' ' : '') + NC.time(o.min);
    lines.replaceChildren.apply(lines, o.lines.map(function (l) { return lineFor(l[0], l[1], l[2]); }));
    money(o.total);
    $('[data-chilli]').textContent = 'Chilli: ' + o.chilli.toLowerCase();
    $('[data-note]').textContent = o.note ? '“' + o.note + '”' : '';
    $('[data-done-h]').textContent = 'Docket ' + o.num + ' is on the rail, ' + o.name + '.';
    $('[data-done-p]').textContent = 'Pick it up from 9 Foundry Lane ' + (o.later ? 'on ' + o.day + ' ' : '') + 'at ' + NC.time(o.min) + ' and pay at the pass.';
    paper.classList.remove('is-printing');
    $('.slot').hidden = true;
    $('[data-under]').hidden = true;
    form.hidden = true;
    form.classList.remove('is-sending');
    send.disabled = false; send.textContent = 'Send to the kitchen';
    $('.done-words').hidden = false;
    panel.classList.add('is-done');
    home.classList.add('is-done');
    html.classList.add('menu-has-done');
    bar.textContent = 'Docket ' + o.num + ' is on the rail · See your docket';
    var desk = !phone.matches;
    if (desk) stick();
    panel.scrollTop = 0;
    if (sheet.open) sheet.scrollTop = 0;
    if (rise && desk && paper.animate && !reduced.matches) {
      var d = from - paper.getBoundingClientRect().top;
      paper.style.transformOrigin = '50% 0';
      paper.animate([{ transform: 'translateY(' + d + 'px)' }, { transform: 'translateY(0) rotate(2deg)', offset: .7 }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)' });
    }
    if (!phone.matches || sheet.open) $('[data-done-h]').focus({ preventScroll: true });
  }
  /* on a wide screen, scroll until the docket column is against the rail */
  function stick() {
    var grid = doc.querySelector('.menu-grid'), head = parseFloat(getComputedStyle(html).getPropertyValue('--head-h')) || 76;
    var y = grid.getBoundingClientRect().top + scrollY - head;
    if (scrollY < y) scrollTo({ top: y, behavior: 'instant' });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var before = count(), plan = draw();
    if (count() !== before || !count()) return;
    if (!F.check([[f.name, F.need('We need a name to call out.')], [f.mobile, F.mobile]])) return;
    var min = chosen(plan);
    var order = {
      num: plan.number, ymd: plan.service, day: plan.day, later: plan.mode === 'next', min: min, at: NC.instant(plan.service, min),
      name: f.name.value.trim(), chilli: f.chilli.value, note: f.note.value.trim(), total: total(),
      lines: cart.map(function (c) { return [c.n, rows[c.id].name, rows[c.id].price]; })
    };
    sendOrder(order);
  });
  /* the send step */
  function sendOrder(order) {
    keep(order);
    html.classList.add('menu-has-done');
    doc.dispatchEvent(new CustomEvent('nc:sent'));
    cart = [];
    Object.keys(rows).forEach(function (id) { drawRow(id, false); });
    if (reduced.matches) return showDone(order, false);
    printing = true;
    form.classList.add('is-sending');
    send.disabled = true; send.textContent = 'Printing';
    $('[data-under]').hidden = true;
    $('.slot').hidden = false;
    paper.classList.add('is-printing');
    panel.scrollTop = 0;
    if (sheet.open) sheet.scrollTop = 0;
    if (!phone.matches) stick();
    setTimeout(function () { showDone(order, true); }, 1200);
  }

  function again(focus) {
    done = null;
    form.reset();
    delete f.time.dataset.picked;
    F.set(f.name, ''); F.set(f.mobile, '');
    $('.done-words').hidden = true;
    panel.classList.remove('is-done');
    home.classList.remove('is-done');
    html.classList.remove('menu-has-done');
    lines.replaceChildren();
    draw();
    if (location.hash === '#docket') history.replaceState(null, '', location.pathname + location.search);
    if (!focus) return;
    if (sheet.open) sheet.close();
    else { var first = doc.querySelector('.menu-col [data-act="add"]'); if (first) first.focus(); }
  }
  $('[data-again]').addEventListener('click', function () { again(true); });

  var phone = matchMedia('(max-width: 999px)');
  function place() {
    if (phone.matches) sheet.appendChild(panel);
    else { if (sheet.open) sheet.close(); home.appendChild(panel); }
  }
  phone.addEventListener('change', place);
  bar.addEventListener('click', function () { sheet.showModal(); if (done) $('[data-done-h]').focus({ preventScroll: true }); });
  sheet.querySelector('.sheet-close').addEventListener('click', function () { sheet.close(); });
  sheet.addEventListener('close', function () { bar.focus({ preventScroll: true }); });

  function fromHash() {
    var o = stored();
    if (location.hash !== '#docket' || !o || NC.words(Date.now(), o.at) === null) return;
    if (phone.matches && !sheet.open) sheet.showModal();
    showDone(o, false);
  }
  addEventListener('hashchange', fromHash);
  doc.addEventListener('tio:change', function () { if (!done) draw(); });
  place();
  draw();
  fromHash();
  /* the browser's own jump to #docket would scroll the sheet past its top */
  addEventListener('load', function () { setTimeout(function () { if (sheet.open) sheet.scrollTop = 0; }, 0); });
  setInterval(draw, 20000);
})();
