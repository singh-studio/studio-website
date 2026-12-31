/* Travelling along the table. The painting is made once per station and kept; only the light moves. */
(function(){
'use strict';
const canvas=document.getElementById('stage'),story=document.querySelector('.story');
if(!canvas||!window.Table)return;
const g=canvas.getContext('2d'),lm=document.createElement('canvas'),world=Table.evening(),STEP=Table.STATION;
const still=matchMedia('(prefers-reduced-motion: reduce)');
let W,H,dpr,k,tx,ay,tileW,tileH,tileUnits,tiles=new Map(),cam=null,target=0,p=0,raf=0,last=0,drawn=-1e9;
function size(){
  const r=canvas.getBoundingClientRect(),narrow=r.width<900;
  dpr=Math.min(devicePixelRatio||1,narrow?2:1.5,Math.sqrt(7e6/(r.width*r.height))); /* a very wide window would otherwise need more memory than Safari allows */
  const w=Math.round(r.width*dpr),h=Math.round(r.height*dpr);
  if(w===W&&h===H)return;
  W=canvas.width=w;H=canvas.height=h;
  const s=narrow?Math.min(r.width/720,.86):Math.min(r.width*.55/800,r.height/760,1.3);
  tileH=Math.round(STEP*s*dpr);k=tileH/STEP;tileUnits=STEP;tileW=W;
  tx=Math.round((narrow?.5:.69)*W);ay=Math.round((r.width<760?.31:narrow?.33:.52)*H); /* on phones the dishes sit in the clear top 60% */
  lm.width=Math.ceil(W/4);lm.height=Math.ceil(H/4);tiles.clear();
}
function tile(n){
  let c=tiles.get(n);
  if(c){tiles.delete(n);tiles.set(n,c);return c}
  c=document.createElement('canvas');c.width=tileW;c.height=tileH;
  const t=c.getContext('2d'),y0=n*tileUnits-STEP/2,x0=-tx/k;
  t.setTransform(k,0,0,k,tx,-y0*k);
  Table.paintWorld(t,world,x0,y0,x0+tileW/k,y0+STEP,k);
  tiles.set(n,c);
  if(tiles.size>4)tiles.delete(tiles.keys().next().value);
  return c;
}
function read(){
  /* captions may differ in height, so time is read between their resting places */
  const rest=[...story.children].map(m=>story.offsetTop+m.offsetTop+m.offsetHeight-innerHeight);
  let i=0;while(i<4&&scrollY>rest[i+1])i++;
  p=Math.max(0,Math.min(5,i+(scrollY-rest[i])/(rest[i+1]-rest[i])));
  target=p*STEP-30*Math.max(0,1-p);
}
function draw(time){
  const top=cam-ay/k,n0=Math.floor((top+STEP/2)/STEP),n1=Math.floor((top+H/k+STEP/2)/STEP);
  for(let n=n0;n<=n1;n++)g.drawImage(tile(n),0,Math.round(ay+(n*STEP-STEP/2-cam)*k));
  const view={w:W,h:H,k,scroll:cam,map:(x,y)=>[tx+x*k,ay+(y-cam)*k]};
  const res=Table.light(lm,view,world,Math.max(0,cam/STEP),time,!still.matches);
  g.globalCompositeOperation='multiply';g.drawImage(lm,0,0,W,H);g.globalCompositeOperation='source-over';
  Table.rim(g,view.map,k,world,Math.max(0,cam/STEP));
  for(const f of res.flames)Table.flame(g,f[0],f[1],k,f[2],f[3]);
}
function visible(){return story.getBoundingClientRect().bottom>0&&!document.hidden}
function frame(now){
  raf=0;
  if(!visible())return;
  const dt=Math.min(.05,(now-(last||now))/1000);last=now;
  if(cam===null||still.matches)cam=target;else cam+=(target-cam)*(1-Math.exp(-dt*7));
  const moving=Math.abs(target-cam)>.4;
  if(!moving)cam=target;
  /* candles breathe at 30 frames a second once the table has settled */
  if(moving||now-drawn>32||still.matches){draw(now/1000);drawn=now;canvas.classList.add('ready')}
  const lit=!still.matches&&cam>STEP*.4;
  if(moving||lit)raf=requestAnimationFrame(frame);else last=0;
}
function kick(){read();drawn=-1e9;if(!raf)raf=requestAnimationFrame(frame)}
size();kick();
addEventListener('scroll',kick,{passive:true});
let wait;addEventListener('resize',()=>{clearTimeout(wait);wait=setTimeout(()=>{size();kick()},160)});
document.addEventListener('visibilitychange',kick);
still.addEventListener('change',kick);
})();
