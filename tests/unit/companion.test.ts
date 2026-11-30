import { describe, expect, it } from 'vitest';
import { COMPANION_NEVER, COMPANION_QUIET, companionFor, talks } from '../../src/lib/companion';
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
  it('tritt auf Hilfe- und Dunkel-Bildschirm immer zurück', () => {
    expect(COMPANION_NEVER.has('emergency')).toBe(true);
    expect(COMPANION_NEVER.has('dark')).toBe(true);
    for (const s of COMPANION_NEVER) expect(companionFor(s, true), s).toBeNull();
  });
  it('schweigt dort, wo der Bildschirm schon führt oder selbst ablenken soll', () => {
    for (const s of ['ask', 'journey', 'distract', 'symptoms', 'simple'] as Screen[]) expect(companionFor(s, true), s).toBeNull();
  });
  it('Gespräch: überall außer Hilfe, Dunkel und Nachschlage-Seiten; aus = nirgends', () => {
    for (const s of ALL) {
      expect(talks(s, false), s).toBe(false);
      expect(talks(s, true), s).toBe(!COMPANION_NEVER.has(s) && !COMPANION_QUIET.has(s));
    }
    expect(talks('emergency', true)).toBe(false);
    expect(talks('dark', true)).toBe(false);
    expect(talks('ask', true)).toBe(true);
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
