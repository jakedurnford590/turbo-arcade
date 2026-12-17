import {hintAvailable} from './match.js';

export function newBuild(entry, limit = 8) {
  if (!/^[a-z]{2,16}$/.test(entry.word)) throw new Error('Use one word of 2 to 16 letters, without spaces.');
  return {...entry, receipt:'workshop:'+crypto.randomUUID(), guessed:[], remaining:limit, hints:0, guided:false, since:Date.now()};
}
export function revealed(r) {
  return [...r.word].filter(c => r.guessed.includes(c)).length;
}
export function stage(r) {
  const letters = revealed(r);
  if (!letters || letters === r.word.length) return letters ? 6 : 0;
  return Math.min(5, Math.ceil(6 * letters / r.word.length));
}
export function guess(r, c) {
  if (!/^[a-z]$/.test(c) || !r.remaining || r.guessed.includes(c) || stage(r) === 6) return false;
  r.guessed.push(c);
  if (!r.word.includes(c)) r.remaining--;
  return true;
}
function revealLetter(r) {
  const next = [...r.word].find(c => !r.guessed.includes(c));
  if (next) r.guessed.push(next);
  return next;
}
export function guide(r) {
  if (r.remaining || stage(r) === 6) return;
  r.guided = true;
  return revealLetter(r);
}
export function canHint(r, drivers, now = Date.now()) {
  return r.remaining > 0 && stage(r) < 6 && drivers.every(p =>
    hintAvailable(p.learning,r.guessed.length,r.hints,now-r.since));
}
export function takeHint(r, drivers, now = Date.now()) {
  if (!canHint(r,drivers,now)) return;
  r.hints++;
  r.since = now;
  return r.hints < 3 ? r.clues[r.hints-1] : 'Look for '+revealLetter(r).toUpperCase()+'.';
}
export const outcome = r => r.guided ? 'guided' : r.hints ? 'assisted' : 'independent';
