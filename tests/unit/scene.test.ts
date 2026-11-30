import { describe, expect, it } from 'vitest';
import { existsSync, statSync } from 'node:fs';
import { distinctImages, imageFor, STAGES } from '../../src/lib/scene-images';

const k = (n: number) => `../assets/scene/stage${n}.webp`;

describe('Szenenbilder', () => {
  it('stage0 liegt vor und bleibt offline-tauglich klein', () => {
    expect(existsSync('src/assets/scene/stage0.webp')).toBe(true);
    expect(statSync('src/assets/scene/stage0.webp').size).toBeLessThan(250_000);
  });

  it('ohne eigenes Bild gilt stage0 für alle Stationen', () => {
    const only0 = { [k(0)]: 'a.webp' };
    for (const s of STAGES) expect(imageFor(s, only0)).toBe('a.webp');
    expect(distinctImages(only0)).toEqual(['a.webp']);
  });

  it('ein Stationsbild gilt ab seiner Station, bis das nächste kommt', () => {
    const some = { [k(0)]: 'a', [k(2)]: 'c' };
    expect(STAGES.map((s) => imageFor(s, some))).toEqual(['a', 'a', 'c', 'c', 'c']);
    expect(distinctImages(some)).toEqual(['a', 'c']);
  });

  it('ohne stage0 schlägt es laut fehl', () => {
    expect(() => imageFor(0, {})).toThrow(/stage0/);
  });
});
