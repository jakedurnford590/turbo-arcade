import {TOPICS,TABLES} from './maths.js';
import { store, AVATARS, COLORS, CARS, DIFFICULTIES, HINT_MODES } from './model.js';
import { avatar, avatarLabels } from './avatars.js';

export { avatar };

const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const by = (root, selector) => root.querySelector(selector);
const on = (root, selector, event, callback) => by(root, selector)?.addEventListener(event, callback);
const opts = (values, selected) => values.map(([value, label]) => `<option value="${esc(value)}" ${String(selected) === String(value) ? 'selected' : ''}>${esc(label)}</option>`).join('');
const options = (values, selected) => opts(values.map(value => [value, value]), selected);
const choices = (items, name, current, template) => items.map((value, i) => `<label class="st-choice"><input type="radio" name="${name}" value="${esc(value)}" ${value === current ? 'checked' : ''}>${template(value, i)}</label>`).join('');
const link = (route, title, className = 'st-secondary') => `<a class="${className}" href="#${route}">${title}</a>`;
const message = '<p class="st-message" role="status" aria-live="polite"></p>';
const say = (root, text) => { const node = by(root, '.st-message'); if (node) node.textContent = text; };
const saveNotice = success => store.storageWarning ? 'Changed for this session only. This change could not be saved on this device.' : success;
const subhead = (title, body = '') => `<h2>${title}</h2>${body ? `<p class="st-help">${body}</p>` : ''}`;
const field = (name, label, control) => `<div class="st-field"><label for="st-${name}">${label}</label>${control}</div>`;
const select = (name, label, html) => field(name, label, `<select id="st-${name}" name="${name}">${html}</select>`);
const toggle = (name, label, checked, hint = '') => `<label class="st-toggle"><span><strong>${label}</strong>${hint ? `<small>${hint}</small>` : ''}</span><input type="checkbox" name="${name}" ${checked ? 'checked' : ''}></label>`;
const range = (name, label, value) => field(name, label, `<div class="st-range"><input type="range" name="${name}" id="st-${name}" min="0" max="100" value="${Number(value)}"><output for="st-${name}">${Number(value)}%</output></div>`);
const colors = { '#e63238': 'Racing red', '#ff8a24': 'Turbo orange', '#ffd15c': 'Racing yellow', '#3478cd': 'Racer blue', '#50a16b': 'Track green', '#9469bf': 'Royal purple', '#da638b': 'Pit lane pink', '#349ba3': 'Ocean teal' };
function colorLabel(color) {
  if (colors[color.toLowerCase()]) return colors[color.toLowerCase()];
  const [r, g, b] = color.slice(1).match(/../g).map(pair => parseInt(pair, 16));
  if (b > r && b > g) return 'Blue';
  if (g > r && g >= b) return b > g * .8 ? 'Teal' : 'Green';
  if (r > g && b > g) return r - b < 70 ? 'Purple' : 'Pink';
  return r > g * 2 ? 'Red' : 'Gold';
}

let live = null;
let generation = 0;
let removeKeys = () => {};

export function leaveSettings() {
  generation++;
  removeKeys();
  live = null;
  store.lock();
}

function hideProtected() {
  const view = live;
  if (view?.route === 'grown-ups') {
    leaveSettings();
    renderSettings(view.root, 'grown-ups', view.navigate);
  } else store.lock();
}
document.addEventListener('visibilitychange', () => { if (document.hidden) hideProtected(); });
window.addEventListener('pagehide', hideProtected);

function layout(root, title, description, content, back = 'home', backLabel = 'Arcade home') {
  root.innerHTML = `<section class="st-page"><a class="st-back" href="#${back}"><span aria-hidden="true">←</span> ${backLabel}</a><header class="st-heading"><h1>${title}</h1><p>${description}</p></header>${content}</section>`;
}

function profileList(root, navigate) {
  const { profiles, activeId, partnerId } = store.state;
  const others = profiles.filter(p => p.id !== activeId);
  layout(root, 'Choose your driver', 'Your colours, your car, your own progress.', `
    <div class="st-profile-list">${profiles.map(p => `<article class="st-profile ${p.id === activeId ? 'st-active' : ''}">
      ${avatar(p)}<div class="st-profile-info"><span class="st-id">Driver #${esc(p.number)}</span><h2>${esc(p.name)}</h2><p>Level ${esc(p.level)} · ${esc(p.coins)} coins</p></div>
      ${p.id === activeId ? '<span class="st-chip">Driving</span>' : `<button type="button" class="st-secondary" data-driver="${esc(p.id)}" aria-label="Switch to ${esc(p.name)}">Switch</button>`}
    </article>`).join('')}</div>
    <div class="st-actions">${link('edit-profile', 'Edit my driver')}${link('new-profile','+ Add driver','st-primary')}</div>
    <section class="st-card">${subhead('Racing partner', 'Pick a second driver for two-player games.')}
      ${select('partner','Second driver',opts([['', 'No second driver'], ...others.map(p => [p.id,p.name])], partnerId || ''))}${message}
    </section>`);
  root.querySelectorAll('[data-driver]').forEach(button => button.addEventListener('click', () => {
    try { store.switchProfile(button.dataset.driver); navigate('home'); } catch (e) { say(root,e.message); }
  }));
  on(root, '#st-partner', 'change', event => {
    try { store.setPartner(event.target.value || null); say(root,saveNotice('Racing partner saved.')); } catch (e) { say(root,e.message); }
  });
}

function profileEditor(root, navigate, creating) {
  const p = creating ? { name:'', avatar:AVATARS[0], color:COLORS[0], number:'01', appearance:'stripes', ownedCars:['red-rocket'], selectedCar:'red-rocket' } : store.active;
  const ownedCars = CARS.filter(car => p.ownedCars.includes(car.id));
  const ride = ownedCars.find(car => car.id === p.selectedCar);
  layout(root, creating ? 'Meet the new driver' : 'Edit your driver', 'Pick a badge, a colour and a number for your racing licence.', `<form class="st-card st-form st-profile-form">
    <section class="st-preview" aria-label="Racing licence preview" data-style="${esc(p.appearance)}" style="--driver-color:${esc(p.color)}">
      <div class="st-licence-head"><h2>Racing licence</h2><strong class="st-preview-number" aria-label="Racing number ${esc(p.number)}">#${esc(p.number)}</strong></div>
      <div class="st-licence-body"><div class="st-identity"><div class="st-avatar-preview">${avatar(p)}</div>
        <div class="st-preview-text"><strong class="st-preview-name">${esc(p.name || 'New driver')}</strong><span class="st-preview-badge">${avatarLabels[p.avatar]}</span></div></div>
        <figure class="st-preview-car"><img src="./assets/${ride.id}.svg" alt="" width="560" height="232"><figcaption>${ride.name}</figcaption></figure></div>
    </section>
    <div class="st-two-fields">${field('name','Driver name',`<input id="st-name" name="name" type="text" required maxlength="24" autocomplete="off" value="${esc(p.name)}">`)}
    ${field('number','Racing number',`<input id="st-number" name="number" type="text" required inputmode="numeric" maxlength="3" pattern="[0-9]{1,3}" title="Choose a number from 0 to 999" value="${esc(p.number)}">`)}</div>
    <fieldset><legend>Choose a badge</legend><div class="st-badge-options">${choices(AVATARS, 'avatar',p.avatar, value => `<span class="st-badge-option"><span aria-hidden="true">${avatar({avatar:value,color:p.color,appearance:p.appearance})}</span><span>${avatarLabels[value]}</span><i class="st-checked" aria-hidden="true">✓</i></span>`)}</div></fieldset>
    <fieldset><legend>Favourite colour <span class="st-color-name">${esc(colorLabel(p.color))}</span></legend><div class="st-swatches">${choices([...new Set([...COLORS,p.color])],'color',p.color, value => `<span style="--swatch:${esc(value)}" title="${esc(colorLabel(value))}"><span class="st-sr">${esc(colorLabel(value))}</span></span>`)}</div></fieldset>
    <fieldset><legend>Badge pattern</legend><div class="st-picks">${choices(['stripes','checks','plain'],'appearance',p.appearance, style => `<span><i class="pattern-${style}"></i>${{stripes:'Stripes',checks:'Checks',plain:'Plain'}[style]}</span>`)}</div></fieldset>
    <fieldset><legend>Choose your car</legend><div class="st-picks">${choices(ownedCars.map(c => c.id),'selectedCar',p.selectedCar,(id,i) => `<span><img src="./assets/${id}.svg" width="560" height="232" alt="">${ownedCars[i].name}</span>`)}</div></fieldset>
    ${message}<div class="st-actions"><button class="st-primary" type="submit">${creating ? 'Create driver' : 'Save driver'}</button>${link('profiles','Cancel')}</div></form>`, 'profiles', 'Drivers');
  const form = by(root, 'form');
  form.addEventListener('input', event => {
    const values = Object.fromEntries(new FormData(form));
    const preview = by(root, '.st-preview');
    preview.style.setProperty('--driver-color',values.color);
    preview.dataset.style = values.appearance;
    by(root,'.st-avatar-preview').innerHTML = avatar(values);
    by(root,'.st-preview-name').textContent = values.name.trim() || 'New driver';
    const number = by(root,'.st-preview-number');
    number.textContent = '#' + (values.number || '—');
    number.setAttribute('aria-label', values.number ? 'Racing number ' + values.number : 'Choose a racing number');
    by(root,'.st-preview-badge').textContent = avatarLabels[values.avatar];
    by(root,'.st-color-name').textContent = colorLabel(values.color);
    if (event.target.name === 'selectedCar') {
      const car = ownedCars.find(car => car.id === values.selectedCar);
      by(root,'.st-preview-car img').src = './assets/' + car.id + '.svg';
      by(root,'.st-preview-car figcaption').textContent = car.name;
    }
    if (event.target.name === 'color' || event.target.name === 'appearance') {
      root.querySelectorAll('input[name="avatar"]').forEach(radio => {
        by(radio.closest('label'),'.st-badge-option > span').innerHTML = avatar({ ...values, avatar:radio.value });
      });
    }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const { name, number, appearance, color, avatar:badge, selectedCar } = Object.fromEntries(new FormData(form));
    const cosmetics = { name:name.trim(),number,appearance,color,avatar:badge };
    try {
      if (!cosmetics.name) throw new Error('Give your driver a name.');
      if (creating) store.createProfile(cosmetics);
      else {
        store.editProfile(p.id,cosmetics);
        if (p.selectedCar !== selectedCar) store.selectCar(p.id,selectedCar);
      }
      navigate('home',saveNotice(cosmetics.name + '’s racing licence ' + (creating ? 'created.' : 'saved.')));
    } catch (e) { say(root,e.message); }
  });
}

function settings(root) {
  const s = store.state.settings;
  layout(root,'Settings','Set up the arcade just the way you like it.',`
    <div class="st-settings-links"><a href="#profiles"><span>Driver profiles</span><small>Switch, edit or add a driver</small><b aria-hidden="true">→</b></a><a href="#grown-ups"><span>Grown-up settings</span><small>${store.state.hasPin ? 'Open with your PIN' : 'Create your grown-up PIN'}</small><b aria-hidden="true">→</b></a></div>
    <form class="st-card st-form">${subhead('Sound &amp; motion','Volume choices are saved for upcoming games.')}
    <div class="st-two-fields">${range('musicVolume','Music volume',s.musicVolume)}${range('sfxVolume','Sound effects',s.sfxVolume)}</div>
    ${toggle('vibration','Vibration',s.vibration,'Allow gentle feedback on supported devices.')}
    ${toggle('reducedMotion','Reduce motion',s.reducedMotion,'Use less motion, even if your device allows it.')}
    ${message}</form>`);
  on(root,'form','input', event => {
    const input = event.target;
    const value = input.type === 'checkbox' ? input.checked : Number(input.value);
    if (input.type === 'range') input.nextElementSibling.value = value + '%';
    try {
      store.setSettings({ [input.name]:value });
      if (input.name === 'reducedMotion') document.documentElement.toggleAttribute('data-reduced-motion', value);
      window.dispatchEvent(new Event('arcade:preferences'));
      say(root,saveNotice('Arcade settings saved.'));
    } catch (e) { say(root,e.message); }
  });
}

const padStages = {
  create: ['Create your PIN','Choose four digits to protect learning settings and driver progress.'],
  confirm: ['Confirm your PIN','Enter the same four digits once more.'],
  unlock: ['Grown-up pit stop','Enter your four-digit PIN to open grown-up settings.'],
  current: ['Check your current PIN','Enter the PIN you use now before changing it.'],
  next: ['Choose a new PIN','Pick four digits for your new grown-up PIN.'],
  changeConfirm: ['Confirm your new PIN','Enter your new four digits once more.'],
};

function pinPad(root, navigate, stage, previous = {}, feedback = '') {
  removeKeys();
  const token = ++generation;
  const [title,description] = padStages[stage];
  let digits = '';
  let busy = false;
  layout(root,title,description,`<section class="st-pad-card" aria-label="Grown-up PIN keypad">
    <div class="st-pin-stripes" aria-hidden="true"></div>
    <div class="st-pin-dots" role="img" aria-label="0 of 4 digits entered">${'<i></i>'.repeat(4)}</div>
    <div class="st-keys">${['1','2','3','4','5','6','7','8','9','Clear','0','Delete'].map(k => `<button type="button" data-key="${k}" class="${k.length > 1 ? 'st-key-action':''}">${k}</button>`).join('')}</div>
    ${message}</section>`, 'settings','Settings');
  say(root,feedback);
  const display = () => {
    const dots = by(root,'.st-pin-dots');
    dots.setAttribute('aria-label',digits.length + ' of 4 digits entered');
    dots.querySelectorAll('i').forEach((el,index) => el.classList.toggle('filled', index < digits.length));
  };
  async function key(value) {
    if (busy || token !== generation || document.hidden) return;
    if (value === 'Delete') digits = digits.slice(0,-1);
    else if (value === 'Clear') digits = '';
    else if (/^\d$/.test(value)) digits += value;
    display();
    say(root,'');
    if (digits.length !== 4) return;
    busy = true;
    try {
      if (stage === 'create') return pinPad(root,navigate,'confirm',{ next:digits });
      if (stage === 'next') return pinPad(root,navigate,'changeConfirm',{ current:previous.current, next:digits });
      if (stage === 'confirm' || stage === 'changeConfirm') {
        const changing = stage === 'changeConfirm';
        if (previous.next !== digits) return pinPad(root,navigate,changing ? 'next' : 'create',{ current:previous.current },'Those did not match. Choose four digits again.');
        if (changing) await store.changePin(previous.current,previous.next,digits);
        else await store.createPin(previous.next,digits);
      } else {
        const ok = await store.unlock(digits);
        if (token !== generation) return;
        if (!ok) throw new Error('That PIN did not match. Give it another go.');
        if (stage === 'current') return pinPad(root,navigate,'next',{ current:digits });
      }
      if (token !== generation) return;
      removeKeys();
      grownUps(root,navigate,store.active.id);
    } catch (e) {
      if (token !== generation) return;
      digits = '';
      display();
      say(root,e.message);
    } finally { busy = false; }
  }
  root.querySelectorAll('[data-key]').forEach(btn => btn.addEventListener('click',() => key(btn.dataset.key)));
  const shortcut = event => {
    if (event.ctrlKey || event.altKey || event.metaKey || event.isComposing || event.repeat) return;
    const keyName = event.key === 'Backspace' ? 'Delete' : event.key === 'Escape' ? 'Clear' : event.key;
    if (/^\d$/.test(keyName) || keyName === 'Delete' || keyName === 'Clear') { event.preventDefault(); key(keyName); }
  };
  document.addEventListener('keydown',shortcut);
  removeKeys = () => { document.removeEventListener('keydown',shortcut); removeKeys = () => {}; };
}

const learningToggles = [
  ['autoSuggest','Suggest a pit stop','Offer a hint without showing it automatically.'],
  ['visualHelp','Picture hints','Use pictures to help explain an answer.'],
  ['readAloud','Read-aloud help','Allow questions to be read aloud.'],
  ['independentBonus','Independent answer bonus','A small coin bonus for solving without a hint.'],
  ['adaptiveDifficulty','Adaptive difficulty','Gently adjust practice numbers within this driver?s maths year.'],
  ['timers','Timed challenges','Allow deliberately selected timed modes.'],
  ['unlimitedRetries','Unlimited retries','Allow unlimited tries at a question.'],
  ['allowSkip','Question skipping','Allow a driver to move to a new question.'],
  ['rewardsEnabled','Earn rewards','Award XP and coins in supported games.'],
];
function grownUps(root,navigate,id,notice = '') {
  if (!store.unlocked) return pinPad(root,navigate,store.state.hasPin ? 'unlock':'create');
  const { profiles } = store.state;
  const p = profiles.find(p => p.id === id) || store.active;
  const l = p.learning;
  const choices = profiles.map(p => [p.id,p.name]);
  layout(root,'Grown-up settings','Learning choices stay with each driver. Leaving this area locks it.',`
    <section class="st-card st-driver-select">${avatar(p)}${select('driver','Driver to manage',opts(choices,p.id))}</section>
    <form class="st-card st-form st-learning">${subhead('Learning &amp; pit stop hints','These choices apply only to this driver.')}
    <div class="st-two-fields">${select('difficulty','Maths difficulty',options(DIFFICULTIES,l.difficulty))}
    ${select('answerFormat','Maths answers',options(['Choice','Typed'],l.answerFormat))}
    ${select('spelling','Spelling difficulty',options(['Easy','Medium','Hard','Expert'],l.spelling))}
    ${select('incorrectLimit','Incorrect guesses per word',options(Array.from({length:10},(_,i)=>3+i),l.incorrectLimit))}
    ${select('hintMode','When hints unlock',options(HINT_MODES,l.hintMode))}
    ${select('thinkingTime','Thinking time',opts(Array.from({length:26},(_,i) => [i+5,(i+5)+' seconds']),l.thinkingTime))}
    ${select('maxHints','Hints per question',options([1,2,3],l.maxHints))}
    ${select('grownUpId','Help me, …',opts([['','A grown-up'],...choices.filter(([pid]) => pid !== p.id)],l.grownUpId || ''))}</div>
    <details><summary>Maths topics and tables</summary><p>Only topics and tables within this driver?s year are offered.</p>
    ${[['mathsTopics',TOPICS,'Topics'],['mathsTables',TABLES,'Tables']].map(([key,items,title])=>`<fieldset><legend>${title}</legend>${items.map(x=>`<label class="math-check"><input type="checkbox" name="${key}" value="${x}" ${l[key].includes(x)?'checked':''}> ${x}</label>`).join('')}</fieldset>`).join('')}</details>
    <details><summary>Maths practice record</summary>${Object.entries(p.gameStats.maths||{}).flatMap(([year,topics])=>Object.entries(topics).map(([topic,r])=>`<p><strong>${esc(year)} ? ${esc(topic)}</strong>: ${Number(r.completed)} of ${Number(r.attempted)} completed; ${Number(r.first)} first try, ${Number(r.retries)} extra tries, ${Number(r.skipped)} skipped. ${Number(r.independent)} independent, ${Number(r.assisted)} with help.</p>`)).join('')||'<p>No questions practised yet.</p>'}</details>
    <div class="st-toggles">${learningToggles.map(([key,label,hint]) => toggle(key,label,l[key],hint)).join('')}</div>
    ${message}<button type="submit" class="st-primary">Save learning settings</button></form>
    <section class="st-card">${subhead('Grown-up controls')}
      <div class="st-actions"><button class="st-secondary" id="st-change">Change PIN</button><button class="st-secondary" id="st-lock">Lock settings</button></div>
      <div class="st-destructive"><h3>Manage ${esc(p.name)}’s progress</h3><div class="st-actions"><button class="st-secondary" data-danger="reset">Reset progress</button><button class="st-secondary" data-danger="delete" ${profiles.length===1 ? 'disabled':''}>Delete driver</button></div>${profiles.length===1 ? '<p class="st-help">Keep at least one driver in the arcade.</p>' : ''}<div class="st-confirm"></div></div>
    </section>`, 'settings','Settings');
  say(root,notice);
  on(root,'#st-driver','change',event => grownUps(root,navigate,event.target.value));
  on(root,'form','submit',event => {
    event.preventDefault();
    const data = new FormData(event.target);
    const settings = {mathsTopics:data.getAll('mathsTopics'),mathsTables:data.getAll('mathsTables').map(Number),answerFormat:data.get('answerFormat'),spelling:data.get('spelling'),incorrectLimit:Number(data.get('incorrectLimit')),difficulty:data.get('difficulty'),hintMode:data.get('hintMode'),thinkingTime:Number(data.get('thinkingTime')),maxHints:Number(data.get('maxHints')),grownUpId:data.get('grownUpId') || null};
    for (const [key] of learningToggles) settings[key] = data.has(key);
    try { store.setLearning(p.id,settings); say(root,saveNotice('Learning settings saved for '+p.name+'.')); } catch(e) { say(root,e.message); }
  });
  on(root,'#st-lock','click',() => { store.lock(); navigate('settings'); });
  on(root,'#st-change','click',() => { store.lock(); pinPad(root,navigate,'current'); });
  root.querySelectorAll('[data-danger]').forEach(btn => btn.addEventListener('click',() => {
    const deleting = btn.dataset.danger === 'delete';
    const host = by(root,'.st-confirm');
    host.innerHTML = `<div class="st-confirm-box" role="group" aria-label="Confirm action"><h3>${deleting ? 'Delete driver' : 'Reset progress'}: ${esc(p.name)}?</h3><p>${deleting ? 'This removes this driver and all their progress.' : 'This clears this driver’s XP, coins, car collection and game progress. Their badge and learning settings stay.'} This cannot be undone.</p><div class="st-actions"><button class="st-secondary" data-cancel>Keep my driver</button><button class="st-danger" data-confirm>${deleting ? 'Yes, delete driver' : 'Yes, reset progress'}</button></div></div>`;
    by(host,'[data-cancel]').focus();
    on(host,'[data-cancel]','click',() => { host.replaceChildren(); btn.focus(); });
    on(host,'[data-confirm]','click',() => {
      try {
        if (deleting) store.deleteProfile(p.id); else store.resetProgress(p.id);
        grownUps(root,navigate,deleting ? store.active.id : p.id,saveNotice(deleting ? 'Driver deleted.' : 'Progress reset for '+p.name+'.'));
        window.dispatchEvent(new Event('arcade:driver-updated'));
      } catch(e) { say(root,e.message); }
    });
  }));
}

export function renderSettings(root,route,navigate) {
  live = {root,route,navigate};
  if (route === 'grown-ups') {
    store.lock();
    return pinPad(root,navigate,store.state.hasPin ? 'unlock' : 'create');
  }
  if (route === 'profiles') return profileList(root,navigate);
  if (route === 'edit-profile' || route === 'new-profile') return profileEditor(root,navigate,route === 'new-profile');
  return settings(root);
}
