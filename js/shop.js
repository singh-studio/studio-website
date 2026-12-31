/* The shop pages: the buying panel, the Lemon Squeezy checkout, the name preview
   on a template page, the plugin demo and the kit page viewer.
   Every page is complete without this: buy buttons are real checkout links. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var usd = function (n) { return 'US$' + n; };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function track(name, props) { if (window.gtag) window.gtag('event', name, props || {}); }

  /* the shop bar sits under the site header */
  var nav = $('#nav'), barIn = $('.sh-bar-in');
  function sizes() {
    var main = $('#main');
    if (nav && main) main.style.setProperty('--sh-navh', nav.offsetHeight + 'px');
    if (barIn) barIn.classList.toggle('at-end', barIn.scrollLeft + barIn.clientWidth >= barIn.scrollWidth - 2);
  }
  if (barIn) barIn.addEventListener('scroll', sizes, { passive: true });
  window.addEventListener('resize', sizes);
  window.addEventListener('load', sizes);
  sizes();

  var orders = $('.sh-orders');
  if (orders) {
    var support = $('.sh-support', orders);
    var product = $('[data-product]');
    if (product && product.dataset.name) support.href = '/index.html?about=' + encodeURIComponent('shop support - ' + product.dataset.name) + '#contact';
    var closeOrders = function () { if (window.ssDetails) window.ssDetails.close(orders); else orders.open = false; };
    d.addEventListener('click', function (e) { if (!orders.contains(e.target)) closeOrders(); });
    orders.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeOrders(); $('summary', orders).focus(); }
    });
  }
  /* analytics, as the plugin store sent them */
  var one = $('[data-product]');
  if (one) track('view_item', { currency: 'USD', value: +one.dataset.price || undefined, items: [{ item_id: one.dataset.product, item_name: one.dataset.name }] });
  var listed = $$('[data-item]');
  if (listed.length) track('view_item_list', { item_list_id: 'plugins', items: listed.map(function (c, i) { return { item_id: c.dataset.item, index: i }; }) });

  /* ---------- a template with your name on it ---------- */
  var preview = $('[data-preview]');
  if (preview) (function () {
    var field = $('.sh-field'), input = $('#shBiz'), demo = $('[data-try]');
    var frame = null, timer;
    field.hidden = false;
    /* the full demo link keeps any setup already chosen, and adds the name */
    var demoBase;
    function demoLink(name) {
      var parts = (demoBase || (demoBase = demo.getAttribute('href'))).split('#');
      var q = new URLSearchParams((parts[1] || '').replace(/^look=/, ''));
      if (name) q.set('n', name);
      return parts[0] + (String(q) ? '#look=' + q : '');
    }
    function fit(f) {
      var w = preview.clientWidth, h = preview.clientHeight;
      if (!w) return;
      var k = w / 1280;
      f.style.width = '1280px';
      f.style.height = Math.ceil(h / k) + 'px';
      f.style.transform = 'scale(' + k + ')';
    }
    function render() {
      var name = input.value.trim();
      demo.setAttribute('href', demoLink(name));
      if (!name) { $$('.sh-live', preview).forEach(function (o) { o.remove(); }); frame = null; return; }
      var src = preview.dataset.src + '#look=' + new URLSearchParams({ n: name });
      if (frame && frame.dataset.src === src) return;
      /* a new frame each time, so typing adds nothing to the back button's history */
      var wrap = d.createElement('div');
      wrap.className = 'sh-live';
      wrap.innerHTML = '<iframe tabindex="-1" aria-hidden="true" inert scrolling="no"></iframe>';
      var f = wrap.firstChild;
      f.title = preview.dataset.title;
      f.dataset.src = src;
      preview.appendChild(wrap);
      fit(f);
      f.addEventListener('load', function () {
        setTimeout(function () {
          if (frame !== f) { wrap.remove(); return; }
          wrap.classList.add('on');
          setTimeout(function () { $$('.sh-live', preview).forEach(function (o) { if (o !== wrap && o.firstChild !== frame) o.remove(); }); }, 260);
        }, 150);
      });
      frame = f;
      f.src = src;
    }
    input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(render, 400); });
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { clearTimeout(timer); render(); } });
    if (window.ResizeObserver) new ResizeObserver(function () { $$('iframe', preview).forEach(fit); }).observe(preview);
    if (input.value) render();
  })();

  /* ---------- the real plugin, running (wide screens) ---------- */
  var view = $('.sh-view[data-src]'), tryBtn = $('.sh-try');
  if (view) (function () {
    var wide = window.matchMedia('(min-width: 900px)');
    /* start the stage at the plugin itself */
    var css = 'html.is-embed .page-section.hero,html.is-embed .demo-intro{display:none!important}' +
      'html.is-embed .page-section:not(.bar-section){padding-top:28px!important}' +
      'html.is-embed .page-section:not(.bar-section) .sqs-block{margin-top:0!important;padding-top:0!important}' +
      'html.is-embed .page-section:not(.bar-section) .content-wrapper{padding-top:0!important}';
    function run() {
      if (tryBtn) tryBtn.hidden = wide.matches;
      if (!wide.matches || $('iframe', view)) return;
      var f = d.createElement('iframe');
      f.title = view.dataset.title;
      f.addEventListener('load', function () {
        try { var s = f.contentDocument.createElement('style'); s.textContent = css; f.contentDocument.head.appendChild(s); } catch (e) {}
        setTimeout(function () { view.classList.add('ready'); }, 500);
      });
      f.src = view.dataset.src;
      view.appendChild(f);
    }
    wide.addEventListener('change', run);
    run();
  })();

  /* ---------- kit pages, one at a time ---------- */
  var pager = $('.sh-pager');
  if (pager) (function () {
    var pics = $$('.sh-mount-kit img'), count = $('span', pager), prev = $('[data-step="-1"]', pager), next = $('[data-step="1"]', pager);
    var at = 0, last = pics.length - 1;
    pager.hidden = false;
    function mark(i) {
      at = i;
      pics.forEach(function (p, n) { p.hidden = n !== i; });
      count.textContent = (i + 1) + ' of ' + pics.length;
      /* move focus before disabling the button that holds it */
      if (i === 0 && d.activeElement === prev) { next.disabled = false; next.focus(); }
      if (i === last && d.activeElement === next) { prev.disabled = false; prev.focus(); }
      prev.disabled = i === 0;
      next.disabled = i === last;
    }
    mark(0);
    [prev, next].forEach(function (b) {
      b.addEventListener('click', function () { mark(Math.max(0, Math.min(last, at + Number(b.dataset.step)))); });
    });
  })();

  /* ---------- dialogs ---------- */
  var panel = $('#shPanel'), demoBox = $('#shDemo'), opener = null;
  function show(dlg, from) {
    opener = from;
    if (!dlg.open) dlg.showModal();
    root.classList.add('sh-locked');
  }
  [panel, demoBox].forEach(function (dlg) {
    if (!dlg) return;
    dlg.addEventListener('close', function () {
      root.classList.remove('sh-locked');
      /* the demo goes once the dialog has finished fading out */
      if (dlg === demoBox) setTimeout(function () { var f = $('iframe', dlg); if (f && !dlg.open) f.remove(); }, 220);
      if (opener) opener.focus({ preventScroll: true });
    });
    var downOutside = false;
    dlg.addEventListener('pointerdown', function (e) { downOutside = e.target === dlg; });
    dlg.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]') || (e.target === dlg && downOutside)) dlg.close();
    });
  });
  if (tryBtn && demoBox) tryBtn.addEventListener('click', function () {
    var old = $('iframe', demoBox);
    if (old) old.remove();
    var f = d.createElement('iframe');
    f.title = tryBtn.dataset.title + ' demo';
    f.src = tryBtn.dataset.demo;
    $('h2', demoBox).textContent = tryBtn.dataset.title;
    demoBox.appendChild(f);
    show(demoBox, tryBtn);
  });

  /* ---------- the buying panel ---------- */
  var blob = $('#shData');
  if (!panel || !blob || typeof panel.showModal !== 'function') return;
  var DATA = JSON.parse(blob.textContent);
  var body = $('#shPanelBody'), heading = $('#shPanelTitle');
  var order = null; /* { slug, item, many } */
  var chosenPlan = '';

  /* Lemon Squeezy's overlay, and word back when an order goes through */
  var ls = d.createElement('script');
  ls.src = 'https://app.lemonsqueezy.com/js/lemon.js';
  ls.defer = true;
  ls.onload = function () {
    setTimeout(function () {
      try {
        if (!window.LemonSqueezy && window.createLemonSqueezy) window.createLemonSqueezy();
        if (window.LemonSqueezy && window.LemonSqueezy.Setup) window.LemonSqueezy.Setup({ eventHandler: paid });
      } catch (err) {}
    }, 0);
  };
  d.head.appendChild(ls);
  function bind() {
    try {
      if (window.LemonSqueezy && window.LemonSqueezy.Refresh) window.LemonSqueezy.Refresh();
      else if (window.createLemonSqueezy) window.createLemonSqueezy();
    } catch (err) {}
  }

  function licence() {
    try { return sessionStorage.getItem('ssp-licence') === 'unlimited'; } catch (e) { return false; }
  }
  function step(title, html) {
    heading.textContent = title;
    body.innerHTML = html;
    body.scrollTop = 0;
    heading.focus({ preventScroll: true });
  }
  function price() { return order.many ? order.item.many : order.item.one; }
  function url() { return order.item.checkout[order.many ? 'unlimited' : 'single']; }
  function planAnswer(v) {
    if (!v) return '';
    if (v === 'Basic' || v === 'Personal') return 'Not on this plan. Plugins need code to run, and Squarespace allows that from Core up.';
    if (v === 'I’m not sure') return 'You’ll find your plan under Billing in your Squarespace settings, or email me and I’ll check.';
    return 'Yes, plugins work on this plan.';
  }
  function restrictedPlan() { return ['Basic', 'Personal', 'I’m not sure'].includes(chosenPlan); }
  function syncPlan() {
    var selector = $('#shPlan', body);
    if (!selector) return; // Document kits have no Squarespace requirement.
    var blocked = restrictedPlan();
    var upsell = $('[data-bundle]', body);
    if (upsell) upsell.hidden = blocked;
    var pay = $('.sh-pay', body);
    var check = $('.sh-check-plan', body);
    pay.hidden = blocked;
    check.hidden = !blocked;
    var checkout = $('[data-checkout]', body);
    if (blocked) checkout.removeAttribute('href');
    else checkout.href = url();
  }
  function buyForm() {
    var i = order.item, kit = i.kind === 'kit', bundle = i.kind === 'bundle';
    var pic = '<div class="sh-item-pic' + (bundle ? ' sh-item-six' : kit ? ' sh-item-kit' : '') + '">' +
      i.pics.map(function (p) { return '<img src="' + p + '" alt="">'; }).join('') + '</div>';
    var html = '<div class="sh-item">' + pic + '<p class="sh-item-name">' + esc(i.name) + '</p></div>';
    if (kit) {
      html += '<dl class="sh-terms"><div><dt>Licence</dt><dd>' + esc(i.licence) + '</dd></div><div><dt>Files</dt><dd>' + esc(i.files) + '</dd></div></dl>';
    } else {
      html += '<fieldset><legend>How many websites?</legend>' +
        '<label class="sh-opt"><input type="radio" name="lic" value="single"' + (order.many ? '' : ' checked') + '><span>One website</span><b>' + usd(i.one) + '</b></label>' +
        '<label class="sh-opt"><input type="radio" name="lic" value="unlimited"' + (order.many ? ' checked' : '') + '><span>Unlimited websites<small>For designers and agencies</small></span><b>' + usd(i.many) + '</b></label></fieldset>' +
        '<div class="sh-field"><label for="shPlan">Will it work on my Squarespace plan?</label><select id="shPlan"><option value="">Choose your plan</option>' +
        DATA.plans.map(function (p) { return '<option' + (p === chosenPlan ? ' selected' : '') + '>' + p + '</option>'; }).join('') +
        '</select><p class="sh-plan-out" aria-live="polite">' + planAnswer(chosenPlan) + '</p></div>';
      if (!bundle && DATA.items.bundle) html += '<button type="button" class="sh-link sh-upsell" data-bundle>Or get all six for ' + usd(order.many ? DATA.items.bundle.many : DATA.items.bundle.one) + '</button>';
    }
    if (!kit) html += '<a class="sh-link sh-check-plan" hidden href="/index.html?about=' + encodeURIComponent(i.name + ' plan check') + '#contact">Ask Kris to check my plan</a>';
    html += '<div class="sh-pay"><p class="sh-total" aria-live="polite"><span>Total</span><b>' + usd(price()) + '</b></p>' +
      '<a class="sh-btn sh-btn-red sh-wide lemonsqueezy-button" data-checkout href="' + url() + '">Go to checkout</a>' +
      '<p class="sh-fine">' + DATA.fine + '</p></div>';
    step(bundle ? 'Buy all six plugins' : kit ? 'Buy this kit' : 'Buy this plugin', html);
    syncPlan();
    bind();
  }
  function item() { return { item_id: order.slug, item_name: order.item.name, item_variant: order.many ? 'unlimited' : 'single', price: price(), quantity: 1 }; }
  var reportedOrders = new Set();
  function paid(e) {
    if (!e || e.event !== 'Checkout.Success') return;
    var o = e.data && e.data.order && e.data.order.data, at = (o && o.attributes) || {};
    if (o && o.id && !at.test_mode && !reportedOrders.has(String(o.id))) {
      reportedOrders.add(String(o.id));
      var purchase = { transaction_id: String(o.id), currency: at.currency || 'USD' };
      if (typeof at.total === 'number') purchase.value = at.total / 100;
      if (order) purchase.items = [item()];
      track('purchase', purchase);
    }
    if (!order) return;
    var i = order.item, receipt = at.urls && at.urls.receipt;
    var html = '<p class="sh-bought">' + esc(i.name) + '</p><p>Your receipt and download link are in your email.</p>';
    if (receipt && /^https:\/\//.test(receipt)) html += '<a class="sh-btn sh-btn-red sh-wide" href="' + esc(receipt) + '" target="_blank" rel="noopener">Open your receipt</a>';
    if (i.kind === 'plugin') {
      html += '<h3>Install it in three steps</h3><ol class="sh-steps">' + i.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>' +
        '<a class="sh-link" href="' + i.docs + '">Read the install guide</a>';
    } else if (i.kind === 'bundle') {
      html += '<p>Each plugin has its own install guide. <a class="sh-link" href="' + i.docs + '">Read the install guides</a></p>';
    }
    html += '<p class="sh-again">Need it again? Go to Your downloads and enter your email.</p>' +
      '<button type="button" class="sh-btn sh-btn-line sh-wide" data-close>Back to the shop</button>';
    show(panel, opener);
    step('Thanks, it’s yours.', html);
  }

  d.addEventListener('click', function (e) {
    var buy = e.target.closest('a[data-buy]');
    if (buy && restrictedPlan() && DATA.items[buy.dataset.buy]?.kind !== 'kit') e.preventDefault();
    if (!buy || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var slug = buy.dataset.buy, it = DATA.items[slug];
    if (!it) return;
    e.preventDefault();
    order = { slug: slug, item: it, many: it.kind !== 'kit' && licence() };
    buyForm();
    show(panel, buy);
    heading.focus({ preventScroll: true });
  });
  body.addEventListener('click', function (e) {
    if (e.target.closest('[data-bundle]')) {
      order = { slug: 'bundle', item: DATA.items.bundle, many: order.many };
      buyForm();
    } else if (e.target.closest('[data-checkout]')) {
      var it = item();
      track('begin_checkout', { currency: 'USD', value: it.price, items: [it] });
      /* the overlay opens on the page, so the panel has to get out of its way */
      var back = opener;
      opener = null;
      setTimeout(function () { panel.close(); opener = back; }, 0);
    }
  });
  body.addEventListener('change', function (e) {
    if (e.target.id === 'shPlan') {
      chosenPlan = e.target.value;
      $('.sh-plan-out', body).textContent = planAnswer(chosenPlan);
      syncPlan();
      return;
    }
    if (e.target.name !== 'lic') return;
    order.many = e.target.value === 'unlimited';
    try { sessionStorage.setItem('ssp-licence', e.target.value); } catch (err) {}
    track('select_licence', { licence: e.target.value });
    var link = $('[data-checkout]', body), fresh = link.cloneNode(true);
    fresh.setAttribute('href', url());
    link.replaceWith(fresh);
    syncPlan(); /* a new element, so the overlay binds to the new link */
    bind();
    $('.sh-total b', body).textContent = usd(price());
    var u = $('[data-bundle]', body);
    if (u) u.textContent = 'Or get all six for ' + usd(order.many ? DATA.items.bundle.many : DATA.items.bundle.one);
  });
})();
