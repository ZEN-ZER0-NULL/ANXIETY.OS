// Der Begleiter (das Baumlicht): ein kleines Licht ohne Gesicht, das sich vom Kristallbaum löst.
// Reine Ablauflogik ohne Browser-Abhängigkeiten – unit-getestet.
//
// Regeln aus dem Begleiter-Konzept (30.11.2026):
// - das Licht spricht Überschrift und Einleitung als Sprechblasen, die Knöpfe sind die Antworten;
// - höchstens ein zusätzlicher kurzer Satz pro Bildschirm, und nur dort, wo er eine Entscheidung leichter macht;
// - kein Lob, keine Punkte, keine Fragen nach dem Befinden;
// - auf Hilfe- und Dunkel-Bildschirm rahmt er nur: keine Verzögerung, kein Zusatzsatz, Nummern sofort sichtbar;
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

/**
 * Hilfe und Dunkel: Das Licht rahmt das Gespräch, verzögert aber nichts. Sprechblasen erscheinen
 * sofort ohne Animation, kein Zusatzsatz, Notrufnummern bleiben ohne Klickpfad sichtbar.
 */
export const COMPANION_URGENT: ReadonlySet<Screen> = new Set(['emergency', 'dark']);

/**
 * Der ganze Weg durch die App ist ein Gespräch mit dem Baumlicht (Entscheidung Projektinhaber,
 * 30.11.2026): Das Licht sagt Überschrift und Einleitung als Sprechblasen, die Knöpfe sind die
 * Antworten zum Antippen. Keine freie Eingabe, keine KI, alles vorgegeben. Aus: klassischer Aufbau.
 */
export function talks(_screen: Screen, enabled: boolean): boolean {
  return enabled;
}

/** Was der Begleiter auf einem Bildschirm zeigt; null = er schweigt (Licht bleibt im Baum). */
export function companionFor(screen: Screen, enabled: boolean): CompanionCue | null {
  if (!enabled || COMPANION_URGENT.has(screen)) return null;
  return CUES[screen] ?? null;
}

