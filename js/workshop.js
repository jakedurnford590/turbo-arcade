import {wordDesk} from './word-desk.js';
﻿import {store} from './model.js';
import {bank, categories, chooseWord, LEVELS} from './words.js';
import {newBuild, stage, guess, guide, canHint, takeHint, outcome} from './workshop-rules.js';
import {parts, workshopArt, carRotation} from './workshop-art.js';
import {roundResult, escapeText as esc} from './round-result.js';

const nextCar = carRotation();
const recent = [];
const alphabet = 'abcdefghijklmnopqrstuvwxyz';
const exit = '<a class="secondary" href="#game-zone">Return to Game Zone</a>';
const options = (items, selected) => items.map(([value,label]) => `<option value="${esc(value)}" ${value===selected?'selected':''}>${esc(label)}</option>`).join('');

export function openWorkshop(root) {
  const profiles = store.state.profiles;
  let mode='solo', category=categories[0], drivers=[store.active], guessers, round, count=0, timer, note='', clue='', car;
  const scores = new Map();
  const q = selector => root.querySelector(selector);
  function screen(content) {
    clearTimeout(timer);
    root.innerHTML = `<section class="grid-game arcade-arena workshop"><h1>Build-a-Racer</h1>${content}</section>`;
  }
  const desk=wordDesk(root, screen);
  let custom;
  function setup() {
    const people=profiles.map(p=>[p.id,p.name]);
    screen(`<form class="st-card st-form"><label>Workshop mode<select name="mode">${options([['solo','Solo'],...(people.length>1?[['local','Take turns setting words'],['coop','Build together']]:[])],mode)}</select></label>
      <label>First driver<select name="first">${options(people,drivers[0].id)}</select></label>
      <label data-partner>Second driver<select name="second"></select></label>
      <label>Category<select name="category">${options(categories.map(c=>[c,c]),category)}</select></label>
      <button class="primary">Start workshop</button></form>${exit}`);
    const f=q('form').elements;
    function partners() {
      q('[data-partner]').hidden=f.mode.value==='solo';
      f.second.innerHTML=options(people.filter(([id])=>id!==f.first.value),drivers[1]?.id || store.state.partnerId);
    }
    f.mode.onchange=partners; f.first.onchange=partners; partners();
    q('form').onsubmit=e=>{
      e.preventDefault(); mode=f.mode.value; category=f.category.value;
      drivers=[profiles.find(p=>p.id===f.first.value)];
      if(mode!=='solo') drivers.push(profiles.find(p=>p.id===f.second.value));
      count=0; scores.clear(); next();
    };
  }
  function next() {
    note=''; clue='';

    if(mode==='local') {
      const setter=drivers[count%2];
      guessers=[drivers[1-count%2]];
      screen(`<p>Pass the phone to <strong>${esc(setter.name)}</strong> to choose a secret word.</p><button class="primary" data-private>Ready to set a word</button>`);
      q('[data-private]').onclick=()=>desk.open({done:draft=>handover(()=>startCustom(draft,false)),cancel:next});
    } else {
      guessers=drivers;
      const level=LEVELS[Math.min(...guessers.map(p=>LEVELS.indexOf(p.learning.spelling)))];
      const entry=chooseWord(category,level,recent);
      recent.push(entry.word); if(recent.length>24) recent.shift();
      begin(entry);
    }
  }
  function handover(ready) {
    screen(`<p>Word tucked away! Pass the phone to <strong>${esc(guessers[0].name)}</strong>.</p><button class="primary" data-ready>Ready to guess</button>`);
    q('[data-ready]').onclick=ready;
  }
  function startCustom(draft,restart) {
    custom=draft;
    const known=bank.find(entry=>entry.word===draft.word);
    const clues=[draft.clues[0]||known?.clues[0]||`Look for a word with ${draft.word.length} letters.`,
      draft.clues[1]||known?.clues[1]||`The word starts with ${draft.word[0].toUpperCase()}.`];
    begin({word:draft.word,clues,category:category===categories[0]?(known?.category||'Mystery word'):category},restart);
  }
  function begin(entry,restart=false) {
    if(!restart) car=nextCar();
    clue='';
    round=newBuild(entry,Math.min(...guessers.map(p=>p.learning.incorrectLimit)));
    note='Pick a letter to start building.'; draw();
  }
  function updateHint() {
    const button=q('[data-clue]');
    if(!button) return;
    button.disabled=!canHint(round,guessers);
    button.textContent=!button.disabled && guessers.every(p=>p.learning.autoSuggest)?'Want a Pit Stop Hint?':'Pit Stop Hint';
    const waits=guessers.filter(p=>p.learning.hintMode==='Gradual Unlock').map(p=>p.learning.thinkingTime*1000+round.since-Date.now());
    const wait=Math.max(0,...waits);
    if(wait>0) timer=setTimeout(updateHint,wait+1);
  }
  function draw(animate=false) {
    const s=stage(round);
    let result='';
    if(s===6) {
      const before=store.state.profiles.filter(p=>guessers.some(g=>p.id===g.id));
      store.finishWorkshop(round.receipt,guessers.map(p=>p.id),outcome(round));
      count++;
      for(const p of guessers) scores.set(p.id,(scores.get(p.id)||0)+1);
      result=roundResult(car.name+' is ready to race!',before,store.state.profiles,guessers,null,['★','★']);
    }
    screen(`<div class="bay-sign"><strong>${esc(round.category)}</strong><span>${s}/6 · ${parts[s]}</span></div>
      ${workshopArt(s,car.id,animate)}
      <div class="word-tiles" aria-label="Mystery word">${[...round.word].map(c=>`<b>${round.guessed.includes(c)?c.toUpperCase():'_'}</b>`).join('')}</div>
      ${result || `<p class="shop-status" role="status">${esc(note)} ${esc(clue)}</p>
      <p class="shop-tally">${round.remaining} attempts left · Guessed: ${round.guessed.join(' ').toUpperCase()||'none'}</p>
      ${round.remaining?`<div class="letters">${[...alphabet].map(c=>`<button data-letter="${c}" ${round.guessed.includes(c)?'disabled':''}>${c.toUpperCase()}</button>`).join('')}</div>
      ${guessers.every(p=>p.learning.hintMode!=='Hints Disabled')?'<button class="secondary" data-clue>Pit Stop Hint</button>':''}`:'<button class="primary" data-guide>Build together: reveal a letter</button>'}
      <details><summary>Grown-up help</summary><p>Read the category together. Say a letter sound, then let your driver tap a key. If the guesses run out, use the guided finish.</p>
      ${mode==='local'?'<button class="secondary" data-verify>Private word check</button>':''}</details>`}
      ${mode==='local'?`<p>Cars built: ${drivers.map(p=>esc(p.name)+' · '+(scores.get(p.id)||0)).join(' / ')}</p>`:''}
      <div class="button-row">${result?'<button class="primary" data-again>Play Again</button><button class="secondary" data-change>Change Category</button>':''}${exit}</div>`);
    if(result) {
      q('[data-again]').onclick=next; q('[data-change]').onclick=setup; return;
    }
    if(q('[data-verify]')) q('[data-verify]').onclick=()=>desk.open({
      initial:custom,verify:true,cancel:()=>handover(()=>draw()),
      done:draft=>handover(()=>startCustom(draft,true))
    });
    for(const b of root.querySelectorAll('[data-letter]')) b.onclick=()=>{
      const c=b.dataset.letter;
      if(!guess(round,c)) return;
      const correct=round.word.includes(c);
      note=correct?'Nice fit!':round.remaining?'Keep building. Try another letter.':'Let’s finish the car together.';
      draw(correct);
      q('[data-letter]:not(:disabled),[data-guide],[data-again]')?.focus({preventScroll:true});
    };
    if(q('[data-guide]')) q('[data-guide]').onclick=()=>{note='Together we found '+guide(round).toUpperCase()+'!';draw(true);};
    if(q('[data-clue]')) {
      q('[data-clue]').onclick=()=>{const help=takeHint(round,guessers);if(help){clue=help;draw(round.hints===3);}};
      updateHint();
    }
  }
  setup();
  return ()=>{desk.dispose();clearTimeout(timer);};
}
