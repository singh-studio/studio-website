// Dates are NZ calendar labels. UTC provides a DST-free calendar for stepping them.
const Lodge = (() => {
  const day = 86400000, rad = Math.PI / 180;
  const iso = ms => new Date(ms).toISOString().slice(0,10);
  const add = (date,n) => iso(Date.parse(date) + n * day);
  const label = (date,opts) => new Date(date).toLocaleDateString('en-NZ',{...opts,timeZone:'UTC'});
  const between = (x,a,b) => a <= b ? x >= a && x <= b : x >= a || x <= b;
  const closed = (date,b) => between(date.slice(5), b.closed.from, b.closed.to);
  function clock(ms,b) {
    const parts = new Intl.DateTimeFormat('en-GB',{timeZone:b.timeZone,year:'numeric',month:'2-digit',
      day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(ms);
    const p = Object.fromEntries(parts.map(x=>[x.type,x.value]));
    return {date:p.year+'-'+p.month+'-'+p.day,minutes:Number(p.hour)*60+Number(p.minute)};
  }
  function bounds(ms,b) {
    const {date,minutes} = clock(ms,b);
    let start = add(date, Number(minutes >= 1080));
    while (closed(start,b)) start = add(start,1);
    const last = new Date(date);
    last.setUTCMonth(last.getUTCMonth()+19,0);
    last.setUTCDate(Math.min(last.getUTCDate(),Number(date.slice(8))));
    return {today:date, start, max:iso(last)};
  }
  // NOAA fractional year at local noon, with the NZ clock offset after any DST change.
  function sun(date,b) {
    const [latitude,lon] = b.sunLatLon, lat = latitude*rad, base = Date.parse(date);
    const year = Number(date.slice(0,4)), jan = Date.UTC(year,0,1);
    const g = 2*Math.PI*(base-jan)/(Date.UTC(year+1,0,1)-jan);
    const {cos:c,sin:s} = Math;
    const eq = 229.18*(.000075+.001868*c(g)-.032077*s(g)-.014615*c(2*g)-.040849*s(2*g));
    const dec = .006918-.399912*c(g)+.070257*s(g)-.006758*c(2*g)
      +.000907*s(2*g)-.002697*c(3*g)+.00148*s(3*g);
    const noon = 720-4*lon-eq+clock(base,b).minutes;
    const span = angle => 4*Math.acos((c(angle*rad)-s(lat)*s(dec))/(c(lat)*c(dec)))/rad;
    const day = span(90.833), civil = span(96), night = span(108);
    return {rise:Math.round(noon-day), set:Math.round(noon+day), duration:Math.round(2*day),
      dawn:Math.round(noon-civil), dusk:Math.round(noon+civil),
      dark:Number.isFinite(night)?Math.round(noon+night):null};
  }
  // At the NZ midnight ending this night’s calendar date, relative to a known new moon.
  function moon(date,b) {
    const base = Date.parse(date);
    const midnight = base+(1440-clock(base,b).minutes)*60000;
    const phase = ((midnight-Date.parse('2000-01-06T18:14Z'))/day/29.530588853)%1;
    return {lit:Math.round(50*(1-Math.cos(phase*2*Math.PI))),waxing:phase<0.5};
  }
  function season(date,data) {
    return data.seasons.find(s=>s.ranges.some(([a,b])=>between(date.slice(5),a,b)));
  }
  function price({arrive,nights,room,dinner},data) {
    const {business:b,rateRules:r}=data, holiday=r.minNightsHoliday;
    const min=between(arrive.slice(5),holiday.arrivalsFrom,holiday.arrivalsTo)?holiday.nights:r.minNights;
    const days = Array.from({length:nights},(_,i)=>{
      const date=add(arrive,i), weekday=label(date,{weekday:'long'});
      const meal=!dinner || data.whatsOn.rules.some(x=>x.key==='christmas' && x.on===date.slice(5))
        ? null : weekday===r.dinner.notOn ? 'board' : 'dinner';
      return {date,weekday,closed:closed(date,b),rate:season(date,data).rates[room],meal};
    });
    const error=days.some(d=>d.closed)?'closed':nights<min?'minimum':null;
    if(error) return {days,error,min,total:null};
    const rates = new Map();
    for(const d of days) rates.set(d.rate,(rates.get(d.rate)||0)+1);
    const rooms=days.reduce((sum,d)=>sum+d.rate,0);
    const discount=nights>=r.longStay.nightsFrom?rooms*r.longStay.percentOffRooms/100:0;
    const dinners=days.filter(d=>d.meal==='dinner').length;
    const boards=days.filter(d=>d.meal==='board').length;
    const total=rooms-discount+dinners*r.dinner.perPerson*2+boards*r.mondaySupper.forTwo;
    return {days,rates,rooms,discount,dinners,boards,total};
  }
  function events({date,weekday},lit,data) {
    return data.whatsOn.rules.filter(x=> x.on===date.slice(5) || x.weekday===weekday ||
      lit<=x.moonLitAtMost || lit>=x.moonLitAtLeast ||
      (x.from && between(date.slice(5),x.from,x.to))).slice(0,3).map(x=>x.words);
  }
  // The other two setups keep their prices under data.bach and data.guided, and neither shuts in August.
  const open = b => ({...b,closed:{...b.closed,from:'00-00',to:'00-00'}});
  function bachData(data) {
    const words={swim:data.bach.swim,fullmoon:data.bach.fullmoon};
    const keep=['darksky','fullmoon','matariki','lupins','swim','colour','ski','snow'];
    return {...data,business:open(data.business),
      seasons:data.seasons.map(s=>({...s,rates:{house:data.bach.rates[s.key]}})),
      whatsOn:{rules:data.whatsOn.rules.filter(x=>keep.includes(x.key)).map(x=>words[x.key]?{...x,words:words[x.key]}:x)}};
  }
  function guidedData(data) {
    const keep=['darksky','matariki','lambing','muster','lupins','colour','snow'];
    return {...data,business:open(data.business),
      whatsOn:{rules:data.whatsOn.rules.filter(x=>keep.includes(x.key))}};
  }
  function trip({date,key,people},data) {
    const t=data.guided.trips.find(x=>x.key===key);
    const days=Array.from({length:t.days},(_,i)=>{
      const d=add(date,i);
      return {date:d,weekday:label(d,{weekday:'long'})};
    });
    const error=t.from && !days.every(d=>between(d.date.slice(5),t.from,t.to))?'season':
      people<t.min||people>t.max?'people':null;
    return {trip:t,days,error,total:error?null:t.price*people};
  }
  return {add,label,bounds,sun,moon,season,price,events,bachData,guidedData,trip};
})();
if(typeof module !== 'undefined') module.exports=Lodge;
