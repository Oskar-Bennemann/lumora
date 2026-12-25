---
id: inf-regex
fach: inf
titel: Reguläre Sprachen und reguläre Ausdrücke
kurz: Mit kurzen Mustern Texte durchsuchen, Eingaben prüfen und verstehen, welche Sprachen sich so beschreiben lassen.
minuten: 45
folge: 30
tags: Regex, regulärer Ausdruck, formale Sprache, Alphabet, Syntax, Semantik, Quantor, Zeichenklasse, Validierung, Suchen und Ersetzen, Grammatik
quellen: lp-inf, mdn-regex, python
lehrplan: Klasse 10, Lernbereich 2: Sprachen. Reguläre Sprachen, Syntax und Semantik, reguläre Ausdrücke (verbindlich)
geprueft: 25.12.2026
---
# Suchen, ohne den genauen Text zu kennen
Du willst in einem langen Dokument alle Uhrzeiten finden. Die normale Suche hilft nicht, denn du kennst die Uhrzeiten ja nicht. Du kennst nur ihre **Form**: zwei Ziffern, ein Doppelpunkt, zwei Ziffern. Genau solche Formen beschreibt man mit **regulären Ausdrücken**, kurz **Regex** (englisch *regular expressions*).

Webformulare prüfen damit Postleitzahlen, Texteditoren ersetzen damit Datumsformate in Tausenden Zeilen, und Programmiersprachen zerlegen so ihren Quelltext.

Am Ende kannst du …

- Alphabet, Wort und formale Sprache erklären und Syntax von Semantik unterscheiden,
- reguläre Ausdrücke lesen und selbst entwickeln,
- sie zum Suchen, Ersetzen und Prüfen von Daten einsetzen,
- Grenzen nennen, etwa bei beliebig tief verschachtelten Klammern,
- eine einfache reguläre Grammatik deuten.

# Was eine formale Sprache ist
Natürliche Sprachen wie Deutsch sind mehrdeutig und verändern sich. Computer brauchen Sprachen mit festen Regeln, sogenannte **formale Sprachen**. Drei Begriffe reichen für den Anfang:

- Ein **Alphabet** ist eine endliche Menge erlaubter Zeichen, zum Beispiel {0, 1}.
- Ein **Wort** ist eine endliche Folge solcher Zeichen, zum Beispiel 0110. Auch das **leere Wort** ohne Zeichen gehört dazu.
- Eine **formale Sprache** ist eine Menge von Wörtern über einem Alphabet.

Ein Beispiel ist die Sprache aller Wörter über {0, 1}, die mit 1 enden: 1, 01, 11, 001 und so weiter. Sie hat unendlich viele Wörter. Aufzählen kann man sie nicht, beschreiben schon.

Eine Sprache heißt **regulär**, wenn man sie mit diesen drei Mitteln aus einzelnen Zeichen aufbauen kann:

| Mittel | Bedeutung | Muster | beschriebene Wörter |
|---|---|---|---|
| Verkettung | nacheinander | `ab` | ab |
| Auswahl | entweder oder | siehe unten | a, b |
| Wiederholung | beliebig oft, auch keinmal | `a*` | leeres Wort, a, aa, aaa, … |

Für die Auswahl steht ein senkrechter Strich: `a|b` bedeutet „a oder b“. Mit Klammern fasst man zusammen. Alle Wörter aus Nullen und Einsen, die mit 1 enden, beschreibt `(0|1)*1`: beliebig viele Zeichen, dann eine 1.

:::merke Syntax und Semantik bei Regex
Die Syntax legt fest, wie ein regulärer Ausdruck aufgebaut sein darf. Seine Semantik ist die Menge aller Wörter, auf die er passt.
:::

`(ab` ist syntaktisch falsch, weil eine Klammer fehlt. `aa*` und `a+` sind dagegen verschieden geschrieben, haben aber dieselbe Bedeutung: mindestens ein a.

# Die wichtigsten Zeichen
In der Praxis kommen Abkürzungen hinzu, die das Schreiben erleichtern.

**Ein Zeichen beschreiben:**

| Muster | passt auf |
|---|---|
| `.` | ein beliebiges Zeichen (außer Zeilenumbruch) |
| `[abc]` | genau eines der Zeichen a, b, c |
| `[a-z]` | ein Kleinbuchstabe von a bis z, ohne ä, ö, ü, ß |
| `[^0-9]` | ein Zeichen, das keine Ziffer ist |
| `\d` | eine Ziffer |
| `\w` | ein Buchstabe, eine Ziffer oder ein Unterstrich |
| `\s` | ein Leerzeichen, Tabulator oder Zeilenumbruch |
| `\.` | ein echter Punkt |

**Wie oft?** Diese **Quantoren** beziehen sich auf das Zeichen oder die Klammer direkt davor:

| Quantor | Anzahl | Beispiel | passt auf |
|---|---|---|---|
| `*` | 0 oder mehr | `ab*` | a, ab, abb |
| `+` | 1 oder mehr | `ab+` | ab, abb |
| `?` | 0 oder 1 | `Tage?s` | Tags, Tages |
| `{3}` | genau 3 | `\d{3}` | 007 |
| `{2,4}` | 2 bis 4 | `\d{2,4}` | 12, 123, 1234 |

**Wo?** **Anker** prüfen eine Stelle, ohne ein Zeichen zu verbrauchen:

- `^` steht für den Anfang, `$` für das Ende des Textes.
- `\b` ist eine Wortgrenze, also der Übergang zwischen einem `\w`-Zeichen und etwas anderem.

Zeichen mit Sonderbedeutung wie `.`, `*`, `+`, `?`, `(` und `[` muss man mit einem **Backslash** `\` schützen, wenn man sie wörtlich meint. `3.5` passt nämlich auch auf „3x5“, erst `3\.5` meint den Punkt.

:::fehler Wildcard und Stern verwechselt
Bei der Dateisuche steht `*` oft allein für „irgendetwas“. In regulären Ausdrücken wiederholt der Stern nur das Zeichen davor. „Beliebiger Text“ heißt hier `.*`: ein beliebiges Zeichen, beliebig oft.
:::

# Muster ausprobieren
Im Modell siehst du sofort, welche Textstellen ein Muster findet. Bearbeite diese Aufträge mit dem vorgegebenen Text:

1. Die Schaltfläche „Postleitzahl“ setzt `\b\d{5}\b` ein. Lösche beide `\b`. Welcher Treffer kommt hinzu, und warum?
2. Wähle „Uhrzeit“. Warum wird 24:15 nicht gefunden? Gib dann das einfachere Muster `\d\d:\d\d` ein und vergleiche.
3. Schreibe ein Muster, das alle Wörter findet, die mit einem großen A, B, C oder D beginnen.

::vis regex

**Zu 1:** Es kommt `12345` hinzu, die ersten fünf Ziffern der Hausnummer 123456. Mit `\b` muss vor und nach den fünf Ziffern eine Wortgrenze liegen, und mitten in einer Zahl gibt es keine.

**Zu 2:** `([01]\d|2[0-3])` erlaubt für die Stunde 00 bis 19 oder 20 bis 23. Das einfache Muster findet drei Treffer und damit auch die ungültige Uhrzeit 24:15.

**Zu 3:** Möglich ist `\b[A-D]\w*`. Es findet Die, Dresden und Anmeldung.

:::beispiel Ein Muster schrittweise entwickeln
Gesucht ist ein Muster für ein Datum wie 03.10.2026.

1. **Beispiele sammeln:** 03.10.2026, 24.12.2025. Gegenbeispiele: 3.10.26, 45.10.2026.
2. **Grobe Form:** zwei Ziffern, Punkt, zwei Ziffern, Punkt, vier Ziffern: `\d{2}\.\d{2}\.\d{4}`
3. **Verfeinern:** Tage gehen von 01 bis 31, Monate von 01 bis 12:
   `(0[1-9]|[12]\d|3[01])\.(0[1-9]|1[0-2])\.\d{4}`
4. **Testen:** 45.10.2026 wird jetzt abgelehnt. 31.02.2026 passt immer noch, obwohl es diesen Tag nicht gibt.

Der Ausdruck prüft nur die Form. Ob ein Datum existiert, prüft man besser mit einer Funktion.
:::

# Reguläre Ausdrücke in Python
Das Modul `re` stellt die nötigen Funktionen bereit. Das `r` vor der Zeichenkette sorgt dafür, dass Python den Backslash nicht selbst deutet.

## Suchen
`re.findall` liefert alle Fundstellen als Liste:

```
import re

text = "Bus 07:45 oder 08:15, Rückfahrt 24:99"
print(re.findall(r"\d\d:\d\d", text))
print(re.findall(r"\b(?:[01]\d|2[0-3]):[0-5]\d\b", text))
```

Ausgabe:

```
['07:45', '08:15', '24:99']
['07:45', '08:15']
```

`(?:…)` ist eine Klammer, die nur zusammenfasst. Mit einer gewöhnlichen Klammer würde `findall` hier nur den Inhalt der Klammer zurückgeben, also die Stunden.

## Ersetzen
Was in runden Klammern steht, merkt sich das Programm als **Gruppe**. Beim Ersetzen greift man mit `\1`, `\2` und so weiter darauf zu. So wird aus einem internationalen Datum ein deutsches:

```
import re

text = "Abgabe 2026-10-05, Vortrag 2026-11-12"
print(re.sub(r"(\d{4})-(\d\d)-(\d\d)", r"\3.\2.\1", text))
```

Ausgabe:

```
Abgabe 05.10.2026, Vortrag 12.11.2026
```

## Daten validieren
**Validieren** heißt prüfen, ob eine Eingabe eine verlangte Form hat. Dafür muss das Muster auf den **ganzen** Text passen. `re.search` reicht nicht, denn es ist mit einer passenden Stelle zufrieden:

```
import re

muster = r"\d{5}"
for plz in ["01067", "1067", "010677"]:
    print(plz, bool(re.search(muster, plz)),
          bool(re.fullmatch(muster, plz)))
```

Ausgabe:

```
01067 True True
1067 False False
010677 True False
```

:::fehler Ganz oder teilweise?
Wer zum Prüfen nur sucht, lässt zu lange Eingaben durch. Zum Validieren nimmt man `re.fullmatch` oder setzt das Muster zwischen die Anker `^` und `$`.
:::

Validieren prüft nur die Form. `99999` hat die Form einer Postleitzahl, ob es sie gibt, weiß der Ausdruck nicht. Zu strenge Muster schaden ebenfalls: Lässt ein Namensfeld nur `[A-Za-z]+` zu, werden Müller, O’Neill und Anna-Lena abgewiesen.

:::info Gierig oder genügsam
Quantoren nehmen so viele Zeichen wie möglich, sie sind **gierig**. In `<b>eins</b>` passt `<.+>` auf den gesamten Text. Hängt man ein Fragezeichen an den Quantor, nimmt er so wenig wie möglich: `<.+?>` findet `<b>` und `</b>` einzeln.
:::

:::info Kleine Unterschiede zwischen Programmen
Die Grundzeichen sind fast überall gleich, Einzelheiten unterscheiden sich. In Python gehört ä zu `\w`, im Modell oben (es verwendet JavaScript) nicht. Dort findet `\w+` im Wort „Rückfragen“ zwei Teile: R und ckfragen. Teste ein Muster deshalb immer in der Umgebung, in der es laufen soll.
:::

# Reguläre Grammatiken und ihre Grenzen
Ein regulärer Ausdruck *beschreibt* die Form der Wörter. Eine **Grammatik** *erzeugt* sie mit Ersetzungsregeln. Sie besteht aus einem Startzeichen S, weiteren Hilfszeichen (große Buchstaben) und den Zeichen des Alphabets. Der Lehrplan sieht hier einen Ausblick vor.

:::beispiel Eine Grammatik für Wörter, die auf b enden
Regeln: S → aS, S → bS, S → b

Das Wort **aab** entsteht so:

S → aS → aaS → aab

Mit den ersten beiden Regeln baut man beliebig viele Zeichen a und b auf, die dritte setzt zum Schluss ein b und entfernt das Hilfszeichen. Die gleiche Sprache beschreibt der Ausdruck `(a|b)*b`.
:::

In einer **regulären Grammatik** steht links immer genau ein Hilfszeichen. Rechts steht ein Zeichen des Alphabets, dem höchstens ein Hilfszeichen folgt. Reguläre Grammatiken und reguläre Ausdrücke beschreiben genau dieselben Sprachen, nämlich die regulären. (Gehört das leere Wort dazu, braucht die Grammatik dafür eine Zusatzregel.)

## Was damit nicht geht
Bei der Prüfung, ob zu jeder öffnenden Klammer eine schließende gehört, müsste man beliebig weit zählen können. Ein regulärer Ausdruck hat kein Gedächtnis für beliebig große Zahlen. Schon die Sprache, deren Wörter aus einer Anzahl von a und danach genauso vielen b bestehen, also ab, aabb, aaabbb und so weiter, ist **nicht regulär**. `a+b+` passt zwar auf alle diese Wörter, aber auch auf aab.

Deshalb lassen sich Rechenausdrücke, Programme und verschachtelte [HTML-Dokumente](#/lektion/inf-auszeichnung) mit regulären Ausdrücken allein nicht vollständig prüfen. Dafür gibt es stärkere Grammatiken.

:::merke Grenze regulärer Sprachen
Reguläre Ausdrücke können keine beliebig tiefen Verschachtelungen prüfen, weil sie nicht unbegrenzt zählen können.
:::

:::vertiefung Automaten
Zu jeder regulären Sprache gibt es einen **endlichen Automaten**. Er liest ein Wort Zeichen für Zeichen und wechselt dabei zwischen endlich vielen Zuständen. Endet er in einem erlaubten Zustand, gehört das Wort zur Sprache. Weil es nur endlich viele Zustände gibt, kann er sich auch nur endlich viel merken.
:::

# Das Wichtigste
:::begriffe
Alphabet :: endliche Menge von Zeichen
Wort :: endliche Folge von Zeichen eines Alphabets
Formale Sprache :: Menge von Wörtern über einem Alphabet
Reguläre Sprache :: Sprache, die sich durch Verkettung, Auswahl und Wiederholung beschreiben lässt
Regulärer Ausdruck :: Muster, das eine Menge von Zeichenketten beschreibt
Quantor :: gibt an, wie oft das vorhergehende Zeichen oder die Gruppe vorkommt
Anker :: prüft eine Stelle im Text, zum Beispiel Anfang, Ende oder Wortgrenze
Gruppe :: geklammerter Teil eines Musters, den man beim Ersetzen wiederverwenden kann
Validieren :: prüfen, ob Daten eine verlangte Form haben
Grammatik :: Ersetzungsregeln, mit denen sich die Wörter einer Sprache erzeugen lassen
:::

:::merke Suchen oder prüfen
Beim Suchen genügt eine passende Stelle. Beim Validieren muss das Muster auf die gesamte Eingabe passen.
:::

# Aufgaben
:::aufgabe Welche Wörter passen? | 1
Welche Zeichenketten passen vollständig auf das Muster `ab*c`?
@wahl
[x] `ac`
[x] `abbbc`
[ ] `ababc`
[ ] `abdc`
[x] `abc`
@hilfe Der Stern bezieht sich nur auf das b.
@loesung
Das Muster verlangt ein a, dann beliebig viele b (auch keines), dann ein c. Es passen `ac`, `abc` und `abbbc`.

`ababc` enthält ein zweites a, `abdc` ein d.
@fehler Damit sich „ab“ als Ganzes wiederholt, bräuchte man Klammern: `(ab)*c`.
:::

:::aufgabe Der ungeschützte Punkt | 1
Das Muster `1.5` soll nur die Kommazahl 1.5 finden. Welche Zeichenkette findet es fälschlich ebenfalls?
@wahl
( ) `15`
(x) `1x5`
( ) `1..5`
( ) `51`
@hilfe Wofür steht ein Punkt in einem regulären Ausdruck?
@loesung
Der Punkt steht für **genau ein** beliebiges Zeichen. Deshalb passt auch `1x5`. In `15` fehlt das mittlere Zeichen, in `1..5` ist eines zu viel. Richtig ist `1\.5`.
:::

:::aufgabe Treffer zählen | 2
Wie viele Treffer liefert `re.findall(r"\b\d{2}\b", text)` für diesen Text?

„Am 12. Mai kamen 7 Gäste, am 13. waren es 125, im Bus 42 saßen 30.“
@zahl 4 0
@hilfe Gesucht sind Zahlen mit genau zwei Ziffern, vor und nach denen eine Wortgrenze liegt.
@loesung
Es passen 12, 13, 42 und 30, also **4 Treffer**. Ein Punkt nach der Zahl ist kein `\w`-Zeichen, daher liegt dort eine Wortgrenze.

Die 7 hat nur eine Ziffer. In 125 sind zwar zwei Ziffern nebeneinander, aber dazwischen gibt es keine Wortgrenze.
:::

:::aufgabe Muster für Raumnummern | 2
Raumnummern bestehen aus einem Gebäude (A, B oder C), einem Bindestrich, einer Etage von 0 bis 4 und zwei weiteren Ziffern, zum Beispiel B-307. Entwickle ein Muster zum Validieren. Nenne zwei passende und drei unpassende Testfälle.
@hilfe Beschreibe die Stellen nacheinander. Welche Zeichenklassen brauchst du?
@loesung
**Muster:** `[ABC]-[0-4]\d{2}`

| Testfall | erwartet | Grund |
|---|---|---|
| `B-307` | passt | normaler Fall |
| `A-000` | passt | kleinster Wert |
| `D-101` | passt nicht | Gebäude D gibt es nicht |
| `B-507` | passt nicht | Etage 5 gibt es nicht |
| `B-3071` | passt nicht | eine Ziffer zu viel |

Der letzte Test wird nur abgelehnt, wenn das Muster auf den **ganzen** Text passen muss, also mit `re.fullmatch` oder mit `^` und `$`.
@fehler `[A-C]` ist gleichwertig. `(A-C)` passt dagegen nur auf den Text „A-C“.
:::

:::aufgabe Ersetzen mit Gruppen | 2
Eine Liste enthält Namen in der Form „Nachname, Vorname“. Mit `re.sub` soll daraus „Vorname Nachname“ werden. Gib Suchmuster und Ersetzung an und erkläre, was mit „Ünal, Mia“ passiert.
@hilfe Bilde für jeden Namen eine Gruppe. Umgekehrte Reihenfolge erreichst du in der Ersetzung.
@loesung
```
import re

namen = "Krause, Ben\nÜnal, Mia"
print(re.sub(r"(\w+), (\w+)", r"\2 \1", namen))
```

Ausgabe:

```
Ben Krause
Mia Ünal
```

Gruppe 1 ist der Nachname, Gruppe 2 der Vorname. In der Ersetzung stehen sie vertauscht.

„Ünal, Mia“ wird in Python richtig umgestellt, weil dort auch Ü zu `\w` gehört. In JavaScript würde `\w` das Ü nicht erfassen, dort bliebe es am Anfang stehen. Namen mit Bindestrich oder Leerzeichen erfasst das Muster nicht vollständig, dafür müsste man es erweitern.
:::

:::aufgabe Grammatik deuten | 3
Gegeben ist die Grammatik mit dem Startzeichen S:

S → 1A, A → 0A, A → 1A, A → 0

1. Leite das Wort 1010 ab.
2. Beschreibe die erzeugte Sprache in Worten.
3. Gib einen regulären Ausdruck für dieselbe Sprache an.
@hilfe Mit welchem Zeichen beginnt jedes Wort? Mit welcher Regel endet jede Ableitung?
@loesung
**1.** S → 1A → 10A → 101A → 1010

**2.** Jedes Wort beginnt mit 1, denn für S gibt es nur diese Regel. Jede Ableitung endet mit A → 0, also endet jedes Wort mit 0. Dazwischen dürfen beliebig viele Nullen und Einsen stehen. Das kürzeste Wort ist 10. Deutet man die Wörter als Dualzahlen ohne führende Null, sind es genau die positiven geraden Zahlen.

**3.** `1(0|1)*0`
@fehler `(0|1)*0` erlaubt auch Wörter, die mit 0 beginnen.
:::

:::aufgabe Prüfen im Webformular | 3
Ein Anmeldeformular prüft E-Mail-Adressen mit dem Muster `[a-z]+@[a-z]+\.de` und der Funktion `re.search`. Finde drei Probleme, belege jedes mit einem Beispiel und schlage Verbesserungen vor. Beurteile, ob ein perfektes Muster das Problem falscher Adressen lösen würde.
@hilfe Welche gültigen Adressen werden abgelehnt? Welche ungültigen Eingaben gehen durch?
@loesung
**Probleme:**

1. **Zu streng beim Ende:** `mia@schule.org` wird abgelehnt, weil nur `.de` erlaubt ist.
2. **Teiltreffer genügt:** `???mia@web.de!!!` wird angenommen, weil `re.search` eine passende Stelle findet.
3. **Zu wenige Zeichen erlaubt:** `mia.k2@web.de` ist eine gültige Form, wird aber abgelehnt, weil direkt vor dem @ eine Ziffer steht. Auch Punkte und Bindestriche sind nicht vorgesehen.

**Verbesserung:** `re.fullmatch` verwenden und mehr Zeichen zulassen, zum Beispiel `[\w.+-]+@[\w-]+(\.[\w-]+)+`.

**Beurteilung:** Auch das beste Muster prüft nur die Form. `gibtesnicht@web.de` sieht richtig aus, vielleicht gehört die Adresse aber niemandem oder einer fremden Person. Sicherheit bringt erst eine Bestätigungsmail mit einem Link. Das Muster sollte deshalb Tippfehler abfangen und im Zweifel eher großzügig sein.
:::
