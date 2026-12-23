/* Toolbelt. 1 renderers (also used to write the static builder HTML), 2 dates, 3 page behaviour. */
(function (global) {
  'use strict';

  /* ================= 1. renderers ================= */
  /* where the two measurements sit on each traced photo, as percentages of the 16:9 frame: [x1, y1, x2, y2] */
  var MARKS = {
    'job-house': [[11, 28, 85, 28], [75, 43, 75, 72.5]],
    'job-deck': [[15, 89, 68, 89], [85, 70, 85, 96]],
    'job-kitchen': [[28, 57, 70, 57], [14, 11, 86, 11]],
    'job-courtyard': [[14, 92, 86, 92], [86, 66, 86, 85]]
  };
  /* which service on the price list a finished job is closest to, so the quote form arrives filled in */
  var LIKE = {
    builder: { house: 'new', deck: 'deck', kitchen: 'reno' },
    electrician: { kitchen: 'points', house: 'newwire', deck: 'points' },
    landscaper: { deck: 'deck', house: 'pave', courtyard: 'pave' }
  };
  var SIZES_TRACE = '(min-width: 1440px) 1312px, (min-width: 600px) 92vw, 134vw';

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function pct(n) { return (Math.round(n * 1000) / 1000) + '%'; }
  function money(n) { return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function one(unit) { return unit.replace(/s$/, ''); }
  function lead(c) { return c.jobs.filter(function (j) { return j.lead; })[0] || c.jobs[0]; }
  function others(c) { var l = lead(c); return c.jobs.filter(function (j) { return j !== l; }); }
  function longest(c) { return Math.max.apply(null, c.jobs.map(function (j) { return j.length; })); }
  function range(c, s) {
    var u = c.unit.charAt(0).toUpperCase() + c.unit.slice(1);
    return s.from === s.to ? one(u) + ' ' + s.from : u + ' ' + s.from + ' to ' + s.to;
  }
  function dim(fig, cls, style) {
    return '<div class="dim' + (cls ? ' ' + cls : '') + '"' + (style ? ' style="' + style + '"' : '') + '>' +
      (fig ? '<p class="dim-fig">' + fig + '</p>' : '') + '<span class="dim-line" aria-hidden="true"></span></div>';
  }

  function mark(m, label) {
    var flat = m[1] === m[3];
    /* a level measurement is labelled towards its right end, where the drawing still shows at rest */
    var x = flat ? m[0] + (m[2] - m[0]) * .85 : m[0], y = (m[1] + m[3]) / 2;
    var ticks = flat ? '<line x1="0" y1="-8" x2="0" y2="8"/>' : '<line x1="-8" y1="0" x2="8" y2="0"/>';
    var right = !flat && m[0] > 50;
    return '<line x1="' + m[0] + '%" y1="' + m[1] + '%" x2="' + m[2] + '%" y2="' + m[3] + '%"/>' +
      '<svg x="' + m[0] + '%" y="' + m[1] + '%" overflow="visible">' + ticks + '</svg>' +
      '<svg x="' + m[2] + '%" y="' + m[3] + '%" overflow="visible">' + ticks + '</svg>' +
      '<svg x="' + x + '%" y="' + y + '%" overflow="visible"><text x="' + (flat ? 0 : right ? -14 : 14) + '" y="' + (flat ? -10 : 5) + '" text-anchor="' + (flat ? 'middle' : right ? 'end' : 'start') + '">' + esc(label) + '</text></svg>';
  }

  function trace(c, job, sizes) {
    var pos = MARKS[job.photo] || MARKS['job-house'];
    return '<figure class="trace">' +
      '<div class="trace-stage">' +
      '<div class="trace-frame trace-built">' + c.img(job.photo, 'photo', sizes || SIZES_TRACE) + '</div>' +
      '<p class="trace-still small">The same view, traced.</p>' +
      '<div class="trace-frame trace-drawn">' + ((c.drawing && c.drawing(job.photo)) || c.img(job.photo, 'traced', sizes || SIZES_TRACE, '')) +
      '<svg class="marks" width="100%" height="100%" role="img" aria-label="Measurements: ' + esc(job.marks.map(function (m) { return m.label; }).join('; ')) + '">' +
      job.marks.map(function (m, i) { return mark(m.at || pos[i], m.label); }).join('') + '</svg></div>' +
      '<span class="chip chip-built" aria-hidden="true">Built</span><span class="chip chip-drawn" aria-hidden="true">Drawn</span>' +
      '<span class="trace-handle" aria-hidden="true"><i class="stripe"></i></span>' +
      '<input class="sr" type="range" min="0" max="100" step="1" value="62" aria-label="' + esc(job.title) + ': drawn to built" aria-valuetext="62% built">' +
      '</div>' +
      '<figcaption class="small">Drag the line to compare the drawing with the finished job.</figcaption>' +
      '<p class="trace-btns"><button type="button" class="textbtn" data-pos="0">Show the drawing</button><button type="button" class="textbtn" data-pos="100">Show it built</button>' +
      '<a class="textbtn like" href="' + c.root + 'quote/?kind=' + (LIKE[c.key] || {})[job.key] + '">Get a free quote for a job like this</a></p>' +
      '</figure>';
  }

  var R = {
    homeLead: function (c) {
      var j = lead(c);
      return '<h2>' + esc(j.title) + '</h2>' + trace(c, j) +
        dim('', 'leadrule') +
        '<dl class="fourup">' +
        [['Took', j.lengthText], ['Quoted', j.band], ['Came in at', j.final], ['On site', j.crew]].map(function (r) {
          return '<div><dt class="fig">' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>';
        }).join('') + '</dl>' +
        '<p><a class="more" href="' + c.root + 'work/#' + j.key + '">The whole job, ' + one(c.unit) + ' by ' + one(c.unit) + '</a></p>';
    },
    homeTwo: function (c) {
      var max = longest(c);
      return others(c).map(function (j, i) {
        return '<article class="two-job two-' + (i ? 'b' : 'a') + '">' +
          c.img(j.photo, 'photo', i ? '(min-width: 800px) 40vw, 92vw' : '(min-width: 800px) 56vw, 92vw') +
          '<h3><a href="' + c.root + 'work/#' + j.key + '">' + esc(j.title) + '</a></h3><p>' + esc(j.what) + '</p>' +
          dim(esc(j.lengthText), 'scaled', '--f:' + (j.length / max).toFixed(4)) +
          '<p class="fig">' + esc(j.band) + '</p></article>';
      }).join('');
    },
    jobsHead: function (c) {
      var max = longest(c);
      return c.jobs.slice().sort(function (a, b) { return b.length - a.length; }).map(function (j) {
        return '<li><a href="#' + j.key + '"><span class="dl-title">' + esc(j.title) + '</span>' +
          dim(esc(j.lengthText), '', 'width:' + pct(j.length / max * 100)) + '</a></li>';
      }).join('');
    },
    jobsLead: function (c) {
      var j = lead(c);
      var total = j.stages[j.stages.length - 1].to;
      var sheet = '<ol class="runsheet">' + j.stages.map(function (s) {
        return '<li style="flex-grow:' + (s.to - s.from + 1) + ';--from:' + pct((s.from - 1) / total * 100) + ';--w:' + pct((s.to - s.from + 1) / total * 100) + '"><span class="fig rs-when">' + range(c, s) + '</span><span class="rs-name">' + esc(s.name) + '</span></li>';
      }).join('') + '</ol>';
      return '<div class="wrap" id="' + j.key + '"><h2>' + esc(j.title) + '</h2><p class="lede">' + esc(j.what) + '</p>' + trace(c, j) + sheet +
        '<div class="grid ledger-row"><figure class="stagepic">' + c.img(j.stagePhoto, 'photo', '(min-width: 800px) 40vw, 92vw') +
        '<figcaption class="small">' + esc(j.stageCaption) + '</figcaption></figure>' +
        '<div class="ledger"><table><caption class="sr">What the job cost</caption><tbody>' + j.ledger.map(function (r) {
          return '<tr><th scope="row">' + esc(r[0]) + '</th><td class="fig">' + money(r[1]) + '</td></tr>';
        }).join('') + '</tbody><tfoot><tr><th scope="row">Came in at</th><td class="fig">' + esc(j.final) + '</td></tr></tfoot></table>' +
        '<p class="fig">Quoted: ' + esc(j.band) + '</p><p>' + esc(j.finalNote) + '</p></div></div>' +
        '<blockquote class="owner leadowner"><p class="big">' + esc(j.owner.words) + '</p><footer class="small">' + esc(j.owner.who) + '</footer></blockquote></div>';
    },
    jobsRest: function (c) {
      return others(c).map(function (j, i) {
        return '<article class="wrap grid job-row' + (i ? ' mirrored' : '') + '" id="' + j.key + '">' +
          '<div class="job-trace">' + trace(c, j, '(min-width: 900px) 62vw, (min-width: 600px) 92vw, 134vw') + '</div>' +
          '<div class="job-facts"><h2>' + esc(j.title) + '</h2><p>' + esc(j.what) + '</p>' +
          '<ul class="stages">' + j.stages.map(function (s) { return '<li><span class="fig">' + range(c, s) + '</span><span>' + esc(s.name) + '</span></li>'; }).join('') + '</ul>' +
          '<dl class="pair"><div><dt class="fig">Quoted</dt><dd>' + esc(j.band) + '</dd></div><div><dt class="fig">Came in at</dt><dd>' + esc(j.final) + '</dd></div></dl>' +
          '<p>' + esc(j.finalNote) + '</p><p class="small">' + esc(j.crew) + '</p>' +
          '<blockquote class="owner"><p class="lede">' + esc(j.owner.words) + '</p><footer class="small">' + esc(j.owner.who) + '</footer></blockquote></div></article>';
      }).join('');
    },
    rates: function (c) {
      function x(v) { return (Math.log(v) / Math.LN10 - 2) / 4.2 * 100; }
      var ticks = [[100, '$100'], [1000, '$1,000'], [10000, '$10,000'], [100000, '$100,000'], [1000000, '$1 million']];
      function scale(labels) {
        return ticks.map(function (t, i) {
          return '<span class="tick' + (i === 0 ? ' first' : i === 4 ? ' last' : '') + '" style="left:' + pct(x(t[0])) + '">' + (labels ? '<b class="fig">' + t[1] + '</b>' : '') + '</span>';
        }).join('');
      }
      return '<div class="card-axis"><p class="small">Where our jobs of each kind have landed.</p><div class="axis" aria-hidden="true">' + scale(true) + '</div></div>' +
        c.services.map(function (s) {
          return '<div class="rate"><div class="rate-head"><h3>' + esc(s.name) + '</h3><p class="fig">' + esc(s.from) + '</p></div>' +
            '<div class="rate-scale" role="img" aria-label="' + esc(s.name) + ': jobs have landed between ' + money(s.lo) + ' and ' + money(s.hi) + '">' + scale(false) +
            '<span class="span" style="left:' + pct(x(s.lo)) + ';width:' + pct(x(s.hi) - x(s.lo)) + '"></span></div>' +
            '<p class="ends fig" aria-hidden="true"><span style="left:' + pct(x(100)) + '">$100</span><span style="left:' + pct(x(1000000)) + '">$1 million</span></p>' +
            '<div class="rate-text"><p>' + esc(s.text) + '</p><p class="small">Not in that price: ' + esc(s.notIn) + '</p></div></div>';
        }).join('');
    },
    detail: function (c) { return c.img(c.detailPhoto, 'photo', '100vw'); },
    addedUp: function (c) {
      var j = lead(c), total = j.ledger.reduce(function (a, r) { return a + r[1]; }, 0), at = 0;
      var segs = j.ledger.map(function (r) { return '<span style="flex-grow:' + r[1] + '"></span>'; }).join('');
      var rows = j.ledger.map(function (r) {
        var from = at / total * 100, w = r[1] / total * 100; at += r[1];
        return '<li><span class="share" aria-hidden="true"><i style="left:' + pct(from) + ';width:' + pct(w) + '"></i></span><span class="share-name">' + esc(r[0]) + '</span><span class="fig">' + money(r[1]) + '</span></li>';
      }).join('');
      return '<h2>' + esc(j.title) + '</h2>' + '<div class="dim stack" aria-hidden="true"><span class="segs">' + segs + '</span></div><ul class="shares">' + rows + '</ul>' +
        '<p class="total"><span class="big">' + esc(j.final) + '</span> <span class="fig">Quoted: ' + esc(j.band) + '</span></p>';
    },
    quotes: function (c) {
      return c.jobs.slice(0, 2).map(function (j) {
        return '<blockquote><p class="lede">“' + esc(j.owner.words) + '”</p><footer class="small">' + esc(j.owner.who) + '</footer></blockquote>';
      }).join('');
    },
    kinds: function (c) {
      return '<option value="">Choose one</option>' + c.services.map(function (s) { return '<option data-k="' + s.key + '">' + esc(s.name) + '</option>'; }).join('') + '<option>Something else</option>';
    },
    thisWeek: function (c) {
      return esc(c.thisWeek).replace(/Paraparaumu Beach|Waikanae Beach|Raumati South|Paraparaumu|Waikanae|Tawa|Ōtaki|Karori|Peka Peka/g, function (p) {
        return '<em>' + p.replace('Waikanae', '<span data-t="town">Waikanae</span>') + '</em>';
      });
    },
    urgent: function (c) {
      return esc(c.urgent).replace(c.phone, '<a href="tel:' + c.phone.replace(/[^\d+]/g, '') + '">' + c.phone + '</a>');
    }
  };

  if (typeof module !== 'undefined' && module.exports) { module.exports = R; return; }

  /* ================= 2. dates, Pacific/Auckland ================= */
  var doc = document, TIO = global.TIO;
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var parts = {};
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Pacific/Auckland', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', hourCycle: 'h23' })
    .formatToParts(new Date()).forEach(function (p) { parts[p.type] = +p.value; });
  function day(y, m, d) { return new Date(Date.UTC(y, m, d)); }
  var today = day(parts.year, parts.month - 1, parts.day);
  function add(d, n) { return new Date(d.getTime() + n * 864e5); }
  function between(a, b) { return Math.round((b - a) / 864e5); }
  function md(d) { return d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()]; }
  function long(d) { return DAYS[d.getUTCDay()] + ' ' + md(d); }
  function shut(d) { var m = d.getUTCMonth(), n = d.getUTCDate(); return (m === 11 && n >= 24) || (m === 0 && n <= 10); }
  function weekend(d) { return d.getUTCDay() % 6 === 0; }
  var EASTER = ['2027-2-26', '2027-2-29', '2028-3-14', '2028-3-17', '2029-2-30', '2029-3-2', '2030-3-19', '2030-3-22'];
  var MATARIKI = ['2027-5-25', '2028-6-14', '2029-6-6', '2030-5-21'];
  function holiday(d) {
    var y = d.getUTCFullYear(), m = d.getUTCMonth(), n = d.getUTCDate(), w = d.getUTCDay(), k = y + '-' + m + '-' + n;
    var anni = day(y, 0, 22), off = (1 - anni.getUTCDay() + 7) % 7; anni = add(anni, off > 3 ? off - 7 : off);
    return (m === 1 && n === 6) || (m === 3 && n === 25) || (m === 5 && w === 1 && n <= 7) || (m === 9 && w === 1 && n >= 22 && n <= 28) ||
      (m === 0 && n === anni.getUTCDate()) || EASTER.indexOf(k) > -1 || MATARIKI.indexOf(k) > -1;
  }
  function workday(d) { while (weekend(d) || shut(d) || holiday(d)) d = add(d, 1); return d; }
  function monday(n) {
    var d = add(today, n);
    while (d.getUTCDay() !== 1) d = add(d, 1);
    if (shut(d) || (d.getUTCMonth() === 11 && d.getUTCDate() >= 20)) {
      d = day(d.getUTCMonth() === 11 ? d.getUTCFullYear() + 1 : d.getUTCFullYear(), 0, 11);
      while (d.getUTCDay() !== 1) d = add(d, 1);
    }
    while (holiday(d) || weekend(d)) d = add(d, 1);
    return d;
  }
  function start(rule) {
    if (rule === 'startBuilder') {
      var t = add(today, 70), m = t.getUTCMonth(), y = t.getUTCFullYear();
      if (m === 0) m = 1;
      return { text: MONTHS[m], label: Math.max(6, Math.floor(between(today, day(y, m, 1)) / 7)) + ' weeks' };
    }
    var d = monday(rule === 'startElectrician' ? 10 : 28), n = between(today, d);
    return { text: md(d), label: rule === 'startElectrician' ? n + ' days' : Math.floor(n / 7) + ' weeks' };
  }
  function firstBack() { var y = today.getUTCMonth() === 11 ? today.getUTCFullYear() + 1 : today.getUTCFullYear(); return workday(day(y, 0, 11)); }
  function callback() { return long(workday(add(today, 1))); }
  function lastFriday() { var d = add(today, -1); while (d.getUTCDay() !== 5 || shut(d)) d = add(d, -1); return md(d); }
  function pricesHold() {
    var y = today.getUTCFullYear(), q = Math.floor(today.getUTCMonth() / 3), end = day(y, q * 3 + 3, 0);
    if (between(today, end) < 21) end = day(y, q * 3 + 6, 0);
    return md(end) + ' ' + end.getUTCFullYear();
  }

  /* ================= 3. page ================= */
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  var reduced = global.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bank = $('#photos'), ROOT = bank ? bank.getAttribute('data-root') : '';

  function ctx() {
    return {
      key: TIO.value('setup'), jobs: TIO.value('jobs'), services: TIO.value('services'), unit: TIO.value('unit'), detailPhoto: TIO.value('detailPhoto'),
      thisWeek: TIO.value('thisWeek'), urgent: TIO.value('urgent'), phone: bank.getAttribute('data-phone'), root: ROOT,
      drawing: function (key) {
        var d = bank.content.querySelector('svg[data-k="' + key + '"]');
        return d && d.outerHTML;
      },
      img: function (key, cls, sizes, alt) {
        var i = bank.content.querySelector('img[data-k="' + key + '"]').cloneNode(true);
        i.className = cls; i.setAttribute('sizes', sizes); i.setAttribute('loading', 'lazy');
        if (alt !== undefined) i.setAttribute('alt', alt);
        return i.outerHTML;
      }
    };
  }

  var rendered = global.TRYON.setups[0].key;
  function renderSetup() {
    if (!bank) return;
    var key = TIO.value('setup'), c = ctx();
    if (key !== rendered) {
      $$('[data-r]').forEach(function (el) {
        var name = el.getAttribute('data-r');
        if (name === 'thisWeek' || name === 'urgent') return;
        var chosen = el.value;
        el.innerHTML = R[name](c);
        if (name === 'kinds') el.value = chosen;
        else TIO.apply(el);
      });
      var crew = $('.crew-photo');
      if (crew) crew.innerHTML = c.img(TIO.value('crewPhoto'), 'photo', '(min-width: 900px) 58vw, 100vw');
      rendered = key;
      $$('.trace').forEach(setupTrace);
      watchDims();
      var third = c.jobs.filter(function (j) { return j.key === 'kitchen' || j.key === 'courtyard'; })[0];
      $$('[data-joblink="kitchen"]').forEach(function (a) { a.setAttribute('href', ROOT + 'work/#' + third.key); });
    }
    var w = $('[data-r="thisWeek"]');
    if (w) {
      w.innerHTML = shut(today) ? 'The yard is shut until ' + long(firstBack()) + ', and we pick up the jobs we left.' : R.thisWeek(c);
      TIO.apply(w);
    }
    var u = $('[data-r="urgent"]');
    if (u) { u.innerHTML = R.urgent(c); TIO.apply(u); }
  }

  function dates() {
    var s = start(TIO.value('startRule'));
    var h = $('[data-headline]');
    if (h) {
      var lines = function (key, cls) {
        return '<span class="' + cls + '">' + TIO.value(key).map(function (l) { return '<span>' + esc(l.replace('{start}', s.text)) + ' </span>'; }).join('') + '</span>';
      };
      h.innerHTML = lines('headlineLines', 'h-wide') + lines('headlinePhone', 'h-phone');
      fit(h);
    }
    var f = $('[data-startdim]');
    if (f) {
      $('[data-today]', f).textContent = 'Today, ' + long(today);
      $('[data-weeks]', f).textContent = s.label;
      $('[data-first]', f).textContent = 'First start, ' + s.text;
    }
    var st = $('[data-status]');
    if (st) {
      var open = !weekend(today) && !holiday(today) && parts.hour >= 7 && parts.hour < 18;
      st.textContent = shut(today) ? 'The yard is shut until ' + long(firstBack()) + '. Urgent jobs still ring through on' :
        open ? 'Phones are on until 6pm.' : 'The office is closed. Urgent jobs still ring through on';
    }
    $$('[data-date="callback"]').forEach(function (e) { e.textContent = callback(); });
    $$('[data-date="lastFriday"]').forEach(function (e) { e.textContent = ' ' + lastFriday(); });
    $$('[data-date="pricesHold"]').forEach(function (e) { e.textContent = pricesHold(); });
    $$('[data-since]').forEach(function (e) {
      var y = today.getUTCFullYear(), n = y - +e.getAttribute('data-since'), means = e.getAttribute('data-means');
      e.textContent = n + (n === 1 ? ' year ' : ' years ') + (/started/.test(means) ? 'since ' : '') + means;
      var d = e.closest('.dim');
      if (d) d.style.width = pct(Math.max(1, n) / (y - 2001) * 100);
    });
  }

  /* headline: never let the longest line leave the container */
  function fit(h) {
    h.style.fontSize = '';
    var size = parseFloat(getComputedStyle(h).fontSize), W = h.clientWidth;
    function widest() { return Math.max.apply(null, $$('span span', h).map(function (s) { return s.offsetWidth; })); }
    while (size > 28 && widest() > W) { size -= 2; h.style.fontSize = size + 'px'; }
  }

  /* the demo name follows the setup, only while nobody has typed their own (client builds have their own short name) */
  function suggested() {
    if (TIO.value('short') !== 'Longshed') return;
    var n = TIO.value('suggestedName');
    if (!n) return;
    $$('[data-t="name"]').forEach(function (e) { e.textContent = n; });
    doc.title = doc.title.replace(/Longshed (Builders|Electrical|Landscapes)/, n);
    $$('[data-t-logo] img').forEach(function (i) { i.alt = n; });
  }

  /* ---------- the trace ---------- */
  function setupTrace(fig) {
    if (fig.ready) return;
    fig.ready = true;
    var stage = $('.trace-stage', fig), input = $('input', fig), drawn = $('.trace-drawn', fig);
    var pos = reduced ? 50 : 62, touched = false, raf = 0;
    function set(v) {
      pos = Math.max(0, Math.min(100, v));
      stage.style.setProperty('--pos', pos + '%');
      input.value = Math.round(pos);
      input.setAttribute('aria-valuetext', Math.round(pos) + '% built');
    }
    function glide(from, to, ms) {
      cancelAnimationFrame(raf);
      if (reduced || doc.hidden) return set(to);
      var t0 = null;
      raf = requestAnimationFrame(function frame(t) {
        if (t0 === null) t0 = t;
        var k = Math.min(1, (t - t0) / ms);
        set(from + (to - from) * (1 - Math.pow(1 - k, 3)));
        if (k < 1) raf = requestAnimationFrame(frame);
      });
    }
    if (fig.hasAttribute('data-before')) {
      var img = $('img', drawn), m = $('.marks', drawn);
      img.src = fig.getAttribute('data-before'); img.removeAttribute('srcset'); img.className = 'photo';
      if (m) m.remove();
      $('.chip-built', fig).textContent = 'After'; $('.chip-drawn', fig).textContent = 'Before';
      $('figcaption', fig).textContent = 'Drag the line. Both photos were taken from the same spot.';
    }
    set(pos);
    if (!reduced && global.IntersectionObserver && !doc.hidden) {
      set(0);
      var io = new IntersectionObserver(function (l) {
        if (!l[0].isIntersecting) return;
        io.disconnect();
        if (!touched) glide(0, 62, 1100);
      }, { threshold: .4 });
      io.observe(stage);
    }
    var down = null;
    function at(e) { var r = stage.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; }
    stage.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      down = { x: e.clientX, y: e.clientY, drag: false };
    });
    stage.addEventListener('pointermove', function (e) {
      if (!down) return;
      if (!down.drag) {
        if (Math.abs(e.clientX - down.x) < 6) return;
        down.drag = true; touched = true; cancelAnimationFrame(raf);
        try { stage.setPointerCapture(e.pointerId); } catch (x) {}
      }
      set(at(e));
    });
    stage.addEventListener('pointerup', function (e) {
      if (down && !down.drag && Math.abs(e.clientY - down.y) < 6) { touched = true; glide(pos, at(e), 220); }
      down = null;
    });
    stage.addEventListener('pointercancel', function () { down = null; });
    input.addEventListener('keydown', function (e) {
      var step = { ArrowLeft: -2, ArrowDown: -2, ArrowRight: 2, ArrowUp: 2, PageDown: -10, PageUp: 10, Home: -100, End: 100 }[e.key];
      if (step === undefined) return;
      e.preventDefault(); touched = true; cancelAnimationFrame(raf); set(pos + step);
    });
    input.addEventListener('input', function () { touched = true; set(+input.value); });
    $$('[data-pos]', fig).forEach(function (b) {
      b.addEventListener('click', function () { touched = true; glide(pos, +b.getAttribute('data-pos'), 220); });
    });
  }

  /* ---------- dimension lines draw once ---------- */
  var dimIO = !reduced && global.IntersectionObserver ? new IntersectionObserver(function (list) {
    var i = 0;
    list.forEach(function (e) {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      e.target.style.setProperty('--delay', (i++ * 80) + 'ms');
      e.target.classList.add('is-drawn');
      dimIO.unobserve(e.target);
    });
  }, { threshold: .3 }) : null;
  function drawAll() { $$('.dim').forEach(function (d) { d.classList.add('is-drawn'); }); }
  function watchDims() {
    if (!dimIO || doc.hidden) return drawAll();
    $$('.dim:not(.is-drawn)').forEach(function (d) { dimIO.observe(d); });
  }
  doc.addEventListener('visibilitychange', function () { if (doc.hidden) drawAll(); });
  global.addEventListener('beforeprint', drawAll);

  /* ---------- menu ---------- */
  function menu() {
    var d = $('#menu'), o = $('[data-menu-open]');
    if (!d || !o || !d.showModal) return;
    o.addEventListener('click', function () { d.showModal(); o.setAttribute('aria-expanded', 'true'); });
    $('[data-menu-close]', d).addEventListener('click', function () { d.close(); });
    d.addEventListener('close', function () { o.setAttribute('aria-expanded', 'false'); });
    d.addEventListener('click', function (e) { if (e.target.closest('a')) d.close(); });
    matchMedia('(min-width:1100px)').addEventListener('change', function (m) { if (m.matches && d.open) d.close(); });
  }

  /* ---------- quote form: everything stays in the page ---------- */
  function quote() {
    var form = $('#quote');
    if (!form) return;
    var kind = /[?&]kind=([a-z]+)/.exec(location.search), option = kind && form.querySelector('option[data-k="' + kind[1] + '"]');
    if (option) option.selected = true;
    var files = [], list = $('#thumbs'), count = $('#photocount'), picker = $('#f-photos'), photoMsg = $('#photomsg');
    var done = $('#done'), summary = $('#summary');
    function drawThumbs() {
      list.textContent = '';
      files.forEach(function (f, i) {
        var li = doc.createElement('li'), im = doc.createElement('img'), b = doc.createElement('button');
        im.src = f.url; im.alt = f.name;
        b.type = 'button'; b.textContent = 'Remove'; b.setAttribute('aria-label', 'Remove ' + f.name);
        b.addEventListener('click', function () { URL.revokeObjectURL(f.url); files.splice(i, 1); photoMsg.textContent = ''; drawThumbs(); picker.focus(); });
        li.append(im, b); list.append(li);
      });
      count.textContent = files.length === 0 ? '' : files.length === 1 ? '1 photo chosen' : files.length + ' photos chosen';
    }
    picker.addEventListener('change', function () {
      var msg = [];
      Array.prototype.forEach.call(picker.files, function (f) {
        if (!/^image\//.test(f.type)) { msg[0] = picker.getAttribute('data-notimage'); return; }
        if (files.length >= 6) { msg[1] = picker.getAttribute('data-toomany'); return; }
        files.push({ name: f.name, url: URL.createObjectURL(f) });
      });
      picker.value = '';
      photoMsg.textContent = msg.filter(Boolean).join(' ');
      drawThumbs();
    });
    function control(id) { return form.querySelector('#f-' + id); }
    function bad(el) {
      var v = el.value.trim();
      if (el.required && !v) return true;
      if (el.type === 'tel') return !/^\d{7,12}$/.test(v.replace(/[\s()+\-]/g, ''));
      if (el.type === 'email') return !!v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      return false;
    }
    var fields = ['name', 'phone', 'email', 'where', 'job'].map(control), tried = false;
    function flag(el) {
      var wrong = bad(el), msg = $('#e-' + el.id.slice(2));
      el.closest('.field').classList.toggle('is-bad', wrong);
      if (wrong) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
      msg.hidden = !wrong;
      var ids = [el.getAttribute('data-hint'), wrong ? msg.id : ''].filter(Boolean).join(' ');
      if (ids) el.setAttribute('aria-describedby', ids); else el.removeAttribute('aria-describedby');
      return wrong;
    }
    function sum(n) {
      summary.textContent = !n ? '' : n === 1 ? 'One thing needs fixing before this can go.' : n + ' things need fixing before this can go.';
    }
    form.addEventListener('input', function (e) {
      if (tried && fields.indexOf(e.target) > -1) { flag(e.target); sum(fields.filter(bad).length); }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      tried = true;
      var wrong = fields.filter(flag);
      sum(wrong.length);
      if (wrong.length) { wrong[0].focus(); return; }
      var first = control('name').value.trim().split(/\s+/)[0], n = files.length;
      $('#done-h').textContent = 'Got it, ' + first + '.';
      $('#done-h').style.setProperty('--n', Math.max(7, first.length + 1));
      $('#done-p').textContent = 'If this were a real site, Jo would ring you on ' + callback() + ', and Tama would already have read this' +
        (n === 0 ? '.' : n === 1 ? ' and looked at your photo.' : ' and looked at your ' + n + ' photos.');
      var dl = $('#done-list'); dl.textContent = '';
      var when = form.querySelector('input[name="when"]:checked');
      [['Your name', control('name').value], ['Phone', control('phone').value], ['Email', control('email').value], ['Street and suburb', control('where').value],
        ['What kind of job', control('kind').value], ['When you’d like it done', when ? when.value : ''], ['The job', control('job').value]].forEach(function (r) {
        if (!r[1].trim()) return;
        var row = doc.createElement('div'), t = doc.createElement('dt'), v = doc.createElement('dd');
        t.textContent = r[0]; v.textContent = r[1]; t.className = 'fig'; row.append(t, v); dl.append(row);
      });
      var th = $('#done-thumbs'); th.textContent = '';
      files.forEach(function (f) { var li = doc.createElement('li'), im = doc.createElement('img'); im.src = f.url; im.alt = f.name; li.append(im); th.append(li); });
      form.hidden = true; done.hidden = false;
      $('#done-h').focus({ preventScroll: true });
      done.scrollIntoView({ block: 'start' });
    });
    $('[data-again]').addEventListener('click', function () {
      files.forEach(function (f) { URL.revokeObjectURL(f.url); });
      files = []; tried = false; form.reset(); drawThumbs(); photoMsg.textContent = ''; sum(0);
      fields.forEach(function (el) { el.closest('.field').classList.remove('is-bad'); el.removeAttribute('aria-invalid'); $('#e-' + el.id.slice(2)).hidden = true; });
      done.hidden = true; form.hidden = false; control('name').focus();
    });
  }

  /* phones: the quote button follows you once the first one has scrolled away */
  function dock() {
    var bar = $('.dock'), first = $('[data-first-action]');
    if (!bar || !first || !global.IntersectionObserver) return;
    bar.classList.add('is-away');
    new IntersectionObserver(function (l) { bar.classList.toggle('is-away', l[0].isIntersecting || l[0].boundingClientRect.top > 0); }).observe(first);
  }

  function refresh() { renderSetup(); dates(); suggested(); }
  refresh();
  $$('.trace').forEach(setupTrace);
  watchDims();
  menu();
  quote();
  dock();
  doc.addEventListener('tio:change', refresh);
  function refit() { var h = $('[data-headline]'); if (h) fit(h); }
  var rz;
  global.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(refit, 120); });
  if (doc.fonts) { doc.fonts.ready.then(refit); doc.fonts.addEventListener('loadingdone', refit); }
})(typeof window !== 'undefined' ? window : this);
