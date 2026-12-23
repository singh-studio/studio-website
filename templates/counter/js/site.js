/* Little Harbour: the clock. Pure functions that take a date; no DOM. Loads before ui.js. */
(function (root) {
  'use strict';

  /* ---- the owner edits these ---- */
  var HOURS = {
    zone: 'Pacific/Auckland',
    week: ['07:00', '15:00'],
    weekend: ['08:00', '14:00'],      /* also public holidays */
    kitchenBefore: 30,
    lunchFrom: '11:00',
    sconesAfter: 30,
    closed: ['12-25', '01-01'],
    holidays: ['2026-12-26', '2026-12-28',
      '2027-01-04', '2027-01-25', '2027-02-08', '2027-03-26', '2027-03-29', '2027-04-26', '2027-06-07', '2027-06-25', '2027-10-25', '2027-12-27', '2027-12-28',
      '2028-01-03', '2028-01-04', '2028-01-24', '2028-02-07', '2028-04-14', '2028-04-17', '2028-04-25', '2028-06-05', '2028-07-14', '2028-10-23', '2028-12-26',
      '2029-01-02']
  };
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function mins(s) { var p = s.split(':'); return +p[0] * 60 + +p[1]; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ---- clock words ---- */
  function bare(m) { var h = Math.floor(m / 60) % 12 || 12; return h + (m % 60 ? '.' + pad(m % 60) : ''); }
  function fmt(m) { return bare(m) + (m % 1440 < 720 ? 'am' : 'pm'); }

  /* ---- dates, as yyyy-mm-dd in New Zealand ---- */
  function nz(date) {
    var parts = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: HOURS.zone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(date).forEach(function (p) { parts[p.type] = p.value; });
    return { iso: parts.year + '-' + parts.month + '-' + parts.day, mins: +parts.hour * 60 + +parts.minute };
  }
  function utc(iso) { var p = iso.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); }
  function addDays(iso, n) { var d = utc(iso); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function dow(iso) { return utc(iso).getUTCDay(); }
  function longDate(iso) { var d = utc(iso); return DAYS[d.getUTCDay()] + ' ' + d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()]; }

  /* The day's ordinary hours, plus whether it is one of the closed days. */
  function day(iso) {
    var w = dow(iso), weekend = w === 0 || w === 6, holiday = HOURS.holidays.indexOf(iso) > -1;
    var short = weekend || holiday, h = short ? HOURS.weekend : HOURS.week;
    return { iso: iso, dow: w, name: DAYS[w], weekend: weekend, holiday: holiday, short: short,
      closed: HOURS.closed.indexOf(iso.slice(5)) > -1,
      open: mins(h[0]), close: mins(h[1]), kitchen: mins(h[1]) - HOURS.kitchenBefore };
  }
  function nextOpen(iso) {
    var n = 1;
    while (day(addDays(iso, n)).closed) n++;
    var d = day(addDays(iso, n));
    return { iso: d.iso, open: d.open, when: n === 1 ? 'tomorrow' : d.name, on: n === 1 ? 'tomorrow' : 'on ' + d.name };
  }

  function partAt(m, d) {
    if (m < d.open) return 'early';
    if (m < mins(HOURS.lunchFrom)) return 'morning';
    if (m < d.kitchen) return 'lunch';
    if (m < d.close) return 'last';
    return 'shut';
  }

  /* Everything the page shows for `date`; `look` is another hour (minutes after midnight) or null. */
  function state(date, look) {
    var now = nz(date), d = day(now.iso), looking = look != null;
    var m = looking ? look : now.mins;
    var part = !looking && d.closed ? 'shut' : partAt(m, d);
    /* after hours, in real time: keep the photo bright and the light on */
    var rest = !looking && (part === 'shut' || part === 'early');
    var f = rest ? 0.35 : Math.min(1, Math.max(0, (m - 360) / 600));
    var light = rest || !((part === 'early' && m < 360) || (part === 'shut' && m > 990));
    return { now: now, d: d, mins: m, looking: looking, part: part, rest: rest, f: Math.round(f * 1000) / 1000, light: light };
  }

  /* The badge: always the real time. */
  function status(date) {
    var now = nz(date), d = day(now.iso);
    if (!d.closed && now.mins >= d.open && now.mins < d.close) return { open: true, closedToday: false, text: 'Open now, till ' + fmt(d.close) };
    if (!d.closed && now.mins < d.open) return { open: false, closedToday: false, text: 'Closed, opens ' + fmt(d.open) + ' today' };
    var n = nextOpen(now.iso);
    return { open: false, closedToday: d.closed, text: (d.closed ? 'Closed today' : 'Closed') + ', opens ' + fmt(n.open) + ' ' + n.when };
  }

  function greeting(s) {
    var d = s.d, n = nextOpen(d.iso), scones = d.open + HOURS.sconesAfter;
    if (!s.looking && d.closed) return 'We’re closed today and back at ' + bare(n.open) + ' ' + n.on + '.';
    if (s.part === 'early') return 'We’re not open yet. Wi’s been in since half past four and the oven’s on.';
    if (s.part === 'morning') return 'Morning. The cheese scones ' + (s.mins < scones ? 'are due out' : 'came out') + ' at ' + bare(scones) + '.';
    if (s.part === 'lunch') return 'The lunch menu’s on and the kitchen’s cooking till ' + bare(d.kitchen) + '.';
    if (s.part === 'last') return 'The kitchen’s closed for the day. There’s still coffee, and whatever’s left in the cabinet, till ' + bare(d.close) + '.';
    return 'We’ve stacked the chairs. Back at ' + bare(n.open) + ' ' + n.on + '.';
  }

  function halfPast(m) {
    var W = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven'];
    return (m % 60 === 30 ? 'half past ' : '') + W[Math.floor(m / 60) % 12];
  }

  function board(s) {
    var d = s.d, n = nextOpen(d.iso);
    if (s.part === 'morning') return { key: 'morning', title: 'On till eleven', line: 'The lunch menu starts at 11.' };
    if (s.part === 'lunch') return { key: 'lunch', title: 'On till ' + halfPast(d.kitchen), line: 'After that it’s the cabinet and coffee till ' + bare(d.close) + '.' };
    if (s.part === 'last') return { key: 'last', title: 'Still in the cabinet, probably', line: 'We don’t hold things back, so ring if you’re driving over for one.' };
    if (s.part === 'early' && !(d.closed && !s.looking)) return { key: 'shut', title: 'First out this morning', line: 'Doors at ' + bare(d.open) + '.' };
    return { key: 'shut', title: 'First out ' + n.on, line: 'Doors at ' + bare(n.open) + '.' };
  }

  function spoken(s) {
    var say = { early: 'We’re not open yet.', morning: 'Morning.', lunch: 'The lunch menu’s on.', last: 'The kitchen’s closed for the day.', shut: 'We’ve stacked the chairs.' };
    var menu = { early: 'not open yet', morning: 'morning menu', lunch: 'lunch menu', last: 'cabinet and coffee', shut: 'closed' };
    return { say: 'Showing ' + fmt(s.mins) + '. ' + say[s.part], valuetext: fmt(s.mins) + ', ' + menu[s.part] };
  }

  /* The day's list is written for a weekday. Shorter days: an hour later from the doors on,
     the lunch menu stays at 11, and anything tied to closing comes an hour earlier. */
  function listTime(label, d) {
    var p = /^(\d+)(?:\.(\d+))?(am|pm)$/.exec(label);
    var m = (+p[1] % 12 + (p[3] === 'pm' ? 12 : 0)) * 60 + +(p[2] || 0);
    if (d.short && m >= mins(HOURS.week[0]) && m !== mins(HOURS.lunchFrom)) m += m >= mins(HOURS.week[1]) - HOURS.kitchenBefore ? -60 : 60;
    return { mins: m, text: fmt(m) };
  }
  function listText(text, d) {
    if (!d.short) return text;
    return text.replace('till three', 'till two').replace('quarter to three', 'quarter to two').replace(/(sees? )eight o(’|')clock/, '$1nine o$2clock');
  }

  /* Order ahead: two clear days, then the next day we are open. */
  function earliestOrder(todayIso) {
    var iso = addDays(todayIso, 3);
    while (day(iso).closed) iso = addDays(iso, 1);
    return iso;
  }
  function slots(from, to) { var out = []; for (var m = from; m <= to; m += 30) out.push(m); return out; }

  var api = { HOURS: HOURS, DAYS: DAYS, bare: bare, fmt: fmt, nz: nz, addDays: addDays, dow: dow, longDate: longDate, day: day, nextOpen: nextOpen, partAt: partAt,
    state: state, status: status, greeting: greeting, board: board, spoken: spoken, listTime: listTime, listText: listText, earliestOrder: earliestOrder, slots: slots };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.CLOCK = api;
})(this);
