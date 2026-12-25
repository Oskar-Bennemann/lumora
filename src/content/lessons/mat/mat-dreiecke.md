---
id: mat-dreiecke
fach: mat
titel: Sinussatz und Kosinussatz
kurz: Wie man in jedem Dreieck fehlende Seiten, Winkel und Flächen berechnet, auch ohne rechten Winkel.
minuten: 55
folge: 40
tags: Trigonometrie, allgemeines Dreieck, Flächeninhalt, Kongruenzsätze, SSW, Vermessung, Pyramide, Kegel, stumpfer Winkel
quellen: lp-mat, openstax-mat, vwv-blf
blf: mathe
lehrplan: Klasse 10, Lernbereich 3: Algebraisches Lösen geometrischer Probleme. Herleitung und Anwendung von Sinussatz, Kosinussatz und Flächeninhaltsformel, Berechnungen an Dreiecken, Pyramiden und Kegeln (verbindlich)
geprueft: 25.12.2026
---
# Messen, was man nicht erreichen kann
Wie breit ist ein Fluss, wenn du nur auf einer Seite stehst? Wie hoch ist ein Turm, dessen Fuß hinter einem Zaun liegt? Vermesserinnen und Vermesser lösen solche Aufgaben mit Dreiecken: Sie messen eine Strecke und einige Winkel, den Rest berechnen sie.

Im rechtwinkligen Dreieck kannst du das schon mit Pythagoras, Sinus, Kosinus und Tangens. In den meisten Dreiecken gibt es aber keinen rechten Winkel. Der Trick ist immer derselbe: Eine Höhe zerlegt jedes Dreieck in rechtwinklige Teile. Daraus entstehen zwei Sätze, die in **jedem** Dreieck gelten.

Am Ende kannst du …

- Flächeninhaltsformel, Sinussatz und Kosinussatz herleiten, auch für stumpfwinklige Dreiecke,
- zu gegebenen Stücken den passenden Satz auswählen,
- erkennen, wann es keine, eine oder zwei Lösungen gibt,
- Strecken und Winkel in Sachaufgaben, Pyramiden und Kegeln berechnen.

# Was du schon kennst und was dazukommt
**Bezeichnungen:** Die Seite $a$ liegt der Ecke $A$ mit dem Winkel $\alpha$ gegenüber, ebenso $b$ dem Winkel $\beta$ und $c$ dem Winkel $\gamma$. Die Winkelsumme ist 180°. Der größeren Seite liegt immer der größere Winkel gegenüber.

**Im rechtwinkligen Dreieck** gilt: $\sin\alpha = \frac{\text{Gegenkathete}}{\text{Hypotenuse}}$, $\cos\alpha = \frac{\text{Ankathete}}{\text{Hypotenuse}}$, $\tan\alpha = \frac{\text{Gegenkathete}}{\text{Ankathete}}$. Zum Wiederholen: [Geometrie und Trigonometrie](#/lektion/mat-g-geometrie).

**Neu:** Im allgemeinen Dreieck kommen Winkel über 90° vor. Am Einheitskreis (siehe [Sinusfunktion](#/lektion/mat-sinus)) sieht man, wie Sinus und Kosinus dort definiert sind. Spiegelt man den Punkt an der $y$-Achse, bleibt seine Höhe gleich, und die $x$-Koordinate wechselt das Vorzeichen:

$$\sin(180° - \alpha) = \sin\alpha \qquad \cos(180° - \alpha) = -\cos\alpha$$

Für stumpfe Winkel ist der Sinus also positiv und der Kosinus negativ. Zum Beispiel ist $\sin 120° = \sin 60° = \frac{\sqrt3}{2}$ und $\cos 120° = -\cos 60° = -\frac12$. Diese beiden Beziehungen sorgen dafür, dass die folgenden Sätze ohne Ausnahme gelten.

# Der Flächeninhalt aus zwei Seiten und dem Winkel dazwischen
Der Flächeninhalt ist $A = \frac12 \cdot c \cdot h_c$, wobei $h_c$ die Höhe von $C$ auf die Gerade durch $A$ und $B$ ist. Die Höhe ist meist nicht gegeben. Wir drücken sie durch $b$ und $\alpha$ aus.

**Fall 1: $\alpha$ ist spitz.** Der Fußpunkt $F$ der Höhe liegt von $A$ aus in Richtung $B$. Im rechtwinkligen Dreieck $AFC$ ist $b$ die Hypotenuse und $h_c$ liegt $\alpha$ gegenüber. Also ist $\sin\alpha = \frac{h_c}{b}$ und damit $h_c = b \cdot \sin\alpha$.

**Fall 2: $\alpha$ ist stumpf.** Jetzt liegt $F$ außerhalb des Dreiecks auf der Verlängerung von $BA$ über $A$ hinaus. Das rechtwinklige Dreieck $AFC$ hat bei $A$ den Nebenwinkel $180° - \alpha$. Also ist $h_c = b \cdot \sin(180° - \alpha)$, und das ist wieder $b \cdot \sin\alpha$.

**Fall 3: $\alpha = 90°$.** Dann ist $h_c = b$, und wegen $\sin 90° = 1$ stimmt die Formel ebenfalls.

In jedem Fall ist $h_c = b \cdot \sin\alpha$. Eingesetzt ergibt sich $A = \frac12 \cdot b \cdot c \cdot \sin\alpha$. Weil man die Ecken beliebig umbenennen kann, gilt das für jedes Paar von Seiten.

:::formel Flächeninhalt eines Dreiecks
$$A = \tfrac12 \cdot b \cdot c \cdot \sin\alpha = \tfrac12 \cdot a \cdot c \cdot \sin\beta = \tfrac12 \cdot a \cdot b \cdot \sin\gamma$$

Der Winkel muss **zwischen** den beiden Seiten liegen. Gilt in jedem Dreieck.
:::

# Der Sinussatz
Alle drei Terme der Flächenformel beschreiben denselben Flächeninhalt, also sind sie gleich groß:

$$\tfrac12 bc \sin\alpha = \tfrac12 ac \sin\beta = \tfrac12 ab \sin\gamma$$

Teilt man alles durch $\frac12 abc$, kürzen sich jeweils zwei Seiten heraus, und es bleibt

$$\frac{\sin\alpha}{a} = \frac{\sin\beta}{b} = \frac{\sin\gamma}{c}$$

Mit den Kehrwerten steht der Satz in der üblichen Form da. Da die Flächenformel auch für stumpfe Winkel hergeleitet ist, gilt der Sinussatz ebenfalls in jedem Dreieck.

:::formel Sinussatz
$$\frac{a}{\sin\alpha} = \frac{b}{\sin\beta} = \frac{c}{\sin\gamma}$$

In jedem Dreieck ist das Verhältnis aus einer Seite und dem Sinus des gegenüberliegenden Winkels gleich. Anwendbar, sobald eine Seite **und** ihr Gegenwinkel bekannt sind und dazu ein weiteres Stück.
:::

:::aufklappen Herleitung direkt über die Höhe
Man kann den Sinussatz auch ohne Flächeninhalt zeigen. Die Höhe $h_c$ gehört zu zwei rechtwinkligen Dreiecken. Aus dem mit der Ecke $A$ folgt $h_c = b \cdot \sin\alpha$, aus dem mit der Ecke $B$ folgt $h_c = a \cdot \sin\beta$.

Ist einer der Winkel stumpf, zum Beispiel $\alpha$, liegt der Fußpunkt außerhalb. Im Dreieck $AFC$ steht dann $180° - \alpha$, und $h_c = b \cdot \sin(180° - \alpha) = b \cdot \sin\alpha$ gilt weiter. An der Ecke $B$ ändert sich nichts.

Gleichsetzen: $b \cdot \sin\alpha = a \cdot \sin\beta$. Teilen durch $\sin\alpha \cdot \sin\beta$ liefert $\frac{b}{\sin\beta} = \frac{a}{\sin\alpha}$. Mit einer anderen Höhe erhält man die Gleichheit mit $\frac{c}{\sin\gamma}$.
:::

:::beispiel Eine Seite und zwei Winkel
Gegeben: $c = 12$ cm, $\alpha = 65°$, $\beta = 48°$. Gesucht: $a$ und $b$.

**Dritter Winkel:** $\gamma = 180° - 65° - 48° = 67°$. Jetzt kennen wir mit $c$ und $\gamma$ ein Paar.

$$a = \frac{c \cdot \sin\alpha}{\sin\gamma} = \frac{12 \cdot \sin 65°}{\sin 67°} \approx 11{,}8 \qquad b = \frac{12 \cdot \sin 48°}{\sin 67°} \approx 9{,}7$$

Es ist $a \approx 11{,}8$ cm und $b \approx 9{,}7$ cm. Kontrolle: Zum größten Winkel (67°) gehört die größte Seite (12 cm), zum kleinsten (48°) die kleinste.
:::

# Der Kosinussatz
Sind zwei Seiten und der Winkel dazwischen gegeben, hilft der Sinussatz nicht weiter, weil kein vollständiges Paar bekannt ist. Dafür braucht man eine Verallgemeinerung des Satzes von Pythagoras.

Gegeben sind $b$, $c$ und $\alpha$, gesucht ist $a$. Wieder sei $F$ der Fußpunkt der Höhe $h_c$.

**Fall 1: $\alpha$ ist spitz.** Die Strecke $AF$ hat die Länge $q = b \cdot \cos\alpha$. Für die Strecke $FB$ gibt es zwei Möglichkeiten: Liegt $F$ zwischen $A$ und $B$, ist sie $c - q$ lang. Ist $\beta$ stumpf, liegt $F$ jenseits von $B$, dann ist sie $q - c$ lang. Quadriert ist beides dasselbe, denn $(q-c)^2 = (c-q)^2$. Liegt $F$ genau auf $B$, ist die Länge null, und auch das passt.

Pythagoras im Dreieck $FBC$ und im Dreieck $AFC$ liefert:

$$\begin{aligned} a^2 &= h_c^2 + (c - q)^2 \\ &= h_c^2 + c^2 - 2cq + q^2 \\ &= (h_c^2 + q^2) + c^2 - 2cq \\ &= b^2 + c^2 - 2bc \cdot \cos\alpha \end{aligned}$$

Im letzten Schritt wurden $h_c^2 + q^2 = b^2$ und $q = b \cdot \cos\alpha$ eingesetzt.

**Fall 2: $\alpha$ ist stumpf.** Nun liegt $F$ jenseits von $A$. Die Strecke $FA$ hat die Länge $q = b \cdot \cos(180° - \alpha) = -b \cdot \cos\alpha$, das ist eine positive Zahl. Die Strecke $FB$ ist $c + q$ lang:

$$\begin{aligned} a^2 &= h_c^2 + (c + q)^2 \\ &= (h_c^2 + q^2) + c^2 + 2cq \\ &= b^2 + c^2 + 2c \cdot (-b \cdot \cos\alpha) \\ &= b^2 + c^2 - 2bc \cdot \cos\alpha \end{aligned}$$

**Fall 3: $\alpha = 90°$.** Dann ist $\cos\alpha = 0$, und es bleibt der Satz des Pythagoras $a^2 = b^2 + c^2$.

In allen Fällen entsteht dieselbe Gleichung.

:::formel Kosinussatz
$$a^2 = b^2 + c^2 - 2bc \cdot \cos\alpha$$

Entsprechend gilt $b^2 = a^2 + c^2 - 2ac \cdot \cos\beta$ und $c^2 = a^2 + b^2 - 2ab \cdot \cos\gamma$. Links steht die Seite, die dem Winkel gegenüberliegt. Umgestellt nach dem Winkel: $\cos\alpha = \frac{b^2 + c^2 - a^2}{2bc}$. Gilt in jedem Dreieck.
:::

Ziehe im Modell die Ecken und beobachte drei Dinge. Erstens: Bleiben die drei Quotienten des Sinussatzes gleich? Zweitens: Mache $\alpha$ größer als 90° und achte auf das Vorzeichen von $2bc \cdot \cos\alpha$. Ist $a^2$ dann größer oder kleiner als $b^2 + c^2$? Drittens: Suche eine Lage mit $\alpha \approx 90°$.

::vis dreieck

Bei stumpfem $\alpha$ ist der Kosinus negativ. Man zieht also etwas Negatives ab, und $a^2$ wird **größer** als $b^2 + c^2$. Bei spitzem $\alpha$ ist $a^2$ kleiner. So erkennt man schon an den Seitenlängen, ob ein Winkel spitz, recht oder stumpf ist.

:::beispiel Zwei Seiten und der Winkel dazwischen
Gegeben: $b = 7$ cm, $c = 9$ cm, $\alpha = 110°$. Gesucht: $a$, $\beta$, $\gamma$ und der Flächeninhalt.

$$a^2 = 49 + 81 - 2 \cdot 7 \cdot 9 \cdot \cos 110° \approx 173{,}09 \quad\Rightarrow\quad a \approx 13{,}2\ \text{(cm)}$$

Für $\beta$ nutzen wir noch einmal den Kosinussatz mit dem ungerundeten $a$:

$$\cos\beta = \frac{a^2 + c^2 - b^2}{2ac} \quad\Rightarrow\quad \beta \approx 30{,}0° \qquad \gamma = 180° - 110° - 30{,}0° = 40{,}0°$$

$$A = \tfrac12 \cdot 7 \cdot 9 \cdot \sin 110° \approx 29{,}6\ \text{(cm}^2\text{)}$$
:::

:::fehler Punkt vor Strich vergessen
Bei $7^2 + 9^2 - 2 \cdot 7 \cdot 9 \cdot \cos 110°$ darf man nicht zuerst $130 - 126$ rechnen und dann mit dem Kosinus multiplizieren. Der Kosinus gehört nur zum Produkt $126 \cdot \cos 110°$.
:::

# Welcher Satz passt?
Skizziere das Dreieck, markiere die gegebenen Stücke farbig und ordne es einem Fall zu. S steht für Seite, W für Winkel, in der Reihenfolge, wie sie am Dreieck liegen.

| Gegeben | Fall | Erster Schritt |
|---|---|---|
| eine Seite, zwei Winkel | WSW, SWW | dritten Winkel berechnen, dann Sinussatz |
| zwei Seiten, Winkel dazwischen | SWS | Kosinussatz für die dritte Seite |
| drei Seiten | SSS | Kosinussatz nach einem Winkel umstellen, am besten nach dem größten |
| zwei Seiten, Winkel gegenüber einer davon | SSW | Sinussatz, **Anzahl der Lösungen prüfen** |

Drei Winkel allein legen nur die Form fest, nicht die Größe.

Warum beginnt man bei SSS mit dem größten Winkel? Der Kosinus unterscheidet spitze (positiv) und stumpfe Winkel (negativ) eindeutig. Der Sinus tut das nicht: $\sin 60° = \sin 120°$. Hat man den größten Winkel bestimmt, sind die beiden anderen auf jeden Fall spitz, und der Sinussatz liefert sie ohne Zweifel.

# Der Fall mit zwei Lösungen
Gegeben sind $a$, $b$ und $\alpha$. Zeichne $\alpha$ an der Ecke $A$ und trage auf einem Schenkel $b$ bis $C$ ab. Um $C$ schlägst du einen Kreis mit dem Radius $a$. Wo er den anderen Schenkel trifft, liegt $B$. Je nach Radius trifft er gar nicht, einmal oder zweimal.

Entscheidend ist der Abstand von $C$ zum anderen Schenkel, also $h = b \cdot \sin\alpha$. Für spitzes $\alpha$ gilt:

| Bedingung | Lösungen | Warum |
|---|---|---|
| $a < h$ | keine | der Kreis erreicht den Schenkel nicht |
| $a = h$ | eine | der Kreis berührt ihn, das Dreieck ist rechtwinklig |
| $h < a < b$ | zwei | der Kreis schneidet ihn zweimal |
| $a \ge b$ | eine | der zweite Schnittpunkt liegt auf der falschen Seite von $A$ oder fällt mit $A$ zusammen |

Ist $\alpha$ recht oder stumpf, muss $a$ die größte Seite sein. Für $a > b$ gibt es dann genau eine Lösung, sonst keine.

In der Rechnung zeigt sich der Doppelfall so: Aus $\sin\beta = \frac{b \cdot \sin\alpha}{a}$ liefert das MMS mit $\sin^{-1}$ nur den spitzen Winkel $\beta_1$. Der stumpfe Winkel $\beta_2 = 180° - \beta_1$ hat denselben Sinus. Ob er möglich ist, entscheidet die Winkelsumme: Es muss $\alpha + \beta_2 < 180°$ sein.

:::beispiel Zwei verschiedene Dreiecke
Gegeben: $a = 6$ cm, $b = 8$ cm, $\alpha = 40°$.

**Anzahl:** $h = 8 \cdot \sin 40° \approx 5{,}14$. Wegen $5{,}14 < 6 < 8$ gibt es zwei Lösungen.

$$\sin\beta = \frac{8 \cdot \sin 40°}{6} \approx 0{,}857$$

| | Dreieck 1 | Dreieck 2 |
|---|---|---|
| $\beta$ | 59,0° | 180° − 59,0° = 121,0° |
| $\gamma = 180° - \alpha - \beta$ | 81,0° | 19,0° |
| $c = \frac{a \cdot \sin\gamma}{\sin\alpha}$ | 9,2 cm | 3,0 cm |

Beide Dreiecke erfüllen alle Angaben. In einer Sachaufgabe entscheidet der Zusammenhang, welches gemeint ist.
:::

:::merke Vorsicht bei SSW
Liegt der gegebene Winkel der **kleineren** der beiden gegebenen Seiten gegenüber, kann es zwei Dreiecke geben. Prüfe neben $\beta$ immer auch $180° - \beta$.
:::

# Dreiecke in Pyramiden und Kegeln
Bei Körpern suchst du zuerst ein Dreieck, in dem die gesuchte Größe liegt. Das kann eine Seitenfläche, eine Schnittfläche oder die Grundfläche sein. Dann zeichnest du dieses Dreieck einzeln heraus, in wahrer Größe, und wendest die Sätze an.

Stelle im Modell $a = 2$ cm und $h = 3$ cm ein. Lies die Seitenhöhe $h_s$ ab und prüfe sie mit Pythagoras: Die Kathete am Boden ist die halbe Grundkante.

::vis koerper start=pyramide

:::beispiel Winkel an der Pyramidenspitze
Eine gerade quadratische Pyramide hat die Grundkante $a = 2$ cm und die Höhe $h = 3$ cm. Wie groß ist der Winkel $\varphi$, den zwei benachbarte Seitenkanten an der Spitze einschließen?

**Seitenkante $s$:** Die halbe Diagonale der Grundfläche ist $\frac{a\sqrt2}{2} = \sqrt2$. Pythagoras: $s^2 = 3^2 + (\sqrt2)^2 = 11$, also $s = \sqrt{11}$.

**Dreieck:** Die Seitenfläche hat die Seiten $s$, $s$ und $a$. Gesucht ist der Winkel gegenüber von $a$:

$$\cos\varphi = \frac{s^2 + s^2 - a^2}{2 \cdot s \cdot s} = \frac{11 + 11 - 4}{22} = \frac{18}{22} \quad\Rightarrow\quad \varphi \approx 35{,}1°$$
:::

Beim **Kegel** liefert ein Schnitt durch die Spitze und den Mittelpunkt der Grundfläche ein gleichschenkliges Dreieck mit den Seiten $s$, $s$ und $2r$. Für $r = 2$ cm und $h = 3$ cm ist $s^2 = 13$, und der Öffnungswinkel folgt aus $\cos\varphi = \frac{13 + 13 - 16}{26} = \frac{10}{26}$, also $\varphi \approx 67{,}4°$.

Auch Grundflächen, die allgemeine Dreiecke sind, bereiten jetzt keine Mühe mehr:

:::beispiel Pyramide mit dreieckiger Grundfläche
Zwei Kanten der Grundfläche sind 8 cm und 6 cm lang und schließen 50° ein. Die Pyramide ist 9 cm hoch.

$$A_G = \tfrac12 \cdot 8 \cdot 6 \cdot \sin 50° \approx 18{,}39 \qquad V = \tfrac13 \cdot A_G \cdot h \approx \tfrac13 \cdot 18{,}39 \cdot 9 \approx 55{,}2$$

Das Volumen beträgt rund 55,2 cm³. Die dritte Grundkante ist $\sqrt{64 + 36 - 96 \cdot \cos 50°} \approx 6{,}2$ cm lang.
:::

# Eine Vermessungsaufgabe Schritt für Schritt
Ein Lösungsplan hilft, bei Sachaufgaben den Überblick zu behalten: Skizze, gegebene Stücke eintragen, Fall bestimmen, rechnen, Ergebnis prüfen und in einem Satz antworten.

:::beispiel Turmhöhe ohne Zugang zum Fuß
Von einem Punkt $A$ aus erscheint die Spitze $S$ eines Turms unter dem Erhebungswinkel 28°. Geht man 40 m geradeaus auf den Turm zu bis zum Punkt $B$, sind es 41°. Der Boden ist eben, die Augenhöhe wird vernachlässigt.

**Dreieck $ABS$:** Bei $A$ liegt der Winkel 28°. Bei $B$ liegt im Dreieck der Nebenwinkel von 41°, also 139°. An der Spitze bleiben $180° - 28° - 139° = 13°$.

**Sinussatz:** Gesucht ist zuerst $\overline{BS}$, das liegt 28° gegenüber.

$$\overline{BS} = \frac{40 \cdot \sin 28°}{\sin 13°} \approx 83{,}5$$

**Rechtwinkliges Dreieck am Turm:** Die Höhe liegt 41° gegenüber, $\overline{BS}$ ist die Hypotenuse.

$$h = \overline{BS} \cdot \sin 41° \approx 54{,}8$$

Der Turm ist rund **55 m** hoch.
:::

:::vertiefung Was der Quotient im Sinussatz bedeutet
Der gemeinsame Wert $\frac{a}{\sin\alpha}$ ist genau der Durchmesser $2R$ des Umkreises. Ist $\alpha = 90°$, folgt daraus $a = 2R$: Die Hypotenuse ist ein Durchmesser. Das ist der Satz des Thales.
:::

# Das Wichtigste
:::begriffe
Eingeschlossener Winkel :: Winkel, der zwischen den beiden betrachteten Seiten liegt
Gegenwinkel :: Winkel, der einer Seite gegenüberliegt
Stumpfer Winkel :: Winkel zwischen 90° und 180°; sein Kosinus ist negativ, sein Sinus positiv
SSW-Fall :: zwei Seiten und ein Winkel, der einer davon gegenüberliegt; hier sind null, eine oder zwei Lösungen möglich
Erhebungswinkel :: Winkel zwischen der Waagerechten und dem Blick nach oben
:::

:::merke Wann welcher Satz
Seite und Gegenwinkel bekannt: Sinussatz. Drei Seiten oder zwei Seiten mit eingeschlossenem Winkel: Kosinussatz.
:::

:::merke Kosinussatz und Pythagoras
Der Kosinussatz ist der Satz des Pythagoras mit dem Korrekturglied $-2bc \cdot \cos\alpha$. Bei $\alpha = 90°$ wird es null.
:::

# Aufgaben
Aufgaben mit dem Zusatz „ohne Hilfsmittel“ entsprechen dem Stil von Teil A der BLF.

:::aufgabe Den richtigen Satz wählen (ohne Hilfsmittel) | 1
In welchen Fällen führt der **Kosinussatz** im ersten Schritt zum Ziel?
@wahl
[x] $a$, $b$ und $c$ gegeben, $\gamma$ gesucht
[x] $a$, $b$ und $\gamma$ gegeben, $c$ gesucht
[ ] $a$, $\alpha$ und $\beta$ gegeben, $b$ gesucht
[ ] $c$, $\alpha$ und $\beta$ gegeben, $a$ gesucht
@hilfe Gibt es eine Seite, deren Gegenwinkel bekannt oder sofort berechenbar ist?
@loesung
Bei drei Seiten (SSS) und bei zwei Seiten mit eingeschlossenem Winkel (SWS) braucht man den Kosinussatz.

Im dritten Fall kennt man das Paar $a$ und $\alpha$, im vierten erhält man mit $\gamma = 180° - \alpha - \beta$ das Paar $c$ und $\gamma$. Dort passt der Sinussatz.
:::

:::aufgabe Flächeninhalt (ohne Hilfsmittel) | 1
In einem Dreieck sind $b = 6$ cm, $c = 10$ cm und $\alpha = 150°$. Berechne den Flächeninhalt.
@zahl 15 0 cm²
@hilfe $\sin 150°$ ist genauso groß wie der Sinus eines bekannten spitzen Winkels.
@loesung
$\sin 150° = \sin(180° - 150°) = \sin 30° = \frac12$.

$$A = \tfrac12 \cdot 6 \cdot 10 \cdot \tfrac12 = 15$$

Der Flächeninhalt ist 15 cm². Mit $\alpha = 30°$ käme derselbe Wert heraus.
:::

:::aufgabe Dritte Seite (ohne Hilfsmittel) | 2
Von einem Dreieck kennt man $b = 5$ cm, $c = 8$ cm und $\alpha = 60°$. Berechne $a$.
@zahl 7 0 cm
@hilfe $\cos 60° = \frac12$.
@loesung
$$a^2 = 25 + 64 - 2 \cdot 5 \cdot 8 \cdot \tfrac12 = 89 - 40 = 49$$

Also ist $a = 7$ cm.
@fehler $(89 - 80) \cdot \frac12$ verletzt die Regel „Punkt vor Strich“.
:::

:::aufgabe Exakter Wert mit dem Sinussatz (ohne Hilfsmittel) | 2
In einem Dreieck sind $a = 6$ cm, $\alpha = 30°$ und $\beta = 45°$. Wie lang ist $b$?
@wahl
( ) $3\sqrt2$ cm
(x) $6\sqrt2$ cm
( ) $9$ cm
( ) $12\sqrt2$ cm
@hilfe $\sin 45° = \frac{\sqrt2}{2}$ und $\sin 30° = \frac12$.
@loesung
$$b = \frac{a \cdot \sin\beta}{\sin\alpha} = \frac{6 \cdot \frac{\sqrt2}{2}}{\frac12} = 6\sqrt2 \approx 8{,}5$$
@fehler 9 cm entsteht, wenn man annimmt, die Seiten seien proportional zu den Winkeln ($45 : 30 = 1{,}5$). Proportional sind sie zum **Sinus** der Winkel.
:::

:::aufgabe Größter Winkel (ohne Hilfsmittel) | 2
Ein Dreieck hat die Seiten 7 cm, 8 cm und 13 cm. Berechne den größten Winkel in Grad.
@zahl 120 0 Grad
@hilfe Welcher Seite liegt er gegenüber?
@loesung
Der größte Winkel $\gamma$ liegt der Seite 13 cm gegenüber:

$$\cos\gamma = \frac{7^2 + 8^2 - 13^2}{2 \cdot 7 \cdot 8} = \frac{113 - 169}{112} = -\frac12$$

Der Kosinus ist negativ, also ist der Winkel stumpf. Wegen $\cos 60° = \frac12$ ist $\gamma = 180° - 60° = 120°$.
@fehler Das Minuszeichen zu ignorieren und 60° anzugeben. Dann wären die drei Winkel zusammen kleiner als 180°.
:::

:::aufgabe Wie viele Dreiecke? | 3
Von einem Dreieck sind $a = 7$ cm, $b = 9$ cm und $\alpha = 45°$ bekannt. Begründe, wie viele Lösungen es gibt, und berechne für jede $\beta$, $\gamma$ und $c$.
@hilfe Vergleiche $a$ mit $b \cdot \sin\alpha$ und mit $b$.
@loesung
$h = 9 \cdot \sin 45° \approx 6{,}36$. Wegen $6{,}36 < 7 < 9$ gibt es **zwei** Dreiecke.

$$\sin\beta = \frac{9 \cdot \sin 45°}{7} \approx 0{,}909$$

| | Dreieck 1 | Dreieck 2 |
|---|---|---|
| $\beta$ | 65,4° | 114,6° |
| $\gamma$ | 69,6° | 20,4° |
| $c = \frac{7 \cdot \sin\gamma}{\sin 45°}$ | 9,3 cm | 3,4 cm |

Beide Male ist $\alpha + \beta < 180°$, also sind beide möglich.
@fehler Nur die Anzeige des Rechners (65,4°) zu verwenden. $\sin^{-1}$ liefert nie einen stumpfen Winkel.
:::

:::aufgabe Flussbreite | 2
An einem geraden Ufer ist eine Strecke $\overline{AB} = 250$ m abgesteckt. Am anderen Ufer steht ein Baum $C$. Gemessen werden $\alpha = 68°$ bei $A$ und $\beta = 55°$ bei $B$. Wie breit ist der Fluss (Abstand von $C$ zur Geraden durch $A$ und $B$)? Runde auf ganze Meter.
@zahl 226 1 m
@hilfe Berechne erst den dritten Winkel, dann $\overline{AC}$. Die Breite ist eine Höhe im Dreieck.
@loesung
$\gamma = 180° - 68° - 55° = 57°$.

$$\overline{AC} = \frac{250 \cdot \sin 55°}{\sin 57°} \approx 244{,}2$$

Die Breite ist die Höhe auf $\overline{AB}$: $h = \overline{AC} \cdot \sin 68° \approx 226{,}4$. Der Fluss ist rund **226 m** breit.
@fehler $\overline{AC}$ selbst ist nicht die Breite. Die Strecke verläuft schräg über den Fluss.
:::

:::aufgabe Zwei Schiffe | 2
Zwei Schiffe verlassen gleichzeitig einen Hafen. Ihre Kurse schließen einen Winkel von 75° ein. Das eine fährt 12 km/h, das andere 18 km/h. Wie weit sind sie nach 1,5 Stunden voneinander entfernt? Runde auf eine Nachkommastelle.
@zahl 28.3 0.06 km
@hilfe Berechne zuerst die zurückgelegten Wege.
@loesung
Wege: $12 \cdot 1{,}5 = 18$ (km) und $18 \cdot 1{,}5 = 27$ (km). Der Winkel dazwischen ist 75°, das ist SWS:

$$d = \sqrt{18^2 + 27^2 - 2 \cdot 18 \cdot 27 \cdot \cos 75°} \approx 28{,}3$$

Die Schiffe sind rund **28,3 km** voneinander entfernt.
:::

:::aufgabe Grundstück mit vier Ecken | 3
Ein viereckiges Grundstück $ABCD$ hat die Seiten $\overline{AB} = 50$ m, $\overline{BC} = 40$ m, $\overline{CD} = 35$ m und $\overline{DA} = 45$ m. Der Winkel bei $B$ beträgt 100°, der Winkel bei $D$ ist kleiner als 180°. Berechne den Flächeninhalt auf ganze Quadratmeter.
@zahl 1671 2 m²
@hilfe Zerlege das Viereck durch die Diagonale $\overline{AC}$.
@loesung
**Dreieck $ABC$ (SWS):**

$$\overline{AC}^2 = 50^2 + 40^2 - 2 \cdot 50 \cdot 40 \cdot \cos 100° \approx 4794{,}6 \quad\Rightarrow\quad \overline{AC} \approx 69{,}24$$

$$A_1 = \tfrac12 \cdot 50 \cdot 40 \cdot \sin 100° \approx 984{,}8$$

**Dreieck $ACD$ (SSS):** Der Winkel $\delta$ bei $D$ liegt $\overline{AC}$ gegenüber.

$$\cos\delta = \frac{35^2 + 45^2 - \overline{AC}^2}{2 \cdot 35 \cdot 45} \approx -0{,}490 \quad\Rightarrow\quad \delta \approx 119{,}4°$$

$$A_2 = \tfrac12 \cdot 35 \cdot 45 \cdot \sin\delta \approx 686{,}3$$

Zusammen ergibt das $A \approx 1671{,}1$. Das Grundstück ist rund **1671 m²** groß.
@fehler Mit stark gerundeten Zwischenwerten weicht das Ergebnis ab. Speichere $\overline{AC}^2$ im MMS als Variable.
:::

:::aufgabe Quadratische Pyramide | 3
Eine gerade Pyramide hat eine quadratische Grundfläche mit der Kante $a = 6$ cm. Alle Seitenkanten sind $s = 8$ cm lang.

a) Berechne den Winkel zwischen zwei **benachbarten** Seitenkanten an der Spitze.

b) Berechne den Winkel zwischen zwei **gegenüberliegenden** Seitenkanten an der Spitze.

c) Berechne das Volumen.
@hilfe Zu a) gehört die Seitenfläche. Zu b) gehört ein Schnitt durch die Spitze und die Diagonale der Grundfläche.
@loesung
a) Seitenfläche mit den Seiten 8, 8 und 6: $\cos\varphi = \frac{64 + 64 - 36}{128} = \frac{92}{128}$, also $\varphi \approx 44{,}0°$.

b) Die Diagonale ist $d = 6\sqrt2$, also $d^2 = 72$. Im Dreieck mit den Seiten 8, 8 und $d$ gilt $\cos\psi = \frac{128 - 72}{128} = \frac{56}{128}$, also $\psi \approx 64{,}1°$.

c) Höhe: $h^2 = s^2 - \left(\frac{d}{2}\right)^2 = 64 - 18 = 46$, $h \approx 6{,}78$ cm.

$$V = \tfrac13 \cdot 36 \cdot \sqrt{46} \approx 81{,}4$$

Das Volumen beträgt rund 81,4 cm³.
@fehler Für die Höhe wird oft $\sqrt{64 - 9}$ gerechnet. Das ist die Höhe der Seitenfläche, nicht die der Pyramide.
:::

:::aufgabe Kürzester Weg um den Kegel | 3
Ein Kegel hat den Grundkreisradius $r = 2$ cm und die Mantellinie $s = 6$ cm. Eine Ameise startet an einem Punkt $P$ am Rand der Grundfläche, läuft auf dem Mantel einmal um den Kegel herum und kommt wieder bei $P$ an. Wie lang ist ihr kürzester Weg? Vergleiche ihn mit dem Weg entlang des Grundkreises.
@hilfe Schneide den Mantel längs der Mantellinie durch $P$ auf und breite ihn in der Ebene aus. Welcher Winkel entsteht an der Spitze?
@loesung
Der abgewickelte Mantel ist ein Kreisausschnitt mit dem Radius $s = 6$ cm. Sein Bogen ist so lang wie der Umfang des Grundkreises, $2\pi \cdot 2 = 4\pi$. Der volle Kreis mit Radius 6 hat den Umfang $12\pi$. Der Ausschnitt ist also ein Drittel davon, der Winkel an der Spitze ist $120°$.

Der Punkt $P$ erscheint zweimal, an beiden Schnittkanten. Der kürzeste Weg in der Ebene ist die Strecke zwischen diesen beiden Punkten. Sie verläuft innerhalb des Ausschnitts, weil der Winkel kleiner als 180° ist. Kosinussatz:

$$w^2 = 6^2 + 6^2 - 2 \cdot 6 \cdot 6 \cdot \cos 120° = 72 + 36 = 108 \quad\Rightarrow\quad w = \sqrt{108} \approx 10{,}4$$

Der Weg über den Mantel ist rund **10,4 cm** lang. Entlang des Grundkreises wären es $4\pi \approx 12{,}6$ cm.
:::

:::aufgabe Beweis am Parallelogramm | 3
Ein Parallelogramm hat die Seiten $a$ und $b$ und die Diagonalen $e$ und $f$. Beweise: $e^2 + f^2 = 2(a^2 + b^2)$.
@hilfe Benachbarte Winkel im Parallelogramm ergänzen sich zu 180°. Drücke beide Diagonalen mit dem Kosinussatz aus.
@loesung
Ein Winkel des Parallelogramms sei $\alpha$, der benachbarte ist $180° - \alpha$. Beide liegen jeweils zwischen Seiten der Längen $a$ und $b$. Jede Diagonale liegt einem dieser Winkel gegenüber:

$$f^2 = a^2 + b^2 - 2ab \cdot \cos\alpha$$

$$e^2 = a^2 + b^2 - 2ab \cdot \cos(180° - \alpha) = a^2 + b^2 + 2ab \cdot \cos\alpha$$

Hier wurde $\cos(180° - \alpha) = -\cos\alpha$ benutzt. Beim Addieren heben sich die Terme mit dem Kosinus auf:

$$e^2 + f^2 = 2a^2 + 2b^2 = 2(a^2 + b^2)$$

Damit ist die Behauptung für jedes Parallelogramm gezeigt. Im Rechteck sind beide Diagonalen gleich lang, und es bleibt der Satz des Pythagoras übrig.
@fehler Ein Zahlenbeispiel ist kein Beweis. Die Rechnung muss mit allgemeinen Größen geführt werden.
:::
