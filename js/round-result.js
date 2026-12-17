import {CARS} from './catalog.js';

export function escapeText(value) {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

// Display the actual transaction delta, including sessions with rewards turned off.
export function roundResult(title, before, after, racers, winnerColour, marks = ['X','O']) {
  return `<section class="round-result" style="border-top-color:${winnerColour || '#ffbe49'}" aria-label="Round results"><h2>${escapeText(title)}</h2>
    <div class="reward-grid">${before.map(driver => {
      const saved = after.find(p => p.id === driver.id);
      const next = CARS.find(car => car.id === saved.goalCar) || CARS.find(car => !saved.ownedCars.includes(car.id));
      const progress = next ? Math.min(saved.coins,next.price) : 0;
      const seat = racers.findIndex(p => p.id === driver.id);
      return `<article style="--paint:${racers[seat].color}"><strong><span class="result-mark">${marks[seat]}</span> ${escapeText(saved.name)}</strong>
        <div class="reward-values"><b>+${saved.xp-driver.xp} XP</b><b>+${saved.coins-driver.coins} coins</b></div>
        ${next ? `<small>${escapeText(next.name)} · ${progress} / ${next.price} coins</small><progress aria-label="Coins toward ${escapeText(next.name)}" value="${progress}" max="${next.price}"></progress>` : '<small>Garage collection complete!</small>'}</article>`;
    }).join('')}</div></section>`;
}
