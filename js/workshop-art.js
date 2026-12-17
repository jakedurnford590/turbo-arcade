import {CARS} from './catalog.js';

export const parts = ['Empty lift','Chassis and frame','Engine and transmission','Wheels and tyres','Bodywork and windows','Spoiler and aero kit','Paintwork and racing decals'];
export function carRotation(random = Math.random) {
  let bag = [], last;
  return () => {
    if (!bag.length) {
      bag = [...CARS];
      for (let i = bag.length-1; i > 0; i--) {
        const j = Math.floor(random()*(i+1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
      const end = bag.length-1;
      if (bag[end] === last) [bag[0],bag[end]] = [bag[end],bag[0]];
    }
    last = bag.pop();
    return last;
  };
}

// Engine mount and illustrated cylinder banks follow each model's powertrain.
const mounts = {
  'red-rocket':[130,150,4], 'blue-lightning':[145,147,4], 'toxic-turbo':[128,143,8],
  'golden-phantom':[323,119,10], 'orange-outlaw':[119,125,6], 'midnight-drift':[141,136,6],
  'rally-rebel':[112,136,4], 'purple-viper':[139,139,8], 'arctic-beast':[111,109,8],
  'crimson-gt':[318,123,12], 'neon-phantom':[175,136,0], 'inferno-x':[302,124,-1]
};

function powertrain(car) {
  const [x,y,cylinders] = mounts[car];
  let motor;
  if (cylinders === 0) {
    motor = '<rect x="5" y="-16" width="128" height="27" rx="6" fill="#465766" stroke="#a0c7cb"/><path d="M12-8h113M12 0h113" stroke="#7fc9c4" stroke-width="4"/><circle cx="-2" r="14" fill="url(#metal)"/><circle cx="140" r="14" fill="url(#metal)"/>';
  } else if (cylinders === -1) {
    motor = '<path d="M0-14l18-8 58 4 24 16-25 13-59 2-16-6z" fill="url(#metal)"/><ellipse cy="-3" rx="12" ry="18" fill="#273443" stroke="#b7c7c7" stroke-width="4"/><path d="m-6-11 12 16m-13-1 13-15" stroke="#dbac69" stroke-width="3"/>';
  } else {
    const ports = Array.from({length:cylinders},(_,i) => {
      const offset = i%2 ? 6 : 0;
      return `<path d="m${Math.floor(i/2)*12+offset} ${offset-16} 5 12 7 2" fill="none" stroke="${offset?'#e4bd8d':'#8398aa'}" stroke-width="5"/>`;
    }).join('');
    motor = `<path d="m-12-4 9-20 63-5 18 21 28 6-2 12-78 5-38-8z" fill="url(#metal)" stroke="#273341" stroke-width="3"/>${ports}`;
  }
  return `<g transform="translate(${x} ${y}) rotate(-6)">${motor}</g>`;
}
function assembly(stage, car) {
  const asset = './assets/'+car+'.svg';
  if (stage === 6) return `<image href="${asset}" width="560" height="232"/>`;
  if (!stage) return '';
  const angled = ['red-rocket','blue-lightning','toxic-turbo','golden-phantom'].includes(car);
  const part = name => `<use href="${asset}#build-${name}"/>`;
  return `<g transform="${angled?'translate(0 -24)':'rotate(-5 280 120)'}" stroke-linejoin="round">
    ${part('frame')}${stage>=2?powertrain(car):''}
    ${stage>=4?`<g style="filter:grayscale(1) brightness(1.3)">${part('shell')}${part('glass')}${stage>=5?part('kit'):''}</g>`:''}
    ${stage>=3?part('tyres'):''}</g>`;
}
export function workshopArt(stage, car, animate) {
  return `<svg class="build-bay" viewBox="0 0 560 218" role="img" aria-label="Workshop lift: ${parts[stage]}"><defs>
    <linearGradient id="wall" x2="0" y2="1"><stop stop-color="#334454"/><stop offset="1" stop-color="#16232c"/></linearGradient>
    <linearGradient id="metal" x2=".2" y2="1"><stop stop-color="#f8f4d3"/><stop offset=".35" stop-color="#b0c3c9"/><stop offset=".52" stop-color="#536477"/><stop offset="1" stop-color="#293545"/></linearGradient>
    <pattern id="peg" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.4" fill="#111c28"/></pattern>
    <pattern id="hazard" width="18" height="12" patternUnits="userSpaceOnUse"><rect width="18" height="12" fill="#cc9339"/><path d="m0 12 10-12h8L8 12z" fill="#343a40"/></pattern>
    </defs>
    <rect width="560" height="218" rx="9" fill="url(#wall)"/><rect x="12" y="10" width="105" height="105" rx="3" fill="url(#peg)" stroke="#526171"/>
    ${[0,1,2,3].map(i=>`<path transform="translate(${24+i*24} ${25+i%2*8})" d="M0 0l3 7 5-1 1-8q10 9 1 17l-2 28q-3 6-7 0l2-29q-9-5-3-14" fill="url(#metal)"/>`).join('')}
    <path d="M137 0v12m226-12v12" stroke="#9ca9a9" stroke-width="3"/><path d="M126 13h256l7 9H119z" fill="#15202b"/><path d="M130 23h246" stroke="#d7fff6" stroke-width="5"/>
    <rect x="447" y="26" width="96" height="100" rx="4" fill="#8a3e39" stroke="#252d38" stroke-width="4"/>
    ${[45,66,87,108].map(y=>`<path d="M451 ${y}h87m-62 -5h37" fill="none" stroke="#cda995" stroke-width="2"/>`).join('')}
    <path d="M0 178l560-14v54H0z" fill="#283641"/><path d="M15 193l477-12 48 11-477 14z" fill="#91a4ac"/><path d="M63 206l477-14v8L63 214z" fill="url(#hazard)"/>
    <g class="${animate ? stage===6?'engine-start':'part-fit':''}">
    ${assembly(stage,car)}</g></svg>`;
}
