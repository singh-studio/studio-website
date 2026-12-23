(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const menu = $('#menu'), open = $('button.menu-link');
  $('a.menu-link').hidden=true;
  open.hidden=false;
  open.onclick=()=>menu.showModal();
  menu.addEventListener('click',e=>{if(e.target.closest('a')) menu.close()});
  const planner = $('#stay-planner'), hero = $('.hero');
  const setup=()=>{
    const key=typeof window!=='undefined' && window.TIO?.value('setup');
    return key==='bach'||key==='guided'?key:'lodge';
  };
  function showSetup() {
    const mode=setup();
    document.querySelectorAll('[data-only]').forEach(el=>{
      // Inner pages keep the lodge, planner included, and say so.
      const shown=!hero && el.closest('#stay-planner')?'lodge':mode;
      el.hidden=!el.dataset.only.split(' ').includes(shown);
    });
    if(!hero) return;
    $('#bach-town').hidden=mode!=='bach';
    // Links back to this page scroll to their place without a reload.
    document.querySelectorAll('a[href*="index.html#"]').forEach(a=>{
      const href=a.getAttribute('href');
      a.setAttribute('href',href.slice(href.indexOf('#')));
    });
  }
  showSetup();
  if(typeof window!=='undefined') document.addEventListener('tio:change',showSetup);
  if(hero && typeof window!=='undefined' && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry])=>{
      document.body.classList.toggle('past-hero',!entry.isIntersecting);
    }).observe(hero);
  }
  if(!$('#rules')) return;
  const data=JSON.parse($('#rules').content.textContent);
  const {business:b,rateRules:r}=data;
  const {bounds,label,add,season,price,sun,moon,events,bachData,guidedData,trip}=Lodge;
  const sets={lodge:data,bach:bachData(data),guided:guidedData(data)};
  const ranges=mode=>bounds(Date.now(),sets[mode].business);
  const range=ranges('lodge');
  document.querySelectorAll('[data-month]').forEach(el=>{
    const month=new Date(range.today.slice(0,7)+'-01');
    month.setUTCMonth(month.getUTCMonth()-Number(el.dataset.month));
    el.textContent=label(month,{month:'long'});
  });
  const roomName=k=>data.rooms.find(x=>x.key===k)?.name;
  const tripOf=k=>data.guided.trips.find(x=>x.key===k);
  const money=v=>'$'+v.toLocaleString('en-NZ');
  const dateLabel=(date,length='short')=>label(date,{weekday:length,day:'numeric',month:length}).replace(',','');
  const pad=n=>String(n).padStart(2,'0');
  const time=m=>`${Math.floor(m/60)%12||12}.${pad(m%60)}${m%1440<720?'am':'pm'}`;
  const count=n=>n+(n===1?' night':' nights');
  const words=['','One','Two','Three','Four','Five','Six','Seven','Eight'];
  const summary=(stay,total,mode)=>{
    const {arrive,nights,room,dinner,people}=stay;
    if(mode==='guided') return `${tripOf(stay.trip).name} on ${dateLabel(arrive,'long')}, ${(words[people]||String(people)).toLowerCase()} of you: ${money(total)}`;
    const what=mode==='bach'?'the whole house':roomName(room)+(dinner?', with dinner':'');
    return `${words[nights]||nights} ${nights===1?'night':'nights'} from ${dateLabel(arrive,'long')}, ${what}: ${money(total)}`;
  };
  const url=new URLSearchParams(location.search);
  const initial={
    arrive:url.get('arrive'),nights:Number(url.get('nights')),room:url.get('room'),dinner:url.get('dinner')==='1',
    trip:url.get('trip'),people:Number(url.get('people'))
  };
  const validDate=(date,mode='lodge')=>{
    const {today,max}=ranges(mode);
    return date>=today && date<=max && /^\d{4}-\d{2}-\d{2}$/.test(date)
      && Number.isFinite(Date.parse(date)) && add(date,0)===date;
  };
  const start=setup();
  const length=Number.isInteger(initial.nights) && initial.nights>=1 && initial.nights<=r.maxNightsInTool;
  const preset=validDate(initial.arrive,start) && (start==='guided'?
    !!tripOf(initial.trip) && Number.isInteger(initial.people) && initial.people>=1 && initial.people<=8:
    length && (start==='bach'||!!roomName(initial.room)));
  function query(s,mode) {
    const {arrive,nights,room,dinner,people}=s;
    const q=mode==='guided'?{arrive,trip:s.trip,people}:mode==='bach'?{arrive,nights}:
      {arrive,nights,room,dinner:dinner?'1':'0'};
    return new URLSearchParams(q).toString();
  }
  function errorText(error,min,t) {
    if(error==='closed') return 'Closed 1 to 24 August. '+b.closed.reason;
    if(error==='minimum') return min===r.minNights ? 'We take bookings of two nights or more.' :
      'Over Christmas and New Year it’s three nights or more.';
    if(error==='season') return 'Snowshoe days run from July to September.';
    if(error==='people') return t.min>1?'Private trips are for four to eight people.':'Guided trips take up to four people.';
    return '';
  }

  // The terminator is half an ellipse. A waxing moon lights the left side in NZ.
  function disc({lit,waxing}) {
    return `<svg class="moon" aria-hidden="true" width="18" height="18" viewBox="0 0 20 20">
      <circle cx="10" cy="10" r="9" fill="none" stroke="currentColor"/>
      <path transform="rotate(${waxing?0:180} 10 10)" fill="currentColor"
        d="M10 1A9 9 0 0 0 10 19A${9*Math.abs(1-lit/50)} 9 0 0 ${lit>50?0:1} 10 1"/></svg>`;
  }
  function light({rise,set,dawn,dusk}) {
    return `<div class="light figures" style="--rise:${rise/14.4}%;--set:${set/14.4}%;--dawn:${dawn/14.4}%;--dusk:${dusk/14.4}%">
      <span><i class="sr">Sun up </i>${time(rise)}</span><span><i class="sr">Sun down </i>${time(set)}</span></div>`;
  }
  function night(day,i,mode='lodge',heading='') {
    const {date,closed,rate}=day, set=sets[mode];
    const solar=sun(date,set.business), lunar=moon(date,set.business);
    const [high,low]=data.typicalWeather.byMonth[Number(date.slice(5,7))-1];
    const dark=solar.dark==null?'It never gets fully dark tonight.':'Dark enough for stars by '+time(solar.dark)+'.';
    const detail=closed?`<div class="facts"><p>Closed</p><p>${b.closed.reason}</p></div>`:
      `${light(solar)}
      <div class="facts"><p>${Math.floor(solar.duration/60)} h ${pad(solar.duration%60)} of daylight. ${dark}</p>
      <p>${disc(lunar)} Moon ${lunar.lit}% lit</p>
      <p>Typical for ${label(date,{month:'long'})}: ${high}° by day, ${low}° overnight.</p>
      ${events(day,lunar.lit,set).map(words=>'<p>'+words+'</p>').join('')}</div>
      ${rate?`<strong>${money(rate)}</strong>`:''}`;
    return `<article style="--i:${i}"><div class="night"><h3>${heading}${dateLabel(date)}</h3>${detail}</div></article>`;
  }
  function arithmetic(stay,bill,mode) {
    const rows=[];
    if(mode==='guided') {
      const n=stay.people;
      rows.push(`${bill.trip.name}: ${n} × ${money(bill.trip.price)} = ${money(bill.total)}`);
      return rows.map(x=>'<div>'+x+'</div>').join('')+
        `<p class="total">Total ${money(bill.total)}</p><p>For ${n===1?'one person':(words[n]||String(n)).toLowerCase()+' people'}. ${r.hold.replace('your nights','your day')}</p>`;
    }
    for(const [rate,n] of bill.rates) {
      const name=mode==='bach'?'':roomName(stay.room);
      const room=mode==='bach'?'the whole house':name.startsWith('The ')?'the '+name.slice(4):'a '+name;
      rows.push(`${count(n)} in ${room}: ${n} × ${money(rate)} = ${money(rate*n)}`);
    }
    if(bill.discount) rows.push(`Less ${r.longStay.percentOffRooms}% on the ${mode==='bach'?'house':'room'} for four nights or more: −${money(bill.discount)}`);
    const n=bill.dinners, dinner=r.dinner.perPerson*2;
    if(n) rows.push(`Dinner for two, ${count(n)}: ${n} × ${money(dinner)} = ${money(n*dinner)}`);
    if(bill.boards) rows.push('Supper board, Monday: '+money(r.mondaySupper.forTwo));
    const who=mode==='bach'?'For the whole house, up to six people.':'For two people, breakfast included.';
    return rows.map(x=>'<div>'+x+'</div>').join('')+
      `<p class="total">Total ${money(bill.total)}</p><p>${who} ${r.hold}</p>`;
  }
  if(planner) {
    const plan=$('#plan'), f=plan.elements, step=plan.querySelectorAll('button');
    const ask=$('#ask'), base=ask.getAttribute('href'), strip=$('#strip');
    const mode=()=>hero?setup():'lodge';
    f.arrive.value=preset?initial.arrive:ranges(mode()).start;
    let nights=preset && length?initial.nights:r.minNights, people=2;
    if(preset && roomName(initial.room)) {
      f.room.value=initial.room;
      f.dinner.checked=initial.dinner;
    }
    if(preset && start==='guided' && hero && tripOf(initial.trip)) {
      f.trip.value=initial.trip;
      people=initial.people;
    }
    function render() {
      const m=mode(), set=sets[m], guided=m==='guided';
      const t=guided?tripOf(f.trip.value):null;
      const stay={arrive:f.arrive.value,nights,room:m==='bach'?'house':f.room.value,
        dinner:m==='lodge' && f.dinner.checked,trip:t?.key,people};
      const limits=ranges(m);
      f.arrive.min=limits.today;
      f.arrive.max=limits.max;
      if(guided) people=stay.people=Math.min(t.max,Math.max(t.min,people));
      $('output').value=guided?people:nights;
      step[0].disabled=guided?people<=t.min:nights<=1;
      step[1].disabled=guided?people>=t.max:nights>=r.maxNightsInTool;
      const valid=validDate(stay.arrive,m);
      const rates=valid && m==='lodge'?season(stay.arrive,data).rates:{};
      const bill=!valid?null:guided?trip({date:stay.arrive,key:t.key,people},set):price(stay,set);
      const reason=valid?errorText(bill.error,bill.min,t):'Please choose your arrival date.';
      if(m==='lodge') for(const input of f.room) {
        input.parentElement.querySelector('b').textContent=valid && !bill.days[0].closed?money(rates[input.value]):'';
      }
      strip.replaceChildren();
      strip.classList?.toggle('trip',guided);
      if(valid && guided) {
        strip.style.setProperty('--n',bill.days.length);
        strip.innerHTML=bill.days.map((day,i)=>night(day,i,m,bill.days.length>1?`Day ${i?'two':'one'}, `:'')).join('');
      } else if(valid) {
        const leave=add(stay.arrive,nights);
        strip.style.setProperty('--n',nights);
        strip.innerHTML=bill.days.map((day,i)=>night(day,i,m)).join('')+
          `<article style="--i:${nights}"><h3>${dateLabel(leave)}</h3><p>Sun up ${time(sun(leave,set.business).rise)}.<br>Out ${b.hours.leave}.</p></article>`;
      }
      $('#bill').innerHTML=reason?'':arithmetic(stay,bill,m);
      $('#reason').textContent=reason;
      $('.live-plan [role=status]').textContent=reason||summary(stay,bill.total,m)+'.';
      ask.textContent=guided?'Ask about this trip':'Ask about these nights';
      if(reason) {
        ask.removeAttribute('href');
        ask.setAttribute('role','link');
        ask.setAttribute('aria-disabled','true');
        ask.setAttribute('aria-describedby','reason');
        ask.tabIndex=0;
      } else {
        ask.removeAttribute('role');
        ask.removeAttribute('aria-disabled');
        ask.removeAttribute('aria-describedby');
        ask.href=base+'?'+query(stay,m);
      }
    }
    plan.oninput=render;
    plan.onsubmit=e=>e.preventDefault();
    step.forEach((button,i)=>button.onclick=()=>{
      if(mode()==='guided') people+=i?1:-1;
      else nights+=i?1:-1;
      render();
    });
    render();
    if(typeof window!=='undefined') document.addEventListener('tio:change',render);
    $('.live-plan').hidden=false;
    $('.fallback').hidden=true;
    if(hero) $('#year').hidden=true;
  }

  const form=$('#enquire');
  if(!form) return;
  const f=form.elements;
  f.arrive.min=range.today;
  if(roomName(initial.room)||initial.room==='whole') f.room.value=initial.room;
  if(preset) {
    f.arrive.value=initial.arrive;
    if(start==='guided') {
      f.trip.value=initial.trip;
      f.people.value=initial.people;
    } else {
      f.nights.value=initial.nights;
      if(start==='lodge') {
        f.people.value=2;
        f.dinner.checked=initial.dinner;
      }
    }
  }
  function updateSummary() {
    const m=setup();
    const s={arrive:f.arrive.value,nights:f.nights.valueAsNumber,room:m==='bach'?'house':f.room.value,
      dinner:m==='lodge' && f.dinner.checked,trip:m==='guided'?f.trip.value:'',people:Number(f.people.value)};
    const box=$('#summary');
    box.hidden=true;
    f.arrive.min=ranges(m).today;
    if(!validDate(s.arrive,m)) return;
    let bill;
    if(m==='guided') {
      if(!tripOf(s.trip)||!Number.isInteger(s.people)) return;
      bill=trip({date:s.arrive,key:s.trip,people:s.people},sets[m]);
    } else {
      if(!Number.isInteger(s.nights)||s.nights<1||s.nights>r.maxNightsInTool) return;
      if(m==='lodge' && (!roomName(s.room)||f.people.value!=='2')) return;
      if(m==='bach' && s.people>6) return;
      bill=price(s,sets[m]);
    }
    if(!bill.error) {
      box.hidden=false;
      $('#summary span').textContent=summary(s,bill.total,m);
      $('#summary a').href='../index.html?'+query(s,m)+'#stay-planner';
    }
  }
  function error(input,message) {
    const el=document.getElementById(input.name+'-error');
    if(!el) return;
    el.textContent=message;
    input.setAttribute('aria-invalid',String(!!message));
  }
  form.oninput=e=>{
    error(e.target,'');
    updateSummary();
  };
  form.onsubmit=e=>{
    e.preventDefault();
    const m=setup();
    error(f.guest,f.guest.value.trim()?'':'Please tell us your name.');
    error(f.email,!f.email.value?'Please enter your email address.':
      f.email.validity.valid?'':'Please enter a valid email address.');
    error(f.arrive,f.arrive.validity.valid?'':'Please choose your arrival date.');
    error(f.people,f.people.validity.valid?'':'Please enter a whole number of one or more.');
    error(f.nights,m==='guided'||f.nights.validity.valid?'':'Please enter a whole number of one or more.');
    const people=Number(f.people.value);
    if(m==='bach' && people>6) error(f.people,'The house sleeps six.');
    if(f.arrive.value && f.arrive.validity.valid) {
      if(m==='guided') {
        const t=tripOf(f.trip.value);
        if(t) {
          const bill=trip({date:f.arrive.value,key:t.key,people:people||t.min},sets[m]);
          if(bill.error==='season') error(f.arrive,errorText('season'));
          else if(bill.error && people) error(f.people,errorText(bill.error,0,t));
        }
      } else {
        const n=f.nights.valueAsNumber;
        const bill=price({arrive:f.arrive.value,nights:Math.min(n||1,366),
          room:m==='bach'?'house':f.room.value||'tarn',dinner:false},sets[m]);
        if(bill.error==='closed') error(f.arrive,errorText('closed'));
        else if(bill.error && n && f.nights.validity.valid) error(f.nights,errorText(bill.error,bill.min));
      }
    }
    const first=form.querySelector('[aria-invalid=true]');
    if(first) return first.focus();
    $('#questions').hidden=true;
    $('#thanks').hidden=false;
    $('#thanks').focus();
  };
  updateSummary();
  if(typeof window!=='undefined') document.addEventListener('tio:change',()=>{
    for(const input of [f.arrive,f.nights,f.people]) error(input,'');
    updateSummary();
  });
  form.hidden=false;
})();
