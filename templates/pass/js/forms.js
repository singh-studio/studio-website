/* Form errors, and the three enquiry forms. Nothing is sent anywhere. */
(function () {
  'use strict';
  var NC = window.NC, doc = document, uid = 0;

  function set(input, message) {
    var box = input.closest('.field'), err = box.querySelector('.err'), hint = box.querySelector('.hint');
    if (!err.id) err.id = (input.id || 'f' + (++uid)) + '-err';
    if (hint && !hint.id) hint.id = err.id + '-hint';
    var ids = hint ? [hint.id] : [];
    err.textContent = message || '';
    err.hidden = !message;
    if (message) { ids.push(err.id); input.setAttribute('aria-invalid', 'true'); } else input.removeAttribute('aria-invalid');
    if (ids.length) input.setAttribute('aria-describedby', ids.join(' ')); else input.removeAttribute('aria-describedby');
  }
  /* rules: [input, function returning a message or nothing]. Focus moves to the first problem. */
  function check(rules) {
    var first = null;
    rules.forEach(function (r) {
      var m = r[1](r[0].value.trim());
      set(r[0], m);
      if (m && !first) first = r[0];
    });
    if (first) first.focus();
    return !first;
  }
  var need = function (msg) { return function (v) { return v ? '' : msg; }; };
  var mobile = function (v) { return v.replace(/\D/g, '').length >= 8 ? '' : 'We need a mobile number, with at least 8 digits.'; };
  window.NCForm = { check: check, need: need, mobile: mobile, set: set };

  function today() { return NC.parts(new Date()).ymd; }
  function finish(form, done) {
    form.hidden = true;
    done.hidden = false;
    var h = done.querySelector('h2');
    h.focus();
    h.scrollIntoView({ block: 'nearest' });
  }

  var book = doc.getElementById('book-form');
  if (book) (function () {
    var done = doc.getElementById('book-done'), f = book.elements;
    f.date.min = today();
    book.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = check([
        [f.date, function (v) {
          if (!v || v < today()) return 'Pick a date.';
          if (!NC.hoursOn(v)) return 'We’re shut that day. The next night we’re open is ' + NC.longDate(NC.nextOpen(v)) + '.';
          var t = f.sitting.value.match(/(\d+)\.(\d+)/);
          if (v === today() && (+t[1] + 12) * 60 + +t[2] <= NC.parts(new Date()).min) return 'That sitting has started. Pick a later one, or another night.';
        }],
        [f.name, need('We need a name for the booking.')],
        [f.mobile, mobile]
      ]);
      if (!ok) return;
      var values = { date: NC.longDate(f.date.value), sitting: f.sitting.value, many: f.many.value, name: f.name.value.trim() };
      Object.keys(values).forEach(function (k) { done.querySelector('[data-c="' + k + '"]').textContent = values[k]; });
      var hang = done.querySelector('.drop .hang');
      finish(book, done);
      if (hang.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        hang.animate([{ opacity: 0, transform: 'translateY(-12px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)' });
      }
    });
    done.querySelector('[data-change]').addEventListener('click', function () { done.hidden = true; book.hidden = false; f.date.focus(); });
  })();

  var crowd = doc.getElementById('crowd-form');
  if (crowd) (function () {
    var done = doc.getElementById('crowd-done'), f = crowd.elements, line = crowd.querySelector('[data-crowd-total]');
    var names = { chicken: 'Chicken for ten', works: 'The works', unsure: 'Not sure yet' };
    for (var n = 10; n <= 60; n++) f.many.add(new Option(n, n, n === 20, n === 20));
    f.date.min = NC.addDays(today(), 1);
    function total() {
      var people = +f.many.value, t = NC.crowdTotal(f.which.value, people), drop = f.how.value === 'drop';
      var text = names[f.which.value] + ', ' + people + ' people, ';
      if (!t) text += 'we’d price it when we ring';
      else text += t.sum + ' = $' + t.total + (drop ? ', plus $25 drop-off = $' + (t.total + 25) : '');
      line.textContent = text;
    }
    crowd.addEventListener('change', total);
    total();
    crowd.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = check([
        [f.date, function (v) {
          /* by 5pm the day before, and two days before for thirty or more */
          var big = +f.many.value >= 30;
          var first = NC.addDays(today(), (big ? 2 : 1) + (NC.parts(new Date()).min >= 1020 ? 1 : 0));
          if (!v || v < first || !NC.hoursOn(v)) return 'We need ' + (big ? 'two days’ notice for thirty or more.' : 'a day’s notice.') + ' The earliest we could do is ' + NC.longDate(NC.nextOpen(first, true)) + '.';
        }],
        [f.name, need('We need a name.')],
        [f.mobile, mobile]
      ]);
      if (!ok) return;
      done.querySelector('[data-crowd-done]').textContent = line.textContent;
      finish(crowd, done);
    });
  })();

  var msg = doc.getElementById('msg-form');
  if (msg) msg.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = msg.elements;
    var ok = check([
      [f.name, need('We need a name.')],
      [f.reply, function (v) { return /^\S+@\S+\.\S+$/.test(v) || v.replace(/\D/g, '').length >= 8 ? '' : 'Please add an email or mobile.'; }],
      [f.msg, need('Please write a message.')]
    ]);
    if (ok) finish(msg, doc.getElementById('msg-done'));
  });
})();
