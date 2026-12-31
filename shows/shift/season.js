const shows=[
 ['Red Shift','red',12,55,'A dancer in white trails a wave of vermilion powder','A white floor and a handful of red pigment. Every landing leaves a mark. By the last solo you can trace the whole dance with your eye.'],
 ['Still Point','turn',19,45,'A soloist turns beside a long black curtain','A curtain takes 45 minutes to cross the stage. As the space closes in, a dancer has to find room for the same eight steps. Sit close enough and you’ll hear her counting.'],
 ['All In','leap',26,60,'The company leaps across a sunlit floor','Five dancers have learnt the same phrase from five different people. On Friday they try to agree on a version. On Saturday the youngest dancer gets the final say.']
].map(([name,pic,d,min,alt,copy])=>({name,pic,d,min,alt,copy,date:d+'–'+(d+1)+' March 2027'}))
const $=s=>document.querySelector(s),modal=$('dialog')
function photo(s){return [640,1200,2000].map(w=>s.pic+'-'+w+'.webp '+w+'w').join(',')}
$('#works').innerHTML=shows.map((s,i)=>`<article><img loading="lazy" src="${s.pic}-1200.webp" srcset="${photo(s)}" sizes="(max-width:700px) 100vw,45vw" alt="${s.alt}"><div><strong>${s.date} · ${s.min} min</strong><h3>${s.name}</h3><p>${s.copy}</p><a class="notes7" href="programme/#${s.pic}">Read the programme</a><button class="go" data-show="${i}">Choose seats · $42</button></div></article>`).join('')
let current=0
document.querySelectorAll('.cycle button').forEach((b,i)=>b.onclick=()=>{
 current=(current+(i?1:2))%3
 const s=shows[current],img=$('#lead')
 img.srcset=photo(s);img.alt=s.alt
 $('h1').innerHTML=s.name.replace(' ','<br>')
 $('#when').textContent=s.date
 $('.cycle span').textContent='0'+(current+1)+' / 03'
 document.querySelectorAll('.poster button.go,nav button').forEach(btn=>btn.dataset.show=current)
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches) $('.title h1').animate([{opacity:0,translate:'0 18px'},{opacity:1,translate:'0 0'}],{duration:360})
})
$('.close').onclick=()=>modal.close()
document.querySelectorAll('[data-show]').forEach(b=>b.onclick=()=>{booking(shows[b.dataset.show]);modal.showModal()})
function booking(s,day=0,picks=[]){
 const times=['Friday '+s.d+' March · 7.30 pm','Saturday '+(s.d+1)+' March · 3 pm']
 $('#book').innerHTML=`<small>Demo only · No payment or reservation</small><h2 id="name">${s.name}</h2><select aria-label="Performance">${times.map(t=>'<option>'+t+'</option>').join('')}</select><small>NZ$42 per seat · A1 and A8 are wheelchair spaces.</small><div class="stage">Stage</div><div class="seats"></div><small>Grey seats taken · Black seats selected</small><div class="row" aria-live="polite"></div><button class="go">Make sample pass</button>`
 const sel=$('select')
 sel.selectedIndex=day
 sel.onchange=()=>{booking(s,sel.selectedIndex);queueMicrotask(()=>$('.choice7')?.focus())}
 function total(){$('.row').textContent=(picks.join(', ')||'Choose up to four seats')+'  ·  NZ$'+42*picks.length;$('#book .go').disabled=!picks.length}
 for(let i=0;i<40;i++){
 const id='ABCDE'[Math.floor(i/8)]+(i%8+1),b=document.createElement('button')
 const access=i===0||i===7
 b.disabled=!access&&(i*13+s.d+day*7)%17<5
 b.textContent=id;b.setAttribute('aria-label',id+(access?' wheelchair space':'')+(b.disabled?' taken':''))
 b.setAttribute('aria-pressed',picks.includes(id))
 b.onclick=()=>{
 if(picks.includes(id)) picks.splice(picks.indexOf(id),1)
 else if(picks.length<4)picks.push(id)
 else { $('.row').textContent='Four seats maximum. Deselect one to change.';return }
 b.setAttribute('aria-pressed',picks.includes(id));total()
 }
 $('.seats').append(b)
 }
 total()
 $('#book .go').onclick=async()=>{
 $('#book').innerHTML='<h2 id="name">Your pass</h2><canvas width="1000" height="700"></canvas><p></p><div class="row"><button>Edit seats</button><a download="margin-dance-sample.png" class="go">Save PNG ↓</a></div><small>This sample pass is not valid for entry.</small>'
 $('#book p').textContent=s.name+' · '+times[day]+' · '+picks.join(', ')+' · NZ$'+picks.length*42
 const c=$('canvas'),g=c.getContext('2d')
 g.fillStyle='#ff4528';g.fillRect(0,0,1000,700);g.fillStyle='#111';g.font='bold 38px Arial'
 g.fillText('Margin Dance     /     The Paint Hall     /     2027',40,75)
 g.font='170px Anton';g.fillText(s.name.toUpperCase(),35,295,930)
 g.font='52px Arial';g.fillText(times[day],40,410);g.fillText('Seats   '+picks.join('   '),40,490)
 g.fillRect(40,570,920,3);g.font='bold 38px Arial';g.fillText('SAMPLE   /   NOT VALID FOR ENTRY',40,650)
 $('#book a').href=c.toDataURL()
 $('#book button').onclick=()=>booking(s,day,picks)
 $('#book a').focus()
 }
}

const work=new URLSearchParams(location.search).get('work')
if(work && /^[012]$/.test(work)){booking(shows[+work]);modal.showModal()}
