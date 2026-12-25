---
id: mat-funktionen
fach: mat
titel: Systematik reeller Funktionen
kurz: Die sieben Grundfunktionen sicher im Kopf, wie man sie kombiniert und warum ein Kreis zwei Funktionen braucht.
minuten: 45
folge: 60
tags: Grundfunktionen, Definitionsbereich, Wertebereich, Symmetrie, Monotonie, Verkettung, Verknüpfung, Parameterdarstellung, Kreis
quellen: lp-mat, openstax-mat, vwv-blf
lehrplan: Klasse 10, Lernbereich 4: Funktionale Zusammenhänge. Systematisierung reeller Funktionen, Grundfunktionen ohne Hilfsmittel, Verknüpfen und Verketten (verbindlich); Parameterdarstellung des Kreises (Einblick)
geprueft: 25.12.2026
---
# Sieben Bekannte statt hundert Einzelfälle
Fast jede Funktion der Schulmathematik lässt sich auf wenige Grundfunktionen zurückführen. Wer deren Graphen und Eigenschaften im Kopf hat, erkennt Verschiebungen und Streckungen sofort, findet Rechenfehler am Bildschirm und wählt zu einer Sachsituation das richtige Modell.

Am Ende kannst du …

- die Graphen von $x$, $x^2$, $\sqrt x$, $\frac1x$, $\ln x$, $e^x$ und $\sin x$ ohne Hilfsmittel skizzieren und ihre Eigenschaften nennen,
- Funktionen in Klassen einordnen,
- Definitionsbereiche von verknüpften und verketteten Funktionen bestimmen,
- einen Kreis mit einer Parameterdarstellung beschreiben.

:::info BLF 2027
Der Lernbereich 4 „Funktionale Zusammenhänge“ ist von der BLF Mathematik im Schuljahr 2026/27 ausgenommen. Die meisten der sieben Funktionen kennst du aber schon aus Klasse 8 und 9 oder aus Lernbereich 1. Dieser Stoff kann vorkommen, siehe [Grundwissen Funktionen](#/lektion/mat-g-funktionen).
:::

# Welche Fragen man an eine Funktion stellt
Eine **Funktion** ordnet jedem $x$ aus dem Definitionsbereich genau ein $y$ zu. Um sie zu beschreiben, geht man immer dieselbe Liste durch:

:::begriffe
Definitionsbereich :: alle Zahlen, die man für x einsetzen darf
Wertebereich :: alle Zahlen, die als Funktionswert vorkommen
Nullstelle :: Stelle x mit f(x) = 0
Symmetrie zur y-Achse :: f(−x) = f(x) für alle x aus dem Definitionsbereich
Symmetrie zum Ursprung :: f(−x) = −f(x) für alle x aus dem Definitionsbereich
Streng monoton wachsend :: aus größerem x folgt immer ein größerer Funktionswert
Lokales Extremum :: Wert, der in einer Umgebung der Stelle der größte oder kleinste ist
Asymptote :: Gerade, der sich der Graph beliebig nähert
:::

Drei Regeln begrenzen den Definitionsbereich in fast allen Schulaufgaben: Man darf nicht durch null teilen, unter einer Quadratwurzel darf nichts Negatives stehen, und das Argument eines Logarithmus muss positiv sein.

# Steckbriefe der Grundfunktionen
| Funktion | Definitionsbereich | Wertebereich | Nullstellen | Symmetrie | feste Punkte |
|---|---|---|---|---|---|
| $y = x$ | $\mathbb{R}$ | $\mathbb{R}$ | 0 | Ursprung | $(0 \mid 0)$, $(1 \mid 1)$ |
| $y = x^2$ | $\mathbb{R}$ | $y \ge 0$ | 0 | $y$-Achse | $(0 \mid 0)$, $(\pm 1 \mid 1)$, $(\pm 2 \mid 4)$ |
| $y = \sqrt x$ | $x \ge 0$ | $y \ge 0$ | 0 | keine | $(0 \mid 0)$, $(1 \mid 1)$, $(4 \mid 2)$ |
| $y = \frac1x$ | $x \neq 0$ | $y \neq 0$ | keine | Ursprung | $(1 \mid 1)$, $(-1 \mid -1)$, $(2 \mid \frac12)$ |
| $y = e^x$ | $\mathbb{R}$ | $y > 0$ | keine | keine | $(0 \mid 1)$, $(1 \mid e)$ |
| $y = \ln x$ | $x > 0$ | $\mathbb{R}$ | 1 | keine | $(1 \mid 0)$, $(e \mid 1)$ |
| $y = \sin x$ | $\mathbb{R}$ | $-1 \le y \le 1$ | $k \cdot \pi$ | Ursprung | $(0 \mid 0)$, $(\frac{\pi}{2} \mid 1)$, $(\pi \mid 0)$ |

| Funktion | Monotonie | Besonderheit |
|---|---|---|
| $y = x$ | streng wachsend | Gerade mit dem Anstieg 1 |
| $y = x^2$ | fallend für $x \le 0$, wachsend für $x \ge 0$ | Tiefpunkt $(0 \mid 0)$ |
| $y = \sqrt x$ | streng wachsend | startet in $(0 \mid 0)$ senkrecht nach oben, wird immer flacher |
| $y = \frac1x$ | fallend auf jedem der beiden Äste | Polstelle $x = 0$, beide Achsen sind Asymptoten |
| $y = e^x$ | streng wachsend | Asymptote ist die $x$-Achse (für $x \to -\infty$) |
| $y = \ln x$ | streng wachsend | Asymptote ist die $y$-Achse, keine obere Grenze |
| $y = \sin x$ | wechselt | Periode $2\pi$, Hoch- und Tiefpunkte wiederholen sich |

Auswendiglernen allein trägt nicht weit. Diese Beziehungen helfen beim Merken:

- $\sqrt x$ ist die Umkehrung von $x^2$ für $x \ge 0$, $\ln x$ die Umkehrung von $e^x$. Die Graphen sind jeweils an der Geraden $y = x$ gespiegelt. Definitionsbereich und Wertebereich tauschen die Rollen. Mehr dazu in [Umkehrfunktion und Logarithmus](#/lektion/mat-logarithmus).
- Bei $\frac1x$ gehört zu einem großen $x$ ein kleiner Wert und umgekehrt, weil das Produkt $x \cdot y$ immer 1 ist.
- $e^x$ ist eine Potenz mit positiver Basis und deshalb nie null oder negativ.

:::fehler 1/x fällt überall?
$\frac1x$ ist auf jedem Ast fallend, aber nicht auf dem ganzen Definitionsbereich. Von $x = -1$ zu $x = 1$ steigt der Wert von −1 auf 1. Über die Polstelle hinweg darf man keine Monotonie behaupten.
:::

Übe jetzt mit dem Modell: Skizziere eine Grundfunktion auf Papier, wähle sie dann aus und vergleiche. Verändere danach $c$ und $g$ und sage den neuen Wertebereich voraus, bevor du hinschaust. Das Modell verwendet bei „Exponential“ die Basis 2 statt $e$. Der Verlauf ist ähnlich, nur flacher. Zusätzlich ist $x^3$ dabei.

::vis graph start=wurzel

Zur Erinnerung: In $c \cdot f(x)$ und $f(x) + c$ wirkt der Parameter auf die $y$-Werte, in $f(x + c)$ und $f(c \cdot x)$ auf die $x$-Werte. Deshalb verändern die ersten beiden den Wertebereich und die letzten beiden den Definitionsbereich, sofern er eingeschränkt ist. Bei $\sqrt{x - 3}$ beginnt der Graph zum Beispiel erst bei $x = 3$.

# Ordnung in die Funktionen bringen
Man sortiert Funktionen danach, welche Rechenoperationen in ihrem Term mit $x$ ausgeführt werden.

| Klasse | Kennzeichen | Beispiele |
|---|---|---|
| ganzrational | Summe aus Vielfachen von $x^n$ mit $n = 0, 1, 2, \dots$ | $3x - 2$, $x^2 - 5$, $x^3 + 2x$ |
| gebrochenrational | Quotient zweier ganzrationaler Funktionen mit $x$ im Nenner | $\frac1x$, $\frac{x}{x^2 - 1}$ |
| Wurzelfunktionen | $x$ steht unter einer Wurzel | $\sqrt x$, $\sqrt{x^2 + 1}$ |
| Exponentialfunktionen | $x$ steht im Exponenten | $e^x$, $3 \cdot 2^x$ |
| Logarithmusfunktionen | $x$ steht im Argument eines Logarithmus | $\ln x$, $\lg(x + 1)$ |
| trigonometrische Funktionen | $x$ steht im Argument von Sinus, Kosinus oder Tangens | $\sin x$, $\tan x$ |

Die ersten beiden Klassen fasst man als **rationale Funktionen** zusammen, die übrigen vier als **nichtrationale**. Lineare Funktionen und quadratische Funktionen sind die einfachsten ganzrationalen.

Die Klasse verrät viel über das Verhalten für große $x$. Dort wächst $\ln x$ am langsamsten, dann kommen $\sqrt x$, $x$, $x^2$, und $e^x$ überholt am Ende alle:

| $x$ | $\ln x$ | $\sqrt x$ | $x$ | $x^2$ | $e^x$ |
|---|---|---|---|---|---|
| 4 | 1,39 | 2 | 4 | 16 | 54,6 |
| 100 | 4,61 | 10 | 100 | 10 000 | rund $2{,}7 \cdot 10^{43}$ |

# Funktionen verknüpfen und verketten
**Verknüpfen** heißt, zwei Funktionswerte an derselben Stelle zu addieren, subtrahieren, multiplizieren oder dividieren. Beispiele sind $x + \sin x$, $x \cdot e^x$ und $\frac{\sin x}{\cos x} = \tan x$. Definiert ist das Ergebnis dort, wo beide Funktionen definiert sind. Bei einem Quotienten darf der Nenner außerdem nicht null sein.

**Verketten** heißt, zwei Funktionen hintereinander auszuführen: Das Ergebnis der inneren Funktion $v$ wird in die äußere Funktion $u$ eingesetzt. Man schreibt $u(v(x))$.

:::beispiel Die Reihenfolge zählt
$u(x) = \sqrt x$ und $v(x) = x - 4$.

$u(v(x)) = \sqrt{x - 4}$: erst 4 abziehen, dann die Wurzel ziehen. Definiert für $x \ge 4$.

$v(u(x)) = \sqrt x - 4$: erst die Wurzel ziehen, dann 4 abziehen. Definiert für $x \ge 0$.

An der Stelle 9 ergibt das erste $\sqrt5 \approx 2{,}24$, das zweite $3 - 4 = -1$.
:::

:::beispiel Eigenschaften einer Verkettung erschließen
$f(x) = e^{-x^2}$ hat die innere Funktion $v(x) = -x^2$ und die äußere $u(z) = e^z$.

- Definitionsbereich: $\mathbb{R}$, denn beide sind überall definiert.
- Symmetrie: $f(-x) = e^{-(-x)^2} = e^{-x^2} = f(x)$, also symmetrisch zur $y$-Achse.
- Wertebereich: $-x^2$ nimmt alle Werte $\le 0$ an. $e^z$ macht daraus alle Werte zwischen 0 und 1, wobei 1 angenommen wird und 0 nicht. Also $0 < y \le 1$.
- Der Hochpunkt ist $(0 \mid 1)$, die $x$-Achse ist Asymptote.

Der Graph sieht aus wie eine Glocke.
:::

Zu $\tan x$ als Quotient zweier Funktionen gibt es einen eigenen Abschnitt in [Umkehrfunktion, Logarithmus und Tangens](#/lektion/mat-logarithmus).

# Ein Kreis ist kein Funktionsgraph
Ein Kreis mit dem Mittelpunkt im Ursprung und dem Radius $r$ hat die Gleichung $x^2 + y^2 = r^2$ (Satz des Pythagoras). Zu $x = 0$ gehören aber zwei $y$-Werte, $r$ und $-r$. Damit ist der Kreis kein Graph einer Funktion von $x$.

Ein Ausweg: Man beschreibt nicht $y$ in Abhängigkeit von $x$, sondern **beide** Koordinaten in Abhängigkeit von einer dritten Größe, dem **Parameter** $t$. Du kannst ihn dir als Zeit denken: Zu jedem Zeitpunkt ist der Punkt an genau einem Ort.

Beobachte den Punkt auf dem Einheitskreis. Seine $x$-Koordinate ist $\cos t$, seine $y$-Koordinate $\sin t$. Lies beide Werte bei 0°, 90° und 180° ab.

::vis einheitskreis

:::formel Parameterdarstellung eines Kreises
$$x(t) = x_M + r \cdot \cos t \qquad y(t) = y_M + r \cdot \sin t \qquad 0 \le t < 2\pi$$

$(x_M \mid y_M)$ ist der Mittelpunkt, $r > 0$ der Radius, $t$ der Drehwinkel im Bogenmaß.
:::

**Warum das ein Kreis ist:** Für den Mittelpunkt im Ursprung gilt $x^2 + y^2 = r^2\cos^2 t + r^2 \sin^2 t = r^2(\cos^2 t + \sin^2 t) = r^2$. Der Term in der Klammer ist 1, denn auf dem Einheitskreis sind $\cos t$ und $\sin t$ die Katheten eines rechtwinkligen Dreiecks mit der Hypotenuse 1.

Schränkt man $t$ ein, entsteht ein Bogen: Für $0 \le t \le \pi$ ist es bei Mittelpunkt im Ursprung der obere Halbkreis.

:::alltag Bewegungen am Bildschirm
Soll ein Objekt in einem Spiel auf einer Kreisbahn laufen, berechnet das Programm in jedem Bild $x$ und $y$ aus der Zeit. Genauso beschreibt man Riesenräder, Planetenbahnen in einfacher Näherung und Werkzeugwege von Fräsmaschinen.
:::

# Das Wichtigste
:::merke Drei Grenzen des Definitionsbereichs
Nenner ungleich null, Zahl unter der Quadratwurzel mindestens null, Argument des Logarithmus größer als null.
:::

:::merke Umkehrpaare
$x^2$ (für $x \ge 0$) und $\sqrt x$ sowie $e^x$ und $\ln x$ sind Paare aus Funktion und Umkehrfunktion.
:::

:::merke Verketten ist nicht vertauschbar
$u(v(x))$ und $v(u(x))$ sind im Allgemeinen verschiedene Funktionen. Zuerst wird immer die innere ausgeführt.
:::

:::merke Kreis als Kurve
$x(t) = r\cos t$, $y(t) = r\sin t$ beschreibt für $0 \le t < 2\pi$ einen Kreis um den Ursprung mit dem Radius $r$.
:::

# Aufgaben
Der Lehrplan verlangt die sieben Grundfunktionen ausdrücklich ohne Hilfsmittel. Lege deshalb das MMS beiseite, wo es dabeisteht.

:::aufgabe Funktionen ohne Nullstelle (ohne Hilfsmittel) | 1
Welche der Funktionen haben **keine** Nullstelle?
@wahl
[x] $y = \frac1x$
[x] $y = e^x$
[ ] $y = \ln x$
[ ] $y = \sqrt x$
[ ] $y = \sin x$
@hilfe Kann ein Bruch mit dem Zähler 1 null werden?
@loesung
$\frac1x$ hat den Zähler 1, der nie null wird. $e^x$ ist immer positiv. Die anderen haben Nullstellen: $\ln x$ bei 1, $\sqrt x$ bei 0, $\sin x$ bei allen Vielfachen von $\pi$.
@fehler Bei $\ln x$ wird die fehlende Berührung mit der $y$-Achse manchmal für „keine Nullstelle“ gehalten. Nullstellen liegen aber auf der $x$-Achse.
:::

:::aufgabe Steckbrief lesen (ohne Hilfsmittel) | 1
Gesucht ist eine der sieben Grundfunktionen: Sie ist nur für positive Zahlen definiert, streng monoton wachsend und nimmt jede reelle Zahl als Wert an. Gib ihren Term an.
@text ln x|ln(x)|y=ln x|y=ln(x)|f(x)=ln x|f(x)=ln(x)|lnx
@hilfe Zwei Grundfunktionen sind für negative Zahlen nicht definiert und wachsen. Welche davon hat auch negative Werte?
@loesung
Es ist $\ln x$. Auch $\sqrt x$ ist für negative Zahlen nicht definiert, aber zusätzlich bei 0 definiert und hat keine negativen Werte.
:::

:::aufgabe Grenze des Definitionsbereichs (ohne Hilfsmittel) | 2
Die Funktion $f(x) = \sqrt{8 - 2x}$ ist für alle $x \le k$ definiert. Bestimme $k$.
@zahl 4 0
@hilfe Der Term unter der Wurzel darf nicht negativ sein.
@loesung
$8 - 2x \ge 0$, also $-2x \ge -8$. Beim Teilen durch $-2$ dreht sich das Zeichen um: $x \le 4$. Damit ist $k = 4$.
@fehler Ohne das Umdrehen des Zeichens erhält man $x \ge 4$. Probe mit $x = 5$: $\sqrt{-2}$ ist nicht definiert.
:::

:::aufgabe Skizzieren und vergleichen (ohne Hilfsmittel) | 2
Skizziere $y = x$, $y = x^2$, $y = \sqrt x$ und $y = \frac1x$ für $0 < x \le 4$ in **ein** Koordinatensystem. Welchen Punkt haben alle vier gemeinsam? Ordne die Funktionswerte für $x = \frac14$ und für $x = 4$ der Größe nach.
@hilfe Berechne die vier Werte an beiden Stellen als Brüche oder ganze Zahlen.
@loesung
Alle vier Graphen gehen durch $(1 \mid 1)$.

| $x$ | $x^2$ | $x$ | $\sqrt x$ | $\frac1x$ |
|---|---|---|---|---|
| $\frac14$ | $\frac{1}{16}$ | $\frac14$ | $\frac12$ | 4 |
| 4 | 16 | 4 | 2 | $\frac14$ |

Für $x = \frac14$ gilt $x^2 < x < \sqrt x < \frac1x$, für $x = 4$ genau umgekehrt $\frac1x < \sqrt x < x < x^2$. In $(1 \mid 1)$ tauschen die Graphen also ihre Reihenfolge.
@fehler „$x^2$ ist immer größer als $x$“ stimmt nicht. Zwischen 0 und 1 wird eine Zahl beim Quadrieren kleiner.
:::

:::aufgabe Symmetrie nachweisen (ohne Hilfsmittel) | 2
Untersuche $f(x) = x \cdot \sin x$ und $g(x) = x + 1$ rechnerisch auf Symmetrie zur $y$-Achse und zum Ursprung.
@hilfe Setze $-x$ ein und vergleiche mit $f(x)$ und $-f(x)$.
@loesung
$f(-x) = (-x) \cdot \sin(-x) = (-x) \cdot (-\sin x) = x \cdot \sin x = f(x)$. Der Graph von $f$ ist **symmetrisch zur $y$-Achse**. Das Produkt zweier zum Ursprung symmetrischer Funktionen ist also achsensymmetrisch.

$g(-x) = -x + 1$. Das ist weder $g(x) = x + 1$ noch $-g(x) = -x - 1$. Zum Beispiel ist $g(1) = 2$ und $g(-1) = 0$. Also liegt **keine** der beiden Symmetrien vor.
:::

:::aufgabe Verkettung bilden (ohne Hilfsmittel) | 2
Gegeben sind $u(x) = x^2$ und $v(x) = x + 3$. Berechne $u(v(2)) - v(u(2))$.
@zahl 18 0
@hilfe Bei $u(v(2))$ wird zuerst $v(2)$ berechnet.
@loesung
$v(2) = 5$, also $u(v(2)) = 5^2 = 25$. $u(2) = 4$, also $v(u(2)) = 4 + 3 = 7$. Die Differenz ist $25 - 7 = 18$.

Als Terme: $u(v(x)) = (x+3)^2$ und $v(u(x)) = x^2 + 3$.
:::

:::aufgabe Definitionsbereich einer Verknüpfung | 2
Bestimme den Definitionsbereich von $f(x) = \frac{\ln x}{x - 2}$ und die Nullstelle.
@hilfe Hier wirken zwei Bedingungen gleichzeitig.
@loesung
$\ln x$ verlangt $x > 0$. Der Nenner verlangt $x \neq 2$. Zusammen: alle $x > 0$ außer $x = 2$.

Null wird der Bruch, wenn der Zähler null ist: $\ln x = 0$ gilt für $x = 1$. Der Nenner ist dort $-1 \neq 0$, also ist $x = 1$ die Nullstelle. Bei $x = 2$ liegt eine Polstelle, denn der Zähler $\ln 2$ ist nicht null.
:::

:::aufgabe Das passende Modell | 2
Ordne jeder Situation einen Funktionstyp zu und begründe kurz.

1. Kosten eines Handytarifs mit Grundgebühr und festem Preis pro Gigabyte
2. Fahrzeit für eine Strecke von 120 km in Abhängigkeit von der Durchschnittsgeschwindigkeit
3. Höhe einer Gondel am gleichmäßig drehenden Riesenrad in Abhängigkeit von der Zeit
4. Masse eines radioaktiven Stoffs in Abhängigkeit von der Zeit
5. Seitenlänge eines Quadrats in Abhängigkeit von seinem Flächeninhalt
6. Fallweg eines Steins ohne Luftwiderstand in Abhängigkeit von der Zeit
@hilfe Überlege jeweils, was geschieht, wenn man die unabhängige Größe verdoppelt.
@loesung
1. **Linear**, $y = mx + n$: Jedes weitere Gigabyte kostet gleich viel.
2. **Typ $\frac1x$**, $t = \frac{120}{v}$: Doppelte Geschwindigkeit bedeutet halbe Zeit.
3. **Sinusfunktion** mit Parametern: gleichmäßige Kreisbewegung.
4. **Exponentialfunktion** mit einem Faktor unter 1: In gleichen Zeiten zerfällt derselbe Anteil.
5. **Wurzelfunktion**, $a = \sqrt A$: Umkehrung von $A = a^2$. Vierfache Fläche bedeutet doppelte Seite.
6. **Quadratisch**, $s = \frac g2 t^2$: Doppelte Zeit bedeutet vierfachen Weg.
:::

:::aufgabe Schnittpunkte zählen | 3
Wie viele Lösungen hat die Gleichung $e^x = x + 2$? Begründe zuerst mit einer Skizze und bestimme die Lösungen dann mit dem MMS auf zwei Nachkommastellen.
@hilfe Vergleiche beide Seiten bei $x = -2$, $x = 0$ und $x = 2$.
@loesung
Lösungen sind die Schnittstellen der Graphen von $y = e^x$ und $y = x + 2$.

- Bei $x = -2$ liegt $e^{-2} \approx 0{,}14$ **über** 0.
- Bei $x = 0$ liegt $1$ **unter** 2.
- Bei $x = 2$ liegt $e^2 \approx 7{,}39$ **über** 4.

Zwischen −2 und 0 sowie zwischen 0 und 2 schneiden sich die Graphen also je einmal. Mehr Schnittpunkte gibt es nicht: Der Graph von $e^x$ ist durchgehend nach links gekrümmt, eine Gerade kann ihn höchstens zweimal schneiden. Es gibt **zwei** Lösungen, das MMS liefert $x_1 \approx -1{,}84$ und $x_2 \approx 1{,}15$.
@fehler Ein Näherungsverfahren im MMS zeigt je nach Startwert nur eine Lösung an. Die Skizze sagt dir vorher, wie viele du suchen musst.
:::

:::aufgabe Kreis mit Parameter | 2
Ein Kreis ist durch $x(t) = 2 + 3\cos t$ und $y(t) = -1 + 3\sin t$ mit $0 \le t < 2\pi$ gegeben.

a) Gib Mittelpunkt und Radius an.

b) Berechne die Punkte für $t = 0$, $t = \frac{\pi}{2}$ und $t = \pi$.

c) Prüfe, ob $P(2 \mid -4)$ auf dem Kreis liegt.
@hilfe Vergleiche mit der allgemeinen Form. Für c) reicht der Abstand zum Mittelpunkt.
@loesung
a) $M(2 \mid -1)$, $r = 3$.

b) $t = 0$: $(5 \mid -1)$. $t = \frac{\pi}{2}$: $(2 \mid 2)$. $t = \pi$: $(-1 \mid -1)$.

c) $P$ liegt senkrecht unter $M$ im Abstand $-1 - (-4) = 3 = r$. Also liegt $P$ auf dem Kreis, es ist der Punkt für $t = \frac{3\pi}{2}$.
@fehler Beim Mittelpunkt das Vorzeichen zu ändern. In dieser Darstellung stehen die Koordinaten so da, wie sie sind.
:::

:::aufgabe Drohne auf der Kreisbahn | 3
Eine Drohne fliegt mit konstanter Geschwindigkeit gegen den Uhrzeigersinn auf einem Kreis mit dem Radius 60 m um einen Turm im Ursprung. Eine Runde dauert 24 s. Zum Zeitpunkt $t = 0$ ist sie im Punkt $(60 \mid 0)$ (Angaben in Metern).

a) Stelle eine Parameterdarstellung mit der Zeit $t$ in Sekunden auf.

b) Wo ist die Drohne nach 10 Sekunden?

c) Wie schnell fliegt sie?
@hilfe In 24 s muss das Argument von Sinus und Kosinus genau um $2\pi$ wachsen.
@loesung
a) Der Drehwinkel ist $\frac{2\pi}{24} t = \frac{\pi}{12} t$:

$$x(t) = 60 \cdot \cos\left(\tfrac{\pi}{12} t\right) \qquad y(t) = 60 \cdot \sin\left(\tfrac{\pi}{12} t\right) \qquad 0 \le t < 24$$

b) $\frac{10\pi}{12} = \frac{5\pi}{6}$, das sind 150°. $x(10) = 60 \cdot \cos 150° \approx -52{,}0$ und $y(10) = 60 \cdot \sin 150° = 30$. Die Drohne ist bei etwa $(-52{,}0 \mid 30)$.

c) In 24 s legt sie den Umfang $2\pi \cdot 60 \approx 377$ m zurück. Das sind rund **15,7 m/s**, also etwa 57 km/h.
@fehler Mit $60 \cdot \cos t$ würde eine Runde nur $2\pi \approx 6{,}3$ Sekunden dauern.
:::
