// Stable IDs are saved on the device. Display names can change without a migration.
export const CARS = [
  { id: 'red-rocket', name: 'Red Rocket', price: 0, color: '#E63238', description: 'A bright red racer with a low nose and a big heart.' },
  { id: 'blue-lightning', name: 'Blue Lightning', price: 150, color: '#3478CD', description: 'A cool blue street racer with a lightning-fast look.' },
  { id: 'toxic-turbo', name: 'Toxic Turbo', price: 300, color: '#78BD40', description: 'A bold green muscle car with a wide, tough stance.' },
  { id: 'golden-phantom', name: 'Golden Phantom', price: 1000, color: '#E9AC32', description: 'A golden showstopper made to shine on the starting grid.' },
];
export const AVATARS = ['helmet', 'driver', 'dinosaur', 'robot', 'fox', 'astronaut', 'shark', 'dragon', 'panda', 'tiger', 'cat', 'falcon'];
export const COLORS = ['#E63238', '#3478CD', '#50A16B', '#FFD15C', '#FF8A24', '#9469BF', '#DA638B', '#349BA3'];
export const DIFFICULTIES = ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5', 'Year 6', 'Expert'];
export const HINT_MODES = ['Instant Help', 'Gradual Unlock', 'Attempt First', 'Hints Disabled'];
export const APPEARANCES = ['stripes', 'checks', 'plain'];
export const XP_PER_LEVEL = 100;
const RANKS = ['Rookie Racer', 'Junior Driver', 'Street Racer', 'Turbo Trainee', 'Speed Specialist', 'Track Champion', 'Maths Master', 'Turbo Expert', 'Racing Legend', 'Ultimate Turbo Legend'];
export const rankForLevel = level => RANKS[Math.min(RANKS.length, Math.max(1, level)) - 1];
export const REWARDS = Object.freeze({
  classicComplete: { xp: 10, coins: 5 },
  classicWin: { xp: 20, coins: 10 },
  mathsIndependent: { xp: 10, coins: 6 },
  mathsSupported: { xp: 10, coins: 5 },
  adventure: { xp: 100, coins: 25 },
  personalBest: { xp: 50, coins: 10 },
  cooperative: { xp: 75, coins: 20 },
});
