// The opening picture moves unless the visitor prefers less motion. The button always works.
(()=>{
const video=document.querySelector('.ex-loop video'),button=document.querySelector('.ex-pause')
if(!video||!button)return
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
let wanted=!reduce.matches,seen=true
const label=()=>button.textContent=video.paused?'Play motion':'Pause motion'
const run=()=>{if(wanted&&seen&&!document.hidden)video.play().catch(label);else video.pause()}
video.muted=true
video.addEventListener('play',label)
video.addEventListener('pause',label)
button.addEventListener('click',()=>{wanted=video.paused;seen=true;run()})
reduce.addEventListener('change',()=>{wanted=!reduce.matches;run()})
document.addEventListener('visibilitychange',run)
if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{seen=e.isIntersecting;run()},{threshold:.1}).observe(video)
button.hidden=false
label();run()
})()
