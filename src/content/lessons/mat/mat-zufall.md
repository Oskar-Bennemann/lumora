---
id: mat-zufall
fach: mat
titel: Zufallsgrößen, Erwartungswert und Streuung
kurz: Wie man Zufall in Zahlen fasst, was auf lange Sicht zu erwarten ist und woran man ein faires Spiel erkennt.
minuten: 45
folge: 30
tags: Wahrscheinlichkeit, Verteilung, Histogramm, Varianz, Standardabweichung, faires Spiel, Glücksspiel, Pfadregel, Gegenereignis
quellen: lp-mat, vwv-blf
lehrplan: Klasse 10, Lernbereich 2: Diskrete Zufallsgrößen. Wahrscheinlichkeitsverteilung, Erwartungswert, Varianz, Standardabweichung, Beurteilen von Glücksspielen und Aussagen über Zufall (verbindlich)
geprueft: 25.12.2026
---
# Was auf lange Sicht herauskommt
Auf dem Schulfest dreht man für 2 € ein Glücksrad. Manche gewinnen 8 €, viele gehen leer aus. Ob die nächste Person gewinnt, kann niemand vorhersagen. Wie viel der Stand nach 500 Spielen ungefähr eingenommen hat, dagegen recht gut.

Genau diese Verbindung ist das Thema: Der einzelne Ausgang ist zufällig, die Verteilung vieler Ausgänge folgt Regeln. Mit ihnen beurteilt man Glücksspiele, Versicherungen und Aussagen wie „70 % Regenwahrscheinlichkeit“.

Am Ende kannst du …

- zu einem Zufallsversuch eine Zufallsgröße und ihre Wahrscheinlichkeitsverteilung aufstellen,
- Wahrscheinlichkeiten für „genau“, „mindestens“ und „höchstens“ berechnen,
- Erwartungswert, Varianz und Standardabweichung berechnen und deuten,
- entscheiden, ob ein Spiel fair ist, und Aussagen über Zufall prüfen.

:::info BLF 2027
Dieser Lernbereich gehört zum verbindlichen Stoff der Klasse 10, ist aber von der BLF Mathematik im Schuljahr 2026/27 ausgenommen. Für Klassenarbeiten und die Oberstufe brauchst du ihn trotzdem. Das Grundwissen zu Wahrscheinlichkeiten aus den früheren Klassen kann in der BLF vorkommen: [Daten und Zufall](#/lektion/mat-g-daten).
:::

# Vom Ergebnis zur Zahl
Bei einem Zufallsversuch interessiert oft nicht das genaue Ergebnis, sondern eine Zahl, die dazugehört: der Gewinn, die Anzahl der Treffer, die Augensumme. Eine **Zufallsgröße** $X$ ordnet jedem Ergebnis eines Zufallsversuchs eine reelle Zahl zu.

Wirft man drei Münzen und zählt die Wappen, dann ist $X$ die Anzahl der Wappen. Zu den Ergebnissen WZZ, ZWZ und ZZW gehört jeweils derselbe Wert $X = 1$. Kann $X$ nur einzelne, abzählbare Werte annehmen, heißt die Zufallsgröße **diskret**. Die Körpergröße einer zufällig gewählten Person ist dagegen nicht diskret, denn zwischen zwei Größen sind beliebig viele weitere möglich.

Die **Wahrscheinlichkeitsverteilung** gibt zu jedem Wert $x_i$ an, mit welcher Wahrscheinlichkeit $P(X = x_i)$ er auftritt.

:::beispiel Drei Münzen
Es gibt $2 \cdot 2 \cdot 2 = 8$ gleich wahrscheinliche Ergebnisse. Man zählt, wie viele zu jedem Wert gehören:

| $x_i$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Ergebnisse | ZZZ | WZZ, ZWZ, ZZW | WWZ, WZW, ZWW | WWW |
| $P(X = x_i)$ | $\frac18$ | $\frac38$ | $\frac38$ | $\frac18$ |

Die Summe ist $\frac18 + \frac38 + \frac38 + \frac18 = 1$.
:::

:::merke Kontrolle jeder Verteilung
Die Wahrscheinlichkeiten aller Werte einer Zufallsgröße ergeben zusammen 1.
:::

## So stellst du eine Verteilung auf
1. Alle Werte notieren, die $X$ annehmen kann.
2. Zu jedem Wert die passenden Ergebnisse suchen.
3. Ihre Wahrscheinlichkeiten berechnen, entweder durch Abzählen (wenn alle Ergebnisse gleich wahrscheinlich sind) oder mit den Pfadregeln.
4. Prüfen, ob die Summe 1 ist.

Zur Erinnerung die beiden **Pfadregeln** am Baumdiagramm: Längs eines Pfades wird **multipliziert**. Gehören mehrere Pfade zu einem Ereignis, werden ihre Wahrscheinlichkeiten **addiert**.

:::beispiel Kugeln ziehen ohne Zurücklegen
In einer Urne liegen 4 rote und 6 blaue Kugeln. Man zieht nacheinander 3 Kugeln, ohne sie zurückzulegen. $X$ ist die Anzahl der roten.

$P(X = 0) = \frac{6}{10} \cdot \frac59 \cdot \frac48 = \frac{120}{720} = \frac16$

$P(X = 1) = 3 \cdot \frac{4}{10} \cdot \frac69 \cdot \frac58 = \frac{360}{720} = \frac12$. Der Faktor 3 steht da, weil die rote Kugel an erster, zweiter oder dritter Stelle kommen kann. Alle drei Pfade haben dieselbe Wahrscheinlichkeit.

$P(X = 2) = 3 \cdot \frac{4}{10} \cdot \frac39 \cdot \frac68 = \frac{216}{720} = \frac{3}{10}$

$P(X = 3) = \frac{4}{10} \cdot \frac39 \cdot \frac28 = \frac{24}{720} = \frac{1}{30}$

Kontrolle: $\frac{5}{30} + \frac{15}{30} + \frac{9}{30} + \frac{1}{30} = 1$.
:::

# Verteilungen zeichnen
Es gibt zwei übliche Darstellungen:

- Im **Stabdiagramm** steht über jedem Wert ein dünner Stab. Seine **Höhe** ist die Wahrscheinlichkeit.
- Im **Histogramm** stehen Rechtecke lückenlos nebeneinander. Die Wahrscheinlichkeit ist ihre **Fläche**. Haben alle Rechtecke die Breite 1, stimmen Fläche und Höhe zahlenmäßig überein. Die Gesamtfläche ist 1.

Das Modell zeigt die Verteilung der Augensumme mehrerer Würfel. Die Balken sind die berechneten Wahrscheinlichkeiten, die Punkte die gewürfelten relativen Häufigkeiten. Bearbeite nacheinander:

- Stelle 2 Würfel ein. Warum ist die 7 am wahrscheinlichsten?
- Würfle erst 10-mal, dann mehrmals 1000-mal. Was passiert mit den Punkten?
- Vergleiche danach 1, 2 und 5 Würfel. Wie ändert sich die Form?

::vis wuerfel

Zur 7 gehören sechs der 36 möglichen Paare: (1;6), (2;5), (3;4), (4;3), (5;2), (6;1). Zur 2 gehört nur (1;1). Bei wenigen Würfen streuen die Punkte stark, bei vielen rücken sie an die Balken heran. Das ist das empirische Gesetz der großen Zahlen: Die relative Häufigkeit stabilisiert sich bei sehr vielen Wiederholungen in der Nähe der Wahrscheinlichkeit.

# Genau, mindestens, höchstens
Diese Wörter entscheiden darüber, welche Wahrscheinlichkeiten addiert werden. Beispiel: $X$ kann die Werte 0, 1, 2, 3, 4 annehmen.

| Formulierung | Zeichen | Werte |
|---|---|---|
| genau 2 | $X = 2$ | 2 |
| mindestens 2 | $X \ge 2$ | 2, 3, 4 |
| höchstens 2 | $X \le 2$ | 0, 1, 2 |
| mehr als 2 | $X > 2$ | 3, 4 |
| weniger als 2 | $X < 2$ | 0, 1 |

Oft spart das **Gegenereignis** Arbeit. „Mindestens 1“ ist das Gegenteil von „keins“, daher gilt $P(X \ge 1) = 1 - P(X = 0)$.

:::beispiel Raten im Test
Ein Test hat 4 Fragen mit je 3 Antworten, von denen genau eine stimmt. Leo rät alle. Er trifft jede Frage mit $\frac13$ und verfehlt sie mit $\frac23$. $X$ ist die Anzahl der richtigen Antworten.

**Genau 3:** Die eine falsche Antwort kann bei jeder der vier Fragen liegen, das sind 4 Pfade.

$$P(X = 3) = 4 \cdot \left(\tfrac13\right)^3 \cdot \tfrac23 = \tfrac{8}{81}$$

**Mindestens 3:** $P(X \ge 3) = P(X=3) + P(X=4) = \frac{8}{81} + \frac{1}{81} = \frac{9}{81} = \frac19 \approx 11{,}1\,\%$

**Mindestens 1:** $P(X \ge 1) = 1 - \left(\frac23\right)^4 = 1 - \frac{16}{81} = \frac{65}{81} \approx 80{,}2\,\%$
:::

:::fehler Das falsche Gegenereignis
Das Gegenteil von „mindestens 2“ ist nicht „höchstens 2“, sondern „höchstens 1“. Der Wert 2 darf nicht auf beiden Seiten vorkommen.
:::

:::info Verteilungsfunktion
Addiert man der Reihe nach auf, erhält man zu jedem Wert $x$ die Wahrscheinlichkeit $P(X \le x)$. Diese Zuordnung heißt Verteilungsfunktion. Bei den drei Münzen: $P(X \le 0) = \frac18$, $P(X \le 1) = \frac48$, $P(X \le 2) = \frac78$, $P(X \le 3) = 1$. In einer Tabellenkalkulation ist das eine Spalte mit fortlaufenden Summen.
:::

# Der Erwartungswert als Durchschnitt auf lange Sicht
Aus der Statistik kennst du das arithmetische Mittel. Hat man die Werte schon ausgezählt, multipliziert man jeden Wert mit seiner relativen Häufigkeit und addiert:

$$\bar{x} = x_1 \cdot h_1 + x_2 \cdot h_2 + \dots + x_k \cdot h_k$$

Bei sehr vielen Wiederholungen liegen die relativen Häufigkeiten $h_i$ nahe bei den Wahrscheinlichkeiten $P(X = x_i)$. Ersetzt man sie, wird aus dem Mittelwert der Daten eine Vorhersage für den Mittelwert. Das ist der **Erwartungswert**.

:::formel Erwartungswert
$$E(X) = \mu = x_1 \cdot P(X = x_1) + x_2 \cdot P(X = x_2) + \dots + x_k \cdot P(X = x_k)$$

$x_i$ sind die Werte der Zufallsgröße. $E(X)$ gibt an, welcher Durchschnittswert bei sehr vielen Wiederholungen zu erwarten ist.
:::

Beim Wurf eines Würfels ist $E(X) = \frac{1 + 2 + 3 + 4 + 5 + 6}{6} = 3{,}5$.

:::fehler Erwartungswert wörtlich genommen
„Erwartungswert 3,5“ heißt nicht, dass man eine 3,5 würfeln kann oder dass 3,5 das wahrscheinlichste Ergebnis ist. Gemeint ist der Durchschnitt vieler Würfe. Prüfe das im Modell mit einem Würfel: Der Mittelwert der Würfe nähert sich 3,5.
:::

| | Arithmetisches Mittel $\bar{x}$ | Erwartungswert $E(X)$ |
|---|---|---|
| gehört zu | einer Datenreihe | einer Zufallsgröße |
| Gewichte | relative Häufigkeiten | Wahrscheinlichkeiten |
| wann bekannt | nach dem Versuch | vor dem Versuch |
| bei Wiederholung | schwankt | bleibt gleich |

# Varianz und Standardabweichung messen das Risiko
Zwei Spiele mit je 1 € Einsatz:

- **Spiel A:** Mit Wahrscheinlichkeit $\frac12$ macht man 1 € Gewinn, sonst 1 € Verlust.
- **Spiel B:** Mit Wahrscheinlichkeit $\frac{1}{100}$ macht man 99 € Gewinn, sonst 1 € Verlust.

Beide haben den Erwartungswert 0 €, denn $1 \cdot \frac12 - 1 \cdot \frac12 = 0$ und $99 \cdot \frac{1}{100} - 1 \cdot \frac{99}{100} = 0$. Trotzdem fühlen sie sich völlig verschieden an. Der Unterschied liegt darin, wie weit die Werte vom Erwartungswert entfernt liegen können.

Die **Varianz** misst das: Man nimmt die Abweichung jedes Wertes von $\mu$, quadriert sie und bildet den Erwartungswert dieser Quadrate. Quadriert wird, weil sich positive und negative Abweichungen sonst aufheben würden. Die **Standardabweichung** ist die Wurzel daraus und hat wieder dieselbe Einheit wie $X$.

:::formel Varianz und Standardabweichung
$$V(X) = (x_1 - \mu)^2 \cdot P(X = x_1) + \dots + (x_k - \mu)^2 \cdot P(X = x_k) \qquad \sigma = \sqrt{V(X)}$$

$\mu$ ist der Erwartungswert. Je größer $\sigma$, desto stärker streuen die Werte um $\mu$.
:::

**Spiel A:** $V = (1-0)^2 \cdot \frac12 + (-1-0)^2 \cdot \frac12 = 1$, also $\sigma = 1$ €.

**Spiel B:** $V = 99^2 \cdot \frac{1}{100} + (-1)^2 \cdot \frac{99}{100} = 98{,}01 + 0{,}99 = 99$, also $\sigma \approx 9{,}95$ €.

Spiel B hat bei gleichem Erwartungswert eine fast zehnmal so große Standardabweichung, also ein viel höheres Risiko.

:::beispiel Rechnen mit der Tabelle
$X$ ist die Anzahl der Wappen bei drei Münzen.

| $x_i$ | $P(X = x_i)$ | $x_i \cdot P$ | $(x_i - \mu)^2$ | $(x_i - \mu)^2 \cdot P$ |
|---|---|---|---|---|
| 0 | 0,125 | 0 | 2,25 | 0,28125 |
| 1 | 0,375 | 0,375 | 0,25 | 0,09375 |
| 2 | 0,375 | 0,75 | 0,25 | 0,09375 |
| 3 | 0,125 | 0,375 | 2,25 | 0,28125 |
| Summe | 1 | $\mu = 1{,}5$ | | $V = 0{,}75$ |

$\sigma = \sqrt{0{,}75} \approx 0{,}87$. Genau diese Spalten legst du auch in einer Tabellenkalkulation an. Erst muss $\mu$ feststehen, dann folgt die vierte Spalte.
:::

# Wann ein Spiel fair ist
Bei Glücksspielen untersucht man den **Gewinn** $G$ aus Sicht der spielenden Person: Auszahlung minus Einsatz. Er kann negativ sein.

:::merke Faires Spiel
Ein Spiel ist fair, wenn der Erwartungswert des Gewinns null ist, wenn also Einsatz und erwartete Auszahlung gleich groß sind.
:::

:::beispiel Das Glücksrad vom Schulfest
Einsatz 2 €. Auf $\frac18$ des Rades steht 8 €, auf $\frac38$ stehen 2 €, auf der übrigen Hälfte 0 €.

| Gewinn $g$ in € | 6 | 0 | −2 |
|---|---|---|---|
| $P(G = g)$ | $\frac18$ | $\frac38$ | $\frac12$ |

$$E(G) = 6 \cdot \tfrac18 + 0 \cdot \tfrac38 - 2 \cdot \tfrac12 = -0{,}25$$

Pro Spiel verliert man im Durchschnitt 25 Cent. Das Spiel ist nicht fair, sondern bringt dem Stand bei 500 Spielen ungefähr 125 € ein.

**Fair machen:** Der Hauptpreis $z$ muss $\frac18 z + \frac38 \cdot 2 = 2$ erfüllen. Das ergibt $\frac18 z = 1{,}25$, also $z = 10$ €. Oder man senkt den Einsatz auf 1,75 €.
:::

Alle gewerblichen Glücksspiele sind aus Sicht der Spielenden unfair, sonst könnte der Anbieter nicht davon leben. Beim Roulette gibt es 37 gleich wahrscheinliche Felder, 18 rote, 18 schwarze und die grüne Null. Setzt man 1 € auf Rot, ist $E(G) = 1 \cdot \frac{18}{37} - 1 \cdot \frac{19}{37} = -\frac{1}{37} \approx -0{,}027$ €. Das klingt nach wenig. Wer den Einsatz aber immer wieder neu setzt, zahlt diesen Anteil bei jeder Runde.

# Was Aussagen über Zufall wirklich bedeuten
| Aussage | Was daran stimmt und was nicht |
|---|---|
| „Morgen regnet es mit 70 %.“ | Bei vergleichbaren Wetterlagen fällt in etwa 70 von 100 Fällen Regen. Es heißt nicht, dass es 70 % des Tages oder auf 70 % der Fläche regnet. Bleibt es trocken, war die Vorhersage nicht automatisch falsch. |
| „Fünfmal Rot, jetzt ist Schwarz dran.“ | Falsch. Die Kugel hat kein Gedächtnis. Die Wahrscheinlichkeit ist bei jeder Runde gleich. |
| „Entweder ich gewinne oder nicht, also fifty-fifty.“ | Falsch. Zwei mögliche Ausgänge sind nicht automatisch gleich wahrscheinlich. |
| „Irgendwer gewinnt immer, warum nicht ich?“ | Dass jemand gewinnt, ist bei Millionen Tipps wahrscheinlich. Für einen einzelnen Tipp bleibt die Chance winzig. |
| „Die 13 kam lange nicht, die ist überfällig.“ | Falsch. Relative Häufigkeiten nähern sich der Wahrscheinlichkeit, weil neue Ziehungen alte überdecken, nicht weil sie ausgeglichen werden. |

:::alltag Versicherung als „unfaires“ Spiel
Auch bei einer Versicherung ist der Erwartungswert für die Kundschaft negativ, denn Verwaltung und Gewinn müssen bezahlt werden. Trotzdem kann sie sinnvoll sein: Sie tauscht ein seltenes, aber ruinöses Risiko gegen einen kleinen, sicheren Betrag. Bei Schäden, die man selbst bezahlen könnte, lohnt sie sich im Durchschnitt nicht. Der Erwartungswert allein entscheidet also nicht, aber er gehört zur Entscheidung dazu.
:::

# Das Wichtigste
:::begriffe
Zufallsgröße :: Zuordnung, die jedem Ergebnis eines Zufallsversuchs eine reelle Zahl gibt
Diskret :: nur einzelne, abzählbare Werte sind möglich
Wahrscheinlichkeitsverteilung :: Zuordnung der Wahrscheinlichkeiten zu allen Werten einer Zufallsgröße
Histogramm :: Darstellung mit aneinanderstoßenden Rechtecken, deren Flächen die Wahrscheinlichkeiten sind
Gegenereignis :: alles, was nicht zum betrachteten Ereignis gehört; seine Wahrscheinlichkeit ist 1 minus die des Ereignisses
Erwartungswert :: mit den Wahrscheinlichkeiten gewichteter Durchschnitt der Werte
Varianz :: erwartete quadratische Abweichung vom Erwartungswert
Standardabweichung :: Wurzel aus der Varianz, Maß für Streuung und Risiko
Faires Spiel :: Spiel, bei dem der Erwartungswert des Gewinns null ist
:::

:::merke Pfadregeln
Längs eines Pfades multiplizieren, verschiedene Pfade eines Ereignisses addieren.
:::

:::merke Mindestens eins
$P(\text{mindestens ein Treffer}) = 1 - P(\text{kein Treffer})$
:::

# Aufgaben
:::aufgabe Fehlende Wahrscheinlichkeit (ohne Hilfsmittel) | 1
Eine Zufallsgröße hat folgende Verteilung:

| $x_i$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $P(X = x_i)$ | 0,1 | 0,35 | ? | 0,15 |

Wie groß ist $P(X = 2)$?
@zahl 0.4 0
@hilfe Welche Summe müssen alle Wahrscheinlichkeiten haben?
@loesung
$P(X = 2) = 1 - 0{,}1 - 0{,}35 - 0{,}15 = 0{,}4$
:::

:::aufgabe Erwartungswert (ohne Hilfsmittel) | 1
Berechne den Erwartungswert der Zufallsgröße aus der vorigen Aufgabe (Werte 0; 1; 2; 3 mit den Wahrscheinlichkeiten 0,1; 0,35; 0,4; 0,15).
@zahl 1.6 0
@hilfe Multipliziere jeden Wert mit seiner Wahrscheinlichkeit.
@loesung
$$E(X) = 0 \cdot 0{,}1 + 1 \cdot 0{,}35 + 2 \cdot 0{,}4 + 3 \cdot 0{,}15 = 0{,}35 + 0{,}8 + 0{,}45 = 1{,}6$$
@fehler $(0 + 1 + 2 + 3) : 4 = 1{,}5$ behandelt alle Werte, als wären sie gleich wahrscheinlich.
:::

:::aufgabe Gegenereignis (ohne Hilfsmittel) | 1
Ein Würfel wird 10-mal geworfen, $X$ zählt die Sechsen. Welches Ereignis ist das Gegenereignis zu „mindestens 3 Sechsen“?
@wahl
( ) höchstens 3 Sechsen
(x) höchstens 2 Sechsen
( ) genau 3 Sechsen
( ) mindestens 7 Sechsen
@hilfe Welche Anzahlen gehören zu „mindestens 3“? Was bleibt übrig?
@loesung
„Mindestens 3“ umfasst 3, 4, …, 10. Übrig bleiben 0, 1 und 2, also „höchstens 2 Sechsen“.
@fehler „Höchstens 3“ enthält die 3 ebenfalls. Ereignis und Gegenereignis dürfen sich nicht überschneiden.
:::

:::aufgabe Zwei Münzen (ohne Hilfsmittel) | 2
Zwei Münzen werden geworfen, $X$ ist die Anzahl der Wappen. Stelle die Verteilung auf und berechne $E(X)$, $V(X)$ und $\sigma$. Beschreibe das Stabdiagramm.
@hilfe Es gibt vier gleich wahrscheinliche Ergebnisse.
@loesung
Ergebnisse: ZZ, ZW, WZ, WW. Daraus folgt $P(X=0) = \frac14$, $P(X=1) = \frac12$, $P(X=2) = \frac14$.

$$E(X) = 0 \cdot \tfrac14 + 1 \cdot \tfrac12 + 2 \cdot \tfrac14 = 1$$

$$V(X) = (0-1)^2 \cdot \tfrac14 + (1-1)^2 \cdot \tfrac12 + (2-1)^2 \cdot \tfrac14 = \tfrac12 \qquad \sigma = \sqrt{\tfrac12} \approx 0{,}71$$

Das Stabdiagramm hat drei Stäbe über 0, 1 und 2 mit den Höhen 0,25; 0,5; 0,25 und ist symmetrisch zu $x = 1$.
@fehler Drei Werte bedeuten nicht je $\frac13$. Zu $X = 1$ gehören zwei Ergebnisse.
:::

:::aufgabe Urne auswerten | 2
In einer Urne liegen 4 rote und 6 blaue Kugeln. Man zieht 3 ohne Zurücklegen, $X$ ist die Anzahl der roten. Die Verteilung kennst du aus dem Beispiel: $\frac16$; $\frac12$; $\frac{3}{10}$; $\frac{1}{30}$. Berechne den Erwartungswert und deute ihn.
@zahl 1.2 0.001
@hilfe Bringe die Brüche auf den Nenner 30.
@loesung
$$E(X) = 0 \cdot \tfrac{5}{30} + 1 \cdot \tfrac{15}{30} + 2 \cdot \tfrac{9}{30} + 3 \cdot \tfrac{1}{30} = \tfrac{36}{30} = 1{,}2$$

Zieht man sehr oft drei Kugeln (und legt sie danach jeweils zurück), sind im Durchschnitt 1,2 davon rot. Das passt zum Anteil der roten Kugeln: 40 % von 3 sind 1,2.
:::

:::aufgabe Daten und Modell vergleichen | 2
Ein Würfel wurde 60-mal geworfen:

| Augenzahl | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Häufigkeit | 8 | 12 | 9 | 11 | 7 | 13 |

Berechne das arithmetische Mittel, vergleiche es mit dem Erwartungswert und beurteile die Behauptung: „Der Würfel ist gezinkt, die 6 kam fast doppelt so oft wie die 5.“
@hilfe Wie oft ist jede Zahl bei 60 Würfen im Durchschnitt zu erwarten?
@loesung
$$\bar{x} = \frac{1 \cdot 8 + 2 \cdot 12 + 3 \cdot 9 + 4 \cdot 11 + 5 \cdot 7 + 6 \cdot 13}{60} = \frac{216}{60} = 3{,}6$$

Der Erwartungswert eines idealen Würfels ist 3,5. Die Abweichung von 0,1 ist klein.

Zu erwarten wären je 10 Würfe pro Zahl. Abweichungen von 2 oder 3 sind bei nur 60 Würfen ganz normal. Die Daten reichen nicht aus, um die Behauptung zu stützen. Dafür müsste man sehr viel öfter würfeln und prüfen, ob die 6 dauerhaft zu häufig bleibt.
@fehler Aus einer Stichprobe folgt nicht, dass das Modell falsch ist. Mittelwerte schwanken, der Erwartungswert nicht.
:::

:::aufgabe Warten auf die Sechs | 3
Ein Würfel wird höchstens dreimal geworfen. Fällt eine Sechs, hört man sofort auf. $X$ ist die Anzahl der Würfe. Stelle die Verteilung auf und berechne den Erwartungswert auf zwei Nachkommastellen.
@zahl 2.53 0.01
@hilfe $X = 3$ tritt immer ein, wenn die ersten beiden Würfe keine Sechs waren.
@loesung
$P(X=1) = \frac16$, $P(X=2) = \frac56 \cdot \frac16 = \frac{5}{36}$, $P(X=3) = \frac56 \cdot \frac56 = \frac{25}{36}$.

Beim dritten Wurf ist es egal, was fällt, denn danach ist auf jeden Fall Schluss. Kontrolle: $\frac{6 + 5 + 25}{36} = 1$.

$$E(X) = 1 \cdot \tfrac{6}{36} + 2 \cdot \tfrac{5}{36} + 3 \cdot \tfrac{25}{36} = \tfrac{91}{36} \approx 2{,}53$$
@fehler $P(X=3) = \left(\frac56\right)^2 \cdot \frac16$ zählt nur die Fälle mit einer Sechs im dritten Wurf. Dann ist die Summe nicht 1.
:::

:::aufgabe Tombola | 2
Ein Verein verkauft 500 Lose zu je 2 €. Es gibt einen Preis im Wert von 200 €, 10 Preise zu je 20 € und 50 Preise zu je 5 €. Berechne den Erwartungswert des Gewinns $G$ pro Los (Preis minus Lospreis) in Euro. Ist die Tombola fair?
@zahl -0.7 0.001 €
@hilfe Berechne erst, was der Verein pro Los im Durchschnitt auszahlt.
@loesung
Alle Preise zusammen sind $200 + 10 \cdot 20 + 50 \cdot 5 = 650$ € wert. Pro Los sind das $650 : 500 = 1{,}30$ €.

$$E(G) = 1{,}30 - 2 = -0{,}70$$

Pro Los verliert man im Durchschnitt 70 Cent. Die Tombola ist nicht fair. Der Verein nimmt insgesamt $1000 - 650 = 350$ € ein. Wer den Verein unterstützen möchte, kann das bewusst in Kauf nehmen.
@fehler Beim Gewinn muss der Lospreis abgezogen werden, auch bei den Gewinnlosen. Der Hauptpreis bringt 198 €, nicht 200 €.
:::

:::aufgabe Zusatzgarantie | 3
Ein Händler bietet zu einem Gerät für 9 € eine Zusatzgarantie an. Mit einer Wahrscheinlichkeit von 5 % geht das Gerät in der Garantiezeit kaputt, eine Reparatur kostet dann 120 €.

a) Berechne Erwartungswert und Standardabweichung der Reparaturkosten ohne Garantie.

b) Nimm begründet Stellung: Lohnt sich die Garantie?
@hilfe Die Zufallsgröße $K$ hat nur die Werte 0 und 120.
@loesung
a) $E(K) = 0 \cdot 0{,}95 + 120 \cdot 0{,}05 = 6$, also 6 €.

$$V(K) = (0 - 6)^2 \cdot 0{,}95 + (120 - 6)^2 \cdot 0{,}05 = 34{,}2 + 649{,}8 = 684 \qquad \sigma \approx 26{,}15$$

Die Standardabweichung beträgt rund 26 €.

b) Im Durchschnitt kosten Reparaturen 6 €, die Garantie kostet 9 €. Auf lange Sicht zahlt man mit Garantie also 3 € mehr. Dafür fällt das Risiko weg, auf einmal 120 € zahlen zu müssen. Wer 120 € verkraften kann, fährt ohne Garantie im Durchschnitt besser. Wer sich eine plötzliche Ausgabe nicht leisten kann, kauft für 3 € Sicherheit. Beide Entscheidungen lassen sich begründen, wichtig ist das Abwägen von Erwartungswert **und** Streuung.
:::

:::aufgabe Fairer Einsatz | 2
Man wirft zwei Würfel. Bei einem Pasch (zwei gleiche Zahlen) erhält man 12 € ausgezahlt, bei Augensumme 7 gibt es 3 €, sonst nichts. Bei welchem Einsatz in Euro ist das Spiel fair?
@zahl 2.5 0 €
@hilfe Wie viele der 36 Paare sind ein Pasch? Wie viele haben die Summe 7? Kann beides zugleich eintreten?
@loesung
Es gibt 6 Pasche und 6 Paare mit Augensumme 7. Ein Pasch hat immer eine gerade Summe, die Ereignisse überschneiden sich also nicht.

$$E(\text{Auszahlung}) = 12 \cdot \tfrac{6}{36} + 3 \cdot \tfrac{6}{36} = 2 + 0{,}5 = 2{,}5$$

Fair ist das Spiel bei einem Einsatz von **2,50 €**.
:::

:::aufgabe Aussagen prüfen | 2
Beurteile die Aussagen fachlich.

a) „Beim Münzwurf kam sechsmal hintereinander Zahl. Beim nächsten Mal ist Wappen wahrscheinlicher.“

b) „Die Vorhersage lautete 20 % Regen, und es hat geregnet. Der Wetterdienst lag also falsch.“

c) „Ich habe ein System: Nach jedem Verlust setze ich beim Roulette doppelt so viel, dann gewinne ich sicher.“
@hilfe Achte bei c) darauf, was bei einer langen Pechsträhne passiert.
@loesung
a) Falsch. Die Würfe beeinflussen einander nicht. Bei einer idealen Münze bleibt die Wahrscheinlichkeit für Wappen $\frac12$. Unwahrscheinlich war die Serie im Voraus, nicht ihre Fortsetzung.

b) Der Schluss ist nicht zulässig. 20 % bedeutet, dass bei solchen Wetterlagen in etwa einem von fünf Fällen Regen fällt. Dieser Fall ist eingetreten. Beurteilen lässt sich der Dienst nur über viele Vorhersagen: Regnet es bei „20 %“ tatsächlich in rund 20 % der Fälle?

c) Falsch. In jeder Runde ist der Erwartungswert negativ, und daran ändert die Höhe des Einsatzes nichts. Eine Verlustserie lässt den Einsatz exponentiell wachsen: Nach 10 Verlusten ab 1 € wären 1024 € fällig, um am Ende 1 € zu gewinnen. Geld und Tischlimit sind begrenzt, daher stehen vielen kleinen Gewinnen seltene, sehr hohe Verluste gegenüber.
:::
