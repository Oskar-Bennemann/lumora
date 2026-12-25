---
id: phy-wellen
fach: phy
titel: Mechanische Wellen und Schall
kurz: Wie sich Schwingungen durch einen Stoff ausbreiten, was wir davon hören und wie sich Wellen verstärken oder auslöschen.
minuten: 45
folge: 40
tags: Wellenlänge, Ausbreitungsgeschwindigkeit, Transversalwelle, Longitudinalwelle, Schall, Akustik, Reflexion, Beugung, Brechung, Interferenz, Gangunterschied, Ultraschall
quellen: lp-phy, openstax-phy
lehrplan: Klasse 10, Lernbereich 2: Mechanische Schwingungen und Wellen. Beschreibung mechanischer Wellen, Akustik, Ausbreitungseigenschaften, Interferenz (verbindlich)
geprueft: 25.12.2026
---
# Was sich bewegt, wenn eine Welle läuft
Wirf einen Stein in einen See, auf dem ein Blatt schwimmt. Die Wellenringe laufen nach außen und unter dem Blatt hindurch. Das Blatt schaukelt auf und ab, bleibt aber ungefähr an seinem Platz. Etwas breitet sich also aus, ohne dass das Wasser mitwandert. Was da wandert, ist die **Schwingung** und mit ihr Energie.

So erreicht dich auch Musik: Vom Lautsprecher bis zu deinem Ohr läuft eine Welle durch die Luft, die Luft selbst bleibt im Zimmer verteilt, wo sie war.

Am Ende kannst du …

- erklären, wie eine mechanische Welle entsteht und was sie transportiert,
- $y(t)$- und $y(s)$-Diagramme unterscheiden und auswerten,
- $v = \lambda\cdot f$ herleiten und anwenden,
- Tonhöhe und Lautstärke physikalisch deuten,
- Reflexion, Beugung, Brechung und Interferenz beschreiben.

# Wie eine Welle entsteht
Viele Körper hängen nebeneinander und sind durch Federn verbunden. Bringt man den ersten zum Schwingen, zieht er über die Feder den zweiten mit, der zweite den dritten und so weiter. Diese Verbindung heißt **Kopplung**. Weil jeder Körper träge ist, beginnt er etwas später als sein Nachbar. Durch diese Verzögerung wandern Berge und Täler durch die Reihe.

:::merke Mechanische Welle
Eine mechanische Welle ist die Ausbreitung einer Schwingung in einem Stoff aus gekoppelten Teilchen. Sie überträgt Energie, aber keinen Stoff.
:::

Daraus folgt: Ohne Stoff keine mechanische Welle. Im luftleeren Raum gibt es keinen Schall.

Nach der Richtung der Schwingung unterscheidet man zwei Arten:

| Art | Teilchen schwingen | Aussehen | Beispiel |
|---|---|---|---|
| **Transversalwelle** (Querwelle) | quer zur Ausbreitungsrichtung | Berge und Täler | Seilwelle |
| **Longitudinalwelle** (Längswelle) | längs der Ausbreitungsrichtung | Verdichtungen und Verdünnungen | Schall in Luft |

# Wellen beschreiben
Amplitude $y_{max}$, Periodendauer $T$ und Frequenz $f$ kennst du aus der Lektion [Schwingungen](#/lektion/phy-schwingungen). Sie beschreiben, wie **ein** Teilchen schwingt. Für die Welle als Ganzes kommen zwei Größen dazu:

- Die **Wellenlänge** $\lambda$ (Lambda) ist der Abstand zweier benachbarter Teilchen, die im gleichen Takt schwingen, zum Beispiel von Berg zu Berg. Einheit: m.
- Die **Ausbreitungsgeschwindigkeit** $v$ gibt an, wie schnell ein Wellenberg vorankommt. Einheit: m/s.

## Zwei Diagramme, zwei Fragen

| | $y(t)$-Diagramm | $y(s)$-Diagramm |
|---|---|---|
| zeigt | **ein** Teilchen zu allen Zeiten | **alle** Teilchen zu einem Zeitpunkt |
| vergleichbar mit | einem Video von einem Punkt | einem Foto der ganzen Welle |
| Abstand zweier Berge | Periodendauer $T$ | Wellenlänge $\lambda$ |

:::fehler Diagramme verwechselt
Beide Kurven sehen gleich aus. Lies deshalb immer zuerst die Beschriftung der waagerechten Achse. Steht dort eine Zeit, liest du $T$ ab. Steht dort ein Ort, liest du $\lambda$ ab.
:::

## Herleitung der Wellengleichung v = λ · f
**Schritt 1:** Beobachte ein Teilchen, an dem gerade ein Berg ist. Es schwingt nach unten und wieder hoch. Nach genau einer Periodendauer $T$ ist es wieder oben, dort ist also wieder ein Berg.

**Schritt 2:** Dieser Berg ist nicht der alte. Der alte ist weitergelaufen, und der nächste ist nachgerückt. Weil benachbarte Berge den Abstand $\lambda$ haben, ist in der Zeit $T$ jeder Berg um genau $\lambda$ weitergewandert.

**Schritt 3:** Die Welle läuft gleichförmig, Geschwindigkeit ist also Weg durch Zeit:

$$v = \frac{\lambda}{T}$$

**Schritt 4:** Mit $f = \frac{1}{T}$ wird daraus $v = \lambda\cdot f$.

:::formel Ausbreitungsgeschwindigkeit
$$v = \lambda\cdot f = \frac{\lambda}{T}$$

- $v$: Ausbreitungsgeschwindigkeit in m/s
- $\lambda$: Wellenlänge in m
- $f$: Frequenz in Hz

Gilt für jede periodische Welle, solange sie sich in einem einheitlichen Stoff ausbreitet.
:::

Wer bestimmt was? Der **Erreger** legt die Frequenz fest. Der **Stoff** legt die Ausbreitungsgeschwindigkeit fest. Die Wellenlänge ergibt sich dann von selbst: höhere Frequenz, kürzere Wellenlänge.

:::beispiel Wellenlänge des Kammertons
Der Kammerton a′ hat 440 Hz. In Luft bei 20 °C beträgt die Schallgeschwindigkeit 343 m/s.

$$\lambda = \frac{v}{f} = \frac{343\,\mathrm{m/s}}{440\,\mathrm{Hz}} \approx 0{,}78\,\mathrm{m}$$
:::

# Akustik: hörbare Wellen
**Schall** entsteht, wenn ein Körper schwingt und die umgebende Luft abwechselnd verdichtet und verdünnt. Zwei Eigenschaften nehmen wir getrennt wahr:

:::merke Tonhöhe und Lautstärke
Je größer die Frequenz, desto höher der Ton. Je größer die Amplitude, desto lauter der Ton.
:::

Verdoppelt sich die Frequenz, hören wir einen Ton, der eine Oktave höher liegt: 440 Hz und 880 Hz heißen beide „a“.

Junge Menschen hören ungefähr von 16 Hz bis 20 000 Hz (20 kHz). Mit dem Alter sinkt die obere Grenze. Darunter liegt der **Infraschall**, darüber der **Ultraschall**. Elefanten verständigen sich auch mit Infraschall. Hunde und besonders Fledermäuse hören Ultraschall.

:::info Laut ist nicht nur Amplitude
Das Ohr ist im Bereich von etwa 2 bis 5 kHz am empfindlichsten. Ein tiefer Ton muss eine viel größere Amplitude haben, um gleich laut zu wirken. Den Schallpegel gibt man in Dezibel (dB) an. 10 dB mehr empfinden wir als etwa doppelt so laut.
:::

## Schallgeschwindigkeit

| Stoff | ungefähre Schallgeschwindigkeit |
|---|---|
| Luft (20 °C) | 343 m/s |
| Wasser | 1480 m/s |
| Stahl | 5000 bis 6000 m/s |

In Festkörpern und Flüssigkeiten sind die Teilchen viel stärker gekoppelt als in Gasen. Eine Störung wird dadurch schneller weitergegeben, obwohl diese Stoffe eine größere Dichte haben. In Luft steigt die Schallgeschwindigkeit mit der Temperatur.

:::beispiel Schallgeschwindigkeit mit zwei Handys
Zwei Handys liegen 5,0 m voneinander entfernt, beide mit einer „akustischen Stoppuhr“. Diese startet beim ersten lauten Geräusch und stoppt beim zweiten. Person A klatscht bei Handy 1, danach klatscht Person B bei Handy 2.

Handy 1 startet beim Klatschen von A sofort, Handy 2 erst nach der Laufzeit $\frac{d}{v}$. Beim Klatschen von B stoppt Handy 2 sofort, Handy 1 erst nach $\frac{d}{v}$. Handy 1 zeigt deshalb insgesamt $\frac{2d}{v}$ mehr an.

Gemessener Unterschied: 0,0292 s.

$$v = \frac{2\,d}{\Delta t} = \frac{10{,}0\,\mathrm{m}}{0{,}0292\,\mathrm{s}} \approx 342\,\mathrm{m/s}$$

Der Vorteil: Wie lange B mit dem Klatschen wartet, spielt keine Rolle.
:::

:::alltag Gewitter und Lärm
Der Blitz ist praktisch sofort zu sehen, der Donner braucht für einen Kilometer rund 3 s. Zähle die Sekunden und teile durch 3, dann hast du die Entfernung in Kilometern.

Dauernder Lärm schädigt die Sinneszellen im Innenohr. Sie wachsen beim Menschen nicht nach. In der Arbeitswelt ist ab einem Tagesmittel von 85 dB(A) Gehörschutz Pflicht. Lärm stört außerdem den Schlaf. Im Meer kann Schiffslärm die Verständigung von Walen überdecken.
:::

# Reflexion, Brechung und Beugung
Wellen in der Ebene zeichnet man als **Wellenfronten**, das sind Linien durch alle Punkte eines Wellenbergs. Die Ausbreitungsrichtung steht senkrecht darauf.

## Reflexion
Trifft eine Welle auf ein Hindernis, das groß gegen ihre Wellenlänge ist, wird sie zurückgeworfen. Dabei gilt: Einfallswinkel gleich Reflexionswinkel, beide zum Lot gemessen. Bekannt ist das **Echo**.

Schiffe messen mit dem **Echolot** die Wassertiefe: Der Schall läuft zum Grund **und zurück**, deshalb gilt $s = \frac{v\cdot t}{2}$. Auf dieselbe Weise entstehen Ultraschallbilder in der Medizin. An jeder Grenze zwischen Geweben wird ein Teil des Schalls reflektiert.

## Brechung
Wird eine Welle in einem anderen Bereich langsamer und trifft sie schräg auf die Grenze, ändert sie ihre Richtung. Grund: Das Ende der Wellenfront, das zuerst ankommt, wird zuerst langsamer, während das andere Ende noch schnell weiterläuft. Die Front schwenkt herum. Deshalb drehen Meereswellen im flachen Wasser zum Strand hin.

:::merke Übergang in einen anderen Stoff
Beim Übergang in einen anderen Stoff bleibt die Frequenz gleich. Ausbreitungsgeschwindigkeit und Wellenlänge ändern sich im gleichen Verhältnis.
:::

Die Frequenz muss gleich bleiben, denn an der Grenze können nicht mehr Berge ankommen als weiterlaufen.

## Beugung
Hinter der Kante einer Mauer hörst du jemanden sprechen, den du nicht siehst. Schall läuft teilweise um die Kante herum. Dieses Eindringen in den „Schattenraum“ heißt **Beugung**. Sie ist besonders deutlich, wenn die Öffnung oder das Hindernis etwa so groß wie die Wellenlänge oder kleiner ist.

Eine Türöffnung ist rund 1 m breit. Sprache hat Wellenlängen von einigen Zentimetern bis über einen Meter und wird stark gebeugt. Licht hat Wellenlängen unter einem Tausendstel Millimeter. Seine Beugung an der Tür bemerkt man nicht.

:::alltag Schalldämpfer
Schaumstoff mit vielen Poren und zerklüfteter Oberfläche wirft den Schall in viele Richtungen und wandelt durch Reibung der schwingenden Luft einen Teil der Energie in thermische Energie um. Ein Flüstergewölbe macht das Gegenteil: Seine gewölbten Wände reflektieren leise Geräusche so, dass sie an einer entfernten Stelle wieder zusammenlaufen.
:::

# Interferenz: Wellen überlagern sich
Treffen sich zwei Wellen, stoßen sie nicht zusammen. Sie laufen ungestört durcheinander hindurch. Dort, wo sie sich gerade überlagern, **addieren** sich ihre Auslenkungen mit Vorzeichen. Diese Überlagerung heißt **Interferenz**.

- **Berg trifft Berg:** Die Auslenkungen addieren sich zu einer größeren. Das ist **Verstärkung**.
- **Berg trifft Tal:** Die Auslenkungen haben verschiedene Vorzeichen. Bei gleicher Amplitude ergibt sich null, das ist **Auslöschung**.

Um die resultierende Welle zu zeichnen, trägst du beide Wellen in ein Diagramm ein. An mehreren Orten addierst du die Auslenkungen und verbindest die neuen Punkte.

:::beispiel Punktweise addieren
Welle 1 hat 2 cm Amplitude und 8 cm Wellenlänge, Welle 2 hat 1 cm Amplitude und 4 cm Wellenlänge.

| $s$ in cm | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| $y_1$ in cm | 0 | 1,4 | 2 | 1,4 | 0 | −1,4 | −2 | −1,4 | 0 |
| $y_2$ in cm | 0 | 1 | 0 | −1 | 0 | 1 | 0 | −1 | 0 |
| $y$ in cm | 0 | 2,4 | 2 | 0,4 | 0 | −0,4 | −2 | −2,4 | 0 |

Das Ergebnis ist keine Sinuskurve mehr, wiederholt sich aber alle 8 cm. So setzt sich auch der Klang eines Instruments aus Grundton und Obertönen zusammen.
:::

Untersuche im Modell nacheinander:

1. Gleiche Richtung, beide Wellenlängen 4 m, beide Amplituden 1 cm. Schiebe die Phasenverschiebung von 0° bis 180°. Wann ist die Summe am größten, wann null?
2. Lass die Phase bei 180° und verkleinere die Amplitude von Welle 2. Löschen sich die Wellen noch aus?
3. Schalte auf „Gegeneinander“, mit gleichen Wellenlängen und Amplituden. Gibt es Orte, die immer in Ruhe bleiben?

::vis welle

**Auswertung:** Bei 0° hat die Summe die doppelte Amplitude, bei 180° ist sie überall null. Eine Verschiebung um 180° entspricht einer halben Wellenlänge. Vollständig auslöschen können sich nur Wellen gleicher Amplitude. Laufen gleiche Wellen gegeneinander, entsteht eine **stehende Welle** mit ruhenden Knoten, wie auf einer Gitarrensaite.

:::alltag Kopfhörer, die Lärm auslöschen
Geräuschunterdrückende Kopfhörer nehmen den Umgebungslärm mit einem Mikrofon auf und erzeugen dazu Schall mit umgekehrter Auslenkung. Lärm und Gegenschall löschen sich am Ohr weitgehend aus. Bei gleichmäßigem Brummen klappt das am besten.
:::

# Zwei Kreiswellen
Zwei Stifte tippen im gleichen Takt auf eine Wasseroberfläche. Jeder erzeugt Kreiswellen. Wo sie sich überlagern, entsteht ein festes Muster aus Streifen starker Bewegung und Streifen fast ruhigen Wassers. Ob an einem Punkt P Verstärkung oder Auslöschung herrscht, lässt sich berechnen.

**Schritt 1: Wege vergleichen.** P ist vom ersten Erreger $s_1$, vom zweiten $s_2$ entfernt. Die Differenz $\Delta s = |s_1 - s_2|$ heißt **Gangunterschied**.

**Schritt 2: Verstärkung.** Beide Erreger senden gleichzeitig Berge aus. Ist $\Delta s = 0$, kommen Berge gleichzeitig in P an. Ist ein Weg um genau eine Wellenlänge länger, trifft der Berg der einen Welle auf den **vorherigen** Berg der anderen. Wieder trifft Berg auf Berg. Das gilt für jede ganze Zahl von Wellenlängen.

**Schritt 3: Auslöschung.** Ist ein Weg um eine **halbe** Wellenlänge länger, kommt Berg auf Tal an. Dasselbe gilt für $\frac{3}{2}\lambda$, $\frac{5}{2}\lambda$ und so weiter.

:::formel Interferenz zweier Kreiswellen
Verstärkung (Maximum):
$$\Delta s = k\cdot\lambda \qquad k = 0, 1, 2, \dots$$

Auslöschung (Minimum):
$$\Delta s = (2k+1)\cdot\frac{\lambda}{2} \qquad k = 0, 1, 2, \dots$$

- $\Delta s$: Gangunterschied, Differenz der Wege von beiden Erregern
- $\lambda$: Wellenlänge

Gilt, wenn beide Erreger mit gleicher Frequenz und **im gleichen Takt** schwingen. Vollständig ist die Auslöschung nur bei gleichen Amplituden.
:::

Stelle im Modell einen Erregerabstand von 3 cm und eine Wellenlänge von 1 cm ein.

1. Zähle die weißen Linien der Verstärkung.
2. Was passiert mit ihrer Zahl, wenn du die Wellenlänge vergrößerst?
3. Lass die Erreger gegenphasig schwingen. Was geschieht jetzt auf der Mittellinie?

::vis interferenz

**Auswertung:** Es sind fünf Linien, für $\Delta s = 0$ sowie $1\lambda$ und $2\lambda$ auf jeder Seite. Der Gangunterschied kann nie größer als der Erregerabstand werden. Bei größerer Wellenlänge passen deshalb weniger Maxima hinein, und sie liegen weiter auseinander. Schwingen die Erreger gegenphasig, trifft auf der Mittellinie Berg auf Tal. Maxima und Minima tauschen die Plätze, und du siehst sechs Linien.

Mit zwei Lautsprechern, die denselben Ton abspielen, kannst du das hören: Gehst du langsam durch den Raum, wechseln lautere und leisere Stellen ab. Das gleiche Muster zeigt sogar Licht. Damit wies man nach, dass Licht Welleneigenschaften hat, siehe [Licht als Strahl und Welle](#/lektion/phy-licht).

# Das Wichtigste
:::begriffe
Kopplung :: Verbindung zwischen Teilchen, durch die eine Schwingung weitergegeben wird
Wellenlänge :: Abstand zweier benachbarter Teilchen im gleichen Schwingungszustand
Ausbreitungsgeschwindigkeit :: Geschwindigkeit, mit der sich ein Wellenberg bewegt
Transversalwelle :: Welle, deren Teilchen quer zur Ausbreitungsrichtung schwingen
Longitudinalwelle :: Welle, deren Teilchen längs der Ausbreitungsrichtung schwingen
Ultraschall :: Schall mit Frequenzen über 20 kHz
Infraschall :: Schall mit Frequenzen unter 16 Hz
Beugung :: Ausbreitung einer Welle in den Schattenraum hinter Kanten und Öffnungen
Brechung :: Richtungsänderung beim schrägen Übergang in einen Bereich mit anderer Ausbreitungsgeschwindigkeit
Interferenz :: Überlagerung von Wellen mit Verstärkung und Auslöschung
Gangunterschied :: Differenz der Wege von zwei Erregern zu einem Punkt
:::

:::merke Bedingungen für Interferenz
Gangunterschied gleich ganzes Vielfaches der Wellenlänge: Verstärkung. Gangunterschied gleich ungerades Vielfaches der halben Wellenlänge: Auslöschung. Beides gilt für Erreger, die im gleichen Takt schwingen.
:::

# Aufgaben
:::aufgabe Seilwelle | 1
Eine Seilwelle hat eine Wellenlänge von 0,60 m und eine Frequenz von 2,5 Hz. Berechne die Ausbreitungsgeschwindigkeit in m/s.
@zahl 1.5 0.01 m/s
@hilfe Wie weit kommt ein Berg während einer Schwingung? Wie viele Schwingungen gibt es je Sekunde?
@loesung
$v = \lambda\cdot f = 0{,}60\,\mathrm{m}\cdot 2{,}5\,\mathrm{Hz} = 1{,}5\,\mathrm{m/s}$
:::

:::aufgabe Welches Diagramm? | 1
In einem Diagramm liegen benachbarte Wellenberge 0,2 m auseinander. In einem zweiten Diagramm derselben Welle liegen benachbarte Berge 0,1 s auseinander. Welche Aussagen stimmen?
@wahl
[x] Das erste ist ein $y(s)$-Diagramm und zeigt die Wellenlänge.
[ ] Das zweite zeigt die ganze Welle zu einem Zeitpunkt.
[x] Die Frequenz beträgt 10 Hz.
[x] Die Welle breitet sich mit 2 m/s aus.
[ ] Jedes Teilchen der Welle bewegt sich mit 2 m/s in Ausbreitungsrichtung.
@hilfe Die Einheit auf der waagerechten Achse verrät die Art des Diagramms.
@loesung
Aus dem ersten Diagramm folgt $\lambda = 0{,}2$ m, aus dem zweiten $T = 0{,}1$ s. Dann ist $f = \frac{1}{0{,}1\,\mathrm{s}} = 10$ Hz und $v = 0{,}2\,\mathrm{m}\cdot 10\,\mathrm{Hz} = 2$ m/s.

Das zweite Diagramm zeigt ein einzelnes Teilchen im Lauf der Zeit. Mit 2 m/s wandert der Schwingungszustand. Die Teilchen selbst schwingen nur um ihre Ruhelage.
:::

:::aufgabe Echolot | 2
Ein Schiff sendet einen Schallimpuls zum Meeresboden und empfängt das Echo nach 0,40 s. Die Schallgeschwindigkeit im Wasser beträgt 1480 m/s. Berechne die Wassertiefe in m.
@zahl 296 1 m
@hilfe Welche Strecke hat der Schall in dieser Zeit insgesamt zurückgelegt?
@loesung
Der Schall läuft zum Boden und zurück. Die Tiefe ist die halbe Strecke:

$$s = \frac{v\cdot t}{2} = \frac{1480\,\mathrm{m/s}\cdot 0{,}40\,\mathrm{s}}{2} = 296\,\mathrm{m}$$
@fehler 592 m ist der gesamte Weg des Schalls, nicht die Tiefe.
:::

:::aufgabe Schall geht ins Wasser | 2
Ein Ton gelangt aus der Luft ins Wasser. Was geschieht?
@wahl
( ) Die Frequenz steigt, die Wellenlänge bleibt gleich.
(x) Die Frequenz bleibt gleich, die Wellenlänge wird größer.
( ) Die Frequenz bleibt gleich, die Wellenlänge wird kleiner.
( ) Frequenz und Wellenlänge bleiben gleich, nur die Geschwindigkeit ändert sich.
@hilfe Wer legt die Frequenz fest? Vergleiche dann die Schallgeschwindigkeiten.
@loesung
Die Frequenz legt der Erreger fest, sie bleibt gleich. Im Wasser ist der Schall gut viermal so schnell. Wegen $\lambda = \frac{v}{f}$ wird auch die Wellenlänge gut viermal so groß.
@fehler Bei $v = \lambda\cdot f$ kann sich $v$ nicht allein ändern. Mindestens eine Größe auf der rechten Seite muss mitgehen.
:::

:::aufgabe Punkt im Wellenbad | 2
Zwei Erreger tippen im gleichen Takt ins Wasser, die Wellenlänge beträgt 1,0 cm. Ein Punkt P ist 14,0 cm vom ersten und 17,5 cm vom zweiten Erreger entfernt. Was beobachtet man in P?
@wahl
( ) Verstärkung, weil beide Wellen dort ankommen
( ) Verstärkung, weil der Gangunterschied größer als eine Wellenlänge ist
(x) Auslöschung, weil der Gangunterschied 3,5 Wellenlängen beträgt
( ) Auslöschung, weil P unterschiedlich weit von den Erregern entfernt ist
@hilfe Berechne den Gangunterschied und teile ihn durch die Wellenlänge.
@loesung
$\Delta s = 17{,}5\,\mathrm{cm} - 14{,}0\,\mathrm{cm} = 3{,}5\,\mathrm{cm} = 3{,}5\,\lambda = 7\cdot\frac{\lambda}{2}$

Das ist ein ungerades Vielfaches der halben Wellenlänge, also trifft immer Berg auf Tal. Weil die Wellen verschieden weit gelaufen sind, unterscheiden sich ihre Amplituden etwas. Das Wasser ist in P deshalb fast, aber nicht vollkommen ruhig.
@fehler Verschieden lange Wege allein bedeuten noch keine Auslöschung. Bei 14,0 cm und 17,0 cm gäbe es Verstärkung.
:::

:::aufgabe Zwei Lautsprecher | 3
Zwei Lautsprecher geben im gleichen Takt denselben Ton ab. Du sitzt 4,00 m vom einen und 5,00 m vom anderen entfernt. Die Schallgeschwindigkeit beträgt 340 m/s. Berechne die **kleinste** Frequenz in Hz, bei der sich die Wellen an deinem Platz auslöschen.
@zahl 170 1 Hz
@hilfe Kleinste Frequenz bedeutet größte Wellenlänge. Welche Bedingung für den Gangunterschied liefert die größte Wellenlänge?
@loesung
Gangunterschied: $\Delta s = 1{,}00$ m. Auslöschung verlangt $\Delta s = (2k+1)\frac{\lambda}{2}$. Die größte Wellenlänge gehört zu $k = 0$:

$$\Delta s = \frac{\lambda}{2}\quad\Rightarrow\quad\lambda = 2\,\Delta s = 2{,}00\,\mathrm{m}$$

$$f = \frac{v}{\lambda} = \frac{340\,\mathrm{m/s}}{2{,}00\,\mathrm{m}} = 170\,\mathrm{Hz}$$

Im Zimmer hört man trotzdem noch etwas, weil Reflexionen an den Wänden dazukommen und die Amplituden nicht genau gleich sind.
@fehler Mit $\Delta s = \lambda$ erhält man 340 Hz. Bei dieser Frequenz verstärken sich die Wellen.
:::

:::aufgabe Welle addieren | 2
Zwei Wellen haben beide 3 cm Amplitude und 8 cm Wellenlänge. Die zweite ist gegen die erste um 4 cm verschoben. Beschreibe die resultierende Welle und begründe. Was ändert sich, wenn die zweite Welle nur 1 cm Amplitude hat?
@hilfe Welcher Teil einer Wellenlänge sind 4 cm?
@loesung
4 cm sind eine halbe Wellenlänge. An jedem Ort, an dem Welle 1 einen Berg hat, hat Welle 2 ein Tal und umgekehrt. Die Auslenkungen sind überall entgegengesetzt gleich, zum Beispiel $+3\,\mathrm{cm} + (-3\,\mathrm{cm}) = 0$. Die Wellen **löschen sich vollständig aus**.

Hat Welle 2 nur 1 cm Amplitude, bleibt am Berg $3\,\mathrm{cm} - 1\,\mathrm{cm} = 2$ cm übrig. Die resultierende Welle hat wieder 8 cm Wellenlänge und verläuft im Takt von Welle 1, aber mit nur **2 cm Amplitude**.
:::

:::aufgabe Bässe um die Ecke | 3
Von einem Konzert im Freien hörst du hinter einer Hausecke vor allem die Bässe, kaum die hohen Töne. Erkläre das. Berechne dazu die Wellenlängen für 50 Hz und 10 000 Hz bei 340 m/s.
@hilfe Wovon hängt es ab, wie stark eine Welle gebeugt wird?
@loesung
$$\lambda_{tief} = \frac{340\,\mathrm{m/s}}{50\,\mathrm{Hz}} = 6{,}8\,\mathrm{m}\qquad\lambda_{hoch} = \frac{340\,\mathrm{m/s}}{10\,000\,\mathrm{Hz}} = 0{,}034\,\mathrm{m} = 3{,}4\,\mathrm{cm}$$

Beugung ist stark, wenn Hindernisse nicht wesentlich größer als die Wellenlänge sind. Ein Haus ist etwa so groß wie die Wellenlänge des Basses. Dieser läuft deshalb deutlich um die Ecke in den Schallschatten. Gegen 3,4 cm ist das Haus riesig, der hohe Ton wird kaum gebeugt und breitet sich fast geradlinig aus.

Zusätzlich dämpfen Luft und Bewuchs hohe Töne stärker als tiefe, was den Eindruck auf größere Entfernung verstärkt.
@fehler „Bässe sind lauter“ erklärt nicht, warum sich das Klangbild beim Schritt um die Ecke verändert.
:::
