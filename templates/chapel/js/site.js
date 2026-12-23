// Use Auckland civil time for all comparisons. UTC midnights below are calendar
// coordinates, so a week always has seven days even when the clocks change.
const ChapelDates = (() => {
  const day = 86400000
  const date = Date.UTC
  const clock = new Intl.DateTimeFormat('en-NZ', {
    timeZone: 'Pacific/Auckland', year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
  })
  const format = options => new Intl.DateTimeFormat('en-NZ', {timeZone: 'UTC', ...options}).format
  const label = format({day: 'numeric', month: 'long'})
  const weekday = format({weekday: 'long'})
  const dow = d => new Date(d).getUTCDay()
  const year = d => new Date(d).getUTCFullYear()
  const mod = (n, m) => (n % m + m) % m
  const first = (d, target) => d + mod(target - dow(d), 7) * day

  function auckland(instant) {
    const p = Object.fromEntries(clock.formatToParts(instant).map(x => [x.type, Number(x.value)]))
    return {today: date(p.year, p.month - 1, p.day), minutes: p.hour * 60 + p.minute}
  }

  function thisSunday({today, minutes}) {
    return first(today + (minutes > 705 ? day : 0), 0)
  }

  function firstSunday(d) {
    return dow(d) === 0 && new Date(d).getUTCDate() <= 7
  }

  // Anonymous Gregorian computus
  function easter(y) {
    const floor = Math.floor
    const a = y % 19, b = floor(y / 100), c = y % 100
    const h = (19*a + b - floor(b/4) - floor((b - floor((b+8)/25) + 1)/3) + 15) % 30
    const l = (32 + 2*(b%4) + 2*floor(c/4) - h - c%4) % 7
    const n = h + l - 7*floor((a + 11*h + 22*l)/451) + 114
    return date(y, floor(n/31) - 1, n%31 + 1)
  }

  const christmas = y => date(y, 11, 25)
  const summerStart = d => date(year(d) - Number(new Date(d).getUTCMonth() === 0), 11, 26)
  const summer = d => d >= summerStart(d) && d < summerStart(d) + 37*day

  function sundayInfo(d) {
    const week = (d - date(2026, 1, 1)) / (7*day)
    const info = {date: label(d), communion: firstSunday(d), tea: mod(week, 4)}
    if (d === easter(year(d))) return {...info, kind: 'easter', title: 'Easter Sunday', reference: 'Luke 24:1–12', minutes: 22}
    if (d === christmas(year(d))) return {...info, kind: 'christmas', title: 'Christmas morning', reference: 'Luke 2:1–20', minutes: 12}
    if (summer(d)) return {...info, kind: 'summer', index: Math.floor((d - summerStart(d)) / (7*day)) % 6}
    return {...info, kind: 'term', index: mod(week, 8)}
  }

  function holidays({today, minutes}) {
    const y = year(today)
    const next = (fn, end) => fn(y + Number(today > fn(y) || (today === fn(y) && minutes > end)))
    const friday = y => easter(y) - 2*day
    const notice = today >= date(y,11,1) && today <= christmas(y) ? 'christmas'
      : today >= easter(y) - 7*day && today <= friday(y) ? 'friday' : ''
    return {notice, christmas: weekday(next(christmas, 615)), friday: label(next(friday, 570)), easter: label(next(easter, 705))}
  }

  function schedule(kind) {
    if (kind === 'christmas') return [550,560,570,580,585,600,615]
    return [580,590,600,620,625,kind === 'summer' ? 650 : 655,kind === 'summer' ? 655 : 670]
  }

  function liveStep({today, minutes}) {
    if (dow(today) || minutes < 570 || minutes > 705) return -1
    const times = schedule(sundayInfo(today).kind)
    return Math.max(0, times.findLastIndex(t => t <= minutes))
  }

  function paused(d) {
    const y = year(d) - Number(d < first(date(year(d),1,1),1))
    const eve = christmas(y) - day
    return d >= eve - dow(eve)*day && d < first(date(y+1,1,1),1)
  }

  // The parish calendar uses the advertised first group start each week.
  const events = {
    parish: [[3,600,'cuppa'],[2,1170,'term'],[5,1140,'term'],[0,1140,'term'],[6,540,'monthly']],
    plant: [[0,900],[0,960],[3,1170],[0,1020,'monthly']],
    youth: [[5,1140,'term'],[0,1140,'term'],[3,960,'term']]
  }

  function week({today, minutes}, setup = 'parish') {
    const back = []
    let next
    const cuppaBreak = d => d >= summerStart(d) - day && d < summerStart(d) + 12*day
    events[setup].forEach(([target, start, rule], index) => {
      if (rule === 'term' && paused(today)) back.push(index)
      let d = first(today + (minutes >= start ? day : 0), target)
      while ((rule === 'term' && paused(d)) || (rule === 'cuppa' && cuppaBreak(d)) ||
             (rule === 'monthly' && new Date(d).getUTCDate() > 7)) d += 7*day
      if (!next || d < next.d || (d === next.d && start < next.start)) {
        const hour = Math.floor(start/60)
        next = {d, start, index, when: weekday(d) + ' ' + label(d),
          time: (hour % 12 || 12) + (start % 60 ? '.30' : '') + (hour >= 12 ? 'pm' : 'am')}
      }
    })
    return {...next, back}
  }
  // The church plant meets every Sunday afternoon, apart from Christmas Day.
  function plantSunday({today, minutes}) {
    const d = first(today + (minutes >= 1080 ? day : 0), 0)
    return d === christmas(year(d)) ? d + 7*day : d
  }

  // Youth runs on Fridays in term time, with the same summer break as the week's list.
  function youthFriday({today, minutes}) {
    let d = first(today + (minutes >= 1290 ? day : 0), 5)
    while (paused(d)) d += 7*day
    return d
  }

  // The step to open on while a meeting is happening, or -1.
  function liveIn(times, {today, minutes}, date) {
    if (today !== date || minutes < times[0] || minutes > times[times.length-1] + 30) return -1
    return times.findLastIndex(t => t <= minutes)
  }
  return {plantSunday, youthFriday, liveIn, label, day, auckland, thisSunday, firstSunday, easter, christmas, summer, sundayInfo, holidays, liveStep, paused, schedule, week}
})()

if (typeof module !== 'undefined') module.exports = ChapelDates
