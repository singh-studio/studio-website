(function(){
'use strict';
const $=q=>document.querySelector(q);
const form=$('#planner'),canvas=$('#tables'),range=$('#guests'),date=$('#date');
const PRICE={78:'Short menu',105:'Full table'};
const money=n=>'NZ$'+n.toLocaleString('en-NZ');
/* the next eight Friday and Saturday evenings */
/* the holiday weekends at the start of January 2027 are not offered */
const d=new Date(Math.max(Date.now(),new Date(2027,0,14,12).getTime()));
for(let i=0;i<8;){d.setDate(d.getDate()+1);if(d.getDay()<5)continue;date.add(new Option(d.toLocaleDateString('en-NZ',{weekday:'long',day:'numeric',month:'long',year:'numeric'})));i++}
if(new URLSearchParams(location.search).get('menu')==='105')form.menu.value='105';
function read(){
  const n=+range.value,two=form.seating.value==='two',menu=+form.menu.value;
  const seats=two?'Two tables, '+Math.ceil(n/2)+' and '+Math.floor(n/2):'One long table of '+n;
  return{n,two,menu,seats,total:n*menu,date:date.value,notes:form.notes.value.trim()};
}
let queued=0,lastKey='';
function paint(){
  queued=0;
  const s=read(),w=canvas.parentElement.clientWidth,narrow=w<760;
  const world=Table.party(s.n,s.two,s.menu,narrow);
  const key=[s.n,s.two,s.menu,w].join();
  if(key===lastKey)return;lastKey=key;
  let k,h,rot=0;
  if(narrow){const len=world.half*2;k=Math.min(w/940,1100/len);h=len*k}
  else{rot=-Math.PI/2;k=Math.min(w/3300,.6);h=(world.halfW*2+(s.two?0:60))*k}
  canvas.style.height=Math.round(h)+'px';
  if(window.Table)Table.still(canvas,world,{cx:0,cy:0,zoom:k,rot,t:1.15});
  canvas.setAttribute('aria-label','The table from above. '+s.seats+' places, set for the '+PRICE[s.menu].toLowerCase()+'.');
}
function update(){
  const s=read();
  $('#count').textContent=s.n;
  $('#less').disabled=s.n<=12;$('#more').disabled=s.n>=30;
  $('#total').textContent=money(s.total);
  $('#working').textContent=s.n+' guests at '+money(s.menu)+' each, for food. Drinks are charged separately.';
  $('#setting').textContent=s.seats+'.';
  $('#summary').hidden=true;
  if(!queued)queued=requestAnimationFrame(paint);
}
form.addEventListener('input',update);
for(const [id,step] of[['#less',-1],['#more',1]])$(id).addEventListener('click',()=>{range.value=+range.value+step;update()});
function text(){
  const s=read();
  return['Banked, private dining in Te Aro','Date: '+s.date+', from 6 pm','Guests: '+s.n,'Seating: '+s.seats,'Menu: '+PRICE[s.menu]+', '+money(s.menu)+' a guest','Food total: '+money(s.total),'Drinks: charged separately','Food notes: '+(s.notes||'None'),'Nothing has been sent to Banked.'].join('\n');
}
form.addEventListener('submit',e=>{
  e.preventDefault();
  const s=read(),list=$('#rows');list.textContent='';
  for(const [a,b] of[['Date',s.date+', from 6 pm'],['Guests',s.n],['Seating',s.seats],['Menu',PRICE[s.menu]+', '+money(s.menu)+' a guest'],['Food total',money(s.total)],['Drinks','Charged separately'],['Food notes',s.notes||'None']]){
    const t=document.createElement('dt'),v=document.createElement('dd');t.textContent=a;v.textContent=b;list.append(t,v)}
  $('#copied').textContent='';
  const box=$('#summary');box.hidden=false;box.focus({preventScroll:true});box.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
});
$('#copy').addEventListener('click',async()=>{
  let ok=true;
  try{await navigator.clipboard.writeText(text())}catch(e){
    const t=document.createElement('textarea');t.value=text();document.body.append(t);t.select();ok=document.execCommand('copy');t.remove()}
  $('#copied').textContent=ok?'Copied.':'Copying did not work here. You can select the text above instead.';
});
$('#print').addEventListener('click',()=>print());
let wait;addEventListener('resize',()=>{clearTimeout(wait);wait=setTimeout(paint,200)});
update();
})();
