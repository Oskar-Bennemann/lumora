---
id: mat-sinus
fach: mat
titel: Periodische Vorgänge und die Sinusfunktion
kurz: Wie aus einem Punkt auf dem Einheitskreis eine Welle wird und wie man damit Gezeiten, Tageslängen und Schwingungen beschreibt.
minuten: 45
folge: 20
tags: Periode, Amplitude, Bogenmaß, Radiant, Einheitskreis, Gezeiten, Schwingung, Phasenverschiebung
quellen: lp-mat, openstax-mat, vwv-blf
blf: mathe
lehrplan: Klasse 10, Lernbereich 1: Wachstumsvorgänge und periodische Vorgänge. Sinusfunktion mit Grad- und Bogenmaß, Graph, Eigenschaften, Einfluss von Parametern (verbindlich); periodische Prozesse (Einblick)
geprueft: 25.12.2026
---
# Vorgänge, die sich wiederholen
An der Nordseeküste steigt und fällt das Wasser etwa zweimal am Tag. Die Zahl der Sonnenflecken schwankt in einem Rhythmus von ungefähr 11 Jahren. Ein EKG zeigt bei jedem Herzschlag fast dieselbe Zackenfolge. Alle drei Vorgänge sind **periodisch**: Nach einer festen Zeit beginnt das Muster von vorn, zumindest annähernd.

Für die einfachsten und wichtigsten periodischen Vorgänge reicht eine einzige Funktion, die Sinusfunktion. Du kennst den Sinus bisher als Seitenverhältnis im rechtwinkligen Dreieck. Jetzt wird daraus eine Funktion, die für jede reelle Zahl definiert ist.

Am Ende kannst du …

- Winkel zwischen Gradmaß und Bogenmaß umrechnen,
- den Graphen der Sinusfunktion skizzieren und seine Eigenschaften nennen,
- den Einfluss von Parametern auf Amplitude, Periode und Lage erklären,
- zu einem periodischen Vorgang eine passende Sinusfunktion aufstellen und mit ihr rechnen,
- entscheiden, wann ein Sinusmodell passt und wann nicht.

# Was periodisch genau bedeutet
Eine Funktion $f$ heißt **periodisch** mit der **Periode** $p > 0$, wenn für alle $x$ gilt: $f(x + p) = f(x)$. Verschiebt man den Graphen um $p$ in $x$-Richtung, liegt er wieder genau auf sich selbst.

Ist $p$ eine Periode, dann sind auch $2p$, $3p$ und so weiter Perioden. Interessant ist die **kleinste**. Meist meint man mit „der Periode“ diese.

Schwingt eine Größe zwischen einem kleinsten und einem größten Wert, gibt es zwei weitere Kennzahlen:

- **Mittellage:** $\frac{\text{Maximum} + \text{Minimum}}{2}$
- **Amplitude:** Abstand von der Mittellage bis zum Maximum, also $\frac{\text{Maximum} - \text{Minimum}}{2}$

:::fehler Amplitude mit Gesamthöhe verwechselt
Pendelt der Wasserstand zwischen 0,6 m und 3,8 m, ist die Amplitude nicht 3,2 m und nicht 3,8 m, sondern die Hälfte des Unterschieds: 1,6 m.
:::

# Vom Dreieck zum Einheitskreis
Im rechtwinkligen Dreieck gibt es nur Winkel zwischen 0° und 90°. Der **Einheitskreis** hebt diese Grenze auf. Er hat den Radius 1 und den Mittelpunkt im Koordinatenursprung. Ein Punkt $P$ startet bei $(1 \mid 0)$ und wandert gegen den Uhrzeigersinn. Der Winkel zwischen der positiven $x$-Achse und dem Strahl zu $P$ ist $\alpha$.

Solange $\alpha$ spitz ist, bilden der Radius, die Höhe und die $x$-Achse ein rechtwinkliges Dreieck mit der Hypotenuse 1. Dort gilt $\sin\alpha = \frac{\text{Gegenkathete}}{1}$. Der Sinus ist also einfach die Höhe von $P$. Diese Beschreibung funktioniert auch noch, wenn der Winkel größer wird. Deshalb macht man sie zur Definition:

:::formel Sinus und Kosinus am Einheitskreis
$$P = (\cos\alpha \mid \sin\alpha)$$

Der Sinus ist die $y$-Koordinate, der Kosinus die $x$-Koordinate des Punktes $P$, der zum Winkel $\alpha$ gehört. Das gilt für jeden Winkel, auch über 90°, über 360° und für negative Winkel (Drehung im Uhrzeigersinn).
:::

Ziehe den Punkt einmal langsam um den Kreis. Achte auf drei Dinge: Bei welchen Winkeln ist $\sin\alpha$ am größten und am kleinsten? Bei welchen zwei Winkeln zwischen 0° und 180° ist $\sin\alpha$ gleich 0,5? Wo wird der Sinus negativ?

::vis einheitskreis

Der größte Wert ist 1 bei 90°, der kleinste −1 bei 270°. Den Wert 0,5 findest du bei 30° und bei 150°. Unterhalb der $x$-Achse, also zwischen 180° und 360°, ist der Sinus negativ.

Dass 30° und 150° denselben Sinus haben, liegt an der Symmetrie des Kreises: Spiegelt man $P$ an der $y$-Achse, bleibt die Höhe gleich, und aus $\alpha$ wird $180° - \alpha$. Genauso erhält man die anderen Beziehungen:

| Spiegelung oder Drehung von $P$ | Beziehung |
|---|---|
| an der $y$-Achse | $\sin(180° - \alpha) = \sin\alpha$ |
| am Ursprung (halbe Drehung) | $\sin(180° + \alpha) = -\sin\alpha$ |
| an der $x$-Achse | $\sin(-\alpha) = -\sin\alpha$ |
| volle Drehung | $\sin(\alpha + 360°) = \sin\alpha$ |

Die erste Beziehung brauchst du später bei [Berechnungen in Dreiecken](#/lektion/mat-dreiecke).

# Winkel als Länge messen: das Bogenmaß
Dass ein Vollkreis 360° hat, ist eine willkürliche Festlegung. Natürlicher ist es, die Weite eines Winkels durch den Weg anzugeben, den $P$ auf dem Kreis zurücklegt. Lege in Gedanken einen Faden an den Einheitskreis: Die Länge des Bogens vom Start bis $P$ ist das **Bogenmaß** des Winkels.

Der ganze Umfang des Einheitskreises ist $2\pi \cdot 1 = 2\pi$. Also gehört zu 360° das Bogenmaß $2\pi$, zu 180° gehört $\pi$, zu 90° gehört $\frac{\pi}{2}$. Alles andere ist ein Dreisatz.

:::formel Umrechnung zwischen Gradmaß und Bogenmaß
$$x = \frac{\alpha}{180°} \cdot \pi \qquad \alpha = \frac{x}{\pi} \cdot 180°$$

$\alpha$ ist der Winkel in Grad, $x$ derselbe Winkel im Bogenmaß. Die Einheit des Bogenmaßes heißt Radiant (rad) und wird meist weggelassen.
:::

Der Winkel mit dem Bogenmaß 1 ist etwa 57,3° groß. Bei ihm ist der Bogen genau so lang wie der Radius. Auf einem Kreis mit dem Radius $r$ ist der Bogen entsprechend $r$-mal so lang: $b = x \cdot r$.

Diese Werte solltest du ohne Hilfsmittel kennen:

| Gradmaß | 0° | 30° | 45° | 60° | 90° | 180° | 270° | 360° |
|---|---|---|---|---|---|---|---|---|
| Bogenmaß | 0 | $\frac{\pi}{6}$ | $\frac{\pi}{4}$ | $\frac{\pi}{3}$ | $\frac{\pi}{2}$ | $\pi$ | $\frac{3\pi}{2}$ | $2\pi$ |
| Sinus | 0 | $\frac12$ | $\frac{\sqrt2}{2}$ | $\frac{\sqrt3}{2}$ | 1 | 0 | −1 | 0 |

:::aufklappen Woher die Werte für 30°, 45° und 60° kommen
**30° und 60°:** Ein gleichseitiges Dreieck mit der Seitenlänge 1 hat lauter 60°-Winkel. Seine Höhe halbiert die Grundseite und den Winkel an der Spitze. Es entsteht ein rechtwinkliges Dreieck mit Hypotenuse 1, einer Kathete $\frac12$ und den Winkeln 30° und 60°. Dem 30°-Winkel liegt die Kathete $\frac12$ gegenüber, also ist $\sin 30° = \frac12$. Die andere Kathete hat nach Pythagoras die Länge $\sqrt{1 - \frac14} = \frac{\sqrt3}{2}$, also ist $\sin 60° = \frac{\sqrt3}{2}$.

**45°:** Im rechtwinkligen Dreieck mit zwei 45°-Winkeln sind beide Katheten gleich lang. Mit der Hypotenuse 1 gilt $k^2 + k^2 = 1$, also $k = \sqrt{\frac12} = \frac{\sqrt2}{2}$.
:::

:::fehler Falscher Winkelmodus
Das MMS und jeder Taschenrechner müssen wissen, ob du in Grad oder im Bogenmaß rechnest. $\sin 90$ ist im Gradmodus 1, im Bogenmaß-Modus rund 0,894. Prüfe die Einstellung mit einem bekannten Wert, bevor du rechnest. Bei Funktionen wie $y = \sin x$ ist immer das Bogenmaß gemeint.
:::

# Der Graph und seine Eigenschaften
Trägt man das Bogenmaß $x$ nach rechts und die Höhe des Punktes $P$ nach oben ab, entsteht der Graph von $f(x) = \sin x$. Im Modell oben siehst du das rechts neben dem Kreis. Weil $P$ nach einer Umdrehung wieder am selben Ort ist, wiederholt sich die Kurve.

| Eigenschaft | $f(x) = \sin x$ |
|---|---|
| Definitionsbereich | $\mathbb{R}$ |
| Wertebereich | $-1 \le y \le 1$ |
| kleinste Periode | $2\pi$ |
| Nullstellen | $x = k \cdot \pi$ mit $k \in \mathbb{Z}$ |
| Hochpunkte | $\left(\frac{\pi}{2} + 2k\pi \mid 1\right)$ mit $k \in \mathbb{Z}$ |
| Tiefpunkte | $\left(\frac{3\pi}{2} + 2k\pi \mid -1\right)$ mit $k \in \mathbb{Z}$ |
| Symmetrie | punktsymmetrisch zum Ursprung, denn $\sin(-x) = -\sin x$ |
| Monotonie | wachsend von $-\frac{\pi}{2}$ bis $\frac{\pi}{2}$, fallend von $\frac{\pi}{2}$ bis $\frac{3\pi}{2}$, dann wiederholt es sich |

Die Schreibweise $k \in \mathbb{Z}$ bedeutet, dass $k$ jede ganze Zahl sein darf. So lassen sich unendlich viele Stellen in einer Zeile angeben.

**Skizzieren in einer halben Minute:** Markiere $0$, $\frac{\pi}{2}$, $\pi$, $\frac{3\pi}{2}$ und $2\pi$ in gleichen Abständen. Trage dort die Werte 0, 1, 0, −1, 0 ein und verbinde sie rund, nicht zackig.

Der Graph von $y = \cos x$ sieht genauso aus, ist aber um $\frac{\pi}{2}$ nach links verschoben: $\cos x = \sin\left(x + \frac{\pi}{2}\right)$. Er beginnt bei $x = 0$ mit dem Wert 1.

# Was die Parameter bewirken
Das Modell zeigt $f(x) = c \cdot \sin(d \cdot x + e) + g$, gestrichelt ist $y = \sin x$. Die Anzeige nennt Amplitude, Periode und Wertebereich. Verändere immer nur einen Regler und stelle ihn danach zurück:

- Welche der drei Anzeigen ändert sich bei $c$, welche bei $g$?
- Wähle $d = 2$ und dann $d = 0{,}5$. Wie oft passt die Welle nun zwischen 0 und $2\pi$?
- Wähle $e = 1$. In welche Richtung wandert der Graph? Setze danach zusätzlich $d = 2$ und beobachte, wie weit er jetzt verschoben ist.

::vis graph start=sin nur=sin

| Fall | Wirkung | Was sich ändert |
|---|---|---|
| $c \cdot \sin x$ | Streckung in $y$-Richtung mit $\lvert c \rvert$, bei $c < 0$ zusätzlich Spiegelung an der $x$-Achse | Amplitude $\lvert c \rvert$, Wertebereich $[-\lvert c \rvert; \lvert c \rvert]$; Nullstellen und Periode bleiben |
| $\sin x + c$ | Verschiebung um $c$ nach oben | Mittellage $y = c$, Wertebereich $[c - 1; c + 1]$; Periode bleibt |
| $\sin(x + c)$ | Verschiebung um $c$ nach **links** | Lage der Nullstellen und Extrempunkte; Amplitude und Periode bleiben |
| $\sin(c \cdot x)$ | Stauchung in $x$-Richtung mit $\frac{1}{\lvert c \rvert}$ | Periode $\frac{2\pi}{\lvert c \rvert}$; Amplitude bleibt |

Warum ist die Periode von $\sin(c \cdot x)$ gleich $\frac{2\pi}{\lvert c \rvert}$? Eine Welle ist fertig, wenn das Argument um $2\pi$ gewachsen ist. Bei $\sin(2x)$ geschieht das schon, wenn $x$ um $\pi$ zunimmt. Ein großer Faktor bedeutet also eine **kurze** Periode.

:::formel Allgemeine Sinusfunktion
$$f(x) = a \cdot \sin\bigl(b \cdot (x - c)\bigr) + d \qquad p = \frac{2\pi}{b}$$

$\lvert a \rvert$ ist die Amplitude, $p$ die Periode ($b > 0$), $c$ die Verschiebung nach rechts, $d$ die Mittellage. Bei $x = c$ geht die Kurve für $a > 0$ steigend durch die Mittellage.
:::

:::fehler Verschiebung bei ausmultiplizierter Klammer
Der Graph von $\sin(2x + \pi)$ ist nicht um $\pi$ verschoben. Klammere erst den Faktor aus: $\sin(2x + \pi) = \sin\left(2\left(x + \frac{\pi}{2}\right)\right)$. Die Verschiebung beträgt $\frac{\pi}{2}$ nach links.
:::

# Einen Vorgang mit einer Sinusfunktion beschreiben
Am besten arbeitest du vier Fragen nacheinander ab: Mittellage, Amplitude, Periode, Verschiebung.

:::beispiel Wasserstand an einem Pegel
An einem Pegel ist um 4:00 Uhr Hochwasser mit 3,8 m und um 10:12 Uhr das folgende Niedrigwasser mit 0,6 m. Gesucht ist eine Funktion $h(t)$, $t$ in Stunden nach Mitternacht, $h$ in Metern.

1. **Mittellage:** $d = \frac{3{,}8 + 0{,}6}{2} = 2{,}2$
2. **Amplitude:** $a = \frac{3{,}8 - 0{,}6}{2} = 1{,}6$
3. **Periode:** Von Hoch- bis Niedrigwasser vergeht eine halbe Periode, hier 6 h 12 min = 6,2 h. Also ist $p = 12{,}4$ h und $b = \frac{2\pi}{12{,}4} \approx 0{,}507$.
4. **Verschiebung:** Der Sinus erreicht sein Maximum eine Viertelperiode nach dem steigenden Durchgang durch die Mittellage. Eine Viertelperiode sind 3,1 h, also liegt dieser Durchgang bei $c = 4 - 3{,}1 = 0{,}9$.

$$h(t) = 1{,}6 \cdot \sin\left(\frac{2\pi}{12{,}4} \cdot (t - 0{,}9)\right) + 2{,}2$$

**Probe:** $h(4) = 1{,}6 \cdot \sin\frac{\pi}{2} + 2{,}2 = 3{,}8$. Um 7:00 Uhr sind es $h(7) \approx 2{,}28$ m.
:::

Reale Gezeiten hängen vom Stand von Sonne und Mond, von der Küstenform und vom Wind ab. Die Sinusfunktion ist hier eine gute Näherung für einen Tag, keine exakte Vorhersage für ein Jahr.

## Gleichungen mit Sinus lösen
Zu einem Sinuswert gehören in jeder Periode meist **zwei** Stellen. Das MMS liefert mit der Umkehrung $\sin^{-1}$ nur eine davon.

:::beispiel Wo ist sin x = 0,6?
Gesucht sind alle Lösungen zwischen 0 und $2\pi$.

Der Rechner liefert im Bogenmaß $x_1 = \sin^{-1}(0{,}6) \approx 0{,}644$. Am Einheitskreis liegt gegenüber auf gleicher Höhe der Winkel $\pi - x_1$, also $x_2 \approx 3{,}142 - 0{,}644 = 2{,}498$.

Ohne Einschränkung des Bereichs kommen alle Verschiebungen um $k \cdot 2\pi$ dazu.
:::

:::alltag Wann Sinus nicht passt
Ein EKG ist annähernd periodisch, aber seine spitzen Zacken lassen sich nicht mit **einer** Sinusfunktion beschreiben. Umgekehrt ist die reine Sinusschwingung überall dort eine gute Beschreibung, wo sich etwas gleichmäßig im Kreis dreht oder wo die rücktreibende Kraft proportional zur Auslenkung ist, etwa bei einem Federpendel. Das behandelt die Physik in [Schwingungen](#/lektion/phy-schwingungen).
:::

:::vertiefung Gedämpfte Schwingung
Ein echtes Pendel schwingt immer schwächer. Man beschreibt das, indem man die Amplitude selbst exponentiell abnehmen lässt, zum Beispiel $f(x) = 5 \cdot 0{,}8^x \cdot \sin(4x)$. Die Kurve pendelt zwischen den Graphen von $5 \cdot 0{,}8^x$ und $-5 \cdot 0{,}8^x$. Der Abstand der Nullstellen bleibt gleich, nur die Ausschläge werden kleiner. Hier treffen sich beide Themen des Lernbereichs: periodische Vorgänge und [exponentieller Zerfall](#/lektion/mat-wachstum).
:::

# Das Wichtigste
:::begriffe
Periode :: kleinste Verschiebung in x-Richtung, bei der ein Graph mit sich selbst zur Deckung kommt
Amplitude :: größte Auslenkung aus der Mittellage, halber Unterschied zwischen Maximum und Minimum
Mittellage :: Wert in der Mitte zwischen Maximum und Minimum
Einheitskreis :: Kreis mit Radius 1 um den Koordinatenursprung
Bogenmaß :: Länge des Bogens auf dem Einheitskreis, der zu einem Winkel gehört
Radiant :: Einheit des Bogenmaßes; 180° entsprechen π
:::

:::merke Sinus am Einheitskreis
$\sin\alpha$ ist die $y$-Koordinate und $\cos\alpha$ die $x$-Koordinate des Punktes auf dem Einheitskreis, der zum Winkel $\alpha$ gehört.
:::

:::merke Gleiche Höhe, zwei Winkel
Es gilt $\sin(180° - \alpha) = \sin\alpha$, im Bogenmaß $\sin(\pi - x) = \sin x$. Deshalb hat $\sin x = w$ mit $-1 < w < 1$ in jeder Periode zwei Lösungen.
:::

:::merke Periode von sin(bx)
$y = \sin(b \cdot x)$ hat die Periode $\frac{2\pi}{\lvert b \rvert}$. Je größer $\lvert b \rvert$, desto kürzer die Periode.
:::

# Aufgaben
Aufgaben mit dem Zusatz „ohne Hilfsmittel“ entsprechen dem Stil von Teil A der BLF.

:::aufgabe Grad in Bogenmaß (ohne Hilfsmittel) | 1
Welches Bogenmaß gehört zu 150°?
@wahl
( ) $\frac{2\pi}{3}$
( ) $\frac{3\pi}{4}$
(x) $\frac{5\pi}{6}$
( ) $\frac{5\pi}{3}$
@hilfe Wie oft passen 30° in 150°? Welches Bogenmaß hat 30°?
@loesung
$150° = 5 \cdot 30°$ und 30° entspricht $\frac{\pi}{6}$. Also ist das Bogenmaß $\frac{5\pi}{6}$.
@fehler $\frac{5\pi}{3}$ entsteht, wenn man durch 90 statt durch 180 teilt, und gehört zu 300°.
:::

:::aufgabe Bogenmaß in Grad (ohne Hilfsmittel) | 1
Rechne das Bogenmaß $\frac{7\pi}{4}$ in Grad um.
@zahl 315 0 Grad
@hilfe $\pi$ entspricht 180°.
@loesung
$$\frac{7}{4} \cdot 180° = 7 \cdot 45° = 315°$$
:::

:::aufgabe Exakter Sinuswert (ohne Hilfsmittel) | 2
Welchen Wert hat $\sin 210°$?
@wahl
( ) $\frac12$
(x) $-\frac12$
( ) $-\frac{\sqrt3}{2}$
( ) $\frac{\sqrt3}{2}$
@hilfe Liegt der Punkt auf dem Einheitskreis über oder unter der $x$-Achse? Wie weit ist er über 180° hinaus?
@loesung
$210° = 180° + 30°$. Nach einer halben Drehung mehr liegt der Punkt genau gegenüber, die Höhe wechselt also nur das Vorzeichen: $\sin 210° = -\sin 30° = -\frac12$.
@fehler $-\frac{\sqrt3}{2}$ ist $\cos 210°$. Dabei wurden $x$- und $y$-Koordinate vertauscht.
:::

:::aufgabe Kennzahlen ablesen (ohne Hilfsmittel) | 1
Gib den **kleinsten** Funktionswert von $f(x) = 3 \cdot \sin(2x) - 1$ an.
@zahl -4 0
@hilfe Zwischen welchen Werten liegt $\sin(2x)$, und zwischen welchen Werten liegt dann $3 \cdot \sin(2x)$?
@loesung
$\sin(2x)$ liegt zwischen −1 und 1, $3 \cdot \sin(2x)$ zwischen −3 und 3. Nach dem Verschieben um 1 nach unten liegt $f$ zwischen −4 und 2. Der kleinste Wert ist **−4**.

Die Amplitude ist 3, die Mittellage $y = -1$, die Periode $\frac{2\pi}{2} = \pi$.
:::

:::aufgabe Gleichung zum Graphen (ohne Hilfsmittel) | 2
Eine Sinuskurve hat die Amplitude 2 und die Periode $4\pi$. Bei $x = 0$ geht sie steigend durch den Ursprung. Welche Gleichung passt?
@wahl
( ) $y = 2 \cdot \sin(4x)$
( ) $y = 2 \cdot \sin(2x)$
(x) $y = 2 \cdot \sin\left(\frac{x}{2}\right)$
( ) $y = \sin\left(\frac{x}{2}\right) + 2$
@hilfe Löse $\frac{2\pi}{b} = 4\pi$ nach $b$ auf.
@loesung
Aus $\frac{2\pi}{b} = 4\pi$ folgt $b = \frac{2\pi}{4\pi} = \frac12$. Mit der Amplitude 2 ist $y = 2 \cdot \sin\left(\frac{x}{2}\right)$.

Die letzte Antwort hat zwar die richtige Periode, aber die Amplitude 1 und die Mittellage 2.
@fehler Bei $\sin(4x)$ wird die Periode kürzer, nämlich $\frac{\pi}{2}$. Eine lange Periode braucht einen kleinen Faktor.
:::

:::aufgabe Graph skizzieren (ohne Hilfsmittel) | 2
Skizziere den Graphen von $f(x) = -2 \cdot \sin x + 1$ für $0 \le x \le 2\pi$. Gib Wertebereich, Hochpunkt und Tiefpunkt in diesem Bereich an und beschreibe, wie der Graph aus $y = \sin x$ entsteht.
@hilfe Berechne $f$ an den fünf Stellen $0$, $\frac{\pi}{2}$, $\pi$, $\frac{3\pi}{2}$ und $2\pi$.
@loesung
| $x$ | 0 | $\frac{\pi}{2}$ | $\pi$ | $\frac{3\pi}{2}$ | $2\pi$ |
|---|---|---|---|---|---|
| $\sin x$ | 0 | 1 | 0 | −1 | 0 |
| $f(x)$ | 1 | −1 | 1 | 3 | 1 |

Der Graph startet bei $(0 \mid 1)$, fällt zum **Tiefpunkt** $\left(\frac{\pi}{2} \mid -1\right)$, steigt durch $(\pi \mid 1)$ zum **Hochpunkt** $\left(\frac{3\pi}{2} \mid 3\right)$ und fällt zurück auf $(2\pi \mid 1)$. Der Wertebereich ist $-1 \le y \le 3$.

Entstehung: Streckung in $y$-Richtung mit dem Faktor 2, Spiegelung an der $x$-Achse, dann Verschiebung um 1 nach oben.
@fehler Durch das Minuszeichen tauschen Hoch- und Tiefpunkt ihre Stellen. Wer das übersieht, zeichnet den Hochpunkt bei $\frac{\pi}{2}$.
:::

:::aufgabe Alle Lösungen finden | 2
Bestimme alle Lösungen der Gleichung $\sin x = -0{,}4$ für $0 \le x \le 2\pi$. Runde auf zwei Nachkommastellen.
@hilfe In welchem Bereich ist der Sinus negativ? $\sin^{-1}(-0{,}4)$ liefert einen negativen Winkel, der noch nicht im Intervall liegt.
@loesung
Im Bogenmaß ist $\sin^{-1}(0{,}4) \approx 0{,}412$. Der Sinus ist zwischen $\pi$ und $2\pi$ negativ. Dort liegen die beiden Stellen symmetrisch zu $\frac{3\pi}{2}$:

$$x_1 = \pi + 0{,}412 \approx 3{,}55 \qquad x_2 = 2\pi - 0{,}412 \approx 5{,}87$$

Probe mit dem Rechner: $\sin 3{,}55 \approx -0{,}40$ und $\sin 5{,}87 \approx -0{,}40$.
@fehler Nur eine Lösung anzugeben. Auf der Höhe −0,4 gibt es am Einheitskreis zwei Punkte.
:::

:::aufgabe Reifen und Bogenmaß | 2
Ein Fahrradreifen mit dem Radius 35 cm dreht sich um einen Winkel vom Bogenmaß 2,5. Wie weit rollt das Rad dabei, ohne zu rutschen?
@zahl 87.5 0.1 cm
@hilfe Auf dem Einheitskreis wäre der Bogen 2,5 lang. Der Reifen ist größer.
@loesung
Der abgerollte Weg ist so lang wie der Bogen: $b = x \cdot r = 2{,}5 \cdot 35\,\mathrm{cm} = 87{,}5\,\mathrm{cm}$.

Kontrolle: Eine volle Umdrehung hat das Bogenmaß $2\pi \approx 6{,}28$ und ergibt rund 220 cm. 2,5 sind etwa 40 % davon, also rund 88 cm.
@fehler Eine Umrechnung in Grad mit anschließender Umfangsformel führt auch zum Ziel, ist aber ein Umweg. Genau dafür ist das Bogenmaß praktisch.
:::

:::aufgabe Riesenrad | 3
Ein Riesenrad hat den Radius 30 m, seine Nabe liegt 33 m über dem Boden. Eine Umdrehung dauert 8 Minuten. Mia steigt zum Zeitpunkt $t = 0$ am tiefsten Punkt ein.

a) Stelle eine Funktion $h(t)$ für Mias Höhe in Metern auf ($t$ in Minuten).

b) Wie hoch ist Mia nach 3 Minuten?

c) Wie lange befindet sie sich während einer Umdrehung höher als 48 m?
@hilfe Wann geht Mia zum ersten Mal steigend durch die Höhe der Nabe? Für c) hilft die Gleichung $\sin(\dots) = 0{,}5$.
@loesung
a) Mittellage 33, Amplitude 30, Periode 8, also $b = \frac{2\pi}{8} = \frac{\pi}{4}$. Mia startet unten und erreicht nach einer Viertelperiode, also nach 2 Minuten, steigend die Nabenhöhe:

$$h(t) = 30 \cdot \sin\left(\frac{\pi}{4}(t - 2)\right) + 33$$

Probe: $h(0) = 30 \cdot \sin\left(-\frac{\pi}{2}\right) + 33 = 3$. Gleichwertig ist $h(t) = 33 - 30 \cdot \cos\left(\frac{\pi}{4}t\right)$.

b) $h(3) = 30 \cdot \sin\frac{\pi}{4} + 33 = 30 \cdot \frac{\sqrt2}{2} + 33 \approx 54{,}2$. Mia ist rund **54,2 m** hoch.

c) $h(t) = 48$ führt auf $\sin\left(\frac{\pi}{4}(t-2)\right) = \frac12$. Das gilt für das Argument $\frac{\pi}{6}$ und $\frac{5\pi}{6}$. Dazwischen ist der Sinus größer als $\frac12$. Der Abstand der Argumente beträgt $\frac{4\pi}{6} = \frac{2\pi}{3}$, das ist genau ein Drittel der Periode $2\pi$. Mia ist also $\frac83$ Minuten lang, das sind **2 min 40 s**, höher als 48 m (von $t \approx 2{,}67$ bis $t \approx 5{,}33$).
@fehler Der Ansatz $30 \cdot \sin\left(\frac{\pi}{4}t\right) + 33$ lässt Mia auf Nabenhöhe starten.
:::

:::aufgabe Tageslänge in Sachsen | 3
In Dresden dauert der längste Tag rund 16,4 Stunden, der kürzeste rund 8,0 Stunden. Um den 21. März, den 80. Tag des Jahres, hat die Tageslänge ihren mittleren Wert und nimmt zu. Ein Jahr hat 365 Tage.

a) Stelle eine Funktion $L(t)$ für die Tageslänge am $t$-ten Tag des Jahres auf.

b) Wie lang ist nach diesem Modell der 1. Mai (Tag 121)?

c) An wie vielen Tagen im Jahr ist es länger als 14 Stunden hell?
@hilfe Bestimme nacheinander Mittellage, Amplitude, Periode und Verschiebung. Bei c) suchst du zwei Schnittstellen.
@loesung
a) Mittellage $\frac{16{,}4 + 8{,}0}{2} = 12{,}2$, Amplitude $\frac{16{,}4 - 8{,}0}{2} = 4{,}2$, Periode 365, steigender Durchgang bei $t = 80$:

$$L(t) = 4{,}2 \cdot \sin\left(\frac{2\pi}{365}(t - 80)\right) + 12{,}2$$

b) $L(121) = 4{,}2 \cdot \sin(0{,}7058) + 12{,}2 \approx 14{,}9$. Der Tag ist rund **14,9 Stunden** lang, also etwa 14 h 55 min.

c) $L(t) = 14$ hat die Lösungen $t_1 \approx 105{,}7$ und $t_2 \approx 236{,}8$. Dazwischen liegen rund **131 Tage** (Tag 106 bis Tag 236, also etwa vom 16. April bis zum 24. August).
@fehler Im Gradmodus liefert das MMS für b) nur rund 12,3 Stunden. Ein solches Ergebnis für Anfang Mai sollte stutzig machen.
:::

:::aufgabe Wechselspannung | 2
Die Spannung einer Steckdose folgt näherungsweise $u(t) = 325 \cdot \sin(100\pi \cdot t)$ mit $t$ in Sekunden und $u$ in Volt. Berechne die Periode in Millisekunden und deute sie.
@zahl 20 0 ms
@hilfe Hier ist $b = 100\pi$.
@loesung
$$p = \frac{2\pi}{100\pi} = \frac{1}{50} = 0{,}02$$

Eine Schwingung dauert 0,02 s = **20 ms**. In einer Sekunde finden 50 Schwingungen statt, die Frequenz beträgt also 50 Hz. Die größte Spannung ist 325 V, das ist die Amplitude.
:::

:::aufgabe Passt das Modell? | 2
Beurteile für jeden Vorgang, ob er periodisch ist und ob sich eine einzelne Sinusfunktion als Modell eignet: (1) Höhe der Ventilkappe eines gleichmäßig drehenden, nicht rollenden Rades, (2) EKG eines ruhenden Menschen, (3) Einwohnerzahl einer Stadt, (4) Zahl der Sonnenflecken über mehrere Jahrzehnte.
@hilfe Prüfe erst, ob sich ein Muster wiederholt. Frage danach, ob die Kurve rund und gleichmäßig verläuft.
@loesung
1. Periodisch und genau sinusförmig. Die Höhe eines gleichmäßig kreisenden Punktes ist die Sinusfunktion, passend gestreckt und verschoben.
2. Annähernd periodisch, aber nicht sinusförmig. Die Kurve hat steile Zacken und flache Abschnitte.
3. In der Regel nicht periodisch. Es gibt kein Muster, das sich nach fester Zeit wiederholt. Eher passen Wachstumsmodelle.
4. Annähernd periodisch mit rund 11 Jahren. Höhe und Länge der Zyklen schwanken jedoch, und Anstieg und Abfall sind verschieden steil. Eine Sinusfunktion gibt nur den groben Rhythmus wieder.
:::
