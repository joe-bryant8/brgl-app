// Breakdown number of cards by participants n % 4

const EMPTY = { three: 0, four: 0, five: 0, totalCards: 0, loneWolves: 0, k3: 0, k4: 0, k5: 0 };

function pack(three, four, five) {
  const totalCards = three + four + five;
  const loneWolves = three + five;
  return { three, four, five, totalCards, loneWolves, k3: three, k4: four, k5: five };
}

export function partitionParticipants(n) {
  if (n < 3) return EMPTY;
  if (n === 3) return pack(1, 0, 0);
  if (n === 5) return pack(0, 0, 1);
  if (n === 6) return pack(2, 0, 0);

  const q = Math.floor(n / 4);
  const r = n % 4;

  const byRemainder = {
    // BT even
    0: () => pack(0, q, 0),
    // One card of 5, rest cards of 4s
    1: () => (q >= 1 ? pack(0, q - 1, 1) : EMPTY),
    // Two cards of 5, rest cards of 4s
    2: () => (q >= 2 ? pack(0, q - 2, 2) : EMPTY),
    // One card of 3, rest cards of 4s
    3: () => pack(1, q, 0),
  };

  return byRemainder[r]();
}

export function planForParticipants(count) {
  const breakdown = partitionParticipants(count);
  return {
    participants: count,
    cards: breakdown.totalCards,
    loneWolves: breakdown.loneWolves,
    breakdown,
    holesNeeded: breakdown.totalCards,
  };
}

export function validateHoleSelections(selectedHoles, loneWolfHoles, plan) {
  const errors = [];
  const add = (cond, msg) => { if (cond) errors.push(msg); };

  const { holesNeeded, loneWolves } = plan;

  add(new Set(selectedHoles).size !== selectedHoles.length, "Duplicate starting holes selected.");
  add(new Set(loneWolfHoles).size !== loneWolfHoles.length, "Duplicate lone-wolf holes selected.");

  add(selectedHoles.length !== holesNeeded, `Select exactly ${holesNeeded} starting hole(s).`);
  add(loneWolfHoles.length !== loneWolves, `Select exactly ${loneWolves} lone-wolf hole(s).`);

  const selectedSet = new Set(selectedHoles);
  for (const h of loneWolfHoles) {
    add(!selectedSet.has(h), `Lone-wolf hole ${h} is not among selected holes.`);
  }

  return { valid: errors.length === 0, errors };
}