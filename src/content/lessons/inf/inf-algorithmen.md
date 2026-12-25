---
id: inf-algorithmen
fach: inf
titel: Algorithmen in Python umsetzen
kurz: Datentypen, Bedingungen, Schleifen und Funktionen sicher verwenden und Programme gezielt testen.
minuten: 50
folge: 10
tags: Python, Datentyp, Variable, Zuweisung, Verzweigung, Schleife, Funktion, Unterprogramm, Bibliothek, Modul, Boolean, String, Fehlermeldung, Sortieren
quellen: lp-inf, python
lehrplan: Klasse 10, Lernbereich 1: Algorithmen. Grundstrukturen, Datentypen und Modularisierung (verbindlich)
geprueft: 25.12.2026
---
# Vom Ablauf zum Programm
Ein **Algorithmus** ist eine eindeutige, ausführbare Folge von Anweisungen, die ein Problem in endlich vielen Schritten löst. Aus Klasse 8 kennst du seine drei Grundstrukturen: **Sequenz** (nacheinander), **Verzweigung** (entweder oder) und **Schleife** (wiederholen). Vielleicht hast du sie damals mit Blöcken zusammengesetzt.

Jetzt schreibst du Programme als Text. Dafür gelten strenge Regeln:

- Die **Syntax** legt fest, welche Zeichenfolgen erlaubt sind. Ein fehlender Doppelpunkt ist ein Syntaxfehler, das Programm startet nicht.
- Die **Semantik** ist die Bedeutung. Ein Programm kann syntaktisch richtig sein und trotzdem etwas anderes tun, als du wolltest.

Der Lehrplan schreibt keine bestimmte Sprache vor. Diese Lektion verwendet Python. Die Ideen gelten auch in anderen Sprachen.

Am Ende kannst du …

- passende Datentypen wählen und umwandeln,
- Zuweisungen Schritt für Schritt nachvollziehen,
- Bedingungen mit `and`, `or` und `not` verknüpfen,
- Aufgaben mit Funktionen und Bibliotheken gliedern,
- Fehlermeldungen lesen und Programme mit Testfällen prüfen.

# Datentypen: was in einer Variablen steckt
Eine **Variable** ist ein Name für einen Wert im Speicher. Jeder Wert hat einen **Datentyp**. Er bestimmt, welche Operationen möglich sind und was sie bedeuten.

| Datentyp | Inhalt | Beispiele |
|---|---|---|
| `int` | ganze Zahl | `42`, `-7` |
| `float` | Kommazahl | `3.5`, `-0.25` |
| `str` | Zeichenkette (Text) | `"Leipzig"`, `"42"` |
| `bool` | Wahrheitswert | `True`, `False` |

Kommazahlen schreibt man mit Punkt, Zeichenketten mit Anführungszeichen. `42` und `"42"` sehen ähnlich aus, sind aber etwas Verschiedenes:

```
print(42 + 42)
print("42" + "42")
print(type(3.5))
```

Ausgabe:

```
84
4242
<class 'float'>
```

Bei Zahlen addiert `+`, bei Zeichenketten hängt es aneinander.

## Rechnen
| Zeichen | Bedeutung | Beispiel | Ergebnis |
|---|---|---|---|
| `/` | Division | `17 / 5` | `3.4` |
| `//` | ganzzahlige Division | `17 // 5` | `3` |
| `%` | Rest der Division | `17 % 5` | `2` |
| `**` | Potenz | `2 ** 5` | `32` |

Der Rest ist nützlicher, als er aussieht. Eine Zahl ist genau dann gerade, wenn beim Teilen durch 2 der Rest 0 bleibt.

:::beispiel Sekunden zerlegen
Wie viele Minuten und Sekunden sind 200 Sekunden? Die ganzzahlige Division liefert die vollen Minuten, der Rest die übrigen Sekunden.

```
sekunden = 200
minuten = sekunden // 60
rest = sekunden % 60
print(minuten, "min", rest, "s")
```

Ausgabe:

```
3 min 20 s
```
:::

## Typen umwandeln
`input()` liefert immer eine Zeichenkette, auch wenn jemand eine Zahl eintippt. Vor dem Rechnen muss man umwandeln:

```
eingabe = "17"          # so käme es von input()
alter = int(eingabe)
print(alter + 1)
print("Alter: " + str(alter))
```

Ausgabe:

```
18
Alter: 17
```

`int()` macht eine ganze Zahl, `float()` eine Kommazahl, `str()` eine Zeichenkette. Der Text hinter `#` ist ein **Kommentar**, Python ignoriert ihn.

:::vertiefung Warum 0.1 + 0.2 nicht genau 0.3 ist
Computer speichern Kommazahlen im Zweiersystem mit begrenzter Stellenzahl. 0,1 lässt sich so nur gerundet darstellen. Python zeigt für `0.1 + 0.2` den Wert `0.30000000000000004`. Deshalb vergleicht man Kommazahlen nicht mit `==`, sondern prüft, ob ihr Abstand klein genug ist.
:::

## Mit Zeichenketten arbeiten
Jedes Zeichen hat eine Nummer, den **Index**. Gezählt wird ab 0:

```
wort = "Informatik"
print(len(wort))
print(wort[0])
print(wort[2:6])
print(wort.upper())
print("form" in wort)
```

Ausgabe:

```
10
I
form
INFORMATIK
True
```

`len()` gibt die Länge zurück. `wort[2:6]` liefert die Zeichen mit den Indizes 2 bis 5, die obere Grenze gehört nicht mehr dazu. Deshalb hat das letzte Zeichen den Index `len(wort) - 1`.

# Zuweisung: das Gleichheitszeichen ist eine Anweisung
`x = x + 1` wäre in der Mathematik eine unlösbare Gleichung. In Python ist es ein Befehl: Berechne zuerst den Ausdruck **rechts** vom Zeichen und speichere das Ergebnis dann unter dem Namen **links**. Der alte Wert geht verloren.

Um Programme zu verstehen, führt man eine **Tracetabelle**. Man schreibt nach jeder Zeile auf, welche Werte die Variablen haben.

:::beispiel Zwei Werte tauschen
Dieser Versuch geht schief:

```
a = 3
b = 8
a = b
b = a
print(a, b)
```

Ausgabe:

```
8 8
```

| Zeile | a | b |
|---|---|---|
| `a = 3` | 3 | – |
| `b = 8` | 3 | 8 |
| `a = b` | 8 | 8 |
| `b = a` | 8 | 8 |

Nach der dritten Zeile ist die 3 verloren. Man braucht eine Hilfsvariable: `h = a`, dann `a = b`, dann `b = h`. Python erlaubt auch die Kurzform `a, b = b, a`.
:::

:::merke Zuweisung und Vergleich
`=` weist einen Wert zu. `==` vergleicht zwei Werte und liefert `True` oder `False`.
:::

# Bedingungen verknüpfen
Eine **Bedingung** ist ein Ausdruck, der wahr oder falsch ist. Zum Vergleichen dienen `==`, `!=` (ungleich), `<`, `<=`, `>` und `>=`. Mit **logischen Operatoren** kombiniert man mehrere Bedingungen:

| A | B | A `and` B | A `or` B | `not` A |
|---|---|---|---|---|
| True | True | True | True | False |
| True | False | False | True | False |
| False | True | False | True | True |
| False | False | False | False | True |

`and` verlangt, dass beide zutreffen. `or` verlangt mindestens eine, beide sind auch erlaubt. `not` kehrt um. Python wertet `not` zuerst aus, dann `and`, dann `or`. Klammern machen die Absicht deutlich.

Mit `if`, `elif` und `else` verzweigt man:

```
alter = 15
ausweis = True

if alter < 6:
    preis = 0
elif alter < 18 or ausweis:
    preis = 5
else:
    preis = 9
print(preis)
```

Ausgabe:

```
5
```

Python prüft von oben nach unten und führt nur den **ersten** zutreffenden Zweig aus. Welche Zeilen zu einem Zweig gehören, zeigt die **Einrückung** mit vier Leerzeichen. Sie ist Teil der Syntax und keine Verzierung.

:::fehler or falsch verkürzt
`if tag == "Sa" or "So":` ist immer wahr. Python liest das als `(tag == "Sa") or ("So")`, und eine nicht leere Zeichenkette gilt als wahr. Richtig ist:

```
tag = "Mo"
if tag == "Sa" or tag == "So":
    print("frei")
else:
    print("Schule")
```

Ausgabe:

```
Schule
```
:::

# Schleifen
Eine **for-Schleife** nimmt man, wenn vorher feststeht, wie oft oder worüber wiederholt wird. `range(1, 6)` liefert die Zahlen 1 bis 5, die obere Grenze ist wieder ausgeschlossen.

```
summe = 0
for i in range(1, 6):
    summe = summe + i
print(summe)
```

Ausgabe:

```
15
```

Eine **while-Schleife** läuft, solange eine Bedingung gilt. Sie passt, wenn die Zahl der Durchläufe vorher unbekannt ist:

```
guthaben = 1000
jahre = 0
while guthaben < 1200:
    guthaben = guthaben * 1.03
    jahre = jahre + 1
print(jahre, "Jahre")
```

Ausgabe:

```
7 Jahre
```

In der Schleife muss sich etwas ändern, das die Bedingung irgendwann falsch macht. Fehlt hier die Zeile mit der Verzinsung, entsteht eine **Endlosschleife**.

# Modularisierung: Funktionen und Bibliotheken
Ein langes Programm am Stück ist schwer zu lesen und zu prüfen. Man zerlegt die Aufgabe deshalb in Teile, die einzeln funktionieren. Das heißt **Modularisierung**. In Python schreibt man solche **Unterprogramme** als **Funktionen**:

```
def ist_schaltjahr(jahr):
    return (jahr % 4 == 0 and jahr % 100 != 0) or jahr % 400 == 0

print(ist_schaltjahr(2024))
print(ist_schaltjahr(1900))
print(ist_schaltjahr(2000))
```

Ausgabe:

```
True
False
True
```

- `jahr` ist der **Parameter**, ein Platzhalter für den Wert, den man beim Aufruf übergibt.
- `return` gibt das Ergebnis zurück und beendet die Funktion.
- Variablen, die in der Funktion entstehen, sind **lokal**. Außerhalb gibt es sie nicht.

Vier Vorteile sprechen für Funktionen: Man schreibt den Code nur einmal, kann ihn einzeln testen, im Team aufteilen und später an einer Stelle verbessern.

:::fehler print statt return
`print` zeigt einen Wert auf dem Bildschirm, `return` gibt ihn an das Programm zurück. Eine Funktion ohne `return` liefert `None`. Damit lässt sich nicht weiterrechnen.
:::

**Bibliotheken** (in Python Module) sind Sammlungen fertiger Funktionen. Mit `import` macht man sie verfügbar:

```
import math

def kreisflaeche(radius):
    return math.pi * radius ** 2

print(round(kreisflaeche(2.5), 2))
print(math.sqrt(144))
```

Ausgabe:

```
19.63
12.0
```

Man muss nicht wissen, wie `math.sqrt` rechnet. Es genügt zu wissen, was man übergibt und was man zurückbekommt. Diese Vereinbarung heißt **Schnittstelle**. Nützlich ist auch das Modul `random`: `random.randint(1, 6)` liefert eine zufällige ganze Zahl von 1 bis 6.

# Ein Verfahren Schritt für Schritt verfolgen
Beim Sortieren arbeiten Schleifen, Verzweigung, Vergleich und Tausch zusammen. Starte mit Bubblesort und der vorgegebenen Liste:

1. Gehe schrittweise vor. Welche Codezeile ist beim Vergleichen markiert, welche beim Tauschen?
2. Welche Zahl steht nach dem ersten Durchgang sicher an der richtigen Stelle?
3. Springe zum Ende und notiere Vergleiche und Vertauschungen. Wiederhole das mit Selectionsort.

::vis algorithmus

**Zu 2:** Nach dem ersten Durchgang steht die größte Zahl ganz rechts. Deshalb wird die innere Schleife bei jedem Durchgang um eins kürzer, im Code durch `- i`.

**Zu 3:** Für die Startliste 5, 2, 8, 1, 9, 3 brauchen beide Verfahren 15 Vergleiche. Bubblesort tauscht 7-mal, Selectionsort nur 3-mal. Zwei richtige Algorithmen können also verschieden viel Arbeit machen.

:::info Einordnung
Sortierverfahren nennt der Lehrplan als mögliches Thema der Komplexaufgabe. Hier dienen sie dazu, die Grundstrukturen im Zusammenspiel zu sehen.
:::

# Fehler finden und Programme testen
Es gibt drei Arten von Fehlern:

| Art | Merkmal | Beispiel |
|---|---|---|
| Syntaxfehler | Programm startet nicht | Doppelpunkt vergessen |
| Laufzeitfehler | Programm bricht während der Ausführung ab | Division durch 0 |
| logischer Fehler | Programm läuft, Ergebnis ist falsch | `<` statt `<=` |

Bei Laufzeitfehlern zeigt Python eine Meldung. Man liest sie von unten: Die letzte Zeile nennt die Fehlerart, darüber steht die Zeilennummer.

| Meldung | häufige Ursache |
|---|---|
| `SyntaxError` | Klammer, Anführungszeichen oder Doppelpunkt fehlt |
| `IndentationError` | falsche Einrückung |
| `NameError` | Variable vertippt oder noch nicht angelegt |
| `TypeError` | Typen passen nicht, zum Beispiel `"3" + 4` |
| `ValueError` | Wert nicht umwandelbar, zum Beispiel `int("drei")` |
| `IndexError` | Index außerhalb des Bereichs |

Logische Fehler meldet niemand. Man findet sie nur mit **Testfällen**, deren richtiges Ergebnis man vorher kennt. Wichtig sind typische Werte, **Grenzwerte** und Sonderfälle. Für „Eintritt frei unter 6 Jahren“ testet man also mindestens 5, 6 und 7.

:::merke Testen
Tests können Fehler zeigen, aber nicht beweisen, dass es keine gibt. Prüfe normale Werte, Grenzwerte und Sonderfälle.
:::

# Das Wichtigste
:::begriffe
Datentyp :: legt fest, welche Werte möglich sind und welche Operationen mit ihnen erlaubt sind
Zuweisung :: speichert den Wert des rechten Ausdrucks unter dem Namen auf der linken Seite
Bedingung :: Ausdruck, der wahr oder falsch ist
Logischer Operator :: verknüpft oder verneint Wahrheitswerte (and, or, not)
Funktion :: benanntes Unterprogramm mit Parametern und Rückgabewert
Parameter :: Platzhalter für einen Wert, der beim Aufruf übergeben wird
Modularisierung :: Zerlegen eines Programms in einzeln nutzbare und prüfbare Teile
Bibliothek :: Sammlung fertiger Funktionen, die man einbinden kann
Syntax :: Regeln, welche Zeichenfolgen in einer Sprache erlaubt sind
Semantik :: Bedeutung der erlaubten Zeichenfolgen
:::

:::merke Welche Schleife?
Steht die Zahl der Durchläufe fest, nimm `for`. Hängt das Ende von einer Bedingung ab, nimm `while`.
:::

# Aufgaben
:::aufgabe Typ erkennen | 1
Welchen Datentyp hat das Ergebnis von `7 > 3`?
@wahl
( ) `int`
( ) `str`
(x) `bool`
( ) `float`
@hilfe Welche Antworten sind auf die Frage „Ist 7 größer als 3?“ möglich?
@loesung
Ein Vergleich liefert `True` oder `False`, also einen Wahrheitswert vom Typ `bool`. Hier ist er `True`.
:::

:::aufgabe Rest und Division | 1
Welche Zahl gibt dieses Programm aus?

```
n = 47
print(n // 10 + n % 10)
```
@zahl 11 0
@hilfe Berechne zuerst die ganzzahlige Division und den Rest einzeln.
@loesung
`47 // 10` ist 4, `47 % 10` ist 7. Die Summe ist **11**. Das Programm berechnet die Quersumme einer zweistelligen Zahl.
@fehler Bei gewöhnlicher Division ergäbe sich 4,7. `//` schneidet den Teil hinter dem Komma ab.
:::

:::aufgabe Tracetabelle | 2
Welchen Wert hat `x` am Ende?

```
x = 2
for i in range(1, 4):
    x = x * 2 + i
print(x)
```
@zahl 27 0
@hilfe `i` nimmt die Werte 1, 2 und 3 an. Schreibe nach jedem Durchlauf den neuen Wert von `x` auf.
@loesung
| i | Rechnung | x |
|---|---|---|
| – | Start | 2 |
| 1 | $2 \cdot 2 + 1$ | 5 |
| 2 | $5 \cdot 2 + 2$ | 12 |
| 3 | $12 \cdot 2 + 3$ | 27 |

Am Ende ist `x` gleich **27**.
@fehler Wer `range(1, 4)` bis 4 laufen lässt, erhält 58. Die obere Grenze gehört nicht dazu.
:::

:::aufgabe Verknüpfte Bedingung | 2
Für welche Werte von `t` ist die Bedingung `t >= 18 and t < 25 or t == 0` wahr?
@wahl
[x] `t = 18`
[ ] `t = 25`
[x] `t = 0`
[ ] `t = 10`
[x] `t = 24`
@hilfe `and` bindet stärker als `or`. Setze gedanklich Klammern.
@loesung
Mit Klammern lautet die Bedingung `(t >= 18 and t < 25) or t == 0`. Sie ist wahr für Werte ab 18 und kleiner als 25 sowie für 0. Also bei 18, 24 und 0.

Bei 25 ist `t < 25` falsch, bei 10 ist `t >= 18` falsch, und beide sind nicht 0.
:::

:::aufgabe Fehler finden | 2
Dieses Programm soll den Durchschnitt zweier Noten ausgeben, bricht aber ab:

```
a = "2"
b = "3"
schnitt = (a + b) / 2
print(schnitt)
```

Erkläre die Ursache, nenne die Fehlerart und gib eine korrigierte Fassung an.
@hilfe Was ergibt `"2" + "3"`?
@loesung
`a` und `b` sind Zeichenketten, zum Beispiel weil sie aus `input()` stammen. `a + b` ergibt `"23"`. Eine Zeichenkette kann man nicht durch 2 teilen. Python meldet einen **TypeError**, also einen Laufzeitfehler.

Man wandelt vorher um:

```
a = int("2")
b = int("3")
schnitt = (a + b) / 2
print(schnitt)
```

Ausgabe:

```
2.5
```
@fehler Nur die Klammern zu ändern hilft nicht. Das Problem ist der Datentyp.
:::

:::aufgabe Passwort prüfen | 2
Schreibe eine Funktion `ist_ok(p)`. Sie soll genau dann `True` zurückgeben, wenn die Zeichenkette `p` mindestens 12 Zeichen lang ist und nicht das Wort „passwort“ enthält, egal ob groß oder klein geschrieben. Gib drei sinnvolle Testfälle an.
@hilfe `len(p)` liefert die Länge, `p.lower()` wandelt in Kleinbuchstaben um, `in` prüft auf Enthaltensein.
@loesung
```
def ist_ok(p):
    return len(p) >= 12 and "passwort" not in p.lower()

print(ist_ok("blaue-Ente-7"))
print(ist_ok("kurz"))
print(ist_ok("MeinPasswort2026"))
```

Ausgabe:

```
True
False
False
```

**Testfälle:** „blaue-Ente-7“ hat genau 12 Zeichen und prüft den Grenzwert. „kurz“ ist zu kurz. „MeinPasswort2026“ ist lang genug, enthält aber das verbotene Wort in anderer Schreibweise.

Der Vergleich liefert schon einen Wahrheitswert. Ein zusätzliches `if … return True else return False` ist möglich, aber überflüssig.
@fehler `>` statt `>=` lehnt Passwörter mit genau 12 Zeichen ab. Der erste Testfall deckt das auf.
:::

:::aufgabe Primzahltest | 3
Schreibe eine Funktion `ist_prim(n)`, die prüft, ob eine ganze Zahl `n` eine Primzahl ist. Verwende sie, um alle Primzahlen bis 20 auszugeben. Begründe, welche Testfälle du für besonders wichtig hältst.
@hilfe Eine Primzahl ist größer als 1 und hat zwischen 2 und n − 1 keinen Teiler. Wann darfst du in der Schleife schon abbrechen?
@loesung
```
def ist_prim(n):
    if n < 2:
        return False
    for t in range(2, n):
        if n % t == 0:
            return False
    return True

for zahl in range(1, 21):
    if ist_prim(zahl):
        print(zahl, end=" ")
print()
```

Ausgabe:

```
2 3 5 7 11 13 17 19
```

**Idee:** Sobald ein Teiler gefunden ist, steht das Ergebnis fest, und `return False` beendet die Funktion. Erst nach der ganzen Schleife ist sicher, dass es keinen Teiler gibt. Deshalb steht `return True` **außerhalb** der Schleife.

**Testfälle:** 0 und 1 (keine Primzahlen), 2 (kleinste und einzige gerade Primzahl, die Schleife läuft hier gar nicht), 9 (ungerade, aber keine Primzahl), 13 (Primzahl).

**Verbesserung:** Es genügt, Teiler bis zur Wurzel aus n zu prüfen, denn zu jedem größeren Teiler gehört ein kleinerer.
@fehler Steht `return True` in der Schleife, wird schon nach dem ersten Teiler entschieden. Dann gilt 9 fälschlich als Primzahl.
:::

:::aufgabe Zerlegen und begründen | 3
Ein Programm soll für eine Klasse Folgendes leisten: Punkte einlesen, aus Punkten Noten berechnen, den Durchschnitt bestimmen und alles ausgeben. Eine Schülerin schreibt 80 Zeilen ohne Funktionen. Schlage eine Gliederung in Funktionen mit Parametern und Rückgabewerten vor. Begründe an drei Punkten, warum sie besser ist.
@hilfe Welche Teilaufgabe braucht welche Daten und liefert welches Ergebnis?
@loesung
| Funktion | Parameter | Rückgabe |
|---|---|---|
| `lies_punkte()` | keine | Liste der Punktzahlen |
| `note(punkte, maximum)` | erreichte und mögliche Punkte | Note als ganze Zahl |
| `durchschnitt(noten)` | Liste der Noten | Kommazahl |
| `zeige(noten, schnitt)` | Noten und Durchschnitt | keine, gibt nur aus |

**Begründung:**

1. **Testbarkeit:** `note` lässt sich mit Grenzwerten prüfen, ohne jedes Mal alle Punkte einzugeben.
2. **Änderbarkeit:** Ändert sich der Bewertungsmaßstab, passt man nur `note` an.
3. **Wiederverwendung und Teamarbeit:** `durchschnitt` funktioniert auch für andere Listen. Ist die Schnittstelle vereinbart, können mehrere Personen gleichzeitig arbeiten.

Günstig ist außerdem, dass Rechnen und Ausgeben getrennt sind. So kann man später eine andere Oberfläche verwenden.
:::
