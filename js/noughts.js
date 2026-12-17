import {opponentColour} from './game-colours.js';
import {roundResult} from './round-result.js';
import {store} from './model.js';
import {avatar} from './avatars.js';
import {bestMoves, computerMove, nextRound, play} from './grid-game.js';
import {createMatch, finishMatchRound, hintAvailable, resultMessage} from './match.js';

const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const marks = ['X','O'];
// Crossed racing stripes and a tyre ring; shape stays distinct even for matching driver colours.
const emblems = [
  '<path d="M12 7l12 11L36 7l5 6-12 11 12 11-5 6-12-11-12 11-5-6 12-11L7 13z"/><path class="shine" d="m12 12 24 24m-22-3 5-5m4-4 10-10"/>',
  '<path fill-rule="evenodd" d="M24 4a20 20 0 1 0 0 40 20 20 0 1 0 0-40zm0 9a11 11 0 1 1 0 22 11 11 0 1 1 0-22z"/><path class="shine" d="m12 14 4-3m3-2 4-1m11 22-3 4m-4 2-3 1"/>'
];
function symbol(owner) {
  return '<span class="sr-only">'+marks[owner]+'</span><svg aria-hidden="true" viewBox="0 0 48 48">'+emblems[owner]+'</svg>';
}
const bot = {name:'Computer',number:'CPU',avatar:'robot',selectedCar:'blue-lightning'};
const exitLink = '<a class="secondary" href="#game-zone">Return to Game Zone</a>';

export function openGrid(root) {
  let racers, match, round, timer, shown, since, placed, result;
  const driver = store.active;
  const partners = store.state.profiles.filter(p => p.id !== driver.id);
  root.innerHTML = `<section class="grid-game setup-game"><h1>Noughts and Crosses</h1><p>Get three of your marks in a row to win.</p>
    <form class="st-page st-card st-form"><label>Race against <select name="mode"><option value="solo">Computer</option><option value="local" ${partners.length?'':'disabled'}>Another driver</option></select></label>
    <label data-solo>Computer difficulty <select name="difficulty"><option>Easy</option><option>Medium</option><option>Hard</option></select></label>
    <label data-local hidden>Second driver <select name="partner">${partners.map(p=>`<option value="${escape(p.id)}" ${p.id===store.state.partnerId?'selected':''}>${escape(p.name)} · #${escape(p.number)}</option>`).join('')}</select></label>
    <label data-local hidden><input type="checkbox" name="hints"> We both agree to use Pit Stop Hints</label>
    <button class="primary">Start round</button></form>${exitLink}</section>`;
  const form = root.querySelector('form');
  form.onchange = () => {
    const local = form.elements.mode.value === 'local';
    form.querySelector('[data-solo]').hidden = local;
    form.querySelectorAll('[data-local]').forEach(el => el.hidden = !local);
  };
  form.onsubmit = e => {
    e.preventDefault();
    const local = form.elements.mode.value === 'local';
    const partner = local ? partners.find(p=>p.id===form.elements.partner.value) : null;
    if (local && !partner) return;
    match = createMatch(driver,partner,form.elements.difficulty.value,!local || form.elements.hints.checked);
    racers = [driver, {...(partner || bot), color:opponentColour(driver.color, partner?.color)}];
    start();
  };
  function start() {
    round = nextRound(match);
    placed = null;
    result = "";
    beginTurn();
  }
  function beginTurn() {
    shown = 0;
    since = Date.now();
    draw(true);
  }
  function move(i) {
    if (!play(round,i)) return;
    placed = i;
    if (round.finished) {
      const humans = match.players.filter(Boolean);
      const before = store.state.profiles.filter(p => humans.some(h => h.id === p.id));
      finishMatchRound(store,match,round);
      let title = resultMessage(match,round);
      if (!round.line) title = before.map(p => p.name).join(' & ') + ', a draw! Great teamwork!';
      else if (!match.players[round.turn]) title = 'Nice try, ' + driver.name + '! The computer wins this round.';
      result = roundResult(title, before, store.state.profiles, racers, round.line ? racers[round.turn].color : null);
    }
    beginTurn();
  }
  function draw(newTurn = false) {
    clearTimeout(timer);
    const t = round.turn, current = match.players[t], done = round.finished;
    const settings = current?.learning;
    const hints = !done && match.hints && settings && settings.hintMode !== 'Hints Disabled';
    const elapsed = Date.now()-since;
    const ready = hints && hintAvailable(settings,round.moves[t],shown,elapsed);
    const useful = shown >= 2 ? bestMoves(round.board,t) : [];
    const target = useful[0];
    const clue = ['','Look for two marks in a row. Can you make three, or block three?',
      'Try a square with a dashed edge.', 'Try row '+(Math.floor(target/3)+1)+', square '+(target%3+1)+' from the left.'][shown];
    root.innerHTML = `<section class="grid-game arcade-arena ${done?'finished':''}"><h1>Noughts and Crosses</h1><div class="racers">${racers.map((p,i)=>{
      return `<div class="racer ${!done && i===t?'on-turn':''}" style="--paint:${p.color}">${avatar(p)}<div><strong>${escape(p.name)}</strong><small>${marks[i]} · #${escape(p.number)}</small></div><b aria-label="${match.scores[i]} wins">${match.scores[i]}</b><img class="race-car" src="./assets/${p.selectedCar}.svg" alt=""></div>`;
    }).join('')}</div><small>Round ${match.rounds} · Draws: ${match.draws}</small>
    <p class="turn-note ${newTurn?'turn-in':''}" style="--paint:${racers[t].color}" role="status">${done ? "Round complete" : escape((current||bot).name)+'’s turn · '+marks[t]}</p>
    <div class="race-board" aria-label="Playing board">${round.board.map((owner,i)=>{
      const marked = owner !== null;
      const hint = shown===3 ? i===target : useful.includes(i);
      return `<button data-cell="${i}" class="${newTurn && placed===i?'placed':''} ${round.line?.includes(i)?'win-cell':''} ${hint?'hint-cell':''}" style="--paint:${marked?racers[owner].color:'#242832'}" aria-label="Row ${Math.floor(i/3)+1}, column ${i%3+1}: ${marked?marks[owner]:'empty'}${hint?', suggested':''}" ${done || marked || !current?'disabled':''}>${marked?symbol(owner):''}</button>`;
    }).join('')}</div>
    ${hints ? `<div class="pit-hint"><button class="secondary" data-hint ${ready?'':'disabled'}>Pit Stop Hint <b>${settings.maxHints-shown} left</b></button><span role="status">${clue || (ready ? (settings.autoSuggest?'Want a clue?':'') : settings.hintMode==='Attempt First'?'Make a move first.':'Take a thinking moment.')}</span></div>` : ''}
    ${result}
    <div class="button-row">${done?'<button class="primary" data-again>Play Again</button>':''}${exitLink}</div></section>`;
    root.querySelectorAll('[data-cell]:not(:disabled)').forEach(b => b.onclick = () => move(Number(b.dataset.cell)));
    const again = root.querySelector('[data-again]');
    if (again) again.onclick = start;
    const hint = root.querySelector('[data-hint]');
    if (hint && ready) hint.onclick = () => { shown++; since=Date.now(); draw(); };
    if (!done && !current) timer=setTimeout(()=>move(computerMove(round.board,t,match.difficulty)),260);
    else if (hints && !ready && settings.hintMode==='Gradual Unlock' && shown<settings.maxHints)
      timer=setTimeout(draw,Math.max(1,settings.thinkingTime*1000-elapsed));
  }
  return () => clearTimeout(timer);
}
