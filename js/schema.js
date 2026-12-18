import { APPEARANCES, AVATARS, CARS, COLORS, DIFFICULTIES, HINT_MODES, XP_PER_LEVEL } from './catalog.js';
import {TOPICS,TABLES} from './maths.js';
import { validPinRecord } from './pin.js';

export const SCHEMA_VERSION = 1;
export const STARTER = CARS[0].id;
export const APP_DEFAULTS = { musicVolume: 0, sfxVolume: 0, vibration: false, reducedMotion: false };
const isRecord = value => !!value && typeof value === 'object' && !Array.isArray(value);
export const copy = value => JSON.parse(JSON.stringify(value));
export const validId = value => typeof value === 'string' && /^[a-zA-Z0-9_-]{1,128}$/.test(value);
const natural = value => Number.isSafeInteger(value) && value >= 0 ? value : 0;
const oneOf = values => value => values.includes(value);
const between = (low, high) => value => Number.isInteger(value) && value >= low && value <= high;
const boolean = value => typeof value === 'boolean';

export const cosmeticRules = {
  name: value => typeof value === 'string' && value.trim().length > 0 && value.trim().length <= 24,
  avatar: oneOf(AVATARS), color: value => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value),
  number: value => typeof value === 'string' && /^\d{1,3}$/.test(value),
  appearance: oneOf(APPEARANCES),
};
const subset = choices => v => Array.isArray(v) && v.length<=choices.length && v.every(x=>choices.includes(x)) && new Set(v).size===v.length;
export const learningRules = {
  mathsTopics:subset(TOPICS), mathsTables:subset(TABLES), answerFormat:oneOf(['Choice','Typed']),
  spelling: oneOf(['Easy','Medium','Hard','Expert']), incorrectLimit: between(3,12),
  difficulty: oneOf(DIFFICULTIES), hintMode: oneOf(HINT_MODES), thinkingTime: between(5, 30),
  maxHints: between(1, 3), autoSuggest: boolean, independentBonus: boolean, adaptiveDifficulty: boolean,
  readAloud: boolean, visualHelp: boolean, timers: boolean, unlimitedRetries: boolean, allowSkip: boolean,
  rewardsEnabled: boolean, grownUpId: value => value === null || validId(value),
};
export const settingsRules = {
  musicVolume: between(0, 100), sfxVolume: between(0, 100), vibration: boolean, reducedMotion: boolean,
};

// Loading old/partly damaged saves salvages valid fields. Changes from the UI
// are instead strict so a typo or a protected field never silently gets saved.
export function fields(source, rules, strict = false) {
  if (!isRecord(source)) {
    if (strict) throw new Error('Please check your choices.');
    return {};
  }
  const result = {};
  for (const [key, value] of Object.entries(source)) {
    if (Object.hasOwn(rules, key) && rules[key](value)) {
      result[key] = key === 'name' ? value.trim() : value;
    } else if (strict) {
      throw new Error(key === 'name' ? 'Use a driver name from 1 to 24 letters long.' : 'That choice is not available here.');
    }
  }
  return result;
}

export function emptyProgress() {
  return {
    xp: 0, level: 1, coins: 0, ownedCars: [STARTER], selectedCar: STARTER, goalCar: null,
    carCustomisations: {}, achievements: [], personalBests: {}, adventureProgress: {}, gameStats: {},
    stats: { gamesPlayed: 0, gamesWon: 0, correctMathsAnswers: 0, independentMathsAnswers: 0, supportedMathsAnswers: 0 },
    recentGames: [], claimedRewards: [],
  };
}

export function makeProfile(id, cosmetics, grownUpId) {
  const secondDriver = id === 'driver-2';
  return {
    id, name: secondDriver ? 'Driver 2' : id === 'driver-1' ? 'Driver 1' : 'Driver', avatar: secondDriver ? 'driver' : 'helmet', color: COLORS[secondDriver ? 1 : 0],
    number: secondDriver ? '02' : '01', appearance: 'stripes', ...cosmetics,
    learning: {
      spelling:'Easy', incorrectLimit:8, mathsTopics:[...TOPICS], mathsTables:[...TABLES], answerFormat:'Choice',
      difficulty: secondDriver ? 'Expert' : id === 'driver-1' ? 'Year 3' : 'Year 1',
      hintMode: secondDriver ? 'Instant Help' : 'Gradual Unlock', thinkingTime: 10, maxHints: 3, autoSuggest: true,
      independentBonus: true, adaptiveDifficulty: false, readAloud: false, visualHelp: true, timers: false,
      unlimitedRetries: true, allowSkip: true, rewardsEnabled: true, grownUpId,
    },
    ...emptyProgress(),
  };
}

export function initialState() {
  return {
    schemaVersion: SCHEMA_VERSION, activeId: 'driver-1', partnerId: null, pin: null, settings: { ...APP_DEFAULTS },
    profiles: [makeProfile('driver-1', {}, 'driver-2'), makeProfile('driver-2', {}, null)],
  };
}

function restoreProfile(raw) {
  // Older saves may predate assistance preferences. Preserve an explicit
  // null, but use the same starting helper as a newly created driver.
  const p = makeProfile(raw.id, fields(raw, cosmeticRules), raw.id === 'driver-2' ? null : 'driver-2');
  Object.assign(p.learning, fields(raw.learning, learningRules));
  p.xp = natural(raw.xp);
  p.level = 1 + Math.floor(p.xp / XP_PER_LEVEL);
  p.coins = natural(raw.coins);
  p.ownedCars = CARS.filter(car => car.id === STARTER || (Array.isArray(raw.ownedCars) && raw.ownedCars.includes(car.id))).map(car => car.id);
  p.selectedCar = p.ownedCars.includes(raw.selectedCar) ? raw.selectedCar : STARTER;
  p.goalCar = CARS.some(c => c.id === raw.goalCar) && !p.ownedCars.includes(raw.goalCar) ? raw.goalCar : null;
  for (const key of ['carCustomisations', 'gameStats', 'personalBests', 'adventureProgress']) {
    if (isRecord(raw[key])) p[key] = raw[key];
  }
  for (const key of ['claimedRewards', 'achievements']) {
    if (Array.isArray(raw[key])) p[key] = [...new Set(raw[key].filter(item => typeof item === 'string'))];
  }
  if (Array.isArray(raw.recentGames)) {
    p.recentGames = raw.recentGames.filter(game => typeof game === 'string' ||
      (isRecord(game) && typeof (game.name || game.title) === 'string'));
  }
  for (const key of Object.keys(p.stats)) p.stats[key] = natural(raw.stats?.[key]);
  return p;
}

// An unversioned foundation save can be upgraded by supplying today's missing
// fields. A newer major schema must never be written back by an older client.
export function decodeSave(serialized) {
  const raw = JSON.parse(serialized);
  if (!isRecord(raw) || ![undefined, 0, SCHEMA_VERSION].includes(raw.schemaVersion)) {
    throw new Error('This save uses a different version. Update the arcade to keep playing.');
  }
  if (!Array.isArray(raw.profiles) || (raw.pin != null && !validPinRecord(raw.pin))) {
    throw new Error('This save could not be read. Your original save has been kept.');
  }
  const profiles = [];
  for (const entry of raw.profiles) {
    if (validId(entry?.id) && !profiles.some(p => p.id === entry.id)) profiles.push(restoreProfile(entry));
  }
  if (!profiles.length) throw new Error('The saved drivers could not be read. Your original save has been kept.');
  const exists = id => profiles.some(p => p.id === id);
  const activeId = exists(raw.activeId) ? raw.activeId : profiles[0].id;
  for (const p of profiles) {
    if (p.learning.grownUpId === p.id || !exists(p.learning.grownUpId)) p.learning.grownUpId = null;
  }
  return {
    schemaVersion: SCHEMA_VERSION, profiles, activeId, pin: raw.pin ?? null,
    partnerId: raw.partnerId !== activeId && exists(raw.partnerId) ? raw.partnerId : null,
    settings: { ...APP_DEFAULTS, ...fields(raw.settings, settingsRules) },
  };
}
