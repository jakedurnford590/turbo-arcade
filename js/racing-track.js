import {courses,scenery} from './practice-track.js';
import {sprite} from './racing-sprites.js';
const layouts=[
'M200 147 H88 Q36 147 36 94 Q36 39 92 39 H310 Q364 39 364 93 Q364 147 308 147 Z',
'M200 147 H83 Q29 147 40 102 L61 61 Q71 34 105 40 L208 64 Q236 69 263 48 Q290 28 327 47 Q372 68 353 105 Q335 147 295 147 Z',
'M200 147 H90 Q41 147 41 112 V83 Q41 50 75 50 H143 Q166 50 185 69 Q203 89 231 62 Q257 36 289 36 H315 Q359 36 359 80 V105 Q359 147 315 147 Z',
'M200 147 H95 Q58 147 47 120 Q28 83 66 62 L108 40 Q139 29 166 49 L194 71 Q218 89 244 69 L280 46 Q317 24 344 60 Q373 104 331 129 Q302 147 272 147 Z'];
const fields=['#437f61','#c5905d','#302a50','#95bec7'];
// Small infield landmarks are drawn behind the road, never over the racing line.
const landmarks=[
  '<g fill="#255749"><circle cx="86" cy="87" r="10"/><circle cx="99" cy="92" r="7"/><circle cx="310" cy="93" r="9"/></g><path d="M132 78h136v10H132z" fill="#c8cbd0"/><path d="M133 82h133" stroke="#345365" stroke-width="5" stroke-dasharray="12 2"/>',
  '<path d="m61 124 51-36 38 8-49 11zm184-24 43-35 23 3-22 16z" fill="#a86e43"/><g stroke="#32594c" stroke-width="3" stroke-linecap="round"><path d="M95 111V96m0 9h-4v-5m4 2h4v-6M305 100V87m0 6h4v-5"/></g>',
  '<path d="M72 89h48v11H72zm191-12h46v11h-46z" fill="#233349" stroke="#518ea2"/><path d="M76 94h38m155-11h34" stroke="#55e4e7" stroke-width="2" stroke-dasharray="4 3"/><path d="M64 110h47l12-8m154 9 17-9h23" fill="none" stroke="#d277bb" stroke-width="2"/>',
  '<path d="m69 118 34-33 22 14 15-19 21 25-27-5-11 10-17-13z" fill="#6692a5"/><path d="m92 96 11-11 12 8-9-2-4 6zm40-7 8-9 8 10-8-4z" fill="#edf9ff"/><path d="m285 105 9-17 10 17zm14 1 9-20 12 20z" fill="#497677"/>'
];
export function circuit(root,index,drivers){
  const path=layouts[index];
  root.style.setProperty('--sky',['#9ed4ec','#ffcc94','#62568d','#afd8ec'][index]);
  root.style.setProperty('--horizon',['#dff1b8','#fed1a2','#283658','#e5f7ff'][index]);
  root.innerHTML='<div class="race-land">'+scenery(index)+'</div><svg class="race-map" viewBox="0 0 400 186" role="img" aria-label="'+courses[index]+' circuit"><defs><pattern id="asphalt" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="5" fill="#434a53"/><path d="M0 1h1m2 3h1" stroke="#555c63" stroke-width=".7"/></pattern><pattern id="finish-grid" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fff"/><path d="M0 0h3v3H0zM3 3h3v3H3z"/></pattern></defs><rect width="400" height="186" fill="'+fields[index]+'"/>'+landmarks[index]+[[53,'#c2ced0'],[50,'#293944'],[46,'#cf5140'],[46,'#faf0d7'],[41,'url(#asphalt)'],[1,'#ccd5cf']].map(([width,col],i)=>'<path d="'+path+'" fill="none" stroke="'+col+'" stroke-width="'+width+'" '+(i===3||i===5?'stroke-dasharray="8 8"':'')+'/>').join('')+'<path data-line d="'+path+'" fill="none"/><rect x="197" y="126.5" width="7" height="41" fill="url(#finish-grid)"/><rect x="125" y="101" width="150" height="20" rx="5" fill="#192c39"/><text x="200" y="115" text-anchor="middle" fill="#fff2d0" font-weight="800" font-size="12">'+courses[index].toUpperCase()+'</text>'+drivers.map((d,i)=>'<g data-car><path d="M-16 -2h8v4h-8z" fill="#ffcd6c" class="race-flame"/>'+sprite(d.car)+'<circle cx="-2" cy="0" r="3.4" fill="#17232f" stroke="'+d.color+'"/><text x="-2" y="2" text-anchor="middle" font-size="5.5" fill="white">'+(i+1)+'</text></g>').join('')+'</svg>';
  const line=root.querySelector('[data-line]'),len=line.getTotalLength(),nodes=[...root.querySelectorAll('[data-car]')];
  let shown=drivers.map(()=>0),raf;
  function paint(values){
    shown=values;
    nodes.forEach((node,i)=>{
      const stagger=i%2?14:0;
      const t=((values[i]/5*len-stagger)%len+len)%len,p=line.getPointAtLength(t),v=line.getPointAtLength((t+.2)%len);
      const angle=Math.atan2(v.y-p.y,v.x-p.x),offset=(i-(nodes.length-1)/2)*9.5;
      node.lastElementChild.setAttribute('transform','rotate('+(-angle*180/Math.PI)+' -2 0)');
      node.setAttribute('transform','translate('+(p.x-offset*Math.sin(angle))+' '+(p.y+offset*Math.cos(angle))+') rotate('+angle*180/Math.PI+') scale(1.48)');
    });
  }
  paint(shown);
  return {move(target){
    cancelAnimationFrame(raf);
    const from=[...shown],end=[...target],start=performance.now();
    nodes.forEach((n,i)=>n.classList.toggle('revving',from[i]!==end[i]));
    function tick(now){
      const instant=document.hidden||document.documentElement.hasAttribute('data-reduced-motion')||matchMedia('(prefers-reduced-motion: reduce)').matches;
      const t=instant?1:Math.min(1,(now-start)/900),ease=t*t*(3-2*t);
      paint(from.map((v,i)=>v+(end[i]-v)*ease));
      if(t<1)raf=requestAnimationFrame(tick);else nodes.forEach(n=>n.classList.remove('revving'));
    }
    tick(start);
  },stop(){cancelAnimationFrame(raf);}};
}
