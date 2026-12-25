# Lektionen schreiben

Eine Lektion ist eine Datei `src/content/lessons/<fach>/<id>.md`, eine Probeprüfung `src/content/exams/<id>.md`. Der Dateiname ist die `id`. Vorbild für Aufbau, Ton und Tiefe: `src/content/lessons/bio/bio-dna.md`. Prüfen mit `npx vitest run tests/content.test.ts` (Filter: `LESSON=bio-dna npx vitest run tests/content.test.ts`).

## Kopf

```
---
id: bio-dna
fach: bio
titel: DNA und Replikation
kurz: Ein Satz, worum es geht.
minuten: 30
folge: 20
tags: Suchbegriff, noch einer
quellen: lp-bio, nhgri
blf: mathe
lehrplan: Klasse 10, Lernbereich 1: Genetik (verbindlich)
---
```

`blf` (deutsch, englisch, mathe) nur setzen, wenn der Stoff in der BLF vorkommen kann. `quellen` sind Schlüssel aus `src/content/sources.ts`. `minuten` ist die reine Bearbeitungszeit der Seite mit Lesen und Ausprobieren.

## Text

`# Abschnitt` beginnt einen Abschnitt (Lernfortschritt und Inhaltsverzeichnis), davor steht kein Text. `## Zwischenüberschrift`, Absätze, `- Liste`, `1. Liste`, `| Tabelle |`, `> Zitat`, `$$ abgesetzte Formel $$`, Codeblock mit drei Backticks. Im Text: `**fett**`, `*kursiv*`, `` `code` ``, `$x^2$`, `[Text](#/lektion/bio-meiose)` oder `[Text](https://…)`.

Dezimalkomma in Formeln als `{,}` (`$9{,}81$`), Einheiten mit `\,\mathrm{m/s^2}`. Chemische Formeln als `$\mathrm{H_2O}$`. Ein einzelnes `$` hat sonst keine Bedeutung, Prozent im Text normal schreiben, in Formeln `\%`.

## Bausteine

Jeder Baustein beginnt mit `:::name Titel` und endet mit einer Zeile, die nur `:::` enthält. **Bausteine lassen sich nicht verschachteln.** Innerhalb sind Absätze, Listen, Tabellen und Formeln erlaubt.

| Baustein | Zweck |
|---|---|
| `merke` | Merksatz, wird in „Merksätze“ gesammelt. Kurz, ohne Text drum herum verständlich |
| `formel` | Formel mit Bedeutung aller Größen und Gültigkeitsbedingung |
| `fehler` | typischer Fehler und warum er falsch ist |
| `alltag` | Anwendung oder Alltagsbeispiel |
| `beispiel` | durchgerechnetes oder ausformuliertes Beispiel |
| `info` | Hintergrund, der beim Verstehen hilft, aber nicht im Lehrplan steht |
| `vertiefung` | geht über den Lehrplan hinaus |
| `begriffe` | je Zeile `Begriff :: Definition` |
| `text` | Lesetext mit Zeilennummern, je Quellzeile eine Zeile (etwa 75 Zeichen) |
| `aufklappen` | zugeklappter Inhalt, zum Beispiel eine lange Herleitung oder ein Transkript |

`::vis id schluessel=wert` bindet ein Modell ein, `::audio datei.mp3 Titel` eine Datei aus `public/media`.

Modelle: dna, proteinsynthese, meiose, kreuzung, selektion, molekuel (`start=ethanol|ethansaeure|ester|glycin|ethen|pe`, `nur=ethanol,ethansaeure`), gleichgewicht, titration, ebene, bremsen, schwingung, resonanz, welle, interferenz, brechung, spalt, sonnensystem, hrd, linse, himmel, kepler, stammbaum, polymer, graph (`start=sin|exp|quad|lin|cub|inv|wurzel|ln`, `nur=…`), einheitskreis, dreieck, koerper (`start=zylinder|kegel|pyramide|kugel|prisma`), wuerfel, zinsen, zeitstrahl (`set=kalterkrieg|deutschland|mensch`), markt, enso, regex, algorithmus. Der Quelltext in `src/visualizations/` zeigt, was man wirklich einstellen kann. Der Text darf nur beschreiben, was es dort gibt.

## Aufgaben

```
:::aufgabe Titel | 2
Fragestellung, auch mit Tabellen und Formeln.
@zahl 9.81 0.05 m/s²
@hilfe Denkanstoß, der die Lösung nicht verrät.
@loesung
Vollständiger Lösungsweg mit Begründung.
@fehler Was oft falsch gemacht wird und warum.
:::
```

Schwierigkeit 1 bis 3, in Prüfungen folgt `| BE`. Antwortarten:

- `@zahl Wert Toleranz Einheit` mit Dezimal**punkt**. Die Einheit steht hinter dem Eingabefeld, die Frage muss sie nennen. Die Toleranz deckt sinnvolles Runden ab.
- `@text antwort|andere Schreibweise` nur für kurze, eindeutige Antworten. Groß- und Kleinschreibung, Leer- und Satzzeichen sind egal.
- `@wahl`, dann je Zeile `(x)` oder `( )` für genau eine, `[x]` oder `[ ]` für mehrere richtige Antworten.
- Keine Angabe: offene Aufgabe mit Textfeld, Musterlösung und Selbsteinschätzung.

## Aufbau einer Lektion

1. **Einstieg**: Worum geht es, warum ist es wichtig, wo begegnet es einem? Danach „Am Ende kannst du …“ mit drei bis fünf prüfbaren Zielen.
2. **Erklärung** in mehreren Abschnitten, anschaulich zuerst, dann präzise. Jeder Schritt sagt, warum er gilt (Ursache, dann Wirkung). Modelle dort einbinden, wo sie eine Frage beantworten, mit einem konkreten Beobachtungsauftrag davor.
3. **Anwendung** mit durchgerechneten oder ausformulierten Beispielen.
4. **Das Wichtigste**: Begriffe, Merksätze und Formeln zum Wiederholen.
5. **Aufgaben**: mindestens sechs, von leicht nach schwer, gemischte Antwortarten, mindestens zwei offene. Falsche Auswahlantworten entsprechen echten Fehlvorstellungen.

Vorwissen kurz wiederholen statt voraussetzen. Umfang: etwa 1200 bis 2500 Wörter, so lang wie der Stoff es braucht.

## Sprache

- Du-Form, klare Sätze, Fachbegriffe beim ersten Auftreten **fett** und erklärt. Kein Füllstoff, kein Lob, kein „Stell dir vor“ in Serie, keine rhetorischen Fragen als Übergang.
- Deutsche Anführungszeichen „…“. Gedankenstriche sparsam. Keine Emojis.
- Zahlen im Text mit Komma und Leerzeichen vor der Einheit: 9,81 m/s².
- Abschnittstitel sagen, was drinsteht („Warum die Stränge gegenläufig sind“ statt „Details“).

## Richtigkeit

- Nur behaupten, was fachlich gesichert ist. Unsichere Zahlen weglassen oder als ungefähr kennzeichnen.
- Stoff außerhalb des Lehrplans mit `info` oder `vertiefung` kennzeichnen.
- Jede Rechnung vor dem Speichern mit Python oder Node nachrechnen.
- Texte aus Schulbüchern, Prüfungen und geschützten Werken nicht übernehmen. Lesetexte selbst schreiben oder gemeinfreie Werke (Autor seit mehr als 70 Jahren tot) kurz und genau zitieren. Übersetzungen selbst anfertigen. Zitate, die nicht sicher im Wortlaut bekannt sind, nicht als Zitat ausgeben.
