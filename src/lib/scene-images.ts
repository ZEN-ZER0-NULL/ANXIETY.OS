// Szenenbilder pro Station (src/assets/scene/stage<N>.webp), zur Build-Zeit eingebunden,
// damit sie im Offline-Cache landen. Fehlt das Bild einer Station, gilt das Bild davor,
// zuletzt stage0. Ein neues Stationsbild: Datei als stageN.webp ablegen, sonst nichts ändern.
import type { Stage } from './routes';

export const STAGES: readonly Stage[] = [0, 1, 2, 3, 4];

/** Seitenverhältnis der Bilder (Breite / Höhe). Alle Stationsbilder im selben Format liefern. */
export const ASPECT = 1080 / 1935;

const files = import.meta.glob('../assets/scene/stage*.webp', { query: '?url', import: 'default', eager: true }) as Record<
  string,
  string
>;

export function imageFor(stage: Stage, available: Record<string, string> = files): string {
  for (let s = stage; s >= 0; s--) {
    const url = available[`../assets/scene/stage${s}.webp`];
    if (url) return url;
  }
  throw new Error('Szenenbild fehlt: src/assets/scene/stage0.webp');
}

/** Verschiedene Bilder in Reihenfolge der Stationen (für Überblendung ohne Doppelungen). */
export function distinctImages(available: Record<string, string> = files): string[] {
  return [...new Set(STAGES.map((s) => imageFor(s, available)))];
}
