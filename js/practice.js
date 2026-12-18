import {mountMathsHints} from './maths-hints.js';
import {CARS} from './catalog.js';
import {raceScene,courses} from './practice-track.js';
import {store} from './model.js';
import {available,generate,correct,adapt,completeInput} from './maths.js';
import {roundResult,escapeText as esc} from './round-result.js';

const exit='<a class="secondary" href="#maths-racing">Leave practice</a>';
const cheers=['Turbo Boost!','Full Throttle!','Brilliant Work!','Fantastic Driving!','Maths Champion!'];
let circuit=0;
export function openPractice(root){
  const driver=store.active, learning=driver.learning, {topics,tables}=available(learning);
  let focus,table,length,index,q,tries,assisted,resolved,step,summary;
  const find=s=>root.querySelector(s);
  const pick=list=>list[Math.floor(Math.random()*list.length)];
  const options=items=>items.map(x=>`<option>${esc(x)}</option>`).join('');
  const car=CARS.find(c=>c.id===driver.selectedCar);
  let hints;
  let course,baseline,streak,lights,animation,sessionStart;
  const motion=()=>!document.documentElement.hasAttribute('data-reduced-motion') && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  function pause(){
    root.classList.toggle('practice-paused',document.hidden);
    settleCounters();
  }
  document.addEventListener('visibilitychange',pause);
  function settleCounters(){
    cancelAnimationFrame(animation);
    for(const el of root.querySelectorAll('[data-total]'))el.textContent=el.dataset.total;
  }
  function countUp(){
    const nodes=[...root.querySelectorAll('[data-total]')];
    if(!motion()||document.hidden){settleCounters();return;}
    const start=performance.now();
    function tick(now){
      const t=Math.min(1,(now-start)/560);
      for(const el of nodes){
        const end=Number(el.dataset.total),delta=end-Number(el.dataset.start);
        el.textContent=end-Math.round(delta*(1-t)**2);
      }
      if(t<1)animation=requestAnimationFrame(tick);
    }
    animation=requestAnimationFrame(tick);
  }
  function counters(before,after){
    return `<div class="reward-dash" role="group" aria-label="Driver totals: ${after.xp} XP and ${after.coins} coins"><span aria-hidden="true">XP <b data-start="${before.xp}" data-total="${after.xp}">${after.xp}</b></span><span aria-hidden="true" class="${after.coins>before.coins?'coin-arrival':''}">Coins <b data-start="${before.coins}" data-total="${after.coins}">${after.coins}</b></span></div>`;
  }
  function frame(content){
    hints?.stop();
    clearTimeout(lights);cancelAnimationFrame(animation);
    root.innerHTML=`<section class="practice arcade-arena"><header><h1>Maths Practice</h1><span>${esc(driver.name)} · ${learning.difficulty}</span><button type="button" class="motion-toggle" data-motion aria-pressed="${store.state.settings.reducedMotion}">Reduce motion</button></header>${content}</section>`;
    bindMotion();
  }
  function bindMotion(){
    const b=find('[data-motion]');
    b.onclick=()=>{
      const reduced=!store.state.settings.reducedMotion;
      store.setSettings({reducedMotion:reduced});
      document.documentElement.toggleAttribute('data-reduced-motion',reduced);
      b.setAttribute('aria-pressed',String(reduced));settleCounters();
      find('.grid-lights')?.remove();
    };
  }
  function setup(){
    frame(topics.length?`${raceScene(circuit%courses.length,car,0,0)}<form class="practice-form"><label>Topic<select name="topic">${options(['Mixed maths',...topics])}</select></label>
      <label data-tables hidden>Times table<select name="table">${options(['Mix my tables',...tables])}</select></label>
      <label>Questions<select name="length">${options([5,10,20])}</select></label>
      
      <button class="primary">Start practice</button></form>${exit}`:`<p>A grown-up can enable a topic for this year in learning settings.</p>${exit}`);
    if(!topics.length)return;
    const form=find('form'),f=form.elements;
    f.topic.onchange=()=>find('[data-tables]').hidden=f.topic.value!=='Times tables';
    form.onsubmit=e=>{
      e.preventDefault(); focus=f.topic.value;table=Number(f.table.value)||null;length=Number(f.namedItem('length').value);
      launch();
    };
  }
  function launch(){
      sessionStart=performance.now();course=circuit++%courses.length;baseline=store.active;streak=0;index=0;step=learning.adaptiveDifficulty?2:4;summary={completed:0,skipped:0,first:0,retries:0};
      next();
  }
  function next(){
    if(index===length){finish();return;}
    index++;
    const topic=focus==='Mixed maths'?pick(topics):focus;
    q=generate({difficulty:learning.difficulty,topic,table:topic==='Times tables'?table||pick(tables):null,complexity:step});
    tries=0;assisted=false;resolved=false;
    render();
  }
  function track(options={}){
    return raceScene(course,car,index-(resolved?0:1),length,{...options,elapsed:performance.now()-sessionStart});
  }
  function render(){
    const typed=learning.answerFormat==='Typed' && q.answerType!=='shape';
    frame(`${track({intro:index===1 && motion()})}<div class="practice-meta"><span>${q.topic}</span><strong>Question ${index} of ${length}</strong></div>
      <section class="practice-card question-in"><h2 tabindex="-1">${esc(q.text)}</h2>
      ${typed?`<form data-entry><label>${q.answerType==='fraction'?'Your fraction (for example, 1/2)':q.answerType==='money'?'Your answer in pounds':'Your answer'}<input name="answer" required maxlength="24" inputmode="${['decimal','money','fraction'].includes(q.answerType)?'decimal':'numeric'}" autocomplete="off"></label>
      ${q.answerType==='fraction'?'<button type="button" class="secondary" data-slash>Insert /</button>':''}<button class="primary">Check answer</button></form>`:`<div class="practice-options">${q.options.map((v,i)=>`<button data-answer="${i}">${esc(v)}</button>`).join('')}</div>`}
      <p role="status" data-feedback></p></section>
      <aside class="maths-pit"></aside><details><summary>Grown-up assistance</summary><p>Read the question together. If someone helps solve it, record that below. The standard reward stays the same.</p><label><input type="checkbox" data-help> I had help solving this one</label></details>
      <div class="button-row">${learning.allowSkip?'<button class="secondary" data-skip>Skip question</button>':''}${exit}</div>`);
    hints=mountMathsHints(find('.maths-pit'),q,learning,()=>tries,stage=>{
      assisted=true;
      store.recordMathsHint(driver.id,q,stage);
    });
    const signals=find('.grid-lights');
    if(signals){find('[data-lights]').onclick=()=>signals.remove();lights=setTimeout(()=>signals.remove(),1600);}
    find('h2').focus({preventScroll:true});
    for(const b of root.querySelectorAll('[data-answer]'))b.onclick=()=>submit(q.options[Number(b.dataset.answer)]);
    const form=find('[data-entry]');
    if(form){
      form.onsubmit=e=>{e.preventDefault();submit(form.elements.answer.value);};
      if(find('[data-slash]'))find('[data-slash]').onclick=()=>{
        const input=form.elements.answer;
        input.setRangeText('/',input.selectionStart,input.selectionEnd,'end');input.focus();
      };
    }
    find('[data-help]').onchange=e=>{if(e.target.checked){assisted=true;e.target.disabled=true;}};
    if(find('[data-skip]'))find('[data-skip]').onclick=()=>resolve(false);
  }
  function submit(input){
    if(resolved)return;
    if(!completeInput(q,input)){
      find('[data-feedback]').textContent='Finish writing your answer, then try it.';
      return;
    }
    if(correct(q,input)){resolve(true);return;}
    streak=0;tries++;hints.refresh();
    summary.retries++;
    store.recordMaths(driver.id,q,tries,'retry',assisted);
    const box=find('[data-feedback]');
    box.innerHTML='Take another look. You can have another go. <button class="secondary" data-retry>Try again</button>';
    find('[data-retry]').onclick=()=>{
      box.textContent='';
      const input=find('[name=answer]');
      if(input){input.focus();input.select();}else find('[data-answer]').focus();
    };
  }
  function resolve(success){
    if(resolved)return;
    resolved=true;
    const before=store.active;
    store.recordMaths(driver.id,q,tries+1,success?'complete':'skip',assisted);
    const after=store.active;
    streak=success?streak+1:0;
    if(success){summary.completed++;if(!tries)summary.first++;}else summary.skipped++;
    if(learning.adaptiveDifficulty)step=adapt(step,success && !tries && !assisted);
    frame(`${track({advance:true,coast:!success,turbo:streak>1})}<div class="practice-meta"><span>${q.topic}</span><strong>Question ${index} of ${length}</strong></div>
      <section class="practice-card"><h2>${success?cheers[(summary.completed-1)%cheers.length]:'Let’s look together'}</h2><p>${esc(q.text)}</p><p>${esc(q.explanation)}</p>
      <strong>+${after.xp-before.xp} XP · +${after.coins-before.coins} coins</strong></section>${counters(before,after)}
      <button class="primary" data-next>${index===length?'Finish practice':'Next question'}</button>`);
    countUp();
    find('[data-next]').onclick=next;find('[data-next]').focus({preventScroll:true});
  }
  function finish(){
    frame(`${track({finish:true})}<div class="podium" aria-hidden="true">&#127942;</div>${roundResult('Practice complete!', [baseline],store.state.profiles,[driver],null,['★'])}
      ${counters(baseline,store.active)}<p>${summary.completed} completed · ${summary.skipped} skipped · ${summary.first} first try &middot; ${summary.retries} extra tries.</p>
      <div class="button-row"><button class="primary" data-again>Play Again</button><button class="secondary" data-topic>Change Topic</button><a href="#home" class="secondary">Return Home</a></div>`);
    countUp();find('[data-again]').onclick=launch;find('[data-topic]').onclick=setup;
  }
  setup();
  return ()=>{hints?.stop();document.removeEventListener('visibilitychange',pause);root.classList.remove('practice-paused');clearTimeout(lights);cancelAnimationFrame(animation);};
}
