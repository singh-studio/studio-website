/* The clock. Pure functions that take a date, all in Pacific/Auckland. No page access, so Node can test them. */
(function (root) {
  'use strict';
  var TZ = 'Pacific/Auckland';
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  /* [open, close] in minutes after midnight, Sunday first. From site.json; tests keep them in step. */
  var HOURS = [[1020, 1230], null, [1020, 1260], [1020, 1260], [1020, 1260], [1020, 1290], [1020, 1290]];
  var CLOSED = { '12-25': 'Christmas Day', '01-01': 'New Year’s Day' };
  var FIRST_PICKUP = 1040, LAST_BEFORE = 15, ROUND = 5, SLOT = 10, GONE_FROM = 1230;
  var GONE_ITEMS = ['half-chicken', 'whole-chicken'];
  var MIN = 60000;

  var fmt = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
  function pad(n, w) { n = String(n); while (n.length < (w || 2)) n = '0' + n; return n; }
  function parts(date) {
    var o = {};
    fmt.formatToParts(date).forEach(function (p) { o[p.type] = p.value; });
    return { ymd: o.year + '-' + o.month + '-' + o.day, min: (+o.hour % 24) * 60 + (+o.minute) };
  }
  function utc(ymd) { var a = ymd.split('-'); return new Date(Date.UTC(+a[0], +a[1] - 1, +a[2])); }
  function dow(ymd) { return utc(ymd).getUTCDay(); }
  function addDays(ymd, n) { var d = utc(ymd); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function dayName(ymd) { return DAYS[dow(ymd)]; }
  function longDate(ymd) { var d = utc(ymd); return dayName(ymd) + ' ' + d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()]; }
  function holiday(ymd) { return CLOSED[ymd.slice(5)] || null; }
  function hoursOn(ymd) {
    var h = HOURS[dow(ymd)];
    return h && !holiday(ymd) ? { open: h[0], close: h[1], last: h[1] - LAST_BEFORE } : null;
  }
  /* first open day after ymd, or on it when includeSelf is set */
  function nextOpen(ymd, includeSelf) {
    var d = includeSelf ? ymd : addDays(ymd, 1);
    while (!hoursOn(d)) d = addDays(d, 1);
    return d;
  }
  function clock(min) {
    var h = Math.floor(min / 60) % 24, m = min % 60;
    return ((h % 12) || 12) + (m ? '.' + pad(m) : '') + (h < 12 ? 'am' : 'pm');
  }
  /* pickup and event times always show minutes: 7.00pm */
  function time(min) {
    var h = Math.floor(min / 60) % 24;
    return ((h % 12) || 12) + '.' + pad(min % 60) + (h < 12 ? 'am' : 'pm');
  }
  function prepMinutes(count, day, min) {
    var base = count >= 9 ? 30 : count >= 5 ? 25 : 20;
    if ((day === 5 || day === 6) && min >= 1080 && min < 1200) base += 10;
    return base;
  }
  function roundUp(min) { return Math.ceil(min / ROUND) * ROUND; }
  function number(min) { return pad(1 + Math.floor((min - 1020) / 4), 3); }

  /* What an order placed at this moment would be. mode: tonight (open), early (before 5), next (another night). */
  function plan(date, count) {
    var p = parts(date), h = hoursOn(p.ymd), mode, service, earliest;
    if (h && p.min <= h.last) {
      mode = p.min < h.open ? 'early' : 'tonight';
      service = p.ymd;
      earliest = Math.max(roundUp(p.min + prepMinutes(count, dow(p.ymd), p.min)), FIRST_PICKUP);
    } else {
      mode = 'next';
      service = nextOpen(p.ymd);
      earliest = FIRST_PICKUP;
    }
    var close = hoursOn(service).close, slots = [earliest];
    for (var t = earliest + SLOT; t <= close; t += SLOT) slots.push(t);
    return {
      mode: mode, today: p.ymd, now: p.min, service: service, day: dayName(service), earliest: earliest, slots: slots,
      number: mode === 'tonight' ? number(p.min) : '001',
      gone: mode !== 'next' && p.min >= GONE_FROM ? GONE_ITEMS.slice() : []
    };
  }

  /* Whether the door is open, and when it opens again. */
  function status(date) {
    var p = parts(date), h = hoursOn(p.ymd), open = !!h && p.min >= h.open && p.min < h.close;
    var before = !!h && p.min < h.open;
    var back = before ? p.ymd : nextOpen(p.ymd);
    return {
      open: open, before: before, today: p.ymd, hours: h, holiday: holiday(p.ymd), monday: dow(p.ymd) === 1,
      back: back, backDay: before ? 'today' : dayName(back), backAt: hoursOn(back).open
    };
  }

  /* the instant that reads as this day and minute on a Hamilton clock */
  function instant(ymd, min) {
    var want = utc(ymd).getTime() + min * MIN, guess = want;
    for (var i = 0; i < 2; i++) {
      var p = parts(new Date(guess));
      guess += want - (utc(p.ymd).getTime() + p.min * MIN);
    }
    return guess;
  }
  function words(nowMs, pickupMs) {
    if (nowMs >= pickupMs + 40 * MIN) return null;
    if (nowMs >= pickupMs) return 'On the pass';
    if (nowMs >= pickupMs - 12 * MIN) return 'On the grill';
    return 'On the rail';
  }
  /* send, docket on the rail, chicken off the coals, bagged. Outside opening hours it runs from the next 5pm. */
  function timeline(date) {
    var p = plan(date, 1), send = p.mode === 'tonight' ? p.now : 1020;
    return [send, send + 1, p.earliest - 12, p.earliest];
  }
  function gst(total) { return (Math.round(total * 300 / 23) / 100).toFixed(2); }
  /* crowd prices: tens for chicken, ten or twenty-plus for the works. null means we ring with a price. */
  function crowdTotal(option, people) {
    if (option === 'chicken') { var n = Math.ceil(people / 10); return { sum: n + ' × $185', total: n * 185 }; }
    if (option === 'works') {
      if (people >= 20) return { sum: people + ' × $24', total: people * 24 };
      if (people === 10) return { sum: '1 × $265', total: 265 };
    }
    return null;
  }

  var api = {
    HOURS: HOURS, CLOSED: CLOSED, parts: parts, dow: dow, addDays: addDays, dayName: dayName, longDate: longDate, holiday: holiday,
    hoursOn: hoursOn, nextOpen: nextOpen, clock: clock, time: time, prepMinutes: prepMinutes, roundUp: roundUp, number: number,
    plan: plan, status: status, instant: instant, words: words, timeline: timeline, gst: gst, crowdTotal: crowdTotal
  };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.NC = api;
})(this);
