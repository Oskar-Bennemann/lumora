---
id: phy-sterne
fach: phy
titel: Sterne erforschen
kurz: Wie man aus schwachem Sternenlicht Entfernung, Temperatur, Größe und Lebensweg eines Sterns bestimmt.
minuten: 50
folge: 60
tags: Parallaxe, Fernrohr, Spektralanalyse, Absorptionslinien, Photosphärentemperatur, Leuchtkraft, Hertzsprung-Russell-Diagramm, Hauptreihe, Roter Riese, Weißer Zwerg, Sternentwicklung
quellen: lp-phy, openstax-ast
lehrplan: Klasse 10, Lernbereich 3: Kosmos, Erde und Mensch. Beobachtung und Beobachtungstechnik, trigonometrische Entfernungsbestimmung, Spektralanalyse, Hertzsprung-Russell-Diagramm, Vergleich der Sonne mit anderen Sternen (verbindlich)
geprueft: 25.12.2026
---
# Licht ist fast alles, was wir haben
Zu keinem anderen Stern als der Sonne ist je eine Sonde gelangt. Trotzdem kennt man Temperatur, Größe, Zusammensetzung und Alter vieler Sterne. Fast die gesamte Information steckt im Licht. Man muss wissen, wie man sie herausliest.

Drei Werkzeuge genügen für den Anfang: **Winkel** messen (Entfernung), Licht in **Farben** zerlegen (Temperatur und Stoffe) und **Helligkeit** messen (Leuchtkraft). Das Hertzsprung-Russell-Diagramm fasst die Ergebnisse zusammen.

Am Ende kannst du …

- die Entfernung eines Sterns aus seiner Parallaxe berechnen,
- erklären, was ein Sternspektrum verrät,
- Sterne in das Hertzsprung-Russell-Diagramm einordnen und ihre Radien vergleichen,
- den Lebensweg der Sonne mit dem eines massereichen Sterns vergleichen,
- eine astronomische Frage planvoll bearbeiten.

# Beobachten: vom Auge zum Weltraumteleskop
Das Licht der Sterne ist schwach. Ein Fernrohr hilft auf zwei Arten: Seine große Öffnung sammelt mehr Licht als die Pupille, und es zeigt feinere Einzelheiten.

Die gesammelte Lichtmenge wächst mit der Fläche der Öffnung, also mit dem **Quadrat** des Durchmessers. Ein Spiegel mit doppeltem Durchmesser sammelt viermal so viel Licht.

| Instrument | Stärke | Grenze |
|---|---|---|
| Schulfernrohr | Mondkrater, Jupitermonde, Saturnring | kleine Öffnung, Luftunruhe |
| Großteleskop (Spiegel mit 8 bis 10 m) | sehr lichtschwache Objekte, Spektren | nur Strahlung, die durch die Luft kommt |
| Weltraumteleskop (Hubble, James Webb) | ungestörtes Bild, auch Ultraviolett oder Infrarot | teuer, kaum zu reparieren |
| Raumsonde | Messung vor Ort | praktisch nur im Sonnensystem |

Die Erdatmosphäre lässt sichtbares Licht und einen großen Teil der Radiowellen durch. Röntgenstrahlung, das meiste Ultraviolett und große Teile des Infrarots hält sie zurück. Wer dort beobachten will, muss ins All.

:::fehler Sterne werden im Fernrohr nicht zu Scheiben
Planeten erscheinen im Fernrohr als kleine Scheiben, Sterne bleiben Punkte. Sie sind so weit entfernt, dass auch starke Vergrößerung daran fast nichts ändert. Das Fernrohr macht sie heller, nicht größer.
:::

# Entfernung aus einem Winkel
Strecke den Daumen aus und betrachte ihn abwechselnd mit dem linken und dem rechten Auge. Er springt vor dem Hintergrund hin und her. Je näher du ihn hältst, desto größer ist der Sprung. Diese scheinbare Verschiebung heißt **Parallaxe**.

Für Sterne ist der Augenabstand viel zu klein. Man nutzt eine viel größere Strecke, den Durchmesser der Erdbahn: Man misst den Stern heute und ein halbes Jahr später von der anderen Seite der Sonne. Nahe Sterne haben sich dann gegen sehr weit entfernte Hintergrundsterne verschoben.

## Herleitung
**Schritt 1: Das Dreieck.** Sonne, Erde und Stern bilden ein Dreieck. Die Erdposition wählt man so, dass der Winkel bei der Sonne 90° beträgt. Die Seite Sonne–Erde ist 1 AE lang, die Seite Sonne–Stern ist die gesuchte Entfernung $r$.

**Schritt 2: Der Winkel.** Der Winkel am Stern heißt **jährliche Parallaxe** $p$. In einem halben Jahr verschiebt sich der Stern insgesamt um $2p$. Man halbiert also die gemessene Verschiebung.

**Schritt 3: Der Tangens.** Von $p$ aus ist 1 AE die Gegenkathete und $r$ die Ankathete:

$$\tan p = \frac{1\,\mathrm{AE}}{r}\quad\Rightarrow\quad r = \frac{1\,\mathrm{AE}}{\tan p}$$

:::formel Trigonometrische Entfernungsbestimmung
$$r = \frac{1\,\mathrm{AE}}{\tan p}$$

- $r$: Entfernung des Sterns
- $p$: jährliche Parallaxe, die halbe Verschiebung innerhalb eines halben Jahres
- $1\,\mathrm{AE} = 1{,}496\cdot 10^8$ km

Anwendbar nur bei Sternen, die nah genug für eine messbare Verschiebung sind.
:::

Die Winkel sind winzig. Man gibt sie in **Bogensekunden** (″) an: 1° = 3600″. Selbst der nächste Stern hat weniger als 1″. Unter einem Winkel von 1″ sieht man eine 1-Euro-Münze aus knapp 5 km Entfernung. Deshalb gelang die Messung erst um 1838, unter anderem durch **Friedrich Wilhelm Bessel**. Die Raumsonde Gaia hat inzwischen Parallaxen von über einer Milliarde Sternen gemessen.

:::beispiel Proxima Centauri
Der sonnennächste Stern hat die Parallaxe 0,768″.

**Umrechnen in Grad:** 0,768 : 3600 = 0,0002133, also $p = 0{,}0002133°$

**Einsetzen:**

$$r = \frac{1{,}496\cdot 10^8\,\mathrm{km}}{\tan 0{,}0002133°} \approx 4{,}02\cdot 10^{13}\,\mathrm{km}$$

**In Lichtjahre** ($1\,\mathrm{Lj} = 9{,}46\cdot 10^{12}$ km): $r \approx 4{,}25$ Lj
:::

:::info Die Einheit Parsec
Bei so kleinen Winkeln ist der Tangens proportional zum Winkel: halbe Parallaxe, doppelte Entfernung. Man hat deshalb eine passende Einheit eingeführt. Ein Stern mit der Parallaxe 1″ ist 1 **Parsec** (pc) entfernt, das sind 3,26 Lj. Dann gilt einfach $r = \frac{1}{p}$ mit $p$ in Bogensekunden und $r$ in pc. Für Proxima ergibt das $\frac{1}{0{,}768} \approx 1{,}30$ pc.
:::

# Spektralanalyse: Was Farben verraten
Ein Prisma oder ein feines Gitter zerlegt Licht in seine Farben, siehe [Licht als Strahl und Welle](#/lektion/phy-licht). Beim Sternenlicht erhält man meist ein durchgehendes Farbband mit vielen dunklen Linien. Beides enthält Information.

## Die Linien: chemische Zusammensetzung
Das dichte, heiße Gas der unteren Photosphäre sendet Licht aller Wellenlängen aus. Auf dem Weg nach außen durchquert es kühleres, dünneres Gas. Dessen Atome nehmen genau die Wellenlängen auf, die zu ihnen passen, und geben die Energie danach in alle Richtungen wieder ab. In unserer Richtung ist dieses Licht dann stark geschwächt: Es entstehen dunkle **Absorptionslinien**.

Jedes chemische Element hat sein eigenes Linienmuster, vergleichbar mit einem Strichcode. Vergleicht man die Linien eines Sterns mit Messungen im Labor, erkennt man die Elemente in seiner Photosphäre. Im Sonnenspektrum heißen die dunklen Linien **Fraunhofer’sche Linien**. Auf ähnliche Weise wurde das Helium entdeckt: 1868 fand man im Licht vom Sonnenrand eine helle Linie, die zu keinem bekannten Stoff passte. Das Element erhielt seinen Namen nach griechisch *helios*, Sonne.

:::merke Spektralanalyse
Die Lage der dunklen Linien verrät, welche Elemente in der Photosphäre vorkommen. Die Farbe des Sterns und die Stärke der Linien verraten die Photosphärentemperatur.
:::

## Die Farbe: Temperatur der Photosphäre
Ein Stück Eisen glüht erst dunkelrot, dann gelb, dann fast weiß. Je heißer ein Körper ist, desto kürzer sind die Wellenlängen, bei denen er am stärksten strahlt. Bei Sternen ist es genauso:

- **rötlich:** um 3000 bis 4000 K, zum Beispiel Beteigeuze
- **gelblich weiß:** um 6000 K, zum Beispiel die Sonne
- **bläulich weiß:** 10 000 K und mehr, zum Beispiel Rigel

Auch die Linien hängen von der Temperatur ab, denn sie bestimmt, in welchem Zustand die Atome sind. Danach ordnet man Sterne in **Spektralklassen**, von heiß nach kühl: O, B, A, F, G, K, M. Die Sonne gehört zur Klasse G.

:::info Temperatur berechnen mit dem Wien’schen Gesetz
Der Zusammenhang lässt sich genau angeben: $\lambda_{max}\cdot T = 2{,}90\cdot 10^{-3}\,\mathrm{m\cdot K}$. Die Sonne strahlt am stärksten bei etwa 502 nm. Daraus folgt $T = \frac{2{,}90\cdot 10^{-3}\,\mathrm{m\cdot K}}{502\cdot 10^{-9}\,\mathrm{m}} \approx 5780$ K. Der Lehrplan nennt die Photosphärentemperatur als Inhalt, diese Formel aber nicht.
:::

# Helligkeit und Leuchtkraft
Ein Stern kann schwach aussehen, weil er wenig Licht abgibt oder weil er weit weg ist. Man muss unterscheiden:

- **Leuchtkraft** $L$: die gesamte abgegebene Strahlungsleistung, eine Eigenschaft des Sterns.
- **Bestrahlungsstärke** $S$: die Leistung, die bei uns auf einen Quadratmeter trifft. Sie hängt auch von der Entfernung ab.

Wie bei der Sonne verteilt sich die Strahlung auf eine Kugelfläche mit dem Radius $r$:

$$S = \frac{L}{4\pi r^2}\quad\Leftrightarrow\quad L = 4\pi r^2\cdot S$$

Bei doppelter Entfernung ist die Kugelfläche viermal so groß, also kommt nur ein Viertel an. Hat man die Entfernung aus der Parallaxe und misst $S$, erhält man die Leuchtkraft. Das setzt voraus, dass unterwegs kein Licht durch Staub verloren geht.

## Vom Leuchten zum Radius
Zwei Dinge machen einen Stern leuchtkräftig: Er kann **heiß** sein oder **groß**. Ein Quadratmeter eines doppelt so heißen Sterns strahlt $2^4 = 16$-mal so viel ab. Die Zahl der Quadratmeter wächst mit dem Quadrat des Radius. Zusammen gilt im Vergleich zur Sonne:

$$\frac{L}{L_\odot} = \left(\frac{R}{R_\odot}\right)^2\cdot\left(\frac{T}{T_\odot}\right)^4$$

Teilt man durch den Temperaturfaktor und zieht die Wurzel, erhält man den Radius:

:::formel Sternradius im Vergleich zur Sonne
$$\frac{R}{R_\odot} = \sqrt{\frac{L}{L_\odot}}\cdot\left(\frac{T_\odot}{T}\right)^2$$

- $L$: Leuchtkraft, $T$: Photosphärentemperatur in **Kelvin**
- $T_\odot = 5770$ K, $R_\odot = 696\,000$ km

Gilt, wenn der Stern näherungsweise wie ein idealer Temperaturstrahler leuchtet. Der Lehrplan nennt den Vergleich von Sternradien nur als Anregung und ohne diese Formel.
:::

:::beispiel Wie groß ist Beteigeuze?
Der rote Stern im Orion hat etwa $L = 100\,000\,L_\odot$ und $T = 3600$ K.

$$\frac{R}{R_\odot} = \sqrt{100\,000}\cdot\left(\frac{5770}{3600}\right)^2 \approx 316\cdot 2{,}57 \approx 810$$

An der Stelle der Sonne würde Beteigeuze bis über die Marsbahn hinausreichen. Die Werte sind ungefähr, denn der Stern verändert sich, und seine Entfernung ist nur grob bekannt.
:::

# Das Hertzsprung-Russell-Diagramm
Ejnar Hertzsprung und Henry Norris Russell trugen um 1910 Sterne in ein Diagramm ein: nach oben die Leuchtkraft, zur Seite die Temperatur. Zwei Besonderheiten der Achsen:

- Die **Temperatur steigt nach links**. Links stehen heiße, bläuliche Sterne, rechts kühle, rötliche.
- Beide Achsen sind so geteilt, dass gleiche Abstände gleiche **Faktoren** bedeuten. Sonst passten Werte von 0,0001 bis 1 000 000 Sonnenleuchtkräften nicht auf ein Blatt.

Tippe im Modell Sterne an und beantworte:

1. Beteigeuze und Barnards Stern sind beide kühl und rötlich. Warum steht der eine ganz oben und der andere weit unten?
2. Vergleiche Sirius A und Sirius B. Welcher ist heißer, welcher leuchtet stärker? Was folgt für den Radius?
3. Schalte den Entwicklungsweg der Sonne ein. Wo ist ihre Leuchtkraft am größten?

::vis hrd

**Auswertung:** Gleiche Temperatur bedeutet gleiche Strahlung je Quadratmeter. Beteigeuze muss also eine viel größere Oberfläche haben. Sirius B ist heißer als Sirius A und leuchtet trotzdem viel schwächer, er muss winzig sein. Allgemein liegen im Diagramm **oben rechts die großen**, **unten links die kleinen** Sterne. Die Sonne erreicht ihre größte Leuchtkraft als Roter Riese.

| Gruppe | Lage im Diagramm | Eigenschaften |
|---|---|---|
| **Hauptreihe** | Band von oben links nach unten rechts | Wasserstofffusion im Kern, rund 90 % aller Sterne |
| **Rote Riesen und Überriesen** | oben rechts | kühl, aber sehr groß und leuchtkräftig |
| **Weiße Zwerge** | unten links | anfangs sehr heiß, etwa so groß wie die Erde, keine Fusion mehr |

## Die Sonne im Vergleich
Die Sonne ist ein Hauptreihenstern in der Mitte ihres Lebens. Man nennt sie oft „durchschnittlich“. Das stimmt nur im Diagramm, wo sie etwa in der Mitte steht. Die weitaus meisten Sterne sind Rote Zwerge: kleiner, kühler und schwächer als sie. Mit bloßem Auge sehen wir davon keinen einzigen. Am Himmel fallen uns vor allem die seltenen, sehr leuchtkräftigen Sterne auf.

:::fehler Hauptreihe als Lebensweg gelesen
Sterne wandern **nicht** die Hauptreihe entlang. Der Ort auf der Hauptreihe wird durch die Masse bestimmt: Massereiche Sterne stehen oben links, massearme unten rechts. Dort bleibt ein Stern den größten Teil seines Lebens und verlässt die Hauptreihe erst, wenn der Wasserstoff im Kern verbraucht ist.
:::

# Wie Sterne entstehen, leben und enden
1. **Entstehung:** Eine Wolke aus Gas und Staub zieht sich durch ihre Gravitation zusammen. Sie wird innen dichter und heißer, bis die Wasserstofffusion zündet.
2. **Hauptreihe:** Der Druck des heißen Gases nach außen und die Gravitation nach innen halten sich das Gleichgewicht. Der Stern leuchtet lange fast gleichmäßig.
3. **Riese:** Ist der Wasserstoff im Kern verbraucht, schrumpft der Kern und wird heißer. Die Fusion läuft in einer Schale um ihn weiter. Die Hülle dehnt sich stark aus und kühlt ab, der Stern wird zum **Roten Riesen**.
4. **Ende:** Es hängt von der Masse ab.

| | Stern wie die Sonne | Stern ab etwa 8 Sonnenmassen |
|---|---|---|
| Zeit auf der Hauptreihe | rund 10 Milliarden Jahre | einige zehn Millionen Jahre oder weniger |
| Ausdehnung | Roter Riese | Überriese |
| Ende | stößt seine Hülle ab | Kern bricht zusammen, meist **Supernova** |
| Rest | **Weißer Zwerg**, kühlt langsam aus | **Neutronenstern** oder **Schwarzes Loch** |

Warum leben gerade die Sterne mit dem größten Vorrat am kürzesten? Ein massereicher Stern hat einen heißeren Kern, und die Fusion läuft dort sehr viel schneller. Bei zehnfacher Masse ist die Leuchtkraft einige tausendmal so groß. Zehnmal so viel Brennstoff wird also mehrere tausendmal so schnell verbraucht.

Viele Elemente bis zum Eisen entstehen durch Fusion im Inneren von Sternen, zahlreiche schwerere zum Beispiel beim Verschmelzen von Neutronensternen. Der Kohlenstoff und der Sauerstoff in deinem Körper stammen aus früheren Sternen.

# Eine astronomische Frage lösen
Offene Aufgaben gelingen mit einem festen Vorgehen:

1. Frage in eigenen Worten klären.
2. Bekannte und messbare Größen sammeln.
3. Einen Zusammenhang suchen, der sie mit der gesuchten Größe verbindet.
4. Rechnen, mit Einheiten.
5. Ergebnis auf Plausibilität prüfen und die Annahmen nennen.

:::beispiel Wie weit ist ein Zwilling der Sonne entfernt?
Ein Stern zeigt fast das gleiche Spektrum wie die Sonne. Seine Parallaxe ist für dein Gerät zu klein. Gemessen wird $S = 3{,}2\cdot 10^{-10}\,\mathrm{W/m^2}$.

**Zusammenhang suchen:** Gleiches Spektrum heißt gleiche Temperatur und gleiche Sternart, also ungefähr gleiche Leuchtkraft: $L\approx 3{,}83\cdot 10^{26}$ W. Aus $S = \frac{L}{4\pi r^2}$ folgt die Entfernung.

**Rechnen:**

$$r = \sqrt{\frac{L}{4\pi S}} = \sqrt{\frac{3{,}83\cdot 10^{26}\,\mathrm{W}}{4\pi\cdot 3{,}2\cdot 10^{-10}\,\mathrm{W/m^2}}} \approx 3{,}1\cdot 10^{17}\,\mathrm{m} \approx 33\,\mathrm{Lj}$$

**Prüfen:** Der Stern wäre rund achtmal so weit weg wie Proxima Centauri, das ist plausibel. **Annahmen:** wirklich gleiche Leuchtkraft, kein Staub dazwischen. Staub würde den Stern schwächer erscheinen lassen, die berechnete Entfernung wäre dann zu groß.
:::

# Das Wichtigste
:::begriffe
Parallaxe :: scheinbare Verschiebung eines Objekts vor dem Hintergrund, wenn man den Standort wechselt
Jährliche Parallaxe :: Winkel, unter dem vom Stern aus die Strecke von 1 AE erscheint
Spektralanalyse :: Untersuchung von Licht nach seinen Wellenlängen
Absorptionslinien :: dunkle Linien im Spektrum, deren Licht von Atomen aufgenommen wurde
Photosphärentemperatur :: Temperatur der Schicht, aus der das sichtbare Licht eines Sterns kommt
Leuchtkraft :: gesamte Strahlungsleistung eines Sterns
Hertzsprung-Russell-Diagramm :: Darstellung der Sterne nach Leuchtkraft und Photosphärentemperatur
Hauptreihe :: Band im Diagramm mit Sternen, die in ihrem Kern Wasserstoff zu Helium verschmelzen
Roter Riese :: kühler, sehr großer Stern in einer späten Entwicklungsphase
Weißer Zwerg :: heißer, etwa erdgroßer Rest eines sonnenähnlichen Sterns
Supernova :: Explosion eines Sterns am Ende seiner Entwicklung
:::

:::merke Masse bestimmt das Leben
Die Masse eines Sterns legt fest, wo er auf der Hauptreihe steht, wie lange er lebt und wie er endet. Massereiche Sterne sind heller und kurzlebiger.
:::

:::merke Größe im Hertzsprung-Russell-Diagramm
Bei gleicher Temperatur hat der leuchtkräftigere Stern den größeren Radius. Große Sterne stehen oben rechts, kleine unten links.
:::

# Aufgaben
:::aufgabe Sterne einordnen | 1
Ein Stern ist 3500 K heiß und hat die 500-fache Leuchtkraft der Sonne. Zu welcher Gruppe gehört er?
@wahl
( ) Weiße Zwerge
( ) Hauptreihe
(x) Rote Riesen
( ) keine davon, er liegt an der Stelle der Sonne
@hilfe Ist er kühler oder heißer als die Sonne? Wie kann er trotzdem so viel Licht abgeben?
@loesung
Der Stern ist kühler als die Sonne, steht also rechts von ihr, und leuchtet viel stärker, steht also weit über ihr. Oben rechts liegen die **Roten Riesen**. Hauptreihensterne mit 3500 K haben nur wenige Hundertstel der Sonnenleuchtkraft.
:::

:::aufgabe Linien im Spektrum | 1
Im Spektrum eines Sterns sind genau die Wellenlängen dunkel, die Calcium im Labor aufnimmt. Was folgt daraus?
@wahl
( ) Der Stern enthält kein Calcium.
(x) In der Photosphäre des Sterns gibt es Calcium.
( ) Der Stern besteht überwiegend aus Calcium.
( ) Calcium leuchtet dort besonders hell.
@hilfe Wohin verschwindet das Licht, das in der Linie fehlt?
@loesung
Calciumteilchen in den äußeren, kühleren Schichten haben dieses Licht aufgenommen und die Energie danach in alle Richtungen abgegeben. In unserer Richtung fehlt es weitgehend. Die dunkle Linie beweist also, dass Calcium **vorhanden** ist. Über den Anteil sagt sie ohne genauere Rechnung nichts, denn die Linienstärke hängt auch stark von der Temperatur ab. Auch die Sonne hat kräftige Calciumlinien, obwohl sie fast nur aus Wasserstoff und Helium besteht.
:::

:::aufgabe Entfernung der Wega | 2
Wega hat eine jährliche Parallaxe von 0,130″. Berechne ihre Entfernung in Lichtjahren. ($1\,\mathrm{AE} = 1{,}496\cdot 10^8$ km, $1\,\mathrm{Lj} = 9{,}46\cdot 10^{12}$ km)
@zahl 25.1 0.4 Lj
@hilfe Rechne den Winkel zuerst in Grad um. 1° hat 3600 Bogensekunden.
@loesung
Winkel in Grad: 0,130 : 3600 ergibt $p = 3{,}611\cdot 10^{-5}$ Grad.

$$r = \frac{1\,\mathrm{AE}}{\tan p} = \frac{1{,}496\cdot 10^8\,\mathrm{km}}{6{,}303\cdot 10^{-7}} \approx 2{,}37\cdot 10^{14}\,\mathrm{km}$$

In Lichtjahren:

$$\frac{2{,}37\cdot 10^{14}\,\mathrm{km}}{9{,}46\cdot 10^{12}\,\mathrm{km/Lj}} \approx 25{,}1\,\mathrm{Lj}$$

Kontrolle mit Parsec: $\frac{1}{0{,}130} \approx 7{,}69$ pc und $7{,}69\cdot 3{,}26 \approx 25{,}1$ Lj.
@fehler 0,130 direkt als Grad einzusetzen. Dann läge Wega weniger als ein Hundertstel Lichtjahr entfernt.
:::

:::aufgabe Gleiche Sterne, verschieden hell | 2
Zwei Sterne haben das gleiche Spektrum und die gleiche Leuchtkraft. Von Stern B kommt bei uns nur $\frac{1}{100}$ der Strahlung je Quadratmeter an wie von Stern A. Wievielmal so weit ist B entfernt wie A?
@zahl 10 0.05 -mal
@hilfe Wie ändert sich die Bestrahlungsstärke, wenn sich die Entfernung verdoppelt?
@loesung
$S = \frac{L}{4\pi r^2}$, bei gleichem $L$ also $S\sim\frac{1}{r^2}$. Damit $S$ auf ein Hundertstel sinkt, muss $r^2$ hundertmal so groß sein, also $r$ **10-mal** so groß.
@fehler „100-mal“ wäre richtig, wenn die Bestrahlungsstärke nur mit $\frac{1}{r}$ abnähme.
:::

:::aufgabe Radius eines Riesen | 2
Ein Stern hat die Leuchtkraft $400\,L_\odot$ und die Photosphärentemperatur 4040 K. Berechne seinen Radius in Sonnenradien. ($T_\odot = 5770$ K)
@zahl 40.8 0.6 R☉
@hilfe Setze in die Formel für den Sternradius ein. Welche Temperatur steht oben?
@loesung
$$\frac{R}{R_\odot} = \sqrt{400}\cdot\left(\frac{5770\,\mathrm{K}}{4040\,\mathrm{K}}\right)^2 \approx 20\cdot 2{,}04 \approx 40{,}8$$

Er ist rund 41-mal so groß wie die Sonne, ein Roter Riese. Zur Kontrolle: Er ist kühler als die Sonne, also muss er größer als $\sqrt{400} = 20$ Sonnenradien sein.
@fehler Mit vertauschten Temperaturen ergibt sich 9,8. Ein kühler Stern wäre dann kleiner als ein sonnenheißer Stern gleicher Leuchtkraft, was nicht sein kann.
:::

:::aufgabe Klein und heiß | 2
Sirius B ist mehr als viermal so heiß wie die Sonne, hat aber nur wenige Hundertstel ihrer Leuchtkraft. Erkläre den scheinbaren Widerspruch und ordne den Stern in das Hertzsprung-Russell-Diagramm ein.
@hilfe Von welchen zwei Größen hängt die Leuchtkraft ab?
@loesung
Die Leuchtkraft hängt von der Temperatur **und** von der Oberfläche ab. Wegen der hohen Temperatur strahlt jeder Quadratmeter von Sirius B viel stärker als ein Quadratmeter der Sonne, nämlich mehr als $4^4 = 256$-mal so stark. Trotzdem ist die Gesamtleistung klein. Also muss die Oberfläche sehr klein sein.

Sirius B ist nur etwa so groß wie die Erde. Er steht im Diagramm **unten links** und ist ein **Weißer Zwerg**: der heiße Rest eines Sterns, in dem keine Fusion mehr stattfindet.
@fehler „Er leuchtet schwach, weil er weit weg ist.“ Die Leuchtkraft ist unabhängig von der Entfernung.
:::

:::aufgabe Lebensweg der Sonne | 2
Beschreibe die weitere Entwicklung der Sonne und wie sich dabei ihr Ort im Hertzsprung-Russell-Diagramm ändert. Begründe jeweils die Bewegung im Diagramm.
@hilfe Nutze den Entwicklungsweg im Modell. Überlege bei jedem Schritt: Was macht die Temperatur, was macht die Leuchtkraft?
@loesung
- **Hauptreihe (noch rund 5 Milliarden Jahre):** Die Sonne verschmilzt im Kern Wasserstoff zu Helium. Ihre Leuchtkraft steigt langsam, der Punkt rückt nur wenig nach oben.
- **Roter Riese:** Der Wasserstoff im Kern ist verbraucht, die Hülle dehnt sich aus. Die Photosphäre wird kühler, der Punkt wandert nach **rechts**. Die Oberfläche wächst so stark, dass die Leuchtkraft trotzdem steigt, der Punkt wandert nach **oben**.
- **Abstoßen der Hülle:** Der heiße Kern wird sichtbar, der Punkt läuft nach **links**.
- **Weißer Zwerg:** Der kleine Rest gewinnt keine Energie mehr aus Fusion. Er hat wenig Oberfläche und steht deshalb **unten links**. Beim Auskühlen wandert er langsam nach rechts unten.

Eine Supernova gibt es nicht, dafür ist die Masse der Sonne zu klein.
:::

:::aufgabe Alter eines Sternhaufens | 3
In einem Sternhaufen sind alle Sterne etwa gleichzeitig entstanden. Im Hertzsprung-Russell-Diagramm von Haufen A ist die Hauptreihe bis oben links besetzt. Bei Haufen B fehlt der obere Teil, dafür gibt es viele Rote Riesen. Welcher Haufen ist älter? Begründe.
@hilfe Welche Sterne verlassen die Hauptreihe zuerst?
@loesung
**Haufen B ist älter.**

Oben links auf der Hauptreihe stehen massereiche, sehr leuchtkräftige Sterne. Sie verbrauchen ihren Wasserstoff am schnellsten und verlassen die Hauptreihe schon nach Millionen Jahren. In Haufen A sind sie noch vorhanden, er muss also jung sein.

In Haufen B haben die massereicheren Sterne die Hauptreihe bereits verlassen. Ein Teil davon ist als Roter Riese zu sehen. Je weiter unten die Hauptreihe „abknickt“, desto älter ist der Haufen, denn umso langlebiger sind die Sterne, die gerade ihren Wasserstoff im Kern aufgebraucht haben. So bestimmt man das Alter von Sternhaufen tatsächlich.
@fehler Aus vielen hellen Riesen auf einen jungen Haufen zu schließen. Riesen sind ein spätes Stadium.
:::
