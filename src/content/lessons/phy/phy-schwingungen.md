---
id: phy-schwingungen
fach: phy
titel: Mechanische Schwingungen
kurz: Wie Pendel und Federn schwingen, wovon ihre Periodendauer abhängt und warum Resonanz gefährlich werden kann.
minuten: 45
folge: 30
tags: Amplitude, Auslenkung, Periodendauer, Frequenz, Fadenpendel, Federschwinger, Federkonstante, Dämpfung, Resonanz, Eigenfrequenz
quellen: lp-phy, openstax-phy
lehrplan: Klasse 10, Lernbereich 2: Mechanische Schwingungen und Wellen. Größen zur Beschreibung, Fadenpendel und Federschwinger, erzwungene Schwingung und Resonanz (verbindlich)
geprueft: 25.12.2026
---
# Hin und her in gleichem Takt
Eine Schaukel, eine Gitarrensaite, die Federung eines Autos, ein Hochhaus im Wind: Alle bewegen sich hin und her. Das Bemerkenswerte ist der Takt. Eine Schaukel braucht für eine kleine Bewegung fast genauso lange wie für eine größere. Diese Regelmäßigkeit machte das Pendel ab dem 17. Jahrhundert zum besten Zeitmesser seiner Zeit.

Am Ende kannst du …

- erklären, wie eine Schwingung entsteht und welche Energien dabei ineinander übergehen,
- Amplitude, Periodendauer und Frequenz aus einem $y(t)$-Diagramm ablesen,
- die Periodendauer von Fadenpendel und Federschwinger berechnen und sagen, wann die Formeln gelten,
- gedämpfte und ungedämpfte Schwingungen unterscheiden,
- Resonanz erklären und an der Resonanzkurve beschreiben.

# Wie eine Schwingung entsteht
Ein Körper, der frei zur Ruhe gekommen ist, befindet sich in der **Ruhelage** (Gleichgewichtslage). Lenkt man ihn aus und lässt ihn los, läuft immer das Gleiche ab:

1. **Rückstellkraft:** Sobald der Körper ausgelenkt ist, wirkt eine Kraft in Richtung Ruhelage. Bei der Feder ist es die Federkraft, beim Pendel eine Komponente der Gewichtskraft. Sie beschleunigt ihn zur Ruhelage hin.
2. **Trägheit:** In der Ruhelage ist die Rückstellkraft null. Der Körper hat aber gerade seine größte Geschwindigkeit und bewegt sich deshalb weiter.
3. **Umkehr:** Auf der anderen Seite wirkt die Rückstellkraft gegen die Bewegung und bremst ihn bis zum Stillstand. Dann beginnt alles von vorn.

:::merke Schwingung
Eine mechanische Schwingung ist eine zeitlich periodische Bewegung um eine Ruhelage. Sie braucht einen Körper mit träger Masse und eine Kraft, die ihn zur Ruhelage zurücktreibt.
:::

# Die Größen einer Schwingung

| Größe | Zeichen | Einheit | Bedeutung |
|---|---|---|---|
| Auslenkung | $y$ | m oder cm | momentane Entfernung von der Ruhelage, mit Vorzeichen |
| Amplitude | $y_{max}$ | m oder cm | größte Auslenkung |
| Periodendauer | $T$ | s | Zeit für eine vollständige Schwingung |
| Frequenz | $f$ | Hz (Hertz) | Zahl der Schwingungen je Sekunde |

Eine **vollständige** Schwingung umfasst Hinweg und Rückweg: Der Körper ist wieder am selben Ort und bewegt sich wieder in dieselbe Richtung.

Dauert eine Schwingung $T$, dann passen in eine Sekunde $\frac{1}{T}$ Schwingungen. Daraus folgt:

:::formel Frequenz und Periodendauer
$$f = \frac{1}{T} \qquad 1\,\mathrm{Hz} = \frac{1}{\mathrm{s}}$$

Für $n$ Schwingungen in der Zeit $t$ gilt $T = \frac{t}{n}$ und $f = \frac{n}{t}$. Gilt für jede periodische Bewegung.
:::

## Das y(t)-Diagramm lesen
Trägt man die Auslenkung über der Zeit auf, ergibt sich bei Feder und Pendel eine Sinuskurve. So liest du sie:

- **Amplitude:** Abstand vom Nulldurchgang bis zum höchsten Punkt, **nicht** vom tiefsten bis zum höchsten.
- **Periodendauer:** Abstand zweier benachbarter Hochpunkte auf der Zeitachse.
- **Nulldurchgang:** Die Kurve ist am steilsten, der Körper ist am schnellsten.
- **Hoch- und Tiefpunkt:** Die Kurve ist waagerecht, der Körper steht für einen Augenblick still.

:::fehler Halbe Periode abgelesen
Zwischen zwei aufeinanderfolgenden Nulldurchgängen liegt nur $\frac{T}{2}$. Beim ersten Durchgang läuft der Körper zum Beispiel nach oben, beim zweiten nach unten. Erst der übernächste beendet die Periode. Und: Das Diagramm zeigt nicht die Bahn des Körpers, sondern seinen Ort im Lauf der Zeit.
:::

:::vertiefung Die Kurve als Gleichung
Beginnt die Zeitmessung beim Nulldurchgang nach oben, gilt für die ungedämpfte Schwingung $y(t) = y_{max}\cdot\sin\left(\frac{2\pi}{T}\cdot t\right)$, mit dem Taschenrechner im Bogenmaß. Nach $t = T$ steht im Sinus $2\pi$, also genau eine volle Periode der [Sinusfunktion](#/lektion/mat-sinus). Startet man wie im Modell unten bei der größten Auslenkung, beschreibt der Kosinus die Kurve.
:::

# Energie: ständig umgewandelt
Beim Fadenpendel ist im **Umkehrpunkt** alle Energie potenzielle Energie, denn der Körper hängt am höchsten und steht still. In der **Ruhelage** ist sie vollständig in kinetische Energie umgewandelt. Dazwischen treten beide auf, ihre Summe bleibt gleich:

$$E_{pot} + E_{kin} = \text{konstant}$$

Beim waagerechten Federschwinger spielt die Spannenergie der Feder die Rolle der potenziellen Energie. Beim senkrecht hängenden treten Spannenergie, potenzielle und kinetische Energie auf.

:::beispiel Geschwindigkeit in der Ruhelage
Ein Pendelkörper wird um $h = 5{,}0$ cm angehoben und losgelassen. Wie schnell ist er in der Ruhelage?

Ohne Reibung gilt $m\,g\,h = \frac{1}{2}\,m\,v^2$. Die Masse kürzt sich:

$$v = \sqrt{2\,g\,h} = \sqrt{2\cdot 9{,}81\,\mathrm{m/s^2}\cdot 0{,}050\,\mathrm{m}} \approx 0{,}99\,\mathrm{m/s}$$
:::

## Gedämpft und ungedämpft
Bei einer **ungedämpften** Schwingung bleibt die Amplitude gleich. Das ist ein Idealfall, oder es wird ständig Energie nachgeliefert wie bei der Pendeluhr durch das sinkende Gewicht.

Bei einer **gedämpften** Schwingung wird die Amplitude von Periode zu Periode kleiner. Luftwiderstand und Reibung wandeln mechanische Energie in thermische Energie um. Die Energie verschwindet nicht, sie steckt danach in der etwas wärmeren Umgebung. Bei schwacher Dämpfung bleibt die Periodendauer dabei fast unverändert.

:::alltag Dämpfung, die man haben will
Ohne **Stoßdämpfer** würde ein Auto nach jeder Bodenwelle weiterwippen, und die Räder verlören zeitweise den Kontakt zur Straße. Im Dämpfer wird ein Kolben durch Öl gedrückt, die Schwingungsenergie wird zu thermischer Energie. Die Federgabel eines Mountainbikes arbeitet nach demselben Prinzip.
:::

# Das Fadenpendel
Ein **Fadenpendel** besteht aus einem kleinen, schweren Körper an einem langen, leichten Faden. Wovon könnte die Periodendauer abhängen? In Frage kommen Masse, Auslenkung und Länge. Man untersucht sie nacheinander und hält die anderen Größen jeweils fest. Das Ergebnis:

- **Masse:** kein Einfluss. Ein schwererer Körper wird stärker zurückgetrieben, ist aber auch träger. Beides gleicht sich aus wie beim freien Fall.
- **Auslenkung:** bei kleinen Winkeln fast kein Einfluss. Der Weg ist länger, dafür ist der Körper schneller.
- **Länge:** Ein viermal so langes Pendel braucht doppelt so lange. Also gilt $T^2\sim l$ oder $T\sim\sqrt{l}$.

:::formel Periodendauer des Fadenpendels
$$T = 2\pi\sqrt{\frac{l}{g}}$$

- $l$: Pendellänge vom Aufhängepunkt bis zum **Schwerpunkt** des Körpers in m
- $g$: Fallbeschleunigung am Ort, bei uns $9{,}81\,\mathrm{m/s^2}$

Gilt für kleine Auslenkwinkel (bis etwa 10°), einen Faden mit vernachlässigbarer Masse, einen Körper, der klein gegen die Fadenlänge ist, und schwache Dämpfung.
:::

:::beispiel Sekundenpendel
Wie lang muss ein Pendel sein, das für eine Halbschwingung genau 1 s braucht, also $T = 2{,}0$ s hat?

Zuerst quadrieren, damit die Wurzel verschwindet: $T^2 = 4\pi^2\cdot\frac{l}{g}$. Dann nach $l$ auflösen:

$$l = \frac{g\,T^2}{4\pi^2} = \frac{9{,}81\,\mathrm{m/s^2}\cdot(2{,}0\,\mathrm{s})^2}{4\pi^2} \approx 0{,}994\,\mathrm{m}$$

Fast genau ein Meter, ein guter Merkwert.
:::

# Der Federschwinger
Ein **Federschwinger** ist ein Körper an einer elastischen Feder. Für die Feder gilt das Hooke’sche Gesetz: $F = D\cdot s$. Die **Federkonstante** $D$ gibt an, wie viel Newton man je Meter Verlängerung braucht. Eine große Federkonstante bedeutet eine harte Feder.

Hier hängt die Periodendauer sehr wohl von der Masse ab. Mehr Masse bedeutet mehr Trägheit, die Rückstellkraft der Feder wächst aber nicht mit. Der Körper kommt langsamer voran. Eine härtere Feder treibt stärker zurück und verkürzt die Periode.

:::formel Periodendauer des Federschwingers
$$T = 2\pi\sqrt{\frac{m}{D}}$$

- $m$: Masse des schwingenden Körpers in kg
- $D$: Federkonstante in N/m

Gilt, solange das Hooke’sche Gesetz erfüllt ist, die Masse der Feder gegen $m$ vernachlässigbar ist und die Dämpfung schwach ist. $g$ kommt nicht vor: Der Schwinger hätte auf dem Mond dieselbe Periodendauer.
:::

:::beispiel Einheitenkontrolle und Rechnung
Mit $m = 0{,}50$ kg und $D = 20$ N/m:

$$T = 2\pi\sqrt{\frac{0{,}50\,\mathrm{kg}}{20\,\mathrm{N/m}}} \approx 0{,}99\,\mathrm{s}$$

Einheit: $\frac{\mathrm{kg}}{\mathrm{N/m}} = \frac{\mathrm{kg\cdot m}}{\mathrm{kg\cdot m/s^2}} = \mathrm{s^2}$. Die Wurzel daraus ist eine Sekunde, das passt.
:::

Prüfe die Zusammenhänge am Modell. Schreibe zu jeder Frage **zuerst** deine Vermutung auf:

1. Fadenpendel: Stelle $l = 0{,}5$ m und danach $l = 2$ m ein. Wie verhalten sich die Periodendauern?
2. Fadenpendel: Ändert die Amplitude die angezeigte Periodendauer?
3. Federschwinger mit $D = 20$ N/m: Vergleiche $m = 0{,}5$ kg mit $m = 2$ kg.
4. Erhöhe die Dämpfung. Was passiert mit der Kurve und was mit den gestrichelten Linien, die sie begrenzen?

::vis schwingung

**Auswertung:** Aus 1,42 s werden 2,84 s, also bei vierfacher Länge das Doppelte. Die Amplitude hat im Modell keinen Einfluss, weil es mit der Formel für kleine Winkel rechnet. In Wirklichkeit dauert eine Schwingung mit 20° Auslenkung schon knapp 1 % länger. Beim Federschwinger wird aus 0,99 s bei vierfacher Masse 1,99 s. Mit Dämpfung läuft die Kurve zwischen zwei Begrenzungslinien, die sich der Zeitachse nähern.

:::aufklappen Woher die Pendelformel kommt
**Schritt 1: Rückstellkraft.** Wie am Hang zerlegt man die Gewichtskraft. Beim Auslenkwinkel $\varphi$ zeigt die Komponente $F = m\,g\,\sin\varphi$ längs der Bahn zur Ruhelage. Die andere Komponente spannt nur den Faden.

**Schritt 2: Kleine Winkel.** Für die Auslenkung $y$ längs des Bogens gilt im Bogenmaß $\varphi = \frac{y}{l}$. Bei kleinen Winkeln ist $\sin\varphi\approx\varphi$, bei 10° beträgt der Unterschied nur 0,5 %. Damit wird

$$F \approx \frac{m\,g}{l}\cdot y$$

**Schritt 3: Vergleich mit der Feder.** Die Rückstellkraft ist proportional zur Auslenkung, genau wie bei der Feder mit $F = D\cdot y$. Das Pendel verhält sich also wie ein Federschwinger mit $D = \frac{m\,g}{l}$.

**Schritt 4: Einsetzen.**

$$T = 2\pi\sqrt{\frac{m}{D}} = 2\pi\sqrt{\frac{m\cdot l}{m\,g}} = 2\pi\sqrt{\frac{l}{g}}$$

Jetzt sieht man, warum die Masse herausfällt und warum die Formel nur für kleine Winkel gilt.
:::

# Eigenschwingung, erzwungene Schwingung, Resonanz
Lenkt man einen Schwinger einmal aus und überlässt ihn sich selbst, führt er eine **Eigenschwingung** aus. Ihre Frequenz, die **Eigenfrequenz** $f_0$, ist durch seinen Bau festgelegt, bei der Feder also durch $m$ und $D$.

Wirkt dagegen von außen dauernd eine periodische Kraft, entsteht eine **erzwungene Schwingung**. Der Schwinger übernimmt nach kurzer Zeit die Frequenz $f$ des Erregers. Seine Amplitude hängt davon ab, wie $f$ zu $f_0$ passt.

Auf der Schaukel kennst du das: Schiebt jemand in genau dem Takt an, in dem du schwingst, wächst die Amplitude mit jedem Stoß. Jeder Stoß wirkt in Bewegungsrichtung und führt Energie zu. Schiebt jemand in einem anderen Takt, wirkt ein Teil der Stöße gegen die Bewegung.

:::merke Resonanz
Stimmt die Erregerfrequenz (nahezu) mit der Eigenfrequenz überein, wird die Amplitude einer erzwungenen Schwingung besonders groß. Je schwächer die Dämpfung, desto höher und schmaler ist die Resonanzkurve.
:::

Im Modell bewegt sich die Aufhängung einer Feder auf und ab. Die Eigenfrequenz ist 1 Hz. Schiebe die Anregungsfrequenz langsam von 0,2 Hz bis 2 Hz und beobachte den Körper im Vergleich zur Aufhängung. Wiederhole das mit größerer Dämpfung.

::vis resonanz

**Auswertung:**

- **Weit unter 1 Hz:** Der Körper folgt der Aufhängung, die Verstärkung ist etwa 1.
- **Bei 1 Hz:** Beim kleinsten Dämpfungswert wird die Amplitude fast 9-mal so groß wie die Anregung.
- **Weit über 1 Hz:** Der träge Körper kommt nicht mit. Er schwingt schwach und gegenläufig.
- **Mehr Dämpfung:** Die Kurve wird flach und breit. Der Höchstwert liegt dann etwas unterhalb der Eigenfrequenz.

## Gefahren und Nutzen
Maschinen, die mit einer bestimmten Drehzahl laufen, regen ihr Gehäuse im selben Takt an. Trifft die Drehzahl eine Eigenfrequenz, wackelt eine Waschmaschine beim Anlaufen für einen Moment heftig. An Brücken, Türmen und Flugzeugteilen können solche Schwingungen Schäden verursachen. Gegenmaßnahmen sind:

- **Eigenfrequenz verschieben**, etwa durch mehr Masse oder steifere Bauteile,
- **dämpfen**, zum Beispiel mit Stoßdämpfern oder einem schweren Pendel im Hochhaus (Schwingungstilger),
- **Anregung vermeiden**: Marschierende Gruppen gehen auf Brücken ohne Gleichschritt.

Erwünscht ist Resonanz bei Musikinstrumenten. Der Körper einer Gitarre und die Luft darin schwingen mit und machen den leisen Ton der Saite hörbar.

:::info Die Brücke von Tacoma
Der Einsturz der Tacoma-Narrows-Brücke 1940 wird oft als Beispiel für Resonanz gezeigt. Das trifft es nicht genau. Der Wind wehte gleichmäßig und nicht im Takt der Brücke. Die sich verdrehende Fahrbahn lenkte die Strömung so ab, dass diese die Drehung weiter antrieb. Fachleute nennen das selbsterregte Schwingung oder Flattern.
:::

# Das Wichtigste
:::begriffe
Ruhelage :: Ort, an dem auf den Schwinger keine rücktreibende Kraft wirkt
Auslenkung :: momentane Entfernung von der Ruhelage
Amplitude :: größte Auslenkung aus der Ruhelage
Periodendauer :: Zeit für eine vollständige Schwingung
Frequenz :: Anzahl der Schwingungen je Sekunde, Einheit Hertz
Rückstellkraft :: Kraft, die den ausgelenkten Körper zur Ruhelage treibt
Gedämpfte Schwingung :: Schwingung mit abnehmender Amplitude, weil mechanische Energie in thermische umgewandelt wird
Eigenfrequenz :: Frequenz, mit der ein Schwinger ohne äußere Anregung schwingt
Erzwungene Schwingung :: Schwingung mit der Frequenz eines äußeren Erregers
Resonanz :: besonders große Amplitude, wenn Erreger- und Eigenfrequenz übereinstimmen
:::

:::merke Wovon T abhängt
Fadenpendel: nur von Länge und Fallbeschleunigung, nicht von der Masse. Federschwinger: nur von Masse und Federkonstante, nicht von der Fallbeschleunigung. Bei beiden hat die Amplitude im Gültigkeitsbereich keinen Einfluss.
:::

# Aufgaben
:::aufgabe Abzählen | 1
Ein Schwinger führt in 18 s genau 12 vollständige Schwingungen aus. Berechne die Periodendauer in s.
@zahl 1.5 0.01 s
@hilfe Wie lange dauert eine einzige Schwingung, wenn zwölf davon 18 s dauern?
@loesung
$T = \frac{t}{n} = \frac{18\,\mathrm{s}}{12} = 1{,}5\,\mathrm{s}$. Die Frequenz ist $f = \frac{1}{T} \approx 0{,}67$ Hz.
@fehler $12 : 18 = 0{,}67$ ist die Frequenz in Hertz, nicht die Periodendauer.
:::

:::aufgabe Diagramm auswerten | 2
In einem $y(t)$-Diagramm liest du ab: Nulldurchgänge bei 0 s, 0,4 s, 0,8 s und 1,2 s. Der höchste Wert ist +4 cm, der tiefste −4 cm. Welche Angaben stimmen?
@wahl
[ ] Die Periodendauer beträgt 0,4 s.
[x] Die Frequenz beträgt 1,25 Hz.
[ ] Die Amplitude beträgt 8 cm.
[x] Bei 0,4 s hat der Körper seine größte Geschwindigkeit.
[x] Bei 0,2 s steht der Körper für einen Augenblick still.
@hilfe Skizziere die Kurve. Wie viele Nulldurchgänge gehören zu einer vollen Schwingung?
@loesung
Zwischen benachbarten Nulldurchgängen liegt eine halbe Periode. Also ist $T = 0{,}8$ s und $f = \frac{1}{0{,}8\,\mathrm{s}} = 1{,}25$ Hz. Die Amplitude zählt von der Ruhelage aus: 4 cm.

Im Nulldurchgang ist die gesamte Schwingungsenergie kinetisch, der Körper ist am schnellsten. In der Mitte zwischen zwei Nulldurchgängen, bei 0,2 s, liegt der Umkehrpunkt.
:::

:::aufgabe Pendel berechnen | 1
Berechne die Periodendauer eines Fadenpendels mit 80 cm Länge in s.
@zahl 1.79 0.02 s
@hilfe Setze die Länge in Meter ein.
@loesung
$$T = 2\pi\sqrt{\frac{l}{g}} = 2\pi\sqrt{\frac{0{,}80\,\mathrm{m}}{9{,}81\,\mathrm{m/s^2}}} \approx 1{,}79\,\mathrm{s}$$
@fehler Mit $l = 80$ erhält man 17,9 s. So langsam schwingt kein Pendel, das auf einen Tisch passt.
:::

:::aufgabe Periodendauer verlängern | 2
Mit welchen Änderungen wird die Periodendauer eines Fadenpendels bei kleinen Auslenkungen größer?
@wahl
[x] Der Faden wird verlängert.
[ ] Ein schwererer Pendelkörper gleicher Größe wird angehängt.
[x] Das Pendel wird auf den Mond gebracht.
[ ] Die Amplitude wird von 2° auf 4° vergrößert.
[ ] Das Pendel wird kräftiger angestoßen.
@hilfe Welche Größen stehen in der Formel?
@loesung
In $T = 2\pi\sqrt{\frac{l}{g}}$ stehen nur $l$ und $g$. Größeres $l$ oder kleineres $g$ vergrößern $T$. Auf dem Mond ist $g$ mit $1{,}62\,\mathrm{m/s^2}$ etwa sechsmal kleiner. Kräftiger anstoßen vergrößert nur die Amplitude, und die ist bei kleinen Winkeln ohne Einfluss.
:::

:::aufgabe Federkonstante bestimmen | 2
Ein Körper der Masse 250 g schwingt an einer Feder mit der Periodendauer 0,70 s. Berechne die Federkonstante in N/m.
@zahl 20.1 0.3 N/m
@hilfe Quadriere die Formel zuerst, dann lässt sie sich leicht nach $D$ umstellen.
@loesung
$T^2 = 4\pi^2\cdot\frac{m}{D}$. Mit $D$ multiplizieren und durch $T^2$ teilen:

$$D = \frac{4\pi^2\,m}{T^2} = \frac{4\pi^2\cdot 0{,}250\,\mathrm{kg}}{(0{,}70\,\mathrm{s})^2} \approx 20{,}1\,\mathrm{N/m}$$
@fehler Vergessen, $T$ zu quadrieren. Dann erhält man 14,1, und die Einheit stimmt nicht.
:::

:::aufgabe Bodenwellen | 2
Eine Betonstraße hat alle 10 m eine Fuge. Die Karosserie eines Autos hat eine Eigenfrequenz von 1,5 Hz. Bei welcher Geschwindigkeit in km/h gerät das Auto in Resonanz?
@zahl 54 0.5 km/h
@hilfe Wie viel Zeit darf zwischen zwei Fugen vergehen, damit die Stöße im Takt der Eigenschwingung kommen?
@loesung
Resonanz tritt auf, wenn die Stöße mit der Eigenfrequenz kommen, also 1,5-mal je Sekunde. In einer Sekunde muss das Auto daher $1{,}5\cdot 10\,\mathrm{m} = 15$ m fahren.

$v = 15\,\mathrm{m/s} = 54\,\mathrm{km/h}$

Schon etwas schneller oder langsamer wird die Fahrt ruhiger. Intakte Stoßdämpfer halten die Amplitude auch bei 54 km/h klein.
@fehler 15 anzugeben. Das ist die Geschwindigkeit in m/s.
:::

:::aufgabe Defekter Stoßdämpfer | 2
Drückt man ein Auto über einem Rad nach unten und lässt los, federt es bei intaktem Dämpfer einmal zurück und steht dann still. Bei defektem Dämpfer wippt es mehrmals. Beschreibe die $y(t)$-Diagramme beider Fälle und erkläre den Unterschied mit Energieumwandlungen.
@hilfe Wohin geht die Spannenergie der zusammengedrückten Feder in beiden Fällen?
@loesung
**Diagramme:** Beide beginnen bei der gleichen Auslenkung nach unten. Beim defekten Dämpfer folgt eine Sinuskurve, deren Amplitude nur langsam abnimmt. Beim intakten geht die Kurve nach höchstens einem kleinen Überschwingen in die Nulllinie über.

**Energie:** Die zusammengedrückte Feder enthält Spannenergie. Beim Loslassen wird sie in kinetische Energie umgewandelt. Beim defekten Dämpfer wird diese fast vollständig wieder zu Spannenergie, die Schwingung geht weiter. Der intakte Dämpfer wandelt durch die Reibung im Öl fast die ganze mechanische Energie schon in der ersten Periode in thermische Energie um. Danach fehlt die Energie für eine weitere Auslenkung.
:::

:::aufgabe Pendeluhr im Sommer | 3
Eine Pendeluhr hat ein Pendel mit $T = 2{,}000$ s, die Pendellänge beträgt 0,9940 m. Im Sommer dehnt sich die Pendelstange um 0,2 mm aus. Geht die Uhr vor oder nach, und um wie viele Sekunden am Tag etwa? Begründe.
@hilfe Berechne das Verhältnis der Periodendauern. Dabei kürzen sich $2\pi$ und $g$. Ein Tag hat 86 400 s.
@loesung
Eine größere Länge bedeutet eine größere Periodendauer. Die Uhr zählt je Schwingung aber weiter 2 s, sie zählt am Tag also zu wenige Schwingungen und **geht nach**.

Verhältnis der Periodendauern:

$$\frac{T_{Sommer}}{T} = \sqrt{\frac{l_{Sommer}}{l}} = \sqrt{\frac{0{,}9942\,\mathrm{m}}{0{,}9940\,\mathrm{m}}} \approx 1{,}0001$$

Jede Schwingung dauert rund 0,01 % länger. Am Tag fehlen der Uhr $86\,400\,\mathrm{s}\cdot 0{,}0001 \approx 9$ s.

Gute Pendeluhren gleichen das aus, etwa mit Pendelstangen aus Materialien, die sich kaum ausdehnen.
@fehler Aus der längeren Periode zu schließen, dass die Uhr vorgeht. Langsamere Schwingungen bedeuten eine langsamere Anzeige.
:::
