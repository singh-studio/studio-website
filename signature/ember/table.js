/* Banked: the table, painted from directly above. One drawing system for every page.
   World units: the table is 600 wide and runs down the y axis. */
(function(){
'use strict';
const TAU=Math.PI*2;
let S=1; // device pixels per world unit while painting (shadows are not transformed)
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const between=(R,a,b)=>a+R()*(b-a), pick=(R,a)=>a[R()*a.length|0];

/* ---------- brush ---------- */
function smooth(g,p,close=true){
  const n=p.length;g.beginPath();g.moveTo(p[0][0],p[0][1]);
  for(let i=0;i<(close?n:n-1);i++){
    const a=p[close?(i-1+n)%n:Math.max(i-1,0)],b=p[i],c=p[(i+1)%n],d=p[close?(i+2)%n:Math.min(i+2,n-1)];
    g.bezierCurveTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1]);
  }
  if(close)g.closePath();
}
/* a hand-made round: never a true circle */
function blobPts(R,x,y,rx,ry,j=.05,n=14,rot=0){
  const p=[],c=Math.cos(rot),s=Math.sin(rot);
  for(let i=0;i<n;i++){const a=i/n*TAU,k=1+(R()-.5)*2*j,u=Math.cos(a)*rx*k,v=Math.sin(a)*ry*k;p.push([x+u*c-v*s,y+u*s+v*c])}
  return p;
}
function blob(g,R,x,y,rx,ry,j,n,rot){smooth(g,blobPts(R,x,y,rx,ry,j,n,rot))}
function shadow(g,blur,dx,dy,a){g.shadowColor=`rgba(9,4,2,${a})`;g.shadowBlur=blur*S;g.shadowOffsetX=dx*S;g.shadowOffsetY=dy*S}
function noShadow(g){g.shadowColor='transparent';g.shadowBlur=g.shadowOffsetX=g.shadowOffsetY=0}
function radial(g,x,y,r0,r1,stops,fx=x,fy=y){const q=g.createRadialGradient(fx,fy,r0,x,y,r1);for(let i=0;i<stops.length;i+=2)q.addColorStop(stops[i],stops[i+1]);return q}
function linear(g,x0,y0,x1,y1,stops){const q=g.createLinearGradient(x0,y0,x1,y1);for(let i=0;i<stops.length;i+=2)q.addColorStop(stops[i],stops[i+1]);return q}
function disc(g,x,y,r,fill){g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=fill;g.fill()}
function speck(g,R,n,x,y,rx,ry,cols,a,b){for(let i=0;i<n;i++){const t=R()*TAU,d=Math.sqrt(R());disc(g,x+Math.cos(t)*rx*d,y+Math.sin(t)*ry*d,between(R,a,b),pick(R,cols))}}
function stroke(g,p,w,col,cap='round'){smooth(g,p,false);g.lineWidth=w;g.strokeStyle=col;g.lineCap=cap;g.stroke()}
function arc(g,x,y,r,a0,a1,w,col){g.beginPath();g.arc(x,y,r,a0,a1);g.lineWidth=w;g.strokeStyle=col;g.lineCap='round';g.stroke()}
function paint(g,R,pts,fill,edge,ew=1){smooth(g,pts);g.fillStyle=fill;g.fill();if(edge){g.lineWidth=ew;g.strokeStyle=edge;g.stroke()}}
/* clip to a shape and paint freely inside it */
function inside(g,pathFn,fn){g.save();pathFn();g.clip();noShadow(g);fn();g.restore()}

/* ---------- crockery ---------- */
const GLAZE={
  ash:{rim:['#efe9de','#cfc6b8','#a89e90'],well:['#e4ddd0','#c9c0b1'],speck:['#6c5a48aa','#8c7a66aa','#f8f4ecaa'],lip:'#8a6a4c'},
  coal:{rim:['#55504c','#2d2927','#171514'],well:['#383331','#1e1b1a'],speck:['#8d847a88','#0006','#b3a89a55'],lip:'#6d4a35'},
  blood:{rim:['#8b3a2e','#5f1d18','#380e0c'],well:['#6d251e','#47130f'],speck:['#d9a08a55','#1c050488','#b8705a66'],lip:'#b0785a'}
};
/* plate: rx, ry let platters be oval */
function plate(g,R,o){
  const G=GLAZE[o.glaze||'ash'],rx=o.rx||60,ry=o.ry||rx,m=Math.min(rx,ry),P=blobPts(R,0,0,rx,ry,.014,18);
  shadow(g,14,7,9,.55);smooth(g,P);g.fillStyle=G.rim[1];g.fill();noShadow(g);
  smooth(g,P);g.fillStyle=linear(g,-rx,-ry,rx,ry,[0,G.rim[0],.55,G.rim[1],1,G.rim[2]]);g.fill();
  g.lineWidth=1.6;g.strokeStyle=G.lip;g.stroke();
  const wx=rx-m*.17,wy=ry-m*.17,W=blobPts(R,0,0,wx,wy,.012,18);
  smooth(g,W);g.fillStyle=linear(g,-wx,-wy,wx,wy,[0,G.well[1],1,G.well[0]]);g.fill();
  inside(g,()=>smooth(g,W),()=>{ /* inner shade falls on the lit side of a well */
    g.lineWidth=m*.16;g.strokeStyle='#1207032e';shadow(g,m*.2,0,0,.5);smooth(g,blobPts(R,m*.07,m*.09,wx+m*.09,wy+m*.09,.01,18));g.stroke();noShadow(g);
  });
  speck(g,R,Math.round(rx*ry/26),0,0,rx*.97,ry*.97,G.speck,.35,1.1);
  g.save();g.scale(1,ry/rx);
  arc(g,0,0,rx-3,Math.PI*1.06,Math.PI*1.44,2.6,'#fff8ea99');arc(g,0,0,rx-m*.19,Math.PI*.12,Math.PI*.4,1.6,'#fff4e066');
  g.restore();
}
function smear(g,R,r,col){for(let i=0;i<7;i++){const a=R()*TAU,d=R()*r*.55;stroke(g,[[Math.cos(a)*d,Math.sin(a)*d],[Math.cos(a+.6)*d*1.3,Math.sin(a+.6)*d*1.3],[Math.cos(a+1.4)*d,Math.sin(a+1.4)*d]],between(R,2,9),col)}}

/* ---------- glass, metal, cloth, light ---------- */
function glass(g,R,o){
  const r=o.r||25,wine=o.fill; 
  noShadow(g);
  /* light thrown through the glass onto the table */
  const cx=r*.75,cy=r*.9;
  disc(g,cx,cy,r*1.05,radial(g,cx,cy,0,r*1.05,[0,wine?'#12030366':'#140a0455',.75,wine?'#1203032a':'#140a0422',1,'#0000']));
  disc(g,cx+r*.2,cy+r*.25,r*.35,radial(g,cx+r*.2,cy+r*.25,0,r*.35,[0,wine?'#e0503a66':'#fff1d666',1,'#fff0']));
  disc(g,0,0,r,radial(g,0,0,r*.2,r,[0,'#ffffff0a',.8,'#e9f0ee1c',1,'#e9f0ee55']));
  disc(g,2,3,r*.5,'#ffffff0d');
  if(wine){const k={red:['#8e1f1a','#52100e','#2a0606'],white:['#e9d9a066','#cbb36a66','#a88f4a88'],water:['#cfe3e433','#9dbcc033','#8aa9ae55'],dregs:['#6a1612','#3d0a09','#240505']}[wine];
    const wr=r*(wine==='dregs'?.34:o.level||.7),ox=wine==='dregs'?r*.1:1,oy=wine==='dregs'?r*.14:1.5;
    disc(g,ox,oy,wr,radial(g,ox,oy,0,wr,[0,k[0],.65,k[1],1,k[2]],ox-wr*.3,oy-wr*.3));
    arc(g,ox,oy,wr*.72,Math.PI*1.1,Math.PI*1.5,2,'#ffffff55')}
  arc(g,0,0,r,0,TAU,1.7,'#e8efec99');arc(g,0,0,r-2.6,0,TAU,.6,'#ffffff44');
  arc(g,0,0,r-.5,Math.PI*1.05,Math.PI*1.5,3,'#ffffffdd');arc(g,0,0,r-1,Math.PI*.15,Math.PI*.34,2,'#ffffffbb');
  arc(g,0,0,r*.3,0,TAU,.9,'#ffffff40');disc(g,-r*.42,-r*.5,2.4,'#fff');
}
function metal(g,x0,x1){return linear(g,x0,0,x1,0,[0,'#6f6a63',.35,'#e8e3da',.55,'#aaa49a',.75,'#d6d0c6',1,'#55504a'])}
function knife(g){shadow(g,5,3,4,.6);g.fillStyle=metal(g,-7,7);
  g.beginPath();g.moveTo(-3.5,2);g.bezierCurveTo(-8,-30,-5,-58,3,-66);g.bezierCurveTo(7,-52,6,-16,4,2);g.closePath();g.fill();
  g.beginPath();g.roundRect(-4.6,1,9.2,60,4.4);g.fill();noShadow(g);stroke(g,[[1.6,-56],[2.4,-4]],.8,'#fff9');}
function fork(g){shadow(g,5,3,4,.6);g.fillStyle=metal(g,-9,9);
  g.beginPath();g.moveTo(-8.5,-62);
  for(let i=0;i<4;i++){const x=-8.5+i*4.6;g.lineTo(x+1.6,-64);g.lineTo(x+3.2,-62);if(i<3){g.lineTo(x+3.2,-42);g.lineTo(x+4.6,-42);g.lineTo(x+4.6,-62)}}
  g.bezierCurveTo(9,-30,3.5,-28,2.6,-12);g.lineTo(4.4,56);g.bezierCurveTo(4,63,-4,63,-4.4,56);g.lineTo(-2.6,-12);g.bezierCurveTo(-3.5,-28,-9,-30,-8.5,-62);g.fill();noShadow(g);}
function spoon(g){shadow(g,4,2,3,.55);g.fillStyle=metal(g,-10,10);
  g.beginPath();g.ellipse(0,-28,8.5,13,0,0,TAU);g.fill();g.beginPath();g.moveTo(-2,-18);g.lineTo(-3.6,32);g.quadraticCurveTo(0,37,3.6,32);g.lineTo(2,-18);g.fill();noShadow(g);
  disc(g,1,-27,6,radial(g,1,-27,0,8,[0,'#8d867c',1,'#d9d3c900']));arc(g,0,-28,6,3.4,4.6,1.2,'#fff');}
/* woven linen: slubs both ways */
function weave(g,R,x,y,w,h,den=1){
  g.lineCap='butt';
  for(let i=y;i<y+h;i+=2.6/den){g.fillStyle=R()<.5?`rgba(255,250,238,${R()*.11})`:`rgba(40,26,14,${R()*.13})`;g.fillRect(x,i,w,1.1)}
  for(let i=x;i<x+w;i+=2.6/den){g.fillStyle=R()<.5?`rgba(255,250,238,${R()*.09})`:`rgba(40,26,14,${R()*.11})`;g.fillRect(i,y,1.1,h)}
  for(let i=0;i<w*h/520;i++){g.fillStyle=pick(R,['#4a382833','#fff8ea44']);g.fillRect(x+R()*w,y+R()*h,between(R,4,16),1.2)}
}
function napkin(g,R,o){
  const w=o.w||44,h=o.h||122,cols=o.col==='blood'?['#6b231c','#45120f']:['#cdc5b6','#aba191'];
  if(o.crumpled){ /* dropped beside the plate: a soft, rumpled square with a corner turned back */
    const j=(x,y)=>[x+between(R,-4,4),y+between(R,-4,4)];
    const P=[j(-34,-36),j(-8,-31),j(10,-37),j(36,-30),j(31,-6),j(37,14),j(33,37),j(8,33),j(-14,39),j(-36,32),j(-30,8),j(-37,-12)];
    const path=()=>{g.beginPath();g.moveTo(P[0][0],P[0][1]);for(let i=1;i<=P.length;i++){const a=P[i-1],b=P[i%P.length];g.quadraticCurveTo((a[0]+b[0])/2+Math.sin(i*2.3)*2.5,(a[1]+b[1])/2+Math.cos(i*1.7)*2.5,b[0],b[1])}g.closePath()};
    shadow(g,11,5,8,.55);path();g.fillStyle=cols[0];g.fill();noShadow(g);
    inside(g,path,()=>{
      for(let i=0;i<4;i++){const x=-26+i*17+between(R,-5,5),lean=between(R,-22,22);
        g.fillStyle=linear(g,x-11,0,x+11,0,[0,'#0000',.45,'#2a150833',.55,'#fff8e833',1,'#0000']);
        g.beginPath();g.moveTo(x-11-lean,-44);g.lineTo(x+11-lean,-44);g.lineTo(x+4+lean,44);g.lineTo(x-4+lean,44);g.fill()}
      weave(g,R,-44,-44,88,88,1.2)});
    const c=P[3],a=P[2],b=P[5];
    shadow(g,7,3,4,.45);g.beginPath();g.moveTo(a[0]-6,a[1]+1);g.quadraticCurveTo(c[0]-19,c[1]+9,b[0]-1,b[1]-6);g.lineTo((c[0]+a[0])/2-17,c[1]+28);g.closePath();
    g.fillStyle=o.col==='blood'?'#8a352a':'#ddd6c8';g.fill();noShadow(g);
    stroke(g,[P[9],j(-6,10),j(8,-4),P[3]],1.1,'#2a150833');
    return;
  }
  const P=[[-w/2,-h/2],[0,-h/2+1],[w/2,-h/2],[w/2-1,0],[w/2,h/2],[0,h/2-1],[-w/2,h/2],[-w/2+1,0]].map(p=>[p[0]+between(R,-1.6,1.6),p[1]+between(R,-1.6,1.6)]);
  shadow(g,8,4,5,.5);g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle=cols[0];g.fill();noShadow(g);
  inside(g,()=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()},()=>{
    g.fillStyle=linear(g,-w/2,0,w/2,0,[0,'#fff6e433',.5,'#0000',.52,cols[1],.62,'#0000',1,'#0000001c']);g.fillRect(-w,-h,w*2,h*2);weave(g,R,-w/2,-h/2,w,h,1.2)});
  stroke(g,[[-w/2+5,-h/2+5],[-w/2+4,0],[-w/2+5,h/2-5]],.8,'#3a281833');
}
function candle(g,R,o){
  shadow(g,16,9,12,.6);disc(g,0,0,30,'#4a331c');noShadow(g);
  disc(g,0,0,30,radial(g,0,0,4,30,[0,'#c9a068',.6,'#8a6537',.86,'#b98f57',1,'#4f371d'],-9,-9));
  arc(g,0,0,27,3.3,4.5,1.6,'#ffe9bfaa');
  const h=o.low?11:15;
  shadow(g,8,5,6,.5);blob(g,R,0,0,h,h,.03,12);g.fillStyle=radial(g,0,0,0,h,[0,'#f1e6d0',1,'#cbbb9e'],-4,-4);g.fill();noShadow(g);
  if(o.low){for(let i=0;i<4;i++){const a=R()*TAU;blob(g,R,Math.cos(a)*14,Math.sin(a)*14,between(R,4,8),between(R,3,6),.25,8,a);g.fillStyle='#ddceb1';g.fill()}}
  disc(g,0,0,h*.66,radial(g,0,0,0,h*.66,[0,o.lit?'#ffd89a':'#d8cbb0',1,o.lit?'#e9c58f':'#c4b598']));
  stroke(g,[[0,0],[2.5,-2],[3,-5]],1.8,'#1d120a');
}
function crumbs(g,R,o){for(let i=0;i<(o.n||26);i++){const x=between(R,-o.w/2,o.w/2),y=between(R,-o.h/2,o.h/2),r=between(R,.8,3.6);shadow(g,2,1,1.5,.5);blob(g,R,x,y,r,r*.8,.4,6,R()*3);g.fillStyle=pick(R,['#c8a26c','#a57c46','#dcc296','#6b4425']);g.fill()}noShadow(g)}
function ring(g,R,o){const r=o.r||26;for(let i=0;i<3;i++)arc(g,between(R,-1,1),between(R,-1,1),r,R()*TAU,R()*TAU+between(R,2,5),between(R,1,3.4),o.col||'#3a0a0855')}
function spill(g,R,o){const P=blobPts(R,0,0,o.r,o.r*.7,.35,11,R()*3);paint(g,R,P,'#4d0f0c70','#3a08068a',1.4);speck(g,R,16,0,0,o.r*2,o.r*1.6,['#4d0f0c77'],.6,3)}
function scorch(g,R,o){const r=o.r||40; /* a mark left by a hot pan: a brown ghost, charred only at one edge */
  g.save();g.scale(1,between(R,.66,.82));
  blob(g,R,0,0,r,r,.13,14);g.fillStyle=radial(g,0,0,0,r*1.15,[0,'#12060230',.7,'#12060255',1,'#1206021c']);g.fill();
  arc(g,between(R,-2,2),between(R,-2,2),r*.94,1.8,3.9,r*.08,'#0d050250');
  speck(g,R,60,-r*.25,r*.15,r*.95,r*.9,['#05020166','#a89a8a22'],.4,1.4);g.restore();}
/* ---------- boards and vessels ---------- */
function board(g,R,o){
  const w=o.w,h=o.h,P=[];
  for(const [x,y] of [[-w/2,-h/2+14],[-w/2+14,-h/2],[0,-h/2-2],[w/2-14,-h/2],[w/2,-h/2+14],[w/2+2,0],[w/2,h/2-14],[w/2-14,h/2],[0,h/2+1],[-w/2+14,h/2],[-w/2,h/2-14],[-w/2-1,0]])P.push([x+between(R,-2,2),y+between(R,-2,2)]);
  shadow(g,13,7,10,.6);paint(g,R,P,'#8a6440');noShadow(g);
  inside(g,()=>smooth(g,P),()=>{g.fillStyle=linear(g,-w/2,-h/2,w/2,h/2,[0,'#a67c52',1,'#6d4c2f']);g.fillRect(-w,-h,w*2,h*2);
    for(let i=0;i<26;i++){const x=between(R,-w/2,w/2);stroke(g,[[x,-h],[x+between(R,-7,7),-h/4],[x+between(R,-9,9),h/4],[x+between(R,-7,7),h]],between(R,.5,2.4),pick(R,['#3b220f55','#3b220f33','#e2bd8a33']))}
    for(let i=0;i<14;i++){const x=between(R,-w/2,w/2),y=between(R,-h/2,h/2);stroke(g,[[x,y],[x+between(R,-22,22),y+between(R,-9,9)]],.8,'#f3d6a555')}
    speck(g,R,90,0,0,w*.45,h*.4,['#fff4dd44','#fff4dd22'],.5,1.8);});
  smooth(g,P);g.lineWidth=2;g.strokeStyle='#4a2f1a';g.stroke();
}

/* ---------- the food ---------- */
function flatbread(g,R,o){
  const r=o.r||52,P=blobPts(R,0,0,r,r*between(R,.72,.86),.09,13);
  shadow(g,9,4,7,.55);paint(g,R,P,'#d3ac70');noShadow(g);
  inside(g,()=>smooth(g,P),()=>{
    disc(g,0,0,r*1.2,radial(g,0,0,0,r*1.1,[0,'#ead2a0',.55,'#d7b072',.85,'#b07b3d',1,'#8a5526'],-r*.2,-r*.2));
    for(let i=0;i<9;i++){const x=between(R,-r,r)*.72,y=between(R,-r,r)*.55,q=between(R,7,17);
      blob(g,R,x,y,q,q*.85,.22,10,R()*3);g.fillStyle=radial(g,x,y,0,q,[0,'#f0dbaa',.55,'#c68f4a',1,'#9a5f2a00']);g.fill();
      if(R()<.75){blob(g,R,x+between(R,-4,4),y+between(R,-4,4),q*.42,q*.3,.4,9,R()*3);g.fillStyle=pick(R,['#3d2010e0','#5a3015cc','#2a1609dd']);g.fill();speck(g,R,9,x,y,q*.8,q*.7,['#4a2712aa'],.6,2)}
      arc(g,x,y,q*.7,3.4,4.7,1.6,'#fff0cc99')}
    speck(g,R,120,0,0,r,r*.8,['#fff6e0bb','#fff6e066','#7a4a2066'],.4,1.5);});
  smooth(g,P);g.lineWidth=1.3;g.strokeStyle='#7a4c22aa';g.stroke();
}
function torn(g,R){ /* a torn half: the broken edge shows an open, pale crumb */
  const top=[[-42,-4],[-36,-24],[-12,-35],[18,-30],[38,-14],[42,-2]];
  const edge=[];for(let x=38;x>-42;x-=5)edge.push([x+between(R,-2,2),Math.sin(x*.07)*4+between(R,-2.5,2.5)]);
  const pts=top.concat(edge);
  const path=()=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()};
  shadow(g,9,4,7,.55);path();g.fillStyle='#c99a5c';g.fill();noShadow(g);
  inside(g,path,()=>{disc(g,-6,-24,34,radial(g,-6,-24,0,38,[0,'#ecd3a2',.6,'#cf9d58',1,'#985f2a']));
    for(let i=0;i<4;i++){const x=between(R,-28,26),y=between(R,-28,-14),q=between(R,4,9);disc(g,x,y,q,radial(g,x,y,0,q,[0,'#3f2009dd',1,'#3f200900']))}
    g.beginPath();edge.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.lineWidth=12;g.strokeStyle='#e8d0a2';g.lineJoin='round';g.stroke();
    for(let i=0;i<70;i++){const x=between(R,-40,38),y=between(R,-11,5)+Math.sin(x*.07)*4,r=between(R,.6,3);disc(g,x,y,r,'#9a6f3caa');disc(g,x+r*.3,y+r*.4,r*.55,'#fff1d0bb')}});
  path();g.lineWidth=1;g.strokeStyle='#7a4c2288';g.stroke();
}
function butter(g,R){
  plate(g,R,{rx:40,glaze:'coal'});
  shadow(g,6,3,4,.5);blob(g,R,0,0,23,19,.12,12,-.4);g.fillStyle='#e8cf8c';g.fill();noShadow(g);
  disc(g,0,0,20,radial(g,0,0,0,22,[0,'#f8eab8',.7,'#e5c97f',1,'#c7a45a00'],-6,-7));
  stroke(g,[[-17,4],[-6,13],[11,11],[17,-1],[9,-12],[-6,-11],[-9,-1],[0,5],[8,0]],5,'#b8934a66');
  stroke(g,[[-18,1],[-7,10],[10,8],[14,-2],[7,-10],[-6,-9],[-7,-1],[1,2]],2.6,'#fff6cfdd');
  speck(g,R,16,1,-1,15,12,['#fff','#f4efe4','#2b1c10aa'],.7,2);
  g.save();g.translate(19,17);g.rotate(-.9);shadow(g,4,2,3,.5);g.fillStyle='#a5764a';g.beginPath();g.roundRect(-4,4,8,34,4);g.fill();g.fillStyle=metal(g,-7,7);g.beginPath();g.ellipse(0,-6,5.5,14,0,0,TAU);g.fill();noShadow(g);g.restore();
}
function cucumber(g,R,x,y,r,a){
  g.save();g.translate(x,y);g.rotate(a);g.scale(1,between(R,.72,1));
  shadow(g,4,2,3,.55);blob(g,R,0,0,r,r,.05,11);g.fillStyle='#3f5a24';g.fill();noShadow(g);
  blob(g,R,0,0,r*.86,r*.86,.04,11);g.fillStyle=radial(g,0,0,0,r,[0,'#e3eab4',.6,'#c4d488',1,'#8fa650']);g.fill();
  for(let i=0;i<3;i++){const t=i/3*TAU+.3;blob(g,R,Math.cos(t)*r*.3,Math.sin(t)*r*.3,r*.26,r*.17,.2,8,t);g.fillStyle='#f0f0c8cc';g.fill();for(let k=0;k<4;k++)disc(g,Math.cos(t+(k-1.5)*.3)*r*.38,Math.sin(t+(k-1.5)*.3)*r*.38,1.3,'#f8f3d0')}
  arc(g,0,0,r*.7,3.5,4.6,1.4,'#ffffff99');g.restore();
}
function frond(g,R,x,y,a,len,col){g.save();g.translate(x,y);g.rotate(a);stroke(g,[[0,0],[len*.4,-3],[len,2]],1.1,col);
  for(let i=1;i<9;i++){const t=i/9*len;for(const s of[-1,1])stroke(g,[[t,0],[t+5,s*between(R,3,6)],[t+9,s*between(R,6,12)]],.8,col)}g.restore()}
function pickles(g,R){
  plate(g,R,{rx:54,glaze:'blood'});
  disc(g,2,3,35,'#96a85433');
  for(let i=0;i<13;i++){const a=i*2.4,d=Math.sqrt(i/13)*27;cucumber(g,R,Math.cos(a)*d,Math.sin(a)*d,between(R,11,14),R()*3)}
  frond(g,R,-22,6,-.4,34,'#41621f');frond(g,R,8,-16,1.4,26,'#557a2a');speck(g,R,14,0,0,34,32,['#d8b44a','#7a5a20','#f3efe0'],.8,1.8);
}
function lemonHalf(g,R,r){
  shadow(g,6,3,5,.55);blob(g,R,0,0,r,r*.96,.04,12);g.fillStyle='#d9a91e';g.fill();noShadow(g);
  disc(g,0,0,r*.86,'#f6eab5');disc(g,0,0,r*.78,radial(g,0,0,0,r*.8,[0,'#f7d95a',1,'#e3b32a']));
  for(let i=0;i<8;i++){const t=i/8*TAU;stroke(g,[[0,0],[Math.cos(t)*r*.8,Math.sin(t)*r*.8]],1.7,'#fbefbc')}
  disc(g,0,0,r*.12,'#fbefbc');
  inside(g,()=>blob(g,R,0,0,r*.82,r*.82,.03,12),()=>{for(let i=0;i<5;i++){const x=between(R,-r,r)*.6,y=between(R,-r,r)*.6,q=between(R,r*.25,r*.55);disc(g,x,y,q,radial(g,x,y,0,q,[0,'#4a1f05d0',.5,'#9a4a0aa0',1,'#b5601000']))}});
  speck(g,R,12,0,0,r*.6,r*.6,['#ffffffbb'],.5,1.4);arc(g,0,0,r*.92,3.4,4.5,1.6,'#fff3b0');
}
function thigh(g,R,x,y,a){
  g.save();g.translate(x,y);g.rotate(a);
  const P=blobPts(R,0,0,between(R,33,39),between(R,23,27),.13,11);
  shadow(g,9,4,7,.6);paint(g,R,P,'#b96f22');noShadow(g);
  inside(g,()=>smooth(g,P),()=>{
    disc(g,0,0,42,radial(g,0,0,0,40,[0,'#eeb95a',.45,'#d08c30',.8,'#a35a17',1,'#6e3509'],-10,-9));
    for(let i=0;i<6;i++){const qx=between(R,-30,30),qy=between(R,-20,20),q=between(R,5,12);disc(g,qx,qy,q,radial(g,qx,qy,0,q,[0,'#5a2505aa',1,'#5a250500']))}
    g.save();g.rotate(.75);for(let i=-2;i<=2;i++){const yy=i*14+between(R,-2,2);stroke(g,[[-36,yy],[-12,yy+between(R,-2,2)],[14,yy],[36,yy+2]],between(R,3,5),'#2a0f02b8');stroke(g,[[-34,yy+3.6],[34,yy+4.6]],1,'#ffd58a66')}g.restore();
    for(let i=0;i<3;i++)stroke(g,[[between(R,-26,0),between(R,-18,0)],[between(R,-8,12),between(R,-16,2)],[between(R,4,26),between(R,-10,8)]],between(R,1.4,2.6),'#ffe2a0aa');
    speck(g,R,45,0,0,36,24,['#2f1503aa','#f8d890aa','#fff0c077'],.5,1.7);});
  smooth(g,P);g.lineWidth=1.2;g.strokeStyle='#4d2305cc';g.stroke();
  for(let i=0;i<6;i++){disc(g,between(R,-22,22),between(R,-14,10),between(R,.8,2),'#ffffffcc')}
  g.restore();
}
function herbs(g,R,n,rx,ry){for(let i=0;i<n;i++){const x=between(R,-rx,rx),y=between(R,-ry,ry),a=R()*TAU;blob(g,R,x,y,between(R,2.5,5),between(R,1.4,2.8),.3,7,a);g.fillStyle=pick(R,['#3f6a1f','#5c8a2c','#2c4d17']);g.fill()}}
function chicken(g,R){
  plate(g,R,{rx:100,ry:134,glaze:'ash'});
  disc(g,4,10,75,radial(g,4,10,0,85,[0,'#b9842c55',.7,'#b9842c22',1,'#b9842c00']));
  thigh(g,R,-28,-66,.5);thigh(g,R,32,-36,-.8);thigh(g,R,-32,-6,-.25);thigh(g,R,28,30,.9);thigh(g,R,-24,62,-.7);
  g.save();g.translate(30,84);g.rotate(.3);lemonHalf(g,R,23);g.restore();
  g.save();g.translate(46,-86);g.rotate(1.2);lemonHalf(g,R,20);g.restore();
  herbs(g,R,44,66,100);speck(g,R,40,0,0,72,104,['#fff','#1c1008aa'],.6,1.6);
}
function auberg(g,R,x,y,a){
  g.save();g.translate(x,y);g.rotate(a);
  /* half an aubergine: narrow neck at the stem, full round belly */
  const P=[[0,-72],[10,-66],[13,-48],[18,-24],[31,2],[39,30],[36,54],[21,70],[0,75],[-22,70],[-37,53],[-39,29],[-30,1],[-17,-24],[-13,-48],[-10,-66]].map(p=>[p[0]+between(R,-1,1),p[1]+between(R,-1,1)]);
  shadow(g,11,5,8,.6);paint(g,R,P,'#2a0b20');noShadow(g);
  inside(g,()=>smooth(g,P),()=>{g.fillStyle=linear(g,-40,0,40,0,[0,'#6b2a58',.3,'#2a0b20',.8,'#1b0614',1,'#4a1a3c']);g.fillRect(-45,-80,90,160)});
  stroke(g,[[-33,10],[-34,34],[-27,56],[-12,68]],3,'#e3b8d877');
  const F=P.map(p=>[p[0]*.72,p[1]*.84+4]);
  paint(g,R,F,'#d9bd7e','#8a9050',1.6);
  inside(g,()=>smooth(g,F),()=>{
    disc(g,0,14,60,radial(g,0,14,0,64,[0,'#e8d79c',.5,'#cfae68',.8,'#a5702f',1,'#6b3e14'],-7,0));
    g.lineCap='round';for(const s of[-1,1])for(let i=-6;i<7;i++){const yy=i*17+between(R,-2,2);stroke(g,[[-40,yy-36*s*.8],[0,yy+between(R,-3,3)],[40,yy+36*s*.8]],1.7,'#6b3a1070')}
    for(let i=0;i<11;i++){const qx=between(R,-22,22),qy=between(R,-45,58),q=between(R,5,13);disc(g,qx,qy,q,radial(g,qx,qy,0,q,[0,'#4a1f05cc',1,'#4a1f0500']))}
    speck(g,R,50,0,10,24,50,['#f3e6bcaa','#9a7a40aa'],.7,1.7);});
  stroke(g,[[0,-70],[2,-81],[10,-87]],6.5,'#4c5626');
  for(const d of[-1,0,1])paint(g,R,[[d*3-5,-73],[d*11,-52-Math.abs(d)*-2],[d*3+5,-73]],'#55612b');
  /* tahini off the back of a spoon: one loose thread, a few drops */
  const z=[[-6,46],[5,36],[-4,22],[1,10],[7,0],[0,-16],[-3,-30],[1,-42]].map(p=>[p[0]+between(R,-5,5),p[1]+between(R,-5,5)]);
  const pool=blobPts(R,z[2][0],z[2][1]+4,10,15,.3,10,between(R,-.5,.5));shadow(g,3,1,2,.35);paint(g,R,pool,'#e4d6b4');stroke(g,z,3,'#e4d6b4');noShadow(g);stroke(g,z.slice(1,5),1.4,'#fbf4dfcc');
  for(let i=0;i<5;i++){const x=between(R,-18,18),y=between(R,-20,52);blob(g,R,x,y,between(R,1.6,4),between(R,1.4,3),.2,8);g.fillStyle='#e4d6b4';g.fill()}
  g.restore();
}
function aubergine(g,R){
  plate(g,R,{rx:92,ry:104,glaze:'coal'});
  auberg(g,R,-32,4,-.16);auberg(g,R,36,-2,.2);
  herbs(g,R,32,58,70);speck(g,R,70,0,0,60,70,['#e9e0c8','#1d130a'],.7,1.4);
}
function carrot(g,R,x,y,a,len){
  g.save();g.translate(x,y);g.rotate(a);
  const w=between(R,11,15),h=len/2,bend=between(R,-9,9);
  const P=[[-h,-w*.5],[-h+8,-w],[-h*.3,-w*.82+bend*.6],[h*.4,-w*.5+bend],[h,bend*.3],[h*.4,w*.5+bend],[-h*.3,w*.84+bend*.6],[-h+8,w],[-h,w*.5]];
  for(let i=0;i<4;i++)stroke(g,[[-h+2,between(R,-4,4)],[-h-9,between(R,-9,9)],[-h-between(R,16,26),between(R,-14,14)]],between(R,1.6,3),pick(R,['#5d7a2a','#86a03c','#4a5f1f']));
  shadow(g,8,4,7,.6);paint(g,R,P,'#d4651a');noShadow(g);
  inside(g,()=>smooth(g,P),()=>{
    g.fillStyle=linear(g,0,-w,0,w+bend,[0,'#f79a3a',.45,'#dd6a1c',1,'#8c3208']);g.fillRect(-h-4,-w*3,len+8,w*6);
    for(let i=0;i<7;i++){const xx=-h+R()*len;stroke(g,[[xx,-w*2],[xx+between(R,-3,3),0],[xx+between(R,-4,4),w*2]],.9,'#7a2a0877')}
    for(let i=0;i<5;i++){const xx=between(R,-h,h*.8),yy=between(R,-w,w)*.6+bend*.5,q=between(R,6,13);disc(g,xx,yy,q,radial(g,xx,yy,0,q,[0,'#250c02ee',.45,'#4d1a05bb',1,'#4d1a0500']))}
    stroke(g,[[-h+8,-w*.45],[-h*.2,-w*.4+bend*.6],[h*.55,-w*.15+bend]],2.4,'#ffd9a099');});
  g.restore();
}
function carrots(g,R){
  plate(g,R,{rx:66,ry:112,glaze:'blood'});
  for(let i=0;i<7;i++)carrot(g,R,-36+i*12+between(R,-4,4),between(R,-10,14),Math.PI/2*(i%3?1:-1)+between(R,-.22,.22),between(R,128,160));
  herbs(g,R,18,40,76);speck(g,R,34,0,0,46,84,['#fff','#2a1204aa'],.6,1.6);
}
function potato(g,R,x,y,r){ /* boiled, crushed until the skin splits, then roasted */
  const P=[],rot=R()*TAU;for(let i=0;i<13;i++){const t=i/13*TAU+rot,k=between(R,.84,1.1);P.push([x+Math.cos(t)*r*k,y+Math.sin(t)*r*.9*k])}
  shadow(g,9,4,7,.6);paint(g,R,P,'#9c6420');noShadow(g);
  inside(g,()=>smooth(g,P),()=>{
    disc(g,x,y,r*1.3,radial(g,x,y,0,r*1.15,[0,'#d9ab5a',.7,'#b97a28',1,'#7a4210'],x-r*.3,y-r*.3));
    speck(g,R,30,x,y,r,r,['#5e3008aa','#e0ac54aa'],.6,2);});
  /* the pale floury middle bursting through the skin */
  const F=blobPts(R,x+between(R,-4,4),y+between(R,-4,4),r*.52,r*.42,.34,11,R()*3);
  shadow(g,3,1,2,.35);paint(g,R,F,'#f1dda6');noShadow(g);
  inside(g,()=>smooth(g,F),()=>{
    for(let i=0;i<7;i++){const qx=x+between(R,-r,r)*.5,qy=y+between(R,-r,r)*.5,q=between(R,3,7);disc(g,qx,qy,q,radial(g,qx,qy,0,q,[0,pick(R,['#c08528aa','#fff6d4cc','#a96a1c88']),1,'#f1dda600']))}
    speck(g,R,26,x,y,r*.6,r*.5,['#fffbe8cc','#b9822eaa'],.6,1.8)});
  for(let i=0;i<3;i++){const a=R()*TAU;stroke(g,[[x+Math.cos(a)*r*.35,y+Math.sin(a)*r*.3],[x+Math.cos(a+.25)*r*.62,y+Math.sin(a+.25)*r*.55],[x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.8]],2,'#e9c678')}
  arc(g,x,y,r*.8,3.5,4.6,2,'#ffdf9a88');
}
function potatoes(g,R){
  plate(g,R,{rx:80,glaze:'coal'});
  for(const [x,y] of [[-30,-28],[16,-36],[38,2],[-40,14],[-3,2],[20,36],[-18,40]])potato(g,R,x,y,between(R,21,27));
  herbs(g,R,22,48,48);speck(g,R,55,0,0,54,54,['#fff','#fdf6e0','#2a190a99'],.6,1.8);
}
function leaf(g,R,x,y,a,len,wd,kind){
  g.save();g.translate(x,y);g.rotate(a);
  const P=[[0,0],[len*.22,-wd*.6],[len*.55,-wd],[len*.85,-wd*.68],[len,0],[len*.85,wd*.7],[len*.52,wd],[len*.2,wd*.55]].map(p=>[p[0]+between(R,-3,3),p[1]+between(R,-3,3)]);
  const k={bay:['#4d6330','#2b3a1b','#8d9c62'],rad:['#8d2440','#4f0f24','#f1e2da'],endive:['#eef0c4','#b9c766','#fbf8e2'],green:['#7fa03c','#3c5a1c','#d5e0a8']}[kind];
  shadow(g,6,3,5,.5);paint(g,R,P,k[1]);noShadow(g);
  inside(g,()=>smooth(g,P),()=>{g.fillStyle=linear(g,0,0,len,0,[0,k[2],.35,k[0],1,k[1]]);g.fillRect(-4,-wd-6,len+10,wd*2+12);
    g.fillStyle=linear(g,0,-wd,0,wd,[0,'#ffffff33',.5,'#0000',1,'#00000033']);g.fillRect(-4,-wd-6,len+10,wd*2+12);
    stroke(g,[[0,0],[len*.45,between(R,-2,2)],[len*.92,0]],2.6,k[2]);for(let i=1;i<6;i++){const t=i*len*.15;for(const s of[-1,1])stroke(g,[[t,0],[t+len*.1,s*wd*.45],[t+len*.2,s*wd*.85]],1,k[2]+'bb')}});
  smooth(g,P);g.lineWidth=.9;g.strokeStyle=kind==='rad'?'#c96a80aa':'#e6edb466';g.stroke();g.restore();
}
function leaves(g,R){
  plate(g,R,{rx:86,glaze:'ash'});disc(g,0,0,64,radial(g,0,0,0,66,[0,'#3a2a0833',1,'#3a2a0800']));
  const kinds=['green','rad','endive','green','rad','green','endive','rad'];
  for(let i=0;i<19;i++){const a=i*2.39,d=i<8?44:i<14?24:6,x=Math.cos(a)*d,y=Math.sin(a)*d,dir=a+between(R,2.3,4);leaf(g,R,x,y,dir,between(R,36,54),between(R,11,18),kinds[i%8])}
  speck(g,R,30,0,0,50,50,['#e8d9a0','#fff','#2a1a0a'],.7,1.6);
}
function fishFennel(g,R){
  plate(g,R,{rx:76,ry:106,glaze:'ash'});
  for(let i=0;i<44;i++){const x=between(R,-40,40),y=between(R,-66,66),r=between(R,13,28),a=R()*TAU,a1=a+between(R,1.6,3.2);
    shadow(g,2,1,2,.3);arc(g,x,y,r,a,a1,between(R,2.6,5),pick(R,['#eef2d4ee','#d7e2aaee','#c6d690ee','#f8f8e6ee']));noShadow(g);arc(g,x,y,r-2.6,a,a1,.8,'#8ea05088')}
  /* hot-smoked fish broken into big flakes, a few still wearing bronze skin */
  for(const [x,y,a,w,h,skin] of [[-14,-40,.7,48,30,1],[14,-16,-.6,30,24,0],[-10,8,.15,40,30,0],[22,28,1.1,46,28,1],[-22,38,-.5,34,24,0],[2,58,1.6,40,24,1],[10,-60,2.3,24,18,0],[-30,4,1,20,15,0],[30,2,.3,17,13,0],[8,12,-1.2,22,14,0]]){
    g.save();g.translate(x,y);g.rotate(a);
    const P=[[-.5,-.12],[-.3,-.46],[.06,-.38],[.3,-.5],[.5,-.14],[.42,.22],[.18,.48],[-.12,.34],[-.4,.44]].map(p=>[p[0]*w+between(R,-3,3),p[1]*h+between(R,-3,3)]);
    const path=()=>{g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()};
    shadow(g,7,4,6,.55);path();g.fillStyle='#d9a873';g.fill();noShadow(g);
    inside(g,path,()=>{g.fillStyle=linear(g,-w/2,-h/2,w/2,h/2,[0,'#f8dfb6',.5,'#e3b27c',1,'#a96f3e']);g.fillRect(-w,-h,w*2,h*2);
      /* the flake's own layers: a few broad, broken seams */
      for(let i=0;i<3;i++){const xx=between(R,-w*.35,w*.35);stroke(g,[[xx-between(R,4,9),-h*.6],[xx+between(R,0,5),between(R,-4,4)],[xx-between(R,2,8),h*.6]],between(R,.8,1.8),'#7a451f88');stroke(g,[[xx-3,-h*.6],[xx+6,0],[xx-1,h*.6]],between(R,2,4),'#fff3da66')}
      speck(g,R,30,0,0,w*.5,h*.5,['#9a5f2e66','#fff6e0aa'],.5,1.8);
      if(skin){smooth(g,[[-w*.6,-h*.7],[w*.6,-h*.7],[w*.5,-h*.16],[w*.1,-h*.04],[-w*.3,-h*.2],[-w*.55,-h*.1]]);g.fillStyle=linear(g,0,-h*.6,0,0,[0,'#3c200c',.6,'#9a6322',1,'#d9a344']);g.fill();
        speck(g,R,22,0,-h*.32,w*.45,h*.2,['#ffeaa0cc','#2a1406aa','#c9d0c066'],.5,1.5);stroke(g,[[-w*.4,-h*.34],[0,-h*.28],[w*.4,-h*.36]],1.6,'#f3d98a99')}});
    g.restore()}
  for(let i=0;i<6;i++)frond(g,R,between(R,-40,30),between(R,-70,70),R()*TAU,between(R,20,30),'#4c6e24');
  g.save();g.translate(-42,-72);lemonHalf(g,R,17);g.restore();speck(g,R,34,0,0,52,80,['#1c1008cc','#fff'],.6,1.5);
}
function fritters(g,R){
  plate(g,R,{rx:76,glaze:'blood'});
  for(const [x,y] of [[-30,-26],[28,-30],[34,24],[-32,28],[1,0]]){
    const P=blobPts(R,x,y,between(R,25,30),between(R,23,27),.14,16,R()*3);
    shadow(g,9,4,7,.6);paint(g,R,P,'#b4761f');noShadow(g);
    inside(g,()=>smooth(g,P),()=>{disc(g,x,y,34,radial(g,x,y,0,31,[0,'#eec46a',.55,'#cd9032',.85,'#94530f',1,'#60300a'],x-7,y-7));
      for(let i=0;i<20;i++){const qx=x+between(R,-22,22),qy=y+between(R,-20,20),a=R()*TAU;arc(g,qx,qy,between(R,3,7),a,a+between(R,1.4,2.8),between(R,1.4,3),pick(R,['#6f8f2acc','#a9bd58cc','#e4e8a8cc','#4f691ccc']))}
      speck(g,R,50,x,y,28,26,['#5a2c06aa','#fbe2a0aa'],.6,2.2)});
    for(let i=0;i<14;i++){const a=R()*TAU;stroke(g,[[x+Math.cos(a)*23,y+Math.sin(a)*22],[x+Math.cos(a+.12)*30,y+Math.sin(a+.12)*28]],1.6,'#8a4f12')}}
  herbs(g,R,12,48,48);speck(g,R,24,0,0,48,48,['#fff','#fdf6e0'],.7,1.6);
}
function custard(g,R,o){
  plate(g,R,{rx:41,glaze:'ash'});
  const e=o&&o.eaten;
  blob(g,R,0,0,29,29,.015,16);g.fillStyle='#e7c983';g.fill();
  const P=blobPts(R,0,0,28,28,.02,16);
  paint(g,R,P,'#a5561a');
  inside(g,()=>smooth(g,P),()=>{disc(g,0,0,30,radial(g,0,0,0,30,[0,'#e09a3a',.45,'#b8661c',.8,'#7a300c',1,'#3d1405'],-7,-8));
    for(let i=0;i<9;i++){const x=between(R,-20,20),y=between(R,-20,20),q=between(R,3,9);disc(g,x,y,q,radial(g,x,y,0,q,[0,'#2a0c02cc',1,'#2a0c0200']))}
    if(e){blob(g,R,9,11,18,15,.2,10);g.fillStyle='#efd9a0';g.fill();blob(g,R,12,14,11,9,.25,9);g.fillStyle=GLAZE.ash.well[1];g.fill()}});
  arc(g,0,0,20,3.4,4.6,3.4,'#ffe7b0aa');arc(g,0,0,23,.3,.9,1.4,'#ffe7b055');
  speck(g,R,e?5:13,-4,-3,15,13,['#fff','#fffaf0'],.9,2.2);
}
function matches(g,R){
  shadow(g,9,5,7,.55);g.fillStyle='#5a1a16';g.fillRect(-34,-22,68,44);noShadow(g);
  g.fillStyle='#d9d2c8';g.fillRect(-26,-14,52,28);g.fillStyle='#5a1a16';g.fillRect(-23,-11,46,22);disc(g,0,0,7,'#ff5b26');
  g.fillStyle='#2a1c14';g.fillRect(-34,-22,68,5);g.fillRect(-34,17,68,5);speck(g,R,60,0,0,34,22,['#0004','#fff2'],.4,1.2);
  for(const [x,y,a,spent] of[[52,18,-.5,0],[60,-8,.9,1],[44,36,.15,1]]){g.save();g.translate(x,y);g.rotate(a);shadow(g,3,2,2,.5);g.fillStyle='#d3a86c';g.fillRect(-22,-1.8,40,3.6);noShadow(g);
    if(spent){g.fillStyle='#1a100a';g.fillRect(6,-1.8,12,3.6);disc(g,19,0,2.8,'#0d0805')}else{g.beginPath();g.ellipse(19,0,5,3.4,0,0,TAU);g.fillStyle='#8a2a1c';g.fill()}g.restore()}
}
function bay(g,R){
  stroke(g,[[-62,22],[-20,2],[30,-6],[66,-30]],3,'#4a3418');
  for(let i=0;i<9;i++){const t=i/8,x=-56+t*112,y=20-t*46;leaf(g,R,x,y,(i%2?1:-1)*between(R,.6,1.1)-.4,between(R,36,50),between(R,7,10),'bay')}
}
function carafe(g,R,o){
  const w=o.wine!=='water';
  disc(g,26,32,44,radial(g,26,32,0,46,[0,w?'#10020288':'#140a0466',.7,'#140a0433',1,'#0000']));
  disc(g,0,0,40,radial(g,0,0,6,40,w?[0,'#7a1c17ee',.7,'#4d0f0ce8',.92,'#2a0706dd',1,'#e9f0ee55']:[0,'#cfe3e418',.8,'#bcd8da30',1,'#e9f0ee66']));
  arc(g,0,0,40,0,TAU,1.8,'#e8efecaa');arc(g,0,0,35,Math.PI*1.02,Math.PI*1.55,4,'#ffffffcc');arc(g,0,0,35,.2,.8,2,'#ffffff88');
  disc(g,0,0,14,w?'#2b0807':'#9fbcc044');arc(g,0,0,14,0,TAU,3,'#dfe9e6bb');arc(g,0,0,14,3.4,4.6,2.6,'#fff');disc(g,-18,-20,3.4,'#fff');
}
/* a chair from above: paper cord seat, curved back rail. Faces +x (towards the table) */
function chair(g,R){
  const seat=[[-52,-48],[0,-52],[50,-46],[54,0],[50,46],[0,52],[-52,48],[-56,0]];
  shadow(g,26,14,18,.6);paint(g,R,seat,'#1b1411');noShadow(g);
  const q=seat.map(p=>[p[0]*.86,p[1]*.86]);
  inside(g,()=>smooth(g,q),()=>{g.fillStyle='#8d7350';g.fillRect(-60,-60,120,120);
    /* four triangles of cord meeting in the middle */
    for(let k=0;k<4;k++){g.save();g.rotate(k*Math.PI/2);g.beginPath();g.moveTo(0,0);g.lineTo(60,-60);g.lineTo(60,60);g.closePath();g.clip();
      g.fillStyle=['#9a7e57','#7d6443','#8a7049','#a68a62'][k];g.fillRect(0,-60,60,120);
      for(let x=4;x<60;x+=3.4){g.fillStyle='#2c1d0f66';g.fillRect(x,-x,1.1,x*2);g.fillStyle='#e8cf9c55';g.fillRect(x+1.4,-x,.9,x*2)}g.restore()}
    disc(g,0,0,60,radial(g,0,0,10,62,[0,'#fff2d411',1,'#0d060266']));});
  smooth(g,q);g.lineWidth=1.5;g.strokeStyle='#000a';g.stroke();
  const rail=[[10,-58],[-30,-64],[-62,-44],[-74,0],[-62,44],[-30,64],[10,58]];
  shadow(g,10,6,8,.55);stroke(g,rail,13,'#241a14');noShadow(g);stroke(g,rail.map(p=>[p[0]+1,p[1]-1.5]),3,'#7d634c88');
  for(const p of [rail[0],rail[6],[-58,-38],[-58,38]]){disc(g,p[0],p[1],6.5,'#2f221a');arc(g,p[0],p[1],3.5,3.2,4.9,1.4,'#a88a6c99')}
}

/* ---------- a place setting, drawn facing +x (the guest sits at -x) ---------- */
function herbs2(g,R){ /* what is left on a plate halfway through */
  for(let i=0;i<7;i++){const x=between(R,-24,24),y=between(R,-24,24),a=R()*TAU;blob(g,R,x,y,between(R,2,7),between(R,1.5,4.5),.35,8,a);g.fillStyle=pick(R,['#c98a34','#a5641e','#557a26','#e0c48a','#7a2438']);g.fill()}
}
function setting(g,R,o){
  const st=o.state||'set';
  const at=(x,y,a,fn,arg)=>{g.save();g.translate(x,y);g.rotate(a);fn(g,R,arg);g.restore()};
  if(st==='last'){
    at(2,between(R,-8,8),between(R,-.2,.2),plate,{rx:54,glaze:o.glaze||'coal'});
    g.save();g.translate(2,0);smear(g,R,34,pick(R,['#b8762a66','#d9cba455','#5a1a1666']));g.restore();
    if(R()<.7){at(-6,between(R,-12,6),between(R,-.5,.2),knife);at(14,between(R,0,16),between(R,-.2,.5),fork)}else{at(-6,56,1.5,knife);at(8,-52,-1.3,fork)}
    at(between(R,-6,20),between(R,66,84),R()*3,R()<.65?napkin:crumbs,R()<.65?{crumpled:1,col:o.nap}:{w:70,h:50,n:14});
    at(between(R,56,92),between(R,-84,-46),0,glass,{r:24,fill:'dregs'});
    if(R()<.5)at(between(R,66,100),between(R,-16,30),0,glass,{r:19,fill:R()<.5?'water':'dregs'});
    at(between(R,30,80),between(R,36,70),0,crumbs,{w:60,h:60,n:12});
    return;
  }
  at(0,0,between(R,-.03,.03),plate,{rx:56,glaze:o.glaze||'coal'});
  if(st!=='eating')at(-2,0,between(R,-.05,.05),napkin,{w:40,h:80,col:o.nap});
  const small=fn=>(g2,R2)=>{g2.scale(.86,.86);fn(g2,R2)};
  at(-10,-76,Math.PI/2+between(R,-.04,.04),small(fork));
  at(-8,76,Math.PI/2+between(R,-.04,.04),small(knife));
  at(74,-56,0,glass,{r:23,fill:st==='set'?null:'red',level:between(R,.45,.72)});
  at(84,-6,0,glass,{r:18,fill:st==='set'?null:'water',level:.8});
  if(st==='eating'){at(0,0,0,smear,26);at(between(R,-20,4),between(R,-6,8),between(R,-.5,.5),herbs2);at(52,50,0,crumbs,{w:40,h:34,n:9})}
}

const DRAW={matches,bay,chair,setting,plate,flatbread,torn,butter,pickles,chicken,aubergine,carrots,potatoes,leaves,fishFennel,fritters,custard,carafe,candle,glass,napkin,knife,fork,spoon,board,crumbs,ring,spill,scorch};

/* ---------- room, timber, runner ---------- */
function floor(g,x0,y0,x1,y1){
  g.fillStyle='#2a221e';g.fillRect(x0,y0,x1-x0,y1-y0);
  for(let i=Math.floor(x0/96);i*96<x1;i++){const R=rng(9000+i*7),x=i*96;
    g.fillStyle=`rgba(${R()<.5?'0,0,0':'120,92,70'},${R()*.14})`;g.fillRect(x,y0,96,y1-y0);
    g.fillStyle='#0c0807';g.fillRect(x,y0,2.4,y1-y0);
    for(let j=Math.floor(y0/700)-1;j*700<y1;j++){const Q=rng(i*311+j*17);g.fillRect(x,j*700+Q()*700,96,2)}
    for(let k=0;k<5;k++){const Q=rng(i*97+k),xx=x+Q()*96;g.strokeStyle='#0c080740';g.lineWidth=between(Q,.6,2);g.beginPath();g.moveTo(xx,y0);for(let y=Math.floor(y0/300)*300;y<y1+300;y+=300)g.quadraticCurveTo(xx+Math.sin(y*.007+k*3+i)*9,y-150,xx,y);g.stroke()}
  }
}
/* table top: x from -300 to 300, y from t.y0 to t.y1 */
function timber(g,t,y0,y1){
  const a=t.y0,b=t.y1,cx=t.x||0;
  g.save();g.translate(cx,0);
  const path=()=>{g.beginPath();g.roundRect(-300,a,600,b-a,16)};
  shadow(g,60,26,34,.75);path();g.fillStyle='#3b2519';g.fill();noShadow(g);
  path();g.clip();
  const lo=Math.max(a,y0-40),hi=Math.min(b,y1+40);
  const planks=[-300,-172,-40,66,190,300],tone=['#4a2f20','#3d2619','#55372400','#442b1d','#39231700'];
  for(let p=0;p<5;p++){
    const x=planks[p],w=planks[p+1]-x,R=rng(40+p);
    g.fillStyle=['#4b3021','#3f271a','#523524','#462c1e','#3c2418'][p];g.fillRect(x,lo,w,hi-lo);
    /* long grain */
    for(let k=0;k<34;k++){
      const gx=x+R()*w,amp=between(R,2,13),f=between(R,.002,.008),ph=R()*TAU,col=pick(R,['#1c0d0566','#1c0d0544','#8a5c3a3d','#a8774c2b','#140803aa']),lw=between(R,.5,2.8);
      g.beginPath();for(let y=Math.floor(lo/26)*26;y<=hi+26;y+=26){const xx=gx+Math.sin(y*f+ph)*amp+Math.sin(y*f*3.1+ph)*amp*.25;y<=Math.floor(lo/26)*26?g.moveTo(xx,y):g.lineTo(xx,y)}
      g.strokeStyle=col;g.lineWidth=lw;g.stroke();
    }
    /* cathedral figure and knots */
    for(let j=Math.floor(lo/520)-1;j*520<hi;j++){const Q=rng(p*131+j*53+999);
      const kx=x+w*between(Q,.3,.7),ky=j*520+Q()*520;
      for(let r=1;r<6;r++){g.beginPath();g.ellipse(kx,ky,r*between(Q,4,9),r*between(Q,22,38),between(Q,-.04,.04),Math.PI*between(Q,.9,1.1),TAU*between(Q,.96,1.05));g.strokeStyle='#1a0b044d';g.lineWidth=between(Q,.8,2.2);g.stroke()}
      if(Q()<.45){const nx=x+w*between(Q,.15,.85),ny=j*520+Q()*520;g.beginPath();g.ellipse(nx,ny,4,9,between(Q,-.3,.3),0,TAU);g.fillStyle='#1c0c05cc';g.fill();for(let r=1;r<4;r++){g.beginPath();g.ellipse(nx,ny,7+r*4,13+r*8,0,0,TAU);g.strokeStyle='#1c0d0555';g.lineWidth=1.2;g.stroke()}}
    }
    /* pores and old cuts */
    for(let j=Math.floor(lo/200);j*200<hi;j++){const Q=rng(p*77+j*13+5);
      for(let i=0;i<60;i++){g.fillStyle=Q()<.7?'#140802aa':'#c9976455';g.fillRect(x+Q()*w,j*200+Q()*200,.9,between(Q,2,7))}
      if(Q()<.5){const sx=x+Q()*w,sy=j*200+Q()*200;stroke(g,[[sx,sy],[sx+between(Q,-30,30),sy+between(Q,-14,14)]],.8,'#d9ad7e44')}}
    g.fillStyle='#120703';g.fillRect(x-1.2,lo,2.4,hi-lo);g.fillStyle='#b98a5e33';g.fillRect(x+1.6,lo,1,hi-lo);
  }
  /* oiled sheen and edges */
  g.fillStyle=linear(g,-300,0,300,0,[0,'#ffdcae26',.04,'#ffdcae00',.3,'#ffd9a80f',.5,'#ffd9a800',.95,'#0000',1,'#0000004d']);g.fillRect(-300,lo,600,hi-lo);
  g.restore();
  g.save();g.translate(cx,0);g.beginPath();g.roundRect(-298.5,a+1.5,597,b-a-3,15);g.strokeStyle='#c4946455';g.lineWidth=2;g.stroke();g.restore();
}
function runner(g,t,y0,y1){
  const a=Math.max(t.y0-30,y0-20),b=Math.min(t.y1+30,y1+20),cx=t.x||0,w=t.rw||232;
  if(b<=a)return;
  g.save();g.translate(cx,0);
  const edge=(s,y)=>s*w/2+Math.sin(y*.011+s)*3+Math.sin(y*.037+s*4)*1.2;
  const step=18,ys=[];const from=Math.max(t.y0+(t.bare||26),Math.floor(a/step)*step),to=Math.min(t.y1-(t.bare||26),b);
  if(to<=from){g.restore();return}
  for(let y=from;y<to;y+=step)ys.push(y);ys.push(to);
  const path=()=>{g.beginPath();ys.forEach((y,i)=>i?g.lineTo(edge(-1,y),y):g.moveTo(edge(-1,y),y));[...ys].reverse().forEach(y=>g.lineTo(edge(1,y),y));g.closePath()};
  shadow(g,8,4,5,.55);path();g.fillStyle='#a89e8e';g.fill();noShadow(g);
  path();g.clip();
  for(let j=Math.floor(from/240);j*240<to;j++){const R=rng(3000+j);weave(g,R,-w/2-6,j*240,w+12,240)}
  for(let j=Math.floor(from/330)-1;j*330<to+330;j++){const R=rng(5000+j),y=j*330+R()*200; /* creases from folding */
    g.fillStyle=linear(g,0,y-18,0,y+18,[0,'#0000',.45,'#fff5e026',.55,'#2a1a0c30',1,'#0000']);g.fillRect(-w/2-6,y-18,w+12,36)}
  g.fillStyle=linear(g,-w/2,0,w/2,0,[0,'#2a1a0c33',.08,'#0000',.45,'#fff6e40f',.92,'#0000',1,'#2a1a0c44']);g.fillRect(-w/2-8,from,w+16,to-from);
  for(const s of[-1,1]){for(let y=from;y<to;y+=7){g.fillStyle='#4a382699';g.fillRect(edge(s,y)-s*11-1,y,2,3.4)}stroke(g,ys.map(y=>[edge(s,y)-s*6,y]),1,'#f4ecdc66')}
  g.restore();
}

/* ---------- painting a rectangle of the world ---------- */
function paintWorld(g,w,x0,y0,x1,y1,scale){
  S=scale;
  floor(g,x0,y0,x1,y1);
  const near=o=>o.y+(o.ext||190)>y0&&o.y-(o.ext||190)<y1;
  const run=list=>{for(const o of list){if(!near(o))continue;g.save();g.translate(o.x,o.y);g.rotate(o.a||0);DRAW[o.k](g,rng(o.seed),o);noShadow(g);g.restore()}};
  run(w.items.filter(o=>o.k==='chair'));
  for(const t of w.tables){ timber(g,t,y0,y1); }
  run(w.items.filter(o=>o.k==='scorch'));
  for(const t of w.tables){ runner(g,t,y0,y1); }
  run(w.items.filter(o=>o.k!=='chair'&&o.k!=='scorch'));
  /* paper tooth over everything, so it reads as one painting */
  const R=rng(Math.round(y0*7+x0)+11),n=(x1-x0)*(y1-y0)/70;
  for(let i=0;i<n;i++){g.fillStyle=i&1?'rgba(255,244,225,.055)':'rgba(8,3,0,.09)';g.fillRect(x0+R()*(x1-x0),y0+R()*(y1-y0),1.4,1.4)}
}

/* ---------- worlds ---------- */
let SEED=1;
const it=(k,x,y,a=0,o={})=>Object.assign({k,x,y,a,seed:(SEED=SEED*16807%2147483647)},o);
/* seat: side -1 left, 1 right */
function seat(items,side,y,state,o={}){
  const R=rng(Math.round(y*13+side*7+101));
  const pushed=state==='last'?between(R,8,70):0;
  items.push(it('chair',side*(322+pushed),y+(state==='last'?between(R,-24,24):between(R,-4,4)),(side<0?0:Math.PI)+(state==='last'?between(R,-.45,.45):between(R,-.04,.04))));
  if(state!=='bare')items.push(it('setting',side*212,y,side<0?0:Math.PI,Object.assign({state,ext:200},o)));
}
const STATION=900;
/* the long table through the evening: six stations */
function evening(){
  SEED=4821;const I=[],Y=n=>n*STATION;
  const places=[-330,-110,110,330];
  for(let s=0;s<6;s++){
    const state=['bare','set','served','eating','eating','last'][s];
    places.forEach((dy,i)=>{seat(I,-1,Y(s)+dy,state,{nap:(i+s)%3?'ash':'blood'});seat(I,1,Y(s)+dy+8,state,{nap:(i+s)%3===1?'blood':'ash'})});
  }
  /* old marks that are there before anyone arrives */
  I.push(it('scorch',150,-250,.3,{r:44}),it('scorch',-190,190,-.5,{r:30}),it('ring',196,120,0,{r:30,col:'#1a0a0466'}),it('ring',212,146,0,{r:26,col:'#1a0a0448'}),it('scorch',70,Y(3)+20,1,{r:36}),it('scorch',-200,Y(5)-200,.2,{r:40}));
  /* 5 pm: the cloth, a bowl of matches would be too much; leave the folded linen waiting */
  I.push(it('matches',-44,-138,-.35),it('bay',18,178,.9),it('napkin',-6,20,1.52,{w:150,h:112}),it('napkin',-2,12,1.6,{w:146,h:108}),it('candle',2,-250,0),it('candle',-12,300,0),it('plate',180,-20,0,{rx:58,glaze:'coal'}),it('plate',177,-24,.4,{rx:57,glaze:'coal'}),it('plate',174,-28,.9,{rx:56,glaze:'coal'}),it('knife',-200,-90,.18),it('knife',-178,-86,.1),it('fork',-150,-92,.02),it('fork',-128,-84,-.12));
  /* 6 pm: laid, candles lit, water on the table */
  for(const dy of[-300,0,300])I.push(it('candle',0,Y(1)+dy,0,{lit:1}));
  I.push(it('carafe',-42,Y(1)-150,0,{wine:'water'}),it('carafe',36,Y(1)+150,0,{wine:'water'}));
  /* 7 pm: bread, butter, pickles; the full table starts with fish and fritters */
  let y=Y(2);
  const bread=(x,yy,a)=>I.push(it('board',x,yy,a,{w:152,h:184}),it('flatbread',x-8,yy-34,a+.3,{r:60}),it('flatbread',x+6,yy+32,a+2.1,{r:55}),it('torn',x-22,yy+62,a-.5),it('crumbs',x+10,yy+108,0,{w:130,h:50,n:30}));
  I.push(it('candle',0,y-420,0,{lit:1}));
  bread(-10,y-300,.08);I.push(it('butter',52,y-164,0),it('pickles',-48,y-138,0),it('candle',24,y-60,0,{lit:1}),it('fishFennel',-12,y+60,-.12,{ext:170}),it('fritters',14,y+232,0),it('butter',-70,y+318,2),it('candle',52,y+322,0,{lit:1}),it('carafe',-20,y+420,0,{wine:'red'}));
  bread(6,y+560,-.1);
  /* 8 pm: from the grill */
  y=Y(3);
  I.push(it('chicken',-4,y-260,.06,{ext:170}),it('candle',-76,y-98,0,{lit:1}),it('carrots',36,y-20,.14,{ext:160}),it('potatoes',-30,y+158,0),it('carafe',78,y+90,0,{wine:'red'}),it('candle',68,y+236,0,{lit:1}),it('aubergine',-6,y+344,-.1,{ext:150}),it('leaves',10,y-468,0),it('pickles',-44,y+488,0),it('candle',50,y+478,0,{lit:1}),it('ring',-168,y+222,0,{r:24}),it('crumbs',128,y+60,0,{w:40,h:200,n:24}));
  /* 9.30 pm: custard, and the grill dishes nearly finished */
  y=Y(4);
  for(const [dx,dy] of[[-66,-300],[52,-200],[-40,-84],[62,26],[-62,128],[40,232],[-30,340]])I.push(it('custard',dx,y+dy,0,{eaten:dy>0&&dx>0}),it('spoon',dx+52,y+dy+6,.5+dy/400));
  I.push(it('candle',46,y-340,0,{lit:1}),it('candle',-4,y+40,0,{lit:1,low:1}),it('carafe',-60,y+260,0,{wine:'red'}),it('candle',56,y+372,0,{lit:1,low:1}),it('butter',34,y-108,0),it('crumbs',0,y,0,{w:200,h:760,n:90}),it('spill',-132,y+214,0,{r:20}),it('ring',150,y-220,0,{r:23}));
  /* 11 pm: the last glasses */
  y=Y(5);
  for(const [dx,dy,f] of[[-44,-250,'dregs'],[-6,-228,'dregs'],[58,-60,'water'],[-70,96,'dregs'],[20,210,'dregs'],[62,236,null],[-30,330,'dregs']])I.push(it('glass',dx,y+dy,0,{r:24,fill:f}));
  I.push(it('carafe',34,y-160,0,{wine:'water'}),it('candle',-6,y-330,0,{lit:1,low:1}),it('candle',10,y+20,0,{lit:1,low:1}),it('napkin',-62,y-86,.7,{crumpled:1,col:'blood'}),it('napkin',56,y+140,2,{crumpled:1}),it('custard',-46,y+190,0,{eaten:1}),it('spoon',2,y+168,1.1),it('custard',40,y-280,0,{eaten:1}),it('ring',66,y+70,0,{r:24}),it('ring',80,y+96,0,{r:24}),it('spill',130,y-120,0,{r:30}),it('spill',-90,y+10,0,{r:15}),it('crumbs',0,y,0,{w:230,h:780,n:170}),it('candle',40,y+400,0,{lit:1,low:1}),it('ring',-168,y-190,0,{r:23}));
  return{items:I,tables:[{y0:-440,y1:Y(5)+470}],candles:I.filter(o=>o.k==='candle'&&o.lit)};
}
/* the planner: the same table, sized to the party */
function party(count,two,menu,stack){
  SEED=977;const I=[],tables=[];
  const groups=two?[Math.ceil(count/2),Math.floor(count/2)]:[count];
  const lens=groups.map(n=>Math.ceil((n-(n>=14?2:0))/2)*200+90+(n>=14?120:0));
  groups.forEach((n,gi)=>{
    const cx=two&&!stack?(gi?455:-455):0,cy=two&&stack?(gi?1:-1)*(lens[1-gi]+300)/2:0;
    const ends=n>=14?2:0,side=n-ends,L=Math.ceil(side/2),Rr=side-L,len=L*200+90;
    const y0=-len/2,y1=len/2,local=[];
    tables.push({x:cx,y0:ends?y0-60:y0,y1:ends?y1+60:y1,bare:46});
    for(let i=0;i<L;i++)seat(local,-1,(i-(L-1)/2)*200,'set',{nap:i%3?'ash':'blood'});
    for(let i=0;i<Rr;i++)seat(local,1,(i-(Rr-1)/2)*200,'set',{nap:i%3===1?'blood':'ash'});
    if(ends)for(const s of[-1,1]){const y=s*(y1+60);local.push(it('chair',0,y+s*34,s<0?Math.PI/2:-Math.PI/2),it('setting',0,y-s*96,s<0?Math.PI/2:-Math.PI/2,{state:'set',ext:200}))}
    /* the chosen menu down the middle: dishes in order until the runner is full */
    const H={board:196,butter:92,pickles:116,chicken:276,carrots:232,potatoes:170,aubergine:214,leaves:180,fishFennel:218,fritters:160,custard:92};
    const order=menu===105?['chicken','fishFennel','board','carrots','custard','potatoes','fritters','leaves','aubergine','pickles','custard','butter']
      :['chicken','board','carrots','aubergine','potatoes','leaves','pickles','butter'];
    const room=len-(ends?230:40),row=[];let used=0;
    for(let i=gi*3;;i++){const k=order[i%order.length];if(used+H[k]+8>room)break;row.push(k);used+=H[k]+8}
    const gap=(room-used)/Math.max(1,row.length);let at=-room/2;
    row.forEach((k,i)=>{
      const y=at+(H[k]+8+gap)/2,x=['butter','pickles','custard'].includes(k)?(i%2?44:-44):between(rng(i*31+7),-14,14);
      if(k==='board')local.push(it('board',x,y,.07,{w:146,h:178}),it('flatbread',x-4,y-30,1,{r:56}),it('flatbread',x+6,y+34,2.6,{r:52}));
      else local.push(it(k,x,y,between(rng(i*17+3),-.14,.14),{ext:170}));
      at+=H[k]+8+gap;
      if(i%2===0&&i<row.length-1)local.push(it('candle',i%4?76:-76,at,0,{lit:1}));
      else if(i%4===1&&i<row.length-1)local.push(it('carafe',i%8===1?72:-72,at,0,{wine:i%8===1?'red':'water'}));
    });
    for(const o of local){o.x+=cx;o.y+=cy;I.push(o)}
    const tb=tables[tables.length-1];tb.y0+=cy;tb.y1+=cy;
  });
  const h=Math.max(...tables.map(t=>t.y1))+150;
  return{items:I,tables,candles:I.filter(o=>o.k==='candle'&&o.lit),half:h,halfW:two&&!stack?455+450:450};
}

/* ---------- light ---------- */
const KEY=[ /* station, ambient rgb, candle strength, window strength */
  [0,[206,203,200],.0,1],[1,[184,166,160],.4,.45],[2,[152,126,116],.78,.08],[3,[128,102,94],.92,0],[4,[120,92,86],.98,0],[5,[120,90,82],1,0]];
function lightAt(t){
  let i=0;while(i<KEY.length-2&&t>KEY[i+1][0])i++;
  const a=KEY[i],b=KEY[i+1],k=Math.max(0,Math.min(1,t-a[0])),mix=(p,q)=>p+(q-p)*k;
  return{amb:a[1].map((v,j)=>mix(v,b[1][j])),candle:mix(a[2],b[2]),win:mix(a[3],b[3]),ember:Math.max(0,Math.min(1,t-4))};
}
/* view: world point at canvas px = view.o + rotate(world)*view.k */
function light(lm,view,world,t,time,motion){
  const L=lightAt(t),g=lm.getContext('2d'),f=lm.width/view.w;
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';
  g.fillStyle=`rgb(${L.amb.map(Math.round)})`;g.fillRect(0,0,lm.width,lm.height);
  g.globalCompositeOperation='lighter';
  const H=lm.height,W=lm.width;
  if(L.win>0){ /* four panes of afternoon sun from the left */
    g.save();g.translate(0,H*.06-((view.scroll||0)*f*.55));g.transform(1,.34,0,1,0,0);
    g.filter=`blur(${Math.max(1,W*.006)}px)`;
    g.fillStyle=`rgba(255,240,214,${.42*L.win})`;
    const pw=W*.2,ph=H*.24;for(let i=0;i<2;i++)for(let j=0;j<3;j++)g.fillRect(W*.3+i*(pw+W*.018),H*.02+j*(ph+W*.018),pw,ph);
    g.restore();g.filter='none';
  }
  const flames=[];
  for(const [i,c] of world.candles.entries()){
    const [px,py]=view.map(c.x,c.y),r=430*view.k*f;
    if(px*f<-r||px*f>W+r||py*f<-r||py*f>H+r)continue;
    const fl=motion?Math.sin(time*7.1+i*2.3)*.5+Math.sin(time*12.7+i*5)*.3+Math.sin(time*3.1+i)*.2:0;
    const s=L.candle*(1+fl*.045),x=px*f,y=py*f;
    g.fillStyle=radial(g,x,y,0,r,[0,`rgba(255,214,166,${.62*s})`,.18,`rgba(236,180,128,${.42*s})`,.48,`rgba(170,100,66,${.17*s})`,1,'rgba(120,40,20,0)']);
    g.fillRect(x-r,y-r,r*2,r*2);
    flames.push([px,py,fl,L.candle]);
  }
  return{L,flames};
}
function flame(g,x,y,k,fl,a){
  if(a<=.02)return;
  g.save();g.globalCompositeOperation='screen';g.globalAlpha=a;
  disc(g,x,y,74*k,radial(g,x,y,0,74*k,[0,'rgba(255,170,90,.5)',.3,'rgba(255,91,38,.16)',1,'rgba(255,91,38,0)']));
  g.globalCompositeOperation='source-over';
  g.translate(x,y-3*k);g.rotate(-.5+fl*.12);g.scale(k,k*(1+fl*.1));
  g.beginPath();g.moveTo(0,8);g.bezierCurveTo(10,5,9,-7,1,-22);g.bezierCurveTo(-1,-12,-10,-4,-8,3);g.bezierCurveTo(-6,8,-3,9,0,8);
  g.fillStyle=radial(g,0,1,0,20,[0,'#fffdf2',.35,'#ffe09a',.75,'#ff8a2e',1,'#ff5b2600']);g.fill();
  g.restore();
}

/* after dark, catch a little light on the table edge and the chair rails so they do not vanish */
function rim(g,map,k,world,t){
  const a=Math.max(0,Math.min(1,(t-2.3)/.7));
  if(!a)return;
  const path=pts=>{g.beginPath();pts.forEach((p,i)=>{const q=map(p[0],p[1]);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])})};
  g.save();g.globalCompositeOperation='screen';g.lineCap=g.lineJoin='round';
  for(const tb of world.tables){
    const x=tb.x||0,box=[[x-299,tb.y0+2],[x+299,tb.y0+2],[x+299,tb.y1-2],[x-299,tb.y1-2]];
    path(box);g.closePath();g.strokeStyle=`rgba(190,132,92,${.5*a})`;g.lineWidth=Math.max(1,3*k);g.stroke();
  }
  /* chairs are tucked under the table, so keep their rims off the top of it */
  g.beginPath();g.rect(0,0,g.canvas.width,g.canvas.height);
  for(const tb of world.tables){const x=tb.x||0;[[x-300,tb.y0],[x+300,tb.y0],[x+300,tb.y1],[x-300,tb.y1]].forEach((p,i)=>{const q=map(p[0],p[1]);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});g.closePath()}
  g.clip('evenodd');
  for(const c of world.items){
    if(c.k!=='chair')continue;
    const cs=Math.cos(c.a),sn=Math.sin(c.a),at=p=>map(c.x+p[0]*cs-p[1]*sn,c.y+p[0]*sn+p[1]*cs);
    smooth(g,[[10,-58],[-30,-64],[-62,-44],[-74,0],[-62,44],[-30,64],[10,58]].map(at),false);
    g.strokeStyle=`rgba(196,142,100,${.4*a})`;g.lineWidth=Math.max(1,3.4*k);g.stroke();
    smooth(g,[[50,-46],[0,-52],[-52,-48],[-56,0],[-52,48],[0,52],[50,46]].map(at),false);
    g.strokeStyle=`rgba(160,112,76,${.2*a})`;g.lineWidth=Math.max(1,1.8*k);g.stroke();
  }
  g.restore();
}

/* draw a whole still into a canvas. opt: cx, cy (world centre), zoom (px per unit), rot, t */
function still(canvas,world,opt){
  const dpr=Math.min(2,devicePixelRatio||1),r=canvas.getBoundingClientRect(),w=Math.max(1,Math.round(r.width*dpr)),h=Math.max(1,Math.round(r.height*dpr));
  canvas.width=w;canvas.height=h;
  const k=opt.zoom*dpr,rot=opt.rot||0,g=canvas.getContext('2d'),c=Math.cos(rot),s=Math.sin(rot);
  const map=(x,y)=>[w/2+((x-opt.cx)*c-(y-opt.cy)*s)*k,h/2+((x-opt.cx)*s+(y-opt.cy)*c)*k];
  g.setTransform(1,0,0,1,0,0);g.translate(w/2,h/2);g.rotate(rot);g.scale(k,k);g.translate(-opt.cx,-opt.cy);
  const half=Math.hypot(w,h)/2/k,ex=rot?Math.abs(h/2/k):w/2/k,ey=rot?Math.abs(w/2/k):h/2/k;
  paintWorld(g,world,opt.cx-ex-4,opt.cy-ey-4,opt.cx+ex+4,opt.cy+ey+4,k);
  const lm=document.createElement('canvas');lm.width=Math.ceil(w/3);lm.height=Math.ceil(h/3);
  const res=light(lm,{w,h,k,map},world,opt.t,0,false);
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='multiply';g.drawImage(lm,0,0,w,h);g.globalCompositeOperation='source-over';
  rim(g,map,k,world,opt.t);
  for(const f of res.flames)flame(g,f[0],f[1],k,f[2],f[3]);
}
window.Table={evening,party,paintWorld,light,flame,rim,still,STATION};
})();
