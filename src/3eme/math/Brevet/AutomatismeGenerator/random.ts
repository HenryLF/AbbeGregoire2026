/** Hachage d'une chaîne en entier 32 bits (FNV-1a). */
function hash(text: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Tirages pseudo-aléatoires reproductibles : même graine, mêmes tirages. */
export interface Rng {
  /** Réel dans [0 ; 1[. */
  next(): number;
  /** Entier entre `min` et `max` inclus, de `step` en `step` à partir de `min`. */
  int(min: number, max: number, step?: number): number;
  /** Un élément au hasard. */
  pick<T>(items: readonly T[]): T;
  /** Copie mélangée (Fisher–Yates). */
  shuffle<T>(items: readonly T[]): T[];
  /** `k` éléments distincts, dans un ordre aléatoire. */
  sample<T>(items: readonly T[], k: number): T[];
  /** Générateur indépendant, déterminé par la graine et `label`. */
  fork(label: string | number): Rng;
}

/** Générateur mulberry32 initialisé par `seed`. */
export function createRng(seed: string | number): Rng {
  let t = hash(String(seed));
  const next = () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
  const int = (min: number, max: number, step = 1) =>
    min + step * Math.floor(next() * (Math.floor((max - min) / step) + 1));
  const shuffle = <T>(items: readonly T[]) => {
    const out = [...items];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(next() * (i + 1));
      [out[i], out[j]] = [out[j]!, out[i]!];
    }
    return out;
  };
  return {
    next,
    int,
    shuffle,
    pick: (items) => items[Math.floor(next() * items.length)]!,
    sample: (items, k) => shuffle(items).slice(0, k),
    fork: (label) => createRng(`${seed}/${label}`),
  };
}
