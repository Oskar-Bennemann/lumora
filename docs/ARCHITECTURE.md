# Architektur

Vite, React und TypeScript, dazu three.js (3D) und KaTeX (Formeln). Kein UI-Framework, kein Server, keine externen Anfragen zur Laufzeit.

| Ordner | Aufgabe |
|---|---|
| `src/app` | Start, Navigation über Hash-Adressen, Darstellung, Service Worker |
| `src/design-system` | Farben und Maße (`tokens.css`), Bausteine, Symbole, Zahlenformat |
| `src/content` | Lektionen und Prüfungen als Markdown, Parser, Lehrplandaten, Quellen, Teil-A-Generatoren |
| `src/features` | Seiten: Start, Fächer, Lektion, BLF, Kalender, Suche, Mein Bereich, Einstellungen |
| `src/simulations` | reine Rechenfunktionen ohne Oberfläche, einzeln getestet |
| `src/visualizations` | Darstellung und Bedienung der Modelle, je Gruppe erst bei Bedarf geladen |
| `src/storage` | IndexedDB, Zustand im Speicher, Backup und Abgleich |

## Entscheidungen

- **Inhalt getrennt vom Code.** Lektionen sind Textdateien in einem kleinen, strengen Format ([CONTENT_FORMAT](CONTENT_FORMAT.md)). Der Parser bricht bei Fehlern ab, die Tests prüfen jede Datei. Eine neue Lektion braucht keinen neuen Code.
- **Kopfdaten beim Start, Text erst beim Öffnen.** Ein Vite-Plugin sammelt Titel, Dauer und Zuordnung in einem Modul. Die Suche lädt die Texte bei der ersten Eingabe.
- **Rechnen getrennt vom Zeichnen.** Die Modelle in `visualizations` rufen Funktionen aus `simulations` auf. So lassen sich die Formeln ohne Browser gegen bekannte Werte prüfen.
- **Speicher mit Zeitstempel.** Jeder Eintrag hat einen Schlüssel und eine Änderungszeit. Beim Import gewinnt je Eintrag die jüngere Änderung. Gelöschtes bleibt als Markierung erhalten, damit es nicht vom anderen Gerät zurückkommt.
- **Offline.** Der Build erzeugt `sw.js` mit einer Liste aller Dateien. Alles außer dem Audio wird beim ersten Besuch gespeichert. Safari fordert Audio in Teilstücken an, der Service Worker beantwortet das auch aus dem Speicher. Neue Versionen werden angezeigt und erst nach Antippen aktiviert.
- **Lesbare Zeichnungen auf kleinen Bildschirmen.** Diagramme passen ihr Koordinatensystem an die Breite an, Zeichnungen gleichen die Verkleinerung bei der Schrift aus (`Plot.tsx`).

## Erweitern

- **Klasse 11 und 12:** `subjects` um eine Klassenstufe ergänzen und Lektionen anlegen. Speicher und Format bleiben gleich.
- **Neues Modell:** Rechenfunktion in `simulations` mit Test, Komponente in `visualizations`, Eintrag in `VISUALS`. Der Browsertest bedient es dann automatisch.
- **Hörtexte:** `scripts/audio.py` erzeugt die Dateien mit dem freien Modell Kokoro-82M.

- **Gesprochene Erklärungen:** Text in `src/content/erklaert/<lektion>.txt` nach den Regeln in [ERKLAERTEXTE](ERKLAERTEXTE.md) ändern, dann `scripts/erklaert.py` ausführen. Es erneuert nur geänderte Aufnahmen.

## Grenzen

- Kein automatischer Abgleich zwischen Geräten. Das bräuchte einen Server oder einen Cloud-Dienst.
- iOS kann den Speicher von Webseiten löschen, die lange nicht benutzt werden. Für Apps auf dem Home-Bildschirm gilt das in der Regel nicht. Ein gelegentlicher Export ist trotzdem sinnvoll.

## Üben

`src/features/practice/` kommt ohne eigene Inhalte aus. Karteikarten entstehen aus den `:::begriffe`-Blöcken der Lektionen, gemischte Runden aus deren Aufgaben.

- `schedule.ts` berechnet den nächsten Termin einer Karte: gewusst etwa mal 2,2, unsicher etwa mal 1,2, nicht gewusst zurück auf einen Tag. Bei BLF-Lektionen liegt der Termin spätestens auf halbem Weg zur Prüfung.
- `select.ts` lässt Aufgaben weg, die ohne Text oder Modell der Lektion nicht lösbar sind.
- `activity.ts` zählt Übungen je Tag und Gerät, damit der Abgleich nichts überschreibt.

Die Ideen (verteiltes Wiederholen, gemischtes Üben, Aktivitätskalender) sind aus freien Lernprojekten bekannt. Code wurde nicht übernommen.

## Hören

`src/features/speech/player.ts` steuert zwei Arten von Ton über eine gemeinsame Leiste:

- **Erklärung:** fertige MP3-Datei je Lektion. Startzeiten der Absätze stehen in der JSON-Datei neben dem Text und kommen über das virtuelle Modul `virtual:erklaert` in die App. Die Adresse enthält eine Prüfsumme, geänderte Aufnahmen ersetzen so die gespeicherten. Die Stelle wird unter `hoer:<lektion>` gemerkt.
- **Seite vorlesen:** Sprachausgabe des Geräts (Web Speech API). Gelesen wird der sichtbare Text der Lektion ohne Aufgaben und Modelle, Formeln in Worten (`listenTex`). Jeder Satz ist eine eigene Äußerung. Pause bricht ab und setzt am selben Satz fort, weil das eingebaute Pausieren in Safari unzuverlässig ist. Englische Sätze bekommen eine englische Stimme.

Die Lektionen vorab als Audio zu speichern wäre möglich, würde aber etwa 30 Stunden Ton bedeuten.
