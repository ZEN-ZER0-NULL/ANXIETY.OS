// Der Begleiter (das Baumlicht): ein kleines Licht ohne Gesicht, das sich vom Kristallbaum löst.
// Reine Ablauflogik ohne Browser-Abhängigkeiten – unit-getestet.
//
// Regeln aus dem Begleiter-Konzept (30.11.2026):
// - das Licht spricht Überschrift und Einleitung als Sprechblasen, die Knöpfe sind die Antworten;
// - höchstens ein zusätzlicher kurzer Satz pro Bildschirm, und nur dort, wo er eine Entscheidung leichter macht;
// - kein Lob, keine Punkte, keine Fragen nach dem Befinden;
// - auf Hilfe- und Dunkel-Bildschirm tritt er ganz zurück (nichts lenkt von Notruf und TelefonSeelsorge ab);
// - abschaltbar (Einstellung „Begleiter“), bei reduzierter Bewegung steht er still.
import type { Screen } from './routes';

/** point: zusätzlicher kurzer Satz im Gespräch · home: zusätzlich kehrt das Licht in den Baum zurück (Kurzer Halt). */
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

/**
 * Nachschlage-Seiten: Hier spricht der Begleiter nicht, sie bleiben ruhige Lese- und Einstellungsseiten.
 * Überall sonst ist der Bildschirm ein Gespräch: Das Licht sagt Überschrift und Einleitung als
 * Sprechblasen, die Knöpfe sind die Antworten zum Antippen. Keine freie Eingabe, keine KI, alles vorgegeben.
 */
export const COMPANION_QUIET: ReadonlySet<Screen> = new Set(['learn', 'symptomsLearn', 'about', 'settings']);

/** Wird dieser Bildschirm als Gespräch mit dem Baumlicht gezeigt? */
export function talks(screen: Screen, enabled: boolean): boolean {
  return enabled && !COMPANION_NEVER.has(screen) && !COMPANION_QUIET.has(screen);
}

/** Was der Begleiter auf einem Bildschirm zeigt; null = er schweigt (Licht bleibt im Baum). */
export function companionFor(screen: Screen, enabled: boolean): CompanionCue | null {
  if (!enabled || COMPANION_NEVER.has(screen)) return null;
  return CUES[screen] ?? null;
}

