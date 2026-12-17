// Stable IDs are saved on the device. Display names can change without a migration.
export const CARS = [
  { id: 'red-rocket', name: 'Red Rocket', price: 0, rarity: 'Common', bodyStyle: 'Classic street racer', mph: 145, hp: 240, engine: 'Twin-cam I4', color: '#E63238', description: 'Twin cream stripes run from the low nose to a cutaway rear wing.' },
  { id: 'blue-lightning', name: 'Blue Lightning', price: 60, rarity: 'Common', bodyStyle: 'Japanese-inspired sports car', mph: 156, hp: 285, engine: 'Turbo I4', color: '#3478CD', description: 'Three round lamps, gravel flaps and a yellow lightning bolt.' },
  { id: 'toxic-turbo', name: 'Toxic Turbo', price: 120, rarity: 'Common', bodyStyle: 'American muscle car', mph: 164, hp: 450, engine: 'Cross-plane V8', color: '#78BD40', description: 'A tall bonnet scoop, four round headlights and shiny side pipes.' },
  { id: 'orange-outlaw', name: 'Orange Outlaw', price: 180, rarity: 'Common', bodyStyle: 'Off-road racing truck', mph: 123, hp: 370, engine: 'Trail V6', color: '#ee7828', description: 'Long-travel springs and a spare tyre in the bed are ready for the dunes.' },
  { id: 'midnight-drift', name: 'Midnight Drift', price: 250, rarity: 'Rare', bodyStyle: 'Modified drift car', mph: 171, hp: 420, engine: 'Turbo inline-six', color: '#414572', description: 'A plum night-sky coupe with pink pinstripes and deep-dish rims.' },
  { id: 'rally-rebel', name: 'Rally Rebel', price: 325, rarity: 'Rare', bodyStyle: 'Rally hatchback', mph: 139, hp: 310, engine: 'Turbo flat-four', color: '#20987b', description: 'Forest-green rally colours, chunky mud flaps and a roof scoop.' },
  { id: 'purple-viper', name: 'Purple Viper', price: 400, rarity: 'Rare', bodyStyle: 'Track-focused sports car', mph: 184, hp: 530, engine: 'High-rev V8', color: '#9154d4', description: 'A long sculpted bonnet, sweeping fenders and a split track wing.' },
  { id: 'arctic-beast', name: 'Arctic Beast', price: 500, rarity: 'Epic', bodyStyle: 'Monster truck', mph: 98, hp: 820, engine: 'Supercharged V8', color: '#8ddbed', description: 'Ice-blue bodywork rides high above giant snow-tread tyres.' },
  { id: 'crimson-gt', name: 'Crimson GT', price: 650, rarity: 'Epic', bodyStyle: 'European supercar', mph: 204, hp: 680, engine: 'Mid-mounted V12', color: '#bd2942', description: 'A teardrop cabin and deep side scoops cut through a ribbon of crimson.' },
  { id: 'neon-phantom', name: 'Neon Phantom', price: 800, rarity: 'Epic', bodyStyle: 'Futuristic racing car', mph: 217, hp: 760, engine: 'Twin electric motors', color: '#29bec8', description: 'An electric canopy racer with glowing turquoise fins and covered wheels.' },
  { id: 'golden-phantom', name: 'Golden Phantom', price: 1000, rarity: 'Legendary', bodyStyle: 'Luxury hypercar', mph: 226, hp: 890, engine: 'Hybrid V10', color: '#E9AC32', description: 'A twin-seat cockpit, turbine wheels and an ice-blue ribbon of light.' },
  { id: 'inferno-x', name: 'Inferno X', price: 1500, rarity: 'Legendary', bodyStyle: 'Extreme concept race car', mph: 243, hp: 1020, engine: 'Hybrid turbine', color: '#ed5233', description: 'Split front pods and a flame-shaped tail wrap around a single-seat cockpit.' },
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
  classicComplete: { xp: 10, coins: 8 },
  classicWin: { xp: 20, coins: 15 },
  classicDraw: { xp: 15, coins: 10 },
  mathsIndependent: { xp: 10, coins: 6 },
  mathsSupported: { xp: 10, coins: 5 },
  adventure: { xp: 100, coins: 25 },
  personalBest: { xp: 50, coins: 10 },
  cooperative: { xp: 75, coins: 20 },
});
