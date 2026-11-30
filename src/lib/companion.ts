// Der Begleiter (das Baumlicht): ein kleines Licht ohne Gesicht, das sich vom Kristallbaum löst.
// Reine Ablauflogik ohne Browser-Abhängigkeiten – unit-getestet.
//
// Regeln aus dem Begleiter-Konzept (30.11.2026):
// - höchstens ein kurzer Satz pro Bildschirm, und nur dort, wo er eine Entscheidung leichter macht;
// - kein Lob, keine Punkte, keine Fragen nach dem Befinden;
// - auf Hilfe- und Dunkel-Bildschirm tritt er ganz zurück (nichts lenkt von Notruf und TelefonSeelsorge ab);
// - abschaltbar (Einstellung „Begleiter“), bei reduzierter Bewegung steht er still.
import type { Screen } from './routes';

/** point: neben dem Satz, zeigt den Einstieg · home: kehrt in den Baum zurück (Kurzer Halt). */
export type CompanionMode = 'point' | 'home';

export interface CompanionCue {
  mode: CompanionMode;
  /** Id des Textbausteins in src/content/de/companion.json */
  text: string;
}

const CUES: Partial<Record<Screen, CompanionCue>> = {
  start: { mode: 'point', text: 'companion.start' },
  sort: { mode: 'point', text: 'companion.sort' },
  grounding: { mode: 'point', text: 'companion.grounding' },
  reframe: { mode: 'point', text: 'companion.reframe' },
  quickEnd: { mode: 'home', text: 'companion.quickEnd' },
};

/** Bildschirme, auf denen der Begleiter nie erscheint – auch nicht in einer Übung. */
export const COMPANION_NEVER: ReadonlySet<Screen> = new Set(['emergency', 'dark']);

/** Was der Begleiter auf einem Bildschirm zeigt; null = er schweigt (Licht bleibt im Baum). */
export function companionFor(screen: Screen, enabled: boolean): CompanionCue | null {
  if (!enabled || COMPANION_NEVER.has(screen)) return null;
  return CUES[screen] ?? null;
}

