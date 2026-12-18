import {raceSetup,exitLink} from './race-setup.js';
import {newRound,drop,landing,immediate,chooseColumn} from './four-rules.js';
import {finishMatchRound,hintAvailable,resultMessage} from './match.js';
import {escapeText as esc,roundResult} from './round-result.js';
import {store} from './model.js';
import {avatar} from './avatars.js';

const marks=['Star','Ring'];
export function openFour(root){
  let match,racers,round,worker,timer,busy,result,since,used,clue,target;
  const q=s=>root.querySelector(s);
  raceSetup(root,'Four in a Row','Drop your wheels into the rack. Join four across, down or on a slant.',(session,players)=>{
    match=session; racers=players; start();
  });
  function start(){
    round=newRound(match); used=[0,0]; result='';busy=false;turn();
  }
  function turn(){
    busy=false;since=Date.now();clue='';target=null;draw();
    if(!round.finished&&!match.players[round.turn]){
      worker=new Worker(new URL('./four-worker.js',import.meta.url),{type:'module'});
      worker.onmessage=e=>{worker.terminate();worker=null;move(e.data);};
      worker.onerror=()=>{worker.terminate();worker=null;move(chooseColumn(round.board,round.turn,'Medium'));};
      worker.postMessage({board:round.board,turn:round.turn,level:match.difficulty});
    }
  }
  function move(col){
    if(busy)return;
    const i=drop(round,col);
    if(i<0)return;
    busy=true;clue='';target=null;
    if(round.finished){
      const before=store.state.profiles.filter(p=>match.players.some(r=>r?.id===p.id));
      finishMatchRound(store,match,round,'four');
      result=roundResult(resultMessage(match,round),before,store.state.profiles,racers,round.line?racers[round.turn].color:null,marks);
    }
    draw(i);
    timer=setTimeout(turn,350);
  }
  function draw(placed=-1){
    clearTimeout(timer);
    const t=round.turn, p=match.players[t], l=p?.learning;
    const allow=!round.finished && match.hints && l && l.hintMode!=='Hints Disabled';
    const elapsed=Date.now()-since;
    const ready=allow&&!busy&&hintAvailable(l,round.moves[t],used[t],elapsed);
    let reason='';
    if(!match.hints) reason='Both drivers must choose hints before starting a match.';
    else if(!p) reason='Hints return on your turn.';
    else if(l.hintMode==='Hints Disabled') reason='Hints are off for this driver.';
    else if(used[t]>=l.maxHints) reason='All hints used for this round.';
    else if(busy) reason='Let the wheel land first.';
    else if(!ready) reason=l.hintMode==='Attempt First'?'Drop one wheel first.':'Take a thinking moment. The hint will light up.';
    const offer=ready && l.autoSuggest && !clue;
    const disabled=round.finished||busy||!p;
    root.innerHTML=`<section class="grid-game arcade-arena four"><h1>Four in a Row</h1><div class="racers">${racers.map((r,i)=>`<div class="racer" style="--paint:${r.color}">${avatar(r)}<div><strong>${esc(r.name)}</strong><small>${marks[i]} wheel</small></div><b aria-label="${match.scores[i]} wins">${match.scores[i]}</b><img class="race-car" src="./assets/${r.selectedCar}.svg" alt=""></div>`).join('')}</div>
    <small>Round ${match.rounds} · Draws: ${match.draws}</small><p role="status" class="turn-note" style="--paint:${racers[t].color}">${round.finished?'Round complete':esc(racers[t].name)+' to drop · '+marks[t]}</p>
    <div class="wheel-rack" aria-label="Wheel rack">${Array.from({length:7},(_,col)=>{
      const cells=Array.from({length:6},(_,row)=>{
        const i=row*7+col, owner=round.board[i];
        return `<span class="socket ${round.line?.includes(i)?'lit':''}">${owner===null?'':`<i class="rim rim-${owner} ${placed===i?'fall':''}" style="--paint:${racers[owner].color};--travel:-${(row+1)*105}%"></i>`}</span>`;
      }).join('');
      const contents=round.board.filter((_,i)=>i%7===col).map(v=>v===null?'empty':marks[v]).join(', ');
      return `<button data-column="${col}" class="${col===target?'suggested':''}" aria-label="Column ${col+1}, top to bottom: ${contents}" ${disabled||landing(round.board,col)<0?'disabled':''}><b>${col+1} ▾</b>${cells}</button>`;
    }).join('')}</div>
    ${!round.finished?`<div class="pit-hint">${allow?`<button data-hint class="secondary" aria-describedby="four-tip" ${ready?'':'disabled'}>${offer?'Want a Pit Stop Hint?':'Pit Stop Hint'} <b>${l.maxHints-used[t]} left</b></button>`:''}<span id="four-tip" role="status">${[clue,reason].filter(Boolean).join(' ')}</span></div>`:''}
    ${result}<details><summary>Grown-up help</summary><p>Tap a column to drop one wheel. Look for four matching wheels in a straight line.</p></details>
    <div class="button-row">${round.finished?`<button class="primary" data-again ${busy?'disabled':''}>Play Again</button>`:''}${exitLink}</div></section>`;
    for(const b of root.querySelectorAll('[data-column]:enabled')) b.onclick=()=>move(Number(b.dataset.column));
    if(q('[data-again]'))q('[data-again]').onclick=start;
    if(ready)q('[data-hint]').onclick=()=>{
      const win=immediate(round.board,t),block=immediate(round.board,1-t);
      const best=win??block??chooseColumn(round.board,t,'Medium');
      used[t]++;
      if(used[t]===1)clue=win!==undefined?'Can you finish a line of four?':block!==undefined?'Look for three wheels to block.':'Look for space to join wheels near the middle.';
      else if(used[t]===2)clue=(win!==undefined?'Try to finish in ':block!==undefined?'Try blocking in ':'Look at ')+'column '+(best+1)+'.';
      if(used[t]===l.maxHints){target=best;clue='Try the marked column '+(best+1)+'. '+(win!==undefined?'You can join four!':block!==undefined?'Block their line of four.':'Build your line from here.');}
      draw();
    };
    if(!busy && allow && !ready && l.hintMode==='Gradual Unlock' && used[t]<l.maxHints)
      timer=setTimeout(draw,Math.max(1,l.thinkingTime*1000-elapsed));
  }
  return ()=>{clearTimeout(timer);worker?.terminate();};
}
