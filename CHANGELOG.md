# Changelog

Alle Inhalte sind weiterhin **Entwurf – nicht fachlich geprüft**. Versionsnummern nach [SemVer](https://semver.org/lang/de/); vor 1.0 kann sich alles ändern.

## [Unveröffentlicht]

### Neu
- **Reise als kleine Geschichte:** Das Baumlicht nimmt dich in fünf Kapiteln über die Insel mit (Insel, gläserne Brücke, Stadt, Kristallbaum, Verweilen), nach einem Text des Projektinhabers. Jedes Kapitel hat ein paar kurze Sätze, auf Wunsch „Erzähl mir mehr“, und vier Kapitel eine freiwillige kleine Übung: langsam ausatmen, auf der Brücke in ein leeres Buch schreiben (nichts wird gespeichert), in der Stadt 5 Dinge im echten Raum sehen und 3 Geräusche hören, am Baum spüren, wo der Körper aufliegt. Am Ende geht es zur Frage „Was ist gerade da?“ oder direkt zum kurzen Halt. Überspringen und Hilfe sind jederzeit da. Bewusst ohne Leere, Abgrund und Verlust in den Bildern. Die Überschrift „Ein ruhiger Ort“ ist nur noch für Screenreader da, damit die Geschichte gleich beginnt.
- **Begrüßung:** Beim Öffnen sagt das Baumlicht zuerst „Hey …“ und „schön, dass du hier bist. Komm erst mal an.“, dann folgt „Hier darfst du sein.“. Einleitung, Zusatzsatz und die Knöpfe auf dem Start im Wortlaut des Projektinhabers. Ohne Tageszeit und ohne „willkommen zurück“, weil die App nicht speichert, ob jemand schon da war. Knöpfe und Hilfe-Link sind sofort bedienbar.

### Geändert
- **Texte als Gespräch:** 88 Textbausteine umgeschrieben, bevor die fachliche Prüfung beginnt. Ein Gedanke pro Sprechblase (Zeilenumbruch im Inhalt), Antwortknöpfe in eigenen Worten („Ja, ich komm mit“, „Ich zähle rückwärts“, „Okay, weiter“). Inhalt und fachliche Aussagen unverändert; Erklärungen zu Körpersignalen nur in Sätze geteilt, nicht umformuliert. Notrufnummern und Warnhinweise wortgleich.

### Neu
- **Der ganze Weg als Gespräch:** Mit eingeschaltetem Begleiter spricht das Baumlicht auf jedem Bildschirm, auch in Übungsschritten, auf Angst verstehen, Über, Darstellung, Hilfe und Dunkel. Auf Hilfe und Dunkel rahmt es nur: keine Einblendung, keine Verzögerung, kein Zusatzsatz, Notrufnummern sofort sichtbar.
- **Innerer Anker im kurzen Halt:** ein freiwilliges kleines Gespräch („nimm dir etwas für unterwegs mit“) mit drei Schritten: Augen schließen oder auf einen Punkt schauen, das Licht vorstellen, einmal länger aus- als einatmen. Am Ende gibt das Licht die Wirkung an die Person zurück („Das Ausatmen hast du gemacht, nicht ich“). Ablehnen ist ein Tipp.

### Geändert
- **Baumlicht als Gespräch:** Mit eingeschaltetem Begleiter wird jeder geführte Bildschirm zu einem kurzen Gespräch. Das Licht ist größer, spricht Überschrift und Einleitung als Sprechblasen links, die Knöpfe stehen als Antworten zum Antippen rechts. Nach „Was ist gerade da?“ erscheint die eigene Antwort als Sprechblase, das Licht erkennt an und fragt nach dem nächsten Schritt. Keine freie Eingabe, keine KI, alle Sätze vorgegeben. Hilfe, Dunkel, Angst verstehen, Über und Darstellung bleiben ruhige Seiten ohne Gespräch. Mit „Begleiter: Aus“ gilt der bisherige Aufbau.

### Neu
- **Begleiter „Baumlicht“:** ein kleines Licht ohne Gesicht, das sich vom Kristallbaum löst. Auf Start, Sortieren, Im Raum ankommen und Gedanken prüfen zeigt es höchstens einen kurzen Satz, in der Atemhilfe liegt es in der Mitte des Kreises und wächst mit, im kurzen Halt kehrt es in den Baum zurück. Kein Lob, keine Punkte. Auf Hilfe- und Dunkel-Bildschirm erscheint es nie. Standardmäßig an, abschaltbar unter „Darstellung › Begleiter“; bei reduzierter Bewegung steht es still. Vor dem Ausrollen ist ein kleiner Nutzertest geplant.

### Geändert
- **Neues Szenenbild:** ein gemaltes Bild (schwebende Insel auf einer Wolke, kleine Stadt, Kristallbaum) ersetzt die sechs SVG-Ebenen. Pro Station kann später ein eigenes Bild folgen (`src/assets/scene/stageN.webp`); bis dahin gilt das erste überall. Die Szene rückt weiter mit jeder Station näher, das Licht im Baum atmet, Lichter steigen auf. Bei reduzierter Bewegung steht alles still.
- **Nur noch ein dunkles Farbschema.** Das helle Schema (Catppuccin Latte) und die Auswahl „Farben“ in der Darstellung sind entfernt. Eine früher gespeicherte Farbwahl wird ignoriert.

## [0.3.0] – 2026-11-30

### Umbau: ein ruhiger Ort
- **Die Reise:** „Komm mit“ führt in vier Stationen zu einem ruhigen Ort (Insel, Brücke aus Glas, stille Stadt, Kristallbaum) und endet bei „Was ist gerade da?“. Inspiriert von einem Text des Projektinhabers, ohne Bilder von Leere und Schrecken.
- **Eigene Grafiken für die Szene:** Insel, Stadt, Kristallbaum, Licht in den Rissen, Brücke mit Büchern und Himmel als einzelne Ebenen des Projektinhabers, je in einer dunklen und einer hellen Fassung. Die Dateien werden zur Build-Zeit eingebunden (`src/assets/scene/`) und laufen offline mit. Das Licht im Baum atmet langsam, Nebelbänder ziehen kaum merklich.
- **Animierte Szene** im Hintergrund: schwebt sanft, Sterne schimmern langsam, Lichter steigen vom Baum auf. Sie rückt mit dem Fortschritt näher, nach einer Übung leuchtet der Baum am wärmsten. Alles langsam, ohne Blinken, abschaltbar über „Bewegung“.
- **Startseite „Hier darfst du sein.“** mit der Frage „Was ist gerade da?“. Sicherheitsfrage, Angst-Skala und Bedarfsauswahl entfallen.
- **Sortieren:** jede Antwort wird anerkannt und bekommt zwei kleine nächste Schritte.
- **Suizidgedanken** als eigene, ruhige Auswahl mit TelefonSeelsorge und 112.
- **Hilfe-Seite** statt Notfall-Leiste: Notfall sichtbar, Reden, Schreiben und regionale Dienste aufklappbar. Erreichbar über einen leisen Link „Hilfe“ oben.
- **Design:** tieferes Dunkel, Mauve statt Teal, leiser violetter Schimmer, weichere Formen, sanftes Einblenden. Entwurfshinweis schmal statt Warnblock.
- Nach jeder Übung ein **kurzer Halt** ohne Skala.

### Neu
- **Schnellzugang auf der Startseite:** Ablenken, Im Raum ankommen, Sanfte Atemhilfe, Körpersignale verstehen und Ein einfacher Schritt direkt nutzbar, ohne Sicherheitsfrage und Einschätzung. Am Ende zurück zur Startseite.
- **Neue Übung „Ablenken“** mit vier Varianten: Rückwärts zählen, ABC-Spiel, Farben suchen, Ein vertrauter Weg. Auch im Ablauf und unter „In Ruhe üben“.

- **Hilfe-Seite: „Wenn Sprechen gerade schwerfällt“:** Notruf-App nora (vorher einrichten), krisenchat für unter 25, TelefonSeelsorge per Mail und Chat.
- **Hilfe-Seite: „Während du wartest“:** kurze Übungen nach einem Anruf, ganz unten.
- **Kurzer Abschluss im Schnellzugang:** keine Skala, aber „Es ist schlimmer geworden“ zeigt den Weg zur Hilfe.
- **„Vorbereitet sein“** unter „Angst verstehen“: Übung aussuchen, App auf den Startbildschirm, nora einrichten, Vertrauensperson vorher informieren.
- Bildschirm bleibt während Übungen an (Wake Lock), Browserleiste passt sich dem hellen Farbschema an.

### Geändert
- Brustschmerz: klarer, wann eine ärztliche Einordnung gilt (Beschwerden wie sonst) und wann trotzdem die 112 (stärker oder anders).
- Übungsnamen überall einheitlich.
- **Lizenz:** Code unter MIT (`LICENSE`), Inhalte, Dokumentation und Grafiken unter CC BY 4.0 (`LICENSE-CONTENT`). Bis 0.2.0 galt CC0 1.0; für diese Fassungen bleibt es dabei.

### Technik
- Abhängigkeiten aktualisiert: GitHub Actions, Playwright 1.65, Svelte 5.59, Vite 8.3, Vitest 5.1. TypeScript bleibt bei 6, bis svelte-check Version 7 unterstützt.

## [0.2.0] – 2026-11-04

### Neu
- **Körpersignale verstehen** (Akutphase): Signale auswählen, einzeln erklärt, nach jedem Signal die Frage, ob die Angst nachlässt. Brustschmerz immer zuerst mit 112-Hinweis vor der Erklärung. Warnzeichen ohne Krankheitsnamen, nur ein Durchgang pro Attacke.
- Körpersignal **Rauschen oder Druck in den Ohren** (schwache Datenlage, markiert).
- Körpersignale auch im Lernbereich, mit ausführlicheren Hinweisen.
- **Grounding-Varianten** „Wo bin ich?“ (Orientierung) und „Ein Gegenstand“.
- **Psychiatrische Krisendienste** auf der Hilfe-Seite: Bayern, Berlin, Suche für andere Regionen.
- **In Ruhe üben:** alle Übungen aus „Angst verstehen“ heraus, ohne Einschätzung vorher und nachher.
- **Darstellung anpassen:** Schriftgröße, Zeilenabstand, Bewegung, Farben (Catppuccin Mocha und Latte). Einzige lokal gespeicherte Angabe; bei Standardwerten wird nichts gespeichert.
- Hinweis auf neue Versionen, nur auf der Startseite; Updates werden nie während einer Übung aktiviert.
- Versionsnummer unter „Über diese App“.

### Geändert
- Hilfe-Knopf ruhig und neutral statt rot.
- Quelle zu Atmung und Brustschmerz korrigiert: Nardi, Freire & Zin (2009) statt einer falsch zugeordneten Studie.

### Technik
- Dependabot für npm und GitHub Actions.
- CI testet zusätzlich den Build unter dem GitHub-Pages-Unterpfad, inklusive Offline.

## [0.1.0] – 2026-11-04

- Erster Entwurf: Sicherheitsfrage, Angst-Skala, Übungen (Gedanken prüfen, Grounding, einfache Schritte, Atemhilfe), Abschluss, Lernbereich, Notrufnummern, offline-fähig, Prüfliste für das Fachreview.
