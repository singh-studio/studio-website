(()=>{
const $=s=>document.querySelector(s), stage=$('#stage5'), image=$('#stage5 img'), lamp=$('#stage5 canvas'),file=$('#photo5'),scale=$('#scale5'),note=$('#note5');
const ctx=lamp.getContext('2d');
let url,active=false,x=50,y=50,drag,refresh;
function draw(){
 const src=$('#scene canvas');if(!src||!src.width)return;
 const k=Math.min(1,960/src.width,960/src.height);
 lamp.width=src.width*k;lamp.height=src.height*k;
 ctx.drawImage(src,0,0,lamp.width,lamp.height);
}
function update(){
 clearTimeout(refresh);refresh=setTimeout(draw,350);
}
new IntersectionObserver(entries=>{active=entries[0].isIntersecting;if(active){draw();update()}}).observe(stage);
$('#studio').addEventListener('click',update);
$('#studio').addEventListener('input',update);
window.addEventListener('resize',()=>{if(active)update()});
function move(a,b){
 x=Math.min(98,Math.max(2,a));y=Math.min(98,Math.max(2,b));
 lamp.style.left=x+'%';lamp.style.top=y+'%';
}
lamp.onpointerdown=e=>{drag=[x,y,e.clientX,e.clientY];lamp.setPointerCapture(e.pointerId)};
lamp.onpointermove=e=>{if(drag)move(drag[0]+100*(e.clientX-drag[2])/stage.clientWidth,drag[1]+100*(e.clientY-drag[3])/stage.clientHeight)};
lamp.onlostpointercapture=()=>drag=null;
lamp.onkeydown=e=>{const delta={ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowDown:[0,2],ArrowUp:[0,-2]}[e.key];if(delta){e.preventDefault();move(x+delta[0],y+delta[1])}};
scale.oninput=()=>lamp.style.width=scale.value+'%';
file.onchange=async()=>{
 const f=file.files[0];if(!f)return;
 if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size>16000000){note.textContent='Choose a JPEG, PNG or WebP under 16 MB.';return}
 const next=URL.createObjectURL(f),test=new Image();test.src=next;
 try{await test.decode()}catch{URL.revokeObjectURL(next);note.textContent='Please try another photo.';return}
 if(file.files[0]!==f){URL.revokeObjectURL(next);return}
 if(url)URL.revokeObjectURL(url);url=next;image.src=url;move(50,50);draw();note.textContent='Your photo is only visible here. Reset to remove it.';
};
$('#clear5').onclick=()=>{image.src='../house.webp';if(url)URL.revokeObjectURL(url);url=null;file.value='';scale.value=55;scale.oninput();move(50,50);note.textContent='Your photo stays on this device.';draw()};
})();
