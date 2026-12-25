---
id: phy-praktikum
fach: phy
titel: Physikalisches Praktikum
kurz: Wie du ein Experiment selbst planst, auswertest und beurteilst, geübt an Linse und Pendel.
minuten: 50
folge: 80
tags: Experiment, Linsengleichung, Abbildungsmaßstab, Brennweite, Fadenpendel, Fallbeschleunigung, Messreihe, Messunsicherheit, Mittelwert, Protokoll, Hooke
quellen: lp-phy, openstax-phy
lehrplan: Klasse 10, Lernbereich 5: Physikalisches Praktikum. Selbstständiges Experimentieren mit der Linsengleichung, komplexe experimentelle Aufgaben und Erklärungsprobleme (verbindlich). Fallbeschleunigung mit dem Fadenpendel ist im Lehrplan eine mögliche Ergänzung
geprueft: 25.12.2026
---
# Von der Frage zum belastbaren Ergebnis
Im Praktikum bekommst du keine fertige Anleitung mehr. Du entscheidest selbst, was du misst, wie oft und womit. Am Ende steht nicht nur eine Zahl, sondern auch eine Aussage darüber, wie sicher sie ist.

Diese Lektion führt durch zwei Experimente: Zuerst untersuchst du, wo eine Sammellinse ihr Bild erzeugt. Danach bestimmst du mit Faden, Gewicht und Stoppuhr die Fallbeschleunigung.

Am Ende kannst du …

- ein Experiment planen und dabei Einflussgrößen getrennt untersuchen,
- die Linsengleichung herleiten, prüfen und anwenden,
- die Fallbeschleunigung mit dem Fadenpendel bestimmen,
- eine Messreihe grafisch und rechnerisch auswerten,
- Messunsicherheiten abschätzen und Fehlerquellen begründet beurteilen.

# So gehst du vor
1. **Frage:** Was genau soll herausgefunden werden? Zum Beispiel: Wie hängt die Bildweite von der Gegenstandsweite ab?
2. **Hypothese:** Eine begründete Vermutung, die das Experiment widerlegen könnte.
3. **Größen festlegen:** Welche Größe veränderst du, welche misst du, welche hältst du **konstant**?
4. **Aufbau und Geräte:** Skizze, Materialliste, Messbereiche. Kann ein Handy, eine Lichtschranke oder eine Videoanalyse genauer messen?
5. **Durchführung:** Messwerte sofort in eine Tabelle eintragen, mit Größe und Einheit im Kopf. Auffällige Werte nachmessen und nicht einfach streichen.
6. **Auswertung:** Diagramm, Rechnung, Ergebnis mit Unsicherheit.
7. **Beurteilung:** Passt das Ergebnis zur Hypothese? Was hat die Genauigkeit begrenzt? Wie ginge es besser?

:::merke Immer nur eine Größe ändern
Verändere in einer Messreihe nur eine Größe und halte alle anderen konstant. Sonst weißt du nicht, welche Änderung die Wirkung verursacht hat.
:::

# Messunsicherheit
Jede Messung ist nur begrenzt genau. Das ist kein Versagen, sondern gehört dazu. Man unterscheidet zwei Arten von Abweichungen:

| | zufällige Abweichung | systematische Abweichung |
|---|---|---|
| Wirkung | Werte streuen in beide Richtungen | alle Werte weichen in dieselbe Richtung ab |
| Beispiel | Reaktionszeit beim Stoppen schwankt | Maßband beginnt erst bei 2 mm |
| Abhilfe | oft messen, Mittelwert bilden | Aufbau prüfen, Gerät kalibrieren, Verfahren ändern |

Wiederholen hilft nur gegen zufällige Abweichungen. Ein falsch angelegtes Maßband liefert auch nach hundert Messungen einen falschen Mittelwert.

**Mittelwert:** Summe aller Werte geteilt durch ihre Anzahl. Die Streuung um ihn herum zeigt, wie groß die zufällige Abweichung ist.

**Ergebnis angeben:** Man schreibt Wert plus-minus Unsicherheit, beide mit gleich vielen Nachkommastellen: $l = (100{,}0\pm 0{,}2)$ cm. Mehr Ziffern anzugeben täuscht eine Genauigkeit vor, die es nicht gibt.

:::formel Relative Unsicherheit
$$\text{relative Unsicherheit} = \frac{\text{Unsicherheit}}{\text{Messwert}}$$

Ohne Einheit, meist in Prozent. Sie zeigt, welche der gemessenen Größen das Ergebnis am stärksten verschlechtert. Dabei zählt auch, in welcher Potenz eine Größe in die Rechnung eingeht: Bei $T^2$ wirkt die relative Unsicherheit von $T$ doppelt.
:::

# Experiment 1: Bilder an der Sammellinse
## Vorwissen
Eine **Sammellinse** bündelt Licht, das parallel zur optischen Achse einfällt, im **Brennpunkt**. Sein Abstand zur Linsenmitte heißt **Brennweite** $f$. Für die Bildkonstruktion genügen zwei Strahlen von der Spitze des Gegenstands:

- Der **Mittelpunktstrahl** geht durch die Linsenmitte geradeaus weiter.
- Der **Parallelstrahl** läuft hinter der Linse durch den Brennpunkt.

Wo sie sich schneiden, liegt die Spitze des Bildes. Fünf Größen beschreiben die Abbildung: Gegenstandsgröße $G$, Bildgröße $B$, Gegenstandsweite $g$, Bildweite $b$ (beide Weiten von der Linsenmitte aus) und Brennweite $f$.

## Erst am Modell, dann am Tisch
Stelle $f = 12$ cm ein und finde heraus:

1. Verkleinere $g$ von 60 cm langsam bis 13 cm. Was geschieht mit Bildweite und Bildgröße?
2. Bei welcher Gegenstandsweite ist das Bild genauso groß wie der Gegenstand?
3. Was passiert bei $g = 12$ cm und was bei $g = 8$ cm?
4. Vergleiche in jeder Stellung die Werte von $\frac{1}{g}+\frac{1}{b}$ und $\frac{1}{f}$.

::vis linse

**Auswertung:** Je näher der Gegenstand an den Brennpunkt rückt, desto weiter weg und größer wird das Bild. Bei $g = 24$ cm, also der doppelten Brennweite, sind Bild und Gegenstand gleich groß. Bei $g = f$ verlassen die Strahlen die Linse parallel, es entsteht kein Bild. Bei $g < f$ laufen sie auseinander, und man sieht durch die Linse ein vergrößertes, aufrechtes **virtuelles Bild**. Es lässt sich nicht auf einem Schirm auffangen. Die beiden Summen stimmen immer überein.

## Herleitung der Abbildungsgleichungen
**Schritt 1: Dreiecke am Mittelpunktstrahl.** Vor der Linse liegt ein rechtwinkliges Dreieck mit den Katheten $G$ und $g$, dahinter eines mit $B$ und $b$. Der Winkel an der Linsenmitte ist in beiden gleich, denn der Strahl geht gerade hindurch. Die Dreiecke sind also ähnlich, ihre Seitenverhältnisse stimmen überein:

$$\frac{B}{G} = \frac{b}{g}$$

**Schritt 2: Dreiecke am Brennpunkt.** Der Parallelstrahl trifft die Linse in der Höhe $G$ und geht dann durch den Brennpunkt. Links vom Brennpunkt liegt ein Dreieck mit den Katheten $G$ und $f$, rechts eines mit $B$ und $b - f$. Beide sind ähnlich, weil sie am Brennpunkt gleiche Winkel haben:

$$\frac{B}{G} = \frac{b-f}{f} = \frac{b}{f} - 1$$

**Schritt 3: Gleichsetzen.** Beide rechten Seiten sind gleich $\frac{B}{G}$:

$$\frac{b}{g} = \frac{b}{f} - 1$$

**Schritt 4: Durch $b$ teilen.** Damit verschwindet $b$ aus den Zählern:

$$\frac{1}{g} = \frac{1}{f} - \frac{1}{b}\quad\Rightarrow\quad\frac{1}{f} = \frac{1}{g} + \frac{1}{b}$$

:::formel Linsengleichung und Abbildungsmaßstab
$$\frac{1}{f} = \frac{1}{g} + \frac{1}{b}\qquad\frac{G}{B} = \frac{g}{b}$$

- $f$: Brennweite, $g$: Gegenstandsweite, $b$: Bildweite, alle in derselben Einheit
- $G$: Gegenstandsgröße, $B$: Bildgröße

Gilt für dünne Sammellinsen und Strahlen nahe der optischen Achse. Ein reelles Bild entsteht nur für $g > f$. Für $g < f$ liefert die Rechnung ein negatives $b$, das bedeutet ein virtuelles Bild.
:::

:::beispiel Bildweite berechnen
Mit $f = 12$ cm und $g = 30$ cm:

$$\frac{1}{b} = \frac{1}{f} - \frac{1}{g} = \frac{1}{12\,\mathrm{cm}} - \frac{1}{30\,\mathrm{cm}} = \frac{5-2}{60\,\mathrm{cm}} = \frac{1}{20\,\mathrm{cm}}$$

Jetzt noch den Kehrwert bilden: $b = 20$ cm. Ein 4 cm hoher Gegenstand wird $B = G\cdot\frac{b}{g} = 4\,\mathrm{cm}\cdot\frac{20}{30} \approx 2{,}7$ cm groß abgebildet.
:::

:::fehler Kehrwert vergessen
Aus $\frac{1}{b} = 0{,}05\,\frac{1}{\mathrm{cm}}$ folgt $b = 20$ cm, nicht 0,05 cm. Der zweite häufige Fehler: $f = g + b$ zu rechnen. Kehrwerte darf man nicht einzeln umdrehen, erst die Summe bilden, dann den Kehrwert.
:::

## Durchführung und Beispielmessung
**Aufbau:** Auf einer Schiene stehen eine helle Lampe mit einem Pfeil als Gegenstand, die Linse und ein Schirm. Du stellst $g$ ein und verschiebst den Schirm, bis das Bild scharf ist. Dann misst du $b$.

Die Linse trägt die Aufschrift $f = 10$ cm. Eine mögliche Messreihe:

| $g$ in cm | $b$ in cm | $f = \frac{g\cdot b}{g+b}$ in cm |
|---|---|---|
| 15,0 | 30,4 | 10,04 |
| 20,0 | 19,9 | 9,97 |
| 25,0 | 16,8 | 10,05 |
| 30,0 | 14,9 | 9,96 |
| 40,0 | 13,4 | 10,04 |

Die Formel in der letzten Spalte ist die umgestellte Linsengleichung: $\frac{1}{f} = \frac{b+g}{g\cdot b}$, davon der Kehrwert.

**Auswertung:** $g$ ändert sich stark, der berechnete Wert $f$ aber kaum. Genau das sagt die Linsengleichung voraus. Der Mittelwert ist 10,01 cm.

**Unsicherheit:** Am schwersten ist es, die schärfste Stelle zu finden. Schätzt man bei der vierten Messung $g = (30{,}0\pm 0{,}2)$ cm und $b = (14{,}9\pm 0{,}3)$ cm, so ergeben die kleinsten Werte 9,80 cm und die größten 10,11 cm. Man gibt also $f = (10{,}0\pm 0{,}2)$ cm an. Die Aufschrift liegt in diesem Bereich.

:::vertiefung Eine Gerade als Probe
Trägt man $\frac{1}{b}$ über $\frac{1}{g}$ auf, muss sich nach $\frac{1}{b} = \frac{1}{f}-\frac{1}{g}$ eine fallende Gerade mit dem Anstieg $-1$ ergeben. Sie schneidet beide Achsen bei $\frac{1}{f}$. So prüft man alle Messwerte auf einmal.
:::

# Experiment 2: Fallbeschleunigung mit dem Fadenpendel
## Idee
Ein fallender Körper ist schnell, und kleine Zeiten lassen sich schlecht stoppen. Das Pendel macht aus der Fallbeschleunigung eine langsame, wiederholte Bewegung. Aus der Lektion [Schwingungen](#/lektion/phy-schwingungen) kennst du

$$T = 2\pi\sqrt{\frac{l}{g}}$$

Hier ist $g$ die Fallbeschleunigung, nicht die Gegenstandsweite. Zum Umstellen zuerst quadrieren, dann mit $g$ multiplizieren und durch $T^2$ teilen:

$$T^2 = \frac{4\pi^2\,l}{g}\quad\Rightarrow\quad g = \frac{4\pi^2\,l}{T^2}$$

:::formel Fallbeschleunigung aus Pendelmessung
$$g = \frac{4\pi^2\,l}{T^2}$$

- $l$: Länge vom Aufhängepunkt bis zum Schwerpunkt des Pendelkörpers in m
- $T$: Periodendauer in s

Gilt für kleine Auslenkungen (bis etwa 10°), leichten Faden, kleinen schweren Pendelkörper und schwache Dämpfung.
:::

## Planen: Wie wird es genau?
- **Zeit:** Beim Stoppen von Hand rechnet man mit etwa 0,2 s Unsicherheit, egal wie lange die Messung dauert. Bei **einer** Schwingung von 2 s sind das 10 %. Stoppst du **10** Schwingungen, verteilen sich die 0,2 s auf 20 s, also nur 1 %.
- **Start und Stopp** beim Durchgang durch die Ruhelage. Dort ist der Körper am schnellsten, der Zeitpunkt lässt sich am schärfsten erkennen. Eine Marke hinter dem Faden hilft.
- **Zählen:** Beim Start „null“ sagen, nicht „eins“.
- **Länge:** Bis zur **Mitte** der Kugel messen.
- **Digital:** Eine Lichtschranke oder der Beschleunigungssensor eines Handys als Pendelkörper vermeidet die Reaktionszeit.

Übe die Messung mit dem Modell: Stelle ein Fadenpendel mit $l = 1$ m ein und stoppe 10 Schwingungen mit der Uhr deines Geräts. Vergleiche deine Periodendauer mit der angezeigten. Wie groß ist deine Abweichung, wenn du nur eine Schwingung stoppst?

::vis schwingung

Deine Messung hat nun eine typische zufällige Abweichung. Bei 10 Schwingungen sollte sie je Periode deutlich kleiner sein als bei einer einzelnen.

## Auswerten: Messreihe und Gerade
Eine mögliche Messreihe mit verschiedenen Pendellängen:

| $l$ in m | $10\,T$ in s | $T$ in s | $T^2$ in s² |
|---|---|---|---|
| 0,40 | 12,7 | 1,27 | 1,61 |
| 0,60 | 15,5 | 1,55 | 2,40 |
| 0,80 | 18,0 | 1,80 | 3,24 |
| 1,00 | 20,1 | 2,01 | 4,04 |
| 1,20 | 22,0 | 2,20 | 4,84 |

**Warum $T^2$?** Trägt man $T$ über $l$ auf, entsteht eine Wurzelkurve. Ob Punkte auf einer Kurve liegen, sieht man schlecht. Aus $T^2 = \frac{4\pi^2}{g}\cdot l$ folgt dagegen: $T^2$ ist proportional zu $l$. Trägt man $T^2$ nach oben und $l$ zur Seite auf, müssen die Punkte auf einer **Geraden durch den Ursprung** liegen. Das prüft man mit einem Lineal.

**Anstieg ablesen:** Zeichne eine Ausgleichsgerade, bei der die Punkte möglichst gleichmäßig auf beiden Seiten liegen. Wähle zwei weit auseinanderliegende Stellen **auf der Geraden**. Hier ergibt sich der Anstieg $m \approx 4{,}04\,\mathrm{s^2/m}$.

**Fallbeschleunigung:** Der Anstieg ist $m = \frac{4\pi^2}{g}$, also

$$g = \frac{4\pi^2}{m} = \frac{39{,}48}{4{,}04\,\mathrm{s^2/m}} \approx 9{,}77\,\mathrm{m/s^2}$$

## Beurteilen: Wie sicher ist das Ergebnis?
Eine einfache Methode heißt **Größtwert-Kleinstwert-Rechnung**. Man setzt die Messwerte so an die Grenzen ihrer Unsicherheit, dass das Ergebnis möglichst groß und möglichst klein wird.

:::beispiel Unsicherheit für l = 1,00 m
Gemessen: $l = (1{,}000\pm 0{,}002)$ m und $10\,T = (20{,}1\pm 0{,}2)$ s, also $T = (2{,}01\pm 0{,}02)$ s.

**Bester Wert:** $g = \frac{4\pi^2\cdot 1{,}000\,\mathrm{m}}{(2{,}01\,\mathrm{s})^2} \approx 9{,}77\,\mathrm{m/s^2}$

**Größter Wert** (große Länge, kleine Zeit): $\frac{4\pi^2\cdot 1{,}002\,\mathrm{m}}{(1{,}99\,\mathrm{s})^2} \approx 9{,}99\,\mathrm{m/s^2}$

**Kleinster Wert** (kleine Länge, große Zeit): $\frac{4\pi^2\cdot 0{,}998\,\mathrm{m}}{(2{,}03\,\mathrm{s})^2} \approx 9{,}56\,\mathrm{m/s^2}$

**Ergebnis:** $g = (9{,}8\pm 0{,}2)\,\mathrm{m/s^2}$. Der bekannte Wert $9{,}81\,\mathrm{m/s^2}$ liegt darin, die Messung ist mit ihm vereinbar.
:::

Welche Messung lohnt es sich zu verbessern? Die Länge ist auf 0,2 % genau, die Zeit nur auf 1 %, und sie geht quadratisch ein, wirkt also mit 2 %. Ein besseres Maßband bringt fast nichts. 50 statt 10 Schwingungen zu stoppen bringt viel.

:::fehler „Es gab Messfehler“
Dieser Satz ist im Protokoll wertlos. Nenne die **Ursache**, die **Richtung** und die ungefähre **Größe**. Zum Beispiel: „Die Länge wurde nur bis zur Oberkante der Kugel gemessen. Sie ist damit um den Radius von 1 cm zu klein, deshalb fällt $g$ bei 1 m Pendellänge um etwa 1 % zu klein aus.“
:::

# Erklärungsprobleme lösen
Manchmal passt eine Messung nicht zur Erwartung. Dann beginnt die eigentliche Arbeit. Gehe in dieser Reihenfolge vor:

1. **Rechnung prüfen:** Einheiten, Taschenrechner, Umstellung der Formel.
2. **Messung prüfen:** verzählt, falsche Strecke gemessen, Gerät richtig eingestellt? Wiederholen.
3. **Gültigkeitsbedingungen prüfen:** War die Auslenkung zu groß? Ist die Feder überdehnt? Ist die Linse zu dick?
4. **Vermutung testen:** Sage voraus, was passieren müsste, wenn deine Erklärung stimmt, und prüfe genau das mit einem neuen Versuch.

:::beispiel Textilgummi statt Stahlfeder
Beim Dehnen einer Stahlfeder ist die Verlängerung proportional zur Kraft, der Quotient $\frac{F}{s}$ ist konstant (Hooke’sches Gesetz). Bei einem Textilgummiband findet man etwas anderes: Der Graph ist gekrümmt, und beim Entlasten ist das Band bei gleicher Kraft länger als beim Belasten.

**Erklärung:** Das Band besteht aus einem Gewebe mit Gummifäden. Zuerst werden die Gummifäden gedehnt, später spannt sich das wenig dehnbare Gewebe, das Band wird härter. Durch innere Reibung wird ein Teil der Energie in thermische Energie umgewandelt. Deshalb verlaufen Hin- und Rückweg verschieden.

**Folgerung:** Das Hooke’sche Gesetz gilt für das Band höchstens in einem kleinen Bereich. Es ist damit nicht „falsch“, seine Gültigkeitsbedingung ist hier nur nicht erfüllt.
:::

# Das Protokoll
- **Aufgabe:** Frage und Hypothese
- **Vorbereitung:** verwendete Gleichungen, Skizze, Geräte
- **Messwerte:** Tabelle mit Größen, Einheiten und Unsicherheiten
- **Auswertung:** Diagramm mit beschrifteten Achsen, Rechnung, Ergebnis
- **Diskussion:** Vergleich mit Hypothese oder bekanntem Wert, wichtigste Fehlerquellen, Verbesserung

Der Maßstab für ein gutes Protokoll: Eine andere Person kann das Experiment allein danach wiederholen.

# Das Wichtigste
:::begriffe
Hypothese :: begründete Vermutung, die sich durch ein Experiment prüfen lässt
Zufällige Abweichung :: Streuung der Messwerte in beide Richtungen, durch Wiederholen verkleinerbar
Systematische Abweichung :: Verschiebung aller Messwerte in dieselbe Richtung durch Gerät oder Verfahren
Relative Unsicherheit :: Unsicherheit geteilt durch Messwert, meist in Prozent
Brennweite :: Abstand zwischen Linsenmitte und Brennpunkt
Gegenstandsweite :: Abstand zwischen Gegenstand und Linsenmitte
Bildweite :: Abstand zwischen Bild und Linsenmitte
Reelles Bild :: Bild, das auf einem Schirm aufgefangen werden kann
Virtuelles Bild :: Bild, das man nur beim Blick durch die Linse sieht
Ausgleichsgerade :: Gerade, die den Verlauf der Messpunkte bestmöglich beschreibt
:::

:::merke Lange messen statt einmal
Stoppe viele Schwingungen und teile durch ihre Anzahl. Die Unsicherheit der Zeitmessung verteilt sich dann auf alle.
:::

:::merke Ergebnis mit Unsicherheit
Ein Messergebnis besteht aus Zahlenwert, Unsicherheit und Einheit. Erst mit der Unsicherheit kann man sagen, ob es zu einem anderen Wert passt.
:::

# Aufgaben
:::aufgabe Wo steht der Schirm? | 1
Ein Gegenstand steht 45 cm vor einer Sammellinse mit 15 cm Brennweite. In welchem Abstand hinter der Linse entsteht das Bild (in cm)?
@zahl 22.5 0.1 cm
@hilfe Stelle die Linsengleichung nach $\frac{1}{b}$ um. Vergiss den letzten Schritt nicht.
@loesung
$$\frac{1}{b} = \frac{1}{f}-\frac{1}{g} = \frac{1}{15\,\mathrm{cm}}-\frac{1}{45\,\mathrm{cm}} = \frac{3-1}{45\,\mathrm{cm}} = \frac{2}{45\,\mathrm{cm}}$$

Kehrwert: $b = \frac{45\,\mathrm{cm}}{2} = 22{,}5$ cm
@fehler $45 - 15 = 30$ cm. Die Weiten selbst darf man nicht subtrahieren, nur ihre Kehrwerte.
:::

:::aufgabe Dia an der Wand | 1
Ein 2,4 cm hohes Bild wird mit einer Linse an die Wand projiziert. Die Gegenstandsweite beträgt 6,0 cm, die Bildweite 3,0 m. Berechne die Bildhöhe an der Wand in cm.
@zahl 120 1 cm
@hilfe Wie oft passt die Gegenstandsweite in die Bildweite? Achte auf gleiche Einheiten.
@loesung
$$B = G\cdot\frac{b}{g} = 2{,}4\,\mathrm{cm}\cdot\frac{300\,\mathrm{cm}}{6{,}0\,\mathrm{cm}} = 2{,}4\,\mathrm{cm}\cdot 50 = 120\,\mathrm{cm}$$

Das Bild ist 50-mal so groß und steht auf dem Kopf. Dias muss man deshalb umgekehrt einlegen.
:::

:::aufgabe Welche Abweichung? | 2
Welche dieser Ursachen führen zu einer **systematischen** Abweichung?
@wahl
[x] Die Pendellänge wird jedes Mal nur bis zur Oberkante der Kugel gemessen.
[ ] Beim Stoppen reagierst du mal etwas früher, mal etwas später.
[x] Eine Waage zeigt ohne Belastung schon 3 g an.
[x] Es wird immer eine Schwingung zu wenig gezählt.
[ ] Verschiedene Personen lesen einen zitternden Zeiger unterschiedlich ab.
@hilfe Weichen alle Werte in dieselbe Richtung ab, oder streuen sie?
@loesung
Falsche Länge, verstellter Nullpunkt und falsches Zählen verschieben **alle** Messwerte in dieselbe Richtung. Wiederholen hilft dagegen nicht. Schwankende Reaktionszeit und unterschiedliches Ablesen streuen in beide Richtungen, das sind zufällige Abweichungen. Der Mittelwert vieler Messungen verkleinert sie.
:::

:::aufgabe Anstieg auswerten | 2
In einem Diagramm mit $T^2$ (nach oben) über der Pendellänge $l$ hat die Ausgleichsgerade durch den Ursprung den Anstieg $4{,}10\,\mathrm{s^2/m}$. Berechne daraus die Fallbeschleunigung in m/s².
@zahl 9.63 0.03 m/s²
@hilfe Quadriere die Pendelformel und schreibe sie als $T^2 = (\dots)\cdot l$. Was steht in der Klammer?
@loesung
Aus $T^2 = \frac{4\pi^2}{g}\cdot l$ folgt für den Anstieg $m = \frac{4\pi^2}{g}$ und damit

$$g = \frac{4\pi^2}{m} = \frac{39{,}48}{4{,}10\,\mathrm{s^2/m}} \approx 9{,}63\,\mathrm{m/s^2}$$

Das sind knapp 2 % weniger als $9{,}81\,\mathrm{m/s^2}$.
@fehler Den Anstieg selbst als $g$ anzusehen. Er enthält $g$ im Nenner, ein größerer Anstieg bedeutet ein kleineres $g$.
:::

:::aufgabe Durch die Lupe | 2
Ein Käfer sitzt 8 cm vor einer Sammellinse mit 12 cm Brennweite. Berechne $b$ mit der Linsengleichung und deute das Ergebnis. Wie erscheint der Käfer, und kann man sein Bild auf einem Schirm auffangen?
@hilfe Vergleiche $g$ und $f$. Was bedeutet das Vorzeichen des Ergebnisses?
@loesung
$$\frac{1}{b} = \frac{1}{12\,\mathrm{cm}}-\frac{1}{8\,\mathrm{cm}} = \frac{2-3}{24\,\mathrm{cm}} = -\frac{1}{24\,\mathrm{cm}}\quad\Rightarrow\quad b = -24\,\mathrm{cm}$$

Das negative Vorzeichen bedeutet: Das Bild ist **virtuell** und liegt auf derselben Seite wie der Käfer, 24 cm von der Linse entfernt. Hinter der Linse laufen die Strahlen auseinander, deshalb kann man es **nicht** auf einem Schirm auffangen. Das Auge verlängert die Strahlen nach hinten.

Vergrößerung: $\frac{24\,\mathrm{cm}}{8\,\mathrm{cm}} = 3$. Der Käfer erscheint aufrecht und dreimal so groß. So arbeitet eine Lupe.
@fehler Das Minuszeichen wegzulassen und den Schirm 24 cm hinter die Linse zu stellen.
:::

:::aufgabe Zu schnelles Pendel | 3
Eine Gruppe misst mit einem 1,00 m langen Pendel für „10 Schwingungen“ 18,1 s und berechnet daraus $g$. Berechne das Ergebnis der Gruppe. Finde eine wahrscheinliche Ursache der Abweichung, die auch von der Größe her passt, und schlage vor, wie man sie überprüft.
@hilfe Wie lange dauert eine Schwingung dieses Pendels nach der Formel wirklich? Wie viele davon passen in 18,1 s?
@loesung
**Ergebnis der Gruppe:** $T = 1{,}81$ s, also

$$g = \frac{4\pi^2\cdot 1{,}00\,\mathrm{m}}{(1{,}81\,\mathrm{s})^2} \approx 12{,}1\,\mathrm{m/s^2}$$

Das sind rund 23 % zu viel. Die Reaktionszeit kann das nicht erklären: 0,2 s von 18 s sind nur etwa 1 %.

**Ursache:** Das Pendel braucht nach der Formel $T = 2\pi\sqrt{\frac{1{,}00\,\mathrm{m}}{9{,}81\,\mathrm{m/s^2}}} \approx 2{,}01$ s. In 18,1 s passen $18{,}1 : 2{,}01 \approx 9{,}0$ Schwingungen. Die Gruppe hat also sehr wahrscheinlich nur **9** Schwingungen gestoppt, weil sie beim Start mit „eins“ statt „null“ zu zählen begann.

**Überprüfen:** Messung wiederholen und beim Start „null“ sagen, oder den Vorgang filmen und nachzählen. Dann sollten sich etwa 20,1 s ergeben.
@fehler „Ungenau gestoppt“ passt nicht zur Größe der Abweichung. Eine gute Erklärung muss auch die Größenordnung treffen.
:::

:::aufgabe Gummiband untersuchen | 3
Plane ein Experiment zu der Frage, ob für ein Textilgummiband das Hooke’sche Gesetz gilt. Nenne Hypothese, Geräte, veränderte, gemessene und konstante Größen, Durchführung und Auswertung.
@hilfe Welche zwei Größen verknüpft das Hooke’sche Gesetz? Woran erkennt man im Diagramm eine Proportionalität?
@loesung
**Hypothese:** Die Verlängerung $s$ ist proportional zur Kraft $F$, der Quotient $\frac{F}{s}$ ist also konstant.

**Geräte:** Stativ, Gummiband, Satz gleicher Massestücke (je 50 g, das entspricht rund 0,49 N), Lineal, Schutzbrille.

**Größen:** verändert wird die Kraft $F$, gemessen die Verlängerung $s$ gegenüber dem unbelasteten Band. Konstant bleiben Band, Ausgangslänge, Temperatur und die Wartezeit vor dem Ablesen.

**Durchführung:** Ausgangslänge messen. Massestücke nacheinander anhängen, jeweils gleich lange warten, $s$ ablesen. Danach schrittweise wieder entlasten und erneut messen. Die Messreihe mindestens einmal wiederholen.

**Auswertung:** $F$ über $s$ auftragen. Liegen die Punkte im Rahmen der Unsicherheit auf einer Geraden durch den Ursprung, gilt das Gesetz. Zusätzlich $\frac{F}{s}$ für jede Messung berechnen und vergleichen. Zu erwarten ist, dass der Graph gekrümmt ist und Be- und Entlasten verschiedene Kurven ergeben. Die Hypothese ist dann widerlegt oder gilt nur in einem kleinen Bereich.
@fehler Die Gesamtlänge statt der **Verlängerung** aufzutragen. Dann geht die Gerade auch bei einer idealen Feder nicht durch den Ursprung.
:::

:::aufgabe Wellenlänge eines Tons | 3
Entwickle eine Experimentieranordnung, mit der du die Wellenlänge eines Tons von 1000 Hz ohne Kenntnis der Schallgeschwindigkeit messen kannst. Erkläre das Prinzip und schätze ab, welches Ergebnis zu erwarten ist.
@hilfe Zwei Lautsprecher am selben Tongenerator schwingen im gleichen Takt. Was hört man, wenn der Gangunterschied genau eine halbe Wellenlänge beträgt?
@loesung
**Aufbau:** Zwei gleiche Lautsprecher stehen dicht nebeneinander und zeigen in dieselbe Richtung. Beide sind an denselben Tongenerator (1000 Hz) angeschlossen und schwingen im gleichen Takt. In einigen Metern Entfernung steht vor ihnen ein Mikrofon, etwa ein Handy mit Pegelmesser-App.

**Durchführung:** Ein Lautsprecher bleibt stehen. Der andere wird langsam in gerader Linie vom Mikrofon weg geschoben. Der Pegel sinkt bis zu einem Minimum und steigt dann wieder bis zu einem Maximum.

**Prinzip:** Die Verschiebung ist gleich dem Gangunterschied der beiden Wellen. Beim ersten Minimum beträgt er $\frac{\lambda}{2}$, beim nächsten Maximum $\lambda$. Die Strecke vom Start bis zum ersten erneuten Maximum ist also die Wellenlänge.

**Erwartung:** $\lambda = \frac{v}{f} = \frac{343\,\mathrm{m/s}}{1000\,\mathrm{Hz}} \approx 0{,}34$ m.

**Genauigkeit:** Minima lassen sich schärfer finden als Maxima. Besser misst man deshalb den Abstand zweier Minima, auch er beträgt $\lambda$. Reflexionen an Wänden stören, im Freien oder mit gedämpften Wänden wird es genauer.

Andere richtige Lösungen sind möglich, zum Beispiel eine stehende Welle vor einer Wand. Dort liegen benachbarte Pegelminima $\frac{\lambda}{2}$ auseinander.
:::
