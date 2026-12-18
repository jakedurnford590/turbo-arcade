import {DIFFICULTIES} from './catalog.js';

const firstYear = {
  Addition:1, Subtraction:1, 'Number bonds':1, 'Place value':1, Fractions:1,
  Money:1, Time:1, Measurements:1, 'Number sequences':1, 'Shapes and geometry':1,
  'Word problems':1, Multiplication:2, Division:2, 'Times tables':2,
  Decimals:4, Percentages:5, Algebra:6
};
export const TOPICS=Object.keys(firstYear);
export const TABLES=Array.from({length:12},(_,i)=>i+1);
export function tablesFor(level){
  const year=DIFFICULTIES.indexOf(level)+1;
  if(year<2)return [];
  if(year===2)return [2,5,10];
  if(year===3)return [2,3,4,5,8,10];
  return TABLES;
}
export function topicsFor(level){
  return TOPICS.filter(t=>firstYear[t]<=DIFFICULTIES.indexOf(level)+1);
}
export function available(learning){
  const tables=tablesFor(learning.difficulty).filter(n=>learning.mathsTables.includes(n));
  const topics=topicsFor(learning.difficulty).filter(t=>learning.mathsTopics.includes(t) && (t!=='Times tables'||tables.length));
  return {topics,tables};
}
// Exact decimal and fractional comparisons. Money is entered in pounds unless
// explicitly suffixed with p; units are not silently stripped from other answers.
function rational(input,money){
  let s=String(input).trim().toLowerCase();
  if(!s || s.length>24)return null;
  let unit=1n;
  if(money){
    if(s.startsWith('£'))s=s.slice(1);
    else if(s.endsWith('p')){s=s.slice(0,-1);unit=100n;}
  }
  if(/^\d+\/\d+$/.test(s)){
    const [n,d]=s.split('/').map(BigInt);
    return d?[n,d*unit]:null;
  }
  if(!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(s))return null;
  const [whole,fraction='']=s.split('.');
  return [BigInt(whole+fraction),10n**BigInt(fraction.length)*unit];
}
export function completeInput(q,input){
  return q.answerType==='shape'?q.options.includes(input):!!rational(input,q.answerType==='money');
}
export function correct(q,input){
  if(q.answerType==='shape')return input===q.answer;
  const a=rational(q.answer,q.answerType==='money'), b=rational(input,q.answerType==='money');
  return !!a && !!b && a[0]*b[1]===b[0]*a[1];
}
function shuffled(items,random){
  for(let i=items.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[items[i],items[j]]=[items[j],items[i]];}
  return items;
}
const fixed=(n,places)=>String(Math.floor(n/10**places))+'.'+String(n%10**places).padStart(places,'0');
export function adapt(step,firstTry){
  return Math.max(0,Math.min(4,step+(firstTry?1:-1)));
}
export function generate({difficulty,topic,table,complexity=4,random=Math.random}){
  const year=DIFFICULTIES.indexOf(difficulty)+1;
  if(!topicsFor(difficulty).includes(topic))throw Error('Topic is not available at this level.');
  const limit=[20,100,999,9999,99999,999999,9999999][year-1];
  const factor=.4+.15*Math.min(4,Math.max(0,complexity));
  const ceiling=Math.floor(limit*factor);
  const num=(lo,hi)=>lo+Math.floor(random()*(hi-lo+1));
  const pick=list=>list[num(0,list.length-1)];
  const a=num(1,ceiling-1), b=num(1,ceiling-a);
  let text,explanation,answerType='integer',value,format=String,choices,model;
  function sum(x,y,subtract=false){
    value=subtract?x-y:x+y;model={operation:subtract?'subtract':'add',operands:[x,y]};
    explanation=x+(subtract?' − ':' + ')+y+' = '+value+'.';
  }
  switch(topic){
    case 'Addition':sum(a,b);
      if(b>=10){const tens=b-b%10;explanation=`Add ${tens} to ${a} to get ${a+tens}. Add the remaining ${b%10} to get ${value}.`;}
      text=`What is ${a} + ${b}?`;break;
    case 'Subtraction':sum(a+b,b,true);text=`What is ${a+b} − ${b}?`;break;
    case 'Number bonds':{
      const total=year===1?pick([10,20]):year===2?pick([20,100]):10**Math.min(year,6);
      const part=num(1,total-1);sum(total,part,true);text=`${part} + □ = ${total}. What is missing?`;break;
    }
    case 'Place value':{
      const n=year===1?num(10,19):num(10,ceiling);
      const place=10**num(0,String(n).length-1);
      value=Math.floor(n/place)%10;model={operation:'digit',operands:[n,place]};
      const label=['ones','tens','hundreds','thousands','ten-thousands','hundred-thousands','millions'][String(place).length-1];
      text=`In ${n}, which digit is in the ${label} place?`;explanation=`Count places from the right, starting with ones. The ${label} digit is ${value}.`;break;
    }
    case 'Division':case 'Multiplication':case 'Times tables':{
      const allowed=tablesFor(difficulty);
      if(topic==='Times tables' && table!=null && !allowed.includes(table))throw Error('Table outside level.');
      const x=topic==='Times tables'?table??pick(allowed):year<=4?pick(allowed):num(3,year===7?99:24);
      const y=num(1,Math.max(3,Math.round((year<=4 || topic==='Times tables'?12:year===7?150:45)*ceiling/limit)));
      if(topic==='Division'){value=y;text=`What is ${x*y} ÷ ${x}?`;}
      else{value=x*y;text=`What is ${x} × ${y}?`;}
      model={operation:topic==='Division'?'quotient':'product',operands:[x,y]};
      explanation=`${y} groups of ${x} make ${x*y}.`;break;
    }
    case 'Fractions':{
      const d=pick(year===1?[2,4]:year===2?[2,3,4]:[3,4,5,6,8,10,12].slice(0,Math.ceil(7*factor)));
      const n=year===1?1:num(1,d-1);
      if(year>=5){
        const other=year===5?d:pick([2,3,4,5,6,8,10,12]);
        const add=num(1,other-1);
        const den=d*other;
        model={operation:'fractionSum',operands:[n,d,add,other]};
        value=n*other+add*d;format=k=>k+'/'+den;answerType='fraction';
        text=`What is ${n}/${d} + ${add}/${other}?`;
        explanation=`Use equal-sized parts: ${n*other}/${den} + ${add*d}/${den} = ${format(value)}. Equivalent fractions count too.`;
        break;
      }
      model={operation:'parts',operands:[n,d]};value=n;format=k=>k+'/'+d;answerType='fraction';
      text=`A track has ${d} equal parts. You drive ${n}. What fraction of the track is that?`;
      explanation=`Write the parts driven over all the equal parts: ${n}/${d}.`;break;
    }
    case 'Decimals':{
      const places=year<=5?2:3;
      const x=num(1,Math.min(ceiling,Math.floor(10**places*year*factor))),y=num(1,10**places);
      sum(x,y);format=k=>fixed(k,places);answerType='decimal';model.scale=10**places;
      text=`What is ${format(x)} + ${format(y)}?`;
      explanation=`Line up the decimal points. Add ${x} and ${y} ${places===2?'hundredths':'thousandths'} to get ${format(value)}.`;break;
    }
    case 'Percentages':{
      const percent=pick(year===5?[10,25,50]:[5,15,20,25,35,60,75,85]);
      const base=100*num(1,Math.ceil((year===7?75:10)*factor));value=base/100*percent;
      model={operation:'percent',operands:[base,percent]};
      text=`What is ${percent}% of ${base} metres?`;
      explanation=`1% is ${base} ÷ 100 = ${base/100}. Multiply by ${percent} to get ${value} metres.`;break;
    }
    case 'Money':{
      const x=year<=2?pick([1,2,5,10]):num(10,100*year),y=year===1?x:year===2?pick([1,2,5,10,20,50]):num(5,150);
      sum(x,y);
      if(year>=3){format=k=>'£'+fixed(k,2);answerType='money';model.scale=100;}
      text=year<=2?`You have a ${x}p coin and a ${y}p coin. How many pence altogether?`:`Two garage parts cost ${format(x)} and ${format(y)}. How much altogether in pounds?`;
      explanation=`${x}p + ${y}p = ${value}p`+(year>=3?' = '+format(value):'')+'.';break;
    }
    case 'Time':{
      const h=num(1,11);
      if(year===1){value=h+1;model={operation:'add',operands:[h,1]};text=`It is ${h} o’clock. What hour will it be in one hour?`;explanation=`Count on one hour: ${h}, then ${value}.`;}
      else {const m=year===2?pick([5,10,15,30]):num(1,59);sum(60,m,true);text=`Practice starts at ${h}:${String(m).padStart(2,'0')} and ends at ${h+1}:00. How many minutes is that?`;explanation=`An hour has 60 minutes. ${explanation}`;}model.hour=h;break;
    }
    case 'Measurements':{
      if(year<=2){sum(a+b,b,true);text=`One ramp is ${a+b} cm long. Another is ${b} cm. How many centimetres longer is the first?`;}
      else {const factor=year===3?100:1000,x=num(1,year*2);value=x*factor;model={operation:'product',operands:[x,factor]};text=factor===100?`How many centimetres are in ${x} metres?`:`How many metres are in ${x} kilometres?`;explanation=`Each ${factor===100?'metre':'kilometre'} has ${factor} ${factor===100?'centimetres':'metres'}. Multiply by ${x} to get ${value}.`;}break;
    }
    case 'Number sequences':{
      const step=pick(year<=2?[2,5,10]:[3,4,6,8,25]),start=step*num(0,year);
      sum(start+2*step,step);text=`Count on by ${step}: ${start}, ${start+step}, ${start+2*step}, □. What comes next?`;break;
    }
    case 'Shapes and geometry':{
      if(year>=5){
        const angle=num(10,Math.floor(140*factor)),total=year>=6?360:180;
        sum(total,angle,true);
        text=year>=6?`A wheel turns ${angle} degrees. How many more degrees make a full turn?`:`Two angles on a straight line add to 180?. One is ${angle}?. How many degrees is the other?`;
        explanation=`Start with ${total} degrees. ${explanation}`;break;
      }
      const shapes=['triangle','square','circle','cube'],descriptions=['three straight sides','four equal sides and four right angles','one curved edge and no corners','six square faces'];
      const i=num(0,3);choices=[...shapes];value=shapes[i];answerType='shape';
      text=`Which shape has ${descriptions[i]}?`;model={operation:'shape',property:descriptions[i]};explanation=`A ${value} has ${descriptions[i]}.`;break;
    }
    case 'Word problems':{
      sum(a,b);
      text=pick([`A garage has ${a} wheels. A van brings ${b} more. How many wheels are there now?`,`A car travels ${a} metres, then ${b} more. How many metres altogether?`,`Two drivers finish ${a} laps and ${b} laps. How many laps altogether?`]);break;
    }
    case 'Algebra':{
      const x=num(2,year===7?25:9),n=num(1,Math.ceil((year===7?80:15)*factor)),k=num(1,20);
      value=n;model={operation:'unknown',operands:[x,k,x*n+k]};
      text=`${x} × n + ${k} = ${x*n+k}. What is n?`;explanation=`Subtract ${k} to get ${x*n}. Divide by ${x} to get ${n}.`;break;
    }
  }
  const answer=format(value);
  if(!choices){
    const candidates=[value-1,value+1,value+2,value+10,value*2,value+3];
    choices=[answer,...new Set(candidates.filter(n=>n>=0 && n!==value).map(format))].slice(0,4);
  }
  return {id:'maths:'+crypto.randomUUID(),difficulty,topic,text,answer,answerType,explanation,model,options:shuffled(choices,random)};
}
