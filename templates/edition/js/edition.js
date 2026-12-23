/* The Edition · Groundwork. One script: dates, front-page switch, night edition,
   condensing masthead, search, drawer, mailout form, reveals, and the reader and index pages
   (text size, progress, glossary, lightbox, up next, filters, search page).
   Nothing here is needed to read the page. */
(function () {
  "use strict";

  var html = document.documentElement;
  var ROOT = document.body.getAttribute("data-root") || "";

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function store(area) {
    return {
      get: function (k) { try { return window[area].getItem(k); } catch (e) { return null; } },
      set: function (k, v) { try { window[area].setItem(k, v); } catch (e) {} }
    };
  }
  var LS = store("localStorage"), SS = store("sessionStorage");
  function data(id) {
    try { return JSON.parse(document.getElementById(id).textContent); } catch (e) { return null; }
  }
  var BRAND = "Groundwork";
  function brand(t) { return BRAND === "Groundwork" ? t : String(t).split("Groundwork").join(BRAND); }
  var SEASON = data("ed-season") || [];
  var STAGES = data("ed-stages") || {};
  var SEARCH = data("ed-search") || [];

  /* reveals: whatever is already on screen is marked in before the animations are armed, so the first paint never blinks */
  (function () {
    var vh = window.innerHeight || 800;
    var els = $$(".rv, .kick-arrive");
    els.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) el.classList.add("in");
    });
    html.classList.add("rv-armed");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.03 });
      els.forEach(function (el) { if (!el.classList.contains("in")) io.observe(el); });
    } else {
      els.forEach(function (el) { el.classList.add("in"); });
    }
  })();

  /* macron glyphs: warm the accented faces so ā ē ī ō ū never flash through a fallback */
  if (document.fonts && document.fonts.load) {
    ["400 1rem Newsreader", "650 1rem Newsreader", "750 1rem Newsreader", "800 1rem Newsreader", "700 1rem Archivo"].forEach(function (f) {
      try { document.fonts.load(f, "āēīōūĀĒĪŌŪ"); } catch (e) {}
    });
  }

  /* ---------------------------------------------------------- dates (same rules as build.py) */
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function midnight(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function addDays(d, n) { var x = midnight(d); x.setDate(x.getDate() + n); return x; }
  function whenText(n, today) {
    var d = addDays(today, -n);
    if (n < 0) return DAYS[d.getDay()].slice(0, 3) + " " + d.getDate() + " " + MONTHS[d.getMonth()].slice(0, 3);
    if (n === 0) return "today";
    if (n === 1) return "yesterday";
    if (n < 14) return n + " days ago";
    return d.getDate() + " " + MONTHS[d.getMonth()].slice(0, 3);
  }
  function iso(d) {
    function p(x) { return (x < 10 ? "0" : "") + x; }
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  }
  function dayDiff(a, b) { return Math.round((Date.UTC(a.getFullYear(), a.getMonth(), a.getDate()) - Date.UTC(b.getFullYear(), b.getMonth(), b.getDate())) / 864e5); }
  function refreshDates() {
    var today = new Date();
    $$("time[data-days-ago]").forEach(function (t) {
      var n = parseInt(t.getAttribute("data-days-ago"), 10);
      if (isNaN(n)) return;
      var dd = addDays(today, -n);
      if (t.getAttribute("data-fmt") === "long") t.textContent = dd.getDate() + " " + MONTHS[dd.getMonth()] + (dd.getFullYear() !== today.getFullYear() ? " " + dd.getFullYear() : "");
      else t.textContent = whenText(n, today);
      t.setAttribute("datetime", iso(dd));
    });
    var day = $("#sd-day"), issue = $("#sd-issue"), garden = $("#sd-garden");
    if (day) day.textContent = DAYS[today.getDay()] + " " + today.getDate() + " " + MONTHS[today.getMonth()];
    if (issue) issue.textContent = String(48 + Math.floor(dayDiff(today, new Date(2026, 10, 26)) / 7));
    if (garden && SEASON.length) {
      var doy = dayDiff(today, new Date(today.getFullYear(), 0, 1)) + 1;
      garden.textContent = SEASON[Math.min(SEASON.length - 1, Math.floor((doy - 1) / 14))];
    }
  }
  refreshDates();

  /* ---------------------------------------------------------- night edition */
  var darkQ = window.matchMedia("(prefers-color-scheme: dark)");
  var nightBtn = $("#nightbtn"), nightLab = $("#nightlab");
  function paintNight() {
    var on = html.classList.contains("night");
    if (nightBtn) nightBtn.setAttribute("aria-pressed", on ? "true" : "false");
    if (nightLab) nightLab.textContent = on ? "Day" : "Night";
    var m = $('meta[name="theme-color"]');
    if (m) m.setAttribute("content", on ? "#17130F" : "#FBF9F4");
  }
  if (nightBtn) nightBtn.addEventListener("click", function () {
    var on = !html.classList.contains("night");
    html.classList.toggle("night", on);
    LS.set("edition.night", on ? "1" : "0");
    paintNight();
  });
  function osChange(e) {
    var s = LS.get("edition.night");
    if (s === "1" || s === "0") return;
    html.classList.toggle("night", e.matches);
    paintNight();
  }
  if (darkQ.addEventListener) darkQ.addEventListener("change", osChange); else if (darkQ.addListener) darkQ.addListener(osChange);
  paintNight();

  /* ---------------------------------------------------------- the front-page switch */
  var leadPkg = $("#lead-pkg"), stageNote = $("#stage-note");
  var baseNodes = leadPkg ? Array.prototype.slice.call(leadPkg.childNodes) : [];
  function setWordmark(el, name) {
    if (!el) return;
    el.textContent = "";
    ["a", "b"].forEach(function (c, i) {
      var s = document.createElement("span"); s.className = c; s.textContent = name[i]; el.appendChild(s);
    });
    el.setAttribute("data-wm", "1");
  }
  function wmParts(def) {
    if (BRAND === "Groundwork") return def;
    var i = BRAND.indexOf(" ");
    return i > 0 ? [BRAND.slice(0, i + 1), BRAND.slice(i + 1)] : ["", BRAND];
  }
  function applyStage(key, keep) {
    if (!STAGES[key]) key = "groundwork";
    var st = STAGES[key];
    if (key === "groundwork") html.removeAttribute("data-stage"); else html.setAttribute("data-stage", key);
    if (!keep) SS.set("edition.stage", key);
    var nm = key === "groundwork" ? wmParts(st.name) : st.name;
    setWordmark($("#wm"), nm); setWordmark($("#wm-d"), nm);
    var tl = $("#tagline"), tld = $("#tagline-d");
    if (tl) tl.textContent = st.line;
    if (tld) tld.textContent = st.line;
    $$(".mainnav a[data-nav], .drawer-links a[data-nav]").forEach(function (a) {
      var i = parseInt(a.getAttribute("data-nav"), 10);
      if (st.nav[i]) a.textContent = st.nav[i];
    });
    $$("#mast .mark, .mini .mark, .drawer-top .mark").forEach(function (m) { m.innerHTML = st.mark; });
    var tp = $("#topics");
    if (tp && st.topics) {
      $$("a.chip", tp).forEach(function (c) { tp.removeChild(c); });
      st.topics.forEach(function (t, i) {
        var a = document.createElement("a");
        a.className = "chip" + (i === 0 ? " chip-on" : "");
        a.href = ROOT + t.href; a.textContent = t.label;
        tp.appendChild(a);
      });
    }
    if (leadPkg) {
      if (key === "groundwork") leadPkg.replaceChildren.apply(leadPkg, baseNodes);
      else {
        var tpl = document.getElementById("tpl-" + key);
        if (tpl) leadPkg.innerHTML = tpl.innerHTML;
      }
      refreshDates();
    }
    if (stageNote) stageNote.hidden = key === "groundwork";
    $$('input[name^="stage-"]').forEach(function (r) { r.checked = r.value === key; });
  }
  $$('input[name^="stage-"]').forEach(function (r) {
    r.addEventListener("change", function () { if (r.checked) applyStage(r.value); });
  });
  (function () {
    var cur = html.getAttribute("data-stage");
    if (cur && STAGES[cur]) applyStage(cur, true);
  })();

  /* ---------------------------------------------------------- condensing masthead */
  var navbar = $("#navbar"), mast = $("#mast");
  var condensed = false, lastY = 0, upAccum = 0, lastInput = -1e9;
  function setCondensed(on) {
    if (on === condensed) return;
    condensed = on;
    navbar.classList.toggle("condensed", on);
    mast.classList.toggle("condensed", on);
    if (!on) upAccum = 0;
  }
  ["wheel", "touchstart", "touchmove", "keydown", "pointerdown"].forEach(function (t) {
    window.addEventListener(t, function () { lastInput = Date.now(); }, { passive: true });
  });
  /* down re-condenses at once; up only re-opens on real input, so scroll anchoring cannot flicker it */
  function slimScroll(y) {
    var dy = y - lastY;
    lastY = y;
    var live = (Date.now() - lastInput) < 500;
    if (live) lastInput = Date.now();
    if (y <= 180) { setCondensed(false); upAccum = 0; return; }
    if (dy >= 4) { upAccum = 0; setCondensed(true); }
    else if (dy < 0 && live) { upAccum -= dy; if (upAccum >= 12) setCondensed(false); }
  }
  function onScroll() {
    var y = window.pageYOffset || html.scrollTop || 0;
    var stuck = y > 40;
    navbar.classList.toggle("stuck", stuck);
    mast.classList.toggle("stuck", stuck);
    slimScroll(y);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------- overlays: one dialog open at a time, the page behind is inert */
  var ovl = $("#search"), sq = $("#sq"), sres = $("#sres");
  var drawer = $("#drawer"), burger = $(".burger");
  var behind = $$(".strip, .mast, .stagebar, .navbar, .strand, #main, .foot, .skip, .rule-edge, .upnext");
  var lastFocus = null;
  function setInert(on) {
    behind.forEach(function (el) { if (on) el.setAttribute("inert", ""); else el.removeAttribute("inert"); });
    html.style.overflow = on ? "hidden" : "";
  }
  var FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';
  function visible(el) { return el.offsetParent !== null || el === document.activeElement; }
  function trap(e, container) {
    if (e.key !== "Tab") return;
    var items = $$(FOCUSABLE, container).filter(visible);
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  var FOLD = { "ā": "a", "ē": "e", "ī": "i", "ō": "o", "ū": "u", "Ā": "a", "Ē": "e", "Ī": "i", "Ō": "o", "Ū": "u",
    "’": "'", "‘": "'", "“": '"', "”": '"', "–": "-", "—": "-" };
  function fold(s) {
    var out = "", i, c;
    for (i = 0; i < s.length; i++) { c = s.charAt(i); out += (FOLD[c] !== undefined ? FOLD[c] : c.toLowerCase()); }
    return out;
  }
  function squash(s) { return fold(s).replace(/'/g, ""); }
  function highlight(text, q) {
    var frag = document.createDocumentFragment();
    var i = q ? fold(text).indexOf(fold(q)) : -1;
    if (i < 0) { frag.appendChild(document.createTextNode(text)); return frag; }
    frag.appendChild(document.createTextNode(text.slice(0, i)));
    var m = document.createElement("mark"); m.textContent = text.slice(i, i + q.length); frag.appendChild(m);
    frag.appendChild(document.createTextNode(text.slice(i + q.length)));
    return frag;
  }
  var GROUPS = ["News", "Topics", "Comment", "Features", "Noticeboard", "The Network", "Resources", "About"];
  function renderResults(q) {
    var terms = squash(q).split(/\s+/).filter(Boolean);
    var hits = SEARCH.filter(function (it) {
      if (!terms.length) return true;
      var hay = squash(it.t + " " + it.k + " " + it.x + " " + (it.d || ""));
      return terms.every(function (t) { return hay.indexOf(t) > -1; });
    });
    sres.textContent = "";
    if (!hits.length) {
      var p = document.createElement("p"); p.className = "ovl-empty";
      p.textContent = "No stories match “" + q.trim() + "”. Try “lease”, “seed” or “Whanganui”.";
      sres.appendChild(p); return;
    }
    var n = 0;
    GROUPS.forEach(function (g) {
      var rows = hits.filter(function (it) { return it.g === g; });
      if (!rows.length) return;
      var h = document.createElement("p"); h.className = "ovl-group"; h.textContent = g + " · " + rows.length; sres.appendChild(h);
      rows.forEach(function (it) {
        var a = document.createElement("a"); a.className = "ovl-row"; a.href = ROOT + it.u;
        var k = document.createElement("p"); k.className = "k"; k.textContent = brand(it.k);
        var t = document.createElement("p"); t.className = "t"; t.appendChild(highlight(brand(it.t), q.trim().split(/\s+/)[0] || ""));
        a.style.animationDelay = (Math.min(n++, 7) * 40) + "ms";
        a.appendChild(k); a.appendChild(t);
        sres.appendChild(a);
      });
    });
  }
  var pageQ = $("#sp-q");
  function openSearch() {
    if (pageQ) { pageQ.focus(); pageQ.select(); return; }
    if (ovl.classList.contains("open")) return;
    lastFocus = document.activeElement;
    closeDrawer(true);
    ovl.hidden = false; ovl.classList.add("open");
    setInert(true);
    sres.classList.add("staggered");
    renderResults(sq.value);
    sq.focus(); sq.select();
  }
  function closeSearch(silent) {
    if (!ovl.classList.contains("open")) return;
    ovl.classList.remove("open"); ovl.hidden = true;
    setInert(false);
    if (!silent && lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
    lastFocus = null;
  }
  sq.addEventListener("input", function () { sres.classList.remove("staggered"); renderResults(sq.value); });
  $$("[data-open-search]").forEach(function (b) {
    b.addEventListener("click", function (e) { e.preventDefault(); openSearch(); });
  });
  $$("[data-search-close]").forEach(function (b) { b.addEventListener("click", function () { closeSearch(false); }); });

  function openDrawer() {
    lastFocus = document.activeElement;
    drawer.hidden = false; drawer.classList.add("open");
    burger.setAttribute("aria-expanded", "true");
    setInert(true);
    var f = $(".ibtn", drawer); if (f) f.focus();
  }
  function closeDrawer(silent) {
    if (!drawer.classList.contains("open")) return;
    drawer.classList.remove("open"); drawer.hidden = true;
    burger.setAttribute("aria-expanded", "false");
    setInert(false);
    if (!silent && burger) burger.focus();
  }
  if (burger) burger.addEventListener("click", openDrawer);
  $$("[data-drawer-close]").forEach(function (b) { b.addEventListener("click", function () { closeDrawer(true); }); });

  document.addEventListener("keydown", function (e) {
    var tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase();
    var typing = tag === "input" || tag === "textarea" || tag === "select" || tag === "tio-control";
    if (e.key === "Escape") {
      if (ovl.classList.contains("open")) { closeSearch(false); return; }
      if (drawer.classList.contains("open")) { closeDrawer(false); return; }
    }
    if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey && !ovl.classList.contains("open")) {
      e.preventDefault(); openSearch(); return;
    }
    if (ovl.classList.contains("open")) trap(e, $(".ovl-panel", ovl));
    else if (drawer.classList.contains("open")) trap(e, drawer);
  });
  /* a wide window cannot keep the drawer open */
  window.addEventListener("resize", function () { if (window.innerWidth > 819) closeDrawer(true); });

  /* ---------------------------------------------------------- mailout form */
  var form = $("#nlform"), ok = $("#nlok");
  if (form) {
    var fields = [
      { input: $("#nl-name"), err: $("#nl-name-err") },
      { input: $("#nl-email"), err: $("#nl-email-err") }
    ];
    var setErr = function (f, msg) {
      f.err.textContent = msg; f.err.hidden = !msg;
      if (msg) f.input.setAttribute("aria-invalid", "true"); else f.input.removeAttribute("aria-invalid");
    };
    fields.forEach(function (f) { f.input.addEventListener("input", function () { setErr(f, ""); }); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = fields[0].input.value.trim(), mail = fields[1].input.value.trim(), first = null;
      setErr(fields[0], name ? "" : "Enter your name.");
      if (!name) first = fields[0];
      var bad = !mail ? "Enter your email address." : (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail) ? "" : "Enter an email address like name@example.org.");
      setErr(fields[1], bad);
      if (bad && !first) first = fields[1];
      if (first) { first.input.focus(); return; }
      form.hidden = true; ok.hidden = false; ok.focus();
    });
  }

  /* ---------------------------------------------------------- reader pages and index pages */
  function reduced() { return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
  var page = document.body.getAttribute("data-page");
  var reader = document.body.hasAttribute("data-reader");

  /* toast and copy link */
  var toast = $("#toast"), toastTimer = null;
  function say(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("open"); }, 2600);
  }
  $$("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var url = location.href.split("#")[0];
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () { say("Link copied"); }, function () { say("Copy the link from your address bar."); });
      } else say("Copy the link from your address bar.");
    });
  });

  /* text size: Aa, kept in localStorage */
  var sizeBtns = $$(".aa-b");
  function paintSize(v) {
    if (v === "1") html.removeAttribute("data-size"); else html.setAttribute("data-size", v);
    sizeBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-rs") === v ? "true" : "false"); });
  }
  if (sizeBtns.length) {
    var sv = LS.get("edition.size");
    paintSize(sv === "2" || sv === "3" ? sv : "1");
    sizeBtns.forEach(function (b) {
      b.addEventListener("click", function () { var v = b.getAttribute("data-rs"); LS.set("edition.size", v); paintSize(v); });
    });
  }

  /* reading progress: a plain 3px bar under whichever bar is sticky */
  var story = $("#story");
  if (reader && story) {
    var bars = [];
    [$("#navbar"), $("#mast")].forEach(function (host) {
      if (!host) return;
      var d = document.createElement("div"); d.className = "progress"; d.setAttribute("aria-hidden", "true");
      host.appendChild(d); bars.push(d);
    });
    var upEl = $("#upnext"), upX = $("#upnext-x"), upShown = false;
    var upGone = SS.get("edition.upnext") === "1";
    var ticking = false;
    var paintProgress = function () {
      ticking = false;
      var r = story.getBoundingClientRect(), vh = window.innerHeight || 800;
      var total = Math.max(1, r.height - vh * 0.5);
      var p = Math.max(0, Math.min(1, (vh * 0.25 - r.top) / total));
      bars.forEach(function (b) { b.style.transform = "scaleX(" + p.toFixed(4) + ")"; });
      if (upEl && !upGone) {
        var want = p >= 0.85;
        if (want !== upShown) { upShown = want; upEl.hidden = false; upEl.classList.toggle("show", want); html.classList.toggle("upnext-on", want); }
      }
    };
    var queue = function () { if (!ticking) { ticking = true; requestAnimationFrame(paintProgress); } };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    paintProgress();
    if (upEl) {
      upEl.hidden = false;
      var dismiss = function () { upGone = true; upShown = false; upEl.classList.remove("show"); upEl.hidden = true; SS.set("edition.upnext", "1"); };
      if (upX) upX.addEventListener("click", dismiss);
      if (upGone) upEl.hidden = true;
    }
  }

  /* glossary: the first use of a term opens a card from the word */
  var tip = $("#term-tip");
  if (tip) {
    var GLOSS = data("ed-gloss") || {};
    var tipTerm = $("#tip-term"), tipOrg = $("#tip-org"), tipGloss = $("#tip-gloss");
    var activeTerm = null, termTimer = null;
    var placeTip = function (btn) {
      var r = btn.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
      var left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), Math.max(8, window.innerWidth - w - 8));
      var top = r.bottom + 10, below = true;
      if (top + h > window.innerHeight - 8) { top = Math.max(8, r.top - h - 10); below = false; }
      tip.style.left = left + "px"; tip.style.top = top + "px";
      tip.style.transformOrigin = Math.round(Math.max(0, Math.min(w, r.left + r.width / 2 - left))) + "px " + (below ? "0px" : h + "px");
    };
    var showTip = function (btn) {
      var key = btn.getAttribute("data-k"), g = GLOSS[key];
      if (!g) return;
      if (activeTerm && activeTerm !== btn) activeTerm.removeAttribute("aria-describedby");
      tipTerm.textContent = key; tipOrg.textContent = g[0]; tipGloss.textContent = g[1];
      activeTerm = btn; btn.setAttribute("aria-describedby", "term-tip");
      placeTip(btn); tip.classList.add("open");
    };
    var hideTip = function () {
      clearTimeout(termTimer);
      tip.classList.remove("open");
      if (activeTerm) activeTerm.removeAttribute("aria-describedby");
      activeTerm = null;
    };
    $$(".term").forEach(function (btn) {
      btn.addEventListener("mouseenter", function () {
        clearTimeout(termTimer);
        if (reduced()) { showTip(btn); return; }
        termTimer = setTimeout(function () { showTip(btn); }, 120);
      });
      btn.addEventListener("mouseleave", function () {
        clearTimeout(termTimer);
        setTimeout(function () { if (document.activeElement !== btn && !tip.matches(":hover")) hideTip(); }, 140);
      });
      btn.addEventListener("focus", function () { clearTimeout(termTimer); showTip(btn); });
      btn.addEventListener("blur", function () { setTimeout(function () { if (!tip.contains(document.activeElement)) hideTip(); }, 0); });
      btn.addEventListener("click", function (e) {
        e.preventDefault(); clearTimeout(termTimer);
        if (activeTerm === btn && tip.classList.contains("open")) hideTip(); else showTip(btn);
      });
    });
    tip.addEventListener("mouseleave", function () { if (!activeTerm || document.activeElement !== activeTerm) hideTip(); });
    document.addEventListener("pointerdown", function (e) {
      if (!activeTerm) return;
      if (tip.contains(e.target) || (e.target.closest && e.target.closest(".term"))) return;
      hideTip();
    });
    window.addEventListener("scroll", function () { if (activeTerm) placeTip(activeTerm); }, { passive: true });
  }

  /* photo lightbox */
  var lb = $("#lightbox");
  var lbOpen = false;
  if (lb) {
    var lbImg = $("#lb-img"), lbCap = $("#lb-cap"), lbCount = $("#lb-count"), lbX = $("#lb-x");
    var lbIdx = 0, gal = [], lbReturn = null;
    var shots = $$("[data-shot]");
    shots.forEach(function (el, i) {
      el.setAttribute("role", "button"); el.setAttribute("tabindex", "0");
      var im = $("img", el);
      el.setAttribute("aria-label", "View photo: " + (im ? im.getAttribute("alt") : ""));
    });
    var galleryOf = function () {
      return shots.map(function (el) {
        var im = $("img", el), fig = el.closest("figure"), cap = fig ? $("figcaption", fig) : null;
        var row = el.closest(".photorow"), cr = row ? $(".figcredit", row) : null;
        return { src: el.getAttribute("data-full") || (im ? im.getAttribute("src") : ""), alt: im ? im.getAttribute("alt") : "",
          nodes: cap ? Array.prototype.slice.call(cap.childNodes) : null, credit: cr ? cr.textContent.trim() : "" };
      });
    };
    var fitMeta = function () { var w = lbImg.offsetWidth; if (w) lb.style.setProperty("--lb-w", w + "px"); };
    window.addEventListener("resize", function () { if (lbOpen) fitMeta(); }, { passive: true });
    var lbPaint = function () {
      var it = gal[lbIdx]; if (!it) return;
      lb.style.removeProperty("--lb-w");
      lbImg.onload = fitMeta;
      lbImg.setAttribute("src", it.src); lbImg.setAttribute("alt", it.alt);
      if (lbImg.complete) fitMeta();
      lbCap.textContent = "";
      if (it.nodes && it.nodes.length) it.nodes.forEach(function (n) { lbCap.appendChild(n.cloneNode(true)); });
      else lbCap.appendChild(document.createTextNode(it.alt));
      if (it.credit) {
        lbCap.appendChild(document.createTextNode(" "));
        var c = document.createElement("span"); c.className = "credit"; c.textContent = it.credit; lbCap.appendChild(c);
      }
      lbCount.textContent = (lbIdx + 1) + " / " + gal.length;
      lb.setAttribute("aria-label", gal.length > 1 ? "Photograph " + (lbIdx + 1) + " of " + gal.length : "Photograph");
    };
    var lbShow = function (i, opener) {
      gal = galleryOf(); if (!gal.length) return;
      lbIdx = Math.max(0, Math.min(gal.length - 1, i));
      lbReturn = opener || document.activeElement;
      lb.setAttribute("data-single", gal.length > 1 ? "0" : "1");
      lbPaint(); lb.classList.add("open"); lbOpen = true;
      setInert(true); lbX.focus();
    };
    var lbClose = function () {
      if (!lbOpen) return;
      lbOpen = false; lb.classList.remove("open"); setInert(false); lbImg.onload = null;
      if (lbReturn && lbReturn.focus) { try { lbReturn.focus(); } catch (e) {} }
      lbReturn = null;
    };
    var lbStep = function (d) { if (gal.length < 2) return; lbIdx = (lbIdx + d + gal.length) % gal.length; lbPaint(); };
    shots.forEach(function (el, i) {
      el.addEventListener("click", function () { lbShow(i, el); });
      el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lbShow(i, el); } });
    });
    $$("[data-lb-close]").forEach(function (b) { b.addEventListener("click", lbClose); });
    $("#lb-prev").addEventListener("click", function () { lbStep(-1); });
    $("#lb-next").addEventListener("click", function () { lbStep(1); });
    document.addEventListener("keydown", function (e) {
      if (!lbOpen) return;
      if (e.key === "Escape") { e.preventDefault(); lbClose(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); lbStep(-1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); lbStep(1); }
      else if (e.key === "Tab") trap(e, lb);
      e.stopPropagation();
    }, true);
  }

  /* j and k: on a story, the next and previous story in the same section; on an index, move focus along the stories */
  var STORY_SEL = "main a.rrow, main a.gcard, main a.erow, main a.tcard, main a.leadess, main .frows > li > a, main .tlist > li > a, main a.sp-row";
  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey || lbOpen) return;
    var tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select" || tag === "tio-control") return;
    if (ovl.classList.contains("open") || drawer.classList.contains("open")) return;
    if (e.key === "Escape" && reader && upEl && upShown) { upGone = true; upShown = false; upEl.classList.remove("show"); upEl.hidden = true; SS.set("edition.upnext", "1"); return; }
    if (e.key !== "j" && e.key !== "k") return;
    var dir = e.key === "j" ? 1 : -1;
    if (reader) {
      var to = document.body.getAttribute(dir > 0 ? "data-next" : "data-prev");
      if (to) { e.preventDefault(); location.href = to; }
      return;
    }
    var items = $$(STORY_SEL).filter(function (el) { return el.offsetParent !== null; });
    if (!items.length) return;
    e.preventDefault();
    var i = items.indexOf(document.activeElement);
    if (i < 0) i = dir > 0 ? -1 : 0;
    var el = items[((i + dir) % items.length + items.length) % items.length];
    try { el.focus({ preventScroll: true }); } catch (err) { el.focus(); }
    el.scrollIntoView({ block: "center", behavior: reduced() ? "auto" : "smooth" });
  });

  /* filters: tag chips on the news index, category chips on a topic */
  $$("[data-filter]").forEach(function (bar) {
    var scope = $(bar.getAttribute("data-filter"));
    if (!scope) return;
    var btns = $$("button[data-f]", bar);
    var items = $$("[data-tags], [data-cats]", scope);
    var count = bar.hasAttribute("data-nocount") ? null : ($(".filter-count", scope.parentNode) || $(".filter-count", scope));
    var groups = $$("[data-grp]", scope);
    function apply(f) {
      var shown = 0;
      items.forEach(function (it) {
        var list = (it.getAttribute("data-tags") || it.getAttribute("data-cats") || "").split(" ");
        var on = f === "all" || list.indexOf(f) > -1;
        it.hidden = !on;
        if (on) shown++;
      });
      groups.forEach(function (g) { g.hidden = !$$("[data-tags]:not([hidden])", g).length; });
      btns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-f") === f ? "true" : "false"); });
      if (count) count.textContent = f === "all" ? "" : "Showing " + shown + (shown === 1 ? " story" : " stories") + ".";
    }
    btns.forEach(function (b) { b.addEventListener("click", function () { apply(b.getAttribute("data-f")); }); });
  });

  /* the search page: the full list is in the HTML, and typing narrows it */
  if (pageQ) {
    var spRows = $$("#sp-results li[data-s]"), spGroups = $$("#sp-results [data-sg]");
    var spCount = $("#sp-count"), spEmpty = $("#sp-empty");
    var spApply = function () {
      var q = pageQ.value.trim();
      var terms = squash(q).split(/\s+/).filter(Boolean), n = 0;
      spRows.forEach(function (li) {
        var hay = li.getAttribute("data-s").replace(/'/g, "");
        var on = terms.every(function (t) { return hay.indexOf(t) > -1; });
        li.hidden = !on; if (on) n++;
      });
      spGroups.forEach(function (g) {
        var left = $$("li[data-s]:not([hidden])", g).length;
        g.hidden = !left;
        var c = $(".sg-n", g); if (c) c.textContent = left;
      });
      spCount.textContent = q ? n + (n === 1 ? " result" : " results") + " for “" + q + "”" : "";
      spEmpty.hidden = n > 0;
      spEmpty.textContent = n > 0 ? "" : "Nothing matches “" + q + "”. Try “lease”, “seed” or “Whanganui”.";
    };
    pageQ.addEventListener("input", spApply);
    var qs = "";
    try { qs = new URLSearchParams(location.search).get("q") || ""; } catch (e) {}
    if (qs) { pageQ.value = qs; spApply(); }
  }

  /* ---------------------------------------------------------- forms: tied errors, focus to the first error, a confirmation */
  var EMAIL_RX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  function fieldMsg(el) {
    var v = el.value.trim();
    if (!v) return el.getAttribute("data-req");
    if (el.hasAttribute("data-email") && !EMAIL_RX.test(v)) return "Enter an email address like name@example.org.";
    if (el.type === "date") {
      var t = new Date(); t.setHours(0, 0, 0, 0);
      var d = new Date(v + "T00:00:00");
      if (isNaN(d.getTime()) || d <= t) return "Choose a closing date after today.";
    }
    return "";
  }
  function setErr(el, msg) {
    var err = document.getElementById(el.id + "-err");
    if (err) { err.textContent = msg; err.hidden = !msg; }
    if (msg) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid");
  }
  function validate(form) {
    var first = null;
    $$("[data-req]", form).forEach(function (el) {
      var m = fieldMsg(el); setErr(el, m);
      if (m && !first) first = el;
    });
    if (first) first.focus();
    return !first;
  }
  $$("form[data-form]").forEach(function (form) {
    $$("[data-req]", form).forEach(function (el) { el.addEventListener("input", function () { if (el.getAttribute("aria-invalid")) setErr(el, ""); }); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate(form)) return;
      if (form.getAttribute("data-form") === "role") { showPreview(form); return; }
      var ok = form.parentNode.querySelector("[data-ok]");
      form.hidden = true;
      if (ok) { ok.hidden = false; ok.focus(); }
    });
  });
  function fmtClose(v) {
    var d = new Date(v + "T00:00:00");
    return DAYS[d.getDay()].slice(0, 3) + " " + d.getDate() + " " + MONTHS[d.getMonth()].slice(0, 3);
  }
  function showPreview(form) {
    var g = function (id) { return document.getElementById(id).value.trim(); };
    var role = document.getElementById("pv-role"); role.textContent = "";
    function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
    role.appendChild(el("p", "kicker", "Role listing"));
    role.appendChild(el("h3", "hd hd-2", g("rl-title")));
    role.appendChild(el("p", "meta", "Listed today · " + g("rl-org") + ", " + g("rl-town")));
    var dl = el("dl", "role-facts");
    [["Organisation", g("rl-org")], ["Town", g("rl-town")], ["Hours", g("rl-hours")], ["Pay", g("rl-pay")], ["Closes", fmtClose(g("rl-closes"))]].forEach(function (r) {
      var d = el("div"); d.appendChild(el("dt", null, r[0])); d.appendChild(el("dd", null, r[1])); dl.appendChild(d);
    });
    role.appendChild(dl);
    var prose = el("div", "prose");
    g("rl-desc").split(/\n{2,}/).forEach(function (p) { prose.appendChild(el("p", null, p)); });
    prose.appendChild(el("h4", null, "How to apply"));
    prose.appendChild(el("p", null, "Email " + g("rl-email") + "."));
    role.appendChild(prose);
    document.getElementById("role-step-form").hidden = true;
    var pv = document.getElementById("role-preview"); pv.hidden = false; pv.focus();
  }
  var pvEdit = $("#pv-edit"), pvOk = $("#pv-ok");
  if (pvEdit) pvEdit.addEventListener("click", function () {
    $("#role-preview").hidden = true; $("#role-step-form").hidden = false; var f = $("#rl-title"); if (f) f.focus();
  });
  if (pvOk) pvOk.addEventListener("click", function () {
    $("#role-preview").hidden = true; var d = $("#role-done"); d.hidden = false; d.focus();
  });

  /* the network list: region chips and a text filter together */
  var gl = $("#glist");
  if (gl) {
    var gRows = $$("li", gl), gq = $("#gq"), gCount = $("#g-count"), gEmpty = $("#g-empty"), gReg = "all";
    var gApply = function () {
      var terms = squash(gq.value).split(/\s+/).filter(Boolean), n = 0;
      gRows.forEach(function (li) {
        var hay = li.getAttribute("data-s").replace(/'/g, "");
        var on = (gReg === "all" || li.getAttribute("data-region") === gReg) && terms.every(function (t) { return hay.indexOf(t) > -1; });
        li.hidden = !on; if (on) n++;
      });
      gCount.textContent = (gReg === "all" && !terms.length) ? "" : "Showing " + n + (n === 1 ? " garden." : " gardens.");
      gEmpty.hidden = n > 0;
    };
    gq.addEventListener("input", gApply);
    $$("button[data-r]").forEach(function (b) {
      b.addEventListener("click", function () {
        gReg = b.getAttribute("data-r");
        $$("button[data-r]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        gApply();
      });
    });
  }

  /* resources: open the row a link points at, and mark this month in the calendar */
  function openHash() {
    var id = location.hash.slice(1), t = id && document.getElementById(id);
    if (t && t.tagName === "DETAILS") t.open = true;
  }
  openHash(); window.addEventListener("hashchange", openHash);
  var calRow = $('.cal tbody tr[data-month="' + new Date().getMonth() + '"]');
  if (calRow && $("#calendar")) {
    calRow.classList.add("now"); calRow.setAttribute("aria-current", "date");
    var th = $("th", calRow); var tag = document.createElement("span"); tag.className = "now-tag"; tag.textContent = "This month"; th.appendChild(tag);
  }

  /* adopt-control */
  /* ---------------------------------------------------------- the shared Try it on control (../kit/tryon.js) */
  var T = window.TIO;
  if (T) {
    var SERVICE_LINKS = { magazine: ["features/", "comment/", "magazine/", "resources/"], member: ["resources/", "resources/", "resources/", "network/"] };
    var innerImg = $(".art-hero img") || $(".nf-photo img");
    var inner0 = innerImg ? { src: innerImg.getAttribute("src"), set: innerImg.getAttribute("srcset") } : null;
    var innerFull = innerImg && innerImg.closest("[data-full]");
    var full0 = innerFull ? innerFull.getAttribute("data-full") : null;
    var renamed = false;
    var tioLook = function () {
      var setup = T.value("setup");
      html.setAttribute("data-setup", setup);
      BRAND = T.value("name");
      if (!html.getAttribute("data-stage") && (renamed || BRAND !== "Groundwork")) {
        renamed = true;
        $$(".wm, .foot-wm").forEach(function (w) { setWordmark(w, wmParts(["Ground", "work"])); });
      }
      var head = $("#lead-pkg .hd-lead a"), mat = $("#lead-pkg a.mat");
      if (head && mat) mat.setAttribute("href", head.getAttribute("href"));
      if (SERVICE_LINKS[setup]) $$(".res li a").forEach(function (a, i) { a.setAttribute("href", ROOT + SERVICE_LINKS[setup][i]); });
      if (innerImg) {
        /* a visitor's own photo also stands in for the picture at the top of a story */
        var own = SS.get("tio:edition:photo");
        if (own) { innerImg.removeAttribute("srcset"); innerImg.src = own; if (innerFull) innerFull.setAttribute("data-full", own); }
        else if (innerImg.getAttribute("src") !== inner0.src) {
          innerImg.src = inner0.src; if (inner0.set) innerImg.setAttribute("srcset", inner0.set); if (full0) innerFull.setAttribute("data-full", full0);
        }
      }
    };
    document.addEventListener("tio:change", function () {
      if (html.getAttribute("data-stage")) { applyStage("groundwork"); T.apply(); }
      SS.set("edition.stage", "groundwork");
      tioLook();
    });
    tioLook();
  }
})();
