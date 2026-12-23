/* GATHER date rules and calendar file. Pure functions, no DOM. Tested in ../../tests. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.GDATES = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var DAY = 86400000, HOUR = 3600000;

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  /* day of the month of the nth given weekday (0 Sunday to 6 Saturday); month is 0 to 11 */
  function nthWeekday(year, month, weekday, n) {
    var first = new Date(Date.UTC(year, month, 1)).getUTCDay();
    return 1 + ((weekday - first + 7) % 7) + (n - 1) * 7;
  }
  function lastSunday(year, month) {
    var end = new Date(Date.UTC(year, month + 1, 0));
    return end.getUTCDate() - end.getUTCDay();
  }
  /* A New Zealand wall-clock time as a UTC instant.
     NZ daylight time runs from 2am on the last Sunday of September to 3am on the first Sunday of April. */
  function nzToUtc(year, month, day, hour, minute) {
    var wall = Date.UTC(year, month, day, hour || 0, minute || 0);
    var y = new Date(wall).getUTCFullYear();
    var ends = Date.UTC(y, 3, nthWeekday(y, 3, 0, 1), 3, 0);
    var starts = Date.UTC(y, 8, lastSunday(y, 8), 2, 0);
    var summer = wall < ends || wall >= starts;
    return wall - (summer ? 13 : 12) * HOUR;
  }
  /* a calendar date is held as a UTC midnight so weekday maths cannot drift with the viewer's zone */
  function cal(year, month, day) {
    var d = new Date(Date.UTC(year, month, day));
    return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate(), wd: d.getUTCDay() };
  }
  function addDays(c, n) { return cal(c.y, c.m, c.d + n); }
  function at(c, hhmm) {
    var p = hhmm.split(':');
    return nzToUtc(c.y, c.m, c.d, +p[0], +p[1]);
  }

  /* second weekend of March: the second Saturday and the Sunday after it */
  function eventForYear(year) {
    var day1 = cal(year, 2, nthWeekday(year, 2, 6, 2)), day2 = addDays(day1, 1);
    return {
      year: year,
      suffix: pad(year % 100),
      day1: day1,
      day2: day2,
      doorsUtc: at(day1, '08:15'),
      targetUtc: at(day1, '09:00'),
      endUtc: at(day2, '16:30'),
      salesUtc: nzToUtc(year - 1, 8, 1, 0, 0),
      refund: addDays(day1, -28),
      transfer: addDays(day1, -1)
    };
  }
  /* this year's event until day 2 finishes at 4.30pm NZ time, then next year's */
  function eventFor(now) {
    var year = new Date(now + 13 * HOUR).getUTCFullYear(), e = eventForYear(year - 1);
    while (now >= e.endUtc) e = eventForYear(e.year + 1);
    return e;
  }

  var WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function parts(c) {
    var f = new Intl.DateTimeFormat('en-NZ', { timeZone: 'Pacific/Auckland', weekday: 'long', day: 'numeric', month: 'long' });
    var out = {};
    f.formatToParts(new Date(Date.UTC(c.y, c.m, c.d))).forEach(function (p) { out[p.type] = p.value; });
    return out;
  }
  function weekday(c) { return WEEKDAYS[c.wd]; }
  function dayMonth(c) { var p = parts(c); return p.day + ' ' + p.month; }
  function label(c) { var p = parts(c); return p.weekday + ' ' + p.day + ' ' + p.month; }

  /* every string the pages show */
  function strings(e) {
    var d1 = parts(e.day1), d2 = parts(e.day2);
    var both = d1.month === d2.month
      ? d1.day + ' and ' + d2.day + ' ' + d1.month
      : d1.day + ' ' + d1.month + ' and ' + d2.day + ' ' + d2.month;
    return {
      year: String(e.year),
      suffix: e.suffix,
      range: both + ' ' + e.year,
      long: label(e.day1).replace(' ' + d1.month, d1.month === d2.month ? '' : ' ' + d1.month) + ' and ' + label(e.day2) + ' ' + e.year,
      single: label(e.day1) + ' ' + e.year,
      day1: label(e.day1),
      day2: label(e.day2),
      refund: label(e.refund),
      transfer: label(e.transfer)
    };
  }

  /* share of the way from tickets opening to doors opening, 0 to 1 */
  function progress(now, e) { return Math.min(1, Math.max(0, (now - e.salesUtc) / (e.targetUtc - e.salesUtc))); }
  function countdown(now, e) {
    var s = Math.max(0, Math.floor((e.targetUtc - now) / 1000));
    return { days: Math.floor(s / 86400), hours: Math.floor(s % 86400 / 3600), minutes: Math.floor(s % 3600 / 60), seconds: s % 60 };
  }

  /* What is on in the main hall. list: [day, start, end, room, kind, title].
     Returns null outside the event, {now: title} during a session, {back: 'HH:MM'} in a break or overnight. */
  function onNow(now, e, list) {
    if (now < e.targetUtc || now >= e.endUtc) return null;
    var main = list.filter(function (s) { return s[3] === 'main' && s[4] !== 'break'; }).map(function (s) {
      var c = s[0] === 1 ? e.day1 : e.day2;
      return { from: at(c, s[1]), to: at(c, s[2]), start: s[1], title: s[5] };
    }).sort(function (a, b) { return a.from - b.from; });
    for (var i = 0; i < main.length; i++) {
      if (now >= main[i].from && now < main[i].to) return { now: main[i].title };
      if (now < main[i].from) return { back: main[i].start };
    }
    return null;
  }

  /* picked sessions that share time with another picked session: {id: [other ids]} */
  function overlaps(picked) {
    var out = {};
    picked.forEach(function (a) {
      picked.forEach(function (b) {
        if (a.id !== b.id && a.day === b.day && a.start < b.end && b.start < a.end) (out[a.id] = out[a.id] || []).push(b.id);
      });
    });
    return out;
  }

  /* ---------- calendar file ---------- */
  function icsStamp(ms) {
    var d = new Date(ms);
    return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + 'T' + pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + 'Z';
  }
  function icsEscape(s) {
    return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r\n|\r|\n/g, '\\n');
  }
  function bytes(ch) {
    var c = ch.codePointAt(0);
    return c < 0x80 ? 1 : c < 0x800 ? 2 : c < 0x10000 ? 3 : 4;
  }
  /* RFC 5545: lines of at most 75 octets, continued with a space, never splitting a character */
  function icsFold(line) {
    var out = '', size = 0;
    Array.from(line).forEach(function (ch) {
      var n = bytes(ch);
      if (size + n > 75) { out += '\r\n '; size = 1; }
      out += ch;
      size += n;
    });
    return out;
  }
  /* sessions: [{id, day, start, end, title, room, who}] */
  function ics(sessions, e, opts) {
    var lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Singh Studio//Programme//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
    sessions.slice().sort(function (a, b) { return a.day - b.day || (a.start < b.start ? -1 : a.start > b.start ? 1 : 0); }).forEach(function (s) {
      var c = s.day === 1 ? e.day1 : e.day2;
      lines.push('BEGIN:VEVENT',
        'UID:' + s.id + '-' + e.year + '@' + opts.domain,
        'DTSTAMP:' + icsStamp(opts.stamp),
        'DTSTART:' + icsStamp(at(c, s.start)),
        'DTEND:' + icsStamp(at(c, s.end)),
        'SUMMARY:' + icsEscape(s.title),
        'LOCATION:' + icsEscape(s.room + ', ' + opts.venue));
      if (s.who) lines.push('DESCRIPTION:' + icsEscape(s.who));
      lines.push('END:VEVENT');
    });
    lines.push('END:VCALENDAR');
    return lines.map(icsFold).join('\r\n') + '\r\n';
  }

  return {
    nthWeekday: nthWeekday, nzToUtc: nzToUtc, eventForYear: eventForYear, eventFor: eventFor, strings: strings,
    weekday: weekday, dayMonth: dayMonth, label: label, progress: progress, countdown: countdown, onNow: onNow,
    overlaps: overlaps, icsEscape: icsEscape, icsFold: icsFold, icsStamp: icsStamp, ics: ics, DAY: DAY
  };
});
