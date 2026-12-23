/* Try it on: one control for every template. Config is window.TRYON (written by build.py).
   Page hooks: data-t="name|short|town|<setup field>", data-t-logo, data-t-photo. API: window.TIO.apply(root), window.TIO.value(key). */
(function () {
  'use strict';
  /* ?embed=1: the shop's preview frame, so no bar and no entrance motion */
  if (/[?&]embed=1(?:&|$)/.test(location.search)) document.documentElement.classList.add('embed', 'motion-off');
  var C = window.TRYON;
  if (!C || !C.boot) return;
  var doc = document, html = doc.documentElement, B = C.boot, KEY = B.key;
  var state = B.state, logo = stored(':logo'), photo = stored(':photo');
  var START = 'https://www.singhstudio.co.nz/index.html';
  function startUrl() { return START + '?about=' + encodeURIComponent(C.templateName + ' template') + '#contact'; }

  function stored(k) { try { var v = sessionStorage.getItem(KEY + k); return v && v.indexOf('data:image/') === 0 ? v : null; } catch (e) { return null; } }
  function keep(k, v) { try { if (v == null) sessionStorage.removeItem(KEY + k); else sessionStorage.setItem(KEY + k, v); return true; } catch (e) { return false; } }
  function save() { keep('', JSON.stringify(state)); }
  function $$(s, r) { r = r || doc; var a = Array.prototype.slice.call(r.querySelectorAll(s)); if (r.matches && r.matches(s)) a.unshift(r); return a; }
  function pick(list, k) { return list.filter(function (i) { return i.key === k; })[0] || list[0]; }

  /* ---------- values ---------- */
  function newName() { return (state.n || '').trim() || C.name; }
  function newShort() { var n = (state.n || '').trim(); return n ? n.replace(/^The\s+/i, '') : C.short; }
  function newTown() { return (state.t || '').trim() || C.town; }
  function setup() { return pick(C.setups, state.s); }
  function fill(v) { return String(v).replace(/\{(name|short|town)\}/g, function (_, k) { return k === 'name' ? newName() : k === 'short' ? newShort() : newTown(); }); }
  function path(o, p) { return p.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, o); }
  function value(key) {
    if (key === 'name') return newName();
    if (key === 'short') return newShort();
    if (key === 'town') return newTown();
    if (key === 'palette') return pick(C.palettes, state.p).key;
    if (key === 'type') return pick(C.types, state.y).key;
    if (key === 'setup') return setup().key;
    var v = path(setup(), key);
    if (typeof v === 'string') return fill(v);
    if (key === 'button' && v) return fill(v.label);
    return v;
  }

  /* ---------- names, in text nodes, attributes and the title ---------- */
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  var names = [C.name, C.short].filter(function (v, i, a) { return v && a.indexOf(v) === i; }).sort(function (a, b) { return b.length - a.length; });
  var rx = new RegExp('(?<![\\p{L}\\p{N}])(?:' + names.map(esc).join('|') + ')(?![\\p{L}\\p{N}])', 'gu');
  function rename(s) { if (!(state.n || '').trim()) return s; return s.replace(rx, function (m) { return m === C.name ? newName() : newShort(); }); }
  /* inside a data-t field the town changes too, so a default headline follows it */
  var rxTown = new RegExp('(?<![\\p{L}\\p{N}])(?:' + names.concat(C.town).sort(function (a, b) { return b.length - a.length; }).map(esc).join('|') + ')(?![\\p{L}\\p{N}])', 'gu');
  function renameField(s) {
    return s.replace(rxTown, function (m) {
      if (m === C.town) return (state.t || '').trim() ? newTown() : m;
      return (state.n || '').trim() ? (m === C.name ? newName() : newShort()) : m;
    });
  }
  var seen = new WeakMap();
  /* remembers what was there first; if someone else has rewritten it since, that becomes the original */
  function swap(node, slot, current, make, set) {
    var m = seen.get(node); if (!m) { m = {}; seen.set(node, m); }
    var r = m[slot];
    if (!r || r.last !== current) r = m[slot] = { orig: current, last: current };
    var next = make(r.orig);
    r.last = next;
    if (next !== current) set(next);
  }
  var title0 = doc.title;
  function applyNames(root) {
    var w = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, list = [];
    if (root.nodeType === 3) list.push(root);
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (t) {
      var p = t.parentElement;
      if (!p || /^(SCRIPT|STYLE|TEMPLATE|TEXTAREA)$/.test(p.tagName) || p.closest('[data-t="name"],[data-t="short"],[data-t="town"]')) return;
      swap(t, 'text', t.nodeValue, p.closest('[data-t]') ? renameField : rename, function (v) { t.nodeValue = v; });
    });
    if (!root.querySelectorAll) return;
    ['aria-label', 'title', 'placeholder', 'alt'].forEach(function (a) {
      $$('[' + a + ']', root).forEach(function (el) {
        if (el.localName === 'tio-control') return;
        swap(el, a, el.getAttribute(a), rename, function (v) { el.setAttribute(a, v); });
      });
    });
    [['name', newName, 'n'], ['short', newShort, 'n'], ['town', newTown, 't']].forEach(function (k) {
      $$('[data-t="' + k[0] + '"]', root).forEach(function (el) {
        swap(el, 'hook', el.textContent, function (o) { return (state[k[2]] || '').trim() ? k[1]() : o; }, function (v) { el.textContent = v; });
      });
    });
  }

  /* ---------- setup: headline, line, services, button ---------- */
  var originals = new WeakMap();
  function applySetup(root) {
    var s = setup(), changed = s !== C.setups[0];
    if (!root.querySelectorAll) return;
    $$('[data-t]', root).forEach(function (el) {
      var key = el.getAttribute('data-t');
      if (key === 'name' || key === 'short' || key === 'town') return;
      var o = originals.get(el);
      if (!o) { if (!changed) return; o = { kids: null, label: null, href: el.getAttribute('href') }; originals.set(el, o); }
      var target = el.querySelector('[data-t-label]') || el;
      if (!o.kids) { o.target = target; o.kids = Array.prototype.slice.call(target.childNodes); }
      var v = changed ? path(s, key) : undefined;
      if (o.href != null) el.setAttribute('href', o.href);
      if (v == null) { o.target.replaceChildren.apply(o.target, o.kids); return; }
      if (Array.isArray(v)) {
        var tpl = o.kids.filter(function (k) { return k.nodeType === 1; })[0];
        if (!tpl) return;
        o.target.replaceChildren.apply(o.target, v.map(function (item) {
          var c = tpl.cloneNode(true), fields = $$('[data-f]', c);
          c.removeAttribute('id');
          if (!fields.length) c.textContent = fill(typeof item === 'object' ? item.name || item.title || '' : item);
          fields.forEach(function (f) {
            var x = typeof item === 'object' ? item[f.getAttribute('data-f')] : f.getAttribute('data-f') === 'name' ? item : '';
            f.textContent = x == null ? '' : fill(x);
          });
          return c;
        }));
        return;
      }
      if (typeof v === 'object') {
        if (v.href && el.hasAttribute('href')) el.setAttribute('href', v.href);
        v = v.label || v.name || '';
      }
      o.target.textContent = fill(v);
    });
  }

  /* ---------- logo and photo ---------- */
  var logos = new WeakMap(), photos = new WeakMap();
  function applyLogo(root) {
    if (!root.querySelectorAll) return;
    $$('[data-t-logo]', root).forEach(function (el) {
      var kids = logos.get(el);
      if (el.localName === 'img') {
        if (!kids) { if (!logo) return; kids = el.getAttribute('src'); logos.set(el, kids); }
        el.setAttribute('src', logo || kids); return;
      }
      if (logo) {
        if (!kids) logos.set(el, Array.prototype.slice.call(el.childNodes));
        var im = doc.createElement('img');
        im.src = logo; im.alt = newName(); im.className = 'tio-logo-img';
        im.style.cssText = 'display:block;width:auto;height:var(--tio-logo-h,44px);max-width:min(100%,220px);object-fit:contain';
        el.replaceChildren(im);
      } else if (kids) { el.replaceChildren.apply(el, kids); logos.delete(el); }
    });
  }
  function applyPhoto(root) {
    if (!root.querySelectorAll) return;
    var s = setup(), sp = s !== C.setups[0] ? s.photo : null;
    $$('[data-t-photo]', root).forEach(function (el) {
      var img = el.localName === 'img' ? el : el.querySelector('img');
      if (!img) return;
      var o = photos.get(img);
      if (!o) {
        if (!photo && !sp) return;
        o = { a: {}, sources: [] };
        ['src', 'srcset', 'alt'].forEach(function (k) { o.a[k] = img.getAttribute(k); });
        if (img.parentNode.localName === 'picture') $$('source', img.parentNode).forEach(function (x) { o.sources.push([x, x.getAttribute('srcset')]); });
        photos.set(img, o);
      }
      var next = photo ? { src: photo, srcset: null, alt: 'Your photo' } : sp ? sp : o.a;
      ['src', 'srcset', 'alt'].forEach(function (k) { if (next[k] == null) img.removeAttribute(k); else img.setAttribute(k, next[k]); });
      o.sources.forEach(function (x) { if (next === o.a) x[0].setAttribute('srcset', x[1]); else x[0].removeAttribute('srcset'); });
    });
  }

  function apply(root) {
    root = root || doc.body;
    applySetup(root); applyLogo(root); applyPhoto(root); applyNames(root);
    if (root === doc.body) {
      var t = rename(title0);
      if ((state.t || '').trim()) t = t.split(C.town).join(newTown());
      doc.title = t;
    }
  }
  window.TIO = { apply: apply, value: value, startUrl: startUrl };

  /* ---------- the control ---------- */
  function h(tag, attrs, kids) {
    var e = doc.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) { if (k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); });
    (kids || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }
  var host = h('tio-control'), shadow = host.attachShadow({ mode: 'open' });
  host.style.cssText = 'all:initial;visibility:hidden';
  var sheet = h('link', { rel: 'stylesheet', href: C.css });
  sheet.addEventListener('load', function () { host.style.visibility = ''; measure(); });
  var live = h('p', { 'class': 'tio-sr', role: 'status', 'aria-live': 'polite' });

  function allLink(cls) { return h('a', { 'class': cls, href: C.allUrl, text: 'All templates' }); }
  var openBtn = h('button', { type: 'button', 'class': 'tio-btn tio-red', id: 'tio-open', 'aria-expanded': 'false', 'aria-controls': 'tio-panel', text: 'Try it on' });
  var bar = h('div', { 'class': 'tio-bar', role: 'region', 'aria-label': 'Template by Singh Studio' }, [
    h('p', { 'class': 'tio-who' }, [h('span', { text: C.templateName + ', a template by Singh Studio' }), allLink('tio-all')]),
    h('div', { 'class': 'tio-barbtns' }, [openBtn, h('a', { 'class': 'tio-btn tio-ghost', href: startUrl(), text: 'Start with this one' })])
  ]);

  function field(id, label, max, placeholder) {
    var i = h('input', { id: id, type: 'text', maxlength: max, autocomplete: 'off', placeholder: placeholder });
    return { box: h('div', { 'class': 'tio-field' }, [h('label', { 'for': id, text: label }), i]), input: i };
  }
  var fName = field('tio-name', 'Your name', 40, C.name), fTown = field('tio-town', 'Your town', 30, C.town);
  function radios(name, items, extra) {
    return h('div', { 'class': 'tio-choices tio-' + name }, items.map(function (it) {
      var sw = extra ? extra(it) : null;
      return h('label', { 'class': 'tio-choice' }, [h('input', { type: 'radio', name: 'tio-' + name, value: it.key }), h('span', {}, [sw, h('b', { text: it.label || it.name })])]);
    }));
  }
  function swatch(p) {
    var s = h('i', { 'class': 'tio-sw', 'aria-hidden': 'true' }), t = p.tokens;
    if (t) s.style.background = 'conic-gradient(' + t.main + ' 0 25%,' + t.accent + ' 0 50%,' + t.second + ' 0 75%,' + t.ink + ' 0)';
    return s;
  }
  function set(legend, kids) { return h('fieldset', { 'class': 'tio-set' }, [h('legend', { text: legend })].concat(kids)); }
  var picker = h('input', { type: 'color', 'class': 'tio-picker', 'aria-label': 'Pick your own colour' });
  var hexIn = h('input', { type: 'text', 'class': 'tio-hex', maxlength: 7, autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Your own colour as a hex code', placeholder: '#2f6b4f' });
  var note = h('p', { 'class': 'tio-note' });
  var own = h('div', { 'class': 'tio-own' }, [h('span', { 'class': 'tio-ownlabel', text: 'Your own colour' }), picker, hexIn]);
  function file(id, label) {
    var i = h('input', { id: id, type: 'file', accept: 'image/*', 'class': 'tio-sr' }), n = h('span', { 'class': 'tio-fname', text: 'No file chosen' });
    return { box: h('div', { 'class': 'tio-file' }, [i, h('label', { 'for': id, 'class': 'tio-btn tio-ghost', text: label }), n]), input: i, label: n };
  }
  var fLogo = file('tio-logo', 'Your logo'), fPhoto = file('tio-photo', 'Your photo');
  var head = h('h2', { id: 'tio-h', tabindex: '-1', text: 'Try it on' });
  var closeBtn = h('button', { type: 'button', 'class': 'tio-x', 'aria-label': 'Close', text: '\u00d7' });
  var copyBtn = h('button', { type: 'button', 'class': 'tio-btn tio-ghost', id: 'tio-copy', text: 'Copy link' });
  var resetBtn = h('button', { type: 'button', 'class': 'tio-btn tio-ghost', id: 'tio-reset', text: 'Start again' });
  var copied = h('p', { 'class': 'tio-copied' });
  var linkIn = h('input', { type: 'text', readonly: '', 'class': 'tio-link', 'aria-label': 'Link to your version', hidden: '' });
  var panel = h('div', { 'class': 'tio-panel', id: 'tio-panel', role: 'dialog', 'aria-modal': 'false', 'aria-labelledby': 'tio-h', hidden: '' }, [
    h('div', { 'class': 'tio-top' }, [head, closeBtn]),
    h('div', { 'class': 'tio-body' }, [
      fName.box, fTown.box,
      set('Set it up for', [radios('setup', C.setups)]),
      set('Colours', [radios('palette', C.palettes, swatch), own, note]),
      set('Type', [radios('type', C.types)]),
      fLogo.box, fPhoto.box,
      h('p', { 'class': 'tio-hint', text: 'Your logo and photo stay in this browser and are never uploaded.' }),
      allLink('tio-all tio-inpanel')
    ]),
    h('div', { 'class': 'tio-actions' }, [copied, linkIn, copyBtn, resetBtn, h('a', { 'class': 'tio-btn tio-red tio-main', href: startUrl(), text: 'Start with this one' })])
  ]);
  shadow.append(sheet, bar, panel, live);
  var spacer = h('div', { 'aria-hidden': 'true', 'data-tio-space': '' });
  doc.body.append(spacer, host);
  function measure() {
    var n = bar.getBoundingClientRect().height || 68;
    spacer.style.height = n + 'px';
    html.style.setProperty('--tio-bar', n + 'px');
    html.style.scrollPaddingBottom = n + 'px';
  }
  window.addEventListener('resize', measure);
  measure();

  var sayTimer;
  function say(t) { clearTimeout(sayTimer); sayTimer = setTimeout(function () { live.textContent = t; }, 350); }
  function checked(name, v) { $$('input[name="tio-' + name + '"]', panel).forEach(function (r) { r.checked = r.value === v; }); }
  function colourNote(res) {
    note.textContent = !res ? '' : res.adjusted ? 'We adjusted your colour so text stays readable. Buttons and links use ' + res.vars['--accent'] + '.' : 'Your colour is readable as it is.';
  }
  function sync(skip) {
    if (skip !== fName.input) fName.input.value = state.n || '';
    if (skip !== fTown.input) fTown.input.value = state.t || '';
    checked('setup', setup().key);
    checked('palette', state.c ? '' : value('palette'));
    checked('type', value('type'));
    own.classList.toggle('is-on', !!state.c);
    var p = pick(C.palettes, state.p);
    if (skip !== picker) picker.value = state.c ? '#' + state.c : window.TIOC.hex(p.tokens.main) || '#000000';
    if (skip !== hexIn) hexIn.value = state.c ? '#' + state.c : '';
    colourNote(state.c ? window.TIOC.derive(state.c, p.tokens.paper, p.tokens.tint) : null);
    fLogo.label.textContent = logo ? 'Logo added' : 'No file chosen';
    fPhoto.label.textContent = photo ? 'Photo added' : 'No file chosen';
  }
  function changed(message, from) {
    save(); B.look(state); apply(); sync(from);
    copied.textContent = ''; linkIn.hidden = true;
    doc.dispatchEvent(new CustomEvent('tio:change', { detail: { name: newName(), short: newShort(), town: newTown(), setup: setup().key, palette: value('palette'), type: value('type'), colour: state.c ? '#' + state.c : null } }));
    if (message) say(message);
  }
  function setText(key, v, max, input, label) {
    var c = B.clean(v, max);
    if (c.trim()) state[key] = c; else delete state[key];
    changed(label, input);
  }
  fName.input.addEventListener('input', function () { setText('n', fName.input.value, 40, fName.input, 'Name updated'); });
  fTown.input.addEventListener('input', function () { setText('t', fTown.input.value, 30, fTown.input, 'Town updated'); });
  panel.addEventListener('change', function (e) {
    var r = e.target;
    if (r.type !== 'radio') return;
    var item;
    if (r.name === 'tio-setup') { state.s = r.value; item = pick(C.setups, r.value); }
    if (r.name === 'tio-palette') { state.p = r.value; delete state.c; item = pick(C.palettes, r.value); }
    if (r.name === 'tio-type') { state.y = r.value; item = pick(C.types, r.value); }
    changed((item.label || item.name) + ' applied');
  });
  function setColour(v, from) {
    var c = window.TIOC.hex(v);
    if (!c) return false;
    state.c = c.slice(1);
    changed('', from);
    say(note.textContent);
    return true;
  }
  picker.addEventListener('input', function () { setColour(picker.value, picker); });
  hexIn.addEventListener('input', function () { if (/^\s*#?[0-9a-f]{6}\s*$/i.test(hexIn.value)) setColour(hexIn.value, hexIn); });
  hexIn.addEventListener('change', function () { if (hexIn.value.trim() && !setColour(hexIn.value)) note.textContent = 'That is not a hex colour. Try something like #2f6b4f.'; });

  function readImage(f, max, mime, done) {
    var fr = new FileReader();
    fr.onload = function () {
      var im = new Image();
      im.onload = function () {
        var k = Math.min(1, max / Math.max(im.width || max, im.height || max)), c = doc.createElement('canvas');
        c.width = Math.max(1, Math.round((im.width || max) * k)); c.height = Math.max(1, Math.round((im.height || max) * k));
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        done(c.toDataURL(mime, 0.85));
      };
      im.onerror = function () { say('That file could not be read as an image'); };
      im.src = fr.result;
    };
    fr.readAsDataURL(f);
  }
  fLogo.input.addEventListener('change', function () {
    var f = fLogo.input.files[0]; if (!f) return;
    readImage(f, 440, 'image/png', function (u) { logo = u; var ok = keep(':logo', u); changed(ok ? 'Logo added' : 'Logo added to this page only'); });
  });
  fPhoto.input.addEventListener('change', function () {
    var f = fPhoto.input.files[0]; if (!f) return;
    readImage(f, 1800, 'image/jpeg', function (u) { photo = u; var ok = keep(':photo', u); changed(ok ? 'Photo added' : 'Photo added to this page only'); });
  });
  resetBtn.addEventListener('click', function () {
    state = B.state = B.valid(C.preset); logo = photo = null;
    keep(':logo'); keep(':photo'); fLogo.input.value = ''; fPhoto.input.value = '';
    changed('Back to the original');
    keep('');
  });

  function link() {
    var q = new URLSearchParams();
    ['n', 't', 's', 'p', 'c', 'y'].forEach(function (k) { if (state[k]) q.set(k, state[k]); });
    return location.href.split('#')[0] + '#look=' + q.toString();
  }
  function fallback(url) {
    copied.textContent = 'Copy this link:'; linkIn.value = url; linkIn.hidden = false; linkIn.focus(); linkIn.select(); say('Copy this link');
  }
  copyBtn.addEventListener('click', function () {
    var url = link();
    if (!navigator.clipboard || !navigator.clipboard.writeText) return fallback(url);
    navigator.clipboard.writeText(url).then(function () {
      linkIn.hidden = true; copied.textContent = 'Link copied. Your logo and photo are not included.'; say('Link copied');
    }, function () { fallback(url); });
  });
  window.addEventListener('hashchange', function () { if (location.hash.indexOf('#look=') === 0) location.reload(); });

  function open() {
    sync(); panel.hidden = false; openBtn.setAttribute('aria-expanded', 'true'); html.classList.add('tio-open'); openBtn.parentNode.classList.add('is-open'); head.focus({ preventScroll: true });
  }
  function close() {
    panel.hidden = true; openBtn.setAttribute('aria-expanded', 'false'); html.classList.remove('tio-open'); openBtn.parentNode.classList.remove('is-open'); openBtn.focus({ preventScroll: true });
  }
  openBtn.addEventListener('click', function () { if (panel.hidden) open(); else close(); });
  closeBtn.addEventListener('click', close);
  doc.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || panel.hidden) return;
    if (e.target !== host && doc.querySelector('dialog[open]')) return;
    e.preventDefault(); close();
  });

  apply();
  sync();
  html.classList.remove('tio-pending');
})();
