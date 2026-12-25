---
id: mat-g-algebra
fach: mat
titel: Grundwissen: Terme, Gleichungen, Potenzen
kurz: Terme umformen, lineare und quadratische Gleichungen, Gleichungssysteme und Potenzgesetze ohne Hilfsmittel beherrschen.
minuten: 70
folge: 120
tags: Terme, binomische Formeln, Gleichungssystem, quadratische Gleichung, Lösungsformel, Potenzgesetze, Wurzel, Ungleichung, Teil A, Grundwissen
quellen: lp-mat, vwv-blf
blf: mathe
lehrplan: Klassen 7 bis 9 (Grundwissen): Terme und Gleichungen, lineare Gleichungssysteme, Potenzen und Wurzeln, quadratische Gleichungen
geprueft: 25.12.2026
---
# Umformen heißt: anders schreiben, gleich viel meinen
Algebra besteht aus zwei Tätigkeiten, die leicht verwechselt werden. Einen **Term** formst du um, damit er übersichtlicher wird. Sein Wert ändert sich dabei nicht. Eine **Gleichung** formst du um, damit du die Lösung ablesen kannst. Dabei dürfen sich beide Seiten ändern, aber nur gemeinsam.

Fast jede Aufgabe der BLF braucht an irgendeiner Stelle eine dieser beiden Tätigkeiten, ob beim Berechnen einer Nullstelle, beim Umstellen einer Volumenformel oder bei einer Sachaufgabe.

Am Ende kannst du …

- Terme ausmultiplizieren, ausklammern und mit binomischen Formeln umformen,
- lineare Gleichungen und Formeln umstellen und Sonderfälle erkennen,
- lineare Gleichungssysteme mit zwei Unbekannten lösen,
- mit Potenzen, Wurzeln und Zehnerpotenzen rechnen,
- quadratische Gleichungen lösen und die Anzahl der Lösungen begründen.

# Terme zusammenfassen, ausmultiplizieren, ausklammern
**Zusammenfassen** darfst du nur gleichartige Glieder. $3x + 5x = 8x$, denn drei Pakete und fünf Pakete der gleichen Sorte sind acht Pakete. $3x + 5x^2$ bleibt stehen, weil $x$ und $x^2$ verschiedene Größen sind.

**Ausmultiplizieren** folgt dem Distributivgesetz $a \cdot (b + c) = a \cdot b + a \cdot c$. Jeder Summand in der Klammer wird multipliziert. Ein Minus vor der Klammer ist der Faktor $-1$. Deshalb dreht es **jedes** Vorzeichen in der Klammer um.

$$ (a + b)(c + d) = ac + ad + bc + bd $$

**Ausklammern** ist der umgekehrte Weg: Ein gemeinsamer Faktor wird vor die Klammer gezogen. $6x^2 - 15x = 3x \cdot (2x - 5)$. Zur Probe multiplizierst du wieder aus. Aus einer Summe ist jetzt ein Produkt geworden. Das hilft beim Kürzen und beim Lösen von Gleichungen.

:::beispiel Minus vor der Klammer
$$ 2(3x - 4) - (x - 5) = 6x - 8 - x + 5 = 5x - 3 $$
Aus $-5$ in der Klammer wird $+5$.
:::

:::fehler Das zweite Vorzeichen vergessen
$-(x - 5)$ ist nicht $-x - 5$. Setze zur Kontrolle eine Zahl ein, etwa $x = 5$: $-(5 - 5) = 0$, aber $-5 - 5 = -10$. Eine solche Einsetzprobe deckt die meisten Umformungsfehler auf.
:::

:::aufgabe Klammern auflösen | 1
Welcher Term ist gleichwertig zu $3(4x - 2y) - (5x - y)$?
@wahl
(x) $7x - 5y$
( ) $7x - 7y$
( ) $7x - 3y$
( ) $17x - 5y$
@hilfe Löse beide Klammern auf und achte beim zweiten Minus auf $-y$.
@loesung
$12x - 6y - 5x + y = 7x - 5y$
@fehler $7x - 7y$ entsteht, wenn das Minus vor der Klammer nur auf $5x$ angewendet wird.
:::

:::aufgabe Faktorisieren | 2
Klammere so weit wie möglich aus: $12a^2b - 18ab^2$
@wahl
( ) $6a^2b^2(2 - 3)$
( ) $6(2a^2b - 3ab^2)$
(x) $6ab(2a - 3b)$
( ) $6ab(2a - 3ab)$
@hilfe Suche den größten gemeinsamen Teiler von 12 und 18 und die höchsten Potenzen von $a$ und $b$, die in beiden Gliedern stecken.
@loesung
Beide Glieder enthalten 6, einmal $a$ und einmal $b$: $12a^2b = 6ab \cdot 2a$ und $18ab^2 = 6ab \cdot 3b$. Also $6ab(2a - 3b)$.

$6(2a^2b - 3ab^2)$ hat zwar denselben Wert, ist aber nicht so weit wie möglich ausgeklammert.
:::

# Binomische Formeln
Multipliziert man $(a + b)(a + b)$ aus, entsteht das Produkt $ab$ zweimal. Anschaulich: Ein Quadrat mit der Seite $a + b$ besteht aus zwei Quadraten $a^2$ und $b^2$ **und** zwei Rechtecken $a \cdot b$.

:::formel Binomische Formeln
$$ (a+b)^2 = a^2 + 2ab + b^2 $$
$$ (a-b)^2 = a^2 - 2ab + b^2 $$
$$ (a+b)(a-b) = a^2 - b^2 $$
Sie gelten für alle Zahlen und Terme $a$ und $b$.
:::

Rückwärts gelesen verwandeln sie Summen in Produkte. $x^2 - 10x + 25$: $x^2$ und $25 = 5^2$ sind Quadrate, das mittlere Glied ist $2 \cdot x \cdot 5$. Also steht dort $(x - 5)^2$. Bei $4x^2 - 9$ liegt die dritte Formel vor: $(2x + 3)(2x - 3)$.

:::fehler Das gemischte Glied fehlt
$(x + 3)^2$ ist nicht $x^2 + 9$. Mit $x = 1$ ist $(1 + 3)^2 = 16$, aber $1 + 9 = 10$. Es fehlt $2 \cdot x \cdot 3 = 6x$.
:::

:::aufgabe Quadrat einer Differenz | 1
Multipliziere aus: $(2x - 3)^2$
@wahl
( ) $4x^2 - 9$
( ) $4x^2 + 9$
( ) $2x^2 - 12x + 9$
(x) $4x^2 - 12x + 9$
@hilfe Hier ist $a = 2x$ und $b = 3$.
@loesung
$(2x)^2 - 2 \cdot 2x \cdot 3 + 3^2 = 4x^2 - 12x + 9$
@fehler Bei $(2x)^2$ wird auch die 2 quadriert.
:::

:::aufgabe Kopfrechnen mit Formel | 2
Berechne $102 \cdot 98$ geschickt ohne schriftliche Multiplikation.
@zahl 9996 0
@hilfe Beide Faktoren liegen gleich weit von 100 entfernt.
@loesung
$(100 + 2)(100 - 2) = 100^2 - 2^2 = 10\,000 - 4 = 9996$
:::

# Lineare Gleichungen und Formeln umstellen
Eine Gleichung ist wie eine Waage. Tust du auf beiden Seiten dasselbe, bleibt sie im Gleichgewicht. Erlaubt sind: auf beiden Seiten dasselbe addieren oder subtrahieren, beide Seiten mit derselben Zahl multiplizieren oder durch dieselbe Zahl dividieren, solange sie **nicht 0** ist.

Bewährte Reihenfolge: Klammern auflösen, zusammenfassen, alle $x$ auf eine Seite, alle Zahlen auf die andere, durch den Faktor vor $x$ teilen, Probe.

:::beispiel Mit Bruch
$$ \frac{x}{3} - 2 = \frac{x}{4} \quad | \cdot 12 $$
$$ 4x - 24 = 3x \quad | - 3x \; + 24 $$
$$ x = 24 $$
Probe: $\frac{24}{3} - 2 = 6$ und $\frac{24}{4} = 6$. Mit dem gemeinsamen Nenner 12 zu multiplizieren beseitigt alle Brüche auf einmal. Auch die $-2$ muss dabei mit 12 multipliziert werden.
:::

**Sonderfälle:** Verschwindet $x$ beim Umformen, entscheidet die übrige Aussage. $0 = 1$ ist falsch, also gibt es **keine** Lösung. $0 = 0$ ist immer wahr, also ist **jede** Zahl Lösung.

**Formeln** stellst du genauso um. Alle anderen Buchstaben behandelst du wie Zahlen. Aus $V = \frac{1}{3} \cdot G \cdot h$ wird durch Multiplizieren mit 3 und Teilen durch $G$: $h = \frac{3V}{G}$.

**Ungleichungen** löst du fast wie Gleichungen. Der einzige Unterschied: Multiplizierst oder dividierst du mit einer **negativen** Zahl, dreht sich das Zeichen um. Es gilt $2 < 5$, aber $-2 > -5$, denn am Zahlenstrahl vertauscht das Minus links und rechts.

:::fehler Durch die Variable teilen
Bei $x^2 = 5x$ teilen viele durch $x$ und finden nur $x = 5$. Für $x = 0$ ist diese Division verboten, und genau diese Lösung geht verloren. Bringe alles auf eine Seite und klammere aus: $x(x - 5) = 0$.
:::

:::aufgabe Lineare Gleichung | 1
Löse die Gleichung $5 - 2(x - 3) = 3x - 4$. Gib $x$ an.
@zahl 3 0
@hilfe Beim Auflösen der Klammer wird aus $-3$ mit dem Faktor $-2$ eine positive Zahl.
@loesung
$5 - 2x + 6 = 3x - 4$, also $11 - 2x = 3x - 4$. Daraus folgt $15 = 5x$ und $x = 3$.

Probe: links $5 - 2 \cdot 0 = 5$, rechts $9 - 4 = 5$.
:::

:::aufgabe Wie viele Lösungen? | 2
Welche Aussage gilt für die Gleichung $2(x + 3) = 2x + 5$?
@wahl
( ) Die einzige Lösung ist $x = 0$.
( ) Die einzige Lösung ist $x = 1$.
(x) Sie hat keine Lösung.
( ) Jede Zahl ist Lösung.
@hilfe Löse die Klammer auf und bringe die $x$ auf eine Seite.
@loesung
$2x + 6 = 2x + 5$ führt auf $6 = 5$. Diese Aussage ist für kein $x$ wahr. Die Gleichung hat keine Lösung.
:::

:::aufgabe Trapezformel umstellen | 2
Für den Flächeninhalt eines Trapezes gilt $A = \frac{a + c}{2} \cdot h$. Stelle nach $a$ um.
@wahl
( ) $a = \frac{2A - c}{h}$
(x) $a = \frac{2A}{h} - c$
( ) $a = \frac{A}{2h} - c$
( ) $a = \frac{2A}{h} + c$
@hilfe Beseitige zuerst den Nenner 2 und dann den Faktor $h$. Erst danach ist $c$ an der Reihe.
@loesung
$2A = (a + c) \cdot h$, dann $\frac{2A}{h} = a + c$, dann $a = \frac{2A}{h} - c$.
@fehler Bei $\frac{2A - c}{h}$ wurde $c$ zu früh subtrahiert. In der Gleichung $2A = (a+c) \cdot h$ steht $c$ noch in einem Produkt.
:::

:::aufgabe Ungleichung | 2
Für welche $x$ gilt $7 - 2x < 1$?
@wahl
(x) $x > 3$
( ) $x < 3$
( ) $x > -3$
( ) $x < -3$
@hilfe Prüfe dein Ergebnis, indem du $x = 0$ und $x = 10$ einsetzt.
@loesung
$-2x < -6$. Division durch $-2$ dreht das Zeichen: $x > 3$.

Probe: Für $x = 10$ ist $7 - 20 = -13 < 1$ wahr, für $x = 0$ ist $7 < 1$ falsch.
:::

# Zwei Gleichungen, zwei Unbekannte
Ein lineares Gleichungssystem verlangt ein Zahlenpaar $(x\,|\,y)$, das **beide** Gleichungen erfüllt. Jede Gleichung beschreibt eine Gerade. Die Lösung ist ihr Schnittpunkt. Daraus folgen drei Fälle:

| Lage der Geraden | Lösungen | Beim Rechnen bleibt übrig |
|---|---|---|
| schneiden sich | genau eine | $x$ und $y$ haben feste Werte |
| parallel und verschieden | keine | falsche Aussage wie $0 = 4$ |
| identisch | unendlich viele | wahre Aussage wie $0 = 0$ |

Ziel jedes Verfahrens ist eine Gleichung mit nur einer Unbekannten.

- **Einsetzen:** gut, wenn eine Variable schon allein steht.
- **Gleichsetzen:** gut, wenn beide Gleichungen nach $y$ aufgelöst sind.
- **Addieren:** gut, wenn sich eine Variable beim Addieren aufhebt. Notfalls multiplizierst du vorher eine Gleichung.

:::beispiel Additionsverfahren
(I) $3x + 2y = 16$ und (II) $5x - 4y = 12$.

Verdopple (I): $6x + 4y = 32$. Addiere (II): $11x = 44$, also $x = 4$. Einsetzen in (I): $12 + 2y = 16$, also $y = 2$.

Probe in (II): $20 - 8 = 12$. Die Probe gehört in die Gleichung, die du zuletzt **nicht** benutzt hast.
:::

:::fehler Nur eine Seite multipliziert
Wer (I) verdoppelt, muss auch die 16 verdoppeln. Sonst beschreibt die neue Gleichung eine andere Gerade.
:::

:::aufgabe Gleichungssystem | 1
Löse das Gleichungssystem $3x + 2y = 12$ und $x - y = -1$. Gib $x$ an.
@zahl 2 0
@hilfe Stelle die zweite Gleichung nach $x$ um oder multipliziere sie mit 2 und addiere.
@loesung
Die zweite Gleichung mal 2: $2x - 2y = -2$. Addiert zur ersten: $5x = 10$, also $x = 2$. Dann $y = x + 1 = 3$.

Probe: $3 \cdot 2 + 2 \cdot 3 = 12$.
:::

:::aufgabe Museumsbesuch | 2
Drei Erwachsene und zwei Kinder zahlen zusammen 38 €. Zwei Erwachsene und vier Kinder zahlen 36 €. Wie viel Euro kostet eine Kinderkarte?
@zahl 4 0 €
@hilfe Setze $e$ und $k$ für die Preise und stelle zwei Gleichungen auf.
@loesung
$3e + 2k = 38$ und $2e + 4k = 36$.

Die erste Gleichung mal 2: $6e + 4k = 76$. Die zweite davon abziehen: $4e = 40$, also $e = 10$. Eingesetzt: $30 + 2k = 38$, also $k = 4$.

Eine Kinderkarte kostet 4 €. Probe: $2 \cdot 10 + 4 \cdot 4 = 36$.
:::

:::aufgabe Identische Geraden | 3
Für welche Zahl $a$ hat das Gleichungssystem $2x - y = 3$ und $4x - 2y = a$ unendlich viele Lösungen?
@zahl 6 0
@hilfe Wann beschreiben beide Gleichungen dieselbe Gerade?
@loesung
Die linke Seite der zweiten Gleichung ist das Doppelte der ersten. Dieselbe Gerade entsteht, wenn auch die rechte Seite das Doppelte ist: $a = 2 \cdot 3 = 6$.

Für jedes andere $a$ sind die Geraden parallel und verschieden, dann gibt es keine Lösung.
:::

# Potenzen, Wurzeln und Zehnerpotenzen
$a^4$ bedeutet $a \cdot a \cdot a \cdot a$. Aus diesem Zählen von Faktoren folgen alle Potenzgesetze: Bei $a^3 \cdot a^2$ stehen drei und zwei Faktoren, zusammen fünf.

:::formel Potenzgesetze
$$ a^m \cdot a^n = a^{m+n} \qquad \frac{a^m}{a^n} = a^{m-n} \qquad (a^m)^n = a^{m \cdot n} $$
$$ (a \cdot b)^n = a^n \cdot b^n \qquad \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n} $$
Für $a, b > 0$ gelten sie für alle rationalen Exponenten.
:::

Damit die Gesetze auch für 0, negative Zahlen und Brüche als Exponenten gelten, muss man diese Potenzen passend festlegen:

- $a^0 = 1$, denn $\frac{a^3}{a^3} = 1$ und nach dem Gesetz $a^{3-3} = a^0$.
- $a^{-n} = \frac{1}{a^n}$, denn $a^n \cdot a^{-n} = a^0 = 1$. Ein negativer Exponent macht die Zahl **nicht** negativ.
- $a^{\frac{1}{n}} = \sqrt[n]{a}$, denn $\left(a^{\frac{1}{n}}\right)^n = a^1$. Allgemein $a^{\frac{m}{n}} = \left(\sqrt[n]{a}\right)^m$.

Die Quadratwurzel $\sqrt{a}$ ist die **nicht negative** Zahl, deren Quadrat $a$ ist. $\sqrt{25} = 5$, nicht $\pm 5$. Die Gleichung $x^2 = 25$ hat dagegen zwei Lösungen, 5 und $-5$.

**Zehnerpotenzen** machen große und kleine Zahlen übersichtlich: $45\,000 = 4{,}5 \cdot 10^4$ und $0{,}0032 = 3{,}2 \cdot 10^{-3}$. Beim Multiplizieren rechnest du Zahlen und Potenzen getrennt.

:::beispiel Schrittweise vereinfachen
$$ 32^{\frac{3}{5}} = \left(\sqrt[5]{32}\right)^3 = 2^3 = 8 \qquad\qquad 4^{-\frac{1}{2}} = \frac{1}{\sqrt{4}} = \frac{1}{2} $$
Erst die Wurzel, dann die Potenz: So bleiben die Zahlen klein.
:::

:::fehler Exponenten bei einer Summe addiert
$2^3 + 2^3$ ist nicht $2^6$. Es ist $8 + 8 = 16 = 2^4$. Die Potenzgesetze gelten für Produkte und Quotienten, nicht für Summen. Ebenso ist $\sqrt{9 + 16} = 5$ und nicht $3 + 4 = 7$.
:::

**Wurzelgleichungen** löst du durch Quadrieren. Dabei können falsche Lösungen dazukommen, denn aus $3 = -3$ wird beim Quadrieren die wahre Aussage $9 = 9$. Deshalb ist die Probe hier Pflicht.

:::aufgabe Zweierpotenzen | 1
Berechne $\frac{2^5 \cdot 2^{-3}}{2^4}$. Gib das Ergebnis als Bruch a/b oder als Dezimalzahl an.
@zahl 0.25 0.0001
@hilfe Fasse zuerst die Exponenten zusammen.
@loesung
$2^{5 + (-3) - 4} = 2^{-2} = \frac{1}{4} = 0{,}25$
:::

:::aufgabe Gleiche Potenz | 1
Welcher Term ist für alle $a > 0$ gleich $a^6$?
@wahl
( ) $a^2 \cdot a^3$
( ) $a^3 + a^3$
(x) $(a^2)^3$
( ) $a^{12} : a^2$
@hilfe Beim Potenzieren einer Potenz werden die Exponenten multipliziert.
@loesung
$(a^2)^3 = a^{2 \cdot 3} = a^6$. Die anderen: $a^2 \cdot a^3 = a^5$, $a^3 + a^3 = 2a^3$ und $a^{12} : a^2 = a^{10}$.
:::

:::aufgabe Rationaler Exponent | 2
Berechne $16^{\frac{3}{4}}$ ohne Hilfsmittel.
@zahl 8 0
@hilfe Welche Zahl ergibt hoch 4 genau 16?
@loesung
$16^{\frac{3}{4}} = \left(\sqrt[4]{16}\right)^3 = 2^3 = 8$
@fehler $16 \cdot \frac{3}{4} = 12$ verwechselt den Exponenten mit einem Faktor.
:::

:::aufgabe Licht von der Sonne | 2
Licht legt rund $3 \cdot 10^8$ m in jeder Sekunde zurück und braucht von der Sonne zur Erde rund 500 s. Wie viele Meter ist die Sonne entfernt? Du kannst das Ergebnis als Zehnerpotenz eingeben, zum Beispiel `2,4*10^7`.
@zahl 150000000000 1000000 m
@hilfe Schreibe 500 als $5 \cdot 10^2$.
@loesung
$3 \cdot 10^8 \cdot 5 \cdot 10^2 = 15 \cdot 10^{10} = 1{,}5 \cdot 10^{11}$ m. Das sind 150 Millionen Kilometer.
:::

:::aufgabe Wurzelgleichung | 3
Löse $\sqrt{x + 6} = x$ und begründe, warum nur eine der gefundenen Zahlen Lösung ist.
@hilfe Quadriere beide Seiten. Du erhältst eine quadratische Gleichung.
@loesung
Quadrieren: $x + 6 = x^2$, also $x^2 - x - 6 = 0$, faktorisiert $(x - 3)(x + 2) = 0$. Kandidaten sind $x = 3$ und $x = -2$.

**Probe:** Für $x = 3$ gilt $\sqrt{9} = 3$, das stimmt. Für $x = -2$ gilt $\sqrt{4} = 2 \neq -2$.

Die einzige Lösung ist $x = 3$. Die Zahl $-2$ ist erst durch das Quadrieren dazugekommen, denn eine Quadratwurzel ist nie negativ.
:::

# Quadratische Gleichungen
Nicht jede quadratische Gleichung braucht die Lösungsformel. Schau zuerst auf die Form:

| Form | Vorgehen | Beispiel |
|---|---|---|
| $x^2 = c$ | Wurzel ziehen, zwei Vorzeichen | $x^2 = 81$: $x = 9$ oder $x = -9$ |
| $x^2 + px = 0$ | $x$ ausklammern | $x(x + 4) = 0$: $x = 0$ oder $x = -4$ |
| $x^2 + px + q = 0$ | faktorisieren oder Lösungsformel | $x^2 + 2x - 3 = 0$: $x = 1$ oder $x = -3$ |

Beim Ausklammern und Faktorisieren nutzt du den **Satz vom Nullprodukt**: Ein Produkt ist genau dann 0, wenn mindestens ein Faktor 0 ist. Beim Faktorisieren von $x^2 + px + q$ suchst du zwei Zahlen, deren Produkt $q$ und deren Summe $p$ ist. Für $x^2 + 2x - 3$ sind das 3 und $-1$, also $(x + 3)(x - 1) = 0$.

Die Lösungsformel entsteht, indem man die linke Seite zu einem Binom ergänzt: $x^2 + px + \left(\frac{p}{2}\right)^2 = \left(\frac{p}{2}\right)^2 - q$. Links steht dann $\left(x + \frac{p}{2}\right)^2$, und man zieht die Wurzel.

:::formel Lösungsformel für die Normalform
$$ x^2 + px + q = 0 \quad\Rightarrow\quad x_{1,2} = -\frac{p}{2} \pm \sqrt{\left(\frac{p}{2}\right)^2 - q} $$
Vor $x^2$ muss der Faktor 1 stehen. Der Term unter der Wurzel heißt **Diskriminante** $D$. Für $D > 0$ gibt es genau zwei Lösungen, für $D = 0$ genau eine, für $D < 0$ keine reelle Lösung.
:::

:::beispiel Mit Normieren
$2x^2 - 12x + 10 = 0$. Teile zuerst durch 2: $x^2 - 6x + 5 = 0$, also $p = -6$ und $q = 5$.

$$ x_{1,2} = 3 \pm \sqrt{9 - 5} = 3 \pm 2 $$
Die Lösungen sind $x_1 = 1$ und $x_2 = 5$. Probe über Summe und Produkt: $1 + 5 = 6 = -p$ und $1 \cdot 5 = 5 = q$.
:::

:::fehler Vorzeichen von p und q
Bei $x^2 - 6x + 5 = 0$ ist $p = -6$, also $-\frac{p}{2} = +3$. Außerdem steht unter der Wurzel **minus** $q$. Ist $q$ negativ, wird daraus ein Plus.
:::

:::aufgabe Größere Lösung | 1
Löse $x^2 - 2x - 15 = 0$ ohne Hilfsmittel. Gib die größere Lösung an.
@zahl 5 0
@hilfe Welche zwei Zahlen haben das Produkt $-15$ und die Summe $-2$?
@loesung
$-5$ und $3$ haben das Produkt $-15$ und die Summe $-2$. Also $(x - 5)(x + 3) = 0$ mit den Lösungen 5 und $-3$. Die größere ist 5.

Mit der Formel: $x_{1,2} = 1 \pm \sqrt{1 + 15} = 1 \pm 4$.
:::

:::aufgabe Alle Lösungen finden | 1
Welche Zahlen sind Lösungen der Gleichung $x^2 = 5x$?
@wahl
[ ] $-5$
[x] $0$
[ ] $1$
[x] $5$
@hilfe Bringe alles auf eine Seite und klammere $x$ aus.
@loesung
$x^2 - 5x = 0$, also $x(x - 5) = 0$. Ein Produkt ist 0, wenn ein Faktor 0 ist: $x = 0$ oder $x = 5$.
@fehler Beim Teilen durch $x$ geht die Lösung 0 verloren.
:::

:::aufgabe Genau eine Lösung | 2
Für welche Zahl $c$ hat $x^2 + 4x + c = 0$ genau eine Lösung?
@zahl 4 0
@hilfe Wann ist die Diskriminante 0? Oder: Wann steht links ein Quadrat?
@loesung
$D = 2^2 - c = 0$, also $c = 4$. Dann ist $x^2 + 4x + 4 = (x + 2)^2$, und die einzige Lösung ist $x = -2$.
:::

:::aufgabe Vollständig lösen | 2
Löse $2x^2 - 8x - 10 = 0$ ohne Hilfsmittel. Schreibe den Lösungsweg mit Probe auf.
@hilfe Vor $x^2$ steht eine 2. Was musst du vor der Lösungsformel tun?
@loesung
Durch 2 teilen: $x^2 - 4x - 5 = 0$, also $p = -4$ und $q = -5$.

$$ x_{1,2} = 2 \pm \sqrt{4 + 5} = 2 \pm 3 $$
Die Lösungen sind $x_1 = -1$ und $x_2 = 5$.

**Probe:** $2 \cdot 1 + 8 - 10 = 0$ und $2 \cdot 25 - 40 - 10 = 0$.
@fehler Ohne das Teilen durch 2 ist die Formel mit $p = -8$ und $q = -10$ falsch angewendet. Sie gilt nur für die Normalform.
:::

# Das Wichtigste
:::merke Minus vor der Klammer
Es dreht jedes Vorzeichen in der Klammer um.
:::

:::merke Umformen von Gleichungen
Immer beide Seiten gleich behandeln, nie durch 0 oder ungeprüft durch eine Variable teilen.
:::

:::merke Lösungen eines Gleichungssystems
Zwei Geraden schneiden sich in genau einem Punkt, sind parallel (keine Lösung) oder identisch (unendlich viele Lösungen).
:::

:::merke Negative und gebrochene Exponenten
$a^{-n} = \frac{1}{a^n}$ und $a^{\frac{m}{n}} = \left(\sqrt[n]{a}\right)^m$ für $a > 0$.
:::

:::merke Quadratische Gleichung
Erst auf Normalform bringen. Die Diskriminante entscheidet, ob es zwei, eine oder keine reelle Lösung gibt.
:::

:::begriffe
Term :: sinnvoller Rechenausdruck aus Zahlen, Variablen und Rechenzeichen, ohne Gleichheitszeichen
Faktorisieren :: eine Summe als Produkt schreiben
Normalform :: quadratische Gleichung $x^2 + px + q = 0$ mit dem Faktor 1 vor $x^2$
Diskriminante :: Term unter der Wurzel in der Lösungsformel
Satz vom Nullprodukt :: ein Produkt ist genau dann 0, wenn mindestens ein Faktor 0 ist
:::

# Gemischte Aufgaben auf Prüfungsniveau
:::aufgabe Rechteckiges Beet | 2
Ein rechteckiges Beet ist 3 m länger als breit. Es hat einen Flächeninhalt von 40 m². Bestimme Länge und Breite mithilfe einer Gleichung.
@hilfe Nenne die Breite $x$. Wie lang ist das Beet dann?
@loesung
Breite $x$, Länge $x + 3$ (in m). Es gilt $x(x + 3) = 40$, also $x^2 + 3x - 40 = 0$.

Faktorisieren: $(x + 8)(x - 5) = 0$. Lösungen der Gleichung sind $-8$ und $5$. Eine Breite kann nicht negativ sein, also bleibt $x = 5$.

Das Beet ist **5 m breit und 8 m lang**. Probe: $5 \cdot 8 = 40$.
@fehler Die negative Lösung darf nicht stillschweigend verschwinden. Schreibe dazu, warum sie entfällt.
:::

:::aufgabe Immer ungerade | 3
Zeige: Die Differenz der Quadrate zweier aufeinanderfolgender natürlicher Zahlen ist immer ungerade. Prüfe die Aussage zuerst an einem Beispiel.
@hilfe Nenne die kleinere Zahl $n$. Wie heißt die nächste?
@loesung
**Beispiel:** $7^2 - 6^2 = 49 - 36 = 13$ ist ungerade.

**Allgemein:** Für jede natürliche Zahl $n$ gilt

$$ (n+1)^2 - n^2 = n^2 + 2n + 1 - n^2 = 2n + 1 $$
$2n$ ist immer gerade, also ist $2n + 1$ immer ungerade.
@fehler Beispiele allein beweisen nichts. Sie zeigen nur, dass die Aussage in diesen Fällen stimmt. Der Beweis braucht die Variable $n$.
:::
