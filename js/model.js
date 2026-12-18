import { CARS, REWARDS, XP_PER_LEVEL } from './catalog.js';
import { makePin, matchesPin } from './pin.js';
import { copy, decodeSave, initialState, makeProfile, emptyProgress, fields, cosmeticRules, learningRules, settingsRules } from './schema.js';
export * from './catalog.js';

export const STORAGE_KEY = 'finleys-turbo-arcade';
const memoryWarning = 'Saving is unavailable. You can play for now, but changes may not be kept when you close the arcade.';

function findDriver(data, id) {
  const driver = data.profiles.find(profile => profile.id === id);
  if (!driver) throw new Error('Pick a driver first.');
  return driver;
}
function pickCar(id) {
  const car = CARS.find(item => item.id === id);
  if (!car) throw new Error('Choose a car from the garage.');
  return car;
}
function newId() {
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(16));
  return 'driver-' + Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
}
function browserStorage() {
  try { return globalThis.window?.localStorage; } catch { return null; }
}

export function createStore(storage = browserStorage()) {
  let data = initialState();
  let lastRead;
  let warning = storage ? '' : memoryWarning;
  let opened = false;
  let epoch = 0;
  const listeners = new Set();
  const notify = () => { for (const listener of listeners) listener(); };

  function lock() {
    epoch++;
    const wasOpen = opened;
    opened = false;
    if (wasOpen) notify();
  }

  function refresh() {
    if (!storage) return false;
    let serialized;
    try {
      serialized = storage.getItem(STORAGE_KEY);
    } catch {
      warning = memoryWarning;
      storage = null;
      lock();
      return true;
    }
    if (serialized === lastRead) return false;
    try {
      const latest = serialized === null ? initialState() : decodeSave(serialized);
      const pinChanged = data.pin?.hash !== latest.pin?.hash;
      data = latest;
      lastRead = serialized;
      if (pinChanged || serialized === null) lock();
    } catch (error) {
      // Never replace an unreadable or newer save. Use an isolated in-memory
      // arcade for this session so healthy data can be recovered afterwards.
      storage = null;
      warning = (error instanceof SyntaxError ? 'This save could not be read. Your original save has been kept.' : error.message) + ' Changes in this session will not be saved.';
      lock();
    }
    return true;
  }

  function mutate(edit, persistenceError = '') {
    refresh(); // Incorporate changes saved by another open window before editing.
    const next = copy(data);
    const result = edit(next);
    const serialized = JSON.stringify(next);
    if (storage) {
      try { storage.setItem(STORAGE_KEY, serialized); lastRead = serialized; }
      catch { storage = null; warning = memoryWarning; }
    }
    // Never expose a new PIN to subscribers unless the record is durable.
    if (persistenceError && !storage) {
      notify();
      throw new Error(persistenceError);
    }
    data = next;
    notify();
    return result;
  }
  refresh();
  if (storage && lastRead === null) mutate(() => {});

  function requireOpen() {
    if (!opened) throw new Error('Enter the grown-up PIN first.');
  }
  function checkEpoch(start) {
    if (epoch !== start) throw new Error('The grown-up area is locked. Please try again.');
  }

  function credit(driver, reward) {
    driver.xp = Math.min(Number.MAX_SAFE_INTEGER, driver.xp + reward.xp);
    driver.level = 1 + Math.floor(driver.xp / XP_PER_LEVEL);
    driver.coins = Math.min(Number.MAX_SAFE_INTEGER, driver.coins + reward.coins);
  }
  return {
    get state() {
      const { pin, ...publicData } = data;
      return { ...copy(publicData), hasPin: pin !== null };
    },
    get active() { return copy(findDriver(data, data.activeId)); },
    get unlocked() { return opened; },
    get storageWarning() { return warning; },
    subscribe(listener) { listeners.add(listener); return () => listeners.delete(listener); },
    sync() { if (refresh()) notify(); },
    lock,
    createProfile(cosmetics) {
      const clean = fields(cosmetics, cosmeticRules, true);
      if (!clean.name) throw new Error('Choose a name for this driver.');
      return mutate(next => {
        const driver = makeProfile(newId(), clean, next.profiles.find(p => p.id === 'driver-2' || p.id === next.profiles[0]?.learning.grownUpId)?.id ?? null);
        next.profiles.push(driver);
        next.activeId = driver.id;
        return copy(driver);
      });
    },
    editProfile(id, cosmetics) {
      const clean = fields(cosmetics, cosmeticRules, true);
      mutate(next => Object.assign(findDriver(next, id), clean));
    },
    switchProfile(id) {
      mutate(next => {
        findDriver(next, id);
        if (next.partnerId === id) next.partnerId = next.activeId;
        next.activeId = id;
      });
    },
    setPartner(id) {
      mutate(next => {
        if (id !== null) findDriver(next, id);
        if (id === next.activeId) throw new Error('Choose a different second driver.');
        next.partnerId = id;
      });
    },
    setSettings(patch) {
      const clean = fields(patch, settingsRules, true);
      mutate(next => Object.assign(next.settings, clean));
    },
    async createPin(pin, confirmation) {
      refresh();
      if (data.pin) throw new Error('A grown-up PIN is already set.');
      if (!storage) throw new Error('Saving must be available before setting a PIN.');
      const start = epoch;
      const record = await makePin(pin, confirmation);
      mutate(next => {
        checkEpoch(start);
        if (next.pin) throw new Error('A grown-up PIN is already set.');
        next.pin = record;
      }, 'The PIN could not be saved. Check that local storage is available.');
      checkEpoch(start);
      opened = true;
      notify();
    },
    async unlock(pin) {
      refresh();
      lock();
      const start = epoch;
      const record = data.pin;
      const matches = await matchesPin(pin, record);
      refresh();
      if (epoch !== start || data.pin?.hash !== record?.hash) return false;
      opened = matches;
      if (matches) notify();
      return matches;
    },
    async changePin(current, nextPin, confirmation) {
      refresh();
      requireOpen();
      const start = epoch;
      const record = data.pin;
      if (!await matchesPin(current, record)) throw new Error('That current PIN did not match. Try again.');
      const replacement = await makePin(nextPin, confirmation);
      mutate(next => {
        checkEpoch(start);
        requireOpen();
        if (next.pin.hash !== record.hash) throw new Error('The PIN has changed. Enter it again.');
        next.pin = replacement;
      }, 'The new PIN could not be saved. The previous PIN is still in use.');
    },
    setLearning(id, patch) {
      mutate(next => {
        requireOpen();
        const clean = fields(patch, learningRules, true);
        if (clean.grownUpId === id) throw new Error('Choose a different driver to help.');
        if (clean.grownUpId) findDriver(next, clean.grownUpId);
        Object.assign(findDriver(next, id).learning, clean);
      });
    },
    resetProgress(id) {
      mutate(next => {
        requireOpen();
        Object.assign(findDriver(next, id), emptyProgress());
      });
    },
    deleteProfile(id) {
      mutate(next => {
        requireOpen();
        findDriver(next, id);
        if (next.profiles.length === 1) throw new Error('Keep at least one driver in your arcade.');
        next.profiles = next.profiles.filter(p => p.id !== id);
        if (next.activeId === id) next.activeId = next.profiles[0].id;
        if (next.partnerId === id || next.partnerId === next.activeId) next.partnerId = null;
        for (const p of next.profiles) if (p.learning.grownUpId === id) p.learning.grownUpId = null;
      });
    },
    selectCar(id, carId) {
      mutate(next => {
        const driver = findDriver(next, id);
        if (!driver.ownedCars.includes(carId)) throw new Error('Add that car to your garage first.');
        driver.selectedCar = carId;
      });
    },
    setCarGoal(id, carId) {
      mutate(next => {
        const driver = findDriver(next, id);
        if (carId !== null) {
          pickCar(carId);
          if (driver.ownedCars.includes(carId)) throw new Error('This car is already yours.');
        }
        driver.goalCar = carId;
      });
    },
    purchaseCar(id, carId) {
      return mutate(next => {
        const car = pickCar(carId);
        const driver = findDriver(next, id);
        if (driver.ownedCars.includes(carId)) return false;
        if (driver.coins < car.price) throw new Error('You need more coins for this car.');
        driver.coins -= car.price;
        driver.ownedCars.push(carId);
        if (driver.goalCar === carId) driver.goalCar = null;
        return true;
      });
    },
    finishWorkshop(receipt, ids, outcome) {
      if (!receipt.startsWith('workshop:') || !['independent','assisted','guided'].includes(outcome) ||
          !ids.length || ids.length > 2 || new Set(ids).size !== ids.length) throw new Error('Invalid workshop result.');
      return mutate(next => {
        for (const id of ids) {
          const p = findDriver(next, id);
          if (p.claimedRewards.includes(receipt)) continue;
          p.claimedRewards.push(receipt);
          p.stats.gamesPlayed++;
          const counts = p.gameStats.workshop ||= {};
          counts[outcome] = (Number.isSafeInteger(counts[outcome]) ? counts[outcome] : 0) + 1;
          p.recentGames = ['Build-a-Racer', ...p.recentGames.filter(n => n !== 'Build-a-Racer')].slice(0,5);
          if (p.learning.rewardsEnabled) credit(p, outcome === 'guided' ? REWARDS.classicComplete : REWARDS.classicWin);
        }
      });
    },
    // Commit both racers' receipts, stats and balances in one save.
    finishRound(receipt, ids, winner, game='noughts') {
      if (!['noughts','four'].includes(game)) throw new Error('Unknown race.');
      const name=game==='four'?'Four in a Row':'Noughts and Crosses';
      if (!receipt || ids.length !== 2 || !ids[0] || ids[0] === ids[1] || ![null,0,1].includes(winner)) throw new Error('Invalid round.');
      return mutate(next => {
        ids.forEach((id, index) => {
          if (id === null) return;
          const driver = findDriver(next, id);
          if (driver.claimedRewards.includes(receipt)) return;
          driver.claimedRewards.push(receipt);
          driver.stats.gamesPlayed++;
          if (winner === index) driver.stats.gamesWon++;
          const record = driver.gameStats[game] || {};
          const outcome = winner === null ? 'draws' : winner === index ? 'wins' : 'losses';
          driver.gameStats[game] = { ...record, [outcome]: (Number.isSafeInteger(record[outcome]) ? record[outcome] : 0) + 1 };
          driver.recentGames = [name, ...driver.recentGames.filter(item => item !== name)].slice(0,5);
          const reward = winner === null ? REWARDS.classicDraw : winner === index ? REWARDS.classicWin : REWARDS.classicComplete;
          if (driver.learning.rewardsEnabled) credit(driver, reward);
        });
      });
    },
    finishGrandPrix(receipt,results){
      if(!receipt.startsWith('grandprix:')||!results.length||results.length>2||
        new Set(results.map(r=>r.id)).size!==results.length||results.some(r=>![1,2,3,4].includes(r.position)))throw Error('Invalid race result.');
      return mutate(next=>{
        for(const {id,position} of results){
          const p=findDriver(next,id);
          if(p.claimedRewards.includes(receipt))continue;
          p.claimedRewards.push(receipt);
          p.stats.gamesPlayed++;
          if(position===1)p.stats.gamesWon++;
          if(p.learning.rewardsEnabled)credit(p,{xp:35-5*position,coins:30-5*position});
          p.recentGames=['Maths Racing',...p.recentGames.filter(n=>n!=='Maths Racing')].slice(0,5);
        }
      });
    },
    recordMathsHint(id,question,stage){
      if(![1,2,3].includes(stage))throw Error('Unknown hint stage.');
      return mutate(next=>{
        const driver=findDriver(next,id), receipt=question.id+':hint:'+stage;
        if(driver.claimedRewards.includes(receipt)||driver.claimedRewards.includes(question.id))return;
        driver.claimedRewards.push(receipt);
        const totals=driver.gameStats.mathsHints ||= {};
        totals[stage]=(totals[stage]||0)+1;
      });
    },
    recordMaths(id,question,attempt,event,assisted=false,activity='practice') {
      if (!question.id.startsWith('maths:') || !Number.isSafeInteger(attempt) || attempt<1 ||
          !['retry','complete','skip'].includes(event)) throw Error('Invalid practice result.');
      return mutate(next=>{
        const p=findDriver(next,id), terminal=question.id;
        const receipt=event==='retry'?terminal+':try:'+attempt:terminal;
        if(p.claimedRewards.includes(terminal)||p.claimedRewards.includes(receipt))return;
        p.claimedRewards.push(receipt);
        const topics=p.gameStats.maths ||= {};
        const year=topics[question.difficulty] ||= {};
        const row=year[question.topic] ||= {attempted:0,completed:0,first:0,retries:0,skipped:0,independent:0,assisted:0};
        if(attempt===1)row.attempted++;
        if(event==='retry'){row.retries++;return;}
        if(event==='skip'){row.skipped++;return;}
        row.completed++;
        if(attempt===1)row.first++;
        row[assisted?'assisted':'independent']++;
        p.stats.correctMathsAnswers++;
        p.stats[assisted?'supportedMathsAnswers':'independentMathsAnswers']++;
        if(activity==='practice' && p.learning.rewardsEnabled)credit(p,!assisted && p.learning.independentBonus?REWARDS.mathsIndependent:REWARDS.mathsSupported);
      });
    },
    // Future games pass a stable completion ID, never an arbitrary payout.
    // Balance, XP and the receipt commit together so a replay is a no-op.
    award(id, completionId, kind) {
      if (typeof completionId !== 'string' || !completionId.trim() || completionId.length > 160 || !Object.hasOwn(REWARDS, kind)) {
        throw new Error('Unknown reward or game completion.');
      }
      return mutate(next => {
        const driver = findDriver(next, id);
        if (driver.claimedRewards.includes(completionId)) return false;
        driver.claimedRewards.push(completionId);
        if (!driver.learning.rewardsEnabled) return false;
        const reward = kind === 'mathsIndependent' && !driver.learning.independentBonus ? REWARDS.mathsSupported : REWARDS[kind];
        credit(driver, reward);
        return true;
      });
    },
  };
}

export const store = createStore();
export function bindLifecycle(target, doc, model) {
  const onHide = () => model.lock();
  const visibility = () => { if (doc.hidden) onHide(); };
  const sync = event => { if (!event.key || event.key === STORAGE_KEY) model.sync(); };
  target.addEventListener('storage', sync);
  target.addEventListener('pagehide', onHide);
  doc.addEventListener('visibilitychange', visibility);
}
if (typeof window !== 'undefined') bindLifecycle(window, document, store);
