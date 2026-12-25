---
id: mat-logarithmus
fach: mat
titel: Umkehrfunktion, Logarithmus und Tangens
kurz: Wie man eine Funktion rückwärts liest, Gleichungen mit der Unbekannten im Exponenten löst und aus Sinus und Kosinus den Tangens baut.
minuten: 50
folge: 50
tags: ln, lg, Logarithmengesetze, Exponentialgleichung, Umkehren, Spiegelung, Tangensfunktion, C-14, pH-Wert
quellen: lp-mat, openstax-mat, vwv-blf
lehrplan: Klasse 10, Lernbereich 4: Funktionale Zusammenhänge. Umkehren von Funktionen, Logarithmus, Exponentialgleichungen, Tangens als Verknüpfung (verbindlich)
geprueft: 25.12.2026
---
# Die Frage rückwärts stellen
„Wie viel Geld habe ich nach 10 Jahren?“ beantwortet eine Exponentialfunktion. „Nach wie vielen Jahren hat sich mein Geld verdoppelt?“ ist dieselbe Situation, aber rückwärts gefragt: Der Funktionswert ist bekannt, die Stelle gesucht. Für solche Fragen gibt es Umkehrfunktionen. Die Umkehrung des Potenzierens mit fester Basis heißt Logarithmus.

Am Ende kannst du …

- entscheiden, ob eine Funktion umkehrbar ist, und die Umkehrfunktion bestimmen,
- erklären, was ein Logarithmus ist, und einfache Logarithmen im Kopf berechnen,
- Eigenschaften der Logarithmusfunktion aus denen der Exponentialfunktion ableiten,
- Gleichungen der Form $a^x = b$ lösen,
- die Tangensfunktion als Quotient von Sinus und Kosinus untersuchen.

:::info BLF 2027
Der Lernbereich 4 „Funktionale Zusammenhänge“ gehört zum verbindlichen Stoff der Klasse 10, ist aber von der BLF Mathematik im Schuljahr 2026/27 ausgenommen. In Klassenarbeiten und in der Oberstufe wird er vorausgesetzt.
:::

# Eine Funktion umkehren
Eine Funktion $f$ ordnet jedem $x$ genau ein $y$ zu. Beim Umkehren will man vom $y$ zurück zum $x$. Das klappt nur, wenn zu jedem $y$ des Wertebereichs auch **nur ein** $x$ gehört. Solche Funktionen heißen **umkehrbar** (eineindeutig).

- $f(x) = 2x - 4$ ist umkehrbar. Jeder Wert kommt genau einmal vor.
- $f(x) = x^2$ ist auf ganz $\mathbb{R}$ nicht umkehrbar: Zum Wert 9 gehören $x = 3$ und $x = -3$. Schränkt man den Definitionsbereich auf $x \ge 0$ ein, ist sie umkehrbar.

Am Graphen erkennt man das so: Schneidet jede waagerechte Gerade den Graphen höchstens einmal, ist die Funktion umkehrbar. Streng monotone Funktionen erfüllen das immer.

:::beispiel Umkehrfunktion rechnerisch bestimmen
$f(x) = 2x - 4$

1. Schreibe $y = 2x - 4$.
2. Löse nach $x$ auf: $x = \frac{y + 4}{2} = \frac12 y + 2$.
3. Tausche die Namen $x$ und $y$, damit die Variable wieder $x$ heißt: $f^{-1}(x) = \frac12 x + 2$.

Probe: $f(5) = 6$ und $f^{-1}(6) = 3 + 2 = 5$. Die Umkehrfunktion macht die Zuordnung rückgängig.
:::

Man schreibt $f^{-1}$, gelesen „f oben minus eins“.

:::fehler Umkehrfunktion mit Kehrwert verwechselt
$f^{-1}(x)$ bedeutet nicht $\frac{1}{f(x)}$. Der Kehrwert von $2x - 4$ ist $\frac{1}{2x-4}$, die Umkehrfunktion ist $\frac12 x + 2$. Das sind völlig verschiedene Funktionen.
:::

**Am Graphen:** Beim Tauschen von $x$ und $y$ wird aus dem Punkt $(5 \mid 6)$ der Punkt $(6 \mid 5)$. Geometrisch ist das eine Spiegelung an der Geraden $y = x$. Der Graph von $f^{-1}$ ist also das Spiegelbild des Graphen von $f$ an dieser Geraden (bei gleicher Einteilung beider Achsen).

:::merke Funktion und Umkehrfunktion
Definitionsbereich und Wertebereich tauschen die Rollen. Die Graphen liegen spiegelbildlich zur Geraden $y = x$. Es gilt $f^{-1}(f(x)) = x$.
:::

Für kompliziertere Terme übernimmt ein MMS das Auflösen nach $x$. Prüfe dann, welcher Teil des Graphen gemeint ist: Beim Auflösen von $y = x^2$ erhältst du $\sqrt{y}$ und $-\sqrt{y}$. Für $x \ge 0$ ist $f^{-1}(x) = \sqrt{x}$ die richtige Umkehrfunktion.

# Was ein Logarithmus ist
Exponentialfunktionen sind streng monoton, also umkehrbar. Ihre Eigenschaften findest du in [Wachstum und Exponentialfunktionen](#/lektion/mat-wachstum). Umkehren heißt hier: Zu einem gegebenen Wert $b$ den **Exponenten** suchen.

:::formel Logarithmus
$$x = \log_a b \quad\text{bedeutet}\quad a^x = b$$

$\log_a b$ ist der Exponent, mit dem man $a$ potenzieren muss, um $b$ zu erhalten. Bedingungen: $a > 0$, $a \neq 1$ und $b > 0$. Schreibweisen: $\ln$ steht für die Basis $e \approx 2{,}718$, $\lg$ für die Basis 10.
:::

Lies $\log_2 8$ als Frage: „2 hoch wie viel ist 8?“ Die Antwort ist 3.

| Logarithmus | Frage | Wert |
|---|---|---|
| $\log_2 32$ | $2^? = 32$ | 5 |
| $\log_3 \frac19$ | $3^? = \frac19$ | −2 |
| $\log_5 1$ | $5^? = 1$ | 0 |
| $\log_9 3$ | $9^? = 3$ | $\frac12$ |
| $\lg 0{,}001$ | $10^? = 0{,}001$ | −3 |
| $\ln e$ | $e^? = e$ | 1 |

Ein Logarithmus von 0 oder einer negativen Zahl existiert in den reellen Zahlen nicht, weil $a^x$ immer positiv ist.

# Eigenschaften der Logarithmusfunktion
Der Graph von $y = \ln x$ entsteht, indem man den Graphen von $y = e^x$ an der Geraden $y = x$ spiegelt. Jede Eigenschaft der Exponentialfunktion wird dabei zu einer Eigenschaft des Logarithmus:

| | $y = e^x$ | $y = \ln x$ |
|---|---|---|
| Definitionsbereich | $\mathbb{R}$ | $x > 0$ |
| Wertebereich | $y > 0$ | $\mathbb{R}$ |
| besondere Punkte | $(0 \mid 1)$, $(1 \mid e)$ | $(1 \mid 0)$, $(e \mid 1)$ |
| Asymptote | $x$-Achse | $y$-Achse |
| Nullstelle | keine | $x = 1$ |
| Monotonie | streng wachsend | streng wachsend |

Obwohl $\ln x$ immer langsamer wächst, gibt es keine obere Grenze. Der Wert 10 wird erst bei $x = e^{10} \approx 22\,026$ erreicht, der Wert 20 bei rund 485 Millionen.

Schau dir im Modell zuerst den Graphen von $\ln x$ an. Wo liegt die Nullstelle, und was geschieht nahe bei $x = 0$? Verschiebe ihn dann mit $e = 2$. Welche Stelle ist jetzt die Grenze des Definitionsbereichs?

::vis graph start=ln nur=ln

Mit $e = 2$ entsteht $\ln(x + 2)$. Der Graph rückt um 2 nach links, der Definitionsbereich ist nun $x > -2$, die Nullstelle liegt bei $x = -1$.

Für eine Basis zwischen 0 und 1 ist die Logarithmusfunktion wie die zugehörige Exponentialfunktion streng monoton fallend.

# Rechnen mit Logarithmen
Weil Logarithmen Exponenten sind, stammen ihre Rechenregeln aus den Potenzgesetzen. Beim Multiplizieren von Potenzen werden Exponenten addiert. Also wird beim Logarithmus aus einem Produkt eine Summe.

:::formel Logarithmengesetze
$$\log_a(u \cdot v) = \log_a u + \log_a v$$

$$\log_a \frac{u}{v} = \log_a u - \log_a v$$

$$\log_a(u^r) = r \cdot \log_a u$$

Für $u > 0$, $v > 0$ und beliebiges reelles $r$. Alle Logarithmen müssen dieselbe Basis haben.
:::

:::aufklappen Warum die Gesetze gelten
Setze $x = \log_a u$ und $y = \log_a v$. Das bedeutet $u = a^x$ und $v = a^y$.

**Produkt:** $u \cdot v = a^x \cdot a^y = a^{x+y}$. Der Exponent zu $u \cdot v$ ist also $x + y$, das heißt $\log_a(u \cdot v) = \log_a u + \log_a v$.

**Quotient:** $\frac{u}{v} = \frac{a^x}{a^y} = a^{x-y}$, also $\log_a \frac uv = \log_a u - \log_a v$.

**Potenz:** $u^r = (a^x)^r = a^{r \cdot x}$, also $\log_a(u^r) = r \cdot \log_a u$.
:::

Beispiel: $\log_6 4 + \log_6 9 = \log_6 36 = 2$.

:::fehler Erfundene Gesetze
$\log_a(u + v)$ lässt sich **nicht** in $\log_a u + \log_a v$ zerlegen. Gegenbeispiel: $\lg(10 + 10) = \lg 20 \approx 1{,}3$, aber $\lg 10 + \lg 10 = 2$. Auch $\frac{\log_a u}{\log_a v}$ ist nicht $\log_a \frac uv$.
:::

# Gleichungen mit der Unbekannten im Exponenten
Eine Gleichung wie $3^x = 20$ heißt **Exponentialgleichung**. Man wendet auf beide Seiten den Logarithmus an und holt den Exponenten mit dem dritten Gesetz nach vorn:

$$3^x = 20 \;\Rightarrow\; \ln(3^x) = \ln 20 \;\Rightarrow\; x \cdot \ln 3 = \ln 20 \;\Rightarrow\; x = \frac{\ln 20}{\ln 3} \approx 2{,}73$$

Das passt zur Schätzung, denn $3^2 = 9$ und $3^3 = 27$. Zugleich zeigt die Rechnung, wie man jeden Logarithmus mit $\ln$ ausdrückt.

:::formel Lösung von a hoch x gleich b
$$a^x = b \quad\Leftrightarrow\quad x = \log_a b = \frac{\ln b}{\ln a}$$

Für $a > 0$, $a \neq 1$ und $b > 0$ gibt es genau eine Lösung. Für $b \le 0$ gibt es keine.
:::

Steht mehr in der Gleichung, isoliert man zuerst die Potenz:

:::beispiel Schrittweise auflösen
$$2 \cdot e^{0{,}5x} - 3 = 7$$

Plus 3 und durch 2 teilen: $e^{0{,}5x} = 5$.

Auf beiden Seiten $\ln$ anwenden: $0{,}5x = \ln 5$, denn $\ln(e^{0{,}5x}) = 0{,}5x$.

Also $x = 2 \cdot \ln 5 \approx 3{,}22$. Probe: $2 \cdot e^{1{,}609} - 3 \approx 2 \cdot 5 - 3 = 7$.
:::

:::beispiel Wie alt ist das Holz?
Lebewesen nehmen ständig Kohlenstoff auf, darunter das radioaktive C-14. Nach dem Tod zerfällt es mit einer Halbwertszeit von rund 5730 Jahren. In einem Stück Holz sind noch 60 % des ursprünglichen C-14 vorhanden.

$$\left(\tfrac12\right)^{\frac{t}{5730}} = 0{,}6 \;\Rightarrow\; \frac{t}{5730} = \frac{\ln 0{,}6}{\ln 0{,}5} \approx 0{,}737 \;\Rightarrow\; t \approx 4220$$

Das Holz ist nach diesem einfachen Modell rund **4200 Jahre** alt. Weniger als eine Halbwertszeit ist vergangen, das passt zu mehr als 50 %. In der Praxis wird das Ergebnis noch korrigiert, weil der C-14-Gehalt der Luft früher nicht immer gleich war.
:::

:::alltag Skalen für riesige Bereiche
Logarithmen machen aus Faktoren gleiche Schritte. Der **pH-Wert** ist $-\lg$ der Konzentration der Wasserstoff-Ionen in mol/l: Ein Schritt um 1 bedeutet das Zehnfache. Beim **Schallpegel** entspricht ein Plus von 10 Dezibel der zehnfachen Schallintensität. So passen Größen, die sich um viele Zehnerpotenzen unterscheiden, in eine handliche Skala.
:::

# Der Tangens: eine Funktion aus zwei anderen
Aus bekannten Funktionen kann man neue bauen, etwa durch Addieren, Multiplizieren oder Teilen. Das wichtigste Beispiel ist der Quotient aus Sinus und Kosinus.

:::formel Tangensfunktion
$$\tan x = \frac{\sin x}{\cos x} \qquad \text{definiert für } x \neq \frac{\pi}{2} + k \cdot \pi \quad (k \in \mathbb{Z})$$

Im rechtwinkligen Dreieck ist das Gegenkathete durch Ankathete, denn die Hypotenuse kürzt sich.
:::

Alle Eigenschaften folgen aus denen von Sinus und Kosinus:

- **Nullstellen:** Ein Bruch ist null, wenn der Zähler null ist (und der Nenner nicht). Also $x = k \cdot \pi$, wie beim Sinus.
- **Polstellen:** Wo der Nenner $\cos x$ null ist, also bei $x = \frac{\pi}{2} + k\pi$, ist der Tangens nicht definiert. In der Nähe wächst der Betrag über jede Grenze, der Graph hat dort senkrechte Asymptoten.
- **Periode $\pi$:** Nach einer halben Drehung wechseln Sinus und Kosinus beide das Vorzeichen. Im Quotienten hebt sich das auf: $\tan(x + \pi) = \frac{-\sin x}{-\cos x} = \tan x$.
- **Wertebereich:** alle reellen Zahlen.
- **Symmetrie:** $\tan(-x) = \frac{-\sin x}{\cos x} = -\tan x$, punktsymmetrisch zum Ursprung.
- **Monotonie:** zwischen zwei benachbarten Polstellen streng wachsend.

Prüfe das am Einheitskreis: Lies $\tan\alpha$ bei 45° ab. Nähere dich dann langsam 90° und achte darauf, wie Zähler und Nenner sich ändern. Was steht bei genau 90°? Vergleiche zum Schluss die Werte bei 30° und bei 210°.

::vis einheitskreis

Bei 45° sind Sinus und Kosinus gleich groß, also ist $\tan 45° = 1$. Nahe 90° wird durch eine sehr kleine Zahl geteilt, der Wert schießt in die Höhe. Bei 210° steht derselbe Wert wie bei 30°, weil die Periode 180° beträgt.

Allgemeines zum Verknüpfen und Verketten findest du in [Systematik reeller Funktionen](#/lektion/mat-funktionen).

# Das Wichtigste
:::begriffe
Umkehrbar :: jeder Wert der Funktion wird an genau einer Stelle angenommen
Umkehrfunktion :: Funktion, die eine Zuordnung rückgängig macht, Schreibweise f⁻¹
Logarithmus :: Exponent, mit dem man die Basis potenzieren muss, um eine gegebene Zahl zu erhalten
Natürlicher Logarithmus :: Logarithmus zur Basis e, Schreibweise ln
Exponentialgleichung :: Gleichung, in der die Unbekannte im Exponenten steht
Polstelle :: Stelle, in deren Nähe die Beträge der Funktionswerte über jede Grenze wachsen
Tangensfunktion :: Quotient aus Sinus und Kosinus mit der Periode π
:::

:::merke Logarithmus als Frage
$\log_a b$ beantwortet die Frage „$a$ hoch wie viel ist $b$?“
:::

:::merke Exponent nach vorn holen
$\ln(a^x) = x \cdot \ln a$. Deshalb hat $a^x = b$ die Lösung $x = \frac{\ln b}{\ln a}$.
:::

# Aufgaben
:::aufgabe Logarithmen im Kopf (ohne Hilfsmittel) | 1
Bestimme $\log_4 64$.
@zahl 3 0
@hilfe 4 hoch wie viel ist 64?
@loesung
$4^2 = 16$ und $4^3 = 64$, also $\log_4 64 = 3$.
@fehler 16 entsteht durch $64 : 4$. Gesucht ist aber ein Exponent, kein Quotient.
:::

:::aufgabe Negativer Logarithmus (ohne Hilfsmittel) | 1
Bestimme $\log_2 \frac{1}{8}$.
@zahl -3 0
@hilfe Schreibe $\frac18$ als Potenz von 2.
@loesung
$\frac18 = \frac{1}{2^3} = 2^{-3}$, also $\log_2 \frac18 = -3$. Der Logarithmus darf negativ sein, nur sein Argument nicht.
:::

:::aufgabe Umkehrfunktion (ohne Hilfsmittel) | 2
Welche Funktion ist die Umkehrfunktion von $f(x) = 3x + 6$?
@wahl
( ) $y = \frac{1}{3x + 6}$
( ) $y = -3x - 6$
(x) $y = \frac13 x - 2$
( ) $y = \frac13 x - 6$
@hilfe Löse $y = 3x + 6$ nach $x$ auf und tausche dann die Variablen.
@loesung
$y - 6 = 3x$, also $x = \frac{y - 6}{3} = \frac13 y - 2$. Nach dem Tauschen: $f^{-1}(x) = \frac13 x - 2$.

Probe: $f(1) = 9$ und $f^{-1}(9) = 3 - 2 = 1$.
@fehler $\frac13 x - 6$ teilt nur einen Teil des Terms durch 3.
:::

:::aufgabe Gesetze anwenden (ohne Hilfsmittel) | 2
Welche Umformungen sind für alle $u, v > 0$ richtig?
@wahl
[x] $\ln(u \cdot v) = \ln u + \ln v$
[x] $\ln(u^3) = 3 \cdot \ln u$
[x] $\ln\frac1u = -\ln u$
[ ] $\ln(u + v) = \ln u \cdot \ln v$
[ ] $(\ln u)^2 = 2 \cdot \ln u$
@hilfe Teste unsichere Umformungen mit $u = v = 1$ oder $u = e$.
@loesung
Die ersten beiden sind die Gesetze für Produkt und Potenz. Die dritte folgt aus $\ln\frac1u = \ln(u^{-1}) = -1 \cdot \ln u$.

Falsch ist $\ln(u+v) = \ln u \cdot \ln v$: Für $u = v = 1$ steht links $\ln 2 \approx 0{,}69$, rechts 0. Falsch ist auch $(\ln u)^2 = 2\ln u$: Für $u = e$ steht links 1, rechts 2. Das Gesetz gilt nur, wenn der Exponent beim Argument steht.
:::

:::aufgabe Definitionsbereich (ohne Hilfsmittel) | 2
Gegeben ist $f(x) = \ln(x - 3)$. Bestimme Definitionsbereich, Nullstelle und Asymptote und beschreibe, wie der Graph aus $y = \ln x$ entsteht.
@hilfe Das Argument des Logarithmus muss positiv sein. Wann ist $\ln z = 0$?
@loesung
- Definitionsbereich: $x - 3 > 0$, also $x > 3$.
- Nullstelle: $\ln z = 0$ gilt nur für $z = 1$. Aus $x - 3 = 1$ folgt $x = 4$.
- Asymptote: die senkrechte Gerade $x = 3$.
- Der Graph von $\ln x$ ist um 3 nach **rechts** verschoben.
@fehler $x = 3$ ist keine Nullstelle. Dort ist die Funktion gar nicht definiert.
:::

:::aufgabe Exponentialgleichung ohne Rechner (ohne Hilfsmittel) | 2
Löse $5 \cdot 2^x - 10 = 30$.
@zahl 3 0
@hilfe Bringe die Potenz allein auf eine Seite.
@loesung
$5 \cdot 2^x = 40$, $2^x = 8 = 2^3$, also $x = 3$.
@fehler $5 \cdot 2^x$ ist nicht $10^x$. Erst wird potenziert, dann multipliziert.
:::

:::aufgabe Verdopplung des Kapitals | 2
Ein Guthaben wird mit 3 % pro Jahr verzinst, die Zinsen werden mitverzinst. Nach wie vielen Jahren hat es sich rechnerisch verdoppelt? Runde auf eine Nachkommastelle.
@zahl 23.4 0.06 Jahre
@hilfe Der Anfangsbetrag kürzt sich heraus.
@loesung
$$1{,}03^n = 2 \;\Rightarrow\; n = \frac{\ln 2}{\ln 1{,}03} \approx 23{,}4$$

Nach rund 23,4 Jahren ist das Doppelte erreicht. Werden Zinsen nur am Jahresende gutgeschrieben, ist es nach 24 Jahren so weit.
@fehler $100 : 3 \approx 33{,}3$ gilt ohne Zinseszins.
:::

:::aufgabe Kaffee auf Trinktemperatur | 3
Die Temperatur eines Kaffees (in °C) folgt $T(t) = 20 + 60 \cdot 0{,}9^t$ mit $t$ in Minuten.

a) Welche Temperatur hat er zu Beginn, und welcher nähert er sich an?

b) Wann ist er auf 40 °C abgekühlt?

c) Warum hat die Gleichung $T(t) = 15$ keine Lösung?
@hilfe Bringe erst die 20, dann die 60 auf die andere Seite.
@loesung
a) $T(0) = 20 + 60 = 80$. Weil $0{,}9^t$ gegen 0 geht, nähert sich die Temperatur 20 °C.

b)

$$20 + 60 \cdot 0{,}9^t = 40 \;\Rightarrow\; 0{,}9^t = \tfrac13 \;\Rightarrow\; t = \frac{\ln\frac13}{\ln 0{,}9} \approx 10{,}4$$

Nach rund **10,4 Minuten** hat der Kaffee 40 °C.

c) $60 \cdot 0{,}9^t = -5$ müsste gelten. Eine Potenz mit positiver Basis ist aber immer positiv. Anschaulich: Der Kaffee wird nie kälter als der Raum.
@fehler Den Logarithmus schon anzuwenden, solange noch „20 +“ davor steht. $\ln(20 + 60 \cdot 0{,}9^t)$ lässt sich nicht zerlegen.
:::

:::aufgabe pH-Wert | 2
Es gilt $\mathrm{pH} = -\lg c$, wobei $c$ die Zahl der Mol Wasserstoff-Ionen pro Liter ist. Ein Getränk hat $c = 0{,}00025$. Berechne den pH-Wert auf eine Nachkommastelle.
@zahl 3.6 0.01
@hilfe Der Logarithmus einer Zahl zwischen 0 und 1 ist negativ.
@loesung
$$\mathrm{pH} = -\lg 0{,}00025 \approx 3{,}6$$

Schätzung: $c$ liegt zwischen $10^{-4}$ und $10^{-3}$, der pH-Wert also zwischen 3 und 4. Das Getränk ist sauer. Wasser mit dem pH-Wert 5,6 enthielte hundertmal weniger Wasserstoff-Ionen, denn der Unterschied beträgt 2 pH-Einheiten.
:::

:::aufgabe Umkehrbar machen | 3
Gegeben ist $f(x) = (x - 1)^2 + 2$.

a) Begründe, warum $f$ auf $\mathbb{R}$ nicht umkehrbar ist.

b) Bestimme die Umkehrfunktion für den Definitionsbereich $x \ge 1$ und gib deren Definitions- und Wertebereich an.
@hilfe Wo liegt der Scheitelpunkt der Parabel? Welches Vorzeichen hat $x - 1$ für $x \ge 1$?
@loesung
a) Der Scheitelpunkt ist $(1 \mid 2)$. Werte über 2 kommen links und rechts davon je einmal vor, zum Beispiel $f(0) = 3 = f(2)$. Zu $y = 3$ gehören also zwei Stellen.

b) $y = (x-1)^2 + 2$, also $(x-1)^2 = y - 2$. Wegen $x \ge 1$ ist $x - 1 \ge 0$, daher gilt nur die positive Wurzel: $x - 1 = \sqrt{y - 2}$.

$$f^{-1}(x) = 1 + \sqrt{x - 2}$$

Definitionsbereich von $f^{-1}$ ist $x \ge 2$ (der Wertebereich von $f$), der Wertebereich ist $y \ge 1$ (der eingeschränkte Definitionsbereich von $f$). Probe: $f(3) = 6$, $f^{-1}(6) = 1 + \sqrt4 = 3$.
:::

:::aufgabe Tangens untersuchen | 3
a) Begründe mit der Definition, warum $\tan x$ bei $x = \frac{\pi}{2}$ nicht definiert ist, $\sin x$ aber schon.

b) Gib alle Lösungen von $\tan x = 1$ an.

c) Eine Straße hat 12 % Steigung. Berechne ihren Neigungswinkel.
@hilfe Bei b) hilft die Frage, wo Sinus und Kosinus gleich groß sind und dasselbe Vorzeichen haben. 12 % Steigung heißt 12 m Höhe auf 100 m in der Waagerechten.
@loesung
a) $\cos\frac{\pi}{2} = 0$. Der Quotient $\frac{\sin x}{\cos x}$ hätte dort den Nenner null, und durch null darf man nicht teilen. Der Sinus selbst ist überall definiert, $\sin\frac{\pi}{2} = 1$.

b) $\sin x = \cos x$ gilt bei $x = \frac{\pi}{4}$. Weil der Tangens die Periode $\pi$ hat und zwischen zwei Polstellen jeden Wert nur einmal annimmt, sind alle Lösungen $x = \frac{\pi}{4} + k \cdot \pi$ mit $k \in \mathbb{Z}$.

c) $\tan\alpha = \frac{12}{100} = 0{,}12$, also $\alpha \approx 6{,}8°$.
@fehler Bei b) nur $\frac{\pi}{4}$ zu nennen oder die Periode $2\pi$ zu verwenden. Auch $\frac{5\pi}{4}$ ist eine Lösung.
:::

:::aufgabe Zwei verschiedene Basen | 3
Löse die Gleichung $2^{x+1} = 3^x$ rechnerisch. Gib den Wert auf zwei Nachkommastellen an.
@zahl 1.71 0.005
@hilfe Wende auf beide Seiten $\ln$ an und sammle danach alle Terme mit $x$ auf einer Seite.
@loesung
$$(x + 1) \cdot \ln 2 = x \cdot \ln 3 \;\Rightarrow\; \ln 2 = x \cdot (\ln 3 - \ln 2) \;\Rightarrow\; x = \frac{\ln 2}{\ln 3 - \ln 2} \approx 1{,}71$$

Probe: $2^{2{,}71} \approx 6{,}54$ und $3^{1{,}71} \approx 6{,}54$.
@fehler Die Klammer um $x + 1$ zu vergessen. Der ganze Exponent wird mit $\ln 2$ multipliziert.
:::
