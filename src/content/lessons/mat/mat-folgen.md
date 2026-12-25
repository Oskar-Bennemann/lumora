---
id: mat-folgen
fach: mat
titel: Zahlenfolgen und Grenzwert
kurz: Wie man Folgen von Zahlen beschreibt, wann sie Schranken haben und was es heißt, sich einem Grenzwert zu nähern.
minuten: 45
folge: 70
tags: arithmetische Folge, geometrische Folge, rekursiv, explizit, Schranke, beschränkt, Monotonie, Konvergenz, Limes
quellen: lp-mat, openstax-mat, vwv-blf
lehrplan: Klasse 10, Lernbereich 4: Funktionale Zusammenhänge. Zahlenfolgen als spezielle Funktionen, explizite und rekursive Bildungsvorschriften, Schranke und Grenzwert (verbindlich)
geprueft: 25.12.2026
---
# Schritt für Schritt statt fließend
Ein Ball fällt aus 2 m Höhe und springt jedes Mal auf 70 % der vorigen Höhe zurück. Die Höhen 2; 1,4; 0,98; 0,686; … bilden eine **Zahlenfolge**. Zwischen dem zweiten und dem dritten Aufprall gibt es keinen „2,5ten“ Aufprall, es zählen nur ganze Nummern.

Folgen beschreiben alles, was in Schritten abläuft: Jahre auf einem Konto, Bilder eines Films, Durchläufe eines Programms. Und sie führen zu einem der wichtigsten Begriffe der Mathematik, dem Grenzwert. Auf ihm baut in der Oberstufe die Differentialrechnung auf.

Am Ende kannst du …

- Folgen explizit und rekursiv beschreiben und zwischen beiden Formen wechseln,
- arithmetische und geometrische Folgen erkennen,
- Monotonie und Schranken untersuchen,
- anschaulich erklären, was ein Grenzwert ist, und ihn für einfache Folgen bestimmen.

:::info BLF 2027
Der Lernbereich 4 „Funktionale Zusammenhänge“, zu dem die Folgen gehören, ist verbindlicher Stoff der Klasse 10, aber von der BLF Mathematik im Schuljahr 2026/27 ausgenommen.
:::

# Eine Folge ist eine Funktion auf den natürlichen Zahlen
Eine Zahlenfolge $(a_n)$ ordnet jeder Nummer $n = 1, 2, 3, \dots$ genau eine Zahl $a_n$ zu. Sie ist also eine Funktion, deren Definitionsbereich nur aus natürlichen Zahlen besteht. $a_n$ heißt **Glied** der Folge, $n$ seine Nummer (der Index). Manchmal beginnt man auch bei $n = 0$, etwa bei einem Startwert.

Der Graph besteht deshalb aus einzelnen Punkten. Man darf sie nicht verbinden, denn zwischen den Nummern gibt es keine Glieder.

| $n$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $a_n = 3n - 1$ | 2 | 5 | 8 | 11 | 14 |
| $b_n = \frac1n$ | 1 | $\frac12$ | $\frac13$ | $\frac14$ | $\frac15$ |
| $c_n = (-1)^n$ | −1 | 1 | −1 | 1 | −1 |

:::fehler Nummer und Glied verwechselt
$a_4 = 11$ heißt: Das vierte Glied hat den Wert 11. Es heißt nicht, dass 4 der Wert ist. Bei $a_{n+1}$ wird die Nummer um 1 erhöht, bei $a_n + 1$ der Wert.
:::

# Explizite und rekursive Bildungsvorschrift
Eine **explizite** Vorschrift berechnet $a_n$ direkt aus $n$: Bei $a_n = 3n - 1$ ist $a_{100} = 299$, ohne dass man die anderen Glieder kennt.

Eine **rekursive** Vorschrift nennt das Anfangsglied und die Regel, wie das nächste Glied aus dem vorigen entsteht: $a_1 = 2$, $a_{n+1} = a_n + 3$. Für $a_{100}$ müsste man alle 99 Schritte ausführen. Dafür ist die Regel oft leichter zu finden, weil sie beschreibt, was in **einem** Schritt passiert.

Zwei Typen kommen besonders oft vor. Du kennst sie als lineares und exponentielles [Wachstum](#/lektion/mat-wachstum).

:::formel Arithmetische und geometrische Folge
| | arithmetisch | geometrisch |
|---|---|---|
| Kennzeichen | gleiche Differenz $d$ | gleicher Quotient $q$ |
| rekursiv | $a_{n+1} = a_n + d$ | $a_{n+1} = q \cdot a_n$ |
| explizit | $a_n = a_1 + (n-1) \cdot d$ | $a_n = a_1 \cdot q^{n-1}$ |

$a_1$ ist das erste Glied, $n = 1, 2, 3, \dots$ die Nummer, $q \neq 0$ und $a_1 \neq 0$.
:::

Warum $n - 1$ und nicht $n$? Vom ersten bis zum $n$-ten Glied sind es nur $n - 1$ Schritte, so wie zwischen fünf Zaunpfählen nur vier Zwischenräume liegen. Beginnt die Folge bei $n = 0$, sind es $n$ Schritte, dann gilt $a_n = a_0 + n \cdot d$ beziehungsweise $a_n = a_0 \cdot q^n$.

:::beispiel Von zwei Gliedern zur Vorschrift
Eine arithmetische Folge hat $a_3 = 11$ und $a_7 = 27$.

Von Nummer 3 bis Nummer 7 sind es 4 Schritte. Die Zunahme ist $27 - 11 = 16$, also $d = 4$. Zwei Schritte zurück liegt $a_1 = 11 - 2 \cdot 4 = 3$.

Explizit: $a_n = 3 + (n-1) \cdot 4 = 4n - 1$. Probe: $a_7 = 28 - 1 = 27$.
:::

Es gibt auch Folgen, die weder arithmetisch noch geometrisch sind, etwa die Quadratzahlen $n^2$ oder $\frac1n$. Mit einem MMS oder einer Tabellenkalkulation lässt sich jede dieser Folgen als Tabelle und als Punktgraph anzeigen.

# Monotonie und Schranken
**Monoton wachsend** heißt eine Folge, wenn kein Glied kleiner ist als sein Vorgänger: $a_{n+1} \ge a_n$ für alle $n$. Bei „$>$“ spricht man von **streng** monoton. Fallend ist entsprechend umgekehrt. Zum Nachweis untersucht man das Vorzeichen der Differenz $a_{n+1} - a_n$.

Eine Zahl $S$ heißt **obere Schranke**, wenn alle Glieder höchstens so groß sind: $a_n \le S$ für alle $n$. Eine **untere Schranke** liegt entsprechend unter allen Gliedern oder ist gleich einem von ihnen. Hat eine Folge beides, heißt sie **beschränkt**.

| Folge | obere Schranke | untere Schranke | beschränkt |
|---|---|---|---|
| $\frac1n$ | 1 | 0 | ja |
| $3n - 1$ | keine | 2 | nein |
| $(-1)^n$ | 1 | −1 | ja |
| $(-2)^n$ | keine | keine | nein |

Schranken sind nicht eindeutig: Auch 5 und 1000 sind obere Schranken von $\frac1n$. Interessant ist meist die kleinste obere und die größte untere.

:::beispiel Monotonie und Schranke nachweisen
Untersucht wird $a_n = \frac{n}{n+1}$, also $\frac12, \frac23, \frac34, \frac45, \dots$

**Monotonie:**

$$a_{n+1} - a_n = \frac{n+1}{n+2} - \frac{n}{n+1} = \frac{(n+1)^2 - n(n+2)}{(n+2)(n+1)} = \frac{1}{(n+2)(n+1)} > 0$$

Zähler und Nenner sind positiv, also ist die Folge streng monoton wachsend.

**Schranken:** Der Zähler ist immer kleiner als der Nenner, daher ist $a_n < 1$. Eine obere Schranke ist 1. Wegen der Monotonie ist das erste Glied das kleinste, eine untere Schranke ist $\frac12$.
:::

# Was ein Grenzwert ist
Die Glieder von $a_n = \frac{n}{n+1}$ rücken immer näher an die 1 heran:

| $n$ | 1 | 10 | 100 | 1000 | 10 000 |
|---|---|---|---|---|---|
| $a_n$ | 0,5 | 0,9091 | 0,9901 | 0,9990 | 0,9999 |
| Abstand zu 1 | 0,5 | 0,0909 | 0,0099 | 0,0010 | 0,0001 |

„Immer näher“ reicht als Erklärung aber nicht. Die Glieder kommen auch der Zahl 2 immer näher, ohne dass 2 der Grenzwert wäre. Entscheidend ist, dass der Abstand **beliebig klein** wird und klein **bleibt**.

Stell dir einen waagerechten Streifen um die Höhe 1 vor, zum Beispiel von 0,99 bis 1,01. Ab einer bestimmten Nummer liegen **alle** weiteren Punkte des Graphen in diesem Streifen. Der Abstand zu 1 ist $1 - \frac{n}{n+1} = \frac{1}{n+1}$, und das ist kleiner als 0,01, sobald $n + 1 > 100$ ist, also ab $n = 100$. Macht man den Streifen zehnmal schmaler, dauert es länger, aber es klappt wieder: ab $n = 1000$. Um die Zahl 2 gelingt das nicht. In den Streifen von 1,9 bis 2,1 kommt kein einziges Glied.

:::merke Grenzwert
Eine Folge hat den Grenzwert $g$, wenn in jedem noch so schmalen Streifen um $g$ ab einer bestimmten Nummer alle Glieder liegen. Man schreibt $\lim\limits_{n \to \infty} a_n = g$ und sagt: Die Folge konvergiert gegen $g$.
:::

Eine Folge ohne Grenzwert heißt **divergent**. Das kann zwei Gründe haben: Die Glieder wachsen über jede Grenze (wie $3n - 1$), oder sie pendeln, ohne sich festzulegen (wie $(-1)^n$).

Das Modell zeigt die Funktion $\frac1x$. Die Folge $\frac1n$ besteht aus den Punkten dieses Graphen bei $x = 1, 2, 3, \dots$ Setze $g = 1$: Wie lautet nun die waagerechte Asymptote, und welchen Grenzwert hat demnach die Folge $\frac1n + 1$? Was ändert sich am Grenzwert, wenn du $c = 3$ oder $c = -1$ wählst?

::vis graph start=inv nur=inv

Der Grenzwert der Folge entspricht der Höhe der waagerechten Asymptote. Der Faktor $c$ ändert nur, wie schnell und von welcher Seite sich die Punkte nähern, der Grenzwert von $\frac{c}{n} + 1$ bleibt 1.

:::fehler Grenzwert als erreichter Wert
Der Grenzwert muss kein Glied der Folge sein. $\frac1n$ wird nie 0, hat aber den Grenzwert 0. Umgekehrt ist es nicht verboten, ihn zu erreichen: Die konstante Folge 5; 5; 5; … hat den Grenzwert 5.
:::

:::fehler Schranke und Grenzwert verwechselt
Beschränkt heißt nicht konvergent. $(-1)^n$ hat die Schranken −1 und 1, aber keinen Grenzwert. Und nicht jede Schranke ist ein Grenzwert: 5 ist eine obere Schranke von $\frac1n$, der Grenzwert ist 0.
:::

# Grenzwerte einfacher Folgen bestimmen
Drei Bausteine reichen für viele Aufgaben:

:::formel Grundgrenzwerte
$$\lim_{n \to \infty} \frac1n = 0 \qquad \lim_{n \to \infty} q^n = 0 \text{ für } -1 < q < 1$$

Ist $q > 1$, wächst $q^n$ über jede Grenze. Für $q = 1$ ist die Folge konstant 1, für $q \le -1$ hat sie keinen Grenzwert.
:::

Bei Brüchen, in denen $n$ im Zähler und im Nenner steht, teilt man beide durch die höchste Potenz von $n$:

:::beispiel Bruch vereinfachen
$$\frac{4n - 1}{2n + 3} = \frac{4 - \frac1n}{2 + \frac3n}$$

Für großes $n$ gehen $\frac1n$ und $\frac3n$ gegen 0. Der Bruch nähert sich $\frac42 = 2$. Also $\lim\limits_{n \to \infty} \frac{4n-1}{2n+3} = 2$.

Kontrolle mit einer Zahl: Für $n = 1000$ ist $\frac{3999}{2003} \approx 1{,}9965$.
:::

Mit einem MMS kannst du Grenzwerte direkt berechnen oder Tabellen für sehr große $n$ erzeugen. Eine Tabelle liefert eine gute Vermutung, aber keinen Beweis, denn sie enthält immer nur endlich viele Glieder.

:::beispiel Beschränktes Wachstum als Folge
In einem Teich leben 500 Fische. Jedes Jahr werden 20 % gefangen, danach setzt man 150 neue ein. Rekursiv: $a_0 = 500$, $a_{n+1} = 0{,}8 \cdot a_n + 150$. Das ergibt 500; 550; 590; 622; 647,6; …

**Kandidat für den Grenzwert:** Wenn sich die Zahlen auf $g$ einpendeln, ändert ein weiterer Schritt nichts mehr: $g = 0{,}8g + 150$, also $0{,}2g = 150$ und $g = 750$.

**Explizit:** $a_n = 750 - 250 \cdot 0{,}8^n$. Weil $0{,}8^n$ gegen 0 geht, ist der Grenzwert tatsächlich 750.
:::

:::fehler Ansatz ohne Prüfung
Der Ansatz $g = 0{,}8g + 150$ findet nur einen Kandidaten. Bei $a_{n+1} = 2a_n - 3$ liefert er $g = 3$, mit $a_1 = 5$ lauten die Glieder aber 5; 7; 11; 19; … und wachsen über jede Grenze. Man muss prüfen, ob es überhaupt einen Grenzwert gibt.
:::

:::vertiefung Zwei berühmte Grenzwerte
**Kreiszahl:** Der halbe Umfang eines regelmäßigen $n$-Ecks im Einheitskreis ist $n \cdot \sin\frac{180°}{n}$. Für $n = 6$ erhält man 3, für $n = 12$ rund 3,1058, für $n = 96$ rund 3,1410. Der Grenzwert ist $\pi$. Mit dieser Idee hat Archimedes gearbeitet.

**Eulersche Zahl:** Die Folge $\left(1 + \frac1n\right)^n$ liefert für $n = 1$ den Wert 2, für $n = 10$ rund 2,5937, für $n = 1000$ rund 2,7169. Ihr Grenzwert ist $e \approx 2{,}7183$.
:::

:::info Ein nützlicher Satz
Ist eine Folge monoton **und** beschränkt, dann hat sie immer einen Grenzwert. Anschaulich: Wer nur steigen darf, aber nicht über eine Decke kommt, muss sich irgendwo unterhalb oder an der Decke einpendeln. Bewiesen wird das erst später.
:::

# Das Wichtigste
:::begriffe
Zahlenfolge :: Funktion, deren Definitionsbereich aus natürlichen Zahlen besteht
Glied :: einzelner Wert der Folge mit einer bestimmten Nummer
Explizite Vorschrift :: berechnet das n-te Glied direkt aus n
Rekursive Vorschrift :: Anfangsglied und Regel für den Schritt zum nächsten Glied
Arithmetische Folge :: Folge mit gleicher Differenz benachbarter Glieder
Geometrische Folge :: Folge mit gleichem Quotienten benachbarter Glieder
Obere Schranke :: Zahl, die von keinem Glied übertroffen wird
Beschränkt :: es gibt eine obere und eine untere Schranke
Konvergent :: die Folge hat einen Grenzwert
Divergent :: die Folge hat keinen Grenzwert
:::

:::merke Schritte zählen
Vom ersten bis zum $n$-ten Glied sind es $n - 1$ Schritte: $a_n = a_1 + (n-1)d$ und $a_n = a_1 \cdot q^{n-1}$.
:::

# Aufgaben
:::aufgabe Glied berechnen (ohne Hilfsmittel) | 1
Gegeben ist $a_n = 3n - 2$. Berechne $a_{10}$.
@zahl 28 0
@hilfe Setze die Nummer für $n$ ein.
@loesung
$a_{10} = 3 \cdot 10 - 2 = 28$
:::

:::aufgabe Rekursiv rechnen (ohne Hilfsmittel) | 1
Gegeben ist $a_1 = 5$ und $a_{n+1} = 2 \cdot a_n - 3$. Berechne $a_4$.
@zahl 19 0
@hilfe Berechne nacheinander das zweite, dritte und vierte Glied.
@loesung
$a_2 = 2 \cdot 5 - 3 = 7$, $a_3 = 2 \cdot 7 - 3 = 11$, $a_4 = 2 \cdot 11 - 3 = 19$.
@fehler 35 ist $a_5$. Vom ersten bis zum vierten Glied sind es drei Schritte, nicht vier.
:::

:::aufgabe Grenzwert ablesen (ohne Hilfsmittel) | 2
Welchen Grenzwert hat die Folge $a_n = \frac{6n + 5}{3n - 1}$?
@wahl
( ) 0
(x) 2
( ) −5
( ) sie hat keinen Grenzwert
@hilfe Teile Zähler und Nenner durch $n$.
@loesung
$\frac{6n+5}{3n-1} = \frac{6 + \frac5n}{3 - \frac1n}$. Für großes $n$ nähert sich das $\frac63 = 2$.
@fehler −5 entsteht, wenn man $n = 0$ einsetzt. Gefragt ist aber nach dem Verhalten für sehr große $n$. „Kein Grenzwert“ wählt, wer nur sieht, dass Zähler und Nenner beide wachsen.
:::

:::aufgabe Schranken und Grenzwert unterscheiden (ohne Hilfsmittel) | 2
Welche Aussagen über $a_n = 3 + \frac{(-1)^n}{n}$ stimmen?
@wahl
[x] Die Folge hat den Grenzwert 3.
[x] Die Folge ist beschränkt.
[ ] Die Folge ist monoton wachsend.
[ ] 3 ist eine obere Schranke.
[ ] Die Folge ist divergent, weil die Glieder hin und her springen.
@hilfe Berechne die ersten vier Glieder.
@loesung
Die Glieder sind $2;\ 3{,}5;\ 2\frac23;\ 3{,}25;\ \dots$ Sie springen um 3 herum, aber der Abstand $\frac1n$ geht gegen 0. Deshalb ist 3 der Grenzwert.

Alle Glieder liegen zwischen 2 und 3,5, die Folge ist also beschränkt. Sie ist nicht monoton, und 3 ist keine obere Schranke, weil zum Beispiel $a_2 = 3{,}5 > 3$ ist.
@fehler Springen allein verhindert keinen Grenzwert. Entscheidend ist, ob die Sprünge beliebig klein werden.
:::

:::aufgabe Explizite Form finden (ohne Hilfsmittel) | 2
Gib für beide Folgen eine rekursive und eine explizite Vorschrift an.

a) 80; 60; 45; 33,75; …

b) 17; 14; 11; 8; …
@hilfe Prüfe zuerst Differenzen, dann Quotienten.
@loesung
a) Die Quotienten sind $\frac{60}{80} = \frac{45}{60} = 0{,}75$. Die Folge ist geometrisch: $a_1 = 80$, $a_{n+1} = 0{,}75 \cdot a_n$ und $a_n = 80 \cdot 0{,}75^{n-1}$.

b) Die Differenz ist immer −3. Die Folge ist arithmetisch: $a_1 = 17$, $a_{n+1} = a_n - 3$ und $a_n = 17 + (n-1) \cdot (-3) = 20 - 3n$.
@fehler $80 \cdot 0{,}75^n$ liefert für $n = 1$ schon 60. Der Exponent muss $n - 1$ sein, wenn die Folge bei $n = 1$ beginnt.
:::

:::aufgabe Ab welcher Nummer? | 3
Die Folge $a_n = \frac{4n-1}{2n+3}$ hat den Grenzwert 2. Ab welcher Nummer $n$ ist der Abstand zum Grenzwert kleiner als 0,01?
@zahl 349 0
@hilfe Zeige zuerst, dass der Abstand gleich $\frac{7}{2n+3}$ ist.
@loesung
$$2 - \frac{4n-1}{2n+3} = \frac{4n + 6 - 4n + 1}{2n+3} = \frac{7}{2n+3}$$

$\frac{7}{2n+3} < 0{,}01$ gilt, wenn $2n + 3 > 700$ ist, also $2n > 697$ und $n > 348{,}5$. Ab $n = 349$ ist der Abstand kleiner als 0,01. Weil der Nenner weiter wächst, bleibt das für alle späteren Glieder so.
@fehler Beim Subtrahieren muss der ganze Zähler in Klammern: $4n + 6 - (4n - 1)$. Sonst erhält man 5 statt 7.
:::

:::aufgabe Hüpfender Ball | 2
Ein Ball fällt aus 2 m Höhe und springt jeweils auf 70 % der vorigen Höhe zurück. Nach wie vielen Aufprallen erreicht er zum ersten Mal nicht mehr 10 cm Höhe?
@zahl 9 0 Aufpralle
@hilfe Beginne mit $h_0 = 2$ m vor dem ersten Aufprall. Nach $n$ Aufprallen ist $n$-mal mit 0,7 multipliziert worden.
@loesung
$h_n = 2 \cdot 0{,}7^n$. Gesucht ist $2 \cdot 0{,}7^n < 0{,}1$, also $0{,}7^n < 0{,}05$.

$h_8 = 2 \cdot 0{,}7^8 \approx 0{,}115$ und $h_9 \approx 0{,}081$ (in m). Nach dem **9. Aufprall** bleibt der Ball unter 10 cm. Mit dem Logarithmus: $n > \frac{\ln 0{,}05}{\ln 0{,}7} \approx 8{,}4$.
@fehler Die Einheiten müssen zusammenpassen: 10 cm sind 0,1 m.
:::

:::aufgabe Sitzreihen | 2
In einem Theater hat die erste Reihe 20 Plätze, jede weitere 2 Plätze mehr. Es gibt 18 Reihen. Wie viele Plätze hat die letzte Reihe, und wie viele sind es insgesamt? Trage die **Gesamtzahl** ein.
@zahl 666 0 Plätze
@hilfe Fasse die erste und die letzte Reihe zusammen, dann die zweite und die vorletzte.
@loesung
$a_{18} = 20 + 17 \cdot 2 = 54$. Die letzte Reihe hat 54 Plätze.

Erste und letzte Reihe haben zusammen $20 + 54 = 74$ Plätze, zweite und vorletzte ebenfalls ($22 + 52$). Aus 18 Reihen werden 9 solche Paare: $9 \cdot 74 = 666$.
@fehler $20 + 18 \cdot 2 = 56$ macht einen Schritt zu viel.
:::

:::aufgabe Wasserreinigung | 3
Ein Becken enthält 1000 g eines Schadstoffs. Jeden Tag entfernt eine Anlage 30 % der vorhandenen Menge. Durch einen Zufluss kommen danach täglich 60 g hinzu.

a) Stelle eine rekursive Vorschrift auf und berechne die Mengen nach 1, 2 und 3 Tagen.

b) Welcher Menge nähert sich der Schadstoff auf lange Sicht?

c) Prüfe, dass $a_n = 200 + 800 \cdot 0{,}7^n$ zur Rekursion passt, und bestätige damit b).
@hilfe Auf lange Sicht gleichen sich Abbau und Zufluss aus.
@loesung
a) $a_0 = 1000$, $a_{n+1} = 0{,}7 \cdot a_n + 60$. Es folgt $a_1 = 760$, $a_2 = 592$, $a_3 = 474{,}4$ (in g).

b) $g = 0{,}7g + 60$, also $0{,}3g = 60$ und $g = 200$. Die Menge nähert sich 200 g.

c) Startwert: $a_0 = 200 + 800 = 1000$. Schritt: Setzt man $a_n$ in die Rekursion ein, erhält man

$$0{,}7 \cdot (200 + 800 \cdot 0{,}7^n) + 60 = 140 + 800 \cdot 0{,}7^{n+1} + 60 = 200 + 800 \cdot 0{,}7^{n+1} = a_{n+1}$$

Beides stimmt. Weil $0{,}7^n$ gegen 0 geht, ist der Grenzwert 200 g. Die Folge fällt streng monoton und hat 200 als untere Schranke. Ganz sauber wird das Becken so nie, dafür müsste der Zufluss gestoppt werden.
:::

:::aufgabe Beschränkt, aber ohne Grenzwert | 2
Erkläre an der Folge $a_n = (-1)^n$, warum eine beschränkte Folge keinen Grenzwert haben muss. Nutze die Vorstellung vom Streifen.
@hilfe Kann ein Streifen der Gesamtbreite 1 gleichzeitig −1 und 1 enthalten?
@loesung
Alle Glieder sind −1 oder 1, also ist die Folge beschränkt (Schranken −1 und 1).

Hätte sie einen Grenzwert $g$, müssten in jedem Streifen um $g$ ab einer Nummer **alle** Glieder liegen. Wähle den Streifen von $g - 0{,}5$ bis $g + 0{,}5$. Er hat die Breite 1. Die Werte −1 und 1 liegen aber 2 auseinander, passen also nie beide hinein. Da die Folge immer wieder beide Werte annimmt, liegen nie alle weiteren Glieder im Streifen. Es gibt keinen Grenzwert.
@fehler „Die Folge hat zwei Grenzwerte, −1 und 1“ ist falsch. Eine Folge hat höchstens einen Grenzwert.
:::

:::aufgabe Wurzelziehen mit einer Folge | 3
Die Folge $x_1 = 1$, $x_{n+1} = \frac12\left(x_n + \frac{3}{x_n}\right)$ konvergiert.

a) Berechne $x_2$, $x_3$ und $x_4$.

b) Bestimme den Grenzwert $g$ mit dem Ansatz $x_{n+1} = x_n = g$.
@hilfe Multipliziere die Gleichung für $g$ mit $2g$.
@loesung
a) $x_2 = \frac12(1 + 3) = 2$, $x_3 = \frac12\left(2 + \frac32\right) = 1{,}75$, $x_4 = \frac12\left(1{,}75 + \frac{3}{1{,}75}\right) \approx 1{,}73214$.

b) Aus $g = \frac12\left(g + \frac3g\right)$ folgt nach Multiplizieren mit $2g$: $2g^2 = g^2 + 3$, also $g^2 = 3$. Alle Glieder sind positiv, daher ist $g = \sqrt3 \approx 1{,}73205$.

Schon das vierte Glied stimmt auf drei Nachkommastellen. Dieses Verfahren heißt Heron-Verfahren. Dass die Folge konvergiert, war hier vorgegeben, sonst müsste man es noch zeigen.
:::
