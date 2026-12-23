// The same geometry supplies the static SVG partials and the live planner.
const Dials = (() => {
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  function point(angle,radius) {
    const a = 2*Math.PI*angle;
    return [200+Math.sin(a)*radius,200-Math.cos(a)*radius].map(n=>+n.toFixed(1));
  }
  function ring(count, radius, tick, span=1) {
    const paths = new Map();
    for (let i=0; i<count; i++) {
      const [length,width,colour='off'] = tick(i);
      const angle = span===1 ? i/count : (i/(count-1)-.5)*span;
      const key = width+' '+colour;
      const d = 'M'+point(angle,radius)+'L'+point(angle,radius-length);
      paths.set(key,(paths.get(key)||'')+d);
    }
    return Array.from(paths, ([key,d])=>{
      const [width,...classes] = key.split(' ');
      const cls = classes.join(' ');
      return '<path class="'+cls+'" stroke-width="'+width+'" d="'+d+'"/>';
    }).join('');
  }
  const svg = body => '<svg viewBox="0 0 400 400" aria-hidden="true">'+body+'</svg>';
  const lit = i => 'lit step'+i;
  function week(hours, weeks, pattern=[]) {
    const ticks = pattern.map(d=>days.indexOf(d)*24+(d==='Sat'?8:18));
    let body = ring(168, weeks ? 166 : 189, i=>{
      const n = weeks ? ticks.indexOf(i) : i<hours ? i : -1;
      if (n>=0) return [38,5,lit(n)];
      return i%24===0 ? [32,3,'mark'] : [i%6===0?24:15,2.6];
    });
    if (weeks) {
      body += days.map((d,i)=>{
        const [x,y] = point((i+.5)/7,188);
        return '<text x="'+x+'" y="'+(y+6)+'">'+d[0]+'</text>';
      }).join('');
      body += ring(weeks,114,i=>i%4===0 ? [24,6,lit(i/4)] : [13,4,'mark']);
    }
    return svg(body);
  }
  function clock(minute,hours) {
    return svg(ring(24,190,i=>[i%6===0?42:27,7,hours && i*60>=hours[0] && i*60<hours[1] ? lit(i-hours[0]/60):'off'])+
      '<path class="hand" stroke-width="5" d="M'+point(minute/1440,112)+'L'+point(minute/1440,183)+'"/>');
  }
  function gauge({scaleMax,start,finish}) {
    return svg(ring(scaleMax+1,188,i=>{
      if (i===finish || i===start) return [62,scaleMax>10?8:14,i===start?'mark':lit(0)];
      return [scaleMax>10 && i%5?20:31,scaleMax>10?3:8];
    },.82));
  }
  return {week,clock,gauge,ring,svg,lit};
})();
if (typeof module !== 'undefined') module.exports = Dials;
