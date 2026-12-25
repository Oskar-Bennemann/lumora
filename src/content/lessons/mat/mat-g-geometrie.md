---
id: mat-g-geometrie
fach: mat
titel: Grundwissen: Geometrie und Trigonometrie
kurz: Winkelsätze, Ähnlichkeit, Pythagoras, Sinus, Kosinus, Tangens, Kreise und Körper sicher anwenden.
minuten: 80
folge: 140
tags: Winkel, Thales, Ähnlichkeit, Pythagoras, Höhensatz, Kathetensatz, Sinus, Kosinus, Tangens, Kreis, Zylinder, Kegel, Pyramide, Kugel, Teil A, Grundwissen
quellen: lp-mat, vwv-blf
blf: mathe
lehrplan: Klassen 5 bis 9 (Grundwissen): Winkel, Dreiecke und Vierecke, Kreis, Ähnlichkeit, rechtwinklige Dreiecke, Körperberechnung
geprueft: 25.12.2026
---
# Geometrie: erst Skizze, dann Formel
Fast jede Geometrieaufgabe wird leichter, wenn du zuerst zeichnest, was bekannt ist. In der Skizze suchst du nach Figuren, für die du einen Satz kennst: parallele Geraden, gleichschenklige Dreiecke, rechte Winkel, ähnliche Dreiecke. Erst danach kommt die Formel.

In Teil A geht es um Winkel, einfache Flächen und bekannte Zahlentripel. In Teil B kommen zusammengesetzte Körper und Vermessungsaufgaben dazu.

Am Ende kannst du …

- Winkel an Geraden, in Dreiecken und am Kreis begründet bestimmen,
- Flächen von Dreiecken, Vierecken, Kreisen und Kreisteilen berechnen,
- mit ähnlichen Figuren und den Faktoren $k$, $k^2$ und $k^3$ umgehen,
- den Satz des Pythagoras und die Winkelfunktionen im rechtwinkligen Dreieck anwenden,
- Volumen und Oberflächeninhalt von Prisma, Pyramide, Zylinder, Kegel und Kugel berechnen.

# Winkel an Geraden und im Dreieck
Schneiden sich zwei Geraden, sind **Scheitelwinkel** (gegenüber) gleich groß. **Nebenwinkel** ergänzen sich zu 180°, weil sie zusammen einen gestreckten Winkel bilden.

Schneidet eine dritte Gerade zwei **parallele** Geraden, sind **Stufenwinkel** und **Wechselwinkel** gleich groß. Ohne Parallelität gilt das nicht.

Daraus folgt der **Innenwinkelsatz**: Zeichnet man durch die Ecke $C$ eines Dreiecks die Parallele zur Seite $c$, liegen an $C$ drei Winkel nebeneinander. Der mittlere ist $\gamma$, die äußeren sind Wechselwinkel zu $\alpha$ und $\beta$. Zusammen ergeben sie 180°.

:::merke Winkelsummen
Im Dreieck beträgt die Summe der Innenwinkel 180°, im Viereck 360°. Ein Außenwinkel im Dreieck ist so groß wie die Summe der beiden nicht anliegenden Innenwinkel.
:::

Drei weitere Aussagen über Dreiecke brauchst du oft:

- **Basiswinkelsatz:** In einem gleichschenkligen Dreieck sind die beiden Winkel an der Basis gleich groß.
- **Seiten und Winkel:** Der größeren Seite liegt der größere Winkel gegenüber.
- **Dreiecksungleichung:** Zwei Seiten sind zusammen immer länger als die dritte. Sonst treffen sich die Seiten nicht.

:::fehler Welcher Winkel ist der an der Spitze?
Ist in einem gleichschenkligen Dreieck ein Winkel von 40° gegeben, kommt es auf seine Lage an. Liegt er an der Spitze, sind die Basiswinkel je 70°. Liegt er an der Basis, ist der Winkel an der Spitze 100°.
:::

:::aufgabe Parallele Geraden | 1
Zwei parallele Geraden $g$ und $h$ werden von einer dritten Geraden geschnitten. An $g$ entsteht ein Winkel von 68°. Wie groß ist an $h$ der **Nebenwinkel** des zugehörigen Stufenwinkels?
@zahl 112 0 °
@hilfe Bestimme zuerst den Stufenwinkel an $h$.
@loesung
Der Stufenwinkel an $h$ ist wegen $g \parallel h$ ebenfalls 68° groß. Sein Nebenwinkel ist $180° - 68° = 112°$.
:::

:::aufgabe Drei Strecken | 1
Aus welchen drei Streckenlängen lässt sich ein Dreieck zeichnen?
@wahl
( ) 3 cm, 4 cm, 8 cm
( ) 5 cm, 5 cm, 10 cm
(x) 4 cm, 6 cm, 9 cm
( ) 2 cm, 3 cm, 6 cm
@hilfe Vergleiche jeweils die Summe der beiden kürzeren Strecken mit der längsten.
@loesung
$4 + 6 = 10 > 9$, also ist ein Dreieck möglich. Bei den anderen gilt $3 + 4 < 8$, $5 + 5 = 10$ und $2 + 3 < 6$. Bei Gleichheit liegen alle Punkte auf einer Geraden.
:::

# Winkel am Kreis
Wähle auf einem Kreis eine **Sehne** $\overline{AB}$ und einen dritten Kreispunkt $C$. Der Winkel $\angle ACB$ heißt **Peripheriewinkel** über der Sehne $\overline{AB}$. Der Winkel am Mittelpunkt $\angle AMB$ heißt **Zentriwinkel**.

- **Peripheriewinkelsatz:** Alle Peripheriewinkel über derselben Sehne auf derselben Seite sind gleich groß.
- **Zentri-Peripheriewinkelsatz:** Der Zentriwinkel ist doppelt so groß wie der zugehörige Peripheriewinkel.
- **Satz des Thales:** Ist $\overline{AB}$ ein Durchmesser, dann ist $\angle ACB = 90°$. Das ist der Sonderfall mit dem Zentriwinkel 180°.
- **Sehnenviereck:** Liegen alle vier Ecken eines Vierecks auf einem Kreis, ergänzen sich gegenüberliegende Winkel zu 180°.

:::beispiel Warum der Satz des Thales gilt
$\overline{AB}$ ist ein Durchmesser mit dem Mittelpunkt $M$, $C$ liegt auf dem Kreis. Dann sind $\overline{MA}$, $\overline{MB}$ und $\overline{MC}$ gleich lange Radien.

Die Dreiecke $AMC$ und $BMC$ sind also gleichschenklig. Nach dem Basiswinkelsatz ist $\angle ACM = \alpha$ und $\angle BCM = \beta$. Bei $C$ liegt damit der Winkel $\alpha + \beta$.

Winkelsumme im Dreieck $ABC$: $\alpha + \beta + (\alpha + \beta) = 180°$, also $\alpha + \beta = 90°$.
:::

:::fehler Satz und Umkehrung
Der Satz des Thales setzt einen **Durchmesser** voraus. Über einer beliebigen Sehne ist der Winkel nicht 90°. Die Umkehrung gilt ebenfalls: Hat das Dreieck bei $C$ einen rechten Winkel, liegt $C$ auf dem Kreis über der Hypotenuse als Durchmesser.
:::

:::aufgabe Thaleskreis | 1
$\overline{AB}$ ist Durchmesser eines Kreises, $C$ liegt auf dem Kreis. Der Winkel bei $A$ beträgt 35°. Wie groß ist der Winkel bei $B$?
@zahl 55 0 °
@hilfe Wie groß ist der Winkel bei $C$?
@loesung
Nach dem Satz des Thales ist $\gamma = 90°$. Also $\beta = 180° - 90° - 35° = 55°$.
:::

:::aufgabe Zentriwinkel | 1
Der Zentriwinkel über einer Sehne beträgt 130°. Wie groß ist der zugehörige Peripheriewinkel?
@zahl 65 0 °
@hilfe Der Winkel am Mittelpunkt ist der größere von beiden.
@loesung
Der Peripheriewinkel ist halb so groß wie der Zentriwinkel: $130° : 2 = 65°$.
:::

# Flächen von Dreiecken und Vierecken
Alle Formeln lassen sich auf das Rechteck zurückführen. Ein Parallelogramm wird durch Abschneiden und Ansetzen eines Dreiecks zum Rechteck. Ein Dreieck ist ein halbes Parallelogramm. Ein Trapez ergibt verdoppelt ein Parallelogramm mit der Grundseite $a + c$.

| Figur | Flächeninhalt | Hinweis |
|---|---|---|
| Rechteck | $A = a \cdot b$ | |
| Parallelogramm | $A = g \cdot h$ | $h$ steht senkrecht auf $g$ |
| Dreieck | $A = \frac{1}{2} \cdot g \cdot h$ | $h$ senkrecht auf $g$ oder ihrer Verlängerung |
| Trapez | $A = \frac{a + c}{2} \cdot h$ | $a$ und $c$ sind die parallelen Seiten |
| Raute, Drachenviereck | $A = \frac{1}{2} \cdot e \cdot f$ | $e$ und $f$ sind die Diagonalen |

:::fehler Seite statt Höhe
Beim Parallelogramm mit den Seiten 8 cm und 5 cm ist der Flächeninhalt nicht automatisch 40 cm². Kippt man es, bleiben die Seiten gleich, aber die Höhe und damit die Fläche wird kleiner.
:::

:::aufgabe Trapez | 1
Ein Trapez hat die parallelen Seiten 8 cm und 5 cm und die Höhe 4 cm. Berechne den Flächeninhalt.
@zahl 26 0 cm²
@hilfe Berechne zuerst den Mittelwert der parallelen Seiten.
@loesung
$A = \frac{8 + 5}{2} \cdot 4 = 6{,}5 \cdot 4 = 26$, also 26 cm².
:::

# Ähnlichkeit: gleiche Form, andere Größe
Zwei Figuren sind **ähnlich**, wenn die eine aus der anderen durch maßstäbliches Vergrößern oder Verkleinern entsteht. Dann sind entsprechende Winkel gleich groß, und alle entsprechenden Seiten haben dasselbe Verhältnis $k$.

Bei Dreiecken genügt der **Hauptähnlichkeitssatz**: Stimmen zwei Dreiecke in **zwei Winkeln** überein, sind sie ähnlich. Der dritte Winkel stimmt dann wegen der Winkelsumme von selbst.

:::formel Vergrößern mit dem Faktor k
Längen werden mit $k$ multipliziert, Flächeninhalte mit $k^2$, Volumen mit $k^3$.
$$ a' = k \cdot a \qquad A' = k^2 \cdot A \qquad V' = k^3 \cdot V $$
:::

Der Grund: In einer Flächenformel stehen zwei Längen als Faktoren, in einer Volumenformel drei. Jede bringt einmal den Faktor $k$ mit.

:::beispiel Schattenmethode
Ein 1,5 m hoher Stab wirft einen 2 m langen Schatten. Zur selben Zeit ist der Schatten eines Mastes 10 m lang. Die Sonnenstrahlen sind parallel, Stab und Mast stehen senkrecht. Beide Dreiecke stimmen also in zwei Winkeln überein und sind ähnlich.

$$ \frac{h}{1{,}5} = \frac{10}{2} \quad\Rightarrow\quad h = 5 \cdot 1{,}5 = 7{,}5 $$
Der Mast ist 7,5 m hoch.
:::

:::fehler Fläche nur mit k multipliziert
Ein Poster in doppelter Länge **und** Breite braucht viermal so viel Papier, nicht doppelt so viel.
:::

:::aufgabe Baumhöhe | 1
Ein 1,5 m hoher Stab wirft einen 2 m langen Schatten, ein Baum zur selben Zeit einen 14 m langen. Wie hoch ist der Baum?
@zahl 10.5 0.01 m
@hilfe Wievielmal so lang ist der Schatten des Baums?
@loesung
Der Schatten ist $14 : 2 = 7$-mal so lang. Also ist der Baum $7 \cdot 1{,}5 = 10{,}5$ m hoch.
:::

:::aufgabe Vergrößertes Dreieck | 1
Ein Dreieck hat den Flächeninhalt 5 cm². Alle Seiten werden verdreifacht. Welchen Flächeninhalt hat das neue Dreieck?
@zahl 45 0 cm²
@hilfe Überlege, was mit Grundseite **und** Höhe geschieht.
@loesung
$A' = 3^2 \cdot 5 = 45$, also 45 cm². Grundseite und Höhe werden beide verdreifacht.
:::

# Satz des Pythagoras und seine Verwandten
In einem rechtwinkligen Dreieck heißt die Seite gegenüber dem rechten Winkel **Hypotenuse**. Sie ist die längste Seite. Die beiden anderen heißen **Katheten**.

:::formel Satzgruppe des Pythagoras
Für ein Dreieck mit $\gamma = 90°$, Hypotenuse $c$, Katheten $a$ und $b$, Höhe $h$ auf $c$ und den Hypotenusenabschnitten $p$ (an $a$) und $q$ (an $b$) gilt:
$$ a^2 + b^2 = c^2 \qquad a^2 = c \cdot p \qquad b^2 = c \cdot q \qquad h^2 = p \cdot q $$
Die zweite und dritte Gleichung heißen Kathetensatz, die vierte heißt Höhensatz.
:::

Der Beweis über Ähnlichkeit ist kurz. Die Höhe $h$ zerlegt das Dreieck in zwei kleinere. Beide haben einen rechten Winkel und je einen Winkel mit dem großen gemeinsam, sind ihm also ähnlich. Daraus folgt $\frac{a}{c} = \frac{p}{a}$, also $a^2 = c \cdot p$, und genauso $b^2 = c \cdot q$. Addiert man beide, entsteht $a^2 + b^2 = c \cdot (p + q) = c^2$, denn $p$ und $q$ bilden zusammen die Hypotenuse.

**Umkehrung:** Gilt $a^2 + b^2 = c^2$ für die drei Seiten eines Dreiecks, dann liegt gegenüber von $c$ ein rechter Winkel. Damit prüft man, ob eine Ecke rechtwinklig ist.

Diese Tripel sparen in Teil A viel Zeit: 3–4–5, 5–12–13, 8–15–17, 7–24–25 und ihre Vielfachen wie 6–8–10.

Verschiebe im Modell eine Ecke, bis der Winkel bei $A$ genau 90° beträgt. Vergleiche dann $a^2$ mit $b^2 + c^2$. Verkleinere den Winkel anschließend und prüfe, welcher der beiden Werte jetzt größer ist.

::vis dreieck

Bei 90° sind beide Werte gleich (kleine Abweichungen kommen vom Runden). Dort ist $a$ die Hypotenuse, weil der rechte Winkel bei $A$ liegt. Ist der Winkel kleiner als 90°, ist $a^2$ kleiner als $b^2 + c^2$. Den Ausgleich liefert der [Kosinussatz](#/lektion/mat-dreiecke).

:::fehler Pythagoras mit falscher Hypotenuse
Ist die Hypotenuse gegeben, wird subtrahiert, nicht addiert: $a = \sqrt{c^2 - b^2}$. Kontrolle: Die Hypotenuse muss länger sein als jede Kathete.
:::

:::aufgabe Diagonale | 1
Ein Rechteck ist 12 cm lang und 5 cm breit. Wie lang ist seine Diagonale?
@zahl 13 0 cm
@hilfe Die Diagonale ist die Hypotenuse eines rechtwinkligen Dreiecks.
@loesung
$d = \sqrt{12^2 + 5^2} = \sqrt{144 + 25} = \sqrt{169} = 13$, also 13 cm.
:::

:::aufgabe Rechtwinklig oder nicht | 2
Welches Dreieck mit den angegebenen Seitenlängen (in cm) ist rechtwinklig?
@wahl
( ) 6, 7, 9
( ) 5, 6, 8
(x) 7, 24, 25
( ) 4, 8, 9
@hilfe Vergleiche die Summe der Quadrate der beiden kürzeren Seiten mit dem Quadrat der längsten.
@loesung
$7^2 + 24^2 = 49 + 576 = 625 = 25^2$. Nach der Umkehrung des Satzes des Pythagoras ist das Dreieck rechtwinklig.

Die anderen: $36 + 49 = 85 \neq 81$, $25 + 36 = 61 \neq 64$, $16 + 64 = 80 \neq 81$.
:::

:::aufgabe Höhensatz | 2
Die Höhe auf der Hypotenuse eines rechtwinkligen Dreiecks teilt diese in Abschnitte von 4 cm und 9 cm. Wie lang ist die Höhe?
@zahl 6 0 cm
@loesung
$h^2 = p \cdot q = 4 \cdot 9 = 36$, also $h = 6$ cm.
@hilfe Welcher der drei Sätze enthält nur $h$, $p$ und $q$?
:::

# Sinus, Kosinus, Tangens
Alle rechtwinkligen Dreiecke mit dem gleichen spitzen Winkel $\alpha$ sind ähnlich. Deshalb hängen die Verhältnisse ihrer Seiten nur vom Winkel ab und nicht von der Größe des Dreiecks. Diese Verhältnisse haben Namen.

:::formel Winkelfunktionen im rechtwinkligen Dreieck
$$ \sin\alpha = \frac{\text{Gegenkathete}}{\text{Hypotenuse}} \qquad \cos\alpha = \frac{\text{Ankathete}}{\text{Hypotenuse}} \qquad \tan\alpha = \frac{\text{Gegenkathete}}{\text{Ankathete}} $$
Die Gegenkathete liegt dem Winkel gegenüber, die Ankathete ist der Schenkel, der nicht Hypotenuse ist. Die Formeln gelten nur im rechtwinkligen Dreieck.
:::

Vorgehen: Winkel markieren, Seiten benennen, dann die Funktion wählen, in der die gegebene und die gesuchte Größe vorkommen. Ist der Winkel gesucht, brauchst du die Umkehrung, auf dem Rechner $\tan^{-1}$ oder arctan. Der Rechner muss auf Gradmaß stehen.

Einige Werte lassen sich ohne Rechner herleiten. Halbiert man ein gleichseitiges Dreieck mit der Seite 2, entsteht ein rechtwinkliges Dreieck mit den Seiten 1, $\sqrt{3}$ und 2 und den Winkeln 30° und 60°. Ein halbes Quadrat liefert 45°.

| $\alpha$ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| $\sin\alpha$ | 0 | $\frac{1}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{\sqrt{3}}{2}$ | 1 |
| $\cos\alpha$ | 1 | $\frac{\sqrt{3}}{2}$ | $\frac{\sqrt{2}}{2}$ | $\frac{1}{2}$ | 0 |
| $\tan\alpha$ | 0 | $\frac{\sqrt{3}}{3}$ | 1 | $\sqrt{3}$ | nicht definiert |

:::beispiel Leiter an der Wand
Eine 5 m lange Leiter lehnt an einer Wand und steht unter 70° zum Boden. Die Leiter ist die Hypotenuse. Die Höhe liegt dem Winkel gegenüber:

$$ h = 5 \cdot \sin 70° \approx 4{,}70 $$
Der Abstand von der Wand ist die Ankathete: $5 \cdot \cos 70° \approx 1{,}71$. Die Leiter reicht rund 4,70 m hoch und steht rund 1,71 m von der Wand entfernt.
:::

Eine **Steigung** von 12 % bedeutet 12 m Höhe auf 100 m waagerechte Strecke. Das ist der Tangens des Steigungswinkels.

:::fehler Gegenkathete ist keine feste Seite
Für $\alpha$ ist $a$ die Gegenkathete, für $\beta$ ist es $b$. Die Namen hängen vom betrachteten Winkel ab. Fest liegt nur die Hypotenuse.
:::

:::aufgabe Halbe Hypotenuse | 1
In einem Dreieck mit $\gamma = 90°$ ist $\alpha = 30°$ und $c = 10$ cm. Wie lang ist die Seite $a$? Löse ohne Rechner.
@zahl 5 0 cm
@hilfe $a$ liegt $\alpha$ gegenüber. Welchen Wert hat $\sin 30°$?
@loesung
$a = c \cdot \sin\alpha = 10 \cdot \frac{1}{2} = 5$, also 5 cm.
:::

:::aufgabe Steigungswinkel | 2
Eine Straße hat 12 % Steigung. Wie groß ist ihr Steigungswinkel? Runde auf Zehntelgrad. Ein Rechner ist erlaubt.
@zahl 6.8 0.06 °
@hilfe Zeichne ein rechtwinkliges Dreieck mit den Katheten 100 m und 12 m.
@loesung
$\tan\alpha = \frac{12}{100} = 0{,}12$, also $\alpha \approx 6{,}8°$.
@fehler $\sin\alpha = 0{,}12$ ergibt hier fast denselben Winkel, ist aber falsch: Prozentangaben beziehen sich auf die waagerechte Strecke, nicht auf die Fahrbahnlänge. Bei steilen Hängen wird der Unterschied groß.
:::

:::aufgabe Turmhöhe | 2
Aus 50 m Entfernung sieht man die Spitze eines Turms unter einem Höhenwinkel von 32°. Die Augenhöhe beträgt 1,60 m, das Gelände ist eben. Wie hoch ist der Turm? Runde auf Zehntel. Ein Rechner ist erlaubt.
@zahl 32.8 0.06 m
@hilfe Die waagerechte Sichtlinie beginnt am Auge, nicht am Boden.
@loesung
Über der Augenhöhe: $50 \cdot \tan 32° \approx 31{,}24$ m. Dazu die Augenhöhe: $31{,}24 + 1{,}60 = 32{,}84$ m, also rund 32,8 m.
@fehler Ohne die Augenhöhe kommt 31,2 m heraus.
:::

# Kreis, Kreisring und Kreissektor
Die Zahl $\pi \approx 3{,}14159$ ist das Verhältnis von Umfang zu Durchmesser. Es ist für jeden Kreis gleich, weil alle Kreise zueinander ähnlich sind.

:::formel Kreis
$$ u = 2\pi r = \pi d \qquad A = \pi r^2 $$
$r$ ist der Radius, $d = 2r$ der Durchmesser. Für einen Sektor mit dem Winkel $\alpha$ gilt der Anteil $\frac{\alpha}{360°}$, sowohl für den Bogen als auch für die Fläche:
$$ b = \frac{\alpha}{360°} \cdot 2\pi r \qquad A_S = \frac{\alpha}{360°} \cdot \pi r^2 $$
:::

:::fehler Durchmesser eingesetzt
In Aufgaben ist oft der Durchmesser gegeben, in $A = \pi r^2$ steht der Radius. Wer $d$ einsetzt, erhält die vierfache Fläche. Umfang und Fläche unterscheidest du an der Einheit: cm oder cm².
:::

:::aufgabe Kreisring | 2
Ein Kreisring hat den Außenradius 5 cm und den Innenradius 3 cm. Welcher Term gibt seinen Flächeninhalt in cm² an?
@wahl
( ) $2\pi$
( ) $4\pi$
(x) $16\pi$
( ) $34\pi$
@hilfe Ziehe zwei Kreisflächen voneinander ab.
@loesung
$\pi \cdot 5^2 - \pi \cdot 3^2 = 25\pi - 9\pi = 16\pi$
@fehler $(5 - 3)^2 \cdot \pi = 4\pi$ ist falsch, weil $5^2 - 3^2$ etwas anderes ist als $(5-3)^2$.
:::

:::aufgabe Pizzastück | 2
Eine runde Pizza hat 12 cm Radius. Ein Stück hat den Mittelpunktswinkel 60°. Welchen Flächeninhalt hat das Stück? Runde auf Ganze. Ein Rechner ist erlaubt.
@zahl 75 0.5 cm²
@hilfe Welcher Bruchteil des ganzen Kreises sind 60°?
@loesung
60° sind ein Sechstel des Kreises: $A = \frac{1}{6} \cdot \pi \cdot 12^2 = 24\pi \approx 75{,}4$, also rund 75 cm².
:::

# Körper: Volumen und Oberfläche
Alle Körper in der Tabelle gehören zu drei Familien.

| Körper | Volumen | Oberflächeninhalt |
|---|---|---|
| Prisma | $V = A_G \cdot h$ | $A_O = 2A_G + A_M$ |
| Zylinder | $V = \pi r^2 h$ | $A_O = 2\pi r^2 + 2\pi r h$ |
| Pyramide | $V = \frac{1}{3} A_G \cdot h$ | $A_O = A_G + A_M$ |
| Kegel | $V = \frac{1}{3}\pi r^2 h$ | $A_O = \pi r^2 + \pi r s$ |
| Kugel | $V = \frac{4}{3}\pi r^3$ | $A_O = 4\pi r^2$ |

$A_G$ ist die Grundfläche, $A_M$ der Mantel, $s$ die Mantellinie des Kegels.

- **Gerade Körper** (Prisma, Zylinder): Jede Schicht ist gleich groß, also Grundfläche mal Höhe. Der Mantel ist abgerollt ein Rechteck mit den Seiten Umfang und Höhe.
- **Spitze Körper** (Pyramide, Kegel): genau ein Drittel des geraden Körpers mit gleicher Grundfläche und Höhe.
- **Kugel:** Nur der Radius zählt.

Stelle im Modell den Zylinder mit $r = 2$ cm und $h = 3$ cm ein und notiere das Volumen. Wechsle zum Kegel mit denselben Maßen. In welchem Verhältnis stehen die Volumen? Lies danach die Mantellinie $s$ ab und rechne sie mit Pythagoras nach.

::vis koerper start=zylinder

Der Zylinder hat 37,7 cm³, der Kegel 12,57 cm³, also ein Drittel. Für die Mantellinie gilt $s = \sqrt{r^2 + h^2} = \sqrt{13} \approx 3{,}61$ cm, denn Radius, Höhe und Mantellinie bilden ein rechtwinkliges Dreieck.

**Masse** berechnest du mit der Dichte: $m = \varrho \cdot V$. Achte darauf, dass die Volumeneinheiten zusammenpassen.

:::beispiel Quadratische Pyramide
Grundkante $a = 6$ cm, Höhe $h = 4$ cm. Für den Mantel brauchst du die Höhe $h_s$ einer Seitenfläche. Sie ist Hypotenuse zu $h$ und $\frac{a}{2}$: $h_s = \sqrt{4^2 + 3^2} = 5$ cm.

$$ V = \frac{1}{3} \cdot 6^2 \cdot 4 = 48 \qquad A_O = 6^2 + 4 \cdot \frac{1}{2} \cdot 6 \cdot 5 = 36 + 60 = 96 $$
Volumen 48 cm³, Oberflächeninhalt 96 cm².
:::

:::fehler Drei verschiedene Höhen
Bei der Pyramide sind Körperhöhe $h$, Seitenhöhe $h_s$ und Seitenkante verschieden lang. Ins Volumen gehört die Körperhöhe, in den Mantel die Seitenhöhe. Beim Kegel gehört in den Mantel die Mantellinie $s$, nicht $h$.
:::

:::aufgabe Kegelvolumen | 2
Ein Kegel hat den Radius 5 cm und die Höhe 12 cm. Welcher Term gibt sein Volumen in cm³ an?
@wahl
(x) $100\pi$
( ) $300\pi$
( ) $65\pi$
( ) $20\pi$
@hilfe Ein Kegel ist ein Drittel des Zylinders mit gleicher Grundfläche und Höhe.
@loesung
$V = \frac{1}{3} \cdot \pi \cdot 5^2 \cdot 12 = \frac{300\pi}{3} = 100\pi$

$300\pi$ ist das Volumen des Zylinders. $65\pi$ ist die Maßzahl des Mantels, denn $s = \sqrt{25 + 144} = 13$ und $\pi r s = 65\pi$. Bei $20\pi$ wurde der Radius nicht quadriert.
:::

:::aufgabe Silo | 3
Ein Silo besteht aus einem Zylinder mit 3 m Radius und 8 m Höhe und einem aufgesetzten Kegel mit gleichem Radius und 2 m Höhe. Wie groß ist das Volumen? Runde auf ganze Kubikmeter. Ein Rechner ist erlaubt.
@zahl 245 0.5 m³
@hilfe Zerlege in bekannte Körper und addiere.
@loesung
$V = \pi \cdot 3^2 \cdot 8 + \frac{1}{3}\pi \cdot 3^2 \cdot 2 = 72\pi + 6\pi = 78\pi \approx 245{,}04$, also rund 245 m³.
@fehler Beim Oberflächeninhalt des Silos dürfte die Kreisfläche zwischen Zylinder und Kegel nicht mitgezählt werden. Beim Volumen spielt sie keine Rolle.
:::

# Das Wichtigste
:::merke Satz des Pythagoras
Im rechtwinkligen Dreieck ist die Summe der Kathetenquadrate gleich dem Hypotenusenquadrat. Umgekehrt folgt aus dieser Gleichung der rechte Winkel.
:::

:::merke Winkel am Kreis
Über einem Durchmesser liegt ein rechter Winkel (Thales). Der Zentriwinkel ist doppelt so groß wie der Peripheriewinkel über derselben Sehne.
:::

:::merke Ähnliche Figuren
Längenfaktor $k$, Flächenfaktor $k^2$, Volumenfaktor $k^3$.
:::

:::merke Spitze Körper
Pyramide und Kegel haben ein Drittel des Volumens von Prisma und Zylinder mit gleicher Grundfläche und Höhe.
:::

:::begriffe
Hypotenuse :: Seite gegenüber dem rechten Winkel, längste Seite
Ankathete :: Kathete, die an dem betrachteten spitzen Winkel anliegt
Peripheriewinkel :: Winkel mit Scheitel auf dem Kreis über einer Sehne
Sehne :: Strecke zwischen zwei Punkten eines Kreises
Mantellinie :: Verbindungsstrecke von der Kegelspitze zum Rand der Grundfläche
Kongruent :: deckungsgleich, also ähnlich mit dem Faktor 1
:::

# Gemischte Aufgaben auf Prüfungsniveau
:::aufgabe Doppelter Radius | 2
Der Radius einer Kugel wird verdoppelt. Wie ändern sich Oberflächeninhalt und Volumen? Begründe mit den Formeln und erkläre, warum das Ergebnis zur Ähnlichkeit passt.
@hilfe Setze $2r$ statt $r$ ein und achte auf die Klammer.
@loesung
$4\pi \cdot (2r)^2 = 4\pi \cdot 4r^2 = 4 \cdot (4\pi r^2)$: Der Oberflächeninhalt **vervierfacht** sich.

$\frac{4}{3}\pi \cdot (2r)^3 = \frac{4}{3}\pi \cdot 8r^3 = 8 \cdot \left(\frac{4}{3}\pi r^3\right)$: Das Volumen **verachtfacht** sich.

Alle Kugeln sind zueinander ähnlich. Mit $k = 2$ ergeben sich die Faktoren $k^2 = 4$ für Flächen und $k^3 = 8$ für Volumen.
@fehler Ohne Klammer wird aus $(2r)^3$ schnell $2r^3$. Dann fehlt der Faktor 4.
:::

:::aufgabe Raumdiagonale | 3
Ein Karton ist innen 40 cm lang, 30 cm breit und 20 cm hoch. Passt ein gerader, sehr dünner Stab von 53 cm Länge hinein? Begründe mit einer Rechnung.
@hilfe Berechne zuerst die Diagonale der Bodenfläche.
@loesung
Bodendiagonale: $\sqrt{40^2 + 30^2} = 50$ cm.

Raumdiagonale: Sie ist Hypotenuse zu Bodendiagonale und Höhe: $\sqrt{50^2 + 20^2} = \sqrt{2900} \approx 53{,}85$ cm.

Die Raumdiagonale ist die längste Strecke im Quader. Weil $53 < 53{,}85$ ist, passt der Stab **schräg von Ecke zu Ecke** hinein. Flach auf dem Boden passt er nicht, denn $53 > 50$.
:::

:::aufgabe Sehnenviereck mit Diagonale | 3
Die Punkte $A$, $B$, $C$ und $D$ liegen in dieser Reihenfolge auf einem Kreis. $\overline{AC}$ ist ein Durchmesser, $\angle BAC = 25°$ und $\angle CAD = 40°$. Berechne alle vier Innenwinkel des Vierecks $ABCD$ und gib jeweils den benutzten Satz an.
@hilfe Die Diagonale $\overline{AC}$ zerlegt das Viereck in zwei Dreiecke. Was weißt du über ihre Winkel bei $B$ und $D$?
@loesung
- **Bei B und D:** je **90°** nach dem Satz des Thales, weil $\overline{AC}$ ein Durchmesser ist.
- **Bei A:** $25° + 40° = \mathbf{65°}$, denn die Diagonale zerlegt den Winkel in diese beiden Teile.
- **Bei C:** Winkelsumme im Dreieck $ABC$: $180° - 90° - 25° = 65°$. Im Dreieck $ACD$: $180° - 90° - 40° = 50°$. Zusammen **115°**.

**Kontrolle:** Gegenüberliegende Winkel im Sehnenviereck ergänzen sich zu 180°: $65° + 115° = 180°$ und $90° + 90° = 180°$.
:::
