const $=q=>document.querySelector(q),all=q=>document.querySelectorAll(q);
if($('.river')){
 for(const b of all('[data-hours]'))b.onclick=()=>{
  for(const other of all('[data-hours]'))other.setAttribute('aria-pressed',b===other);
  for(const a of all('article'))a.hidden=b.dataset.hours!=='all'&&a.dataset.time!==b.dataset.hours;
 };
 for(const button of all('article button'))button.onclick=()=>{
  const a=button.closest('article');
  $('#activity').textContent=a.querySelector('strong').textContent+' · '+a.querySelector('h3').textContent;
  $('#result').textContent='';$('select').selectedIndex=0;
  $('select').dispatchEvent(new Event('change'));
  $('#meeting').textContent=['Old bridge · 9 am','Red gate · 8.30 am','Lookout · 8 am'][[...all('article')].indexOf(a)];
  $('dialog').showModal();
 };
 $('select').onchange=()=>$('#result').textContent='';
 const day=new URLSearchParams(location.search).get('day');
 if(day && /^[012]$/.test(day))all('article button')[+day].click();
 $('#register').onclick=()=>$('#result').textContent='Sample party of '+$('select').value+' for '+$('#activity').textContent+'. Bring your lunch and a warm layer. No places were reserved.';
}
