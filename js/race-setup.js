import {opponentColour} from './game-colours.js';

import {store} from './model.js';


import {createMatch} from './match.js';

const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bot = {name:'Computer',number:'CPU',avatar:'robot',selectedCar:'blue-lightning'};
export const exitLink = '<a class="secondary" href="#game-zone">Return to Game Zone</a>';

export function raceSetup(root,title,instructions,ready){
  const driver = store.active;
  const partners = store.state.profiles.filter(p => p.id !== driver.id);
  root.innerHTML = `<section class="grid-game setup-game"><h1>${title}</h1><p>${instructions}</p>
    <form class="st-page st-card st-form"><label>Race against <select name="mode"><option value="solo">Computer</option><option value="local" ${partners.length?'':'disabled'}>Another driver</option></select></label>
    <label data-solo>Computer difficulty <select name="difficulty"><option>Easy</option><option>Medium</option><option>Hard</option></select></label>
    <label data-local hidden>Second driver <select name="partner">${partners.map(p=>`<option value="${escape(p.id)}" ${p.id===store.state.partnerId?'selected':''}>${escape(p.name)} · #${escape(p.number)}</option>`).join('')}</select></label>
    <label data-local hidden><input type="checkbox" name="hints"> We both agree to use Pit Stop Hints</label>
    <button class="primary">Start round</button></form>${exitLink}</section>`;
  const form = root.querySelector('form');
  form.onchange = () => {
    const local = form.elements.mode.value === 'local';
    form.querySelector('[data-solo]').hidden = local;
    form.querySelectorAll('[data-local]').forEach(el => el.hidden = !local);
  };
  form.onsubmit = e => {
    e.preventDefault();
    const local = form.elements.mode.value === 'local';
    const partner = local ? partners.find(p=>p.id===form.elements.partner.value) : null;
    if (local && !partner) return;
    const match = createMatch(driver,partner,form.elements.difficulty.value,!local || form.elements.hints.checked);
    const racers = [driver, {...(partner || bot), color:opponentColour(driver.color, partner?.color)}];
    ready(match,racers);
  };
}
