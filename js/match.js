export function createMatch(active, partner, difficulty, hints) {
  if (partner?.id === active.id) throw new Error('Choose two different drivers.');
  return {players:[active,partner], difficulty, hints, rounds:0, scores:[0,0], draws:0};
}
export function hintAvailable(settings, moves, shown, elapsed) {
  if (shown >= settings.maxHints || settings.hintMode === 'Hints Disabled') return false;
  if (settings.hintMode === 'Gradual Unlock') return elapsed >= settings.thinkingTime * 1000;
  return settings.hintMode !== 'Attempt First' || moves > 0;
}
export function finishMatchRound(store, match, round, game='noughts') {
  if (!round.finished || round.recorded) return;
  const winner = round.line ? round.turn : null;
  store.finishRound((game==='four'?'four:':'grid:')+round.id, match.players.map(p => p?.id ?? null), winner, game);
  if (winner === null) match.draws++;
  else match.scores[winner]++;
  round.recorded = true;
}
export function resultMessage(match, round) {
  if (!round.line) return "It's a draw! Great teamwork!";
  const driver = match.players[round.turn];
  return driver ? driver.name + ' wins! Brilliant racing!' : 'The computer wins. Nice try, racer!';
}
