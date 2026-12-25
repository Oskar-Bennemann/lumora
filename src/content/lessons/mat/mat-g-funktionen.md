---
id: mat-g-funktionen
fach: mat
titel: Grundwissen: Funktionen
kurz: Lineare, quadratische und Potenzfunktionen erkennen, zeichnen, verschieben und in Sachaufgaben nutzen.
minuten: 65
folge: 130
tags: lineare Funktion, Anstieg, Nullstelle, Parabel, Scheitelpunkt, Potenzfunktion, Asymptote, Definitionsbereich, Regression, Teil A, Grundwissen
quellen: lp-mat, vwv-blf
blf: mathe
lehrplan: Klassen 8 und 9 (Grundwissen): Funktionen, lineare Funktionen, Potenzfunktionen und quadratische Funktionen
geprueft: 25.12.2026
---
# Funktionen beschreiben Abhängigkeiten
Der Preis hängt von der Fahrzeit ab, die Höhe eines Balls von der Zeit, die Fläche eines Quadrats von der Seitenlänge. Funktionen fassen solche Abhängigkeiten in einer Gleichung zusammen. Damit kannst du Werte vorhersagen, Tarife vergleichen und den höchsten Punkt einer Flugbahn finden.

Am Ende kannst du …

- erkennen, ob eine Zuordnung eine Funktion ist, und Definitions- und Wertebereich angeben,
- aus zwei Punkten die Gleichung einer Geraden bestimmen,
- Scheitelpunkt, Nullstellen und Öffnung einer Parabel ermitteln,
- Potenzfunktionen an Symmetrie, Asymptoten und Definitionsbereich unterscheiden,
- begründen, wie die Parameter in $c \cdot f(x)$, $f(x) + c$ und $f(x + c)$ den Graphen verändern.

# Was eine Funktion ausmacht
Eine **Funktion** ordnet jedem $x$ aus dem Definitionsbereich **genau ein** $y$ zu. Umgekehrt darf ein $y$ zu mehreren $x$ gehören. Am Graphen erkennt man das so: Jede senkrechte Gerade trifft ihn höchstens einmal. Ein Kreis ist deshalb kein Funktionsgraph.

- **Definitionsbereich** $D$: alle $x$, die eingesetzt werden dürfen. Ausgeschlossen sind Nullen im Nenner und negative Zahlen unter einer Quadratwurzel.
- **Wertebereich** $W$: alle $y$, die herauskommen.
- **Nullstelle**: ein $x$ mit $f(x) = 0$. Dort trifft der Graph die x-Achse.
- **Schnittpunkt mit der y-Achse**: $(0\,|\,f(0))$, falls 0 zum Definitionsbereich gehört.
- **Monotonie**: Steigt der Graph von links nach rechts, ist $f$ monoton wachsend. Fällt er, ist $f$ monoton fallend.

Ob ein Punkt auf dem Graphen liegt, prüfst du durch Einsetzen. $P(2\,|\,7)$ liegt auf dem Graphen von $f(x) = x^2 + 3$, denn $f(2) = 4 + 3 = 7$.

:::fehler Nullstelle und y-Achsenabschnitt verwechselt
Für die Nullstelle wird $y = 0$ gesetzt und $x$ gesucht. Für den Schnittpunkt mit der y-Achse wird $x = 0$ gesetzt. Merkhilfe: Auf der x-Achse haben alle Punkte die y-Koordinate 0.
:::

:::aufgabe Fehlende Koordinate | 1
Der Punkt $P(3\,|\,y)$ liegt auf dem Graphen von $f(x) = -2x + 5$. Gib $y$ an.
@zahl -1 0
@hilfe Setze die x-Koordinate ein.
@loesung
$f(3) = -2 \cdot 3 + 5 = -1$
:::

:::aufgabe Definitionsbereich | 1
Welche reellen Zahlen darfst du in $f(x) = \frac{1}{x - 4}$ einsetzen?
@wahl
( ) alle Zahlen
( ) alle Zahlen außer 0
(x) alle Zahlen außer 4
( ) alle Zahlen größer als 4
@hilfe Für welches $x$ wird der Nenner 0?
@loesung
Der Nenner $x - 4$ ist genau für $x = 4$ gleich 0. Durch 0 darf nicht geteilt werden, also $D = \mathbb{R} \setminus \{4\}$.
:::

# Lineare Funktionen
Bei $f(x) = m \cdot x + n$ ändert sich $y$ gleichmäßig. Mit jedem Schritt um 1 nach rechts kommt $m$ dazu.

- $m$ ist der **Anstieg**. Für $m > 0$ steigt die Gerade, für $m < 0$ fällt sie.
- $n$ ist der Schnittpunkt mit der y-Achse, denn $f(0) = n$.

:::formel Anstieg aus zwei Punkten
$$ m = \frac{y_2 - y_1}{x_2 - x_1} $$
für zwei verschiedene Punkte $P_1(x_1\,|\,y_1)$ und $P_2(x_2\,|\,y_2)$ mit $x_1 \neq x_2$. Der Bruch heißt **Differenzenquotient**: Änderung in y-Richtung durch Änderung in x-Richtung.
:::

:::beispiel Gerade durch zwei Punkte
Gegeben sind $A(1\,|\,5)$ und $B(4\,|\,-1)$.

$$ m = \frac{-1 - 5}{4 - 1} = \frac{-6}{3} = -2 $$
Setze $A$ in $y = -2x + n$ ein: $5 = -2 + n$, also $n = 7$. Die Gleichung lautet $y = -2x + 7$.

Probe mit $B$: $-2 \cdot 4 + 7 = -1$. **Nullstelle:** $-2x + 7 = 0$ ergibt $x = 3{,}5$.
:::

In Sachaufgaben hat $m$ die Bedeutung „pro“ (Euro pro Kilometer, Zentimeter pro Stunde) und $n$ die Bedeutung „am Anfang“ oder „fest“.

Messwerte liegen selten genau auf einer Geraden. Das MMS bestimmt mit der **linearen Regression** die Gerade, die am besten durch die Punktwolke passt. Zwei Vorsichtsregeln gehören dazu: Weit außerhalb des gemessenen Bereichs ist die Vorhersage unsicher. Und ein Zusammenhang der Form „je größer, desto größer“ beweist noch keine Ursache.

:::fehler Reihenfolge der Punkte im Bruch
Zähler und Nenner müssen in derselben Reihenfolge gebildet werden. $\frac{-1 - 5}{1 - 4}$ ergibt $+2$, obwohl die Gerade fällt. Eine kurze Skizze zeigt sofort, welches Vorzeichen stimmen muss.
:::

:::aufgabe Geradengleichung | 1
Eine Gerade geht durch $A(-2\,|\,7)$ und $B(4\,|\,-5)$. Ihre Gleichung ist $y = mx + n$. Gib $n$ an.
@zahl 3 0
@hilfe Bestimme zuerst $m$, dann setze einen der Punkte ein.
@loesung
$m = \frac{-5 - 7}{4 - (-2)} = \frac{-12}{6} = -2$. Mit $A$: $7 = -2 \cdot (-2) + n = 4 + n$, also $n = 3$.

Probe mit $B$: $-2 \cdot 4 + 3 = -5$.
:::

:::aufgabe Nullstelle | 1
Bestimme die Nullstelle von $f(x) = \frac{1}{2}x - 3$.
@zahl 6 0
@hilfe Setze $f(x) = 0$.
@loesung
$\frac{1}{2}x = 3$, also $x = 6$.
:::

:::aufgabe Eigenschaften ablesen | 1
Welche Aussage gilt für $f(x) = -\frac{1}{3}x + 2$?
@wahl
( ) Der Graph steigt und schneidet die y-Achse bei 2.
(x) Der Graph fällt und schneidet die y-Achse bei 2.
( ) Der Graph fällt und schneidet die x-Achse bei 2.
( ) Der Graph fällt und geht durch $(3\,|\,0)$.
@hilfe Lies Anstieg und y-Achsenabschnitt ab. Berechne dann $f(3)$ und die Nullstelle.
@loesung
$m = -\frac{1}{3} < 0$, also fällt der Graph. $f(0) = 2$ ist der y-Achsenabschnitt. Die Nullstelle ist $x = 6$, und $f(3) = 1$.
:::

:::aufgabe Zwei Tarife | 2
Anbieter A verlangt für einen E-Roller 1 € Startgebühr und 0,20 € je Minute. Anbieter B verlangt 3 € Startgebühr und 0,12 € je Minute. Bei welcher Fahrzeit kosten beide gleich viel?
@zahl 25 0.01 min
@hilfe Stelle für jeden Tarif eine lineare Funktion auf und setze sie gleich.
@loesung
$A(t) = 0{,}20t + 1$ und $B(t) = 0{,}12t + 3$.

$0{,}20t + 1 = 0{,}12t + 3$ führt auf $0{,}08t = 2$, also $t = 25$.

Bei 25 min kosten beide 6 €. Für kürzere Fahrten ist A günstiger, weil die Startgebühr kleiner ist. Für längere ist B günstiger, weil jede Minute weniger kostet.
:::

# Quadratische Funktionen
Der Graph von $f(x) = x^2$ ist die **Normalparabel** mit dem tiefsten Punkt $(0\,|\,0)$. Jede quadratische Funktion lässt sich auf drei Arten schreiben, und jede zeigt etwas anderes sofort:

| Form | Gleichung | Was du abliest |
|---|---|---|
| allgemeine Form | $f(x) = ax^2 + bx + c$ | Schnittpunkt mit der y-Achse $(0\,\vert\,c)$ |
| Scheitelpunktform | $f(x) = a(x - d)^2 + e$ | Scheitelpunkt $S(d\,\vert\,e)$ |
| faktorisierte Form | $f(x) = a(x - x_1)(x - x_2)$ | Nullstellen $x_1$ und $x_2$ |

Warum liegt der Scheitelpunkt bei $x = d$? Das Quadrat $(x - d)^2$ ist nie negativ und wird nur für $x = d$ zu 0. Bei $a > 0$ ist dort der kleinste Wert, bei $a < 0$ der größte.

Der Faktor $a$ bestimmt Öffnung und Breite: $a > 0$ öffnet nach oben, $a < 0$ nach unten. Für $|a| > 1$ ist die Parabel schmaler als die Normalparabel, für $|a| < 1$ breiter.

**Vom Term zum Scheitelpunkt:** Eine Parabel ist achsensymmetrisch. Hat sie zwei Nullstellen, liegt der Scheitelpunkt genau in der Mitte dazwischen. Oder du ergänzt zum Quadrat.

:::beispiel Quadratische Ergänzung
$$ x^2 + 6x + 5 = (x^2 + 6x + 9) - 9 + 5 = (x + 3)^2 - 4 $$
Die Hälfte von 6 ist 3, ihr Quadrat ist 9. Man addiert 9, um ein Binom zu erhalten, und zieht 9 wieder ab, damit der Wert gleich bleibt. Der Scheitelpunkt ist $S(-3\,|\,-4)$.

Kontrolle über die Nullstellen: $x^2 + 6x + 5 = (x + 1)(x + 5)$, also $-1$ und $-5$. Die Mitte ist $-3$, und $f(-3) = 9 - 18 + 5 = -4$.
:::

:::fehler Vorzeichen im Scheitelpunkt
$f(x) = (x + 3)^2 - 4$ hat den Scheitelpunkt $(-3\,|\,-4)$, nicht $(3\,|\,-4)$. Die Klammer wird bei $x = -3$ zu 0. Die Zahl außerhalb der Klammer behält ihr Vorzeichen.
:::

:::aufgabe Scheitelpunkt ablesen | 1
Welchen Scheitelpunkt hat der Graph von $f(x) = (x - 5)^2 + 2$?
@wahl
( ) $(-5\,|\,2)$
(x) $(5\,|\,2)$
( ) $(5\,|\,-2)$
( ) $(2\,|\,5)$
@hilfe Für welches $x$ ist die Klammer 0?
@loesung
Für $x = 5$ ist die Klammer 0, dann ist $f(5) = 2$. Also $S(5\,|\,2)$.
:::

:::aufgabe Nullstellen aus der Scheitelpunktform | 2
Bestimme die größere Nullstelle von $f(x) = (x + 3)^2 - 4$.
@zahl -1 0
@hilfe Stelle nach dem Quadrat um. Eine Zahl, deren Quadrat 4 ist, kann zwei Vorzeichen haben.
@loesung
$(x + 3)^2 = 4$, also $x + 3 = 2$ oder $x + 3 = -2$. Das ergibt $x = -1$ oder $x = -5$. Die größere Nullstelle ist $-1$.
:::

:::aufgabe Tiefster Punkt | 2
Wie groß ist der kleinste Funktionswert von $f(x) = x^2 - 6x + 5$?
@zahl -4 0
@hilfe Ergänze zum Quadrat oder nutze die Mitte der Nullstellen.
@loesung
$x^2 - 6x + 9 - 9 + 5 = (x - 3)^2 - 4$. Der Scheitelpunkt ist $(3\,|\,-4)$, die Parabel ist nach oben geöffnet. Der kleinste Funktionswert ist $-4$.
@fehler Gefragt ist der Wert $y$, nicht die Stelle $x = 3$.
:::

:::aufgabe Parabel durch einen Punkt | 2
Der Graph von $f(x) = a \cdot x^2$ geht durch $P(2\,|\,-6)$. Bestimme $a$.
@zahl -1.5 0.0001
@loesung
$-6 = a \cdot 2^2 = 4a$, also $a = -\frac{6}{4} = -1{,}5$. Die Parabel ist nach unten geöffnet und schmaler als die Normalparabel.
@hilfe Setze beide Koordinaten in die Gleichung ein.
:::

# Potenzfunktionen
Bei $f(x) = x^n$ entscheidet der Exponent über das Aussehen des Graphen.

| Exponent | Beispiel | Definitionsbereich | Symmetrie | Besonderheit |
|---|---|---|---|---|
| gerade, positiv | $x^2$, $x^4$ | $\mathbb{R}$ | achsensymmetrisch zur y-Achse | Tiefpunkt $(0\,\vert\,0)$ |
| ungerade, positiv | $x^3$, $x^5$ | $\mathbb{R}$ | punktsymmetrisch zum Ursprung | überall wachsend |
| gerade, negativ | $x^{-2} = \frac{1}{x^2}$ | $\mathbb{R} \setminus \{0\}$ | achsensymmetrisch zur y-Achse | nur positive Werte |
| ungerade, negativ | $x^{-1} = \frac{1}{x}$ | $\mathbb{R} \setminus \{0\}$ | punktsymmetrisch zum Ursprung | zwei getrennte Äste |
| $\frac{1}{2}$ | $x^{\frac{1}{2}} = \sqrt{x}$ | $x \geq 0$ | keine | beginnt in $(0\,\vert\,0)$ |

Die Symmetrie folgt aus den Vorzeichenregeln: Bei geradem Exponenten ist $(-x)^n = x^n$, links und rechts der y-Achse stehen also gleiche Werte. Bei ungeradem Exponenten ist $(-x)^n = -x^n$.

Bei negativen Exponenten steht $x$ im Nenner. An der Stelle $x = 0$ liegt eine **Polstelle**: Nähert sich $x$ der 0, werden die Werte dem Betrag nach beliebig groß. Für sehr große $|x|$ nähern sich die Werte der 0. Beide Koordinatenachsen sind **Asymptoten**, also Geraden, denen sich der Graph beliebig nähert.

:::fehler Der Graph von 1/x ist nicht „überall fallend“
Auf jedem Ast fällt der Graph. Aber $f(-1) = -1$ ist kleiner als $f(1) = 1$. Über die Polstelle hinweg darf man die Monotonie nicht zusammenfassen.
:::

:::aufgabe Eigenschaften von x hoch minus 2 | 2
Welche Aussagen gelten für $f(x) = x^{-2}$?
@wahl
[x] 0 gehört nicht zum Definitionsbereich.
[x] Alle Funktionswerte sind positiv.
[x] Der Graph ist achsensymmetrisch zur y-Achse.
[ ] Der Graph geht durch den Ursprung.
[ ] Der Graph ist punktsymmetrisch zum Ursprung.
@hilfe Schreibe die Funktion als Bruch und berechne $f(2)$ und $f(-2)$.
@loesung
$f(x) = \frac{1}{x^2}$. Durch 0 darf nicht geteilt werden, also fehlt 0 im Definitionsbereich und der Graph kann nicht durch den Ursprung gehen. $x^2$ ist für $x \neq 0$ positiv, damit auch der Bruch. Wegen $(-x)^2 = x^2$ ist der Graph achsensymmetrisch.
:::

:::aufgabe Punktsymmetrie erkennen | 2
Welcher Graph ist punktsymmetrisch zum Ursprung?
@wahl
( ) $f(x) = x^2$
(x) $f(x) = x^{-3}$
( ) $f(x) = x^3 + 1$
( ) $f(x) = (x - 1)^3$
@hilfe Prüfe, ob $f(-1) = -f(1)$ gilt.
@loesung
$x^{-3}$ hat einen ungeraden Exponenten, also $f(-x) = -f(x)$. $x^2$ ist achsensymmetrisch zur y-Achse. Die Graphen von $x^3 + 1$ und $(x-1)^3$ sind verschoben. Ihr Symmetriezentrum liegt bei $(0\,|\,1)$ beziehungsweise $(1\,|\,0)$.
:::

# Verschieben und Strecken
Kennt man einen Grundgraphen, kennt man auch alle seine verschobenen und gestreckten Verwandten:

- $f(x) + c$: Zu jedem Funktionswert kommt $c$ dazu. Der Graph verschiebt sich um $c$ nach **oben** (bei negativem $c$ nach unten).
- $c \cdot f(x)$: Jeder Funktionswert wird mit $c$ multipliziert. Der Graph wird in y-Richtung **gestreckt** ($|c| > 1$) oder **gestaucht** ($|c| < 1$). Bei negativem $c$ kommt eine Spiegelung an der x-Achse dazu.
- $f(x + c)$: Der Graph verschiebt sich um $c$ nach **links** (bei negativem $c$ nach rechts).

Die dritte Regel wirkt verkehrt herum. Der Grund: Bei $f(x + 2)$ wird der Wert, den $f$ an der Stelle 5 hat, schon bei $x = 3$ erreicht, denn $3 + 2 = 5$. Alles passiert zwei Einheiten **früher**, also weiter links.

Wähle im Modell die Quadratfunktion. Stelle $e = -2$ und $g = -1$ ein und lies Scheitelpunkt und Nullstellen ab. Verändere dann nur $c$ und beobachte: Welche der drei Angaben bleibt gleich? Wechsle danach zu $x^3$, $1/x$ und zur Wurzel und prüfe, ob dieselben Verschiebungsregeln gelten.

::vis graph start=quad nur=lin,quad,cub,inv,wurzel

Der Scheitelpunkt $(2\,|\,-1)$ bleibt bei jeder Wahl von $c \neq 0$ an seinem Platz. Die Nullstellen wandern oder verschwinden, weil die Parabel breiter, schmaler oder umgeklappt wird. Die Verschiebungsregeln gelten für jede Funktion, denn die Begründung hat die spezielle Funktion nie benutzt.

:::fehler Klammer oder keine Klammer
$(x + 2)^2$ und $x^2 + 2$ sind verschiedene Funktionen. Steht die Zahl beim $x$, verschiebt sie waagerecht. Steht sie außerhalb, verschiebt sie senkrecht.
:::

:::aufgabe Verschobene kubische Funktion | 2
Der Graph von $f(x) = x^3$ ist punktsymmetrisch zum Ursprung. Zu welchem Punkt ist der Graph von $g(x) = (x - 1)^3 + 2$ symmetrisch?
@wahl
( ) $(-1\,|\,2)$
(x) $(1\,|\,2)$
( ) $(1\,|\,-2)$
( ) $(2\,|\,1)$
@hilfe Wohin wandert der Ursprung bei den beiden Verschiebungen?
@loesung
$x - 1$ verschiebt um 1 nach rechts, $+2$ um 2 nach oben. Das Symmetriezentrum wandert mit: $(1\,|\,2)$.
:::

:::aufgabe Verschobene Wurzelfunktion | 2
Welche Angaben stimmen für $f(x) = \sqrt{x - 2} + 1$?
@wahl
( ) $x \geq -2$ und $y \geq 1$
( ) $x \geq 0$ und $y \geq 0$
(x) $x \geq 2$ und $y \geq 1$
( ) $x \geq 1$ und $y \geq 2$
@hilfe Der Startpunkt $(0\,|\,0)$ der Wurzelfunktion wird verschoben.
@loesung
Unter der Wurzel darf nichts Negatives stehen: $x - 2 \geq 0$, also $x \geq 2$. Die Wurzel ist mindestens 0, also ist $f(x)$ mindestens 1. Der Startpunkt ist $(2\,|\,1)$.
:::

:::info Exponentialfunktion und Sinusfunktion
Aus Klasse 10 gehören auch [Wachstumsvorgänge](#/lektion/mat-wachstum) und die [Sinusfunktion](#/lektion/mat-sinus) zum Prüfungsstoff. Die Regeln für $c \cdot f(x)$, $f(x) + c$ und $f(x + c)$ gelten dort genauso. Neu ist $f(c \cdot x)$, also das Stauchen und Strecken in x-Richtung.
:::

# Das Wichtigste
:::merke Funktion
Jedem $x$ aus dem Definitionsbereich wird genau ein $y$ zugeordnet.
:::

:::merke Lineare Funktion
In $y = mx + n$ ist $m$ der Anstieg und $n$ der Funktionswert an der Stelle 0.
:::

:::merke Scheitelpunktform
Der Graph von $f(x) = a(x - d)^2 + e$ hat den Scheitelpunkt $S(d\,|\,e)$. Für $a > 0$ ist er der tiefste, für $a < 0$ der höchste Punkt.
:::

:::merke Verschieben
$f(x) + c$ verschiebt um $c$ nach oben, $f(x + c)$ um $c$ nach links.
:::

:::begriffe
Nullstelle :: Stelle $x$ mit $f(x) = 0$
Anstieg :: Änderung des Funktionswerts, wenn $x$ um 1 wächst (bei linearen Funktionen überall gleich)
Scheitelpunkt :: höchster oder tiefster Punkt einer Parabel
Polstelle :: nicht definierte Stelle, in deren Nähe die Beträge der Funktionswerte beliebig groß werden
Asymptote :: Gerade, der sich ein Graph beliebig nähert
Regression :: Bestimmen einer Funktion, die Messwerte möglichst gut beschreibt
:::

# Gemischte Aufgaben auf Prüfungsniveau
:::aufgabe Funktionstyp erkennen | 2
Zu jeder Zeile gehört eine einfache Funktion. Gib für A, B und C je eine passende Gleichung an und nenne den Funktionstyp.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| A | 3 | 5 | 7 | 9 |
| B | 12 | 6 | 4 | 3 |
| C | 2 | 8 | 18 | 32 |
@hilfe Prüfe nacheinander: Ist die Differenz gleich? Ist das Produkt $x \cdot y$ gleich? Wächst $y$ auf das Vierfache, wenn $x$ sich verdoppelt?
@loesung
- **A:** Der Funktionswert wächst immer um 2. Linear: $y = 2x + 1$.
- **B:** Das Produkt $x \cdot y$ ist immer 12. Indirekt proportional, also eine Potenzfunktion mit Exponent $-1$ und Vorfaktor: $y = \frac{12}{x}$.
- **C:** Verdoppelt sich $x$, vervierfacht sich $y$. Quadratisch: $y = 2x^2$. Kontrolle: $2 \cdot 3^2 = 18$ und $2 \cdot 4^2 = 32$.
:::

:::aufgabe Kerze | 2
Eine Kerze ist 24 cm hoch und wird gleichmäßig um 1,5 cm je Stunde kürzer. Stelle eine Funktionsgleichung für die Höhe auf, erkläre die Bedeutung beider Zahlen und bestimme, für welche Zeiten das Modell sinnvoll ist.
@hilfe Wann ist die Kerze abgebrannt?
@loesung
$h(t) = -1{,}5 \cdot t + 24$ mit $t$ in Stunden und $h$ in Zentimetern.

- **24** ist die Höhe zu Beginn, der Schnittpunkt mit der y-Achse.
- **−1,5** ist der Anstieg: Je Stunde nimmt die Höhe um 1,5 cm ab.

Nullstelle: $1{,}5t = 24$, also $t = 16$. Nach 16 h ist die Kerze abgebrannt. Sinnvoll ist das Modell nur für $0 \leq t \leq 16$. Danach ergäbe die Gleichung negative Höhen.
:::

:::aufgabe Wurf | 3
Ein Ball fliegt auf der Bahn $h(x) = -0{,}05(x - 10)^2 + 7$. Dabei ist $x$ die waagerechte Entfernung vom Abwurf und $h$ die Höhe, beides in Metern. In welcher Entfernung trifft er auf den Boden? Runde auf Zehntel. Ein Rechner ist erlaubt.
@zahl 21.8 0.06 m
@hilfe Am Boden ist $h(x) = 0$. Stelle nach der Klammer um, statt auszumultiplizieren.
@loesung
$0{,}05(x - 10)^2 = 7$, also $(x - 10)^2 = 140$ und $x - 10 = \pm\sqrt{140} \approx \pm 11{,}83$.

$x \approx 21{,}8$ oder $x \approx -1{,}8$. Die negative Lösung liegt hinter dem Abwurf und entfällt. Der Ball landet nach rund **21,8 m**.

Zum Verständnis: Der höchste Punkt ist $(10\,|\,7)$. Die Abwurfhöhe beträgt $h(0) = -0{,}05 \cdot 100 + 7 = 2$ m.
@fehler 20 m wäre nur richtig, wenn der Ball in derselben Höhe landete, in der er abgeworfen wurde. Er startet aber 2 m über dem Boden.
:::

:::aufgabe Größtes Gehege | 3
Mit 40 m Zaun soll ein rechteckiges Gehege mit möglichst großem Flächeninhalt eingezäunt werden. Bestimme die Maße mithilfe einer quadratischen Funktion und begründe, dass es kein größeres gibt.
@hilfe Nenne eine Seite $x$. Wie lang ist die andere, wenn beide zusammen den halben Zaun verbrauchen?
@loesung
Zwei benachbarte Seiten sind zusammen 20 m lang. Mit der Seite $x$ ist die andere $20 - x$.

$$ A(x) = x(20 - x) = -x^2 + 20x $$
Nullstellen sind 0 und 20. Der Scheitelpunkt liegt in der Mitte bei $x = 10$, dort ist $A(10) = 100$.

**Begründung:** Der Faktor vor $x^2$ ist negativ, die Parabel ist nach unten geöffnet. Ihr Scheitelpunkt ist der höchste Punkt. Man sieht es auch an $A(x) = 100 - (x - 10)^2$: Von 100 wird immer etwas nicht Negatives abgezogen.

Das Gehege ist ein **Quadrat mit 10 m Seitenlänge** und 100 m² Fläche.
:::
