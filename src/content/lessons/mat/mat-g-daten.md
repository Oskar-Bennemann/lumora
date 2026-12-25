---
id: mat-g-daten
fach: mat
titel: Grundwissen: Daten und Zufall
kurz: Mittelwerte und Streuung deuten, Diagramme kritisch lesen und Wahrscheinlichkeiten mit Baumdiagramm und Gegenereignis berechnen.
minuten: 65
folge: 150
tags: Mittelwert, Median, Modalwert, Standardabweichung, Varianz, Histogramm, Manipulation, Laplace, Baumdiagramm, Pfadregel, Gegenereignis, Teil A, Grundwissen
quellen: lp-mat, vwv-blf
blf: mathe
lehrplan: Klassen 6 bis 9 (Grundwissen): Häufigkeiten, Darstellen und Auswerten von Daten, Zufallsversuche, Pfadregeln, Abzählen
geprueft: 25.12.2026
---
# Daten beschreiben, Zufall einschätzen
Statistik fasst zusammen, was beobachtet **wurde**. Wahrscheinlichkeitsrechnung sagt, womit zu rechnen **ist**. Beides begegnet dir täglich: Durchschnittsnoten, Wetterberichte, Umfragen, Testergebnisse. Und beides lässt sich leicht falsch verstehen oder absichtlich verzerren.

:::info Was davon in der BLF 2027 vorkommen kann
Prüfungsstoff ist der Stoff bis Klasse 9, also diese Lektion. Der Lernbereich „Diskrete Zufallsgrößen“ aus Klasse 10 mit Erwartungswert und Verteilung ist ausgenommen.
:::

Am Ende kannst du …

- Modalwert, Median und arithmetisches Mittel bestimmen und begründet auswählen,
- Spannweite, Varianz und Standardabweichung berechnen und deuten,
- Diagramme lesen und Manipulationen erkennen,
- Wahrscheinlichkeiten mit der Laplace-Regel und dem Gegenereignis bestimmen,
- mehrstufige Zufallsversuche mit Baumdiagramm und Pfadregeln lösen.

# Häufigkeiten und Mittelwerte
Die **absolute Häufigkeit** zählt, wie oft ein Wert vorkommt. Die **relative Häufigkeit** ist ihr Anteil an der Gesamtzahl. Nur mit relativen Häufigkeiten kann man verschieden große Gruppen vergleichen.

Drei Kennwerte beschreiben die Mitte einer Datenreihe:

- **Modalwert:** der häufigste Wert. Es kann mehrere geben. Er funktioniert auch bei Daten ohne Reihenfolge, etwa Lieblingsfächern.
- **Median:** der mittlere Wert der **geordneten** Liste. Bei gerader Anzahl nimmt man den Mittelwert der beiden mittleren Werte. Er braucht Daten, die sich ordnen lassen.
- **Arithmetisches Mittel:** Summe aller Werte geteilt durch ihre Anzahl. Es braucht echte Zahlenwerte.

:::beispiel Alle drei Kennwerte
Taschengeld in Euro pro Woche: 5, 8, 5, 10, 32. Geordnet: 5, 5, 8, 10, 32.

- Modalwert: 5
- Median: 8 (dritter von fünf Werten)
- Mittel: $\frac{5 + 5 + 8 + 10 + 32}{5} = \frac{60}{5} = 12$

Vier von fünf Personen liegen unter dem Mittelwert. Der **Ausreißer** 32 zieht das Mittel nach oben. Den Median verändert er nicht, denn dort zählt nur die Position. Der Median beschreibt die Gruppe hier besser.
:::

Bei einer Häufigkeitstabelle multiplizierst du jeden Wert mit seiner Häufigkeit und teilst durch die **Summe der Häufigkeiten**.

:::fehler Median ohne Sortieren
In der Liste 4, 9, 2 steht 9 in der Mitte, der Median ist aber 4. Zuerst ordnen, dann abzählen.
:::

:::aufgabe Median bei gerader Anzahl | 1
Bestimme den Median von 4; 9; 2; 7.
@zahl 5.5 0
@hilfe Ordne zuerst. Bei vier Werten gibt es zwei mittlere.
@loesung
Geordnet: 2; 4; 7; 9. Die mittleren Werte sind 4 und 7, der Median ist $\frac{4 + 7}{2} = 5{,}5$.
:::

:::aufgabe Fehlender Wert | 2
Das arithmetische Mittel von fünf Zahlen ist 12. Vier der Zahlen sind 10, 11, 13 und 15. Wie heißt die fünfte?
@zahl 11 0
@hilfe Wie groß muss die Summe aller fünf Zahlen sein?
@loesung
Die Summe ist $5 \cdot 12 = 60$. Die vier bekannten ergeben 49. Es fehlt $60 - 49 = 11$.
:::

:::aufgabe Notenspiegel | 2
Berechne die Durchschnittsnote der Klassenarbeit.

| Note | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Anzahl | 2 | 6 | 7 | 4 | 1 | 0 |
@zahl 2.8 0.001
@hilfe Wie viele Arbeiten wurden geschrieben? Welche Notensumme ergibt sich?
@loesung
Anzahl: $2 + 6 + 7 + 4 + 1 = 20$. Notensumme: $2 \cdot 1 + 6 \cdot 2 + 7 \cdot 3 + 4 \cdot 4 + 1 \cdot 5 = 56$.

$\overline{x} = \frac{56}{20} = 2{,}8$
@fehler $(1+2+3+4+5+6) : 6 = 3{,}5$ berücksichtigt nicht, wie oft jede Note vorkommt.
:::

:::aufgabe Gehälter | 2
In einer kleinen Firma verdienen vier Angestellte 2100 €, 2200 €, 2300 € und 2400 € im Monat, die Chefin 11 000 €. In der Stellenanzeige steht: „Durchschnittsgehalt 4000 €“. Prüfe die Angabe und beurteile, ob sie ein zutreffendes Bild vermittelt.
@hilfe Bestimme auch den Median.
@loesung
Summe: $2100 + 2200 + 2300 + 2400 + 11\,000 = 20\,000$. Mittel: $20\,000 : 5 = 4000$ €. Die Zahl ist **rechnerisch richtig**.

Der Median beträgt 2300 €. Alle vier Angestellten verdienen deutlich weniger als 4000 €. Das hohe Gehalt der Chefin ist ein Ausreißer, der das arithmetische Mittel stark anhebt.

Für Bewerberinnen und Bewerber ist die Angabe **irreführend**. Der Median beschreibt das typische Gehalt besser.
:::

# Wie stark die Werte streuen
Zwei Klassen können beide den Durchschnitt 3,0 haben. In der einen schreiben fast alle eine 3, in der anderen gibt es viele Einsen und viele Fünfen. Der Unterschied liegt in der **Streuung**.

- **Spannweite:** größter minus kleinster Wert. Schnell berechnet, hängt aber nur von zwei Werten ab.
- **Varianz** $s^2$: Mittelwert der quadrierten Abweichungen vom arithmetischen Mittel.
- **Standardabweichung** $s$: Wurzel aus der Varianz. Sie hat wieder dieselbe Einheit wie die Daten.

Warum wird quadriert? Die einfachen Abweichungen ergeben zusammen immer 0, weil sich Werte über und unter dem Mittel genau ausgleichen. Quadrate sind nie negativ und heben sich nicht auf.

:::formel Varianz und Standardabweichung
$$ s^2 = \frac{(x_1 - \overline{x})^2 + (x_2 - \overline{x})^2 + \ldots + (x_n - \overline{x})^2}{n} \qquad s = \sqrt{s^2} $$
$\overline{x}$ ist das arithmetische Mittel, $n$ die Anzahl der Werte.
:::

:::info Zwei Tasten auf dem Rechner
Viele Rechner bieten zwei Standardabweichungen an. Eine teilt durch $n$, die andere durch $n - 1$. Die zweite schätzt aus einer Stichprobe die Streuung einer größeren Gesamtheit. Hier wird durch $n$ geteilt. Gib in der Lösung an, welche du benutzt hast.
:::

:::beispiel Zwei Laufgruppen
Zeiten in Sekunden, Gruppe A: 14, 15, 16. Gruppe B: 12, 15, 18. Beide Mittelwerte sind 15.

A: $\frac{1 + 0 + 1}{3} \approx 0{,}67$, also $s \approx 0{,}82$ s. B: $\frac{9 + 0 + 9}{3} = 6$, also $s \approx 2{,}45$ s.

Beide Gruppen sind im Mittel gleich schnell. Gruppe A ist aber viel gleichmäßiger.
:::

:::fehler Kleine Streuung heißt nicht „gut“
Eine kleine Standardabweichung sagt nur, dass die Werte dicht beieinander liegen. Eine Klasse, in der alle eine 5 schreiben, hat die Standardabweichung 0.
:::

:::aufgabe Varianz berechnen | 2
Berechne die Varianz der Datenreihe 2; 4; 6; 8. Teile durch die Anzahl der Werte.
@zahl 5 0.001
@hilfe Bestimme zuerst das arithmetische Mittel und dann die vier quadrierten Abweichungen.
@loesung
Mittel: $\frac{20}{4} = 5$. Abweichungen: $-3, -1, 1, 3$. Quadrate: $9, 1, 1, 9$.

$s^2 = \frac{20}{4} = 5$. Die Standardabweichung ist $\sqrt{5} \approx 2{,}24$.
:::

:::aufgabe Alle bekommen mehr | 2
In einer Firma erhalten alle Beschäftigten 100 € mehr im Monat. Was ändert sich?
@wahl
( ) Mittelwert und Standardabweichung steigen um 100 €.
(x) Der Mittelwert steigt um 100 €, die Standardabweichung bleibt gleich.
( ) Der Mittelwert bleibt gleich, die Standardabweichung steigt.
( ) Beide bleiben gleich.
@hilfe Was passiert mit den Abweichungen vom Mittelwert, wenn sich alle Werte und auch der Mittelwert um 100 verschieben?
@loesung
Jeder Wert und das Mittel steigen um 100 €. Der Abstand jedes Werts zum Mittel bleibt gleich, damit auch Varianz und Standardabweichung.
:::

# Klassen, Histogramme und Diagramme
Bei vielen verschiedenen Messwerten fasst man benachbarte Werte zu **Klassen** zusammen, zum Beispiel $0 \leq t < 10$ und $10 \leq t < 20$. Die Grenzen müssen so gewählt sein, dass jeder Wert in genau eine Klasse fällt. Im **Histogramm** steht über jeder Klasse ein Rechteck, dessen **Fläche** der Häufigkeit entspricht. Bei gleich breiten Klassen genügt der Vergleich der Höhen.

Wenige breite Klassen verdecken Unterschiede, sehr viele schmale zeigen nur noch Zufallsschwankungen.

| Diagramm | Gut geeignet für |
|---|---|
| Säulendiagramm | Vergleich einzelner Kategorien |
| Kreisdiagramm | Anteile an einem Ganzen (zusammen 100 %) |
| Liniendiagramm | Entwicklung über die Zeit |
| Histogramm | Verteilung von Messwerten in Klassen |

So wird mit Statistik getäuscht, absichtlich oder aus Versehen:

- **Abgeschnittene Achse:** Beginnt die y-Achse bei 95 statt bei 0, wirken kleine Unterschiede riesig.
- **Verzerrte Bilder:** Ein doppelt so hohes Symbol ist auch doppelt so breit und hat die vierfache Fläche.
- **Verschiedene Bezugsgrößen:** „50 % mehr Unfälle“ klingt dramatisch, kann aber 3 statt 2 bedeuten.
- **Einseitige Stichprobe:** Wer im Fitnessstudio nach Sportgewohnheiten fragt, erfährt nichts über alle Menschen.
- **Fortgeschriebener Trend:** Ein Wachstum der letzten drei Jahre muss nicht so weitergehen.
- **Übertriebene Genauigkeit:** „33,33 % der Befragten“ bei drei befragten Personen.

:::fehler Prozent ohne Grundwert
„Unser Test ergab 80 % Zustimmung“ sagt wenig, solange nicht dasteht, wie viele Personen befragt wurden und wie sie ausgewählt wurden. Bei fünf Befragten sind es vier Personen.
:::

:::aufgabe Klassen auswerten | 1
40 Personen wurden nach der Dauer ihres Schulwegs $t$ in Minuten gefragt.

| Klasse | $0 \leq t < 10$ | $10 \leq t < 20$ | $20 \leq t < 30$ | $30 \leq t < 40$ |
|---|---|---|---|---|
| Anzahl | 8 | 15 | 12 | 5 |

Wie viel Prozent brauchen mindestens 20 Minuten?
@zahl 42.5 0.01 %
@hilfe Welche Klassen gehören zu „mindestens 20“?
@loesung
$12 + 5 = 17$ Personen. $\frac{17}{40} = 0{,}425 = 42{,}5\,\%$.
:::

:::aufgabe Diagramm mit Haken | 2
Ein Säulendiagramm zeigt die Kundenzufriedenheit zweier Anbieter: A mit 96 %, B mit 98 %. Die y-Achse beginnt bei 95 %. Die Überschrift lautet: „B dreimal so gut wie A!“ Erkläre, wie dieser Eindruck entsteht, und bewerte ihn.
@hilfe Wie hoch sind die sichtbaren Säulen, von 95 % aus gemessen?
@loesung
Von 95 % aus gemessen ist die Säule von A 1 Einheit hoch, die von B 3 Einheiten. Sie **sieht** deshalb dreimal so hoch aus.

Die Säulenhöhe steht hier aber nicht für den Anteil, weil der Bereich von 0 bis 95 % fehlt. Der tatsächliche Unterschied beträgt nur **2 Prozentpunkte**. Bezogen auf A sind das $\frac{2}{96} \approx 2{,}1\,\%$.

Die Überschrift ist falsch. Für einen fairen Vergleich müsste die Achse bei 0 beginnen oder der Ausschnitt deutlich gekennzeichnet sein. Außerdem fehlt die Zahl der Befragten.
:::

# Wahrscheinlichkeit: vom Häufigen zum Berechneten
Bei einem **Zufallsversuch** stehen alle möglichen **Ergebnisse** fest, aber nicht, welches eintritt. Alle Ergebnisse bilden die Ergebnismenge $\Omega$. Ein **Ereignis** ist eine Teilmenge davon. „Gerade Zahl“ beim Würfeln ist $\{2, 4, 6\}$.

Wiederholt man einen Versuch sehr oft, schwankt die relative Häufigkeit immer weniger. Sie **stabilisiert** sich bei einem Wert, der Wahrscheinlichkeit.

:::formel Laplace-Regel
Sind alle Ergebnisse gleich wahrscheinlich, gilt
$$ P(E) = \frac{\text{Anzahl der günstigen Ergebnisse}}{\text{Anzahl aller möglichen Ergebnisse}} $$
:::

Prüfe immer die Voraussetzung. Bei der Augensumme von zwei Würfeln sind die Summen 2 bis 12 **nicht** gleich wahrscheinlich. Gleich wahrscheinlich sind die 36 Zahlenpaare.

Das **Gegenereignis** $\overline{E}$ tritt genau dann ein, wenn $E$ nicht eintritt: $P(\overline{E}) = 1 - P(E)$. Das hilft besonders bei „mindestens ein“.

**ODER** bedeutet in der Mathematik: das eine oder das andere oder beides. Für die Vereinigung gilt $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Der gemeinsame Teil wird abgezogen, weil er sonst doppelt gezählt wäre.

Stelle im Modell zwei Würfel ein. Wirf erst zehnmal, dann mehrfach 1000-mal. Beobachte die Punkte (gewürfelte Häufigkeit) und die Balken (berechnete Wahrscheinlichkeit). Welche Summe ist am wahrscheinlichsten, und warum?

::vis wuerfel

Nach zehn Würfen liegen die Punkte weit neben den Balken, nach mehreren Tausend fast darauf. Am häufigsten ist die 7. Für sie gibt es sechs Paare: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1). Ihre Wahrscheinlichkeit ist $\frac{6}{36} = \frac{1}{6}$. (Erwartungswert und Standardabweichung in der Anzeige gehören zum ausgenommenen Lernbereich.)

:::fehler Der Würfel hat kein Gedächtnis
Nach fünfmal Kopf ist Zahl nicht „fällig“. Die Münze weiß nichts von früheren Würfen. Die Stabilisierung entsteht nicht durch Ausgleich, sondern dadurch, dass einzelne Abweichungen bei vielen Würfen kaum noch ins Gewicht fallen.
:::

:::aufgabe Teilbare Zahlen | 2
Aus den Zahlen 1 bis 20 wird zufällig eine gezogen. Wie groß ist die Wahrscheinlichkeit, dass sie durch 3 **oder** durch 5 teilbar ist? Gib einen Bruch a/b oder eine Dezimalzahl an.
@zahl 0.45 0.001
@hilfe Schreibe die günstigen Zahlen auf. Welche Zahl kommt in beiden Listen vor?
@loesung
Durch 3 teilbar: 3, 6, 9, 12, 15, 18 (sechs Zahlen). Durch 5 teilbar: 5, 10, 15, 20 (vier Zahlen). Die 15 steht in beiden Listen und zählt nur einmal: $6 + 4 - 1 = 9$.

$P = \frac{9}{20} = 0{,}45$
@fehler $\frac{10}{20}$ zählt die 15 doppelt.
:::

:::aufgabe Nächster Wurf | 1
Eine faire Münze zeigt fünfmal hintereinander Kopf. Wie groß ist die Wahrscheinlichkeit für Kopf beim sechsten Wurf?
@wahl
( ) kleiner als $\frac{1}{2}$, weil Zahl an der Reihe ist
(x) genau $\frac{1}{2}$
( ) größer als $\frac{1}{2}$, weil gerade eine Serie läuft
( ) $\left(\frac{1}{2}\right)^6$
@hilfe Hängt der sechste Wurf von den ersten fünf ab?
@loesung
Die Würfe sind unabhängig, also bleibt die Wahrscheinlichkeit $\frac{1}{2}$. $\left(\frac{1}{2}\right)^6$ ist die Wahrscheinlichkeit, dass **alle sechs** Würfe Kopf zeigen, bevor man angefangen hat zu werfen.
:::

# Mehrstufige Zufallsversuche
Laufen mehrere Zufallsversuche nacheinander ab, hilft ein **Baumdiagramm**. Jede Stufe hat eigene Äste, an jedem Ast steht die Wahrscheinlichkeit. An jeder Verzweigung ergeben die Äste zusammen 1.

:::formel Pfadregeln
**Produktregel:** Die Wahrscheinlichkeit eines Pfads ist das Produkt der Wahrscheinlichkeiten entlang des Pfads.

**Summenregel:** Gehören mehrere Pfade zu einem Ereignis, werden ihre Wahrscheinlichkeiten addiert.
:::

Die Produktregel folgt aus dem Anteil vom Anteil: Führt die Hälfte aller Versuche auf den ersten Ast und davon ein Drittel weiter, sind das $\frac{1}{3}$ von $\frac{1}{2}$, also $\frac{1}{6}$ aller Versuche.

Entscheidend ist, ob die Stufen voneinander **abhängen**:

- **Mit Zurücklegen:** Der Inhalt der Urne ist bei jedem Zug gleich. Die Stufen sind unabhängig.
- **Ohne Zurücklegen:** Nach jedem Zug fehlt eine Kugel. Die Wahrscheinlichkeiten des zweiten Zugs hängen vom ersten ab.

:::beispiel Ohne Zurücklegen
In einer Urne sind 3 rote und 5 blaue Kugeln. Zwei werden ohne Zurücklegen gezogen. Wie wahrscheinlich sind zwei gleichfarbige?

$$ P(rr) = \frac{3}{8} \cdot \frac{2}{7} = \frac{6}{56} \qquad P(bb) = \frac{5}{8} \cdot \frac{4}{7} = \frac{20}{56} $$
Zwei Pfade gehören zum Ereignis, also $P = \frac{6}{56} + \frac{20}{56} = \frac{26}{56} = \frac{13}{28} \approx 0{,}46$.
:::

**Mindestens ein:** Statt viele Pfade zu addieren, berechnest du das Gegenteil „kein einziges“ und ziehst es von 1 ab.

**Abzählen:** Hat man für eine Entscheidung $a$ und für die nächste $b$ Möglichkeiten, gibt es zusammen $a \cdot b$ Möglichkeiten. Kommt es auf die Reihenfolge nicht an, muss man Mehrfachzählungen herausteilen.

:::fehler Eine Reihenfolge vergessen
„Eine rote und eine blaue Kugel“ kann als rot–blau **oder** als blau–rot kommen. Beide Pfade zählen. Wer nur einen nimmt, erhält die halbe Wahrscheinlichkeit.
:::

:::aufgabe Mindestens einmal Kopf | 1
Eine faire Münze wird dreimal geworfen. Wie groß ist die Wahrscheinlichkeit, mindestens einmal Kopf zu werfen? Gib einen Bruch a/b oder eine Dezimalzahl an.
@zahl 0.875 0.005
@hilfe Was ist das Gegenteil von „mindestens einmal Kopf“?
@loesung
Gegenereignis: dreimal Zahl mit $\left(\frac{1}{2}\right)^3 = \frac{1}{8}$. Also $1 - \frac{1}{8} = \frac{7}{8} = 0{,}875$.
:::

:::aufgabe Zwei verschiedene Farben | 2
In einer Urne liegen 4 rote und 6 blaue Kugeln. Zwei werden **ohne Zurücklegen** gezogen. Wie groß ist die Wahrscheinlichkeit für verschiedene Farben? Gib einen Bruch a/b oder eine Dezimalzahl an.
@zahl 0.533333 0.004
@hilfe Zwei Pfade gehören zu diesem Ereignis.
@loesung
$P = \frac{4}{10} \cdot \frac{6}{9} + \frac{6}{10} \cdot \frac{4}{9} = \frac{24}{90} + \frac{24}{90} = \frac{48}{90} = \frac{8}{15} \approx 0{,}533$
:::

:::aufgabe Genau ein Treffer | 2
Eine Basketballspielerin trifft jeden Freiwurf unabhängig mit der Wahrscheinlichkeit 0,8. Welcher Term gibt die Wahrscheinlichkeit für **genau einen** Treffer bei zwei Würfen an?
@wahl
( ) $0{,}8 \cdot 0{,}2$
(x) $2 \cdot 0{,}8 \cdot 0{,}2$
( ) $0{,}8 + 0{,}2$
( ) $1 - 0{,}8^2$
@hilfe Schreibe alle vier Pfade auf und markiere die passenden.
@loesung
Zwei Pfade passen: Treffer–Fehlwurf und Fehlwurf–Treffer. Jeder hat die Wahrscheinlichkeit $0{,}8 \cdot 0{,}2 = 0{,}16$, zusammen 0,32.

$1 - 0{,}8^2 = 0{,}36$ enthält auch den Fall „kein Treffer“.
:::

:::aufgabe PIN mit verschiedenen Ziffern | 2
Eine PIN hat vier Stellen aus den Ziffern 0 bis 9. Wie viele PINs gibt es, in denen alle vier Ziffern verschieden sind?
@zahl 5040 0
@hilfe Wie viele Ziffern stehen für die zweite Stelle noch zur Wahl?
@loesung
Für die erste Stelle gibt es 10 Möglichkeiten, dann 9, 8 und 7: $10 \cdot 9 \cdot 8 \cdot 7 = 5040$.
:::

:::aufgabe Zweierteam | 3
Aus sechs Personen werden zwei für ein Team ausgelost. Wie viele verschiedene Teams sind möglich?
@zahl 15 0
@hilfe Ist das Team „Ada und Ben“ ein anderes als „Ben und Ada“?
@loesung
Mit Reihenfolge gibt es $6 \cdot 5 = 30$ Möglichkeiten. Jedes Team kommt dabei zweimal vor, also $30 : 2 = 15$.
:::

# Das Wichtigste
:::merke Median und Mittelwert
Ausreißer verändern das arithmetische Mittel stark, den Median kaum. Für den Median müssen die Werte geordnet sein.
:::

:::merke Standardabweichung
Sie misst, wie weit die Werte typischerweise vom arithmetischen Mittel entfernt liegen.
:::

:::merke Pfadregeln
Entlang eines Pfads multiplizieren, verschiedene Pfade addieren.
:::

:::merke Mindestens ein
$P(\text{mindestens ein}) = 1 - P(\text{kein})$
:::

:::begriffe
Relative Häufigkeit :: Anteil eines Werts an der Gesamtzahl der Daten
Modalwert :: häufigster Wert
Spannweite :: Differenz aus größtem und kleinstem Wert
Laplace-Versuch :: Zufallsversuch, bei dem alle Ergebnisse gleich wahrscheinlich sind
Gegenereignis :: tritt genau dann ein, wenn das Ereignis nicht eintritt
Unabhängig :: das Ergebnis der einen Stufe ändert die Wahrscheinlichkeiten der anderen nicht
:::

# Gemischte Aufgaben auf Prüfungsniveau
:::aufgabe Anteile in einer Tabelle | 2
In zwei Klassen wurde gefragt, wer mit dem Fahrrad zur Schule kommt.

| | mit Rad | ohne Rad | Summe |
|---|---|---|---|
| 10a | 12 | 16 | 28 |
| 10b | 18 | 6 | 24 |
| Summe | 30 | 22 | 52 |

Aus allen, die **mit dem Rad** kommen, wird eine Person ausgelost. Wie groß ist die Wahrscheinlichkeit, dass sie aus der 10b ist? Gib einen Bruch a/b oder eine Dezimalzahl an.
@zahl 0.6 0.001
@hilfe Welche Personen nehmen an der Auslosung überhaupt teil?
@loesung
An der Auslosung nehmen nur die 30 Radfahrenden teil, 18 davon aus der 10b: $P = \frac{18}{30} = 0{,}6$.
@fehler $\frac{18}{52}$ bezieht sich auf alle Befragten, $\frac{18}{24}$ auf die Klasse 10b. Beides beantwortet eine andere Frage.
:::

:::aufgabe Was ein positiver Test bedeutet | 3
Von 10 000 Personen haben 1 % eine bestimmte Krankheit. Ein Test erkennt 95 % der Kranken. Bei 5 % der Gesunden schlägt er fälschlich an. Eine zufällig ausgewählte Person hat ein positives Testergebnis. Wie wahrscheinlich ist sie wirklich krank? Rechne mit Anzahlen und erkläre, warum das Ergebnis viele überrascht.
@hilfe Berechne zuerst, wie viele Kranke und wie viele Gesunde es gibt. Dann in jeder Gruppe die positiven Tests.
@loesung
- Krank sind $10\,000 \cdot 0{,}01 = 100$ Personen, davon positiv $100 \cdot 0{,}95 = 95$.
- Gesund sind 9900 Personen, davon fälschlich positiv $9900 \cdot 0{,}05 = 495$.
- Positiv sind zusammen $95 + 495 = 590$ Personen.

$$ P = \frac{95}{590} \approx 0{,}161 $$
Nur rund **16 %** der positiv Getesteten sind krank.

**Grund:** Es gibt fast hundertmal so viele Gesunde wie Kranke. Schon ein kleiner Fehleranteil in dieser großen Gruppe ergibt mehr falsche als richtige positive Ergebnisse. Die 95 % beziehen sich auf die Kranken, nicht auf die positiv Getesteten.
:::

:::aufgabe Verdächtiger Würfel | 3
Ein Würfel zeigt bei 1200 Würfen 260-mal die Sechs. Vergleiche mit einem fairen Würfel und beurteile, ob du ihn für fair hältst. Wäre dein Urteil bei 3 Sechsen in 12 Würfen genauso sicher?
@hilfe Wie viele Sechsen würdest du bei einem fairen Würfel ungefähr erwarten?
@loesung
Bei einem fairen Würfel sind ungefähr $\frac{1}{6} \cdot 1200 = 200$ Sechsen zu erwarten. 260 sind 60 mehr. Die relative Häufigkeit beträgt $\frac{260}{1200} \approx 0{,}217$ statt $0{,}167$.

Bei so vielen Würfen stabilisiert sich die relative Häufigkeit eng um die Wahrscheinlichkeit. Eine so große Abweichung ist bei einem fairen Würfel sehr unwahrscheinlich. Der Würfel ist **vermutlich nicht fair**. Ein sicherer Beweis ist das nicht.

Bei 12 Würfen sind 2 Sechsen zu erwarten. 3 Sechsen ergeben sogar die relative Häufigkeit 0,25, aber der Unterschied beträgt nur einen Wurf. Das kommt bei einem fairen Würfel oft vor. Aus so wenigen Würfen kann man **nichts schließen**.
:::
