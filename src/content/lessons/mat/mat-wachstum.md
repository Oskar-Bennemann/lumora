---
id: mat-wachstum
fach: mat
titel: Wachstum und Exponentialfunktionen
kurz: Wie man lineares, exponentielles und beschränktes Wachstum erkennt, beschreibt und für Vorhersagen nutzt.
minuten: 45
folge: 10
tags: Wachstumsfaktor, Zerfall, Halbwertszeit, Verdopplungszeit, rekursiv, explizit, Regression, Sättigung, logistisch, eulersche Zahl
quellen: lp-mat, openstax-mat, vwv-blf
blf: mathe
lehrplan: Klasse 10, Lernbereich 1: Wachstumsvorgänge und periodische Vorgänge. Exponentialfunktionen, rekursive und explizite Beschreibung, Einfluss von Parametern, exponentielle Regression (verbindlich); beschränktes Wachstum (Einblick)
geprueft: 25.12.2026
---
# Zwei Arten zu wachsen
Auf einem Sparbuch liegen 200 €. Bekommst du jedes Jahr 10 € geschenkt, wächst der Betrag anders, als wenn du jedes Jahr 5 % Zinsen auf das gesamte Guthaben erhältst. Am Anfang merkt man fast nichts davon, denn 5 % von 200 € sind ebenfalls 10 €. Nach vielen Jahren ist der Unterschied riesig.

Dasselbe Muster steckt in Bakterienkulturen, Bevölkerungszahlen, Medikamenten im Blut und radioaktiven Stoffen. Wer es erkennt, kann aus wenigen Angaben Vorhersagen berechnen und beurteilen, wie weit man ihnen trauen darf.

Am Ende kannst du …

- an einer Tabelle erkennen, ob ein Vorgang linear oder exponentiell verläuft,
- einen Wachstumsvorgang rekursiv und explizit beschreiben,
- Eigenschaften von Exponentialfunktionen nennen und den Einfluss von Parametern erklären,
- beschränktes Wachstum mit einer Sättigungsgrenze beschreiben,
- mit einer exponentiellen Regression aus Messwerten eine Funktion gewinnen und ihre Grenzen beurteilen.

# Gleiche Differenz oder gleicher Quotient
Hier sind beide Sparmodelle nebeneinander (gerundet auf Cent):

| Jahr | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Geschenk: jedes Jahr 10 € | 200 | 210 | 220 | 230 | 240 | 250 |
| Zinsen: jedes Jahr 5 % | 200 | 210 | 220,50 | 231,53 | 243,10 | 255,26 |

In der ersten Zeile ist die **Differenz** benachbarter Werte immer 10. Das ist **lineares Wachstum**.

In der zweiten Zeile werden die Differenzen größer: 10; 10,50; 11,03; … Gleich bleibt dort der **Quotient**: $\frac{210}{200} = \frac{220{,}50}{210} = 1{,}05$. Das ist **exponentielles Wachstum**. Der Grund: Der Zuwachs ist immer derselbe Anteil vom aktuellen Bestand. Ist der Bestand größer, wird also auch der Zuwachs größer.

Die Zahl 1,05 heißt **Wachstumsfaktor** $a$. Man erhält sie aus dem Prozentsatz: Nach einem Jahr sind noch alle 100 % da und 5 % kommen hinzu, zusammen 105 % = 1,05.

| Änderung pro Zeitschritt | Wachstumsfaktor $a$ | Vorgang |
|---|---|---|
| Zunahme um 5 % | $1 + 0{,}05 = 1{,}05$ | Wachstum |
| Zunahme um 120 % | $1 + 1{,}20 = 2{,}20$ | Wachstum |
| Abnahme um 8 % | $1 - 0{,}08 = 0{,}92$ | Zerfall |
| Halbierung | $0{,}5$ | Zerfall |

:::merke Linear oder exponentiell
Bei gleichen Zeitschritten gilt: Gleiche Differenz bedeutet lineares Wachstum, gleicher Quotient bedeutet exponentielles Wachstum.
:::

:::fehler Prozentsatz statt Faktor eingesetzt
Bei 4 % Zunahme mit $a = 0{,}04$ zu rechnen, lässt den Bestand auf 4 % schrumpfen. Mit $a = 1{,}4$ wären es 40 % Zunahme. Richtig ist $a = 1{,}04$.
:::

Prozentrechnung wiederholst du in [Rechnen, Brüche, Prozente](#/lektion/mat-g-rechnen).

# Rekursiv oder explizit beschreiben
Es gibt zwei Wege, denselben Vorgang aufzuschreiben.

**Rekursiv** heißt: Man gibt den Startwert an und sagt, wie aus einem Wert der nächste entsteht. $B(n)$ ist der Bestand nach $n$ Schritten.

- linear: $B(n+1) = B(n) + d$, im Beispiel $B(0) = 200$ und $B(n+1) = B(n) + 10$
- exponentiell: $B(n+1) = a \cdot B(n)$, im Beispiel $B(0) = 200$ und $B(n+1) = 1{,}05 \cdot B(n)$

**Explizit** heißt: Man berechnet $B(n)$ direkt aus $n$, ohne die Zwischenwerte. Die explizite Form folgt aus der rekursiven. Nach einem Schritt ist mit $a$ einmal multipliziert worden, nach zwei Schritten zweimal, nach $n$ Schritten $n$-mal:

$$B(1) = a \cdot B(0), \quad B(2) = a \cdot a \cdot B(0) = a^2 \cdot B(0), \quad \dots, \quad B(n) = B(0) \cdot a^n$$

:::formel Lineares und exponentielles Wachstum
$$\text{linear: } B(n) = B(0) + d \cdot n \qquad \text{exponentiell: } B(n) = B(0) \cdot a^n$$

$B(0)$ ist der Anfangswert, $n$ die Zahl der Zeitschritte, $d$ die Änderung pro Schritt, $a$ der Wachstumsfaktor pro Schritt ($a > 0$, $a \neq 1$). $n$ und $a$ müssen zum selben Zeitschritt gehören.
:::

Die rekursive Form passt gut zu einer Tabellenkalkulation, weil jede Zelle auf die Zelle darüber zugreift. Die explizite Form ist besser, wenn man nur einen fernen Wert braucht oder auch Zwischenzeiten wie 2,5 Jahre einsetzen will.

# Die Exponentialfunktion und ihre Eigenschaften
Lässt man für den Exponenten alle reellen Zahlen zu, entsteht aus dem Wachstum eine Funktion.

Eine Funktion mit $f(x) = a^x$ und $a > 0$, $a \neq 1$ heißt **Exponentialfunktion** zur **Basis** $a$. Die Variable steht im Exponenten. Das unterscheidet sie von der Potenzfunktion $x^2$, bei der die Variable in der Basis steht.

| $x$ | −2 | −1 | 0 | 1 | 2 | 3 |
|---|---|---|---|---|---|---|
| $2^x$ | $\frac14$ | $\frac12$ | 1 | 2 | 4 | 8 |
| $\left(\frac12\right)^x$ | 4 | 2 | 1 | $\frac12$ | $\frac14$ | $\frac18$ |

Aus der Tabelle und den Potenzgesetzen folgen die Eigenschaften:

- **Definitionsbereich** ist $\mathbb{R}$, **Wertebereich** sind alle positiven reellen Zahlen. Eine positive Basis hoch irgendeine Zahl bleibt positiv. Es gibt daher **keine Nullstellen**.
- Alle Graphen gehen durch $(0 \mid 1)$, denn $a^0 = 1$, und durch $(1 \mid a)$.
- Für $a > 1$ ist die Funktion streng monoton wachsend, für $0 < a < 1$ streng monoton fallend.
- Die $x$-Achse ist **Asymptote**: Für $a > 1$ kommt der Graph ihr nach links beliebig nahe, für $0 < a < 1$ nach rechts.
- Die Graphen von $a^x$ und $\left(\frac1a\right)^x$ sind Spiegelbilder an der $y$-Achse, denn $\left(\frac1a\right)^x = a^{-x}$.

Häufige Basen sind $\frac12$ (Halbierung), 2 (Verdopplung), 10 (Stellenwerte) und die **eulersche Zahl** $e \approx 2{,}71828$. Sie ist irrational wie $\pi$. Für die Funktion $e^x$ gilt alles, was für andere Basen über 1 gilt. Ihr Graph liegt für $x > 0$ zwischen denen von $2^x$ und $3^x$.

:::fehler Exponentialfunktion mit Potenzfunktion verwechselt
$2^x$ und $x^2$ stimmen zwar bei $x = 2$ und $x = 4$ überein, verlaufen aber völlig verschieden. $x^2$ ist symmetrisch zur $y$-Achse und hat eine Nullstelle, $2^x$ nicht. Für große $x$ wächst $2^x$ viel schneller: $2^{20} = 1\,048\,576$, aber $20^2 = 400$.
:::

# Was Parameter mit dem Graphen machen
Das Modell zeigt $f(x) = c \cdot 2^{d \cdot x + e} + g$ und gestrichelt die Grundfunktion $2^x$. Verändere immer nur einen Regler und stelle ihn danach zurück. Beobachte dabei, wo der Graph die $y$-Achse schneidet und wo die Asymptote liegt:

- Wähle $c = 3$, dann $c = -1$.
- Wähle $g = -2$. Hat die Funktion jetzt eine Nullstelle?
- Wähle $e = 1$. Vergleiche danach mit $e = 0$ und $c = 2$.
- Wähle $d = 2$, dann $d = -1$.

::vis graph start=exp nur=exp

| Fall | Wirkung auf den Graphen | Wirkung auf die Eigenschaften von $a^x$ |
|---|---|---|
| $c \cdot f(x)$ | Streckung in $y$-Richtung mit $\lvert c \rvert$ (Stauchung, falls $\lvert c \rvert < 1$), bei $c < 0$ zusätzlich Spiegelung an der $x$-Achse | $y$-Achse wird bei $c$ geschnitten, Asymptote bleibt $y = 0$ |
| $f(x) + c$ | Verschiebung um $c$ nach oben (bei $c < 0$ nach unten) | Asymptote $y = c$, Nullstelle nur bei $c < 0$ |
| $f(x + c)$ | Verschiebung um $c$ nach **links** (bei $c < 0$ nach rechts) | Asymptote bleibt, $y$-Achse wird bei $a^c$ geschnitten |
| $f(c \cdot x)$ | Stauchung in $x$-Richtung mit dem Faktor $\frac{1}{\lvert c \rvert}$, bei $c < 0$ zusätzlich Spiegelung an der $y$-Achse | Punkt $(0 \mid 1)$ und Asymptote bleiben, neue Basis $a^c$ |

Warum verschiebt $f(x+c)$ nach links? Der Funktionswert, den $f$ an der Stelle 3 hat, wird bei $f(x+1)$ schon bei $x = 2$ erreicht. Alles geschieht um 1 früher.

Bei Exponentialfunktionen gibt es zwei Besonderheiten, beide folgen aus den Potenzgesetzen:

- $2^{x+1} = 2^1 \cdot 2^x = 2 \cdot 2^x$. Eine Verschiebung in $x$-Richtung lässt sich also auch als Streckung in $y$-Richtung lesen.
- $2^{3x} = (2^3)^x = 8^x$. Eine Stauchung in $x$-Richtung ist dasselbe wie eine neue Basis.

:::beispiel Einen Funktionsterm aus zwei Punkten bestimmen
Der Graph von $f(x) = c \cdot a^x$ geht durch $P(0 \mid 3)$ und $Q(2 \mid 12)$.

Aus $P$ folgt $c \cdot a^0 = c = 3$. Aus $Q$ folgt $3 \cdot a^2 = 12$, also $a^2 = 4$. Weil die Basis positiv sein muss, ist $a = 2$. Damit gilt $f(x) = 3 \cdot 2^x$.

Probe: $f(2) = 3 \cdot 4 = 12$.
:::

# Verdopplungszeit und Halbwertszeit
Bei exponentiellem Wachstum dauert eine Verdopplung immer gleich lang, egal bei welchem Bestand man anfängt. Denn $B(0) \cdot a^n = 2 \cdot B(0)$ führt nach dem Teilen durch $B(0)$ auf $a^n = 2$, und darin kommt der Anfangswert nicht mehr vor. Diese Zeit heißt **Verdopplungszeit**. Bei exponentiellem Zerfall gibt es entsprechend die **Halbwertszeit**, die Lösung von $a^n = \frac12$.

:::formel Rechnen mit der Halbwertszeit
$$B(t) = B(0) \cdot \left(\frac12\right)^{\frac{t}{T}}$$

$T$ ist die Halbwertszeit, $t$ die vergangene Zeit in derselben Einheit. Der Exponent $\frac{t}{T}$ zählt, wie viele Halbwertszeiten vergangen sind. Bei einer Verdopplungszeit steht 2 statt $\frac12$.
:::

:::beispiel Iod-131
Iod-131 hat eine Halbwertszeit von rund 8 Tagen. Eine Probe hat zu Beginn die Aktivität 200 MBq (Megabecquerel). Wie groß ist sie nach 20 Tagen?

$$B(20) = 200 \cdot 0{,}5^{\frac{20}{8}} = 200 \cdot 0{,}5^{2{,}5} \approx 35{,}4$$

Es sind noch rund 35,4 MBq. Kontrolle: Nach 16 Tagen sind es 50 MBq, nach 24 Tagen 25 MBq. Das Ergebnis liegt dazwischen.

Der Faktor für einen Tag ist $0{,}5^{\frac18} \approx 0{,}917$. Die Aktivität nimmt täglich um rund 8,3 % ab.
:::

Gleichungen wie $1{,}05^n = 2$, bei denen die Unbekannte im Exponenten steht, löst du hier auf drei Wegen: im Kopf, wenn sich beide Seiten als Potenz derselben Basis schreiben lassen ($2^x = 32 = 2^5$, also $x = 5$), durch systematisches Probieren mit einer Wertetabelle oder grafisch beziehungsweise mit dem Gleichungslöser deines digitalen Hilfsmittels. In Sachsen heißt dieses Hilfsmittel **MMS** (modulares Mathematiksystem). Den rechnerischen Weg über Logarithmen lernst du in [Umkehrfunktion und Logarithmus](#/lektion/mat-logarithmus).

# Wachstum mit einer Grenze
Kein Bestand wächst für immer exponentiell. Futter, Platz oder Temperatur setzen eine Grenze. Nähert sich ein Bestand einer solchen **Sättigungsgrenze** $S$, spricht man von **beschränktem Wachstum**.

Eine Limonade kommt mit 5 °C aus dem Kühlschrank in einen 25 °C warmen Raum. Der Temperaturunterschied zum Raum beträgt anfangs 20 Grad und nimmt alle 10 Minuten um 20 % ab. Die Limonade wird also schnell wärmer, solange der Unterschied groß ist, und immer langsamer, je näher sie der Raumtemperatur kommt.

| Zeitschritte zu 10 min | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Unterschied zu 25 °C | 20 | 16 | 12,8 | 10,24 | 8,19 | 6,55 |
| Temperatur in °C | 5 | 9 | 12,2 | 14,76 | 16,81 | 18,45 |

**Rekursiv:** In jedem Schritt kommt ein fester Anteil $k$ des noch fehlenden Restes $S - B(n)$ hinzu:

$$B(n+1) = B(n) + k \cdot \bigl(S - B(n)\bigr)$$

Hier ist $S = 25$ und $k = 0{,}2$. Kontrolle: $B(1) = 5 + 0{,}2 \cdot 20 = 9$.

**Explizit:** Betrachte nur den Rest $R(n) = S - B(n)$. Kommt der Anteil $k$ davon zum Bestand hinzu, bleibt vom Rest der Anteil $1 - k$ übrig:

$$R(n+1) = S - B(n+1) = S - B(n) - k \cdot \bigl(S - B(n)\bigr) = (1-k) \cdot R(n)$$

Der Rest zerfällt also exponentiell, $R(n) = R(0) \cdot (1-k)^n$. Setzt man $B(n) = S - R(n)$ ein, erhält man die explizite Form.

:::formel Beschränktes Wachstum
$$B(n+1) = B(n) + k \cdot (S - B(n)) \qquad B(n) = S - (S - B(0)) \cdot (1-k)^n$$

$S$ ist die Sättigungsgrenze, $k$ mit $0 < k < 1$ der Anteil des Restes, der pro Schritt hinzukommt. Liegt $B(0)$ über $S$, beschreibt dieselbe Formel eine Abnahme bis zur Grenze, zum Beispiel das Abkühlen von Kaffee.
:::

Für die Limonade gilt $B(n) = 25 - 20 \cdot 0{,}8^n$. Der Graph ist eine gespiegelte und verschobene Exponentialfunktion mit der Asymptote $y = 25$.

:::info Logistisches Wachstum
Viele Populationen wachsen anfangs fast exponentiell und werden erst später gebremst. Dafür gibt es ein Modell, bei dem der Zuwachs zum Bestand **und** zum freien Rest proportional ist: $B(n+1) = B(n) + k \cdot B(n) \cdot (S - B(n))$. Mit $B(0) = 20$, $S = 800$ und $k = 0{,}001$ erhält man gerundet 20, 36, 63, 109, 185, 298, 448, 605, 723, 779, … Der Graph hat die Form eines langgestreckten S. Der Lehrplan nennt es als Beispiel für beschränktes Wachstum, ausführlich ist es ein Wahlthema.
:::

# Aus Messwerten eine Funktion machen
Messwerte liegen nie genau auf einem Graphen. Eine **Regression** sucht diejenige Funktion eines gewählten Typs, die insgesamt am wenigsten von den Messpunkten abweicht. Bei der **exponentiellen Regression** liefert das MMS die Zahlen $c$ und $a$ für $y = c \cdot a^x$.

:::beispiel Zerfall von Schaum
In einem Glas wird die Schaumhöhe eines Malzgetränks gemessen (erfundene, aber typische Werte):

| Zeit $x$ in min | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| Höhe $y$ in cm | 12,0 | 10,1 | 8,4 | 7,1 | 5,9 | 5,0 |

**1. Typ prüfen:** Die Quotienten benachbarter Werte sind 0,84; 0,83; 0,85; 0,83; 0,85. Sie sind fast gleich, also passt ein exponentielles Modell.

**2. Regression:** Zeiten und Höhen als zwei Listen eingeben, exponentielle Regression wählen. Ergebnis: $y \approx 12{,}0 \cdot 0{,}839^x$.

**3. Deuten:** Zu Beginn sind es rund 12 cm. Pro Minute nimmt die Höhe um etwa 16 % ab.

**4. Prüfen:** Punkte und Graph gemeinsam anzeigen. Für $x = 3$ liefert die ungerundete Funktion 7,08 cm, gemessen wurden 7,1 cm.

**5. Vorhersagen:** Nach 10 Minuten ergibt sich ungefähr $12{,}0 \cdot 0{,}839^{10} \approx 2{,}1$ cm.
:::

Eine Vorhersage innerhalb des gemessenen Zeitraums ist meist zuverlässig. Außerhalb davon ist sie nur so gut wie die Annahme, dass sich nichts Wesentliches ändert.

:::alltag Wo das Modell an Grenzen stößt
Modelle zur Weltbevölkerung, zum Energieverbrauch oder zur Verbreitung einer Krankheit rechnen oft über kurze Zeit exponentiell. Über lange Zeit ändern sich die Bedingungen: Geburtenraten sinken, Rohstoffe werden knapp, Menschen werden immun. Deshalb gehört zu jeder Vorhersage die Angabe, welche Annahme dahintersteckt. Mehr dazu in [Bevölkerung](#/lektion/geo-bevoelkerung).
:::

# Das Wichtigste
:::begriffe
Lineares Wachstum :: Änderung um denselben Betrag pro Zeitschritt
Exponentielles Wachstum :: Änderung um denselben Faktor pro Zeitschritt
Wachstumsfaktor :: Zahl, mit der der Bestand pro Schritt multipliziert wird, bei p % Zunahme 1 + p/100
Rekursive Beschreibung :: Startwert und Regel, wie ein Wert aus dem vorigen entsteht
Explizite Beschreibung :: Term, der den Wert direkt aus der Zahl der Schritte berechnet
Halbwertszeit :: Zeit, in der ein exponentiell zerfallender Bestand auf die Hälfte sinkt
Asymptote :: Gerade, der sich ein Graph beliebig nähert
Sättigungsgrenze :: Wert, dem sich ein beschränkt wachsender Bestand nähert
Regression :: Verfahren, das zu Messwerten die am besten passende Funktion eines Typs bestimmt
:::

:::merke Eigenschaften von a hoch x
$f(x) = a^x$ hat den Definitionsbereich $\mathbb{R}$, nur positive Werte, keine Nullstelle und die $x$-Achse als Asymptote. Der Graph geht durch $(0 \mid 1)$ und $(1 \mid a)$.
:::

:::merke Drei Wachstumsarten
Linear: gleicher Zuwachs. Exponentiell: Zuwachs proportional zum Bestand. Beschränkt: Zuwachs proportional zum Rest bis zur Grenze.
:::

# Aufgaben
Aufgaben mit dem Zusatz „ohne Hilfsmittel“ entsprechen dem Stil von Teil A der BLF. Dort sind weder MMS noch Formelsammlung erlaubt.

:::aufgabe Wachstumsart erkennen (ohne Hilfsmittel) | 1
Welche Wertefolge gehört bei gleichen Zeitschritten zu einem exponentiellen Vorgang?
@wahl
( ) 4; 7; 10; 13
(x) 80; 40; 20; 10
( ) 1; 4; 9; 16
( ) 50; 40; 30; 20
@hilfe Teile jeden Wert durch den vorhergehenden.
@loesung
Bei 80; 40; 20; 10 ist jeder Quotient $\frac12$. Das ist exponentieller Zerfall.

4; 7; 10; 13 und 50; 40; 30; 20 haben gleiche Differenzen und sind linear. 1; 4; 9; 16 sind Quadratzahlen, dort sind weder Differenzen noch Quotienten gleich.
@fehler „Wird immer kleiner, also Zerfall“ reicht nicht. Auch 50; 40; 30; 20 wird kleiner, aber linear.
:::

:::aufgabe Wachstumsfaktor (ohne Hilfsmittel) | 1
Der Wert eines Autos sinkt jedes Jahr um 15 %. Gib den jährlichen Wachstumsfaktor als Dezimalzahl an.
@zahl 0.85 0
@hilfe Wie viel Prozent des Wertes sind nach einem Jahr noch da?
@loesung
Es bleiben $100\,\% - 15\,\% = 85\,\%$, also ist $a = 1 - 0{,}15 = 0{,}85$.
@fehler 0,15 ist der Anteil, der verschwindet, nicht der, der bleibt.
:::

:::aufgabe Funktion durch zwei Punkte (ohne Hilfsmittel) | 2
Der Graph von $f(x) = c \cdot a^x$ geht durch $P(0 \mid 5)$ und $Q(2 \mid 45)$. Bestimme $c$ und $a$ und berechne $f(-1)$.
@hilfe Setze zuerst $x = 0$ ein. Bedenke, welche Basen erlaubt sind.
@loesung
$f(0) = c \cdot a^0 = c$, also $c = 5$.

$f(2) = 5 \cdot a^2 = 45$, also $a^2 = 9$. Die Basis muss positiv sein, daher $a = 3$.

$$f(-1) = 5 \cdot 3^{-1} = \frac53$$
@fehler $f(-1) = -15$ entsteht, wenn der negative Exponent als negatives Vorzeichen gelesen wird. $3^{-1}$ bedeutet aber $\frac13$.
:::

:::aufgabe Verschobener Graph (ohne Hilfsmittel) | 2
Gegeben ist $g(x) = 3 \cdot 2^x - 6$. Gib den Schnittpunkt mit der $y$-Achse, die Asymptote, die Nullstelle und den Wertebereich an. Beschreibe, wie der Graph aus dem von $y = 2^x$ entsteht.
@hilfe Für die Nullstelle bringst du $2^x$ allein auf eine Seite.
@loesung
- $y$-Achse: $g(0) = 3 \cdot 1 - 6 = -3$, also $(0 \mid -3)$.
- Asymptote: Für sehr kleine $x$ geht $3 \cdot 2^x$ gegen 0, also ist die Asymptote $y = -6$.
- Nullstelle: $3 \cdot 2^x = 6$, $2^x = 2$, $x = 1$.
- Wertebereich: $3 \cdot 2^x$ nimmt alle positiven Werte an, $g$ also alle Werte $y > -6$.

Der Graph von $2^x$ wird zuerst in $y$-Richtung mit dem Faktor 3 gestreckt und dann um 6 nach unten verschoben.
@fehler Oft wird $(0 \mid 3)$ oder $(0 \mid -6)$ angegeben. Man muss $x = 0$ in den ganzen Term einsetzen.
:::

:::aufgabe Gleiche Funktion, andere Schreibweise (ohne Hilfsmittel) | 2
Der Graph von $y = 2^x$ wird um 3 Einheiten nach links verschoben. Welche Gleichungen beschreiben den neuen Graphen?
@wahl
[x] $y = 2^{x+3}$
[x] $y = 8 \cdot 2^x$
[ ] $y = 2^{x-3}$
[ ] $y = 2^x + 3$
[ ] $y = 2^{3x}$
@hilfe Zwei Antworten stimmen. Ein Potenzgesetz verbindet sie.
@loesung
Eine Verschiebung nach links um 3 bedeutet, dass $x$ durch $x + 3$ ersetzt wird: $y = 2^{x+3}$. Mit dem Potenzgesetz für gleiche Basen gilt $2^{x+3} = 2^3 \cdot 2^x = 8 \cdot 2^x$.

$2^{x-3}$ verschiebt nach rechts, $2^x + 3$ nach oben, und $2^{3x} = 8^x$ staucht in $x$-Richtung.
:::

:::aufgabe Angebot mit Verdopplung (ohne Hilfsmittel) | 2
Für einen Ferienjob gibt es zwei Angebote. A: jeden Tag 100 €. B: am ersten Tag 1 Cent, danach jeden Tag doppelt so viel wie am Vortag. Am wievielten Tag ist der **Tageslohn** von B zum ersten Mal größer als der von A? Nutze $2^{10} = 1024$.
@zahl 15 0 . Tag
@hilfe Rechne 100 € in Cent um. Wie oft wurde bis zum Tag $n$ verdoppelt?
@loesung
Am Tag $n$ wurde $(n-1)$-mal verdoppelt, der Lohn beträgt $2^{n-1}$ Cent. Gesucht ist $2^{n-1} > 10\,000$.

$2^{13} = 8 \cdot 1024 = 8192$ reicht nicht, $2^{14} = 16\,384$ reicht. Also ist $n - 1 = 14$ und $n = 15$. Am **15. Tag** erhält man 163,84 €.
@fehler Wer 14 angibt, hat vergessen, dass am ersten Tag noch gar nicht verdoppelt wurde.
:::

:::aufgabe Weltbevölkerung | 2
Ende 2022 lebten rund 8,0 Milliarden Menschen auf der Erde. Nimm an, die Zahl wächst jedes Jahr um 0,9 %.

a) Welche Zahl sagt dieses Modell für Ende 2050 voraus (in Milliarden)?

b) Die Vereinten Nationen erwarten für 2050 weniger, nämlich ungefähr 9,7 Milliarden. Nenne einen Grund.

Trage das Ergebnis von a) ein.
@zahl 10.3 0.06 Milliarden
@hilfe Wie viele Jahre liegen zwischen Ende 2022 und Ende 2050?
@loesung
a) $B(28) = 8{,}0 \cdot 1{,}009^{28} \approx 10{,}3$. Das Modell sagt rund 10,3 Milliarden voraus.

b) Das Modell nimmt eine gleichbleibende Wachstumsrate an. Tatsächlich sinkt sie seit Jahrzehnten, weil Frauen im Durchschnitt weniger Kinder bekommen. Der Zuwachs fällt deshalb kleiner aus.
@fehler Wer $28 \cdot 0{,}9\,\% = 25{,}2\,\%$ rechnet, erhält linear nur 10,0 Milliarden. Der Zuwachs wächst aber selbst mit.
:::

:::aufgabe Iod-131 klingt ab | 2
Iod-131 hat eine Halbwertszeit von 8 Tagen. Nach wie vielen Tagen ist die Aktivität auf 1 % des Anfangswertes gesunken? Löse mit dem MMS und runde auf ganze Tage.
@zahl 53 0.5 Tage
@hilfe Der Anfangswert ist für die Rechnung nicht nötig. Rechne mit dem Anteil 0,01.
@loesung
Gesucht ist $t$ mit $0{,}5^{\frac{t}{8}} = 0{,}01$. Der Gleichungslöser oder der Schnittpunkt der Graphen $y = 0{,}5^{\frac{x}{8}}$ und $y = 0{,}01$ liefert $t \approx 53{,}2$.

Nach rund **53 Tagen** ist noch 1 % übrig. Kontrolle: Nach 6 Halbwertszeiten (48 Tage) sind es $\frac{1}{64} \approx 1{,}6\,\%$, nach 7 (56 Tage) $\frac{1}{128} \approx 0{,}8\,\%$. Das passt.
:::

:::aufgabe Fehler finden | 2
Jonas schreibt: „Ein Medikament hat eine Halbwertszeit von 2 Stunden. Nach 4 Stunden ist es also vollständig abgebaut.“ Erkläre den Fehler und gib an, wie viel nach 4 und nach 8 Stunden noch vorhanden ist.
@hilfe Wovon wird in den zweiten zwei Stunden die Hälfte abgebaut?
@loesung
Jonas rechnet linear. Er nimmt an, dass in jedem Zeitabschnitt dieselbe **Menge** verschwindet. Bei exponentiellem Zerfall verschwindet aber derselbe **Anteil des aktuellen Bestands**. In den zweiten zwei Stunden wird die Hälfte der verbliebenen Hälfte abgebaut.

Nach 4 Stunden sind zwei Halbwertszeiten vergangen: $\left(\frac12\right)^2 = 25\,\%$. Nach 8 Stunden sind es vier: $\left(\frac12\right)^4 = 6{,}25\,\%$. Im Modell wird der Bestand nie genau null.
:::

:::aufgabe Kaffee kühlt ab | 2
Ein Kaffee hat 80 °C und steht in einem 20 °C warmen Raum. Alle 5 Minuten sinkt der Unterschied zur Raumtemperatur um 20 %.

a) Stelle eine rekursive und eine explizite Beschreibung auf.

b) Welche Temperatur hat der Kaffee nach 15 Minuten?

c) Nach wie vielen Zeitschritten liegt er zum ersten Mal unter 40 °C?
@hilfe Die Grenze ist $S = 20$. Der Startwert liegt darüber, $S - B(0)$ ist also negativ.
@loesung
a) Rekursiv: $B(0) = 80$, $B(n+1) = B(n) + 0{,}2 \cdot (20 - B(n))$. Explizit: $B(n) = 20 - (20 - 80) \cdot 0{,}8^n = 20 + 60 \cdot 0{,}8^n$. Ein Schritt entspricht 5 Minuten.

b) 15 Minuten sind 3 Schritte: $B(3) = 20 + 60 \cdot 0{,}512 = 50{,}72$. Der Kaffee hat rund 50,7 °C.

c) Gesucht ist $60 \cdot 0{,}8^n < 20$, also $0{,}8^n < \frac13$. Es ist $0{,}8^4 = 0{,}4096$ und $0{,}8^5 \approx 0{,}328$. Nach **5 Schritten**, also 25 Minuten, sind es rund 39,7 °C.
@fehler $80 \cdot 0{,}8^n$ lässt den Kaffee auf 0 °C abkühlen. Exponentiell nimmt nur der Unterschied zur Raumtemperatur ab.
:::

:::aufgabe Algenteppich | 3
Auf einem See breitet sich ein Algenteppich aus:

| Tag $x$ | 0 | 2 | 4 | 6 | 8 |
|---|---|---|---|---|---|
| Fläche $y$ in m² | 12 | 17 | 26 | 37 | 55 |

a) Begründe, dass ein exponentielles Modell passt.

b) Bestimme mit dem MMS eine Funktion $y = c \cdot a^x$ und deute $c$ und $a$.

c) Der See ist 400 m² groß. Was sagt das Modell für Tag 10 und für Tag 30 voraus? Beurteile beide Vorhersagen.
@hilfe Achte darauf, dass die Messungen zwei Tage auseinanderliegen.
@loesung
a) Die Quotienten benachbarter Werte sind 1,42; 1,53; 1,42; 1,49. Sie schwanken nur wenig um 1,46, während die Differenzen 5; 9; 11; 18 deutlich zunehmen.

b) Die exponentielle Regression ergibt $y \approx 11{,}9 \cdot 1{,}21^x$. Nach dem Modell sind am Anfang rund 11,9 m² bedeckt, und die Fläche wächst **pro Tag** um etwa 21 %. Kontrolle: Der Faktor für zwei Tage ist $1{,}21^2 \approx 1{,}46$. Je nach Rechenverfahren kann ein MMS leicht andere Nachkommastellen liefern.

c) Tag 10: rund 80 m². Das liegt nur kurz hinter den Messwerten und ist plausibel. Tag 30: $11{,}9 \cdot 1{,}21^{30} \approx 3600$ m². Das ist neunmal so groß wie der See und damit unmöglich. Platz und Nährstoffe begrenzen das Wachstum, auf längere Sicht passt ein beschränktes Modell mit einer Grenze von höchstens 400 m².
@fehler Der Faktor 1,46 gehört zu zwei Tagen. Wer ihn für einen Tag einsetzt, überschätzt das Wachstum stark.
:::

:::aufgabe Täglich eine Tablette | 3
Eine Person nimmt jeden Morgen 100 mg eines Wirkstoffs. Bis zum nächsten Morgen baut der Körper 40 % der vorhandenen Menge ab. $B(n)$ ist die Menge direkt nach der Einnahme am Tag $n$, mit $B(0) = 100$.

a) Begründe die Rekursion $B(n+1) = 0{,}6 \cdot B(n) + 100$ und berechne $B(1)$, $B(2)$ und $B(3)$.

b) Zeige, dass beschränktes Wachstum vorliegt, und gib die Grenze an.

c) Gib eine explizite Formel an.
@hilfe Bei der Grenze ändert sich die Menge nicht mehr. Setze $B(n+1) = B(n) = S$.
@loesung
a) Von $B(n)$ bleiben 60 %, dann kommen 100 mg hinzu. $B(1) = 160$, $B(2) = 196$, $B(3) = 217{,}6$ (in mg).

b) An der Grenze gleichen sich Abbau und Einnahme aus: $S = 0{,}6 S + 100$, also $0{,}4 S = 100$ und $S = 250$. Umformen bestätigt die Form des beschränkten Wachstums:

$$B(n+1) = B(n) - 0{,}4 \cdot B(n) + 100 = B(n) + 0{,}4 \cdot (250 - B(n))$$

Die Menge nähert sich also **250 mg**, der Anteil ist $k = 0{,}4$.

c) $B(n) = 250 - (250 - 100) \cdot 0{,}6^n = 250 - 150 \cdot 0{,}6^n$. Probe: $B(3) = 250 - 150 \cdot 0{,}216 = 217{,}6$.
@fehler Zu erwarten, dass die Menge unbegrenzt steigt, weil täglich etwas dazukommt. Je mehr Wirkstoff vorhanden ist, desto mehr wird auch abgebaut.
:::
