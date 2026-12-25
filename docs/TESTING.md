# Tests

| Befehl | Prüft |
|---|---|
| `npm test` | Rechenfunktionen gegen bekannte Werte und Erhaltungssätze, Zahleneingabe, Parser, Speicher und Abgleich, Termine und Lernplan, Teil-A-Generatoren, dazu jede Lektion und Prüfung: Kopfdaten, Quellen, Verweise, Formeln, Tabellen, Antworten |
| `npm run e2e` | die fertige App im Browser (`tests/e2e/run.mjs`) |

Teile des Browsertests einzeln: `node tests/e2e/run.mjs dist seiten` (oder `modelle`, `ablauf`, `pruefung`, `hoeren`, `offline`).

- **seiten:** jede Seite und Lektion auf iPhone, iPhone SE, iPhone quer, iPad hoch und iPad quer, zur Hälfte im Dunkelmodus. Kein Fehler in der Konsole, nichts ragt über den Rand, kein unverarbeiteter Quelltext.
- **modelle:** jeder Regler, Schalter und Knopf jedes Modells wird bedient. Die Anzeige muss reagieren und darf keine ungültigen Werte zeigen.
- **ablauf:** Aufgaben, Hinweis, Notiz, Favorit, Merksatz, Markierung, Neuladen, Suche, Export auf ein zweites Gerät, fehlerhafter Import, Dunkelmodus, Löschen, Kalender, Training, Karteikarten über zwei Tage, gemischte Runde.
- **pruefung:** jede Probeprüfung mit simulierter Uhr: Sperre von Teil A nach 25 Minuten, Neuladen, automatische Abgabe, Auswertung.
- **hoeren:** Vorlesen mit nachgebildeter Gerätestimme, Erklärungen abspielen, springen, Tempo, Weiterhören.
- **offline:** Server aus, danach Seiten, Modelle und Hörtexte aus dem Speicher.

## Letzter vollständiger Lauf (25.12.2026)

| Teil | Prüfungen | Fehler |
|---|---|---|
| `npm test` | 741 | 0 |
| seiten | 1390 | 0 |
| modelle und pruefung | 321 | 0 |
| ablauf | 39 | 0 |
| hoeren | 55 | 0 |
| offline | 12 | 0 |

Dazu einmalig axe-core (WCAG 2 A und AA) auf 25 Seiten, hell und dunkel: keine Verstöße. axe-core ist keine Abhängigkeit des Projekts.

Aus jeder der 82 Aufnahmen wurden zwei Ausschnitte per Spracherkennung (Whisper small) mit dem Text verglichen. Das ist eine Stichprobe, kein vollständiges Gegenhören.

## Nicht getestet

- Vorlesen mit den echten Stimmen von iPhone und iPad, Wiedergabe bei gesperrtem Bildschirm. Kein Mensch hat alle Aufnahmen vollständig angehört.
- Echte Geräte mit Safari. Der Test läuft in Chromium mit den Maßen von iPhone und iPad. Installation auf dem Home-Bildschirm, Teilen-Dialog, Tastatur und Tonwiedergabe unter iOS müssen einmal am Gerät ausprobiert werden.
- Bildschirmvorleser. Beschriftungen und Rollen sind gesetzt, aber nicht mit VoiceOver geprüft.
