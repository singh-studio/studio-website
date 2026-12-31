/* The opening of each page: the same table, cropped and turned on its side. */
(function(){
'use strict';
const c=document.querySelector('canvas.crop');
if(!c||!window.Table)return;
const world=Table.evening(),d=c.dataset;
let seen=0;
function draw(){
  const r=c.getBoundingClientRect();
  if(!r.width||r.width===seen)return;
  seen=r.width;
  Table.still(c,world,{cx:0,cy:+d.at*Table.STATION+ +(d.shift||0),zoom:r.height/(+d.across||720),rot:-Math.PI/2,t:+d.light});
}
draw();
let wait;addEventListener('resize',()=>{clearTimeout(wait);wait=setTimeout(draw,200)});
})();
