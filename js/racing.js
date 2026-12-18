import {store} from './model.js';
import {CARS} from './catalog.js';
import {avatar} from './avatars.js';
import {available,generate,correct,completeInput,adapt} from './maths.js';
import {mountMathsHints} from './maths-hints.js';
import {roundResult,escapeText as esc} from './round-result.js';
import {opponentColour} from './game-colours.js';
import {courses} from './practice-track.js';
import {circuit} from './racing-track.js';
import {createRace,takeTurn,place,cpuRates} from './racing-rules.js';

const pick=list=>list[Math.floor(Math.random()*list.length)];
const option=(value,label,selected=false)=>'<option value="'+esc(value)+'" '+(selected?'selected':'')+'>'+esc(label)+'</option>';
const carName=id=>CARS.find(c=>c.id===id).name;
let nextStarter=0;
export function openRacing(root){
  const active=store.active,others=store.state.profiles.filter(p=>p.id!==active.id);
  let drivers,humans,race,track,hints,receipt,config,recent,complexity,timer;
  const find=s=>root.querySelector(s);
  const cards=()=>drivers.map((d,i)=>'<div class="race-seat" style="border-color:'+d.color+'">'+(d.profile?avatar(d.profile):'CPU')+'<b>#'+(i+1)+' '+esc(d.name)+'</b><img alt="'+carName(d.car)+'" src="./assets/'+d.car+'.svg"></div>').join('');
  function setup(){
    track?.stop();clearTimeout(timer);
    const carOptions=p=>p.ownedCars.map(id=>option(id,carName(id),id===p.selectedCar)).join('');
    root.innerHTML='<section class="practice arcade-arena"><h1>Maths Racing</h1><form class="practice-form"><label>Grid<select name="mode"><option>Solo Grand Prix</option>'+(others.length?'<option>Local multiplayer</option>':'')+'</select></label><label>'+esc(active.name)+'’s car<select name="car">'+carOptions(active)+'</select></label><div data-partner hidden><label>Second driver<select name="partner">'+others.map(p=>option(p.id,p.name)).join('')+'</select></label><label>Second car<select name="car2"></select></label></div><label>Circuit<select name="course">'+courses.map((c,i)=>option(i,c)).join('')+'</select></label><label>Race length<select name="laps">'+['Sprint · 1 lap','Grand Prix · 2 laps','Championship · 3 laps'].map((c,i)=>option(i+1,c)).join('')+'</select></label><label>Computer opponents<select name="cpu"></select></label><label>Computer skill<select name="skill">'+Object.keys(cpuRates).map(c=>option(c,c)).join('')+'</select></label><small>Each computer takes one turn per round. Its chance of moving is 48% on Easy, 66% on Medium and 82% on Hard.</small><label>Round limit<select name="limit">'+[5,10,20,30,50].map(n=>option(n,n,n===20)).join('')+'</select></label><button class="primary">Join starting grid</button><p role="status"></p></form><a href="#practice">Prefer Maths Practice?</a></section>';
    const form=find('form'),f=form.elements;
    const partner=()=>others.find(p=>p.id===f.partner.value);
    f.partner.onchange=()=>{if(partner())f.car2.innerHTML=carOptions(partner());};
    f.mode.onchange=()=>{const local=f.mode.selectedIndex===1;find('[data-partner]').hidden=!local;f.cpu.innerHTML=(local?[0,1,2]:[2,3]).map(n=>option(n,n)).join('');f.partner.onchange();};
    f.mode.onchange();
    form.onsubmit=e=>{
      e.preventDefault();humans=f.mode.selectedIndex===1?[active,partner()]:[active];
      if(humans.some(p=>!available(p.learning).topics.length)){find('[role=status]').textContent='A grown-up can enable a maths topic for each driver first.';return;}
      config={laps:+f.laps.value,course:+f.course.value,limit:+f.limit.value,skill:f.skill.value,cpu:+f.cpu.value};
      drivers=humans.map((p,i)=>({profile:p,name:p.name,color:i?opponentColour(active.color,p.color):p.color,car:i?f.car2.value:f.car.value}));
      for(let i=0;i<config.cpu;i++)drivers.push({name:['Comet','Flash','Orbit'][i],color:opponentColour(drivers.at(-1).color),car:CARS[[4,8,10][i]].id});
      start();
    };
  }
  function start(){
    track?.stop();receipt='grandprix:'+crypto.randomUUID();
    race=createRace(humans.length,config.cpu,config.laps,config.limit,config.skill,humans.length===1?0:nextStarter++%2);
    recent=new Set();complexity=humans.map(p=>p.learning.adaptiveDifficulty?2:4);
    root.innerHTML='<section class="practice arcade-arena grandprix"><header><h1>Maths Racing</h1><strong data-lap></strong></header><div class="prix-circuit"></div><div data-standing></div><div data-turn></div></section>';
    track=circuit(find('.prix-circuit'),config.course,drivers);hud();
    find('[data-turn]').innerHTML='<h2>Starting grid</h2>'+cards()+'<div class="signal-strip" aria-label="Starting lights"><i></i><i></i><i></i></div><button class="primary" data-go>Skip lights and race</button>';
    find('[data-go]').onclick=ready;timer=setTimeout(ready,2400);
  }
  function hud(){
    find('[data-lap]').textContent='Lap '+Math.min(config.laps,1+Math.floor(Math.max(...race.steps)/5))+' / '+config.laps;
    find('[data-standing]').innerHTML='<ol class="race-order">'+drivers.map((d,i)=>({d,i,pos:place(race.steps,i)})).sort((a,b)=>a.pos-b.pos).map(({d,i,pos})=>'<li><strong>P'+pos+'</strong><span class="seat-name" style="--seat:'+d.color+'"> #'+(i+1)+' '+esc(d.name)+'</span><progress aria-label="Race progress" max="'+race.goal+'" value="'+race.steps[i]+'"></progress><span>'+(race.steps[i]===race.goal?'Finished: ':'')+race.steps[i]+'/'+race.goal+'</span></li>').join('')+'</ol>';
  }
  function ready(){
    clearTimeout(timer);
    const seat=race.order[race.cursor],driver=drivers[seat];
    if(humans.length===1){question();return;}
    find('[data-turn]').innerHTML='<h2>Pass to '+esc(driver.name)+'</h2><p>Your turn at the wheel.</p><button class="primary" data-ready>I’m ready</button>';
    find('[data-ready]').onclick=question;
  }
  function question(){
    const token=race.turn,seat=race.order[race.cursor],p=humans[seat],l=p.learning,{topics,tables}=available(l);
    let q,tries=0,assisted=false;
    for(let i=0;i<6;i++){
      q=generate({difficulty:l.difficulty,topic:pick(topics),table:pick(tables),complexity:complexity[seat]});
      if(!recent.has(q.text))break;
    }
    recent.add(q.text);
    const typed=l.answerFormat==='Typed'&&q.answerType!=='shape',panel=find('[data-turn]');
    panel.innerHTML='<div class="practice-meta">'+avatar(p)+'<span>'+esc(p.name)+' · '+l.difficulty+'</span><strong>Round '+race.round+'/'+config.limit+'</strong></div><section class="practice-card"><h2>'+esc(q.text).replace(/^What is (.+)\?$/, '<small>What is</small>$1?')+'</h2>'+(typed?'<form data-entry><label>Your answer'+(q.answerType==='money'?' in pounds':'')+'<input name="answer" inputmode="decimal" maxlength="24" required></label>'+(q.answerType==='fraction'?'<button type="button" class="secondary" data-slash>Insert /</button>':'')+'<button class="primary">Check answer</button></form>':'<div class="practice-options">'+q.options.map((v,i)=>'<button data-choice="'+i+'">'+esc(v)+'</button>').join('')+'</div>')+'<p role="status"></p></section><aside class="maths-pit"></aside><details><summary>Grown-up assistance</summary><label><input type="checkbox" data-help> Someone helped me solve this</label></details>'+(l.allowSkip?'<button class="secondary" data-skip>Skip turn</button>':'');
    hints=mountMathsHints(find('.maths-pit'),q,l,()=>tries,stage=>{assisted=true;store.recordMathsHint(p.id,q,stage);});
    find('[data-help]').onchange=e=>{assisted=true;e.target.disabled=true;};
    function resolve(success){
      if(!takeTurn(race,token,success))return;
      hints.stop();store.recordMaths(p.id,q,tries+1,success?'complete':'skip',assisted,'race');
      if(l.adaptiveDifficulty)complexity[seat]=adapt(complexity[seat],success&&!tries&&!assisted);
      track.move(race.steps);hud();
      const result=(success?(race.steps[seat]%5===0?'Lap complete!':'Great driving!'):'Ready for the next turn.')+' '+esc(q.explanation);
      if(race.finished){finish(result);return;}
      panel.innerHTML='<section class="practice-card"><p>'+result+'</p><button class="primary" data-continue>Continue</button></section>';
      find('[data-continue]').onclick=ready;
    }
    function answer(v){
      if(race.turn!==token)return;
      if(correct(q,v)){resolve(true);return;}
      if(!completeInput(q,v)){find('[role=status]').textContent='Finish writing your answer first.';return;}
      tries++;store.recordMaths(p.id,q,tries,'retry',assisted,'race');hints.refresh();find('[role=status]').textContent='Have another go. Your car stays right here.';
    }
    panel.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>answer(q.options[+b.dataset.choice]));
    const form=find('[data-entry]');if(form)form.onsubmit=e=>{e.preventDefault();answer(form.elements.answer.value);};
    if(find('[data-slash]'))find('[data-slash]').onclick=()=>{const input=form.elements.answer;input.setRangeText('/',input.selectionStart,input.selectionEnd,'end');input.focus();};
    if(find('[data-skip]'))find('[data-skip]').onclick=()=>resolve(false);
  }
  function finish(note){
    const before=humans.map(p=>store.state.profiles.find(d=>d.id===p.id));
    store.finishGrandPrix(receipt,humans.map((p,i)=>({id:p.id,position:place(race.steps,i)})));
    find('[data-turn]').innerHTML='<h2>🏁 Podium celebration</h2><p>'+note+'</p>'+cards()+roundResult('Race complete!',before,store.state.profiles,humans,null,humans.map((_,i)=>'P'+place(race.steps,i)))+humans.map((p,i)=>'<p>'+esc(p.name)+' completed '+race.steps[i]+' questions and '+Math.floor(race.steps[i]/5)+' laps.</p>').join('')+'<div class="button-row"><button class="primary" data-again>Race Again</button><button class="secondary" data-change>Change Circuit</button><a class="secondary" href="#game-zone">Return to Game Zone</a></div>';
    find('[data-again]').onclick=start;find('[data-change]').onclick=setup;
  }
  setup();return ()=>{clearTimeout(timer);hints?.stop();track?.stop();};
}
