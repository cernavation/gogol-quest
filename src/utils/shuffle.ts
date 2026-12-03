import { useMemo } from 'react';

/** Fresh random salt generated once per browser page load. */
export const SESSION_SHUFFLE_SEED = Math.floor(Math.random() * 0xffffffff);

function hashSeed(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

/**
 * Returns a shuffled copy of `items` using a deterministic PRNG seeded by `seedKey`
 * combined with the current page-load `SESSION_SHUFFLE_SEED`.
 */
export function shuffleWithSeed<T>(items: readonly T[], seedKey: string, includeSessionSalt = true): T[] {
  const arr = [...items];
  if (arr.length <= 1) return arr;

  let seed = hashSeed(includeSessionSalt ? `${SESSION_SHUFFLE_SEED}:${seedKey}` : seedKey);
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * React hook returning a stable shuffled copy of `options` for a given `seedKey`.
 */
export function useShuffledOptions(options: readonly string[] | undefined, seedKey: string): string[] {
  return useMemo(() => {
    if (!options || options.length === 0) return [];
    return shuffleWithSeed(options, seedKey, true);
  }, [options, seedKey]);
}
