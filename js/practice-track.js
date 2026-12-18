export const courses = ['Grand Prix Circuit','Desert Speedway','Neon City','Arctic Raceway'];
// Wheel mounting transforms match the two near-side wheels in each garage illustration.
const mounts = {
  "red-rocket": [
    "translate(212 183) rotate(9) scale(1.04 1.07)",
    "translate(475 130) rotate(9) scale(.84 .89)"
  ],
  "blue-lightning": [
    "translate(210 183) rotate(9) scale(1.03 1.05)",
    "translate(470 132) rotate(9) scale(.85 .89)"
  ],
  "toxic-turbo": [
    "translate(213 184) rotate(8) scale(1.06 1.07)",
    "translate(479 132) rotate(8) scale(.87 .92)"
  ],
  "orange-outlaw": [
    "translate(135 171) scale(0.80 0.85)",
    "translate(419 162) scale(0.77 0.82)"
  ],
  "midnight-drift": [
    "translate(132 163) scale(0.62 0.66)",
    "translate(429 154) scale(0.60 0.63)"
  ],
  "rally-rebel": [
    "translate(137 170) scale(0.70 0.74)",
    "translate(401 161) scale(0.67 0.71)"
  ],
  "purple-viper": [
    "translate(145 164) scale(0.66 0.70)",
    "translate(432 155) scale(0.63 0.67)"
  ],
  "arctic-beast": [
    "translate(132 165) scale(1.06 1.13)",
    "translate(414 156) scale(1.02 1.08)"
  ],
  "crimson-gt": [
    "translate(140 166) scale(0.68 0.72)",
    "translate(430 157) scale(0.65 0.69)"
  ],
  "neon-phantom": [
    "translate(144 164) scale(0.68 0.72)",
    "translate(420 155) scale(0.65 0.69)"
  ],
  "golden-phantom": [
    "translate(210 183) rotate(9) scale(1.06 1.07)",
    "translate(478 129) rotate(9) scale(.86 .89)"
  ],
  "inferno-x": [
    "translate(143 166) scale(0.76 0.81)",
    "translate(437 157) scale(0.73 0.78)"
  ]
};
const distant = [
  '<path d="M0 72Q65 22 122 50T265 53T432 42T640 60V105H0" fill="#549b88"/><path d="M0 77Q74 46 132 71T282 65T449 68T640 74V108H0" fill="#31665a"/>',
  '<circle cx="490" cy="27" r="17" fill="#ffedb3"/><path d="M0 76l52-20 14-29h40l12 25 51 12 26-28h61l18 21 54 10 46-35h48l18 26 69 14 51-26h40l40 25v30H0" fill="#bf7359"/><path d="M0 87q95-45 184-14t172-2 177 2 107-3v35H0" fill="#ecaa71"/>',
  '<circle cx="535" cy="25" r="13" fill="#b5baf2"/><path d="M0 93V48h30v15h13V36h40v26h18V22h18v44h30V41h34v25h25V31h34v28h36V18h24v42h34V36h42v22h25V28h22v32h29V40h41v22h38V37h35v23h31V25h25v68z" fill="#383c68"/>',
  '<path d="M0 85l75-61 35 37 62-54 64 61 59-38 35 25 56-50 83 67 72-46 99 51v28H0" fill="#668aab"/><path d="m44 49 31-25 23 25-22-9-9 8-5-5zm93-11 35-31 36 34-29-12-8 10-10-12zm218-5 31-28 35 28-26-9-10 8-9-8z" fill="#eefaff"/>'
];
function trackside(i){
  switch(i){
    case 0:return '<path d="m10 75 36-23h150l-12 8H52L22 81zm318 0 36-23h150l-12 8H370l-30 21z" fill="#e6f0d8"/>'+[20,338].map(x=>`<g transform="translate(${x} 0)"><path d="M9 85l28-21h126l-8 21z" fill="#364957"/><path d="M25 78h125m-116-7h122" stroke="#f8cc64" stroke-width="4" stroke-dasharray="4 3"/><path d="M6 85h155" stroke="#dde2cd" stroke-width="4"/></g>`).join('');
    case 1:return [35,141,338,531].map((x,i)=>`<path transform="translate(${x} 92) scale(${i%2?.8:1})" d="M0 0v-30m0 18h-9v-10m9 6h8v-13" fill="none" stroke="#52705b" stroke-width="5" stroke-linecap="round"/>`).join('');
    case 2:return [12,89,180,272,356,466,566].map((x,i)=>`<g transform="translate(${x} ${i%2*12})"><path d="M0 91V42h10v-9h25v9h12v49" fill="#242944" stroke="#636491"/><path d="M6 52h35m-35 8h35m-35 8h35" stroke="${i%2?'#32eddb':'#e490dd'}" stroke-width="3" stroke-dasharray="5 4"/></g>`).join('');
    default:return [18,56,144,175,234,340,378,451,511,584].map((x,i)=>`<g transform="translate(${x} ${i%3*5})"><path d="M0 87l11-19H5l11-23 13 23h-7l12 19z" fill="#3c6c79"/><path d="m10 58 6-13 7 13-8-3z" fill="#effaff"/></g>`).join('');
  }
}
export function scenery(i){
  // Repeated scenery makes the small parallax translation seamless.
  return `<svg class="course-view" viewBox="0 0 640 104" preserveAspectRatio="none" aria-hidden="true"><defs><g id="far">${distant[i]}</g><g id="near">${trackside(i)}</g></defs><g class="far"><use href="#far"/><use href="#far" x="640"/></g><g class="near"><use href="#near"/><use href="#near" x="640"/></g></svg>`;
}
export function raceScene(i,car,done,length,{advance=false,coast=false,finish=false,turbo=false,intro=false,elapsed=0}={}){
  const legacy=['red-rocket','blue-lightning','toxic-turbo','golden-phantom'].includes(car.id);
  const from=finish?86:86*Math.max(0,done-1)/(length||1);
  const wheel=mounts[car.id].map(m=>`<g transform="${m}"><g transform="scale(.70 1)"><g class="hub-spin"><path d="M0-17v9m15 16-8-4m-22 4 8-4" stroke="#e9ecdc" stroke-width="3" stroke-linecap="round"/></g></g></g>`).join('');
  return `<figure class="course course-${i} ${advance?(coast?'coast':'accelerate'):''} ${finish?'chequered':''} ${turbo?'boost':''}" style="--drift:-${elapsed}ms;--pos:${finish?100:(length?86*done/length:0)}%;--prev:${from}%">
    <figcaption><strong>${courses[i]}</strong>${length?'<span>'+done+'/'+length+' stages</span>':''}</figcaption>
    ${scenery(i)}<div class="guardrail"></div><div class="road"></div><div class="stripe-end"></div>
    <div class="driving-line"><div class="driver-car"><div class="exhaust"></div><svg viewBox="0 ${legacy?24:0} 560 232" role="img" aria-label="${car.name}"><image href="./assets/${car.id}.svg" y="${legacy?24:0}" width="560" height="232"/><g transform="${legacy?'translate(0)':'rotate(-5 280 120)'}">${wheel}</g></svg></div></div>
    ${intro?'<div class="grid-lights"><i></i><i></i><i></i><button type="button" data-lights>Skip lights</button></div>':''}
    ${finish?'<div class="victory-sparks" aria-hidden="true">✦　▪　✧　　 ✦　▪　✧</div>':''}</figure>`;
}
