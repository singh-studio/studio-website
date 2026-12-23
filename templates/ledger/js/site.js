/* Ledger. 1 data and money, 2 the estimate, 3 tax dates and office hours, 4 page behaviour.
   Sections 1 to 3 are pure and are tested in Node (test/). */
(function (global) {
  'use strict';

  /* ================= 1. money ================= */
  function money(n) {
    var whole = Math.floor(Math.abs(n)), cents = Math.round((Math.abs(n) - whole) * 100);
    var s = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (n < 0 ? '-$' : '$') + s + (cents ? '.' + (cents < 10 ? '0' : '') + cents : '');
  }

  /* ================= 2. the estimate ================= */
  function option(line, key) { return line.options.filter(function (o) { return o.key === key; })[0]; }
  function lower(s) { return s.charAt(0).toLowerCase() + s.slice(1); }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }

  function estimate(est, answers) {
    var rows = [], lines = {};
    est.lines.forEach(function (l) { lines[l.key] = l; });
    est.lines.forEach(function (l) {
      var v = answers[l.key];
      if (l.key === 'structure') {
        var s = option(l, v); if (!s) return;
        var t = lines.turnover && option(lines.turnover, answers.turnover);
        var add = t ? t.amount : 0;
        rows.push({ key: l.key, what: l.particulars + ', ' + lower(s.label), how: s.label + ' ' + money(s.amount) + (add ? ' + turnover band ' + money(add) : ''), amount: s.amount + add });
      } else if (l.key === 'turnover') {
        return;
      } else if (l.key === 'gst') {
        var g = option(l, v); if (!g || !g.qty) return;
        rows.push({ key: l.key, what: l.particulars + ', ' + lower(g.label), how: g.qty + ' returns × ' + money(l.rate), amount: g.qty * l.rate });
      } else if (l.type === 'runs') {
        var heads = answers[l.heads.key] || 0, f = option(l.frequency, answers[l.frequency.key]);
        if (!heads || !f) return;
        rows.push({ key: l.key, what: l.particulars + ', ' + plural(heads, 'person', 'people') + ' paid ' + lower(f.label), how: f.runs + ' runs × (' + money(l.base) + ' + ' + plural(heads, 'person', 'people') + ' × ' + money(l.perHead) + ')', amount: f.runs * (l.base + heads * l.perHead) });
      } else if (l.type === 'choice') {
        var o = option(l, v); if (!o || !o.amount) return;
        rows.push({ key: l.key, what: l.particulars, how: o.label, amount: o.amount });
      } else if (l.key === 'bookkeeping') {
        if (!v) return;
        rows.push({ key: l.key, what: l.particulars, how: l.qty + ' months × ' + money(l.rate), amount: l.qty * l.rate });
      } else {
        var n = Number(v) || 0; if (!n) return;
        var how = l.key === 'meetings' ? plural(n, 'meeting', 'meetings') + ' × 1.5 hours × $220' : l.key === 'hours' ? plural(n, 'hour', 'hours') + ' × ' + money(l.rate) : '';
        rows.push({ key: l.key, what: l.particulars, how: how, amount: n * l.rate });
      }
    });
    var total = rows.reduce(function (a, r) { return a + r.amount; }, 0);
    var gst = Math.round(total * 15) / 100;
    return { rows: rows, total: total, month: Math.round(total / 12), gst: gst, withGst: Math.round((total + gst) * 100) / 100 };
  }

  function sheetText(est, e) {
    var out = e.rows.map(function (r) { return r.what + (r.how ? ' (' + r.how + ')' : '') + ': ' + money(r.amount); });
    out.push((est.totalLabel || 'Estimate for the year') + ', before GST: ' + money(e.total));
    if (!est.noMonthly) out.push('A month: ' + money(e.month));
    out.push('GST at 15%: ' + money(e.gst) + ', which makes ' + money(e.withGst));
    return out.join('\n');
  }

  /* ================= 3. dates: every date is a UTC midnight number, so the visitor's timezone never moves it ================= */
  var DAY = 86400000;
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function utc(y, m, d) { return Date.UTC(y, m - 1, d); }
  function parts(t) { var d = new Date(t); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), w: d.getUTCDay() }; }
  function iso(t) { return new Date(t).toISOString().slice(0, 10); }
  function weekend(t) { var w = parts(t).w; return w === 0 || w === 6; }
  function nthMonday(y, m, n) { var first = utc(y, m, 1); return first + (((8 - parts(first).w) % 7) + 7 * (n - 1)) * DAY; }
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
    var h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    var n = h + l - 7 * m + 114;
    return utc(y, Math.floor(n / 31), (n % 31) + 1);
  }
  /* national public holidays for a year, as observed */
  function holidays(y, matariki) {
    var set = {};
    function add(t) { set[t] = true; }
    function monday(fixed) {
      var late = [];
      fixed.forEach(function (t) { if (weekend(t)) late.push(t); else add(t); });
      late.forEach(function (t) { do { t += DAY; } while (weekend(t) || set[t] || fixed.indexOf(t) > -1); add(t); });
    }
    monday([utc(y, 1, 1), utc(y, 1, 2)]);
    monday([utc(y, 2, 6)]);
    add(easter(y) - 2 * DAY); add(easter(y) + DAY);
    monday([utc(y, 4, 25)]);
    add(nthMonday(y, 6, 1));
    if (matariki && matariki[y]) add(utc(y, +matariki[y].slice(0, 2), +matariki[y].slice(3)));
    add(nthMonday(y, 10, 4));
    monday([utc(y, 12, 25), utc(y, 12, 26)]);
    return set;
  }
  function working(t, matariki) { return !weekend(t) && !holidays(parts(t).y, matariki)[t]; }
  function roll(t, matariki) { while (!working(t, matariki)) t += DAY; return t; }

  function short(t) { var p = parts(t); return WEEKDAYS[p.w].slice(0, 3) + ' ' + p.d + ' ' + MONTHS[p.m - 1].slice(0, 3) + ' ' + p.y; }
  function dayMonth(t) { var p = parts(t); return p.d + ' ' + MONTHS[p.m - 1]; }

  /* every date of one tax year's worth of rules that falls due in calendar year y */
  function dueIn(y, rules, matariki) {
    var out = [];
    function rule(k) { return rules.filter(function (r) { return r.key === k; })[0]; }
    function push(k, raw, label, extra) {
      var r = rule(k), t = roll(raw, matariki), item = { key: k, raw: raw, due: t, label: label(r.label), appliesTo: r.appliesTo };
      for (var x in extra) item[x] = extra[x];
      out.push(item);
    }
    for (var m = 1; m <= 12; m++) {
      /* the period that ended last month (December of last year for January) */
      var endY = m === 1 ? y - 1 : y, endM = m === 1 ? 12 : m - 1;
      var end = utc(endY, endM + 1, 1) - DAY;
      var raw = null;
      if (endM === 3) raw = utc(endY, 5, 7);
      else if (endM === 11) raw = utc(endY + 1, 1, 15);
      else raw = utc(y, m, 28);
      /* the two exceptions fall due a month later than usual */
      if (parts(raw).y === y) push('gst', raw, function (l) { return l.replace('{period end}', dayMonth(end)); }, { periodMonth: endM });
      push('paye', utc(y, m, 20), function (l) { return l.replace('{previous month}', MONTHS[endM - 1]); });
    }
    /* the period to 30 November of the year before lands in this January */
    push('gst', utc(y, 1, 15), function (l) { return l.replace('{period end}', '30 November'); }, { periodMonth: 11 });
    var fixed = { prov1: [8, 28], prov2: [1, 15], prov3: [5, 7], terminal: [2, 7], terminalExt: [4, 7], 'return': [7, 7], returnExt: [3, 31] };
    Object.keys(fixed).forEach(function (k) {
      push(k, utc(y, fixed[k][0], fixed[k][1]), function (l) { return l.replace('{previous year}', y - 1); });
    });
    return out;
  }

  function applies(item, f) {
    if (item.key === 'gst') return !!f.gst && (f.period === 'monthly' || (f.period === 'odd') === (item.periodMonth % 2 === 1));
    if (item.key === 'paye') return !!f.paye;
    if (/^prov/.test(item.key)) return !!f.prov;
    if (item.key === 'terminal' || item.key === 'return') return !f.agent;
    if (item.key === 'terminalExt' || item.key === 'returnExt') return !!f.agent;
    return true;
  }
  var DEFAULTS = { gst: true, period: 'odd', paye: true, prov: true, agent: false };

  /* dates that apply, from `from` up to but not including `to`, in order */
  function taxDates(from, to, filters, rules, matariki) {
    var out = [];
    for (var y = parts(from).y - 1; y <= parts(to).y; y++) out = out.concat(dueIn(y, rules, matariki));
    var order = rules.map(function (r) { return r.key; });
    return out.filter(function (i) { return i.due >= from && i.due < to && applies(i, filters); })
      .sort(function (a, b) { return a.due - b.due || order.indexOf(a.key) - order.indexOf(b.key); });
  }

  /* the office: closed weekends, public holidays, Wellington Anniversary Day and 24 December to the second Monday of January */
  function reopens(y) { return nthMonday(y, 1, 2); }
  function anniversary(y) { var t = utc(y, 1, 22), w = parts(t).w; return t + ([1, 0, -1, -2, -3, 3, 2][w]) * DAY; }
  function summer(t) { var p = parts(t); return (p.m === 12 && p.d >= 24) || (p.m === 1 && t < reopens(p.y)); }
  function officeDay(t, matariki) { return working(t, matariki) && !summer(t) && t !== anniversary(parts(t).y); }
  function officeLine(today, minutes, cfg) {
    var lines = cfg.officeLine, m = cfg.matariki;
    var from = 8 * 60 + 30, to = 17 * 60;
    if (officeDay(today, m) && minutes >= from && minutes < to) return lines.open;
    var next = officeDay(today, m) && minutes < from ? today : today + DAY;
    while (!officeDay(next, m)) next += DAY;
    for (var t = today; t < next; t += DAY) {
      if (summer(t)) return lines.summerBreak.replace('{weekday date month}', WEEKDAYS[parts(next).w] + ' ' + dayMonth(next));
    }
    return lines.closed.replace('{next open day}', WEEKDAYS[parts(next).w]);
  }

  /* now, in New Zealand */
  function nzNow(date) {
    var o = {};
    new Intl.DateTimeFormat('en-NZ', { timeZone: 'Pacific/Auckland', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
      .formatToParts(date || new Date()).forEach(function (p) { o[p.type] = +p.value; });
    return { today: utc(o.year, o.month, o.day), minutes: o.hour * 60 + o.minute };
  }

  var api = { money: money, estimate: estimate, sheetText: sheetText, holidays: holidays, roll: roll, taxDates: taxDates, officeLine: officeLine, nzNow: nzNow, short: short, utc: utc, DEFAULTS: DEFAULTS };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  /* ================= 4. page ================= */
  var doc = document, html = doc.documentElement;
  var dataEl = doc.getElementById('cc-data');
  var D = dataEl ? JSON.parse(dataEl.textContent) : null;
  var TIO = global.TIO || { apply: function () {}, value: function (k) { return k === 'setup' ? 'accountant' : ''; } };
  var root = doc.querySelector('[data-root]').getAttribute('data-root');
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function get(k) { try { return JSON.parse(sessionStorage.getItem('cc:' + k)); } catch (e) { return null; } }
  function put(k, v) { try { if (v == null) sessionStorage.removeItem('cc:' + k); else sessionStorage.setItem('cc:' + k, JSON.stringify(v)); } catch (e) {} }

  /* the ampersand in the wordmark is italic; done here so a client's name works too */
  function ampersand() {
    $$('.wordmark [data-t="name"]').forEach(function (el) {
      if (el.querySelector('i')) return;
      el.innerHTML = esc(el.textContent).replace('&amp;', '<i>&amp;</i>');
    });
  }
  function setupKey() { return TIO.value('setup') || 'accountant'; }
  function markSetup() { html.setAttribute('data-setup', setupKey()); }
  markSetup(); ampersand();

  /* ---- menu ---- */
  var menu = $('#menu'), opener = $('[data-menu-open]');
  if (menu && opener && menu.showModal) {
    opener.addEventListener('click', function () { menu.showModal(); opener.setAttribute('aria-expanded', 'true'); });
    $('[data-menu-close]', menu).addEventListener('click', function () { menu.close(); });
    menu.addEventListener('close', function () { opener.setAttribute('aria-expanded', 'false'); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a[href*="#"]')) menu.close(); });
  }

  /* ---- the dock on phones steps aside while a main button is already on screen ---- */
  var dock = $('.dock');
  if (dock && global.IntersectionObserver) {
    var seen = new Set();
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
      dock.classList.toggle('is-off', seen.size > 0);
    });
    dock.classList.add('is-off');
    var ctas = $$('[data-cta]');
    if (ctas.length) ctas.forEach(function (c) { io.observe(c); }); else dock.classList.remove('is-off');
  }

  /* ---- office line ---- */
  var now = nzNow();
  if (D) $$('[data-office]').forEach(function (el) { el.textContent = officeLine(now.today, now.minutes, D); el.hidden = false; });

  /* ---- tax dates ---- */
  function yearOn(t) { var p = parts(t); return utc(p.y + 1, p.m, p.d); }
  function byDay(items) {
    var days = [];
    items.forEach(function (i) {
      var last = days[days.length - 1];
      if (last && last.due === i.due) last.items.push(i); else days.push({ due: i.due, items: [i] });
    });
    return days;
  }
  function moved(i) { return i.due === i.raw ? '' : '<span class="moved">moved from ' + WEEKDAYS[parts(i.raw).w] + ' ' + dayMonth(i.raw) + '</span>'; }
  function dayRow(d, extra) {
    var p = parts(d.due);
    return '<li class="day cols' + (extra || '') + '"><p class="c-date"><time datetime="' + iso(d.due) + '"><b>' + p.d + ' ' + MONTHS[p.m - 1].slice(0, 3) + '</b> <span>' + WEEKDAYS[p.w] + '</span></time></p><ul class="day-items">' +
      d.items.map(function (i) { return '<li><p class="c-part">' + esc(i.label) + moved(i) + '</p><p class="c-amount">' + esc(i.appliesTo) + '</p></li>'; }).join('') + '</ul></li>';
  }
  if (D) {
    var next = byDay(taxDates(now.today, yearOn(now.today), DEFAULTS, D.rules, D.matariki));
    var slip = $('[data-slip]');
    if (slip && next.length) {
      var p0 = parts(next[0].due);
      slip.innerHTML = '<span class="slip-date">' + WEEKDAYS[p0.w] + ' ' + dayMonth(next[0].due) + '</span>' + next[0].items.map(function (i) { return '<span class="slip-what">' + esc(i.label) + '</span>'; }).join('');
    }
    var four = $('[data-next-four]');
    if (four) four.innerHTML = next.slice(0, 4).map(function (d) { return dayRow(d); }).join('');
  }

  var list = $('[data-datelist]');
  if (list && D) {
    var form = $('[data-filters]');
    var shown = [];
    var drawDates = function () {
      var f = { gst: form.gst.checked, period: (form.querySelector('[name="period"]:checked') || {}).value, paye: form.paye.checked, prov: form.prov.checked, agent: form.agent.checked };
      $('[data-periods]', form).disabled = !f.gst;
      var t = parts(now.today), start = utc(t.y, t.m, 1);
      shown = taxDates(start, yearOn(now.today), f, D.rules, D.matariki);
      var out = '', month = '', marked = false;
      var today = '<li class="today"><span>Today, ' + dayMonth(now.today) + '</span></li>';
      byDay(shown).forEach(function (d) {
        var p = parts(d.due), h = MONTHS[p.m - 1] + ' ' + p.y;
        if (!marked && d.due >= now.today) { out += today; marked = true; }
        if (h !== month) { out += '<li class="month"><h2>' + h + '</h2></li>'; month = h; }
        out += dayRow(d, d.due < now.today ? ' past' : '');
      });
      list.innerHTML = shown.length ? out : '<li class="empty cols"><p class="c-part">Nothing applies with those boxes ticked.</p></li>';
    };
    form.hidden = false;
    form.addEventListener('change', drawDates);
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    var icsBtn = $('[data-ics]');
    icsBtn.hidden = false;
    icsBtn.addEventListener('click', function () {
      var stamp = new Date().toISOString().replace(/[-:]|\.\d{3}/g, '');
      var text = function (s) { return String(s).replace(/([\\;,])/g, '\\$1'); };
      var d8 = function (t) { return iso(t).replace(/-/g, ''); };
      var ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Tax dates//EN'];
      shown.filter(function (i) { return i.due >= now.today; }).forEach(function (i) {
        ics.push('BEGIN:VEVENT', 'UID:' + i.key + '-' + d8(i.due) + '@example', 'DTSTAMP:' + stamp, 'DTSTART;VALUE=DATE:' + d8(i.due), 'DTEND;VALUE=DATE:' + d8(i.due + DAY), 'SUMMARY:' + text(i.label), 'DESCRIPTION:' + text(i.appliesTo + '. ' + D.flag).replace('..', '.'), 'END:VEVENT');
      });
      ics.push('END:VCALENDAR', '');
      var a = doc.createElement('a');
      a.href = URL.createObjectURL(new Blob([ics.join('\r\n')], { type: 'text/calendar' }));
      a.download = 'tax-dates.ics';
      doc.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });
    drawDates();
  }

  /* ---- the estimator ---- */
  function sheetRows(est, e) {
    if (!e.rows.length) return '<tbody><tr><td colspan="2">Nothing chosen yet. Answer a question and the first line appears.</td></tr></tbody>';
    var label = est.totalLabel ? est.totalLabel + ', before GST' : 'Estimate for the year, before GST';
    var body = e.rows.map(function (r) {
      return '<tr data-row="' + r.key + '"><th scope="row">' + esc(r.what) + (r.how ? '<em>' + esc(r.how) + '</em>' : '') + '</th><td>' + money(r.amount) + '</td></tr>';
    }).join('');
    var foot = '<tr class="sum"><th scope="row">' + esc(label) + '</th><td data-total>' + money(e.total) + '</td></tr>';
    if (!est.noMonthly) foot += '<tr><th scope="row"><em>' + money(e.total) + ' ÷ 12</em></th><td>' + money(e.month) + ' a month</td></tr>';
    foot += '<tr><th scope="row"><em>GST at 15%</em></th><td>' + money(e.gst) + ', which makes ' + money(e.withGst) + '</td></tr>';
    return '<tbody>' + body + '</tbody><tfoot>' + foot + '</tfoot>';
  }
  function sheetTable(est, e, caption) {
    return '<table class="sheet-table"><caption class="sr">' + esc(caption) + '</caption><thead><tr><th scope="col">Particulars</th><th scope="col">Amount</th></tr></thead>' + sheetRows(est, e) + '</table>';
  }

  var calc = $('[data-estimate]');
  if (calc && D) {
    var key = null, est, answers, sayTimer;
    var qWrap = $('[data-questions]', calc), body = $('[data-sheet]', calc), live = $('[data-live]', calc), bar = $('[data-bar]', calc);
    var radios = function (name, options, value, q) {
      return '<fieldset class="q"><legend>' + esc(q) + '</legend><div class="opts">' + options.map(function (o) {
        return '<label class="opt"><input type="radio" name="' + name + '" value="' + o.key + '"' + (String(o.key) === String(value) ? ' checked' : '') + '><span>' + esc(o.label) + '</span></label>';
      }).join('') + '</div></fieldset>';
    };
    var stepper = function (name, label, min, max, value) {
      return '<div class="stepper"><label for="e-' + name + '">' + esc(label) + '</label><div class="steps"><button type="button" data-step="-1" data-for="' + name + '" aria-label="Fewer: ' + esc(label) + '">−</button>' +
        '<input id="e-' + name + '" name="' + name + '" type="number" inputmode="numeric" min="' + min + '" max="' + max + '" value="' + value + '"><button type="button" data-step="1" data-for="' + name + '" aria-label="More: ' + esc(label) + '">+</button></div></div>';
    };
    var yesno = [{ key: 'yes', label: 'Yes' }, { key: 'no', label: 'No' }];
    var questions = function () {
      return est.lines.map(function (l) {
        var v = answers[l.key], over = l.over ? '<p class="over small">' + esc(l.over) + '</p>' : '';
        if (l.type === 'choice') return radios(l.key, l.options, v, l.question).replace('</fieldset>', over + '</fieldset>');
        if (l.type === 'runs') return '<fieldset class="q"><legend>' + esc(l.question) + '</legend>' + stepper(l.heads.key, l.heads.label, l.heads.min, l.heads.max, answers[l.heads.key] || 0) +
          '<div class="opts" role="group" aria-label="How often">' + l.frequency.options.map(function (o) { return '<label class="opt"><input type="radio" name="' + l.frequency.key + '" value="' + o.key + '"' + (o.key === answers[l.frequency.key] ? ' checked' : '') + '><span>' + esc(o.label) + '</span></label>'; }).join('') + '</div>' + over + '</fieldset>';
        if (l.control === 'yes or no') return radios(l.key, yesno, v ? 'yes' : 'no', l.question);
        var max = +(/to (\d+)/.exec(l.control || '') || [0, 10])[1];
        return '<fieldset class="q"><legend>' + esc(l.question) + '</legend>' + stepper(l.key, l.key === 'hours' ? 'Hours' : 'Meetings', 0, max, v || 0) + '</fieldset>';
      }).join('');
    };
    var read = function () {
      est.lines.forEach(function (l) {
        var names = l.type === 'runs' ? [l.heads.key, l.frequency.key] : [l.key];
        names.forEach(function (n) {
          var el = qWrap.querySelector('[name="' + n + '"]');
          if (!el) return;
          if (el.type === 'number') { answers[n] = Math.max(+el.min, Math.min(+el.max, Math.round(+el.value) || 0)); return; }
          var c = qWrap.querySelector('[name="' + n + '"]:checked');
          if (!c) return;
          if (l.control === 'yes or no') answers[n] = l.key === 'bookkeeping' ? c.value === 'yes' : c.value === 'yes' ? 1 : 0;
          else answers[n] = /^\d+$/.test(c.value) ? +c.value : c.value;
        });
      });
    };
    var draw = function (say) {
      var e = estimate(est, answers);
      var before = {};
      $$('[data-row]', body).forEach(function (r) { before[r.getAttribute('data-row')] = r.lastElementChild.textContent; });
      var had = body.firstChild != null;
      body.innerHTML = sheetTable(est, e, est.heading);
      if (had) $$('[data-row]', body).forEach(function (r) {
        var k = r.getAttribute('data-row');
        if (!(k in before)) r.classList.add('posted'); else if (before[k] !== r.lastElementChild.textContent) r.lastElementChild.classList.add('faded');
      });
      var per = est.noMonthly ? '' : ' a year';
      bar.textContent = (est.totalLabel ? est.totalLabel + ': ' : 'Estimate so far: ') + money(e.total) + per;
      $('[data-carry]', calc).disabled = !e.rows.length;
      put('answers', { key: key, answers: answers });
      if (say) {
        clearTimeout(sayTimer);
        sayTimer = setTimeout(function () {
          live.textContent = est.noMonthly ? est.totalLabel + ' ' + money(e.total) + ', before GST.' : 'Estimate ' + money(e.total) + ' a year, ' + money(e.month) + ' a month, before GST.';
        }, 400);
      }
    };
    var load = function (k, preset) {
      key = D.estimators[k] ? k : 'accountant';
      est = D.estimators[key];
      var saved = get('answers');
      answers = JSON.parse(JSON.stringify(preset || (saved && saved.key === key ? saved.answers : est['default'])));
      $('[data-e-heading]', calc).textContent = est.heading;
      $('[data-e-intro]', calc).textContent = est.intro;
      $('[data-e-note]', calc).textContent = est.footnote || 'This is an estimate based on our standard fees. The figure in your letter may differ if the work does, and we’ll explain why.';
      qWrap.innerHTML = questions();
      body.innerHTML = '';
      draw(false);
    };
    var q = new URLSearchParams(location.search).get('e');
    var ex = { builder: 0, cafe: 1, dental: 2 }[q];
    if (ex != null) load(setupKey(), setupKey() === 'accountant' ? D.examples[ex].settings : null);
    else load(setupKey());
    html.classList.add('calc-on');
    qWrap.addEventListener('change', function () { read(); $$('input[type="number"]', qWrap).forEach(function (i) { i.value = answers[i.name]; }); draw(true); });
    qWrap.addEventListener('input', function (e) { if (e.target.type === 'number' && e.target.value !== '') { read(); draw(true); } });
    qWrap.addEventListener('click', function (e) {
      var b = e.target.closest('[data-step]');
      if (!b) return;
      var i = qWrap.querySelector('[name="' + b.getAttribute('data-for') + '"]');
      i.value = Math.max(+i.min, Math.min(+i.max, (+i.value || 0) + +b.getAttribute('data-step')));
      read(); draw(true);
    });
    $('[data-reset]', calc).addEventListener('click', function () { put('answers', null); load(key, D.estimators[key]['default']); draw(true); });
    $('[data-carry]', calc).addEventListener('click', function () {
      var e = estimate(est, answers);
      put('carried', { key: key, made: iso(nzNow().today), rows: e.rows, total: e.total, text: sheetText(est, e), e: e });
      location.href = root + 'contact/';
    });
    doc.addEventListener('tio:change', function () { if (setupKey() !== key) load(setupKey()); });
  }

  /* ---- contact ---- */
  var cform = $('[data-enquiry]');
  if (cform && D) {
    var carried = null;
    var box = $('[data-carried]');
    var showCarried = function () {
      var c = get('carried');
      /* an estimate made under another setup does not belong on this page */
      carried = c && c.key === setupKey() ? c : null;
      cform.elements.estimate.value = carried ? carried.text : '';
      if (!carried) {
        box.innerHTML = '<p>No estimate yet. You can <a href="' + root + './#estimate">work one out first</a>, or just write to us.</p>';
        return;
      }
      var t = Date.parse(carried.made), p = parts(t);
      box.innerHTML = '<div class="paper-sheet">' + '<p class="small">Estimate made ' + p.d + ' ' + MONTHS[p.m - 1] + ' ' + p.y + '</p>' + sheetTable(D.estimators[carried.key], carried.e, 'Your estimate') +
        '<p class="sheet-links"><a class="textbtn" href="' + root + './#estimate">Change it</a><button type="button" class="textbtn" data-remove>Remove</button></p></div>';
      $('[data-remove]', box).addEventListener('click', function () { put('carried', null); showCarried(); cform.elements.name.focus(); });
    };
    showCarried();
    doc.addEventListener('tio:change', showCarried);
    cform.setAttribute('novalidate', '');
    var invalid = function (f) {
      var el = cform.elements[f];
      if (f === 'where') return !cform.querySelector('[name="where"]:checked');
      if (f === 'email') return !/^\s*[^\s@]+@[^\s@]+\.[^\s@]+\s*$/.test(el.value);
      return !el.value.trim();
    };
    var check = function (f) {
      var bad = invalid(f), msg = $('#err-' + f);
      msg.hidden = !bad;
      $$('[name="' + f + '"]', cform).forEach(function (el) {
        el.setAttribute('aria-invalid', String(bad));
        if (bad) el.setAttribute('aria-describedby', 'err-' + f); else el.removeAttribute('aria-describedby');
      });
      return bad;
    };
    var required = ['name', 'email', 'where'];
    cform.addEventListener('input', function (e) { if (e.target.getAttribute('aria-invalid') === 'true') check(e.target.name); });
    cform.addEventListener('change', function (e) { if (e.target.getAttribute('aria-invalid') === 'true') check(e.target.name); });
    cform.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var bad = required.filter(check);
      if (bad.length) { cform.querySelector('[name="' + bad[0] + '"]').focus(); return; }
      var done = $('[data-done]'), c = D.confirmation, acct = setupKey() === 'accountant';
      var first = cform.elements.name.value.trim().split(/\s+/)[0];
      var text = acct ? c.body : 'We’ll reply within one working day with two or three times for a first meeting.' + (setupKey() === 'adviser' ? ' It’s free and takes about an hour.' : '');
      var extra = carried ? (acct ? c.withEstimate : c.withEstimate.replace(' a year', '')).replace('{total}', money(carried.total)) : '';
      done.innerHTML = '<h2 tabindex="-1">' + esc(c.heading.replace('{first name}', first).replace(/'/g, '’')) + '</h2><p class="lead">' + esc(text.replace(/'/g, '’')) + '</p>' +
        (extra ? '<p>' + esc(extra.replace(/'/g, '’')) + '</p>' : '') + '<p>' + esc(c.demo) + '</p><p><button type="button" class="textbtn" data-again>' + esc(c.again) + '</button></p>';
      cform.hidden = true; done.hidden = false;
      $('h2', done).focus();
      $('[data-again]', done).addEventListener('click', function () { cform.reset(); showCarried(); done.hidden = true; cform.hidden = false; cform.elements.name.focus(); });
    });
  }

  doc.addEventListener('tio:change', function () { markSetup(); ampersand(); });
})(typeof window !== 'undefined' ? window : this);
