// Plays each [data-show] scene once. Everything is visible without this script:
// it only hides what is still below the first screen, and gives it back on any doubt.
(()=>{
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
if(reduce.matches||!('IntersectionObserver'in window)||document.hidden||location.hash)return
const waiting=new Map()
function release(el,play){
 const w=waiting.get(el)
 if(!w)return
 waiting.delete(el);w.io.disconnect();clearTimeout(w.timer)
 el.classList.remove('sh-wait')
 if(play)el.classList.add('sh-play')
}
const all=()=>{for(const el of [...waiting.keys()])release(el)}
const below=[...document.querySelectorAll('[data-show]')].filter(el=>el.getBoundingClientRect().top>=innerHeight)
for(const el of below){
 // A scene taller than the screen counts from a quarter of the screen.
 const h=el.offsetHeight,need=Math.min(.25,.25*innerHeight/h)
 const w={timer:0}
 w.io=new IntersectionObserver(([e])=>{
  if(!e.isIntersecting){clearTimeout(w.timer);w.timer=0;return}
  if(e.intersectionRatio>=need-.005)release(el,true)
  else w.timer||=setTimeout(release,2500,el)
 },{threshold:[0,need]})
 waiting.set(el,w)
 el.classList.add('sh-wait')
 w.io.observe(el)
 el.addEventListener('focusin',()=>release(el))
}
// A fast scroll or a jump can pass a scene without it ever being seen.
let queued=false
addEventListener('scroll',()=>{
 if(queued||!waiting.size)return
 queued=true
 requestAnimationFrame(()=>{queued=false;for(const el of [...waiting.keys()])if(el.getBoundingClientRect().bottom<0)release(el)})
},{passive:true})
addEventListener('hashchange',all)
addEventListener('beforeprint',all)
addEventListener('click',e=>{if(e.target.closest?.('a[href^="#"]'))all()},true)
addEventListener('keydown',e=>{if(e.key==='Tab')all()},true)
document.addEventListener('visibilitychange',()=>{if(document.hidden)all()})
reduce.addEventListener('change',all)
})()
