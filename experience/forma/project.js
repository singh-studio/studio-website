(()=>{
const key='forma-brief-2',find=s=>document.querySelector(s)
const params=new URLSearchParams(location.search)
let items=JSON.parse(sessionStorage.getItem(key)||'[]')
function count(){find('[data-count]').textContent='('+items.length+')'}
count()
addEventListener('pageshow',e=>{if(e.persisted){items=JSON.parse(sessionStorage.getItem(key)||'[]');count();if(find('#items')||find('#enquiry'))location.reload()}})
function save(){sessionStorage.setItem(key,JSON.stringify(items))}
function add(item){
 items.push(item)
 try{save()}catch{items.pop();find('#add').textContent='Storage full. Remove a light first.';return}
 location.href='../project/'
}
if(find('#scene')){
 const old=items.findLast?.(x=>x.model==='Tonda')
 if(old){
  Array.from(find('#palette').children).find(b=>b.title===old.finish)?.click()
  find('#light').value=old.brightness;find('#light').dispatchEvent(new Event('input'))
 }
 if(params.has('finish'))Array.from(find('#palette').children).find(b=>b.title===params.get('finish'))?.click()
 const bright=params.get('brightness')
 if(bright!==null&&/^([0-9]{1,2}|100)$/.test(bright)){
  find('#light').value=bright;find('#light').dispatchEvent(new Event('input'))
  if(!find('#studio').classList.contains('dark'))find('#night').click()
 }
 if(params.get('parts')==='open')find('#parts').click()
 find('#add').onclick=()=>{
 const finish=find('#finish').textContent,brightness=find('#light').value
 const scene=find('#scene canvas'),thumb=document.createElement('canvas')
 thumb.width=300;thumb.height=260
 const ctx=thumb.getContext('2d'),dark=find('#studio').classList.contains('dark')
 ctx.fillStyle=dark?'#231e1a':'#dedbd5';ctx.fillRect(0,0,300,260)
 const phone=matchMedia('(max-width:850px),(max-aspect-ratio:1/1)').matches
 const scale=phone?Math.min(280/scene.width,350/scene.height):260/scene.height
 ctx.drawImage(scene,150-scene.width*scale*(phone?.5:.52),130-scene.height*scale*(phone?.46:.48),scene.width*scale,scene.height*scale)
 const photo=thumb.toDataURL('image/jpeg',.8)
 add({model:'Tonda',finish,brightness,photo,desc:finish+' enamel, Ø 320 × 355 mm, '+brightness+'% brightness',cost:680})
 }
 return
}
if(find('#drawing')){
 const controls=[...document.querySelectorAll('.sliders input')]
 const old=items.findLast?.(x=>x.model==='Sera')
 if(old)controls.forEach((el,i)=>{el.value=old.values[i];el.dispatchEvent(new Event('input'))})
 find('#add').onclick=()=>{
 const values=controls.map(el=>+el.value),[length,count,height]=values
 add({model:'Sera',values,desc:count+' × opal, Ø 220 mm, '+length+' cm table, '+height+' cm clearance, '+find('#spacing').textContent.split(' · ')[0],cost:count*490})
 }
}
function render(){
 count()
 if(!find('#items'))return
 find('#intro').textContent=items.length?'Add a note for the workshop or save a copy for your designer.':'Choose a light to start a project. Your selection stays in this tab.'
 find('#items').replaceChildren()
 items.forEach((v,i)=>{
 const line=document.createElement('div')
 line.className='item'
 line.innerHTML='<img alt=""><div><strong></strong><small></small></div><span></span><button>Remove</button>'
 line.querySelector('img').src=v.photo?.startsWith('data:image/jpeg;')?v.photo:v.model==='Tonda'?(v.finish==='Chalk'?'../library.webp':'../room.webp'):'../dining.webp'
 line.querySelector('strong').textContent=v.model
 line.querySelector('small').textContent=v.desc
 line.querySelector('span').textContent='NZ$'+v.cost
 line.querySelector('button').onclick=()=>{items.splice(i,1);save();render()}
 find('#items').append(line)
 })
 find('#finishBrief').hidden=!items.length
 find('#total').textContent='NZ$'+items.reduce((s,v)=>s+v.cost,0).toLocaleString('en-NZ')
 const notes=find('textarea')
 notes.value=sessionStorage.getItem(key+'notes')||''
 notes.oninput=()=>sessionStorage.setItem(key+'notes',notes.value)
 find('#export').onclick=()=>{
 const txt=['Forma lighting   /   Concept only',...items.map(v=>v.model+'   '+v.desc+'   NZ$'+v.cost),find('#total').textContent+' excluding installation and delivery',notes.value,'For discussion only. Not an installation plan.'].join('\n\n')
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain;charset=utf-8'}));a.download='Forma-project.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }
}
render()
})()
;(()=>{
const form=document.querySelector('#enquiry')
if(!form)return
const key='forma-brief-2',choices=JSON.parse(sessionStorage.getItem(key)||'[]')
const f=form.elements,box=form.querySelector('#draft'),text=box.querySelector('pre'),save=box.querySelector('a'),to=document.body.dataset.contact
const topic=new URLSearchParams(location.search).get("type");if(["Trade","Project","Finishes","Repair"].includes(topic))f.topic.value=topic
if(choices.length)form.querySelector('.include').hidden=false
if(to){
 form.querySelector('.notice').textContent='Review your message before opening your email app.'
 document.querySelector('.contactgrid>div').insertAdjacentHTML('beforeend','<p><a class="ink" href="mailto:'+to+'">'+to+'</a></p>')
}
let file
function clear(){box.hidden=true;if(file)URL.revokeObjectURL(file);box.querySelector('a.compose')?.remove()}
form.addEventListener('input',clear)
form.onsubmit=e=>{
 e.preventDefault();clear()
 const title='Forma — '+f.topic.value+' enquiry'
 const lines=[title,f.person.value.trim(),f.reply.value,f.message.value.trim()]
 if(choices.length&&f.attach.checked)lines.push(...choices.map(x=>x.model+' · '+x.desc+' · NZ$'+x.cost),sessionStorage.getItem(key+'notes')||'')
 const value=lines.join('\n\n')
 text.textContent=value;box.hidden=false
 file=URL.createObjectURL(new Blob([value],{type:'text/plain;charset=utf-8'}))
 save.href=file
 if(to){
 const compose=document.createElement('a')
 compose.className='ink compose';compose.textContent='Open in email'
 compose.href='mailto:'+to+'?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(value)
 box.append(compose)
 }
 text.focus()
}
})()
