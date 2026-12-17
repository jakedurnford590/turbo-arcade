export const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
export function winningLine(board) {
  return lines.find(([a,b,c]) => board[a] !== null && board[a] === board[b] && board[a] === board[c]);
}
const free = board => board.flatMap((cell,i) => cell === null ? [i] : []);
export function nextRound(match) {
  const starter = match.rounds++ % 2;
  return {id:crypto.randomUUID(), board:Array(9).fill(null), turn:starter, moves:[0,0], finished:false};
}
export function play(round, index) {
  if (round.finished || !Number.isInteger(index) || round.board[index] !== null) return false;
  round.board[index] = round.turn;
  round.moves[round.turn]++;
  round.line = winningLine(round.board);
  round.finished = !!round.line || !free(round.board).length;
  if (!round.finished) round.turn = 1 - round.turn;
  return true;
}
function value(board, player) {
  if (winningLine(board)) return -10 - free(board).length;
  const moves = free(board);
  return moves.length ? Math.max(...moves.map(i => score(board, player, i))) : 0;
}
function score(board, player, i) {
  const next = board.slice();
  next[i] = player;
  return -value(next, 1-player);
}
export function bestMoves(board, player) {
  const moves = free(board);
  const scores = moves.map(i => score(board,player,i));
  return moves.filter((_,i) => scores[i] === Math.max(...scores));
}
export function computerMove(board, player, difficulty, random = Math.random) {
  const strategic = difficulty === 'Hard' || (difficulty === 'Medium' && random() < .7);
  const moves = strategic ? bestMoves(board,player) : free(board);
  return moves[Math.floor(random()*moves.length)];
}
