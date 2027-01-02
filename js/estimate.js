/* Estimate for Signature and Experience. Needs js/main.js for CONFIG, track and makeEnquirySender. */
(()=>{
const drafts=new Map();
const storeKey=search=>'estimate8:'+search;
function recall(search){try{return JSON.parse(sessionStorage.getItem(storeKey(search)))}catch{return null}}

// Example sites a visitor can arrive from.
const gallery={
 shift:{name:'Margin Dance',site:'signature',img:'../signature/screens/margin-home-1000.webp',w:1000,h:606,alt:'The Margin Dance home page with its Red Shift season'},
 ember:{name:'Banked',site:'signature',img:'../signature/ember/table-still.jpg',w:1400,h:1000,alt:'A long table set for dinner, seen from above, from the Banked design'},
 'out-loud':{name:'Out Loud',site:'signature',img:'../signature/screens/outloud-home-1000.webp',w:1000,h:625,alt:'A story set in large letters on tomato red, from the Out Loud design'},
 'side-a':{name:'Side A',site:'experience',img:'../websites/img/player.svg',w:179,h:150,alt:'The Side A cassette player design'},
 forma:{name:'Forma',site:'experience',img:'../websites/img/room.webp',w:1672,h:941,alt:'A lamp lighting a bedside table, from the Forma design'},
 ridge:{name:'Ridge Observatory',site:'experience',img:'../experience/img/ridge-1000.webp',w:1000,h:563,alt:'The Milky Way through the open roof of an observatory lit in red, from the Ridge Observatory design'},
 riverwork:{name:'Riverwork',site:'experience',img:'../websites/img/river-1200.webp',w:1200,h:900,alt:'A planted river bank below snowy mountains, from the Riverwork design'},
 fairlead:{name:'The Fairlead Fund',site:'experience',img:'../experience/img/fairlead-1000.webp',w:1000,h:563,alt:'A drawn fern beside the figure 186,000, from the Fairlead Fund annual report'}
};
// What each example shows that the starting price leaves out.
const outside={
 ember:['Live price and table plan','Banked’s live price and table plan are a custom feature, so they’re not in this price.'],
 shift:['Choosing seats on a plan','Choosing seats on a plan is a custom feature, so it’s not in this price.'],
 'out-loud':['Online registration','Online registration for volunteers is a custom feature, so it’s not in this price.'],
 'side-a':['3D model','Side A uses a 3D model. Making one of your product is quoted separately.'],
 forma:['3D models','Forma uses 3D models. Making them for your space is quoted separately.'],
 ridge:['Night sky and live bookings','Ridge’s night sky and star chart are custom work, and its dates are samples. I’ll give you a fixed price after we’ve talked.'],
 riverwork:['3D river and planting tool','Riverwork’s 3D river and planting control are custom work. I’ll give you a fixed price after we’ve talked.'],
 fairlead:['Scrolling report, charts and map','The Fairlead Fund’s scrolling story, charts, region map and PDF edition are custom work. I’ll give you a fixed price after we’ve talked.']
};
const care=[['As needed','No monthly fee. Occasional changes at NZ$150/hour, one hour minimum.',0],['Care','Monthly checks and up to an hour of changes',150],['Care Plus','Up to four hours and quarterly reporting',450],['Partner','About 14 hours across your site and communications, three-month minimum',null]];
const features=['Something people can explore or play with','A story told as you scroll','An interactive map','Booking or a guest list','Not sure yet'];
const preset={ridge:[3],'side-a':[0,1],forma:[0]};

// Sends through the live sender. A failure keeps what was typed.
function request(form,button,output,fields,transport){
 if(button.disabled||transport.blocked(button))return;
 const {name,email,need,timing,message,about}=fields;
 const subject=('Singh Studio enquiry — '+need+' — '+name).replace(/[\r\n]/g,' ');
 const body=[name,email,need,about&&about!==need?'About '+about:'','Preferred start — '+timing,message].filter(Boolean).join('\n');
 const show=(text,kind)=>{
  output.hidden=false;
  output.dataset.result=kind;
  output.tabIndex=-1;
  output.textContent=text;
  output.focus();
 };
 if(!CONFIG.web3formsKey){
  show('Please email kris@singhstudio.co.nz directly. Online enquiries are unavailable.','failure');
  return;
 }
 output.hidden=true;
 button.disabled=true;
 const locked=[...form.querySelectorAll('input:not([type=hidden]),select,textarea,#edit4')].filter(field=>!field.disabled);
 locked.forEach(field=>field.disabled=true);
 const failed=()=>{
  locked.forEach(field=>field.disabled=false);
  button.disabled=false;
  button.removeAttribute('aria-disabled');
  show('That didn’t send. Try again, or write to kris@singhstudio.co.nz.','failure');
 };
 return transport.send({
  btn:button,err:output,fields,subject,mailBody:body,
  formData(){
   const data=new FormData();
   const values={access_key:CONFIG.web3formsKey,subject,name,email,need,timing,message,context:about};
   for(const [key,value] of Object.entries(values))data.append(key,value);
   return data;
  },
  onSent(restore){
   restore();
   button.hidden=true;
   button.style.display='none';
   show('Thanks, '+name+'. I’ll reply within one business day. No payment has been taken.','sent');
  },
  onFailed:failed
 }).catch(failed);
}

function start(){
const root=document.querySelector('#flow'),params=new URLSearchParams(location.search);
const pick=params.get('example'),chosen=Object.hasOwn(gallery,pick)?gallery[pick]:null;
const id=chosen?.site||params.get('site');
if(id!=='signature'&&id!=='experience'){
 root.innerHTML='<div class="chooser"><h1>Plan your website</h1><p>Which website?</p><ul>'+
  [['../website-templates/','Sites','From NZ$3,500 · 2–3 weeks'],['?site=signature','Signature','From NZ$7,500 · 5–7 weeks'],['?site=experience','Experience','By quote · 8–14 weeks']]
  .map(([href,name,note])=>'<li><a href="'+href+'"><strong>'+name+'</strong><span>'+note+'</span></a></li>').join('')+'</ul></div>';
 return;
}
const exp=id==='experience',sig=id==='signature',tag=sig?'Signature':'Experience';
// Experience is quoted, so it has no starting figure.
const base=sig?7500:null;
const money=n=>'NZ$'+n.toLocaleString('en-NZ');
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const state={care:0,features:preset[pick]||[],timing:'',contact:'',email:'',brief:'',scope:[],editor:0,quote:false};
const search=location.search,example=chosen&&Object.hasOwn(outside,pick)?outside[pick]:null;
const draft=drafts.get(search)||recall(search)?.state;
if(draft)for(const key in state){
 const value=draft[key];
 if(Array.isArray(state[key])?Array.isArray(value):typeof value===typeof state[key])state[key]=value;
}
let at=history.state?.step===1?1:0;
const save=()=>{try{sessionStorage.setItem(storeKey(search),JSON.stringify({state,step:at}))}catch{}};
drafts.set(search,state);
const steps=['Enquiry','Review'];
state.care=[1,2,3].includes(state.care)?state.care:0;

const total=()=>exp?'By quote':'From '+money(base+state.editor*1900);
const schedule=()=>state.editor?'Timing to be agreed':sig?'5–7 weeks':'8–14 weeks';
const fact=(l,r)=>'<div class="fact4"><span>'+esc(l)+'</span><strong>'+esc(r)+'</strong></div>';
function bill(){
 let rows=fact(tag+(chosen?' / '+chosen.name:''),exp?'By quote':'From '+money(base));
 if(state.editor)rows+=fact('Custom editor · one type of update','From NZ$1,900');
 return '<div class="bill">'+rows+fact('Build estimate',total())+fact('Build time',schedule())+fact('From month four',state.care?care[state.care][0]+' · '+(care[state.care][2]===null?'Quoted':money(care[state.care][2])+'/month')+(state.care===3?' · three-month minimum':''):'No monthly studio fee')+'<p>Platform and domain fees are separate. I’ll confirm what’s included, costs and timing before work starts.</p></div>';
}
function option(group,key,title,caption,amount,yes){
 return '<label class="jr-option"><input type="'+(['care','editor'].includes(group)?'radio':'checkbox')+'" name="'+group+'" value="'+key+'" '+(yes?'checked':'')+'><span><strong>'+title+'</strong>'+(caption?'<small>'+caption+'</small>':'')+'</span>'+(amount?'<b>'+amount+'</b>':'')+'</label>';
}
function support(){
 return '<details><summary>Editing and ongoing help</summary><p>Training and three months of '+(exp?'Care Plus':'Care')+' are included. If you update the same kind of page often, I can make a simple form for your team.</p>'+option('editor','0','Standard editing','I’ll show you how to change text and photos.','Included',!state.editor)+option('editor','1','Custom editor','A form for one type of update, such as events. We’ll agree on timing. Rush delivery won’t apply.','From +NZ$1,900',!!state.editor)+'<p>From month four</p>'+care.map(([n,d,c],i)=>option('care',i,n,d,c===null?'Quoted':c?money(c)+'/mo':'NZ$0',state.care===i)).join('')+'<p class="supportNote6">New features are quoted separately. Platform, hosting and domain fees are confirmed before work starts.</p></details>';
}
function details(){
 const prompt=exp?'What should a visitor be able to do?':'What would you like people to do on your site?';
 let more='';
 if(exp)more='<details><summary>Features to explore</summary><p>Choose any that interest you. I’ll check what’s involved before I quote.</p>'+features.map((v,i)=>option('features',i,v,'','',state.features.includes(i))).join('')+'</details>';
 if(sig)more='<details><summary>Photography, film or audio</summary><p>Writing for the website is included. Photography, film and audio are quoted for each job.</p>'+['Photography','Film','Audio'].map(v=>option('scope',v,v,'','',state.scope.includes(v))).join('')+'</details>';
 return '<label class="field">'+prompt+'<textarea maxlength="1800" rows="3" name="brief" placeholder="For example, book a visit or ask for a quote" required>'+esc(state.brief)+'</textarea></label><div class="two4"><label class="field">Your name<input required autocomplete="name" maxlength="100" name="contact" value="'+esc(state.contact)+'"></label><label class="field">Email<input type="email" required name="email" autocomplete="email" value="'+esc(state.email)+'"></label></div><label class="field">When would you like to start?<select name="timing"><option value="">I’m flexible</option>'+['As soon as possible','In the next two months','Later this year','I’m still planning'].map(v=>'<option '+(state.timing===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label><div class="folds">'+more+'</div>';
}
function review(){
 return bill()+'<div class="summary4">'+(example?fact(example[0],state.quote?'Please quote':'Quoted separately'):'')+(state.features.length?fact('Features to discuss',state.features.map(i=>features[i]).join(', ')):'')+(state.scope.length?fact('Quoted separately',state.scope.join(', ')):'')+fact('Contact',state.contact+' · '+state.email)+fact('Preferred start',state.timing||'Flexible')+(state.brief?'<p>'+esc(state.brief)+'</p>':'')+'</div><p class="safe">I’ll confirm the final price and timing in writing before work starts.</p>';
}
function paint(){
 const last=at===steps.length-1,style=chosen||gallery[sig?'ember':'side-a'];
 save();
 root.innerHTML='<div class="step4"><button type="button" id="prev4">'+(at?'Back':'Back to '+tag)+'</button><span>'+steps[at]+' / '+(at+1)+' of '+steps.length+'</span></div><div class="build4"><div class="visual4 '+(style===gallery['side-a']?'side-a':'')+'"><img src="'+style.img+'" width="'+style.w+'" height="'+style.h+'" alt="'+esc(style.alt)+'"><p class="eyebrow">'+(chosen?'Reference project':'Example')+' / '+style.name+'</p></div><form id="configure" method="dialog"><h1 tabindex="-1">'+(last?'Check your enquiry':'Your '+tag+' website')+'</h1><div id="runningTotal" aria-live="polite"></div>'+
 (example&&!last?'<div class="outside8"><p>'+esc(example[1])+'</p>'+option('quote','1','Include this in my quote','','',state.quote)+'</div>':'')+
 (last?review():'<div class="folds">'+support()+'</div>'+details())+
 '<div class="cmd4 se-actions"><button class="btn btn-solid" type="'+(last?'button':'submit')+'" id="forward4">'+(last?'Save or print estimate':'Review enquiry')+'</button></div>'+
 (last?'<button type="button" class="minor4" id="edit4">Edit details</button>':'<p class="safe">No payment now. Hosting and domain costs are separate.</p>')+'</form></div>';
 const form=root.querySelector('form');
 const refresh=()=>{
  root.querySelector('#runningTotal').innerHTML=last?'':'<strong>'+total()+'</strong>&nbsp;· <span style="white-space:nowrap">'+schedule()+'</span>'+(state.care?'<br>'+(care[state.care][2]===null?care[state.care][0]+' quoted':money(care[state.care][2])+'/month')+' from month four':'');
  if(!last)root.querySelector('#forward4').textContent=exp?'Review enquiry':'Review enquiry · '+total();
 };
 refresh();
 form.oninput=e=>{
  const el=e.target,k=el.name;
  if(!Object.hasOwn(state,k))return;
  if(k==='quote')state.quote=el.checked;
  else if(el.type==='checkbox')state[k]=Array.from(form.querySelectorAll('[name="'+k+'"]:checked'),x=>k==='features'?Number(x.value):x.value);
  else state[k]=['care','editor'].includes(k)?Number(el.value):el.value;
  if(el.type==='checkbox'||el.type==='radio')refresh();
  el.setCustomValidity('');
  save();
 };
 const move=n=>{at=n;paint();window.scrollTo({top:0,behavior:'instant'});root.querySelector('h1').focus({preventScroll:true})};
 function back(){if(at){history.back();return}location.href='../'+id+'/'}
 root.querySelector('#prev4').onclick=back;
 if(last){
  const print=root.querySelector('#forward4'),send=document.createElement('button'),notice=document.createElement('p');
  print.className='paper5';print.onclick=()=>window.print();
  send.className='btn btn-solid';send.type='button';send.textContent='Send enquiry';
  print.before(send);notice.setAttribute('role','status');print.parentElement.after(notice);
  notice.className='contactResult6';notice.hidden=true;
  const other=document.createElement('p');
  other.className='direct6';
  other.innerHTML='<a href="https://calendar.app.google/vMWDbHmj9NgqmHc48" target="_blank" rel="noopener noreferrer">Book a 20-minute Google Meet</a><br><a href="mailto:kris@singhstudio.co.nz">kris@singhstudio.co.nz</a>';
  form.append(other);
  const transport=makeEnquirySender(form);
  send.onclick=()=>{
   const parts=[...form.querySelectorAll('.bill .fact4,.summary4 .fact4')].filter(row=>!['Contact','Preferred start'].includes(row.firstElementChild.textContent)).map(row=>row.firstElementChild.textContent+' — '+row.lastElementChild.textContent);
   const message=[...parts,state.brief.trim()].filter(Boolean).join('\n');
   request(form,send,notice,{name:state.contact.trim(),email:state.email.trim(),need:tag,timing:state.timing||'Flexible',message,about:chosen?tag+' / '+chosen.name:tag},transport);
  };
  form.addEventListener('keydown',e=>{if(e.key==='Escape'&&!notice.hidden){notice.hidden=true;send.focus()}});
  root.querySelector('#edit4').onclick=back;
 }
 form.onsubmit=e=>{
  e.preventDefault();if(last)return;
  for(const field of form.querySelectorAll('[required]')){
   if(!field.value.trim()){field.setCustomValidity('Please fill this in.');field.reportValidity();return}
   state[field.name]=field.value;
  }
  if(!form.reportValidity())return;
  if(typeof track==='function')track('brief_review',{label:id});
  history.pushState({step:at+1},'',location.pathname+location.search+'#step-'+(at+2));move(at+1);
 };
}
paint();
}
// A reload or a return to the page goes back to the step the visitor was on.
const kept=recall(location.search),reviewing=kept?.step===1&&kept.state?.contact&&kept.state?.email;
if(!(reviewing&&history.state?.step===1)){
 history.replaceState({step:0},'',location.pathname+location.search);
 if(reviewing)history.pushState({step:1},'',location.pathname+location.search+'#step-2');
}
window.addEventListener('popstate',start);
start();
})();
