(()=>{
 let active=null,sequence=0;
 const syncs=[];
 function close(restore=false){
  if(!active)return;
  const {button,list}=active;active=null;
  button.setAttribute('aria-expanded','false');button.removeAttribute('aria-activedescendant');button.removeAttribute('aria-controls');list.remove();
  if(restore)button.focus({preventScroll:true});
 }
 function enhance(select){
  if(select.multiple||select.dataset.custom||select.size>1)return;
  select.dataset.custom='yes';
  const id='choices-'+ ++sequence;
  const button=document.createElement('button');
  const label=select.getAttribute('aria-label')||select.labels?.[0]?.innerText?.split('\n')[0]||select.labels?.[0]?.firstChild?.textContent||select.name;
  const inline=select.classList.contains('se-blank');
  button.className='choice7'+(inline?' inline7':'');
  button.type='button';button.setAttribute('role','combobox');button.setAttribute('aria-haspopup','listbox');button.setAttribute('aria-expanded','false');
  select.after(button);select.hidden=true;select.tabIndex=-1;
  function sync(){
   const opt=select.selectedOptions[0];button.textContent=opt?.text||'Choose';
   button.setAttribute('aria-label',label);button.disabled=select.disabled;
   button.setAttribute('aria-required',String(select.required));
   button.setAttribute('aria-invalid',select.getAttribute('aria-invalid')||'false');
   button.classList.toggle('empty7',!select.value);
  }
  sync();syncs.push(sync);
  new MutationObserver(()=>{sync();if(select.getAttribute('aria-invalid')==='true'&&select.form?.querySelector('select[aria-invalid=true],input[aria-invalid=true]')===select)button.focus()}).observe(select,{attributes:true,attributeFilter:['aria-invalid','disabled']});
  select.addEventListener('change',sync);
  select.form?.addEventListener('reset',()=>queueMicrotask(sync));
  if(select.id)document.querySelectorAll('label[for="'+CSS.escape(select.id)+'"]').forEach(l=>l.onclick=e=>{e.preventDefault();button.focus()});
  function open(){
   close();
   const list=document.createElement('div');list.id=id;list.className='list7';list.role='listbox';list.setAttribute('aria-label',label);
   const host=select.closest('dialog')||document.body;
   host.append(list);
   const options=[...select.options].filter(x=>!x.disabled&&!x.hidden);
   const nodes=options.map(opt=>{
    const row=document.createElement('div');row.role='option';row.id=id+'-'+opt.index;row.textContent=opt.text;row.setAttribute('aria-selected',String(opt.selected));
    row.onpointerdown=e=>{if(e.pointerType==='mouse')e.preventDefault()};
    row.onclick=()=>commit(opt);list.append(row);return row;
   });
   function commit(opt){
    select.value=opt.value;close(true);
    for(const name of ['input','change'])select.dispatchEvent(new Event(name,{bubbles:true}));
    sync();
    if(!button.isConnected&&select.id)queueMicrotask(()=>document.getElementById(select.id)?.nextElementSibling?.focus({preventScroll:true}));
   }
   function place(){
    if(!button.isConnected){close();return}
    const r=button.getBoundingClientRect(),width=Math.min(innerWidth-24,Math.max(275,r.width));
    const below=innerHeight-r.bottom,above=r.top,up=below<230&&above>below;
    Object.assign(list.style,{width:width+'px',left:Math.max(12,Math.min(innerWidth-width-12,r.left))+'px',top:up?'auto':r.bottom+6+'px',bottom:up?innerHeight-r.top+6+'px':'auto',maxHeight:Math.max(44,Math.min(330,(up?above:below)-20))+'px'});
   }
   let index=Math.max(0,options.findIndex(x=>x.selected));
   function mark(i){index=(i+nodes.length)%nodes.length;nodes.forEach((n,j)=>n.classList.toggle('focus7',j===index));const n=nodes[index];button.setAttribute('aria-activedescendant',n.id);if(n.offsetTop<list.scrollTop)list.scrollTop=n.offsetTop;else if(n.offsetTop+n.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=n.offsetTop+n.offsetHeight-list.clientHeight}
   button.setAttribute('aria-controls',id);button.setAttribute('aria-expanded','true');
   active={button,list,place,key(e){
    if(e.key==='Tab'){close();return}
    e.preventDefault();
    if(e.key==='Escape'){close(true);return}
    if(['Enter',' '].includes(e.key))return commit(options[index]);
    if(e.key==='Home')mark(0);else if(e.key==='End')mark(nodes.length-1);else if(e.key==='ArrowDown'||e.key==='ArrowUp')mark(index+(e.key==='ArrowUp'?-1:1));
    else if(e.key.length===1){const i=options.findIndex(x=>x.text.toLowerCase().startsWith(e.key.toLowerCase()));if(i>=0)mark(i)}
   }};
   place();mark(index);
  }
  button.onclick=()=>active?.button===button?close():open();
  button.onkeydown=e=>{if(active?.button===button)active.key(e);else if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();open()}};
 }
 function update(){document.querySelectorAll('select:not([data-custom])').forEach(enhance);if(active&&!active.button.isConnected)close()}
 document.addEventListener('pointerdown',e=>{if(active&&!active.button.contains(e.target)&&!active.list.contains(e.target))close()},true);
 document.addEventListener('scroll',e=>{if(active&&e.target!==active.list)active.place()},true);
 window.addEventListener('resize',()=>active?.place());
 // Back and restore can change a value without any event.
 window.addEventListener('pageshow',()=>syncs.forEach(sync=>sync()));
 new MutationObserver(update).observe(document.body,{childList:true,subtree:true});update();
})();
