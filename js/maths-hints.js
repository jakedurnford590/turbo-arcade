import {hintAvailable} from './match.js';

// Each frame represents one optional action, never a submitted answer.
const chip=text=>'<b class="pit-chip">'+text+'</b>';
const line=(...values)=>values.map(chip).join(' &rarr; ');
const bar=(filled,total)=>'<div class="pit-bar" aria-hidden="true" style="--filled:'+100*filled/total+'%;--part:'+100/(total<=100?total:10)+'%"></div>';
const wheels=n=>n<=10?'&#9673; '.repeat(n):'&#9673; &times; '+n;
const frame=(picture,caption)=>({picture,caption});
function clock(minutes){
  const hand=(angle,length,width)=>'<path d="M40 40v-'+length+'" transform="rotate('+angle+' 40 40)" stroke="currentColor" stroke-width="'+width+'"/>';
  return '<svg class="pit-clock" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36" fill="#203747" stroke="currentColor"/>'+Array.from({length:12},(_,i)=>hand(i*30,34,1).replace('M40 40v-34','M40 8v4')).join('')+hand(minutes/2,20,4)+hand(minutes*6,29,2)+'</svg>';
}
function coins(value){
  const tokens=[];
  for(const [amount,label] of [[500,'£5 note'],[200,'£2'],[100,'£1'],[50,'50p'],[20,'20p'],[10,'10p'],[5,'5p'],[2,'2p'],[1,'1p']]){
    const count=Math.floor(value/amount);value%=amount;
    if(count)tokens.push(chip((count>1?count+' × ':'')+label));
  }
  return tokens.join(' ');
}
export function mathsLesson(q){
  const {operation,operands=[],scale}=q.model,[a,b,c,d]=operands;
  const lesson=(method,frames,guide,action='Next step')=>({method,frames,guide,action});
  switch(q.topic){
    case 'Addition':case 'Subtraction':case 'Word problems':{
      const minus=operation==='subtract',sign=minus?'−':'+',chunk=10**(String(b).length-1)*Number(String(b)[0]);
      const middle=minus?a-chunk:a+chunk;
      const group=q.topic==='Word problems'?chip:wheels;
      return lesson(minus?'Start at '+a+' and jump back in parts.':'Start with '+a+'. Add the next group in parts.',
        [frame(minus?chip(a):group(a),'Start with '+a+'.'),frame(minus?line(a,a+' − '+chunk):group(a)+' + '+group(b),minus?'The first jump takes away '+chunk+'.':'Two amounts: '+a+' and '+b+'.')],
        chunk===b?'Start at '+a+'. Count '+(minus?'back ':'on ')+b+'.':a+' '+sign+' '+chunk+' = '+middle+'. Now try '+middle+' '+sign+' '+(b-chunk)+'.',minus?'Make the jump':'Combine groups');
    }
    case 'Multiplication':case 'Times tables':case 'Division':{
      const divide=operation==='quotient',groups=divide?a:b,size=divide?b:a;
      return lesson(divide?'Share '+a*b+' wheels equally between '+a+' garages.':'Make '+b+' equal groups of '+a+'.',
        Array.from({length:Math.min(divide?size:groups,5)},(_,i)=>{const n=i+1;return frame(divide?chip(groups+' garages × '+n+' each'):Array(n).fill(chip(wheels(size))).join(' '),divide?'Shared '+groups*n+' of '+a*b+' wheels.':n+' groups make '+n*size+'.');}),
        divide?'Count in '+a+'s to '+a*b+'. How many jumps?':'Split '+b+' into '+Math.floor(b/2)+' and '+Math.ceil(b/2)+'. Add the two lots of '+a+'.',divide?'Share one more each':'Add a group');
    }
    case 'Number bonds':return lesson('The two parts must make '+a+'.',[frame(chip('Whole: '+a),'Split the whole.'),frame(bar(b,a)+chip(b)+' + '+chip('?'),'The known part is '+b+'.')],'Start at '+b+'. How far to '+a+'?');
    case 'Place value':{
      const digits=String(a).split(''),target=digits.length-String(b).length;
      return lesson('Read '+a+' from right to left, starting with ones.',[false,true].map(mark=>frame(digits.map((n,i)=>chip((mark&&i===target?'↓ ':'')+n+'<small>× '+10**(digits.length-1-i)+'</small>')).join(' '),'Each place is ten times the one on its right.')),'Find the column marked × '+b+'. Read its digit.');
    }
    case 'Fractions':{
      if(!c)return lesson('Split the track into '+b+' equal pieces.',Array.from({length:a+1},(_,i)=>frame(bar(i,b),i+' of '+b+' equal parts selected.')),'Write the chosen parts over '+b+'.','Select another part');
      return lesson('Make both sets of pieces the same size.',[frame(bar(a,b),a+' of '+b+' equal parts.'),frame(bar(c,d),c+' of '+d+' parts in the second whole.')],'Use pieces of size 1/'+(b*d)+'. Add '+(a*d)+' and '+(c*b)+' of these pieces.');
    }
    case 'Decimals':{
      const places=String(scale).length-1;
      return lesson('Line up both decimal points.',[a,b].map(n=>frame(String(n/scale).split('.')[0]+ ' . '+String(n%scale).padStart(places,'0').split('').map(chip).join(''),n+' parts of size 1/'+scale+'.')),'Add '+a+' and '+b+'. Divide the total by '+scale+'.');
    }
    case 'Percentages':return lesson('Imagine '+a+' metres as a full tank of 100 equal parts.',[frame(bar(1,100),'1% is '+a/100+' metres.'),frame(bar(b,100),'Fill '+b+' of the 100 parts.')],'Multiply '+a/100+' metres by '+b+'.');
    case 'Money':return lesson('Count the pounds as pence first. £1 is 100p.',[frame(coins(a),'First amount: '+a+'p.'),frame(coins(b),'Second amount: '+b+'p.')],'Add '+a+'p and '+b+'p.'+(scale?' Write the total in pounds.':' Keep the total in pence.'));
    case 'Time':{
      const hour=q.model.hour??a,start=hour*60+(operation==='subtract'?b:0),end=(hour+1)*60;
      const times=[...new Set([start,Math.min(end,start+(operation==='subtract'?1:30)),end])];
      return lesson('Follow the minute hand clockwise to the next hour.',times.map(t=>frame(clock(t),(Math.floor(t/60))+':'+String(t%60).padStart(2,'0'))),operation==='subtract'?'The minute hand starts at '+b+'. Count on to 60.':'Start at '+hour+' and count on one hour.','Move the hands');
    }
    case 'Measurements':return operation==='subtract'?lesson('Line up the ramps at zero.',[a,b].map(n=>frame(bar(n,a),n+' cm from zero.')),'Count from '+b+' cm up to '+a+' cm.'):lesson('Each big unit contains '+b+' smaller units.',[1,a].map(n=>frame(bar(n,a),n+' of '+a+' big units.')),'Count '+a+' groups of '+b+'.');
    case 'Number sequences':return lesson('Each jump is the same size.',[1,2].map(n=>frame(line(...Array.from({length:n+1},(_,i)=>a-(2-i)*b)),'Jump forward '+b+' each time.')),'Start at '+a+'. Make one more jump of '+b+'.');
    case 'Shapes and geometry':{
      if(operation==='shape'){
        const glyph={triangle:'△',square:'□',circle:'○',cube:'<svg viewBox="0 0 56 50" width="56" height="50"><path d="m5 12 24-8 20 8v25l-23 9-21-10zm0 0 21 10 23-10M26 22v24" fill="none" stroke="currentColor" stroke-width="2"/></svg>'}[q.answer];
        return lesson('Look for '+q.model.property+'.',[frame(chip(glyph),'Trace the outline.'),frame(chip(glyph),q.model.property+'.')],'Compare the picture with the shape names. Which one fits?');
      }
      const angle=b*Math.PI/180;
      const diagram='<svg viewBox="0 0 104 104" width="100" height="100"><circle cx="52" cy="52" r="44" fill="none" stroke="currentColor" stroke-dasharray="'+(a===180?'0 138.2 138.2':'none')+'"/><path d="M96 52H52L'+(52+44*Math.cos(angle))+' '+(52-44*Math.sin(angle))+'" fill="none" stroke="#ffc85c" stroke-width="3"/></svg>';
      return lesson('A '+(a===180?'straight line':'full turn')+' is '+a+' degrees.',[frame(diagram,'The marked turn is '+b+' degrees.'),frame(line(b,a),'Find the turn still needed.')],'Take '+b+' away from '+a+'.');
    }
    case 'Algebra':return lesson('Undo the last step on both sides.',[frame(chip(a+' × n + '+b)+' = '+chip(c),'Keep both sides equal.'),frame(chip(a+' × n')+' = '+chip(c-b),'Subtract '+b+' on both sides.')],'Divide '+(c-b)+' into '+a+' equal groups.');
  }
}
export function mountMathsHints(host,q,settings,attempts,onStage){
  const lesson=mathsLesson(q);
  let used=0,open=false,step=0,since=Date.now(),timer;
  const eligible=()=>hintAvailable(settings,attempts(),used,Date.now()-since);
  function draw(){
    clearTimeout(timer);
    const ready=eligible(),left=settings.maxHints-used,off=settings.hintMode==='Hints Disabled';
    const reason=off?'Hints are off for this driver.':!left?'All hints used for this question.':ready?'':settings.hintMode==='Attempt First'?'Try an answer first.':'Take a thinking moment. The next hint will light up.';
    const visual=lesson.frames[step];
    host.innerHTML='<strong>Pit Stop workshop</strong> '+(off?'':left+' left')+'<div><button class="secondary" data-mhint '+(ready?'':'disabled')+'>'+(settings.autoSuggest&&ready&&!used?'Want a Pit Stop Hint?':'Next hint')+'</button> '+(!open&&used?'<button class="secondary" data-review>Review hint</button>':'')+'</div><small role="status">'+reason+'</small>'+
      (open?'<section><strong>Hint '+used+' of 3</strong><p>'+lesson.method+'</p>'+(used>=2?'<div class="pit-demo">'+(settings.visualHelp===false?'':visual.picture)+'<p aria-live="polite">'+visual.caption+'</p><button class="secondary" data-explore>'+(step===lesson.frames.length-1?'Show again':lesson.action)+'</button></div>':'')+(used===3?'<p>'+lesson.guide+'</p>':'')+'<button class="secondary" data-close>Return to question</button></section>':'');
    host.querySelector('[data-mhint]').onclick=()=>{if(!eligible())return;onStage(++used);open=true;since=Date.now();draw();host.querySelector('[data-close]').focus({preventScroll:true});};
    const bind=(key,fn)=>{const b=host.querySelector(key);if(b)b.onclick=fn;};
    bind('[data-close]',()=>{open=false;draw();host.querySelector('[data-review]').focus();});
    bind('[data-review]',()=>{open=true;draw();host.querySelector('[data-close]').focus();});
    bind('[data-explore]',()=>{step=(step+1)%lesson.frames.length;draw();host.querySelector('[data-explore]').focus({preventScroll:true});});
    if(!ready&&!off&&left&&settings.hintMode==='Gradual Unlock')timer=setTimeout(draw,Math.max(1,settings.thinkingTime*1000-(Date.now()-since)));
  }
  draw();return {refresh:draw,stop:()=>clearTimeout(timer)};
}
