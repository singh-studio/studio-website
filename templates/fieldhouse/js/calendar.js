// Represent local calendar dates at UTC midnight to avoid DST arithmetic.
const StudioCalendar = (() => {
  const add = (d,n) => new Date(+d + n*86400000);
  function local(now, timeZone) {
    const parts = new Intl.DateTimeFormat('en-NZ', {timeZone, year:'numeric', month:'numeric',
      day:'numeric', hour:'numeric', minute:'numeric', hourCycle:'h23'}).formatToParts(now);
    const get = key => Number(parts.find(p => p.type === key).value);
    return {date:new Date(Date.UTC(get('year'), get('month')-1, get('day'))), minute:get('hour')*60+get('minute')};
  }

  function easter(year) {
    // Gregorian Meeus/Jones/Butcher
    const floor = Math.floor, a = year%19, b = floor(year/100), c = year%100;
    const h = (19*a + b - floor(b/4) - floor((b - floor((b+8)/25) + 1)/3) + 15)%30;
    const l = (32 + 2*(b%4) + 2*floor(c/4) - h - c%4)%7;
    const n = h + l - 7*floor((a+11*h+22*l)/451) + 114;
    return new Date(Date.UTC(year,floor(n/31)-1,n%31+1));
  }
  function summer(d) {
    const month = d.getUTCMonth(), day = d.getUTCDate();
    const reopen = new Date(Date.UTC(d.getUTCFullYear(),0,11));
    while (reopen.getUTCDay()%6 === 0) reopen.setUTCDate(reopen.getUTCDate()+1);
    return (month === 11 && day >= 24) || d < reopen;
  }
  function holiday(d, matariki) {
    const y = d.getUTCFullYear();
    const date = (m,n) => new Date(Date.UTC(y,m-1,n));
    const first = (m,w) => add(date(m,1),(w+7-date(m,1).getUTCDay())%7);
    const observed = day => add(day, [1,0,0,0,0,0,2][day.getUTCDay()]);
    const days = [date(2,6),observed(date(2,6)),date(4,25),observed(date(4,25)),
      add(easter(y),-2),add(easter(y),1),first(6,1),add(first(10,1),21),add(first(11,2),10)];
    return summer(d) || days.some(day => +day === +d) || matariki.includes(d.toISOString().slice(0,10));
  }
  function schedule({date, minute}, hours, matariki) {
    const dayHours = d => holiday(d,matariki) ? null : hours[d.getUTCDay()];
    const today = dayHours(date);
    const open = !!today && minute >= today[0] && minute < today[1];
    let next = date;
    if (!today || minute >= today[1]) {
      do { next = add(next,1); } while (!dayHours(next));
    }
    let reply = date;
    for (let left=2; left;) {
      reply = add(reply,1);
      if (reply.getUTCDay()%6 && !holiday(reply,matariki)) left--;
    }
    function nextClass(day, at) {
      let d = date;
      while (d.getUTCDay() !== day || (d === date && minute >= at) || holiday(d,matariki)) d = add(d,1);
      return d;
    }
    return {today,open,next,starts:dayHours(next)[0],reply,nextClass,summer:summer(date)};
  }
  return {local,schedule,holiday};
})();
if (typeof module !== 'undefined') module.exports = StudioCalendar;
