import { describe, expect, it } from 'vitest';
import { COMPANION_URGENT, companionFor, talks } from '../../src/lib/companion';
import { blocks } from '../../src/lib/content';
import type { Screen } from '../../src/lib/routes';

const ALL: Screen[] = [
  'start', 'journey', 'ask', 'sort', 'dark', 'emergency', 'grounding', 'reframe', 'symptoms',
  'symptomsLearn', 'breathing', 'simple', 'distract', 'quickEnd', 'learn', 'about', 'settings',
];

describe('Begleiter (Baumlicht)', () => {
  it('schweigt, wenn er ausgeschaltet ist', () => {
    for (const s of ALL) expect(companionFor(s, false), s).toBeNull();
  });
  it('auf Hilfe- und Dunkel-Bildschirm kein Zusatzsatz (nur Rahmen, keine Verzögerung)', () => {
    expect(COMPANION_URGENT.has('emergency')).toBe(true);
    expect(COMPANION_URGENT.has('dark')).toBe(true);
    for (const s of COMPANION_URGENT) expect(companionFor(s, true), s).toBeNull();
  });
  it('schweigt dort, wo der Bildschirm schon führt oder selbst ablenken soll', () => {
    for (const s of ['ask', 'journey', 'distract', 'symptoms', 'simple'] as Screen[]) expect(companionFor(s, true), s).toBeNull();
  });
  it('Gespräch: der ganze Weg durch die App, aus = nirgends', () => {
    for (const s of ALL) {
      expect(talks(s, false), s).toBe(false);
      expect(talks(s, true), s).toBe(true);
    }
  });
  it('kehrt im Kurzen Halt in den Baum zurück', () => {
    expect(companionFor('quickEnd', true)?.mode).toBe('home');
  });
  it('jeder Satz existiert, ist kurz und enthält kein Lob', () => {
    for (const s of ALL) {
      const cue = companionFor(s, true);
      if (!cue) continue;
      const b = blocks[cue.text];
      expect(b, cue.text).toBeTruthy();
      const text = b.text as string;
      expect(text.split(/\s+/).length, cue.text).toBeLessThanOrEqual(12);
      expect(text, cue.text).not.toMatch(/super|toll|gut gemacht|geschafft|stolz|punkte|!/i);
    }
  });
});
