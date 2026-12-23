/* Sums for the finder, the price list and the opening line. No DOM here, so Node can test it. */
(function (root) {
  'use strict';
  var DAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  var DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var NUMS = ['', 'one', 'two', 'three', 'four', 'five', 'six'];

  function utc(y, m, d) { return new Date(Date.UTC(y, m - 1, d)); }
  function iso(d) { return d.toISOString().slice(0, 10); }
  function add(d, n) { return new Date(d.getTime() + n * 864e5); }
  function mins(t) { var p = t.split(':'); return +p[0] * 60 + +p[1]; }

  /* "now" in the salon's own timezone */
  function now(date, tz) {
    var o = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(date || new Date()).forEach(function (p) { o[p.type] = p.value; });
    return { day: utc(+o.year, +o.month, +o.day), mins: +o.hour * 60 + +o.minute };
  }

  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4,
      f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30,
      i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
      n = h + l - 7 * m + 114;
    return utc(y, Math.floor(n / 31), n % 31 + 1);
  }
  /* public holidays that can fall on a day the salon opens, Tuesday to Saturday */
  function holidays(y, data) {
    var out = [utc(y, 12, 25), utc(y, 12, 26), utc(y, 1, 1), utc(y, 1, 2), utc(y, 2, 6), utc(y, 4, 25), add(easter(y), -2)];
    /* Christmas and New Year on a weekend move to the following Monday or Tuesday */
    [[12, 25], [1, 1]].forEach(function (p) {
      var first = utc(y, p[0], p[1]), dow = first.getUTCDay();
      if (dow === 0) out.push(add(first, 2));
      if (dow === 6) out.push(add(first, 3));
    });
    var oct = utc(y, 10, 1), labour = add(oct, (8 - oct.getUTCDay()) % 7 + 21);
    out.push(add(labour, -3));
    return out.map(iso).concat(data.matariki.filter(function (s) { return s.slice(0, 4) === String(y); }));
  }
  function hoursOn(d, data) {
    var h = data.hours[DAYS[d.getUTCDay()]];
    if (!h || holidays(d.getUTCFullYear(), data).indexOf(iso(d)) > -1) return null;
    return { open: mins(h[0]), close: mins(h[1]) };
  }

  function time(m) {
    var h = Math.floor(m / 60), mm = m % 60;
    return ((h + 11) % 12 + 1) + (mm ? '.' + (mm < 10 ? '0' : '') + mm : '') + (h < 12 ? 'am' : 'pm');
  }
  function dayText(d) { return DAY_NAMES[d.getUTCDay()] + ' ' + d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()]; }

  function words(m) {
    var h = Math.floor(m / 60), r = m % 60;
    if (!h) return m + ' minutes';
    if (h === 1) return 'an hour' + (r === 0 ? '' : r === 15 ? ' and a quarter' : r === 30 ? ' and a half' : r === 45 ? ' and three-quarters' : ' and ' + r + ' minutes');
    if (r === 15) return NUMS[h] + ' and a quarter hours';
    if (r === 30) return NUMS[h] + ' and a half hours';
    if (r === 45) return NUMS[h] + ' and three-quarter hours';
    return NUMS[h] + ' hours' + (r ? ' and ' + r + ' minutes' : '');
  }
  function short(m) { var h = Math.floor(m / 60), r = m % 60; return h ? h + ' hr' + (r ? ' ' + r + ' min' : '') : r + ' min'; }
  function teeth(m) { return Math.ceil(m / 15); }

  function price(by, level) {
    var p = by[0], m = by[1];
    if (p === 0) return { price: 0, minutes: m };
    return { price: Math.round(p * (100 + level.pricePct) / 100 / 5) * 5, minutes: m + level.addMinutes };
  }

  function setupOf(data, key) { return data.setups.filter(function (s) { return s.key === key; })[0] || data.setups[0]; }
  function serviceOf(setup, id) { return setup.services.filter(function (s) { return s.id === id; })[0] || setup.services[0]; }
  function does(person, setup, service) { return setup.peopleDoEverything || person.does.indexOf(service.id) > -1; }
  function first(name) { return name.split(' ')[0]; }

  function chair(person, minutes, today, data) {
    var d = today, left = person.leadOpenDays, h = null, i;
    for (i = 0; i < 400 && left > 0; i++) {
      d = add(d, 1);
      h = hoursOn(d, data);
      if (h && person.days.indexOf(DAYS[d.getUTCDay()]) > -1) left--;
    }
    var start = Math.max(mins(person.usualStart), h.open);
    if (start + minutes > h.close || minutes >= 180) start = h.open;
    return { day: d, mins: start, date: dayText(d), time: time(start) };
  }

  /* one person's price, time and chair for a service */
  function forPerson(data, person, service, option, today) {
    var q = price(service.by[option], data.levels[person.level]);
    return { person: person, who: first(person.name), price: q.price, minutes: q.minutes, chair: chair(person, q.minutes, today, data) };
  }
  function result(data, setupKey, serviceId, option, whoId, today) {
    var setup = setupOf(data, setupKey), service = serviceOf(setup, serviceId);
    var able = data.people.filter(function (p) { return does(p, setup, service); })
      .map(function (p) { return forPerson(data, p, service, option, today); })
      .sort(function (a, b) { return a.chair.day - b.chair.day || a.chair.mins - b.chair.mins; });
    var asked = data.people.filter(function (p) { return p.id === whoId; })[0];
    if (asked && does(asked, setup, service)) return forPerson(data, asked, service, option, today);
    var out = able[0];
    if (asked) out.sorry = first(asked.name);
    return out;
  }

  function notice(at, data) {
    var h = hoursOn(at.day, data);
    if (h && at.mins < h.open) return 'Open today from ' + time(h.open) + '.';
    if (h && at.mins < h.close) return 'Open today until ' + time(h.close) + '.';
    var d = at.day, next = null, i;
    for (i = 0; i < 30 && !next; i++) { d = add(d, 1); next = hoursOn(d, data); }
    return 'Closed now. Back ' + DAY_NAMES[d.getUTCDay()] + ' at ' + time(next.open) + '.';
  }
  function nextOpenDay(at, data) { var d = at.day, i; for (i = 0; i < 30; i++) { d = add(d, 1); if (hoursOn(d, data)) break; } return dayText(d); }

  function money(n) { return n === 0 ? 'Free' : '$' + n; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

  /* the plain price list: every price and time the finder can give */
  function table(data, setupKey) {
    var setup = setupOf(data, setupKey), groups = [];
    setup.services.forEach(function (s) { if (groups.indexOf(s.group) < 0) groups.push(s.group); });
    var levels = ['emerging', 'senior', 'owner'];
    var heads = levels.map(function (l) { return data.levels[l].label; });
    var first_ = setup.key === 'salon' ? 'Service and length' : setup.key === 'barber' ? 'Service and last cut' : 'Service and what comes off first';
    return groups.map(function (g) {
      var bodies = setup.services.filter(function (s) { return s.group === g; }).map(function (s) {
        var same = s.by.every(function (b) { return b[0] === s.by[0][0] && b[1] === s.by[0][1]; });
        var rows = (same ? [0] : [0, 1, 2]).map(function (i) {
          var cells = levels.map(function (l) {
            var offers = data.people.some(function (p) { return p.level === l && does(p, setup, s); });
            return '<td class="fig">' + (offers ? money(price(s.by[i], data.levels[l]).price) : '<span aria-label="not offered">–</span>') + '</td>';
          }).join('');
          var label = same ? (setup.key === 'salon' ? 'any length' : 'one price') : setup.options[i];
          return '<tr><th scope="row">' + esc(label) + '</th>' + cells + '<td class="allow">' + short(price(s.by[i], data.levels.senior).minutes) + '</td></tr>';
        }).join('');
        return '<tbody><tr class="svc"><th colspan="5" scope="rowgroup"><span class="svc-name">' + esc(s.name) + '</span>' +
          (s.note ? '<span class="svc-note">' + esc(s.note) + '</span>' : '') + '</th></tr>' +
          '<tr class="phoneheads" aria-hidden="true">' + heads.map(function (h) { return '<td>' + esc(h) + '</td>'; }).join('') + '</tr>' + rows + '</tbody>';
      }).join('');
      return '<div class="g pricegroup"><h2 class="m h3">' + esc(g) + '</h2><div class="n"><table><caption class="sr">' + esc(g) + '</caption>' +
        '<thead><tr><th scope="col">' + first_ + '</th>' + heads.map(function (h) { return '<th scope="col">' + esc(h) + '</th>'; }).join('') +
        '<th scope="col">Allow</th></tr></thead>' + bodies + '</table></div></div>';
    }).join('');
  }

  var WT = { now: now, holidays: holidays, hoursOn: hoursOn, time: time, dayText: dayText, words: words, short: short, teeth: teeth,
    price: price, setupOf: setupOf, serviceOf: serviceOf, does: does, chair: chair, forPerson: forPerson, result: result,
    notice: notice, nextOpenDay: nextOpenDay, table: table, DAYS: DAYS };
  if (typeof module !== 'undefined' && module.exports) module.exports = WT; else root.WT = WT;
})(this);
