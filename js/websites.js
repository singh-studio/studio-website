(()=>{
 const $=s=>document.querySelector(s);

 // Help me choose
 const chooser=$('#priority');
 if(chooser){
  const options={
   sites:['Explore 15 designs','Sites starts with a design you can try today. Choose one and I’ll adapt it to your business in 2–3 weeks, from NZ$3,500.','../website-templates/'],
   signature:['Explore Signature','Signature gives you an original design, up to 12 pages and a feature such as a searchable directory, from NZ$7,500.','../signature/'],
   experience:['Explore Experience','If you’re picturing something people can explore, play with or walk through, look at Experience, which I quote for each job.','../experience/'],
   repair:['Describe the problem','Send the site address and tell me what’s wrong. Small changes start at NZ$150.','../index.html?about=website%20fix#contact'],
   unsure:['Ask Kris for advice','Tell me what people struggle to find or do. I’ll help you decide whether a small change would be enough.','../index.html?about=website%20advice#contact']
  };
  const show=()=>{
   const item=options[chooser.value];
   $('#advice').innerHTML=item?'<p>'+item[1]+'</p><a class="btn btn-solid" href="'+item[2]+'">'+item[0]+'</a>'+(chooser.value==='signature'?' <a class="editlink6" href="../website-templates/">View the 15 designs</a>':''):'';
  };
  chooser.onchange=show;
  show();
 }

 // Open the comparison when it is linked to
 const compare=$('#compare');
 if(compare){
  const open=()=>{if(location.hash==='#compare')compare.open=true};
  open();
  addEventListener('hashchange',open);
  for(const link of document.querySelectorAll('a[href="#compare"]'))link.addEventListener('click',()=>compare.open=true);
 }

 // Editing sample
 for(const [id,tag] of [['#event6','strong'],['#place6','span']]){
  const input=$(id);
  if(input)input.oninput=()=>$('.live6 '+tag).textContent=input.value.trim()||'—';
 }

 // Show once how editing works: the event name types itself in, ending on the text already there.
 const demo=$('.sample6'),field=$('#event6')
 if(demo&&field&&'IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&!location.hash&&demo.getBoundingClientRect().top>=innerHeight){
  const full=field.value,preview=$('.live6 strong')
  let timer=0,over=false
  const stop=()=>{
   if(over)return
   over=true;io.disconnect()
   if(!timer)return
   clearInterval(timer);field.value=preview.textContent=full
   demo.removeAttribute('aria-hidden')
  }
  const io=new IntersectionObserver(([entry])=>{
   if(!entry.isIntersecting||over||timer||document.hidden)return
   io.disconnect()
   // Hold the preview's height so nothing below moves while it types.
   preview.style.minHeight=preview.offsetHeight+'px'
   demo.setAttribute('aria-hidden','true')
   let n=0
   field.value='';preview.textContent='\u00a0'
   timer=setInterval(()=>{
    field.value=preview.textContent=full.slice(0,++n)
    if(n>=full.length)stop()
   },1200/full.length)
  },{threshold:.5})
  io.observe(demo)
  for(const type of ['pointerdown','touchstart','focusin'])demo.addEventListener(type,stop,{passive:true})
  addEventListener('keydown',e=>{if(e.key==='Tab')stop()})
  addEventListener('beforeprint',stop)
  addEventListener('hashchange',stop)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 }

 // NDCU news topic filters
 const topics=document.querySelectorAll('.nd-reader button');
 for(const b of topics)b.onclick=()=>{
  for(const t of topics)t.setAttribute('aria-pressed',t===b);
  for(const d of document.querySelectorAll('.nd-posts>div'))d.hidden=d.dataset.topic!==b.textContent;
 };
})();
