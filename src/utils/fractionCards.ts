import type { FractionCardItem, FractionSetMode } from '../types/print';

const DENOMINATORS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

// Hand-balanced mixed numerators for seed 1 so the first Mixed Practice sheet
// immediately showcases a rich variety of proper fractions.
const BASE_MIXED_NUMERATORS: Record<number, number> = {
  1: 1,
  2: 1,
  3: 2,
  4: 3,
  5: 2,
  6: 5,
  7: 3,
  8: 5,
  9: 4,
  10: 7,
  11: 6,
  12: 5,
};

function createSeededRng(seed: number): () => number {
  let state = (Math.floor(Math.abs(seed)) * 1664525 + 1013904223) >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pickMixedNumerator(denominator: number, rng: () => number, seed: number): number {
  if (denominator <= 2) {
    return 1;
  }
  if (seed === 1 && BASE_MIXED_NUMERATORS[denominator] !== undefined) {
    return BASE_MIXED_NUMERATORS[denominator];
  }
  // Pick a proper fraction numerator in [1, denominator - 1], preferring non-1 values
  // for denominators >= 3 so Mixed Practice clearly contrasts with Unit Fractions.
  const minNum = denominator >= 4 && rng() > 0.2 ? 2 : 1;
  const maxNum = denominator - 1;
  return minNum + Math.floor(rng() * (maxNum - minNum + 1));
}

export function generateFractionCards(
  fractionSet: FractionSetMode,
  shuffleCards: boolean,
  variationSeed: number
): FractionCardItem[] {
  const safeSeed = Number.isFinite(variationSeed) && variationSeed >= 1 ? Math.floor(variationSeed) : 1;
  const numRng = createSeededRng(safeSeed * 31 + 7);

  const cards: FractionCardItem[] = DENOMINATORS.map((denominator) => {
    const numerator =
      fractionSet === 'unit'
        ? 1
        : pickMixedNumerator(denominator, numRng, safeSeed);

    return {
      id: `card-${denominator}-${numerator}`,
      denominator,
      numerator,
      colorIndex: denominator - 1,
    };
  });

  if (!shuffleCards) {
    return cards;
  }

  const orderRng = createSeededRng(safeSeed * 97 + 13);
  const shuffled = [...cards];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(orderRng() * (i + 1));
    const temp = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = temp;
  }

  // Guarantee the shuffled deck differs visibly from sequential 1..12 order
  const isSequential = shuffled.every((item, idx) => item.denominator === idx + 1);
  if (isSequential) {
    const first = shuffled[0];
    shuffled[0] = shuffled[shuffled.length - 1];
    shuffled[shuffled.length - 1] = first;
  }

  return shuffled;
}
