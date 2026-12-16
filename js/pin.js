const ITERATIONS = 210000;
const hex = bytes => Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
const fromHex = value => Uint8Array.from(value.match(/../g), pair => parseInt(pair, 16));

export function validPinRecord(record) {
  return record?.algorithm === 'PBKDF2-SHA256' &&
    record.iterations === ITERATIONS &&
    typeof record.salt === 'string' && /^[0-9a-f]{32}$/.test(record.salt) &&
    typeof record.hash === 'string' && /^[0-9a-f]{64}$/.test(record.hash);
}

function cryptoProvider() {
  if (!globalThis.crypto?.subtle) {
    throw new Error('Open the arcade on HTTPS or localhost to use the grown-up PIN.');
  }
  return globalThis.crypto;
}

async function derive(pin, salt) {
  const { subtle } = cryptoProvider();
  const material = await subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
  const bits = await subtle.deriveBits({ name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' }, material, 256);
  return hex(new Uint8Array(bits));
}

export async function makePin(pin, confirmation) {
  if (typeof pin !== 'string' || !/^\d{4}$/.test(pin)) throw new Error('Choose four numbers for your PIN.');
  if (pin !== confirmation) throw new Error('Those PINs do not match. Try again.');
  const salt = cryptoProvider().getRandomValues(new Uint8Array(16));
  return { algorithm: 'PBKDF2-SHA256', iterations: ITERATIONS, salt: hex(salt), hash: await derive(pin, salt) };
}

export async function matchesPin(pin, record) {
  if (!validPinRecord(record) || typeof pin !== 'string' || !/^\d{4}$/.test(pin)) return false;
  return await derive(pin, fromHex(record.salt)) === record.hash;
}
