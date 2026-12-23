/* Storefront. 1 cart sums, 2 dates, 3 renderers (also used to write the static HTML), 4 page behaviour. */
(function (global) {
  'use strict';

  /* ================= 1. cart sums (money is worked in cents) ================= */
  var MAX = 9, WRAP_PRICE = 4, FLAT = 6.5, FREE_OVER = 60;

  function emptyCart() { return { items: {}, wrap: false, msg: '' }; }
  function clampQty(q) { q = Math.floor(Number(q)); if (!(q > 0)) return 0; return Math.min(MAX, q); }
  function setQty(cart, id, q) {
    var items = {}, k;
    for (k in cart.items) if (cart.items.hasOwnProperty(k)) items[k] = cart.items[k];
    q = clampQty(q);
    if (q) items[id] = q; else delete items[id];
    return { items: items, wrap: cart.wrap && Object.keys(items).length > 0, msg: cart.msg };
  }
  function addQty(cart, id, n) { return setQty(cart, id, (cart.items[id] || 0) + n); }
  function count(cart) { return Object.keys(cart.items).reduce(function (a, k) { return a + cart.items[k]; }, 0); }
  function totals(cart, catalog, shop) {
    shop = shop || { flat: FLAT, freeOver: FREE_OVER, wrap: WRAP_PRICE };
    var lines = Object.keys(cart.items).filter(function (id) { return catalog[id]; }).map(function (id) {
      return { id: id, qty: cart.items[id], total: Math.round(catalog[id].price * 100) * cart.items[id] };
    });
    var goods = lines.reduce(function (a, l) { return a + l.total; }, 0);
    var wrap = lines.length && cart.wrap ? Math.round(shop.wrap * 100) : 0;
    var subtotal = goods + wrap;
    var free = Math.round(shop.freeOver * 100);
    var courier = !lines.length || subtotal >= free ? 0 : Math.round(shop.flat * 100);
    return { lines: lines, wrap: wrap, subtotal: subtotal, courier: courier, away: lines.length ? Math.max(0, free - subtotal) : free, total: subtotal + courier };
  }
  function money(cents) { return '$' + (cents / 100).toFixed(2); }
  function shelfMoney(dollars) { return '$' + (dollars % 1 ? dollars.toFixed(2) : dollars); }

  /* ================= 2. dates (New Zealand, worked from today) ================= */
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var MATARIKI = ['2026-6-10', '2027-5-25', '2028-6-14', '2029-6-6', '2030-5-21', '2031-6-11', '2032-6-2'];
  function date(y, m, d) { return new Date(Date.UTC(y, m, d)); }
  function add(d, n) { return new Date(d.getTime() + n * 86400000); }
  function weekend(d) { return d.getUTCDay() % 6 === 0; }
  function same(a, b) { return a.getTime() === b.getTime(); }
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25),
      g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4,
      l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    return date(y, Math.floor((h + l - 7 * m + 114) / 31) - 1, ((h + l - 7 * m + 114) % 31) + 1);
  }
  function monday(d) { while (weekend(d)) d = add(d, 1); return d; }
  function nthMonday(y, m, n) { var d = date(y, m, 1); while (d.getUTCDay() !== 1) d = add(d, 1); return add(d, 7 * (n - 1)); }
  function holidays(y) {
    var list = [], e = easter(y), anni = date(y, 0, 22), dow = anni.getUTCDay();
    anni = add(anni, dow >= 5 ? 8 - dow : 1 - dow);
    /* paired days that move past the weekend together */
    [[date(y, 0, 1), date(y, 0, 2)], [date(y, 11, 25), date(y, 11, 26)]].forEach(function (pair) {
      var first = monday(pair[0]), second = monday(pair[1]);
      if (same(first, second) || second < first) second = monday(add(first, 1));
      list.push(first, second);
    });
    list.push(anni, monday(date(y, 1, 6)), add(e, -2), add(e, 1), monday(date(y, 3, 25)), nthMonday(y, 5, 1), nthMonday(y, 9, 4));
    MATARIKI.forEach(function (s) { var p = s.split('-'); if (+p[0] === y) list.push(date(y, +p[1], +p[2])); });
    return list;
  }
  function holiday(d) { return holidays(d.getUTCFullYear()).some(function (h) { return same(h, d); }); }
  function workday(d) { while (weekend(d) || holiday(d)) d = add(d, 1); return d; }
  function nzNow(at) {
    var p = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Pacific/Auckland', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
      .formatToParts(at || new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { day: date(+p.year, +p.month - 1, +p.day), hour: +p.hour };
  }
  function long(d) { return DAYS[d.getUTCDay()] + ' ' + d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()]; }
  function dispatchDay(now) {
    if (!weekend(now.day) && !holiday(now.day) && now.hour < 12) return now.day;
    return workday(add(now.day, 1));
  }
  function pourDay(tuesday) { return workday(tuesday); }
  function lastPour(now) {
    var t = add(now.day, -((now.day.getUTCDay() + 5) % 7));
    if (pourDay(t) > now.day) t = add(t, -7);
    return pourDay(t);
  }
  function nextPour(now) {
    var t = add(now.day, -((now.day.getUTCDay() + 5) % 7));
    while (pourDay(t) <= now.day) t = add(t, 7);
    return pourDay(t);
  }
  function readyDay(pour) { return workday(add(pour, 3)); }
  function shutSaturday(d) { return (d.getUTCMonth() === 11 && d.getUTCDate() === 25) || (d.getUTCMonth() === 0 && d.getUTCDate() === 1); }
  function doorLine(now) {
    var d = now.day;
    if (d.getUTCDay() === 6 && !shutSaturday(d) && now.hour >= 10 && now.hour < 14) return 'The door is open now, until 2pm.';
    if (!(d.getUTCDay() === 6 && !shutSaturday(d) && now.hour < 10)) d = add(d, 1);
    var skipped = false;
    while (d.getUTCDay() !== 6 || shutSaturday(d)) { if (d.getUTCDay() === 6) skipped = true; d = add(d, 1); }
    return skipped ? 'The door opens ' + long(d) + ' at 10am.' : 'The door opens Saturday at 10am.';
  }

  /* ================= 3. renderers ================= */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function label(c, p, tag, cls) {
    tag = tag || 'h3';
    return '<div class="label' + (cls ? ' ' + cls : '') + '"><span class="maker" data-t="short">' + esc(c.short) + '</span>' +
      '<' + tag + ' class="pname">' + esc(p.name) + '</' + tag + '>' +
      '<span class="notes">' + p.notes.map(esc).join(' · ') + '</span></div>';
  }
  function photo(c, p, sizes) {
    if (c.photos) return '<div class="stand"><div class="ph prod' + (c.candles ? '' : ' made') + ' p-' + p.id + '" style="--scent:' + p.colour + '">' + c.img(p.photo, sizes) + '</div></div>';
    return '<div class="stand"><div class="ph field" style="--scent:' + p.colour + '"></div></div>';
  }
  function addButton(p, text, cls) {
    return '<button type="button" class="btn needs-js' + (cls ? ' ' + cls : '') + '" data-add="' + p.id + '" aria-label="' + esc(text + ', ' + p.name) + '"><span data-label>' + esc(text) + '</span></button>';
  }
  var NOJS = '<p class="no-js small">Buying needs JavaScript switched on.</p>';

  var R = {
    grid: function (c) {
      return c.setup.services.map(function (p) {
        var out = c.stock[p.id] && c.stock[p.id].state === 'soldout', low = c.stock[p.id] && c.stock[p.id].state === 'low';
        return '<li class="card">' + '<a class="cardshot" href="' + c.root + 'shop/#' + p.id + '" aria-label="' + esc(p.name) + ', full notes">' + photo(c, p, '(min-width: 900px) 30vw, 46vw') + '</a>' +
          label(c, p) +
          (p.spec ? '<p class="spec small">' + esc(p.spec) + '</p>' : '') +
          '<div class="buy"><p class="price">' + shelfMoney(p.price) + '</p>' +
          '<p class="small stock">' + (low ? c.stock[p.id].left + ' left from this pour.' : out ? 'Sold out until the next pour.' : '') + '</p>' +
          (out ? '<a class="btn btn-line" href="' + c.root + 'shop/#' + p.id + '">Email me when it’s back</a>' : addButton(p, 'Add to cart') + NOJS) +
          '</div></li>';
      }).join('');
    },
    finderShelf: function (c) {
      return c.setup.services.map(function (p) {
        var f = c.setup.finder.families.map(function (x) { return x.key; }).indexOf(p.family);
        return '<li class="fc" data-family="' + p.family + '" data-strength="' + p.strength + '" data-id="' + p.id + '" style="--col:' + (f + 1) + ';--row:' + (p.strength === 'quiet' ? 1 : 2) + '">' +
          '<a href="' + c.root + 'shop/#' + p.id + '">' + photo(c, p, '(min-width: 900px) 15vw, 30vw') + label(c, p, 'span') + '</a></li>';
      }).join('');
    },
    rows: function (c) {
      var list = c.setup.services.slice(), hi = c.setup.heroProduct;
      list.sort(function (a, b) { return (b.id === hi) - (a.id === hi); });
      return list.map(function (p, i) {
        var s = c.stock[p.id] || {};
        var stock = s.state === 'soldout' ? '' : s.state === 'low' ? s.left + ' left from this pour.' : null;
        var act = s.state === 'soldout'
          ? '<div class="soldout"><p data-soldtext>' + esc(p.name) + ' has sold out. It’s back after the next pour.</p>' + notify(p.id) + '</div>'
          : '<div class="actrow needs-js"><div class="stepper" role="group" aria-label="How many ' + esc(p.name) + '"><button type="button" data-step="-1" aria-label="One less ' + esc(p.name) + '">−</button><output>1</output><button type="button" data-step="1" aria-label="One more ' + esc(p.name) + '">+</button></div>' +
            addButton(p, 'Add to cart, ' + shelfMoney(p.price), 'rowadd') + '</div>' + NOJS;
        return '<article class="row shelfsec' + (i % 2 ? ' flip' : '') + (i === 0 ? ' first' : '') + '" id="' + p.id + '" data-family="' + p.family + '">' +
          '<div class="wrap grid rowtop">' + '<div class="rowshot">' + photo(c, p, '(min-width: 900px) 40vw, 92vw') + '</div>' +
          '<div class="rowtext"><h2>' + esc(p.name) + '</h2><p class="statement">' + esc(p.text) + '</p>' + (p.more ? '<p>' + esc(p.more) + '</p>' : '') + '</div></div>' +
          '<div class="shelf" aria-hidden="true"></div>' +
          '<div class="wrap grid rowedge">' + label(c, p, 'span') +
          '<div class="edgefacts"><p class="price">' + shelfMoney(p.price) + '</p>' + (p.spec ? '<p class="small">' + esc(p.spec) + '</p>' : (c.setup.unit ? '<p class="small">' + esc(c.setup.unit) + '</p>' : '')) +
          (stock === '' ? '' : '<p class="small stock"' + (stock === null ? ' data-leaves' : '') + '>' + (stock === null ? 'In stock.' : stock) + '</p>') + '</div>' +
          '<div class="edgeact">' + act + '</div></div></article>';
      }).join('');
    },
    heroNotes: function (c) {
      var p = c.setup.services.filter(function (s) { return s.id === c.setup.heroProduct; })[0];
      var more = c.candles ? ['Dry and grassy, like the dunes behind the beach.', 'Grey, sun-bleached, a little sweet.', 'The clean edge that stops it being a campfire.'] : [];
      return p.notes.map(function (n, i) { return '<li><h2 class="note">' + esc(n) + '</h2>' + (more[i] ? '<p>' + more[i] + '</p>' : '') + '</li>'; }).join('');
    },
    chips: function (c) {
      return '<button type="button" class="chip" aria-pressed="true" data-chip="all">All</button>' + c.setup.finder.families.map(function (f) {
        return '<button type="button" class="chip" aria-pressed="false" data-chip="' + f.key + '">' + cap(f.key) + '</button>';
      }).join('');
    }
  };
  function notify(id) {
    return '<form class="notify needs-js" novalidate><label for="notify-' + id + '">Email</label><div class="inline"><input id="notify-' + id + '" type="email" autocomplete="email"><button type="submit" class="btn">Tell me</button></div><p class="err" role="status"></p></form>';
  }

  var core = { MAX: MAX, emptyCart: emptyCart, setQty: setQty, addQty: addQty, count: count, totals: totals, money: money,
    holiday: holiday, dispatchDay: dispatchDay, lastPour: lastPour, nextPour: nextPour, readyDay: readyDay, doorLine: doorLine, date: date, long: long, R: R };
  if (typeof module === 'object' && module.exports) { module.exports = core; return; }

  /* ================= 4. page behaviour ================= */
  var doc = document, C = window.TRYON, TIO = window.TIO;
  var rootEl = doc.getElementById('data');
  var ROOT = rootEl.getAttribute('data-root');
  var SHOP = JSON.parse(rootEl.getAttribute('data-shop'));
  SHOP.wrap = +SHOP.wrap; SHOP.flat = +SHOP.flat; SHOP.freeOver = +SHOP.freeOver;
  var STOCK = { 'late-shift': { state: 'low', left: +SHOP.lateLeft }, 'garden-party': { state: 'soldout' } };
  var EXTRAS = JSON.parse(rootEl.getAttribute('data-extras'));
  var KEY = 'shop-cart:' + C.slug;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };

  var catalog = {};
  C.setups.forEach(function (s) { s.services.forEach(function (p) { catalog[p.id] = p; }); });
  EXTRAS.forEach(function (x) { catalog[x.id] = x; });

  function setupNow() { var k = TIO.value('setup'); return C.setups.filter(function (s) { return s.key === k; })[0] || C.setups[0]; }
  function ctx() {
    var s = setupNow();
    return { setup: s, root: ROOT, short: TIO.value('short'), photos: s.productPhotos !== false, candles: s.candles === true, stock: STOCK,
      img: function (key, sizes) {
        var img = $('#photos').content.querySelector('img[data-k="' + key + '"]').cloneNode(true);
        img.setAttribute('sizes', sizes);
        return img.outerHTML;
      } };
  }

  /* ---------- cart store ---------- */
  var cart = load();
  function load() {
    var c = emptyCart();
    try {
      var raw = JSON.parse(localStorage.getItem(KEY));
      if (raw && raw.items) Object.keys(raw.items).forEach(function (id) { if (catalog[id] && !(STOCK[id] && STOCK[id].state === 'soldout')) c = setQty(c, id, raw.items[id]); });
      if (raw) { c.wrap = !!raw.wrap && count(c) > 0; c.msg = String(raw.msg || '').slice(0, 140); }
    } catch (e) { /* private mode: the cart lives on this page only */ }
    return c;
  }
  function store() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { /* as above */ } }
  function commit(next) { cart = next; store(); paintCart(); paintOrder(); }

  function smallLabel(p) {
    return '<div class="label mini"><span class="maker" data-t="short">' + esc(TIO.value('short')) + '</span><span class="pname">' + esc(p.name) + '</span>' +
      (p.notes ? '<span class="notes">' + p.notes.map(esc).join(' · ') + '</span>' : '') + '</div>';
  }
  function sumsHtml(t, done) {
    return '<dl class="sums">' + (t.wrap ? '<div><dt>Wrap and card</dt><dd>' + money(t.wrap) + '</dd></div>' : '') +
      '<div><dt>Subtotal</dt><dd>' + money(t.subtotal) + '</dd></div><div><dt>Courier</dt><dd>' + (t.courier ? money(t.courier) : 'Free') + '</dd></div></dl>' +
      (done ? '' : '<p class="nudge small">' + (t.away ? money(t.away) + ' away from free shipping.' : 'Free shipping, sorted.') + '</p>') +
      '<dl class="sums total"><div><dt>Total, including GST</dt><dd>' + money(t.total) + '</dd></div></dl>';
  }

  var cartDlg = $('#cart'), cartBody = $('#cart-body'), cartStatus = $('#cart-status');
  function paintCart() {
    var n = count(cart);
    $$('[data-cart-open]').forEach(function (b) {
      b.setAttribute('aria-label', 'Cart, ' + n + (n === 1 ? ' item' : ' items'));
      $('[data-count-badge]', b).textContent = n;
    });
    if (!cartDlg) return;
    var t = totals(cart, catalog, SHOP);
    if (!t.lines.length) {
      cartBody.innerHTML = '<p class="statement">Nothing in here yet. The shelf disagrees with that decision.</p><p><a class="textlink" href="' + ROOT + 'shop/" data-cart-close>Back to the shelf</a></p>';
    } else {
      cartBody.innerHTML = '<ul class="lines">' + t.lines.map(function (l) {
        var p = catalog[l.id];
        return '<li>' + smallLabel(p) + '<div class="linectl"><div class="stepper" role="group" aria-label="' + esc(p.name) + ' quantity">' +
          '<button type="button" data-cq="-1" data-id="' + l.id + '" aria-label="Remove one ' + esc(p.name) + '">−</button><output>' + l.qty + '</output>' +
          '<button type="button" data-cq="1" data-id="' + l.id + '" aria-label="Add one ' + esc(p.name) + '"' + (l.qty >= MAX ? ' disabled' : '') + '>+</button></div>' +
          '<p class="price">' + money(l.total) + '</p></div></li>';
      }).join('') + '</ul>' +
        '<label class="check"><input type="checkbox" id="wrap"' + (cart.wrap ? ' checked' : '') + '> <span>Wrap it and write a card, ' + shelfMoney(SHOP.wrap) + '</span></label>' +
        (cart.wrap ? '<label class="cardmsg" for="msg">What should the card say</label><textarea id="msg" maxlength="140" rows="3">' + esc(cart.msg) + '</textarea>' : '') +
        sumsHtml(t) +
        '<a class="btn wide" href="' + ROOT + 'checkout/">Checkout</a><p class="keep"><button type="button" class="textlink" data-cart-close>Keep shopping</button></p>';
    }
    TIO.apply(cartDlg);
  }
  if (cartDlg) {
    cartDlg.addEventListener('click', function (e) {
      if (e.target === cartDlg || e.target.closest('[data-cart-close]')) { cartDlg.close(); return; }
      var b = e.target.closest('[data-cq]');
      if (!b) return;
      var id = b.getAttribute('data-id'), d = +b.getAttribute('data-cq');
      commit(addQty(cart, id, d));
      cartStatus.textContent = catalog[id].name + ': ' + (cart.items[id] || 0) + ' in the cart';
      var again = $('[data-cq="' + d + '"][data-id="' + id + '"]', cartDlg);
      (again && !again.disabled ? again : $('[data-id="' + id + '"][data-cq="-1"]', cartDlg) || $('[data-cart-close]', cartDlg)).focus();
    });
    cartDlg.addEventListener('change', function (e) {
      if (e.target.id !== 'wrap') return;
      cart.wrap = e.target.checked; commit(cart); $('#wrap').focus();
    });
    cartDlg.addEventListener('input', function (e) { if (e.target.id === 'msg') { cart.msg = e.target.value.slice(0, 140); store(); paintOrder(); } });
  }
  var added = [];
  function resetAdded() { added.forEach(function (x) { x.b.removeAttribute('data-added'); x.b.setAttribute('aria-label', x.name); $('[data-label]', x.b).textContent = x.text; }); added = []; }
  function openCart() { paintCart(); if (!cartDlg.open) cartDlg.showModal(); }

  doc.addEventListener('click', function (e) {
    var t;
    if ((t = e.target.closest('[data-cart-open]'))) { openCart(); return; }
    if ((t = e.target.closest('[data-add]'))) {
      if (t.hasAttribute('data-added')) { openCart(); return; }
      var id = t.getAttribute('data-add') || setupNow().heroProduct;
      if (t.hasAttribute('data-hero-add')) id = setupNow().heroProduct;
      var out = t.parentNode.querySelector('.stepper output'), qty = out ? +out.textContent : 1;
      commit(addQty(cart, id, qty));
      var lab = $('[data-label]', t);
      $('#said').textContent = catalog[id].name + ' added to the cart';
      $$('.count-badge').forEach(function (el) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); });
      if (out) { out.textContent = '1'; lab.textContent = 'Add to cart, ' + shelfMoney(catalog[id].price); }
      added.push({ b: t, text: lab.textContent, name: t.getAttribute('aria-label') || lab.textContent });
      t.setAttribute('data-added', '');
      t.setAttribute('aria-label', 'Added. See the cart');
      lab.textContent = 'Added. See the cart';
      setTimeout(function () {
        var i = added.map(function (x) { return x.b; }).indexOf(t);
        if (i < 0) return;
        var x = added.splice(i, 1)[0];
        t.removeAttribute('data-added'); t.setAttribute('aria-label', x.name); lab.textContent = x.text;
      }, 6000);
      return;
    }
    if ((t = e.target.closest('.actrow [data-step]'))) {
      var box = t.parentNode, o = $('output', box), q = Math.max(1, Math.min(MAX, +o.textContent + +t.getAttribute('data-step')));
      o.textContent = q;
      var btn = $('[data-add]', box.parentNode), price = catalog[btn.getAttribute('data-add')].price;
      btn.removeAttribute('data-added');
      btn.setAttribute('aria-label', 'Add to cart, ' + shelfMoney(price * q));
      $('[data-label]', btn).textContent = 'Add to cart, ' + shelfMoney(price * q);
    }
  });

  /* ---------- menu ---------- */
  var menu = $('#menu'), menuBtn = $('[data-menu-open]');
  if (menu && menuBtn) {
    menuBtn.addEventListener('click', function () { menu.showModal(); menuBtn.setAttribute('aria-expanded', 'true'); });
    menu.addEventListener('click', function (e) { if (e.target.closest('[data-menu-close]') || e.target.closest('a')) menu.close(); });
    menu.addEventListener('close', function () { menuBtn.setAttribute('aria-expanded', 'false'); });
  }

  /* ---------- dates ---------- */
  var now = nzNow();
  function paintDates() {
    var d = dispatchDay(now), today = same(d, now.day);
    $$('[data-announce]').forEach(function (el) { el.textContent = 'Order by noon ' + (today ? 'today' : DAYS[d.getUTCDay()]) + ' and it leaves the workshop that afternoon. Free NZ shipping over $' + SHOP.freeOver + '.'; });
    $$('[data-leaves]').forEach(function (el) { el.textContent = 'In stock. Leaves the workshop ' + (today ? 'today' : DAYS[d.getUTCDay()]) + '.'; });
    $$('[data-lastpour]').forEach(function (el) { el.textContent = 'Last pour: ' + long(lastPour(now)) + '. 96 candles, 16 of each.'; });
    $$('[data-door]').forEach(function (el) { el.textContent = doorLine(now); });
    var p = nextPour(now), r = readyDay(p);
    $$('[data-soldtext]').forEach(function (el) { el.textContent = soldText(); });
    function soldText() {
      var name = catalog['garden-party'].name;
      return name + ' sold out on Saturday. The next pour is ' + long(p) + ' and it’s ready to post ' + (r.getUTCDay() === 5 ? 'that Friday' : 'on ' + long(r)) + '.';
    }
  }

  /* ---------- notify, pour list ---------- */
  var EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  doc.addEventListener('submit', function (e) {
    var f = e.target;
    if (f.classList.contains('notify') || f.classList.contains('pourform')) {
      e.preventDefault();
      var input = $('input[type="email"]', f), msg = $('.err', f);
      if (!EMAIL.test(input.value.trim())) { msg.textContent = 'That doesn’t look like an email address.'; input.setAttribute('aria-invalid', 'true'); input.focus(); return; }
      input.removeAttribute('aria-invalid');
      msg.textContent = f.classList.contains('notify') ? 'Noted, in theory. This is a demo, so nothing was sent.' : 'You’re on the list, in theory. This is a demo, so nothing was sent.';
      f.reset();
    }
  });

  /* ---------- checked forms: stockists and checkout ---------- */
  function check(form) {
    var first = null;
    $$('[data-err]', form).forEach(function (input) {
      var v = input.value.trim(), rule = input.getAttribute('data-rule'), bad = !v || (rule === 'email' && !EMAIL.test(v)) || (rule === 'postcode' && !/^\d{4}$/.test(v));
      var msg = doc.getElementById(input.id + '-err');
      msg.textContent = bad ? input.getAttribute('data-err') : '';
      if (bad) { input.setAttribute('aria-invalid', 'true'); first = first || input; } else input.removeAttribute('aria-invalid');
    });
    if (first) first.focus();
    return !first;
  }
  var stockForm = $('#stockform');
  if (stockForm) stockForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!check(stockForm)) return;
    var done = doc.createElement('div');
    done.className = 'done';
    done.innerHTML = '<h2 tabindex="-1">Thanks, ' + esc($('#s-name').value.trim()) + '. This is a demo, so nothing was sent.</h2><p class="statement">On a real site this would land with Mere, and she’d reply within the week.</p>';
    stockForm.replaceWith(done);
    $('h2', done).focus();
  });

  /* ---------- checkout ---------- */
  var orderBox = $('#order'), coForm = $('#coform'), coEmpty = $('#co-empty'), coMain = $('#co-main'), placed = false;
  function orderLines(t) {
    return '<ul class="lines">' + t.lines.map(function (l) {
      return '<li>' + smallLabel(catalog[l.id]) + '<div class="linectl"><p class="small">Quantity ' + l.qty + '</p><p class="price">' + money(l.total) + '</p></div></li>';
    }).join('') + '</ul>';
  }
  function paintOrder() {
    if (!orderBox || placed) return;
    var t = totals(cart, catalog, SHOP);
    coEmpty.hidden = !!t.lines.length;
    coMain.hidden = !t.lines.length;
    orderBox.innerHTML = orderLines(t) + sumsHtml(t) + '<p><button type="button" class="textlink" data-cart-open-edit>Edit cart</button></p>';
    TIO.apply(orderBox);
  }
  if (orderBox) {
    orderBox.addEventListener('click', function (e) { if (e.target.closest('[data-cart-open-edit]')) openCart(); });
    coForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!check(coForm)) return;
      var t = totals(cart, catalog, SHOP), v = function (id) { return $('#' + id).value.trim(); };
      var first = v('c-name').split(/\s+/)[0];
      var addr = [v('c-name'), v('c-street'), v('c-suburb'), v('c-town') + ' ' + v('c-post')].filter(Boolean);
      placed = true;
      coMain.parentNode.innerHTML = '<section class="shelfsec is-in slipsec"><div class="wrap"><div class="label slip">' +
        '<span class="maker" data-t="short">' + esc(TIO.value('short')) + '</span><h1 tabindex="-1">Thanks, ' + esc(first) + '.</h1>' +
        '<p class="statement">This is a demo. No order was placed, nothing was charged and nothing was sent.</p>' +
        orderLines(t) + sumsHtml(t, true) +
        (cart.wrap && cart.msg ? '<p class="small">On the card: “' + esc(cart.msg) + '”</p>' : '') +
        (v('c-notes') ? '<p class="small">For the courier: ' + esc(v('c-notes')) + '</p>' : '') +
        '<p class="addr">' + addr.map(esc).join('<br>') + '</p>' +
        '<p>On a real shop this would leave the workshop ' + long(dispatchDay(now)) + '.</p>' +
        '<p class="actions"><a class="btn" href="' + ROOT + 'shop/">Back to the shelf</a><button type="button" class="textlink" id="again">Start again</button></p>' +
        '</div></div><div class="shelf" aria-hidden="true"></div></section>';
      var h = $('h1');
      TIO.apply(h.parentNode);
      window.scrollTo(0, 0);
      h.focus({ preventScroll: true });
      $('#again').addEventListener('click', function () { cart = emptyCart(); store(); location.href = ROOT + 'shop/'; });
    });
  }

  /* ---------- shop filter ---------- */
  function filter(key) {
    var rows = $$('#rows .row'), shown = 0;
    rows.forEach(function (r) { r.hidden = key !== 'all' && r.getAttribute('data-family') !== key; if (!r.hidden) { r.classList.add('is-in'); shown++; } });
    $$('[data-chip]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-chip') === key)); });
    $('#showing').textContent = 'Showing ' + shown + ' of ' + rows.length;
  }
  if ($('#chips')) $('#chips').addEventListener('click', function (e) { var b = e.target.closest('[data-chip]'); if (b) filter(b.getAttribute('data-chip')); });

  /* ---------- scent finder ---------- */
  var finder = $('#finder'), choice = { family: '', strength: '' };
  function buildFinder() {
    if (!finder) return;
    var s = setupNow(), f = s.finder, sampler = s.candles === true;
    var radio = function (name, value, text) { return '<label class="opt"><input type="radio" name="' + name + '" value="' + value + '"><span>' + esc(text) + '</span></label>'; };
    choice = { family: '', strength: '' };
    $('#finder-title').textContent = f.title;
    $('#finder-q').innerHTML = '<fieldset><legend>' + esc(f.q1) + '</legend>' + f.families.map(function (x) { return radio('family', x.key, x.label); }).join('') +
      (sampler ? radio('family', 'any', f.cantChoose) : '') + '</fieldset>' +
      '<fieldset id="q2"><legend>' + esc(f.q2) + '</legend>' + f.strengths.map(function (x) { return radio('strength', x.key, x.label); }).join('') +
      '<p class="small" id="q2note" hidden>Not needed for the sampler.</p></fieldset>';
    $('#finder-static').hidden = true;
    result();
  }
  function names(list) {
    var n = list.map(function (p) { return p.name; });
    return n.length > 1 ? n.slice(0, -1).join(', ') + ' and ' + n[n.length - 1] : n[0];
  }
  var WORDS = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];
  function result() {
    var s = setupNow(), any = choice.family === 'any';
    var left = s.services.filter(function (p) {
      return any || ((!choice.family || p.family === choice.family) && (!choice.strength || p.strength === choice.strength));
    });
    $$('#finder-shelf .fc').forEach(function (li) {
      var on = left.some(function (p) { return p.id === li.getAttribute('data-id'); });
      li.classList.toggle('dim', !on);
      li.classList.toggle('pick', on && left.length === 1);
    });
    var q2 = $('#q2');
    q2.setAttribute('aria-disabled', String(any));
    $$('input', q2).forEach(function (i) { i.setAttribute('aria-disabled', String(any)); });
    $('#q2note').hidden = !any;
    var out = $('#finder-result'), tools = $('#finder-tools'), html = '', extra = '';
    if (any) {
      var x = catalog.sampler;
      html = '<p class="statement">The sampler is eleven small jars covering all six scents, about eight hours each, so your nose can decide.</p>';
      extra = addButton(x, 'Add the sampler, ' + shelfMoney(x.price)) + '<button type="button" class="textlink" data-restart>Start again</button>';
    } else if (left.length === 1 && choice.family && choice.strength) {
      var p = left[0], st = STOCK[p.id] || {};
      var other = s.services.filter(function (o) { return o.family === p.family && o.id !== p.id; })[0];
      if (st.state === 'soldout') {
        html = '<p class="statement" data-soldtext></p>';
        extra = notify('finder');
      } else {
        html = '<p class="statement">' + esc(p.why) + '</p><p class="price">' + shelfMoney(p.price) + (st.state === 'low' ? ' <span class="small">' + st.left + ' left from this pour.</span>' : '') + '</p>';
        extra = addButton(p, 'Add to cart, ' + shelfMoney(p.price));
      }
      extra += (other ? '<button type="button" class="textlink" data-try="' + other.strength + '">Or try ' + esc(other.name) + '</button>' : '') + '<button type="button" class="textlink" data-restart>Start again</button>';
    } else if (choice.family || choice.strength) {
      html = '<p class="statement">' + WORDS[left.length] + ' left: ' + esc(names(left)) + '.</p>';
    } else {
      html = '<p class="statement">' + (s.candles ? 'Six scents. Two questions will get you to one.' : 'Six pieces. Two questions will get you to one.') + '</p>';
    }
    out.innerHTML = html;
    tools.innerHTML = extra;
    paintDates();
  }
  if (finder) {
    finder.addEventListener('click', function (e) {
      var i = e.target.closest('input[name="strength"]');
      if (i && choice.family === 'any') { e.preventDefault(); return; }
      var t = e.target.closest('[data-try]');
      if (t) { choice.strength = t.getAttribute('data-try'); $('input[name="strength"][value="' + choice.strength + '"]').checked = true; result(); var b = $('#finder-tools button'); if (b) b.focus(); return; }
      if (e.target.closest('[data-restart]')) { buildFinder(); $('#finder input').focus(); }
    });
    finder.addEventListener('change', function (e) {
      if (e.target.type !== 'radio') return;
      if (e.target.name === 'strength' && choice.family === 'any') { e.target.checked = false; return; }
      choice[e.target.name] = e.target.value;
      if (choice.family === 'any') { choice.strength = ''; $$('input[name="strength"]').forEach(function (r) { r.checked = false; }); }
      result();
    });
  }

  /* ---------- setup: redraw what the control can't fill itself ---------- */
  function render() {
    var c = ctx(), s = c.setup;
    [['#grid', 'grid'], ['#finder-shelf', 'finderShelf'], ['#rows', 'rows'], ['#hero-notes', 'heroNotes'], ['#chips', 'chips']].forEach(function (x) {
      var el = $(x[0]);
      if (!el) return;
      el.innerHTML = R[x[1]](c);
      TIO.apply(el);
    });
    var hero = s.services.filter(function (p) { return p.id === s.heroProduct; })[0];
    $$('[data-hero-price]').forEach(function (el) { el.textContent = shelfMoney(hero.price); });
    $$('[data-hero-label-notes]').forEach(function (el) { el.textContent = hero.notes.join(' · '); });
    $$('[data-candles-only]').forEach(function (el) { el.hidden = !c.candles; });
    $$('[data-not-candles]').forEach(function (el) { el.hidden = c.candles; });
    $$('[data-hero-link]').forEach(function (a) { a.setAttribute('href', ROOT + 'shop/#' + s.heroProduct); });
    $$('.row').forEach(function (r) { r.classList.add('is-in'); });
    added = [];
    buildFinder();
    if ($('#showing')) filter('all');
    paintDates();
  }
  var shown = 'candles';
  doc.addEventListener('tio:change', function () {
    if (setupNow().key !== shown) { resetAdded(); shown = setupNow().key; render(); }
    paintCart(); paintOrder();
  });
  if (setupNow().key !== shown) { shown = setupNow().key; render(); } else buildFinder();
  paintDates();
  paintCart();
  paintOrder();
  if (location.hash.length > 1) {
    var target = doc.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }

  /* ---------- the dock steps aside when a shop button is already on screen ---------- */
  var dock = $('.dock');
  if (dock && window.IntersectionObserver) {
    var seen = new Set();
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
      dock.classList.toggle('is-away', seen.size > 0);
    }, { rootMargin: '0px 0px -180px 0px' });
    $$('[data-shop-inline]').forEach(function (el) { io.observe(el); });
  }

  /* ---------- shelves draw once ---------- */
  var secs = $$('.shelfsec');
  if (window.IntersectionObserver && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    doc.documentElement.classList.add('shelves');
    var so = new IntersectionObserver(function (list) {
      list.forEach(function (e) { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('is-in'); so.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -20% 0px' });
    secs.forEach(function (s) { so.observe(s); });
    window.addEventListener('beforeprint', function () { secs.forEach(function (s) { s.classList.add('is-in'); }); });
  }
})(this);
