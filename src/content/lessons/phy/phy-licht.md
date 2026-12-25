---
id: phy-licht
fach: phy
titel: Licht als Strahl und Welle
kurz: Wie Licht gebrochen und zerlegt wird, warum es sich auslöschen kann und was jenseits des Sichtbaren liegt.
minuten: 55
folge: 70
tags: Brechungsgesetz, Totalreflexion, Grenzwinkel, Lichtleiter, Dispersion, Spektrum, Doppelspalt, Gitter, Interferenz, Wellenlänge, elektromagnetisches Spektrum, Infrarot, Röntgenstrahlung
quellen: lp-phy, openstax-phy
lehrplan: Klasse 10, Lernbereich 4: Licht als Strahl und Welle. Brechungsgesetz, Totalreflexion, Dispersion, Interferenz an Doppelspalt und Gitter, elektromagnetisches Spektrum (verbindlich)
geprueft: 25.12.2026
---
# Zwei Modelle für dasselbe Licht
Ein Strohhalm im Wasserglas sieht geknickt aus. Eine Seifenblase schillert bunt, obwohl Seifenwasser farblos ist. Beides macht das Licht, doch man braucht zwei verschiedene Modelle, um es zu erklären.

- Im **Strahlenmodell** zeichnet man Licht als gerade Linien. Das reicht für Schatten, Spiegel, Linsen und den Strohhalm.
- Im **Wellenmodell** hat Licht eine Wellenlänge und kann sich überlagern. Nur so versteht man die Farben der Seifenblase.

Ein Modell ist kein Abbild der Wirklichkeit. Man wählt es danach, welche Frage es beantwortet.

Am Ende kannst du …

- Brechungswinkel und Grenzwinkel der Totalreflexion berechnen,
- erklären, wie Lichtleiter und Prisma funktionieren,
- die Interferenz am Doppelspalt und am Gitter herleiten,
- die Wellenlänge von Laserlicht aus einem Versuch bestimmen,
- die Bereiche des elektromagnetischen Spektrums ordnen und Anwendungen nennen.

# Brechung: Licht wechselt den Stoff
Trifft Licht schräg auf eine Wasseroberfläche, wird ein Teil reflektiert. Der andere Teil dringt ein und ändert dabei seine Richtung. Das ist die **Brechung**. Gemessen werden die Winkel immer zum **Lot**, der gedachten Senkrechten auf der Grenzfläche:

- **Einfallswinkel** $\alpha$: zwischen einfallendem Strahl und Lot
- **Brechungswinkel** $\beta$: zwischen gebrochenem Strahl und Lot

Die Ursache ist die Lichtgeschwindigkeit. Im Vakuum beträgt sie rund $3{,}00\cdot 10^8$ m/s, in Luft fast ebenso viel. In anderen Stoffen ist Licht langsamer. Wo es langsamer ist, nennt man den Stoff **optisch dichter**.

| Stoff | Lichtgeschwindigkeit | Brechzahl $n = \frac{c_{Vakuum}}{c_{Stoff}}$ |
|---|---|---|
| Luft | $3{,}00\cdot 10^8$ m/s | 1,00 |
| Wasser | $2{,}26\cdot 10^8$ m/s | 1,33 |
| Glas (je nach Sorte) | etwa $2{,}0\cdot 10^8$ m/s | etwa 1,5 |
| Diamant | $1{,}24\cdot 10^8$ m/s | 2,42 |

## Herleitung des Brechungsgesetzes
Hier hilft das Wellenmodell. Eine gerade Wellenfront läuft schräg auf die Grenze zu.

**Schritt 1: Zwei Randpunkte.** Das linke Ende der Front erreicht die Grenze im Punkt A. Das rechte Ende hat noch ein Stück vor sich und kommt erst nach der Zeit $t$ in Punkt B auf der Grenze an.

**Schritt 2: Zwei Wege in derselben Zeit.** Das rechte Ende legt im ersten Stoff den Weg $c_1\cdot t$ zurück. Das linke Ende läuft währenddessen schon im zweiten Stoff und schafft dort nur $c_2\cdot t$.

**Schritt 3: Zwei rechtwinklige Dreiecke.** Wellenfront und Ausbreitungsrichtung stehen senkrecht aufeinander. Alte und neue Wellenfront bilden deshalb mit der Strecke AB je ein rechtwinkliges Dreieck. AB ist in beiden die Hypotenuse. Der Winkel zwischen Wellenfront und Grenze ist gleich dem Winkel zwischen Strahl und Lot, weil beide Schenkel um 90° gedreht sind. Die zurückgelegten Wege liegen diesen Winkeln gegenüber:

$$\sin\alpha = \frac{c_1\cdot t}{\overline{AB}}\qquad\sin\beta = \frac{c_2\cdot t}{\overline{AB}}$$

**Schritt 4: Dividieren.** $t$ und $\overline{AB}$ sind in beiden Gleichungen gleich und kürzen sich:

$$\frac{\sin\alpha}{\sin\beta} = \frac{c_1}{c_2}$$

:::formel Brechungsgesetz
$$\frac{\sin\alpha}{\sin\beta} = \frac{c_1}{c_2} = \frac{n_2}{n_1}$$

- $\alpha$: Einfallswinkel, $\beta$: Brechungswinkel, beide zum **Lot** gemessen
- $c_1, c_2$: Lichtgeschwindigkeit im ersten und zweiten Stoff
- $n_1, n_2$: Brechzahlen der Stoffe

Gilt für einfarbiges Licht an der ebenen Grenze zweier durchsichtiger, einheitlicher Stoffe, solange ein gebrochener Strahl existiert.
:::

Daraus folgt eine einfache Regel: Beim Übergang in den optisch dichteren Stoff wird der Strahl **zum Lot hin** gebrochen, beim Übergang in den dünneren **vom Lot weg**. Senkrecht einfallendes Licht geht geradeaus weiter.

:::beispiel Von Luft in Glas
Licht fällt unter 40° auf Glas mit $n = 1{,}5$. Nach $\sin\beta$ umstellen:

$$\sin\beta = \sin\alpha\cdot\frac{n_1}{n_2} = \frac{\sin 40°}{1{,}5} \approx 0{,}4285\quad\Rightarrow\quad\beta \approx 25{,}4°$$

Der Winkel ist kleiner geworden, der Strahl wurde also zum Lot hin gebrochen. Das passt, denn Glas ist optisch dichter.
:::

# Totalreflexion und Lichtleiter
Jetzt läuft das Licht umgekehrt, vom optisch dichteren in den dünneren Stoff. Der Brechungswinkel ist dann **größer** als der Einfallswinkel. Vergrößert man $\alpha$, erreicht $\beta$ irgendwann 90°: Der gebrochene Strahl liefe genau an der Grenzfläche entlang. Der zugehörige Einfallswinkel heißt **Grenzwinkel** $\alpha_G$. Für noch größere Winkel gibt es keinen gebrochenen Strahl mehr. Alles Licht wird reflektiert, das ist die **Totalreflexion**.

**Herleitung:** Setze im Brechungsgesetz $\beta = 90°$ ein. Wegen $\sin 90° = 1$ bleibt

$$\sin\alpha_G = \frac{c_1}{c_2}$$

:::formel Grenzwinkel der Totalreflexion
$$\sin\alpha_G = \frac{c_1}{c_2} = \frac{n_2}{n_1}$$

Totalreflexion tritt auf, wenn **beide** Bedingungen erfüllt sind:

- Das Licht kommt aus dem optisch dichteren Stoff ($c_1 < c_2$, also $n_1 > n_2$).
- Der Einfallswinkel ist größer als $\alpha_G$.
:::

Untersuche beide Richtungen im Modell:

1. Oben Luft, unten Glas: Vergrößere den Winkel bis 89°. Verschwindet der gebrochene Strahl jemals?
2. Oben Glas, unten Luft: Ab welchem Winkel wird alles Licht reflektiert?
3. Lass oben Glas stehen und wähle unten Wasser. Wird der Grenzwinkel größer oder kleiner?

::vis brechung

**Auswertung:** Von Luft in Glas gibt es bei jedem Winkel einen gebrochenen Strahl. Von Glas in Luft liegt der Grenzwinkel bei 41,8°. An der Grenze zu Wasser steigt er auf 62,5°, weil sich die beiden Stoffe weniger unterscheiden. Schon unterhalb des Grenzwinkels wird immer ein Teil des Lichts reflektiert.

:::alltag Lichtleitkabel
Eine Glasfaser besteht aus einem Kern und einem Mantel aus etwas optisch dünnerem Glas. Trifft Licht im Kern sehr flach auf den Mantel, ist der Einfallswinkel zum Lot groß, und es wird total reflektiert. So folgt es der Faser auch durch sanfte Kurven über viele Kilometer. Durch Lichtleiter laufen Daten im Internet, und mit ihnen blicken Ärztinnen und Ärzte beim Endoskop in den Körper.
:::

# Dispersion: Weißes Licht wird bunt
Fällt ein schmales Bündel weißes Licht auf ein Prisma, entsteht dahinter ein farbiges Band: Rot, Orange, Gelb, Grün, Blau, Violett. Weißes Licht ist also ein **Gemisch aus Farben**, das Prisma trennt sie nur.

Der Grund: In Glas hängt die Lichtgeschwindigkeit von der Farbe ab. Violettes Licht ist etwas langsamer als rotes und wird deshalb **stärker gebrochen**. Diese Abhängigkeit heißt **Dispersion**.

:::merke Dispersion
Die Lichtgeschwindigkeit in einem Stoff hängt von der Farbe ab. Ein Prisma bricht violettes Licht am stärksten und rotes am schwächsten.
:::

Das Spektrum der Sonne enthält alle sichtbaren Farben, dazu feine dunkle Linien. Was sie über die Sonne verraten, zeigt die Lektion [Sterne erforschen](#/lektion/phy-sterne).

:::alltag Regenbogen
In Regentropfen wird Sonnenlicht beim Eintreten gebrochen, an der Rückseite reflektiert und beim Austreten noch einmal gebrochen. Durch die Dispersion verlassen die Farben den Tropfen unter etwas verschiedenen Winkeln. Du siehst einen Regenbogen deshalb nur, wenn die Sonne in deinem Rücken steht.
:::

## Wo das Strahlenmodell endet
Das Strahlenmodell beschreibt, wohin gebrochenes Licht läuft. Es sagt aber nicht, **was** Farben unterscheidet. Und bei sehr engen Öffnungen versagt es ganz: Macht man einen Spalt immer schmaler, müsste der Lichtfleck dahinter immer schmaler werden. In Wirklichkeit wird er ab einer gewissen Grenze **breiter**. Das Licht dringt in den Schattenraum ein, wie Wasserwellen hinter einer engen Hafeneinfahrt. Das ist **Beugung**, eine Eigenschaft von Wellen.

# Licht als Welle
Überträgt man die Kenntnisse über [mechanische Wellen](#/lektion/phy-wellen) auf Licht, passt vieles zusammen: Reflexion, Brechung, Beugung und Interferenz treten bei beiden auf. Auch die Grundgleichung gilt:

:::formel Ausbreitung des Lichts
$$c = \lambda\cdot f$$

- $c$: Lichtgeschwindigkeit, im Vakuum und näherungsweise in Luft $3{,}00\cdot 10^8$ m/s
- $\lambda$: Wellenlänge, bei sichtbarem Licht etwa 380 nm (violett) bis 780 nm (rot)
- $f$: Frequenz in Hz

Gilt in jedem einheitlichen Stoff mit der dort geltenden Geschwindigkeit. Beim Übergang in einen anderen Stoff bleibt $f$ gleich, $c$ und $\lambda$ ändern sich.
:::

:::beispiel Frequenz von rotem Laserlicht
Mit $\lambda = 633\,\mathrm{nm} = 633\cdot 10^{-9}$ m:

$$f = \frac{c}{\lambda} = \frac{3{,}00\cdot 10^8\,\mathrm{m/s}}{633\cdot 10^{-9}\,\mathrm{m}} \approx 4{,}74\cdot 10^{14}\,\mathrm{Hz}$$

Das sind 474 Billionen Schwingungen je Sekunde.
:::

Ein wichtiger Unterschied bleibt: Licht braucht keinen Stoff. Es breitet sich auch im Vakuum aus.

# Interferenz am Doppelspalt
Fällt Laserlicht auf zwei sehr enge, dicht benachbarte Spalte, erwartet man im Strahlenmodell zwei helle Streifen. Auf dem Schirm erscheinen aber **viele** helle und dunkle Streifen. Thomas Young wies um 1801 auf ähnliche Weise nach, dass Licht Welleneigenschaften hat.

Es ist dasselbe Muster wie bei zwei Kreiswellen im Wasser. Durch Beugung wird jeder Spalt zum Ausgangspunkt einer neuen Welle. Beide schwingen im gleichen Takt, denn sie stammen von derselben Lichtwelle. Hell ist es, wo der **Gangunterschied** ein ganzzahliges Vielfaches der Wellenlänge ist.

## Herleitung der Bestimmungsgleichungen
Bezeichnungen: Der Abstand der Spaltmitten ist $b$, der Abstand zum Schirm ist $e$. Das $k$-te helle Maximum liegt in der Entfernung $s_k$ von der Mitte. Von der Mitte des Doppelspalts aus sieht man es unter dem Winkel $\alpha_k$ zur Geradeaus-Richtung.

**Schritt 1: Fast parallele Strahlen.** Der Schirm ist Meter entfernt, die Spalte liegen Bruchteile eines Millimeters auseinander. Die beiden Lichtwege zu einem Punkt des Schirms sind deshalb praktisch parallel.

**Schritt 2: Der Gangunterschied.** Fälle vom oberen Spalt das Lot auf den Weg des unteren. Es entsteht ein kleines rechtwinkliges Dreieck mit der Hypotenuse $b$. Der Winkel darin ist ebenfalls $\alpha_k$, denn beide Schenkel sind gegenüber Schirmrichtung und Lichtweg um 90° gedreht. Der Mehrweg $\Delta s$ liegt ihm gegenüber:

$$\Delta s = b\cdot\sin\alpha_k$$

**Schritt 3: Bedingung für Helligkeit.** Berg trifft auf Berg, wenn der Mehrweg $k$ ganze Wellenlängen beträgt: $\Delta s = k\cdot\lambda$. Gleichsetzen und durch $b$ teilen:

$$\sin\alpha_k = \frac{k\cdot\lambda}{b}$$

**Schritt 4: Winkel aus dem Versuch.** Den Winkel misst man nicht direkt. Doppelspalt, Schirmmitte und Maximum bilden ein großes rechtwinkliges Dreieck mit den Katheten $e$ und $s_k$:

$$\tan\alpha_k = \frac{s_k}{e}$$

:::formel Interferenzmaxima an Doppelspalt und Gitter
$$\sin\alpha_k = \frac{k\cdot\lambda}{b}\qquad\tan\alpha_k = \frac{s_k}{e}\qquad k = 0, 1, 2, \dots$$

- $k$: Ordnung des Maximums, $k = 0$ ist die Mitte
- $\lambda$: Wellenlänge
- $b$: Abstand benachbarter Spaltmitten, beim Gitter die **Gitterkonstante**
- $s_k$: Abstand des $k$-ten Maximums von der Mitte des Schirms
- $e$: Abstand zwischen Spalten und Schirm

Gilt für einfarbiges Licht, das senkrecht auftrifft, und für $e$ viel größer als $b$. Nur Ordnungen mit $\frac{k\lambda}{b} \le 1$ können auftreten, weil ein Sinus nicht größer als 1 wird.
:::

:::info Darf man Sinus und Tangens gleichsetzen?
Bei kleinen Winkeln sind beide fast gleich. Dann gilt $\lambda\approx\frac{b\cdot s_k}{k\cdot e}$. Unter 5° beträgt der Fehler weniger als 0,5 %, am Doppelspalt ist das fast immer erfüllt. Beim Gitter sind die Winkel oft viel größer. Dort rechnest du in zwei Schritten: erst $\alpha_k$ aus dem Tangens, dann $\lambda$ aus dem Sinus.
:::

## Vom Doppelspalt zum Gitter
Ein **optisches Gitter** besteht aus sehr vielen gleichen Spalten in gleichem Abstand $b$. Angegeben wird oft die Zahl der Spalte je Millimeter. Bei 300 Linien je Millimeter ist $b = \frac{1\,\mathrm{mm}}{300} \approx 3{,}33\cdot 10^{-6}$ m.

Haben die Wellen benachbarter Spalte den Gangunterschied $k\lambda$, dann trifft von **allen** Spalten Berg auf Berg. Die Maxima liegen deshalb an denselben Stellen wie bei einem Doppelspalt mit gleichem $b$. Dazwischen finden sich bei vielen Spalten aber fast immer Wellen, die sich auslöschen. Die Maxima werden dadurch **schmal und scharf** und lassen sich genauer messen. Heller sind sie auch, weil mehr Licht hindurchkommt.

Stelle im Modell $\lambda = 633$ nm, $b = 20$ µm und $e = 2$ m ein. Untersuche:

1. Lies $s_1$ ab. Prüfe den Wert mit den beiden Gleichungen.
2. Verändere nacheinander Wellenlänge, Spaltabstand und Schirmabstand. Wann rücken die Streifen auseinander?
3. Schalte auf „Gitter, 20 Spalte“ um. Was ändert sich, was bleibt?

::vis spalt

**Auswertung:** $\sin\alpha_1 = \frac{633\cdot 10^{-9}\,\mathrm{m}}{20\cdot 10^{-6}\,\mathrm{m}} = 0{,}03165$, also $\alpha_1 \approx 1{,}81°$ und $s_1 = 2\,\mathrm{m}\cdot\tan 1{,}81° \approx 6{,}33$ cm. Die Streifen rücken auseinander, wenn die Wellenlänge größer, der Spaltabstand **kleiner** oder der Schirm weiter entfernt ist. Beim Gitter liegen die Hauptmaxima an denselben Orten, sind aber viel schmaler.

# Die Wellenlänge selbst bestimmen
:::beispiel Laserpointer am Gitter
**Aufbau:** Laserpointer, Gitter mit 300 Linien je Millimeter und Schirm stehen hintereinander. Der Strahl trifft senkrecht auf das Gitter, der Schirm steht parallel dazu im Abstand $e = 1{,}50$ m.

**Messung:** Man misst den Abstand zwischen linkem und rechtem Maximum 1. Ordnung und halbiert ihn. So spart man sich das ungenaue Schätzen der Mitte. Ergebnis: 58,0 cm, also $s_1 = 29{,}0$ cm.

**Winkel:**

$$\tan\alpha_1 = \frac{0{,}290\,\mathrm{m}}{1{,}50\,\mathrm{m}} \approx 0{,}1933\quad\Rightarrow\quad\alpha_1 \approx 10{,}94°$$

**Wellenlänge** mit $k = 1$:

$$\lambda = b\cdot\sin\alpha_1 = 3{,}333\cdot 10^{-6}\,\mathrm{m}\cdot\sin 10{,}94° \approx 6{,}33\cdot 10^{-7}\,\mathrm{m} = 633\,\mathrm{nm}$$

Das ist rotes Licht. Mit der Näherung $\sin\alpha\approx\tan\alpha$ käme man auf 644 nm, also fast 2 % zu viel.
:::

:::fehler Sicherheit beim Laser
Blicke nie in den Strahl oder in spiegelnde Reflexe, und richte den Laser nie auf Menschen, Tiere oder Fahrzeuge. Für Schülerversuche werden nur schwache Laser verwendet. Baue so auf, dass der Strahl nicht in Augenhöhe verläuft.
:::

## Weißes Licht am Gitter
Beleuchtet man ein Gitter mit weißem Licht, bleibt die Mitte weiß: Für $k = 0$ ist der Gangunterschied für alle Farben null. Zu beiden Seiten entstehen Spektren. Rotes Licht hat die größte Wellenlänge und wird **am weitesten** nach außen abgelenkt, violettes am wenigsten. Beim Prisma ist es umgekehrt. Die Ursache ist verschieden: beim Gitter Interferenz, beim Prisma Dispersion.

Die farbigen Streifen auf einer CD entstehen auf dieselbe Weise. Ihre dicht liegenden Spuren wirken wie ein Gitter, das Licht reflektiert.

# Das elektromagnetische Spektrum
Licht ist nur ein kleiner Ausschnitt einer großen Familie, der **elektromagnetischen Wellen**. Alle breiten sich im Vakuum mit derselben Geschwindigkeit aus und unterscheiden sich in Wellenlänge und Frequenz. Weil $c = \lambda\cdot f$ gilt, gehört zur kürzeren Wellenlänge die höhere Frequenz.

| Bereich | Wellenlänge (ungefähr) | Beispiele |
|---|---|---|
| Radiowellen | über 1 m | Rundfunk |
| Mikrowellen | 1 mm bis 1 m | Mobilfunk, WLAN, Radar, Mikrowellenherd |
| Infrarot (Wärmestrahlung) | 780 nm bis 1 mm | Wärmebildkamera, Fernbedienung |
| sichtbares Licht | 380 bis 780 nm | Sehen, Fotografie |
| Ultraviolett | 10 bis 380 nm | Desinfektion, Sonnenbrand |
| Röntgenstrahlung | 10 pm bis 10 nm | Knochenaufnahme, Materialprüfung |
| Gammastrahlung | unter 10 pm | Strahlentherapie |

Die Grenzen sind fließend und werden je nach Quelle etwas anders gesetzt.

Mit der Frequenz wächst die Wirkung auf einzelne Atome und Moleküle. Kurzwelliges Ultraviolett, Röntgen- und Gammastrahlung sind **ionisierend**: Sie können Elektronen aus Atomen lösen und das Erbgut schädigen. Deshalb begrenzt man Röntgenaufnahmen auf das Nötige. Auch das längerwellige Ultraviolett der Sonne schädigt die Haut. Mobilfunkstrahlung ist nicht ionisierend. Ihre gut belegte Wirkung ist eine geringe Erwärmung des Gewebes, dafür gelten Grenzwerte.

## Was Sinne und Sensoren erfassen
Unsere Augen nehmen nur rund 380 bis 780 nm wahr. Infrarot spüren wir als Wärme auf der Haut, sehen es aber nicht. Bienen sehen auch nahes Ultraviolett und erkennen damit Muster auf Blüten, die uns verborgen bleiben. Klapperschlangen nehmen mit Grubenorganen die Wärmestrahlung ihrer Beute wahr.

Technische Sensoren erweitern diese Grenzen. Wärmebildkameras machen Infrarot sichtbar, Antennen empfangen Radiowellen, Röntgendetektoren zeigen das Innere von Koffern. Viele Handykameras erfassen noch etwas Infrarot: Richte eine Fernbedienung auf die Linse und drücke eine Taste. Oft siehst du auf dem Bildschirm ein Blinken, das dein Auge nicht wahrnimmt.

# Das Wichtigste
:::begriffe
Lot :: gedachte Senkrechte auf der Grenzfläche, zu der alle Winkel gemessen werden
Brechung :: Richtungsänderung des Lichts beim schrägen Übergang in einen anderen Stoff
Optisch dichter :: Stoff, in dem Licht langsamer ist als im Vergleichsstoff
Grenzwinkel :: Einfallswinkel, bei dem der Brechungswinkel 90° beträgt
Totalreflexion :: vollständige Reflexion im optisch dichteren Stoff oberhalb des Grenzwinkels
Dispersion :: Abhängigkeit der Lichtgeschwindigkeit in einem Stoff von der Farbe
Gangunterschied :: Differenz der Wege, die zwei Wellen bis zu einem Punkt zurücklegen
Gitterkonstante :: Abstand benachbarter Spaltmitten eines optischen Gitters
Maximum k-ter Ordnung :: helle Stelle, an der der Gangunterschied benachbarter Spalte k Wellenlängen beträgt
Elektromagnetisches Spektrum :: Gesamtheit der elektromagnetischen Wellen, geordnet nach Wellenlänge oder Frequenz
:::

:::merke Brechungsrichtung
In den optisch dichteren Stoff hinein wird Licht zum Lot hin gebrochen, in den optisch dünneren hinein vom Lot weg.
:::

:::merke Prisma und Gitter
Das Prisma lenkt violettes Licht am stärksten ab (Dispersion), das Gitter rotes Licht (Interferenz).
:::

# Aufgaben
:::aufgabe Taschenlampe im Aquarium | 1
Licht fällt aus der Luft unter einem Einfallswinkel von 50° auf eine Wasseroberfläche ($n = 1{,}33$). Berechne den Brechungswinkel in Grad.
@zahl 35.2 0.3 °
@hilfe In welchem Stoff ist das Licht langsamer? Schätze zuerst, ob der Winkel größer oder kleiner wird.
@loesung
$$\sin\beta = \sin\alpha\cdot\frac{n_1}{n_2} = \frac{\sin 50°}{1{,}33} \approx 0{,}5760\quad\Rightarrow\quad\beta \approx 35{,}2°$$

Der Winkel ist kleiner als 50°. Das passt zum Übergang in den optisch dichteren Stoff.
@fehler $50° : 1{,}33 = 37{,}6°$ ist falsch. Das Brechungsgesetz verknüpft die **Sinuswerte**, nicht die Winkel.
:::

:::aufgabe Wann wird total reflektiert? | 1
In welchen Fällen tritt Totalreflexion auf? (Grenzwinkel Glas–Luft: 41,8°, Wasser–Luft: 48,8°)
@wahl
[ ] Licht kommt aus der Luft und trifft unter 80° auf Glas.
[x] Licht kommt aus Glas und trifft unter 45° auf Luft.
[ ] Licht kommt aus Wasser und trifft unter 45° auf Luft.
[ ] Licht kommt aus Glas und trifft senkrecht auf Luft.
[x] Licht kommt aus Wasser und trifft unter 60° auf Luft.
@hilfe Prüfe zwei Bedingungen: die Richtung des Übergangs und den Winkel.
@loesung
Totalreflexion ist nur vom optisch dichteren in den dünneren Stoff möglich. Der erste Fall scheidet daher bei jedem Winkel aus.

Bei Glas–Luft liegt 45° über dem Grenzwinkel von 41,8°: Totalreflexion. Bei Wasser–Luft liegt 45° unter 48,8°: keine, aber 60° liegt darüber. Senkrecht bedeutet $\alpha = 0°$, das Licht geht geradeaus hinaus.
@fehler „Senkrecht“ mit 90° gleichzusetzen. Der Einfallswinkel wird zum Lot gemessen, nicht zur Oberfläche.
:::

:::aufgabe Grenzwinkel Glas und Wasser | 2
Eine Glasscheibe ($n = 1{,}50$) grenzt an Wasser ($n = 1{,}33$). Berechne den Grenzwinkel der Totalreflexion in Grad.
@zahl 62.5 0.3 °
@hilfe Welcher der beiden Stoffe ist optisch dichter? Was gilt für $\beta$ im Grenzfall?
@loesung
Glas ist optisch dichter, das Licht muss also aus dem Glas kommen. Im Grenzfall ist $\beta = 90°$:

$$\sin\alpha_G = \frac{n_2}{n_1} = \frac{1{,}33}{1{,}50} \approx 0{,}8867\quad\Rightarrow\quad\alpha_G \approx 62{,}5°$$
@fehler Der umgekehrte Bruch ist größer als 1, und der Taschenrechner meldet einen Fehler. Das zeigt: Aus dem Wasser ins Glas gibt es keine Totalreflexion.
:::

:::aufgabe Grüner Laser | 1
Ein grüner Laser hat die Wellenlänge 532 nm. Seine Frequenz ist $x\cdot 10^{14}$ Hz. Berechne $x$ auf zwei Nachkommastellen. ($c = 3{,}00\cdot 10^8$ m/s)
@zahl 5.64 0.02 · 10¹⁴ Hz
@hilfe Rechne die Wellenlänge zuerst in Meter um. 1 nm sind $10^{-9}$ m.
@loesung
$$f = \frac{c}{\lambda} = \frac{3{,}00\cdot 10^8\,\mathrm{m/s}}{532\cdot 10^{-9}\,\mathrm{m}} \approx 5{,}64\cdot 10^{14}\,\mathrm{Hz}$$

Die Frequenz ist größer als beim roten Laser, weil die Wellenlänge kleiner ist.
:::

:::aufgabe Wellenlänge am Doppelspalt | 2
Ein Doppelspalt mit $b = 0{,}25$ mm steht 4,0 m vor einem Schirm. Das Maximum 1. Ordnung liegt 1,0 cm neben der Mitte. Berechne die Wellenlänge in nm.
@zahl 625 5 nm
@hilfe Rechne alle Längen in Meter um. Der Winkel ist hier sehr klein.
@loesung
$$\tan\alpha_1 = \frac{s_1}{e} = \frac{0{,}010\,\mathrm{m}}{4{,}0\,\mathrm{m}} = 0{,}0025\quad\Rightarrow\quad\alpha_1 \approx 0{,}143°$$

$$\lambda = b\cdot\sin\alpha_1 = 0{,}25\cdot 10^{-3}\,\mathrm{m}\cdot 0{,}0025 = 6{,}25\cdot 10^{-7}\,\mathrm{m} = 625\,\mathrm{nm}$$

Das ist rotes Licht. Bei diesem kleinen Winkel stimmen Sinus und Tangens auf vier Stellen überein.
@fehler Vergessene Umrechnung von mm oder cm. Kontrolle: Sichtbares Licht muss zwischen etwa 380 und 780 nm liegen.
:::

:::aufgabe Wie viele Ordnungen? | 3
Ein Gitter hat 500 Linien je Millimeter und wird mit Licht der Wellenlänge 650 nm beleuchtet. Welche ist die höchste Ordnung $k$, die auftreten kann?
@zahl 3 0
@hilfe Wie groß kann ein Sinus höchstens werden?
@loesung
Gitterkonstante: $b = \frac{1\,\mathrm{mm}}{500} = 2{,}0\cdot 10^{-6}$ m

Es muss $\sin\alpha_k = \frac{k\lambda}{b} \le 1$ gelten, also

$$k \le \frac{b}{\lambda} = \frac{2{,}0\cdot 10^{-6}\,\mathrm{m}}{650\cdot 10^{-9}\,\mathrm{m}} \approx 3{,}08$$

$k$ ist eine ganze Zahl, die höchste Ordnung ist also **3**. Mit der Mitte gibt es damit höchstens $2\cdot 3 + 1 = 7$ Maxima.
@fehler Bei größeren Werten auf jeden Fall abrunden, nie aufrunden. Für $k = 4$ wäre der Sinus 1,3.
:::

:::aufgabe Streifen verschieben | 2
Ein Doppelspalt wird mit rotem Laserlicht beleuchtet. Beschreibe und begründe, wie sich das Muster ändert, wenn man

a) grünes statt rotes Licht nimmt,

b) den Abstand der beiden Spalte verkleinert,

c) den Doppelspalt durch ein Gitter mit gleichem Spaltabstand ersetzt.
@hilfe Schau bei a) und b), wie sich $\sin\alpha_k = \frac{k\lambda}{b}$ ändert.
@loesung
a) Grünes Licht hat eine kleinere Wellenlänge. $\sin\alpha_k$ wird kleiner, die Streifen **rücken zusammen**.

b) $b$ steht im Nenner. Wird es kleiner, werden $\sin\alpha_k$ und der Winkel größer, die Streifen **rücken auseinander**. Anschaulich: Bei kleinerem Spaltabstand muss man weiter zur Seite gehen, bis der Mehrweg eine ganze Wellenlänge erreicht.

c) $b$ und $\lambda$ bleiben gleich, also bleiben die Maxima **am selben Ort**. Sie werden aber schmaler und heller. Knapp neben einem Maximum finden sich bei vielen Spalten fast immer Wellen, die sich gegenseitig auslöschen.
:::

:::aufgabe Zwei Regenbögen im Labor | 3
Ein Schüler erzeugt mit weißem Licht zwei Spektren: eines mit einem Prisma, eines mit einem Gitter. Vergleiche Entstehung und Reihenfolge der Farben. Erkläre, welches der beiden Spektren im Strahlenmodell nicht zu erklären ist.
@hilfe Welche Farbe wird jeweils am stärksten abgelenkt, und welcher Vorgang ist verantwortlich?
@loesung
**Prisma:** Weißes Licht wird beim Ein- und Austritt gebrochen. Im Glas ist violettes Licht langsamer als rotes und wird stärker gebrochen (Dispersion). Violett wird am stärksten abgelenkt, Rot am schwächsten. Es entsteht ein einziges Spektrum.

**Gitter:** Das Licht wird an jedem Spalt gebeugt, die Wellen interferieren. Aus $\sin\alpha_k = \frac{k\lambda}{b}$ folgt für jede Farbe ein eigener Winkel. Rot hat die größte Wellenlänge und wird am stärksten abgelenkt, Violett am schwächsten. Links und rechts der weißen Mitte entstehen Spektren mehrerer Ordnungen.

**Modell:** Das Prismenspektrum lässt sich im Strahlenmodell beschreiben, wenn man jeder Farbe eine eigene Brechung zuordnet. Das Gitterspektrum nicht: Dass Licht in den Schattenraum gelangt und sich dort verstärkt oder auslöscht, setzt Welleneigenschaften voraus.
:::

:::aufgabe Strahlung ordnen | 2
Welche Aussagen über elektromagnetische Wellen stimmen?
@wahl
[x] Radiowellen und Röntgenstrahlung sind im Vakuum gleich schnell.
[ ] Infrarot hat eine höhere Frequenz als sichtbares Licht.
[x] Röntgenstrahlung hat eine kleinere Wellenlänge als Ultraviolett.
[ ] Mobilfunkstrahlung ist ionisierend.
[ ] Radiowellen sind Schallwellen mit sehr hoher Frequenz.
@hilfe Nutze $c = \lambda\cdot f$ und die Reihenfolge in der Tabelle.
@loesung
Im Vakuum haben alle elektromagnetischen Wellen dieselbe Geschwindigkeit. Infrarot hat eine größere Wellenlänge als sichtbares Licht und deshalb eine **kleinere** Frequenz. Ionisierend wirken erst kurzwelliges Ultraviolett, Röntgen- und Gammastrahlung. Schall ist eine mechanische Welle und braucht einen Stoff, Radiowellen breiten sich auch im Vakuum aus.
:::

:::aufgabe Mantel der Glasfaser | 3
Eine Glasfaser hat einen Kern mit $n = 1{,}50$ und einen Mantel mit $n = 1{,}47$. Berechne den Grenzwinkel und erkläre damit, warum die Faser nicht zu stark geknickt werden darf.
@hilfe Zeichne einen Lichtstrahl im Kern und das Lot an der Stelle, an der er auf den Mantel trifft. Was ändert sich an diesem Winkel in einer engen Kurve?
@loesung
$$\sin\alpha_G = \frac{1{,}47}{1{,}50} = 0{,}98\quad\Rightarrow\quad\alpha_G \approx 78{,}5°$$

Licht wird nur total reflektiert, wenn es mit mehr als 78,5° zum Lot auftrifft. Es darf also höchstens um 11,5° gegen die Faserwand geneigt sein. In der geraden Faser ist das für Licht, das fast längs der Achse läuft, erfüllt.

In einer engen Kurve dreht sich die Wand dem Licht entgegen. Der Einfallswinkel zum Lot wird kleiner. Sinkt er unter 78,5°, tritt ein Teil des Lichts in den Mantel über und geht verloren. Das Signal wird schwächer, und bei zu starkem Knick kann das Glas außerdem brechen.
:::
