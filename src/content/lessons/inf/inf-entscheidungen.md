---
id: inf-entscheidungen
fach: inf
titel: Wenn Maschinen entscheiden
kurz: Wie autonome Fahrzeuge und Gesichtserkennung zu Entscheidungen kommen, warum sie sich irren und wer dafür verantwortlich ist.
minuten: 45
folge: 20
tags: autonomes Fahren, Gesichtserkennung, Wahlcomputer, künstliche Intelligenz, Schwellenwert, Falscherkennung, Trainingsdaten, Verzerrung, Verantwortung, Datenschutz
quellen: lp-inf, python
lehrplan: Klasse 10, Lernbereich 1: Algorithmen. Kenntnisse zu Algorithmen auf maschinelle Entscheidungsprozesse übertragen (verbindlich; autonomes Fahren, Gesichtserkennung und Wahlcomputer sind Beispiele)
geprueft: 25.12.2026
---
# Eine Bremsung ohne Fahrer
Ein Kind läuft auf die Straße. Ein automatisch fahrendes Auto muss in Sekundenbruchteilen entscheiden, ob es bremst. Es „sieht“ kein Kind, sondern Messwerte. Aus ihnen berechnet ein Programm eine Entscheidung.

Hinter solchen Systemen stehen dieselben Grundstrukturen, die du aus der Lektion [Algorithmen](#/lektion/inf-algorithmen) kennst: Werte vergleichen, verzweigen, wiederholen. Neu ist, dass die Eingaben unsicher sind und Fehler Menschen treffen.

Am Ende kannst du …

- maschinelle Entscheidungen in Eingabe, Verarbeitung und Ausgabe zerlegen,
- regelbasierte und gelernte Verfahren unterscheiden,
- die Wirkung eines Schwellenwerts erklären und Fehlerarten zählen,
- begründen, warum auch ein sehr genaues System viele Fehlalarme liefern kann,
- autonomes Fahren, Gesichtserkennung und Wahlcomputer kriteriengeleitet bewerten.

# Wie eine Maschine zu einer Entscheidung kommt
Automatische Entscheidungen folgen einem gemeinsamen Muster:

1. **Erfassen:** Sensoren oder Eingaben liefern Daten.
2. **Deuten:** Das Programm bestimmt, was die Daten bedeuten, etwa „Hindernis, 18 m entfernt“.
3. **Entscheiden:** Eine Regel oder ein Modell wählt eine Handlung.
4. **Ausführen:** Aktoren wie Bremse oder Tür setzen sie um. Danach beginnt der Kreislauf von vorn.

Es gibt zwei Wege, wie der Zusammenhang zwischen Daten und Entscheidung ins Programm kommt:

| | regelbasiert | maschinell gelernt |
|---|---|---|
| Woher stammt das Verhalten? | Menschen schreiben Regeln auf | ein Verfahren passt ein Modell an Beispieldaten an |
| Nachvollziehbarkeit | gut, jede Regel ist lesbar | oft gering, das Modell besteht aus sehr vielen Zahlen |
| geeignet für | klare Vorgaben, etwa Tarife | schwer beschreibbare Muster, etwa Bilder |
| typische Fehlerquelle | vergessener Fall | ungeeignete oder einseitige Beispieldaten |

Viele Systeme kombinieren beides. Ein gelerntes Modell erkennt den Fußgänger im Bild, eine feste Regel legt fest, wann gebremst wird.

:::merke Zwei Arten zu entscheiden
Regelbasierte Systeme wenden Regeln an, die Menschen formuliert haben. Lernende Systeme leiten ihr Verhalten aus Beispieldaten ab.
:::

# Beispiel 1: Automatisch fahren
Autonome Fahrzeuge verwenden mehrere Arten von Sensoren, weil jede ihre Schwächen hat:

| Sensor | Stärke | Schwäche |
|---|---|---|
| Kamera | erkennt Farben, Schilder, Formen | Dunkelheit, Gegenlicht, Nebel |
| Radar | misst Abstand und Geschwindigkeit, auch bei Nebel | grobe Umrisse |
| Lidar (Laser) | genaues räumliches Bild | teuer, durch starken Regen oder Nebel gestört |

Eine einfache Bremsregel lässt sich direkt programmieren. Entscheidend ist die **Zeit bis zum Aufprall**: Abstand geteilt durch die Geschwindigkeit, mit der man sich nähert.

```
def entscheide(abstand_m, annaeherung_ms, sicher):
    if annaeherung_ms <= 0:
        return "weiterfahren"
    zeit = abstand_m / annaeherung_ms
    if zeit < 1.5 and sicher >= 0.6:
        return "Notbremsung"
    elif zeit < 3:
        return "warnen"
    else:
        return "weiterfahren"

print(entscheide(18, 13.9, 0.95))
print(entscheide(18, 13.9, 0.40))
print(entscheide(60, 13.9, 0.95))
```

Ausgabe:

```
Notbremsung
warnen
weiterfahren
```

Der Wert `sicher` zwischen 0 und 1 gibt an, wie stark das Erkennungsmodell davon ausgeht, dass wirklich ein Hindernis da ist. Ist er niedrig, wird nur gewarnt. Die Zahlen 1.5, 3 und 0.6 sind **Schwellenwerte**. Sie ergeben sich nicht aus der Informatik, sondern sind Entscheidungen von Menschen: Verlangt man statt 0.6 nur 0.3, bremst das Auto häufiger ohne Grund. Verlangt man 0.95, reagiert es auf manche echte Gefahr nicht. (Das Beispiel ist stark vereinfacht, die Werte sind erfunden.)

## Wer fährt?
Man unterscheidet sechs Stufen:

| Stufe | Bezeichnung | Rolle des Menschen |
|---|---|---|
| 0 | keine Automatisierung | fährt selbst |
| 1 | assistiert | fährt, eine Hilfe lenkt oder regelt das Tempo |
| 2 | teilautomatisiert | muss ständig überwachen |
| 3 | hochautomatisiert | darf sich abwenden, muss auf Aufforderung übernehmen |
| 4 | vollautomatisiert | wird in festgelegten Gebieten nicht gebraucht |
| 5 | autonom | wird nirgends gebraucht |

In Deutschland erlaubt das Straßenverkehrsgesetz unter bestimmten Bedingungen Fahrzeuge der Stufe 3 und seit 2021 auch der Stufe 4 in genehmigten Betriebsbereichen. Eine **technische Aufsicht** muss dort eingreifen können.

Zwischen Stufe 2 und 3 liegt der entscheidende Unterschied: Ab Stufe 3 trägt nicht mehr durchgehend der Mensch die Fahraufgabe. Gerade die Übergabe ist heikel, denn wer längere Zeit nicht fährt, braucht einige Sekunden, um die Lage zu erfassen.

:::fehler „Das Auto entscheidet moralisch“
In Diskussionen geht es oft um die Frage, wen ein Auto in einer ausweglosen Lage verschonen soll. Das Programm hat jedoch keine eigene Moral. Es befolgt Vorgaben und Muster, die Menschen festgelegt oder ausgewählt haben. Verantwortung lässt sich deshalb nicht an die Maschine abgeben.
:::

# Beispiel 2: Gesichter erkennen
Eine **Gesichtserkennung** speichert für den Vergleich nicht das Bild selbst, sondern eine Reihe von Zahlen, den **Merkmalsvektor**. Ein gelerntes Modell berechnet ihn so, dass Bilder derselben Person ähnliche Zahlen ergeben. Zwei Aufnahmen vergleicht man über den Abstand ihrer Vektoren. Ist er kleiner als ein Schwellenwert, meldet das System „gleiche Person“.

```
import math

gespeichert = [0.2, 0.7, 0.5]
foto_a = [0.3, 0.6, 0.5]
foto_b = [0.8, 0.1, 0.4]

for foto in [foto_a, foto_b]:
    abstand = math.dist(gespeichert, foto)
    treffer = abstand < 0.4
    print(round(abstand, 2), treffer)
```

Ausgabe:

```
0.14 True
0.85 False
```

Echte Systeme verwenden meist mehr als hundert Zahlen je Gesicht. Zu unterscheiden sind zwei Anwendungen:

- **Verifikation** (1 : 1): „Ist das die Person, die sie zu sein behauptet?“ Beispiel: Handy entsperren.
- **Identifikation** (1 : n): „Wer von vielen ist das?“ Beispiel: Suche nach Personen auf Kamerabildern.

## Vier mögliche Ergebnisse
Bei jeder Ja-Nein-Entscheidung gibt es zwei Arten, richtig zu liegen, und zwei Arten, sich zu irren:

| | System sagt „Treffer“ | System sagt „kein Treffer“ |
|---|---|---|
| tatsächlich gesuchte Person | richtig erkannt | übersehen |
| tatsächlich andere Person | **Fehlalarm** | richtig abgelehnt |

Der Schwellenwert verschiebt das Verhältnis der Fehler. Erlaubt man größere Abstände, übersieht man weniger Gesuchte, bekommt aber mehr Fehlalarme. Bei strengerer Einstellung ist es umgekehrt. Beide Fehler lassen sich mit demselben Modell nicht gleichzeitig beliebig klein machen. Welcher schlimmer ist, hängt von der Anwendung ab.

:::beispiel Warum „99,9 % genau“ täuschen kann
Durch einen Bahnhof gehen täglich 100 000 Menschen, 10 davon werden gesucht. Das System erkennt 90 % der Gesuchten. Von den anderen löst nur eine von 1000 Personen einen Fehlalarm aus (0,1 %).

- Richtig erkannt: $0{,}90 \cdot 10 = 9$
- Fehlalarme: $0{,}001 \cdot 99\,990 \approx 100$

Von rund 109 Meldungen sind nur 9 richtig, also etwa **8 %**. Obwohl das System selten irrt, treffen mehr als neun von zehn Meldungen Unbeteiligte. Der Grund: Es gibt viel mehr Unbeteiligte als Gesuchte. Selbst eine kleine Fehlerquote ergibt dann viele Fälle.
:::

:::merke Seltene Ereignisse
Sucht man etwas Seltenes in einer großen Menge, sind auch bei kleiner Fehlerquote viele Treffer falsch. Deshalb muss man nicht nur nach der Genauigkeit fragen, sondern auch, wie viele der Meldungen stimmen.
:::

## Wenn die Daten einseitig sind
Ein lernendes System kann nur erkennen, was in den **Trainingsdaten** vorkommt. Sind darin manche Gruppen selten, arbeitet es für sie schlechter. Eine viel beachtete Untersuchung von 2018 prüfte Programme, die das Geschlecht aus Gesichtsbildern bestimmen sollten. Bei Männern mit heller Haut lag der Fehler unter 1 %, bei Frauen mit dunkler Haut bei einzelnen Programmen über 30 %. Eine solche systematische Verzerrung heißt **Bias**.

Eine hohe Gesamtgenauigkeit kann das verdecken. Man muss die Fehlerquoten daher getrennt nach Gruppen untersuchen.

## Was das Recht verlangt
Biometrische Daten, mit denen man Menschen eindeutig identifizieren kann, sind durch die Datenschutz-Grundverordnung besonders geschützt. Ein Gesicht kann man nicht wie ein Passwort ändern. Die KI-Verordnung der Europäischen Union stuft Anwendungen nach ihrem Risiko ein. Die Identifikation in Echtzeit an öffentlich zugänglichen Orten durch Strafverfolgungsbehörden ist danach grundsätzlich verboten und nur in eng begrenzten Ausnahmen erlaubt.

# Beispiel 3: Wahlcomputer
Ein **Wahlcomputer** zählt Stimmen elektronisch. Das Problem ist hier keine unsichere Erkennung, denn Zählen ist ein einfacher Algorithmus. Es geht um **Nachprüfbarkeit**. Bei Papierstimmzetteln kann jede Person beim Auszählen zusehen. In einem Computer sieht niemand, ob das Programm wirklich zählt, was gewählt wurde.

```
stimmen = ["A", "B", "A", "C", "A", "B"]

def zaehle(liste, partei):
    anzahl = 0
    for s in liste:
        if s == partei:
            anzahl = anzahl + 1
    return anzahl

for p in ["A", "B", "C"]:
    print(p, zaehle(stimmen, p))
```

Ausgabe:

```
A 3
B 2
C 1
```

Eine einzige geänderte Zeile könnte jede zehnte Stimme umbuchen, ohne dass es am Bildschirm auffiele. Erschwerend kommt das Wahlgeheimnis hinzu: Man darf nicht speichern, wer was gewählt hat. Damit fehlt eine naheliegende Kontrollmöglichkeit.

2009 entschied das Bundesverfassungsgericht, dass der Einsatz bestimmter Wahlcomputer bei der Bundestagswahl 2005 verfassungswidrig war. Die wesentlichen Schritte der Wahl müssen Bürgerinnen und Bürger **zuverlässig und ohne besondere Sachkenntnis** überprüfen können. Verboten sind Wahlcomputer damit nicht grundsätzlich, die Hürde ist aber hoch.

# Maschinelle Entscheidungen bewerten
Mit diesen Fragen kannst du jedes System untersuchen:

| Kriterium | Leitfrage |
|---|---|
| Nutzen | Was wird besser als ohne das System? |
| Fehler | Welche Fehler gibt es, wen treffen sie, wie schwer? |
| Fairness | Funktioniert es für alle Gruppen gleich gut? |
| Transparenz | Ist nachvollziehbar, wie die Entscheidung zustande kam? |
| Kontrolle | Kann ein Mensch eingreifen oder widersprechen? |
| Verantwortung | Wer haftet, wenn etwas schiefgeht? |
| Datenschutz | Welche Daten werden erhoben, wie lange gespeichert? |

Maschinen haben auch Stärken: Sie werden nicht müde, reagieren schnell und wenden dieselbe Regel immer gleich an. Faire Vergleiche stellen deshalb nicht das perfekte System neben die fehlerhafte Maschine, sondern fragen, wie gut Menschen dieselbe Aufgabe lösen.

:::beispiel Eine Stellungnahme aufbauen
**These:** „Gesichtserkennung am Schuleingang sollte nicht eingeführt werden.“

**Argument mit Beleg:** Das System erfasst täglich biometrische Daten von Minderjährigen. Diese Daten sind besonders geschützt und lassen sich bei einem Datenleck nicht ändern.

**Gegenargument:** Unbefugte kämen schwerer ins Gebäude.

**Abwägung:** Dieses Ziel erreicht auch ein Schulausweis oder eine Aufsicht, ohne Gesichter zu speichern. Der Eingriff ist daher unverhältnismäßig.

**Urteil mit Bedingung:** Ablehnen, solange es ein milderes Mittel gibt.
:::

:::alltag Entscheidungen, die man leicht übersieht
Welche Videos dir vorgeschlagen werden, welche Nachricht im Spamordner landet und welche Strecke das Navi empfiehlt, sind ebenfalls maschinelle Entscheidungen. Die Folgen eines Fehlers sind meist gering. Bei Krediten, Bewerbungen oder medizinischen Diagnosen sind sie dagegen schwerwiegend, deshalb gelten dort strengere Anforderungen.
:::

# Das Wichtigste
:::begriffe
Schwellenwert :: Grenze, ab der ein Messwert oder Ähnlichkeitswert eine Entscheidung auslöst
Trainingsdaten :: Beispiele, an die ein lernendes System angepasst wird
Merkmalsvektor :: Reihe von Zahlen, die zum Beispiel ein Gesicht beschreibt
Verifikation :: Vergleich mit einer bestimmten Person (1 : 1)
Identifikation :: Suche nach einer Person unter vielen (1 : n)
Fehlalarm :: System meldet einen Treffer, obwohl keiner vorliegt
Bias :: systematische Verzerrung, durch die ein System bestimmte Gruppen schlechter behandelt
Transparenz :: Nachvollziehbarkeit, wie eine Entscheidung zustande kommt
:::

:::merke Verantwortung
Schwellenwerte, Trainingsdaten und Einsatzgebiet wählen Menschen aus. Deshalb bleiben Menschen für die Folgen maschineller Entscheidungen verantwortlich.
:::

# Aufgaben
:::aufgabe Regel oder gelernt? | 1
Welche Systeme sind typischerweise regelbasiert?
@wahl
[x] Ein Fahrkartenautomat berechnet den Preis aus Alter und Tarifzone.
[ ] Eine App erkennt Vogelarten auf Fotos.
[x] Eine Ampel schaltet nach einem festen Zeitplan.
[ ] Ein Dienst schlägt Musik vor, die ähnlichen Nutzern gefiel.
@hilfe Könnte ein Mensch die Regel in wenigen Sätzen vollständig aufschreiben?
@loesung
Fahrpreis und Ampelplan folgen festen, von Menschen aufgeschriebenen Regeln.

Vogelfotos und Musikgeschmack lassen sich kaum durch einfache Regeln beschreiben. Dort leitet ein Verfahren Muster aus vielen Beispielen ab.
:::

:::aufgabe Fehlalarm oder übersehen? | 1
Ein Spamfilter verschiebt eine wichtige Mail deiner Lehrerin in den Spamordner. Gesucht wird nach Spam. Welche Fehlerart ist das?
@wahl
(x) Fehlalarm
( ) übersehen
( ) richtig erkannt
( ) richtig abgelehnt
@hilfe Was hat das System gemeldet, und was war es tatsächlich?
@loesung
Das System meldet „Spam“, obwohl es keiner ist. Das ist ein **Fehlalarm**. „Übersehen“ wäre eine Spam-Mail, die im Posteingang landet.
:::

:::aufgabe Zeit bis zum Aufprall | 2
Ein Auto nähert sich mit 20 m/s einem stehenden Hindernis, das 50 m entfernt ist. Berechne die Zeit bis zum Aufprall in Sekunden. Was würde die Funktion `entscheide` aus der Lektion bei `sicher = 0.9` zurückgeben?
@zahl 2.5 0.01 s
@hilfe Teile den Abstand durch die Geschwindigkeit und gehe dann die Bedingungen von oben nach unten durch.
@loesung
$$t = \frac{50\,\mathrm{m}}{20\,\mathrm{m/s}} = 2{,}5\,\mathrm{s}$$

Die erste Bedingung `zeit < 1.5 and sicher >= 0.6` ist falsch, weil 2,5 nicht kleiner als 1,5 ist. Die zweite Bedingung `zeit < 3` ist wahr. Die Funktion liefert `"warnen"`.
:::

:::aufgabe Wie viele Meldungen stimmen? | 2
Ein System prüft an einem Tag 50 000 Menschen, 20 davon werden gesucht. Es erkennt 95 % der Gesuchten. Von den übrigen lösen 0,2 % einen Fehlalarm aus. Wie viel Prozent aller Meldungen betreffen wirklich eine gesuchte Person? Runde auf ganze Prozent.
@zahl 16 0.5 %
@hilfe Berechne getrennt die Zahl der richtigen Treffer und der Fehlalarme.
@loesung
- Richtige Treffer: $0{,}95 \cdot 20 = 19$
- Fehlalarme: $0{,}002 \cdot 49\,980 \approx 100$

$$\frac{19}{19 + 100} \approx 0{,}16 = 16\,\%$$

Etwa **16 %** der Meldungen sind richtig. In rund fünf von sechs Fällen wird eine unbeteiligte Person gemeldet.
@fehler 95 % ist der Anteil der erkannten Gesuchten. Gefragt ist der Anteil der richtigen unter allen Meldungen.
:::

:::aufgabe Schwellenwert wählen | 2
Zwei Systeme vergleichen Gesichter: A entsperrt ein Handy, B sortiert Urlaubsfotos nach Personen. Bei welchem System sollte der erlaubte Abstand der Merkmalsvektoren kleiner sein? Begründe mit den Folgen beider Fehlerarten.
@hilfe Was passiert bei einem Fehlalarm, was beim Übersehen?
@loesung
Bei **A, dem Handy**, sollte der erlaubte Abstand kleiner, die Prüfung also strenger sein.

- **Fehlalarm bei A:** Eine fremde Person entsperrt das Handy und kommt an private Daten. Das ist schwerwiegend.
- **Übersehen bei A:** Die Besitzerin wird nicht erkannt und gibt ihren Code ein. Das ist nur lästig.
- **Fehlalarm bei B:** Ein Foto liegt im falschen Ordner, das lässt sich leicht korrigieren.
- **Übersehen bei B:** Ein Foto wird nicht zugeordnet, auch das ist harmlos.

Bei B kann man großzügiger einstellen, damit möglichst viele Fotos automatisch zugeordnet werden.
:::

:::aufgabe Funktion ergänzen | 3
Eine Funktion soll entscheiden, ob eine Schranke öffnet. Sie öffnet nur, wenn der Abstand der Merkmalsvektoren kleiner als 0.4 ist **und** die Person nicht gesperrt ist. Liegt der Abstand mindestens bei 0.4 und unter 0.6, soll Personal gerufen werden, sofern die Person nicht gesperrt ist. In allen übrigen Fällen bleibt sie geschlossen. Schreibe die Funktion `schranke(abstand, gesperrt)` und begründe, warum der mittlere Bereich sinnvoll ist.
@hilfe Prüfe zuerst den Fall, der alles andere überstimmt.
@loesung
```
def schranke(abstand, gesperrt):
    if gesperrt:
        return "geschlossen"
    if abstand < 0.4:
        return "offen"
    elif abstand < 0.6:
        return "Personal rufen"
    else:
        return "geschlossen"

print(schranke(0.2, False))
print(schranke(0.4, False))
print(schranke(0.2, True))
print(schranke(0.6, False))
```

Ausgabe:

```
offen
Personal rufen
geschlossen
geschlossen
```

Die Tests prüfen auch die Grenzwerte 0.4 und 0.6.

**Mittlerer Bereich:** Dort ist die Erkennung unsicher. Eine rein automatische Entscheidung wäre häufig falsch. Ein Mensch kann den Ausweis ansehen und die Verantwortung übernehmen. So trifft das System nur eindeutige Fälle allein.
:::

:::aufgabe Wahlcomputer beurteilen | 3
„Computer verzählen sich nicht. Also sind Wahlcomputer sicherer als Papier.“ Nimm Stellung. Gehe auf Zählfehler, Manipulation, Nachprüfbarkeit und Wahlgeheimnis ein.
@hilfe Unterscheide, ob ein Programm richtig rechnet und ob alle das überprüfen können.
@loesung
**Erwartete Punkte:**

- **Zählfehler:** Der erste Satz stimmt teilweise. Ein korrektes Programm zählt schnell und ohne Ermüdung. Menschen verzählen sich, doch dabei sehen mehrere Personen zu, und man kann nachzählen.
- **Manipulation:** Wer das Programm oder Gerät verändert, kann viele Stimmen auf einmal verfälschen. Bei Papier müssten an vielen Orten viele Menschen mitwirken.
- **Nachprüfbarkeit:** Den Zählvorgang im Gerät kann niemand beobachten. Das Bundesverfassungsgericht verlangt, dass die wesentlichen Schritte ohne besondere Sachkenntnis überprüfbar sind.
- **Wahlgeheimnis:** Um Fehler nachzuweisen, könnte man speichern, wer was gewählt hat. Genau das ist verboten.

**Mögliches Urteil:** „Die Folgerung überzeugt nicht. Dass Computer richtig rechnen, genügt nicht, wenn niemand prüfen kann, was sie rechnen. Bei Wahlen hängt das Vertrauen davon ab, dass alle das Ergebnis nachvollziehen können. Denkbar wäre ein Gerät, das zusätzlich einen für die Wählenden sichtbaren Papierbeleg druckt, den man nachzählen kann.“
:::
