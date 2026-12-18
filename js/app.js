import { store, STORAGE_KEY, CARS, XP_PER_LEVEL, rankForLevel } from './model.js';
import { avatar, renderSettings, leaveSettings } from './settings.js';
import { zones } from './zones.js';
import { icon } from './icons.js';
import './pwa.js';
import {openWorkshop} from './workshop.js';
import {openRacing} from './racing.js';
import {openPractice} from './practice.js';
import {openFour} from './four.js';
import {openGrid} from './noughts.js';
let leaveGame;

const main = document.querySelector('main');
const header = document.querySelector('header');
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const carImg = car => `<img width="560" height="232" class="car-art" src="./assets/${car.id}.svg" alt="${escape(car.name)}">`;
const page = () => location.hash.slice(1) || 'home';
let nextNotice = "";
const navigate = (route, notice = "") => { nextNotice = notice; if (page() === route) render(); else location.hash = route; };
const back = '<a class="back" href="#home">'+icon('back')+' Arcade home</a>';
const coin = () => '<span class="coin-icon" aria-hidden="true">ϟ</span>';
const selected = p => CARS.find(c => c.id === p.selectedCar) || CARS[0];
const tag = (text) => '<span class="kicker"><i></i>'+text+'</span>';
function masthead(route,p) {
  const nav = [['home','home','Arcade Home'],['garage','garage','My Garage'],['trophies','trophy','Trophy Room']];
  header.innerHTML = `<div class="head-inner"><a class="brand" href="#home" aria-label="Turbo Arcade home"><img src="./assets/badge.svg" alt=""><b>TURBO<span>ARCADE</span></b></a><nav aria-label="Main navigation">${nav.map(([id,ic,label]) => {
    const active = route===id || (id==='home' && (route==='grand-prix' || route==='practice' || route==='four' || route==='workshop' || route==='noughts' || zones.some(z=>z.id===route)));
    return `<a href="#${id}" class="${active?'current':''}" ${route===id?'aria-current="page"':''}>${icon(ic,17)} ${label}</a>`;
  }).join('')}</nav><div class="head-actions"><a class="head-settings" href="#settings" aria-label="Settings">${icon('settings',21)}</a><a href="#profiles" class="driver-switch" aria-label="Switch driver: ${escape(p.name)}"><span class="small-avatar">${avatar(p)}</span><strong>${escape(p.name)}</strong>${icon('down',15)}</a></div></div>`;
}
function home(p) {
  const car=selected(p), xp=p.xp % XP_PER_LEVEL;
  return `<section class="hero">
    <div class="hero-copy"><span class="hero-label"><span class="checker"></span> Welcome to the grid, ${escape(p.name)}!</span>
    <h1>TURBO<br><em>ARCADE</em></h1><p>Your cars. Your games. Your arcade.</p>
    <a href="#garage" class="primary hero-cta">${icon('garage',18)} Open my garage ${icon('arrow',19)}</a></div>
    <div class="hero-machine">${carImg(car)}</div><span class="car-caption"><i></i>${escape(car.name)}</span>
  </section>
  <section class="pitbar" aria-label="Driver progress">
    <div class="pit-driver"><span class="pit-avatar">${avatar(p)}</span><div><small>ACTIVE DRIVER</small><strong>${escape(p.name)} <span class="race-number">#${escape(p.number)}</span></strong></div></div>
    <div class="pit-rank"><span class="rank-icon">${icon('flag',22)}</span><div><small>LEVEL ${p.level}</small><strong>${rankForLevel(p.level)}</strong></div></div>
    <div class="pit-xp"><div><small>LEVEL PROGRESS</small><span>${xp} / ${XP_PER_LEVEL} XP</span></div><progress value="${xp}" max="${XP_PER_LEVEL}" aria-label="Progress to next level"></progress><span class="sr-only">${p.xp} total XP</span></div>
    <div class="pit-coins">${coin()}<div><small>COINS</small><strong>${p.coins.toLocaleString()}</strong></div></div>
  </section>

  <section class="zones"><div class="section-line">${tag('ARCADE MENU')}<span class="line-track"></span></div><h2>CHOOSE YOUR ZONE</h2>
  <div class="zone-grid">${zones.map(z=>`<a href="#${z.id}" class="zone-card" style="--tone:${z.color}"><div class="zone-art"><img alt="" src="./assets/${z.id}.svg"></div><div class="zone-info"><small>${z.type}</small><h3>${z.name}</h3><p>${z.text}</p><div class="zone-bottom"><span class="soon"><i></i> ${['game-zone','maths-racing'].includes(z.id)?'Play now':'Coming soon'}</span><span class="round-arrow">${icon('arrow',17)}</span></div></div></a>`).join('')}</div></section>
  ${pinPrompt()}
  ${p.recentGames?.length ? '<section><h2>Recently played</h2><p>'+p.recentGames.map(g=>escape(typeof g==='string'?g:g.name||g.title||'Game')).join(' · ')+'</p></section>' : ''}
`;
}
function pinPrompt() {
  return !store.state.hasPin?'<aside class="setup-note">'+icon('lock')+'<div><strong>Grown-up setup</strong><p>Create a PIN to look after learning settings and progress.</p></div><a class="sub-link" href="#grown-ups">Set up PIN '+icon('arrow',16)+'</a></aside>':'';
}
function garage(p) {
  const ride = selected(p);
  const goal = CARS.find(car => car.id === p.goalCar);
  return back+`<div class="screen-heading">${tag('PIT LANE')}<h1>MY GARAGE</h1><p>${escape(p.name)}’s car collection · ${p.ownedCars.length} of ${CARS.length} owned</p><div class="balance">${coin()} ${p.coins} coins</div></div>
  <section class="featured-ride" style="--paint:${ride.color}"><div class="ride-plaque">${tag('SELECTED · '+ride.bodyStyle)}<h2>${escape(ride.name)}</h2><p>${escape(ride.description)}</p><small>Driver #${escape(p.number)} · ${escape(p.name)}</small></div><figure class="display-plinth">${carImg(ride)}</figure></section>
  ${goal ? `<div class="goal-strip"><strong>Saving for ${escape(goal.name)}</strong> · ${Math.min(p.coins,goal.price)} / ${goal.price} coins<progress aria-label="Car goal" value="${Math.min(p.coins,goal.price)}" max="${goal.price}"></progress></div>` : ''}
  <div class="garage-filters"><label>Collection <select id="ownership"><option>All cars</option><option>Owned</option><option>Locked</option></select></label>
  <label>Rarity <select id="rarity"><option>All rarities</option>${[...new Set(CARS.map(c=>c.rarity))].map(r=>'<option>'+r+'</option>').join('')}</select></label></div>
  <p id="empty-collection" hidden>No cars match these filters.</p>
  <div class="garage-grid">${CARS.map(c=>{
    const owned=p.ownedCars.includes(c.id), active=c.id===p.selectedCar;
    return `<article class="garage-card" data-rarity="${c.rarity}" data-state="${active?'selected':owned?'owned':'locked'}" style="--paint:${c.color}"><div class="garage-art">${carImg(c)}</div><div class="garage-info"><span class="state-chip">${icon(active?'check':owned?'garage':'lock',14)} ${active?'Selected':owned?'Owned':'Locked'}</span> <small class="rarity">${c.rarity}</small><h2>${escape(c.name)}</h2><small class="model-type">${c.bodyStyle}</small><p>${escape(c.description)}</p><div class="button-row">${owned && !active?`<button class="primary" data-select="${c.id}">Select car</button>`:''}<button class="secondary" data-preview="${c.id}">${owned?'Car details':'Preview · '+c.price.toLocaleString()+' coins'} ${icon('arrow',16)}</button></div></div></article>`;
  }).join('')}</div>`;
}
function preview(car,p) {
  const dialog=document.createElement('dialog');
  dialog.className='preview';
  dialog.setAttribute('aria-label', car.name + ' garage preview');
  const affordable=p.coins>=car.price;
  const owned=p.ownedCars.includes(car.id);
  const state=owned?(car.id===p.selectedCar?'Selected':'Owned'):'Locked';
  const prompt=owned?'Already in your garage.':affordable?'Buy this car for your garage?':`You need ${(car.price-p.coins).toLocaleString()} more coins.`;
  dialog.innerHTML=`<div class="preview-art">${carImg(car)}</div><div class="preview-copy" data-rarity="${car.rarity}">
    ${tag(car.bodyStyle)}<h2>${car.name}</h2><small class="rarity">${car.rarity}</small> <b>${state}</b><p>${escape(car.description)}</p>
    <p><strong>Fictional arcade specs</strong><br>${car.mph} mph · ${car.hp} hp · ${car.engine}<br>All cars play equally.</p>
    <p>Price: <b>${car.price ? car.price.toLocaleString()+' coins':'Free'}</b> · You have ${p.coins}.</p><p role="status">${prompt}</p>
    <div class="button-row">${!owned && affordable?`<button data-buy class="primary">Buy for ${car.price} coins</button>`:''}
    ${owned?'':`<button class="secondary" data-goal>${p.goalCar===car.id?'Remove saving goal':'Save towards this car'}</button>`}
    <button class="secondary" data-close>Back to garage</button></div></div>`;
  const status = dialog.querySelector('[role=status]');
  const goalButton=dialog.querySelector('[data-goal]');
  if(goalButton) goalButton.onclick=()=>{
    try {store.setCarGoal(p.id,p.goalCar===car.id?null:car.id);dialog.close();render();}
    catch(error){status.textContent=error.message;}
  };
  document.body.append(dialog);dialog.addEventListener('close',()=>dialog.remove());dialog.showModal();
  dialog.querySelector('[data-close]').onclick=()=>dialog.close();
  const buy=dialog.querySelector('[data-buy]');
  if(buy)buy.onclick=()=>{buy.disabled=true;try{
    const unlocked=store.purchaseCar(p.id,car.id);dialog.close();render();
    if(unlocked){const notice=document.createElement('p');notice.className='unlock-note';notice.setAttribute('role','status');notice.textContent=car.name+' unlocked! Your garage has a new ride.'; main.prepend(notice);}
  }catch(e){status.textContent=e.message;}};
}
main.addEventListener('change',event=>{
  if (!event.target.closest('.garage-filters')) return;
  const ownership=main.querySelector('#ownership').value, rarity=main.querySelector('#rarity').value;
  let count=0;
  for(const card of main.querySelectorAll('.garage-card')){
    const owned=card.dataset.state!=='locked';
    card.hidden=(ownership==='Owned' && !owned)||(ownership==='Locked' && owned)||(rarity!=='All rarities' && rarity!==card.dataset.rarity);
    if(!card.hidden) count++;
  }
  main.querySelector('#empty-collection').hidden=count!==0;
});
function zonePage(z) {
  if(z.id==='maths-racing')return back+`<section class="future-panel"><div class="future-art"><img src="./assets/maths-racing.svg" alt=""></div><div class="future-copy"><h1>Maths Racing</h1><p>Race the computer or pass the phone between two drivers.</p><a class="primary" href="#grand-prix">Enter Maths Racing</a><h2>Maths Practice</h2><p>Choose a topic and take your car along the practice track.</p><a class="primary" href="#practice">Start Maths Practice</a></div></section>`;
  if (z.id === "game-zone") return back+`<section class="future-panel"><div class="future-art"><img src="./assets/game-zone.svg" alt=""></div><div class="future-copy">${tag("CLASSIC GAMES")}<h1>Game Zone</h1><h2>Noughts and Crosses</h2><p>Line up three marks against the computer or another driver.</p><br><a class="primary" href="#noughts">Play Noughts and Crosses ${icon("arrow")}</a><h2>Build-a-Racer</h2><p>Find the letters to build a racing car.</p><a class="primary" href="#workshop">Enter the workshop ${icon('arrow')}</a><h2>Four in a Row</h2><p>Drop racing wheels and connect four in a line.</p><a class="primary" href="#four">Play Four in a Row ${icon('arrow')}</a><h2>Maths Racing</h2><a class="primary" href="#grand-prix">Join the starting grid</a></div></section>`;
  return back+`<section class="future-panel"><div class="future-art"><img src="./assets/${z.id}.svg" alt=""></div><div class="future-copy">${tag('COMING SOON · VERSION '+z.release)}<h1>${z.name.toUpperCase()}</h1><p>${z.text}</p><h2>On the starting grid</h2><ul>${z.games.map(name=>'<li>'+icon('flag',16)+name+'</li>').join('')}</ul><a class="primary" href="#home">Back to arcade ${icon('arrow')}</a></div></section>`;
}
function trophies(p) {
  return back+`<section class="trophy-panel">${icon('trophy',68)}${tag('DRIVER RECORD')}<h1>TROPHY ROOM</h1><p>${escape(p.name)}’s racing record</p><div class="record-grid">${[['Games played',p.stats.gamesPlayed],['Games won',p.stats.gamesWon],['Total XP',p.xp]].map(([k,v])=>'<div><strong>'+v+'</strong><span>'+k+'</span></div>').join('')}</div><h2>Achievements are coming soon</h2><p>Your trophies and personal bests will live here.</p><a href="#garage" class="primary">Visit my garage ${icon('arrow',17)}</a></section>`;
}
function showStorageWarning() {
  if (!store.storageWarning || document.querySelector('.storage-note')) return;
  const notice = document.createElement('p');
  notice.className = 'storage-note';
  notice.setAttribute('role', 'alert');
  notice.textContent = store.storageWarning;
  header.after(notice);
}
store.subscribe(showStorageWarning);

function render() {
  leaveGame?.();
  leaveGame = null;
  leaveSettings();
  document.querySelector('dialog.preview')?.close();
  const route=page(), p=store.active;
  document.documentElement.toggleAttribute('data-reduced-motion',store.state.settings.reducedMotion);
  const zone=zones.find(z=>z.id===route);
  masthead(route,p);
  main.className='page page-'+(/^[a-z-]+$/.test(route)?route:'unknown');
  main.replaceChildren();
  if(route==='home') main.innerHTML=home(p);
  else if(route==='garage') main.innerHTML=garage(p);
  else if(route==='trophies') main.innerHTML=trophies(p);
  else if(route==='workshop') leaveGame=openWorkshop(main);
  else if(route==='grand-prix') leaveGame=openRacing(main);
  else if(route==='practice') leaveGame=openPractice(main);
  else if(route==='four') leaveGame=openFour(main);
  else if(route==='noughts') leaveGame=openGrid(main);
  else if(zone) main.innerHTML=zonePage(zone);
  else if(['settings','profiles','edit-profile','new-profile','grown-ups'].includes(route)) renderSettings(main,route,navigate);
  else main.innerHTML=back+'<h1>Off the track</h1><p>Head back to the arcade to pick a zone.</p>';
  if (nextNotice && route === "home") {
    const notice = document.createElement("p");
    notice.className = "save-notice";
    notice.setAttribute("role", "status");
    notice.textContent = nextNotice;
    main.prepend(notice);
  }
  nextNotice = "";
  showStorageWarning();
  document.title=route === 'home' ? "Turbo Arcade" : (main.querySelector('h1')?.textContent||'Arcade')+' | Turbo Arcade';
}
main.addEventListener('click',e=>{
  const button=e.target.closest('[data-preview],[data-select]');if(!button)return;
  const p=store.active;
  if(button.dataset.preview)preview(CARS.find(c=>c.id===button.dataset.preview),p);
  else {try{store.selectCar(p.id,button.dataset.select);render();}catch(error){const note=document.createElement('p');note.textContent=error.message;main.prepend(note);}}
});
document.querySelector('.skip').onclick=e=>{e.preventDefault();main.focus();};
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);main.focus({preventScroll:true});});
window.addEventListener('arcade:driver-updated', () => masthead(page(), store.active));
window.addEventListener('storage', event => {
  if (!event.key || event.key === STORAGE_KEY) render();
});
render();

