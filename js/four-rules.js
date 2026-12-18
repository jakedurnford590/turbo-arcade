const order = [3,2,4,1,5,0,6];
const windows=[];
for(let row=0;row<6;row++) for(let col=0;col<7;col++){
  for(const [dy,dx] of [[0,1],[1,0],[1,1],[1,-1]]){
    if(row+3*dy<6 && col+3*dx>=0 && col+3*dx<7)
      windows.push(Array.from({length:4},(_,i)=>(row+i*dy)*7+col+i*dx));
  }
}
const through=Array.from({length:42},(_,i)=>windows.filter(line=>line.includes(i)));
export function landing(board,col){
  if(!Number.isInteger(col)||col<0||col>6) return -1;
  for(let i=35+col;i>=0;i-=7) if(board[i]===null)return i;
  return -1;
}
export function newRound(match){
  return {id:crypto.randomUUID(),board:Array(42).fill(null),turn:match.rounds++%2,moves:[0,0],finished:false};
}
function win(board,index,player){
  return through[index].find(line=>line.every(i=>board[i]===player));
}
export function drop(round,col){
  const i=landing(round.board,col);
  if(round.finished||i<0)return -1;
  const p=round.turn;
  round.board[i]=p; round.moves[p]++;
  round.line=win(round.board,i,p);
  round.finished=!!round.line||round.board.every(v=>v!==null);
  if(!round.finished)round.turn=1-p;
  return i;
}
function position(board,p){
  let value=0;
  for(const line of windows){
    let own=0,other=0;
    for(const i of line){if(board[i]===p)own++;else if(board[i]===1-p)other++;}
    if(!other)value+=[0,1,8,65,0][own];
    if(!own)value-=[0,1,8,65,0][other];
  }
  return value;
}
function search(board,p,depth,alpha,beta){
  if(!depth)return position(board,p);
  let best=-Infinity;
  for(const col of order){
    const i=landing(board,col);if(i<0)continue;
    board[i]=p;
    const score=win(board,i,p)?100000+depth:-search(board,1-p,depth-1,-beta,-alpha);
    board[i]=null;
    best=Math.max(best,score);alpha=Math.max(alpha,score);
    if(alpha>=beta)break;
  }
  return best===-Infinity?0:best;
}
export function immediate(board,p){
  return order.find(col=>{
    const i=landing(board,col);
    return i>=0 && through[i].some(line=>line.every(n=>n===i||board[n]===p));
  });
}
export function chooseColumn(board,p,level,random=Math.random){
  const legal=order.filter(c=>landing(board,c)>=0);
  if(!legal.length)return null;
  if(level==='Easy' && random()<.85)return legal[Math.floor(random()*legal.length)];
  const forced=immediate(board,p)??immediate(board,1-p);
  if(forced!==undefined)return forced;
  let best=-Infinity,choice=legal[0];
  for(const col of legal){
    const i=landing(board,col);board[i]=p;
    const value=-search(board,1-p,level==='Hard'?4:1,-Infinity,-best);
    board[i]=null;
    if(value>best){best=value;choice=col;}
  }
  return choice;
}
