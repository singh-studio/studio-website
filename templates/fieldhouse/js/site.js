document.addEventListener('DOMContentLoaded', () => {
  'use strict';
  const $ = (q, root=document) => root.querySelector(q);
  const all = q => [...document.querySelectorAll(q)];
  const html = document.documentElement;
  const config = $('footer').dataset;
  const scales = Object.fromEntries(config.scales.split(',').map(s=>s.split('=')));
  const menu = $('#menu'), opener = $('.menu-button');
  const builder = $('.builder'), form = $('#start'), attached = $('.attached');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const value = TIO.value;
  const storageKey = TRYON.slug+':plan';
  let setup, state, sendPlan;

  opener.addEventListener('click', event=>{
    event.preventDefault();
    menu.showModal();
    opener.setAttribute('aria-expanded','true');
  });
  menu.addEventListener('close',()=>opener.setAttribute('aria-expanded','false'));
  menu.addEventListener('click', e=>{ if (e.target.closest('a')) menu.close(); });
  let lastY = scrollY;
  addEventListener('scroll',()=>{
    if (Math.abs(scrollY-lastY)<8) return;
    $('header').classList.toggle('away',scrollY>lastY && scrollY>120);
    lastY = scrollY;
  },{passive:true});

  const hours = config.hours.split(',').map(pair=>pair.split(' ').map(t=>{
    const [h,m] = t.split(':').map(Number);
    return h*60+m;
  }));
  const dayHours = [null,hours[0],hours[0],hours[0],hours[0],hours[1],hours[2]];
  const dateText = d => d.toLocaleDateString('en-NZ',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long'}).replace(',', '');
  const time = n => (Math.floor(n/60)%12||12)+(n%60?'.'+String(n%60).padStart(2,'0'):'')+(n>=720?'pm':'am');
  const words = 'Zero One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve'.split(' ');
  function refreshTime() {
    const local = StudioCalendar.local(new Date(),config.zone);
    const {today,open,next,starts,reply,nextClass,summer} = StudioCalendar.schedule(local,dayHours,config.holidays);
    const day = dateText(next);
    const back = time(starts)+' '+(summer || next-local.date>6*86400000 ? day : day.split(' ')[0]);
    $('.status').textContent = open ? 'Open till '+time(today[1]) : 'Closed, back '+back;
    for (const el of all('.clock')) {
      el.hidden=false;
      if (el.querySelector('svg')) el.classList.add('updated');
      el.querySelector('svg')?.remove();
      el.insertAdjacentHTML('afterbegin',Dials.clock(local.minute,today));
      $('.centre',el).textContent = time(local.minute);
      el.nextElementSibling.textContent = open ? 'Open now, till '+time(today[1])+'.' :
        summer ? 'Closed for the summer break. Back '+day+'.' : 'Closed now. Back at '+back+'.';
    }
    for (const el of all('[data-class]')) {
      const [h,m=0] = el.dataset.time.slice(0,-2).split('.').map(Number);
      el.textContent = dateText(nextClass([2,4,6][el.dataset.class],(h%12+(el.dataset.time.endsWith('pm')?12:0))*60+m));
    }
    for (const el of all('.reply')) el.textContent='by '+dateText(reply);
    const years = local.date.getUTCFullYear()-Number(config.since);
    for (const el of all('.years')) el.textContent=words[years]||years;
  }
  refreshTime();
  setInterval(refreshTime,60000);

  function showPlan(plan, justAdded) {
    if (!attached) return;
    attached.hidden = !plan || plan.setup!==setup;
    if (attached.hidden) return;
    if (justAdded && location.hash==='#start') history.replaceState(null,'',location.pathname+location.search);
    $('.added').hidden = !justAdded;
    $('.selected').textContent = plan.items;
    $('.cost').textContent = plan.price;
    if (justAdded) {
      resetThanks();
      attached.focus();
      attached.scrollIntoView({block:'center'});
    }
  }
  function forget() {
    attached.hidden = true;
    try { sessionStorage.removeItem(storageKey); } catch {}
  }
  function resetThanks() {
    $('.confirmation').classList.remove('done');
    if (location.hash==='#thanks') history.replaceState(null,'',location.pathname);
  }
  if (form) {
    if ($('#plan-slot')) {
      const narrow=matchMedia('(max-width:740px)');
      const positionPlan=()=>narrow.matches ? $('.confirmation').before(attached) : $('#plan-slot').append(attached);
      positionPlan();
      narrow.addEventListener('change',positionPlan);
    }
    $('.remove').onclick = ()=>{ forget(); $('#person').focus(); };
    /* on a wide screen the plan sits in the side column, after the form, so Tab carries on to the form */
    $('.remove').onkeydown = e=>{
      if (e.key==='Tab' && !e.shiftKey && $('#plan-slot')?.contains(attached)) { e.preventDefault(); $('#person').focus(); }
    };
    $('.again').onclick = e=>{
      e.preventDefault();
      resetThanks();
      $('#person').focus();
    };
    if (new URLSearchParams(location.search).get('class')==='full') {
      $('textarea').value='Thursday class waitlist';
    }
    form.noValidate=true;
    form.addEventListener('submit',event=>{
      event.preventDefault();
      let first;
      for (const el of [$('#person'),$('#email')]) {
        const valid = el.validity.valid && !!el.value.trim() && (el.type!=='email' || /^\S+@\S+\.\S+$/.test(el.value.trim()));
        el.setAttribute('aria-invalid',String(!valid));
        $('#'+el.getAttribute('aria-describedby')).hidden=valid;
        if (!valid && !first) first=el;
      }
      if (first) return first.focus();
      $('.who').textContent=', '+$('#person').value.trim();
      forget();
      form.reset();
      $('.confirmation').classList.add('done');
      $('.confirmation').focus();
    });
    form.addEventListener('input',event=>{
      const id=event.target.getAttribute('aria-describedby');
      if (id && event.target.validity.valid) {
        $('#'+id).hidden=true;
        event.target.removeAttribute('aria-invalid');
      }
    });
  }

  function planner() {
    const cfg = value('planner'), week = value('week');
    const money = n=>PlannerCore.formatMoney(n,cfg.locale,cfg.currency);
    const defaults=cfg.defaults;
    state = {selected:Object.fromEntries(defaults.selected.map(k=>[k,true])),qty:{...defaults.qty},termIndex:defaults.termIndex};
    const controls = document.createElement('div');
    controls.className='choices';
    const dispatch=$('.dispatch'), submit=$('button',dispatch);
    const patterns=builder.dataset.patterns.split('|').map(s=>s.split(' '));
    const quantities={sessions:'personal session',classes:setup==='run'?'group run':'class'};
    const rows = new Map();
    for (const item of cfg.items) {
      const row=document.createElement('div');
      const {id,name,note,billing,type,price} = item;
      const toggle=type==='toggle';
      const noun=quantities[id];
      row.className='option';
      row.innerHTML='<div><label for="opt-'+id+'"></label><span class="amount"></span><p id="note-'+id+'"></p></div>'+
        (toggle ? '<input type="checkbox" id="opt-'+id+'" aria-describedby="note-'+id+'">' :
          '<div class="stepper"><button type="button" aria-label="One fewer '+noun+'">−</button><output id="opt-'+id+'"></output><button type="button" aria-label="One more '+noun+'">+</button></div>');
      $('label',row).textContent=name;
      $('p',row).textContent=note;
      const amount = money(PlannerCore.toCents(price))+(billing==='once'?' once':toggle?' a week':' each');
      rows.set(id,{row,amount});
      controls.append(row);
      if (toggle) {
        const input=$('input',row);
        input.onclick=e=>{
          if (input.getAttribute('aria-disabled')==='true') return e.preventDefault();
          state.selected[id]=input.checked;
          update(true);
        };
        row.onclick=e=>{ if (!e.target.closest('input,label')) input.click(); };
      } else {
        state.qty[id]=PlannerCore.clampQty(item,state.qty[id]);
        row.querySelectorAll('button').forEach((button,i)=>{
          button.onclick=()=>{
            if (button.getAttribute('aria-disabled')==='true') return;
            state.qty[id]=PlannerCore.clampQty(item,state.qty[id]+(i?1:-1));
            update(true);
          };
        });
      }
    }
    const terms = document.createElement('fieldset');
    terms.innerHTML='<legend class="h3">Term</legend><div></div>';
    cfg.terms.forEach((term,i)=>{
      const label=document.createElement('label');
      label.innerHTML='<input type="radio" name="term"><b></b><span></span>';
      $('b',label).textContent=term.label;
      $('span',label).textContent=term.sub;
      const radio=$('input',label);
      radio.checked=i===state.termIndex;
      radio.onchange=()=>{ state.termIndex=i; update(true); };
      $('div',terms).append(label);
    });
    controls.append(terms);
    function update(changed) {
      for (const item of cfg.items) {
        const {id,min,max}=item, {row,amount}=rows.get(id);
        const covered = cfg.items.some(i=>state.selected[i.id] && i.includes?.includes(id));
        $('.amount',row).textContent=covered?'Included with the programme':amount;
        if (item.type==='toggle') {
          const input=$('input',row);
          input.checked=covered||!!state.selected[id];
          input.setAttribute('aria-disabled',String(covered));
        } else {
          $('output',row).value=state.qty[id];
          row.querySelectorAll('button').forEach((button,i)=>button.setAttribute('aria-disabled',String(state.qty[id]===(i?max:min))));
        }
      }
      const {lines,weeks,weeklyCents,onceCents,termTotalCents,savedCents}=PlannerCore.computeTotals(cfg,state);
      const {days,minutes}=weekShape(state,week);
      const weekly=money(weeklyCents), total=money(termTotalCents);
      const pattern=patterns[days-1]||[];
      const duration=[minutes>=60 ? Math.floor(minutes/60)+(minutes<120?' hour':' hours') : '',
        minutes%60 ? minutes%60+' minutes':''].filter(Boolean).join(' ')||'0 hours';
      const list = new Intl.ListFormat('en-GB').format(pattern);
      const timing=duration+' of your 168'+(days?', across '+list:'')+'. ';
      const tests=weeks/4;
      const saving=savedCents?', '+money(savedCents)+' less than paying month to month':'';
      const once=onceCents?' and '+money(onceCents)+' once':'';
      const summary=timing+weeks+' weeks, with '+(tests===1?'one progress test':words[tests].toLowerCase()+' progress tests')+'. '+
        (onceCents?money(onceCents)+' once. ':'')+total+' in all'+saving+'.';
      const empty=!lines.length;
      $('.summary').textContent=empty?'Nothing picked yet. Most people start with the programme.':summary;
      $('.cap').hidden=days<6;
      $('.sr',builder).textContent='Each week '+weekly+'. '+words[days]+' training day'+(days===1?'':'s')+', '+duration+'. '+total+' in all.';
      $('.dispatch strong').textContent=weekly+' a week'+once;
      submit.disabled=empty;
      const face=$('.plan-face'), number=$('b',face);
      if (changed && number.textContent!==weekly && !reduced.matches) {
        number.animate([{transform:'translateY(40%)',opacity:0},{transform:'translateY(0)',opacity:1}],{duration:320,easing:'cubic-bezier(.16,1,.3,1)'});
      }
      number.textContent=weekly;
      face.classList.toggle('wide',weekly.length>6);
      const art=Dials.week(0,empty?0:weeks,pattern);
      if (face.dataset.art!==art) {
        face.dataset.art=art;
        $('svg',face).remove();
        face.insertAdjacentHTML('afterbegin',art);
        if (changed) face.classList.add('changed');
      }
      sendPlan = {setup,items:lines.filter(l=>!l.included).map(l=>l.name+(state.qty[l.id]?' × '+l.count:'')).join(', '),
        price:weeks+' weeks, '+weekly+' a week'+once+'. '+total+' in all.'};
    }
    update(false);
    $('.choices, .fallback',builder).replaceWith(controls);
    dispatch.hidden=false;
    submit.onclick=()=>{
      try { sessionStorage.setItem(storageKey,JSON.stringify(sendPlan)); } catch {
        if (!form) {
          const url=new URL($('.top .book').href);
          url.searchParams.set('plan',JSON.stringify(sendPlan));
          location.assign(url);
          return;
        }
      }
      if (form) showPlan(sendPlan,true);
      else location.assign($('.top .book').href);
    };
  }

  function personalise() {
    html.style.setProperty('--head-scale',scales[value('type')]||1);
    html.classList.toggle('long-name',$('.top .brand').textContent.trim().length>20);
    if (setup===value('setup')) return;
    setup=value('setup');
    html.dataset.coaching=setup;
    for (const el of all('[data-for]')) el.hidden=!el.dataset.for.split(' ').includes(setup);
    const log=value('log');
    for (const el of all('[data-gauge]')) {
      el.dataset.original ??= $('svg',el).outerHTML;
      $('svg',el).outerHTML=log ? Dials.gauge(log[el.dataset.gauge]) : el.dataset.original;
    }
    for (const el of all('.class-unit')) el.textContent=setup==='run'?'a run':'a class';
    for (const el of all('.examples')) el.hidden=setup!=='strength';
    for (const el of all('[data-service]')) {
      const s=value('services').find(s=>s.id===el.dataset.service);
      $('h3',el).textContent=s.name;
      $('.price',el).textContent='From '+s.price;
      $('p:last-child',el).textContent=s.text;
    }
    for (const el of all('[data-alternate]')) {
      el.dataset.original ??= el.textContent;
      el.textContent=setup==='strength' ? el.dataset.original : value(el.dataset.alternate);
    }
    if ($('.hero-face')) $('.hero-face svg').outerHTML=Dials.week(value('heroHours'));
    if (builder) planner();
    if (form) {
      let plan;
      try { plan=JSON.parse(new URLSearchParams(location.search).get('plan')||sessionStorage.getItem(storageKey)); } catch {}
      showPlan(plan,!!plan && !!$('#plan-slot'));
    }
  }
  personalise();
  if (builder) {
    const dock = () => {
      const choices=$('.choices');
      if (choices) $('.dispatch').classList.toggle('docked',scrollY>0 && choices.getBoundingClientRect().top < innerHeight*.6);
    };
    dock();
    addEventListener('scroll',dock,{passive:true});
    addEventListener('resize',dock);
  }
  document.addEventListener('tio:change',personalise);

  if (!reduced.matches && 'IntersectionObserver' in window) {
    html.classList.add('motion');
    const items=all('.photo,.dial,h2');
    const observer=new IntersectionObserver(entries=>{
      for (const entry of entries) if (entry.intersectionRatio>=.4) {
        entry.target.classList.add('seen');
        observer.unobserve(entry.target);
      }
    },{threshold:.4});
    items.forEach(el=>observer.observe(el));
    setTimeout(()=>items.forEach(el=>{
      if (el.getBoundingClientRect().top<innerHeight) el.classList.add('seen');
    }),2500);
  }
});
