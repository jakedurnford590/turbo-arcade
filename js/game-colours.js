import { COLORS } from './catalog.js';

// Compare hue separately from brightness: two shades of blue still look alike.
function hue(hex) {
  const [r, g, b] = hex.slice(1).match(/../g).map(pair => parseInt(pair, 16));
  const high = Math.max(r, g, b);
  const range = high - Math.min(r, g, b);
  if (range < 24) return null;
  const sector = high === r ? (g-b)/range : high === g ? 2+(b-r)/range : 4+(r-g)/range;
  return (sector * 60 + 360) % 360;
}

function separation(first, second) {
  const a = hue(first), b = hue(second);
  if (a === null || b === null) return a === b ? 0 : 180;
  const gap = Math.abs(a-b);
  return Math.min(gap, 360-gap);
}

export function opponentColour(first, preferred) {
  if (preferred && separation(first, preferred) >= 75) return preferred;
  return COLORS.reduce((best, candidate) =>
    separation(first, candidate) > separation(first, best) ? candidate : best, COLORS[3]);
}
