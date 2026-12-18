export const cpuRates={Easy:.48,Medium:.66,Hard:.82};
export const place=(steps,seat)=>1+steps.filter(n=>n>steps[seat]).length;
export function createRace(humans,computers,laps,roundLimit,level,starter=0){
  const order=Array.from({length:humans},(_,i)=>(starter+i)%humans);
  return {order,cursor:0,round:1,turn:1,goal:5*laps,roundLimit,level,finished:false,
    steps:Array(humans+computers).fill(0)};
}
// A turn token is consumed once. CPUs act only after the final human has played.
export function takeTurn(race,token,success,random=Math.random){
  if(race.finished||race.turn!==token)return false;
  race.turn++;
  if(success)race.steps[race.order[race.cursor]]++;
  if(++race.cursor===race.order.length){
    for(let i=race.order.length;i<race.steps.length;i++)if(random()<cpuRates[race.level])race.steps[i]++;
    race.finished=race.steps.includes(race.goal)||race.round>=race.roundLimit;
    race.cursor=0;
    if(!race.finished)race.round++;
  }
  return true;
}
