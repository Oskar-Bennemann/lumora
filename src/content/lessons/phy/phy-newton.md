---
id: phy-newton
fach: phy
titel: Newton’sche Gesetze
kurz: Wie Kräfte Bewegungen verändern und wie man damit Aufzüge, Schlitten und Raketen berechnet.
minuten: 45
folge: 10
tags: Trägheit, Kraft, Masse, Beschleunigung, Wechselwirkung, Superposition, geneigte Ebene, Hangabtriebskraft, Normalkraft, Atwood, Schwerelosigkeit
quellen: lp-phy, openstax-phy
lehrplan: Klasse 10, Lernbereich 1: Newton’sche Gesetze und deren Anwendung. Drei Newton’sche Gesetze, Superposition von Kräften, geneigte Ebene, Ermitteln von Beschleunigungen (verbindlich)
geprueft: 25.12.2026
---
# Warum sich Bewegungen ändern
Ein Puck gleitet über Eis fast ohne langsamer zu werden. Eine Kiste auf Asphalt bleibt sofort stehen, wenn du nicht mehr schiebst. Lange schloss man aus solchen Kisten: Damit sich etwas bewegt, muss ständig eine Kraft wirken. Das ist falsch. Die Kiste bleibt stehen, **weil** eine Kraft wirkt, nämlich die Reibung.

**Isaac Newton** (1643–1727) hat daraus eine Theorie gemacht. In seinem Hauptwerk von 1687, den *Principia*, stellte er drei Grundgesetze der Bewegung auf. Zusammen mit seinem Gravitationsgesetz erklärten sie erstmals fallende Äpfel und kreisende Monde mit denselben Regeln. Bis dahin galten Himmel und Erde als zwei Welten mit eigenen Gesetzen. Auch heute rechnet man mit Newtons Gesetzen, wenn man Autos, Brücken oder Raketenbahnen plant.

Am Ende kannst du …

- die drei Newton’schen Gesetze nennen und an Beispielen erklären,
- mit $F = m \cdot a$ rechnen, auch wenn mehrere Kräfte wirken,
- Kräfte zeichnerisch und rechnerisch zusammensetzen und zerlegen,
- die Hangabtriebskraft herleiten und Bewegungen am Hang berechnen,
- beschreiben, wie man eine Beschleunigung misst.

# Vorwissen: Kraft und Beschleunigung
Eine **Kraft** erkennt man an ihrer Wirkung: Sie verändert die Bewegung oder die Form eines Körpers. Sie hat einen Betrag (in Newton), eine Richtung und einen Angriffspunkt. Deshalb zeichnet man sie als Pfeil.

Die **Beschleunigung** gibt an, wie schnell sich die Geschwindigkeit ändert:

$$a = \frac{\Delta v}{\Delta t}$$

Eine Beschleunigung von $2\,\mathrm{m/s^2}$ heißt: In jeder Sekunde ändert sich die Geschwindigkeit um 2 m/s. Bei gleichmäßiger Beschleunigung aus dem Stand gelten $v = a \cdot t$ und $s = \frac{a}{2}\,t^2$. Setzt man $t = v/a$ in die zweite Gleichung ein, fällt die Zeit heraus:

$$s = \frac{a}{2}\cdot\frac{v^2}{a^2} = \frac{v^2}{2a} \quad\Rightarrow\quad v = \sqrt{2\,a\,s}$$

# Erstes Gesetz: Ohne Kraft keine Änderung
Alle Körper sind träge. **Trägheit** bedeutet: Ein Körper behält seine Geschwindigkeit nach Betrag und Richtung bei, solange ihn keine Kraft daran hindert.

:::merke Trägheitsgesetz (1. Newton’sches Gesetz)
Ein Körper bleibt in Ruhe oder bewegt sich geradlinig mit konstanter Geschwindigkeit, solange die Summe aller auf ihn wirkenden Kräfte null ist.
:::

Zwei Dinge sind daran wichtig. Erstens sind Ruhe und gleichförmige Bewegung gleichwertig, keine von beiden braucht eine Kraft. Zweitens kommt es auf die **Summe** der Kräfte an. Ein Auto mit konstant 100 km/h auf gerader Straße ist im **Kräftegleichgewicht**: Die Antriebskraft ist genauso groß wie Roll- und Luftwiderstand zusammen.

:::alltag Bremsen im Bus
Bremst der Bus, scheint es dich nach vorn zu ziehen. Von der Straße aus sieht man, was wirklich geschieht: Der Bus wird langsamer, dein Körper behält seine Geschwindigkeit bei. Erst Haltestange, Sitz oder Gurt üben eine Kraft auf dich aus, die auch dich abbremst.
:::

:::info In welchem Bezugssystem das gilt
Das Trägheitsgesetz gilt in Bezugssystemen, die selbst nicht beschleunigt werden (Inertialsysteme). Der Erdboden ist für unsere Zwecke gut genug ein solches System, ein bremsender Bus nicht.
:::

# Zweites Gesetz: F = m · a
Wirkt eine Kraft, ändert sich die Geschwindigkeit. Wie stark, zeigen zwei Versuche mit einem Wagen auf einer fast reibungsfreien Bahn:

- **Gleiche Masse, doppelte Kraft:** Die Beschleunigung verdoppelt sich, also $a \sim F$.
- **Gleiche Kraft, doppelte Masse:** Die Beschleunigung halbiert sich, also $a \sim \frac{1}{m}$.

Beides zusammen ergibt $a \sim \frac{F}{m}$. Die Einheit Newton ist gerade so festgelegt, dass der Proportionalitätsfaktor 1 ist: 1 N beschleunigt 1 kg mit $1\,\mathrm{m/s^2}$.

:::formel Grundgesetz der Mechanik (2. Newton’sches Gesetz)
$$F = m \cdot a$$

- $F$: resultierende Kraft, also die Summe **aller** Kräfte auf den Körper, in $\mathrm{N} = \mathrm{kg\cdot m/s^2}$
- $m$: Masse des beschleunigten Körpers in kg
- $a$: Beschleunigung in $\mathrm{m/s^2}$, sie hat dieselbe Richtung wie $F$

Gilt, wenn die Masse konstant ist und die Geschwindigkeit klein gegen die Lichtgeschwindigkeit bleibt.
:::

:::beispiel Schlitten anziehen
Ein Schlitten mit Kind (zusammen 40 kg) wird waagerecht mit 60 N gezogen. Die Reibungskraft beträgt 20 N.

Zuerst die Kräfte in Bewegungsrichtung zusammenfassen: Zug nach vorn, Reibung nach hinten.

$$F = 60\,\mathrm{N} - 20\,\mathrm{N} = 40\,\mathrm{N}$$

$$a = \frac{F}{m} = \frac{40\,\mathrm{N}}{40\,\mathrm{kg}} = 1{,}0\,\mathrm{m/s^2}$$

Wer nur mit den 60 N rechnet, erhält $1{,}5\,\mathrm{m/s^2}$ und hat die Reibung vergessen.
:::

## Masse: träge und schwer
Die Masse zeigt sich auf zwei Arten. Sie ist **träge**: Je größer die Masse, desto schwerer lässt sich die Bewegung ändern. Und sie ist **schwer**: Sie wird von der Erde angezogen, mit der Gewichtskraft

$$F_G = m \cdot g \qquad g = 9{,}81\,\mathrm{m/s^2} = 9{,}81\,\mathrm{N/kg}$$

Der Wert von $g$ gilt nahe der Erdoberfläche in Mitteleuropa. Warum fallen dann alle Körper im Vakuum gleich schnell? Ein doppelt so schwerer Körper wird doppelt so stark angezogen, ist aber auch doppelt so träge. Die Masse kürzt sich heraus:

$$a = \frac{F_G}{m} = \frac{m\cdot g}{m} = g$$

## Schwerelos trotz Schwerkraft
In der Raumstation ISS schweben Astronauten. In rund 400 km Höhe ist die Anziehung der Erde aber nur etwa ein Zehntel kleiner als am Boden. Die Gewichtskraft fehlt dort also keineswegs.

Eine Waage zeigt an, wie stark du auf sie drückst. In der ISS fallen Astronaut, Waage und Station gemeinsam um die Erde herum. Weil alles gleich beschleunigt wird, drückt nichts aufeinander. Diesen Zustand nennt man **Schwerelosigkeit**. Dasselbe erlebst du für einen Moment beim Sprung vom Dreimeterbrett.

# Drittes Gesetz: Kräfte treten paarweise auf
Drückst du auf Rollschuhen gegen eine Wand, rollst du rückwärts. Du übst eine Kraft auf die Wand aus, und die Wand übt eine gleich große Kraft auf dich aus.

:::merke Wechselwirkungsgesetz (3. Newton’sches Gesetz)
Übt Körper A auf Körper B eine Kraft aus, so übt B auf A eine gleich große, entgegengesetzt gerichtete Kraft aus: $F_{A\to B} = F_{B\to A}$ (Beträge).
:::

**Rückstoßantrieb:** Eine Rakete stößt heißes Gas nach hinten aus. Das Gas übt eine gleich große Kraft nach vorn auf die Rakete aus. Dafür braucht sie keine Luft, von der sie sich abstoßen könnte. Deshalb funktioniert der Antrieb auch im Weltall.

:::fehler Wechselwirkung und Gleichgewicht verwechselt
Ein Buch liegt auf dem Tisch. Oft heißt es: „Gewichtskraft und Stützkraft des Tisches sind Kraft und Gegenkraft.“ Das stimmt nicht. Beide wirken auf **denselben** Körper, das Buch. Sie bilden ein **Kräftegleichgewicht**.

Wechselwirkungskräfte wirken immer auf **zwei verschiedene** Körper und sind von gleicher Art. Zur Gewichtskraft (Erde zieht Buch) gehört die Kraft, mit der das Buch die Erde anzieht. Zur Stützkraft (Tisch drückt Buch nach oben) gehört die Kraft, mit der das Buch den Tisch nach unten drückt.
:::

Weil die Kräfte auf verschiedene Körper wirken, heben sie sich auch nicht gegenseitig auf. Zieht ein Pferd einen Wagen, zieht der Wagen gleich stark am Pferd. Der Wagen wird trotzdem schneller, denn für ihn zählen nur Kräfte, die **an ihm** angreifen: der Zug des Pferdes nach vorn und die kleinere Reibung nach hinten.

# Kräfte überlagern und zerlegen
Greifen mehrere Kräfte an einem Körper an, wirken sie so, als gäbe es nur eine einzige, die **resultierende Kraft**. Dieses **Superpositionsprinzip** nennt man auch das vierte Newton’sche Gesetz (*lex quarta*).

- **Gleiche Richtung:** Beträge addieren.
- **Entgegengesetzte Richtung:** Beträge subtrahieren.
- **Beliebiger Winkel:** Kräfteparallelogramm zeichnen. Die Diagonale vom gemeinsamen Angriffspunkt aus ist die Resultierende.
- **Rechter Winkel:** Das Parallelogramm wird zum Rechteck, der Satz des Pythagoras liefert $F = \sqrt{F_1^2 + F_2^2}$.

:::beispiel Zwei Schlepper
Zwei Schlepper ziehen ein Schiff mit 30 kN nach Norden und 40 kN nach Osten. Die Kräfte stehen senkrecht aufeinander:

$$F = \sqrt{(30\,\mathrm{kN})^2 + (40\,\mathrm{kN})^2} = 50\,\mathrm{kN}$$

Die Resultierende ist kleiner als die Summe 70 kN, weil die Schlepper nicht in dieselbe Richtung ziehen.
:::

Das Verfahren funktioniert auch rückwärts. Man darf eine Kraft durch zwei **Komponenten** ersetzen, wenn deren Parallelogramm wieder die ursprüngliche Kraft ergibt. Genau das hilft am Hang.

# Die geneigte Ebene
Eine Kiste steht auf einem Hang mit dem Neigungswinkel $\alpha$. Die Gewichtskraft zeigt senkrecht nach unten. Die Kiste kann aber nicht in den Hang hinein, sie kann sich nur parallel zu ihm bewegen. Deshalb zerlegt man $F_G$ in zwei Komponenten:

- die **Hangabtriebskraft** $F_H$ parallel zum Hang, sie beschleunigt,
- die **Normalkraft** $F_N$ senkrecht zum Hang, sie presst die Kiste auf die Unterlage. Der Hang gleicht sie durch eine gleich große Stützkraft aus.

## Herleitung der Formeln
**Schritt 1: Ein rechtwinkliges Dreieck finden.** $F_H$ und $F_N$ stehen senkrecht aufeinander, ihr Kräfteparallelogramm ist also ein Rechteck mit der Diagonalen $F_G$. Die Diagonale teilt es in zwei gleiche rechtwinklige Dreiecke. In jedem ist $F_G$ die Hypotenuse, denn sie liegt dem rechten Winkel gegenüber.

**Schritt 2: Den Neigungswinkel wiederfinden.** Der Hang bildet mit der Waagerechten den Winkel $\alpha$. $F_G$ steht senkrecht auf der Waagerechten, $F_N$ steht senkrecht auf dem Hang. Dreht man Waagerechte und Hang beide um 90°, bleibt der Winkel zwischen ihnen gleich. Also schließen auch $F_G$ und $F_N$ den Winkel $\alpha$ ein.

**Schritt 3: Seiten zuordnen.** Von $\alpha$ aus gesehen ist $F_N$ die Ankathete und $F_H$ die Gegenkathete:

$$\sin\alpha = \frac{F_H}{F_G} \quad\Rightarrow\quad F_H = F_G\cdot\sin\alpha = m\,g\,\sin\alpha$$

$$\cos\alpha = \frac{F_N}{F_G} \quad\Rightarrow\quad F_N = F_G\cdot\cos\alpha = m\,g\,\cos\alpha$$

**Schritt 4: Mit Grenzfällen prüfen.** Bei $\alpha = 0°$ ist $\sin\alpha = 0$ und $\cos\alpha = 1$: kein Hangabtrieb, die volle Gewichtskraft drückt auf den Boden. Bei $\alpha = 90°$ ist es umgekehrt: Der Körper fällt frei. Beides passt.

## Reibung am Hang
Die Reibungskraft hängt von der Normalkraft und von den Oberflächen ab. Die Oberflächen beschreibt die **Reibungszahl** $\mu$ (sprich „mü“, ohne Einheit): $F_R = \mu\cdot F_N$. Gleitet der Körper abwärts, wirkt die Reibung hangaufwärts. In Bewegungsrichtung bleibt:

$$F = F_H - F_R = m\,g\,\sin\alpha - \mu\,m\,g\,\cos\alpha$$

Nach $F = m\cdot a$ teilt man durch $m$, und die Masse kürzt sich heraus:

$$a = g\,(\sin\alpha - \mu\,\cos\alpha)$$

:::formel Bewegung auf der geneigten Ebene
$$F_H = m\,g\,\sin\alpha \qquad F_N = m\,g\,\cos\alpha \qquad a = g\,(\sin\alpha - \mu\cos\alpha)$$

- $\alpha$: Neigungswinkel gegen die Waagerechte
- $\mu$: Gleitreibungszahl, ohne Reibung ist $\mu = 0$ und $a = g\sin\alpha$

Gilt für einen Körper, der hangabwärts gleitet, ohne Antrieb und ohne Luftwiderstand. $F_H$ und $F_N$ gelten auch für ruhende Körper.
:::

Stelle im Modell $m = 2$ kg, $\alpha = 25°$ und $\mu = 0{,}2$ ein. Beobachte dann:

1. Verändere nur den Winkel. Welche Komponente wächst, welche schrumpft?
2. Verkleinere den Winkel langsam, bis der Körper liegen bleibt. Bei welchem Winkel passiert das?
3. Verändere nur die Masse. Was geschieht mit den Kräften, was mit der Beschleunigung?

::vis ebene

**Auswertung:** Mit dem Winkel wächst $F_H$, während $F_N$ kleiner wird. Ab $\alpha = 11°$ und darunter bleibt der Körper bei $\mu = 0{,}2$ liegen. Die Masse vergrößert alle Kräfte im gleichen Verhältnis, die Beschleunigung ändert sich nicht.

:::beispiel Werte im Modell nachrechnen
$F_G = 2\,\mathrm{kg}\cdot 9{,}81\,\mathrm{N/kg} = 19{,}6\,\mathrm{N}$

$F_H = 19{,}62\,\mathrm{N}\cdot\sin 25° = 8{,}3\,\mathrm{N}$ und $F_N = 19{,}62\,\mathrm{N}\cdot\cos 25° = 17{,}8\,\mathrm{N}$

$F_R = 0{,}2\cdot 17{,}78\,\mathrm{N} = 3{,}6\,\mathrm{N}$

$$a = \frac{8{,}29\,\mathrm{N} - 3{,}56\,\mathrm{N}}{2\,\mathrm{kg}} = 2{,}37\,\mathrm{m/s^2}$$
:::

:::vertiefung Der Grenzwinkel
Der Körper beginnt zu rutschen, wenn $F_H$ die größte mögliche Haftreibung erreicht: $m\,g\sin\alpha = \mu\,m\,g\cos\alpha$. Teilt man durch $m\,g\cos\alpha$, folgt $\tan\alpha = \mu$. Für $\mu = 0{,}2$ ergibt das 11,3°. Hier ist $\mu$ streng genommen die Haftreibungszahl. Sie ist meist etwas größer als die Gleitreibungszahl. Das Modell setzt beide gleich.
:::

# Beschleunigungen im Experiment ermitteln
**Aus Weg und Zeit.** Ein Körper startet aus der Ruhe und wird gleichmäßig beschleunigt. Du misst die Strecke $s$ und die Zeit $t$. Aus $s = \frac{a}{2}t^2$ folgt $a = \frac{2s}{t^2}$.

**Mit dem Mobiltelefon.** Eine Mess-App liest den eingebauten Beschleunigungssensor aus. Lege das Telefon flach in einen Aufzug und zeichne auf. Viele Apps bieten zwei Anzeigen an: „mit g“ zeigt in Ruhe etwa $9{,}8\,\mathrm{m/s^2}$, „ohne g“ etwa 0. Beim Anfahren nach oben ist der Wert „mit g“ größer, beim Abbremsen kleiner.

**Mit der Atwood’schen Fallmaschine.** Über eine leichte Rolle läuft ein Faden mit zwei Körpern der Massen $m_1 > m_2$. Die Gewichtskräfte ziehen den Faden in entgegengesetzte Richtungen. Es beschleunigt nur ihre Differenz, beschleunigt werden aber **beide** Massen:

$$(m_1 - m_2)\,g = (m_1 + m_2)\,a \quad\Rightarrow\quad a = \frac{m_1 - m_2}{m_1 + m_2}\cdot g$$

Das gilt, wenn Faden und Rolle eine vernachlässigbare Masse haben und keine Reibung wirkt. Der Vorteil: Sind die Massen fast gleich, läuft der Vorgang so langsam ab, dass man ihn mit der Stoppuhr messen kann.

# So löst du Kraftaufgaben
1. **Körper auswählen** und nur Kräfte einzeichnen, die an ihm angreifen.
2. **Richtung festlegen**, meist die Bewegungsrichtung als positiv.
3. **Zerlegen:** Schräge Kräfte in Komponenten längs und quer zur Bewegung aufteilen.
4. **Resultierende Kraft** in Bewegungsrichtung bilden.
5. **$F = m\cdot a$** ansetzen und umstellen, erst danach Zahlen einsetzen.
6. **Prüfen:** Stimmt die Einheit? Ist das Ergebnis plausibel, zum Beispiel kleiner als $g$ beim Rutschen?

:::beispiel Im Aufzug auf der Waage
Eine Person mit 60 kg steht im Aufzug auf einer Waage. Der Aufzug fährt mit $a = 1{,}5\,\mathrm{m/s^2}$ nach oben an. An der Person greifen zwei Kräfte an: die Stützkraft $F_S$ der Waage nach oben und $F_G$ nach unten.

$$F_S - m\,g = m\,a \quad\Rightarrow\quad F_S = m\,(g + a) = 60\,\mathrm{kg}\cdot 11{,}31\,\mathrm{m/s^2} \approx 679\,\mathrm{N}$$

In Ruhe wären es 589 N. Bei Fahrt mit **konstanter** Geschwindigkeit ist $a = 0$, und die Waage zeigt wieder den normalen Wert.
:::

# Das Wichtigste
:::begriffe
Trägheit :: Eigenschaft jedes Körpers, seine Geschwindigkeit nach Betrag und Richtung beizubehalten
Kräftegleichgewicht :: Zustand, in dem sich alle Kräfte auf einen Körper aufheben, die resultierende Kraft ist null
Resultierende Kraft :: eine gedachte Kraft, die dieselbe Wirkung hat wie alle angreifenden Kräfte zusammen
Superpositionsprinzip :: Kräfte auf einen Körper überlagern sich ungestört und lassen sich mit dem Kräfteparallelogramm addieren
Hangabtriebskraft :: Komponente der Gewichtskraft parallel zur geneigten Ebene
Normalkraft :: Komponente der Gewichtskraft senkrecht zur geneigten Ebene
Rückstoß :: Antrieb durch Ausstoßen von Masse nach dem Wechselwirkungsgesetz
Schwerelosigkeit :: Zustand ohne Stützkraft, zum Beispiel beim gemeinsamen freien Fall
:::

:::merke Die drei Gesetze in Kurzform
1. Ohne resultierende Kraft keine Änderung der Geschwindigkeit.
2. Mit resultierender Kraft gilt $F = m\cdot a$.
3. Kräfte treten immer paarweise auf und wirken auf zwei verschiedene Körper.
:::

# Aufgaben
:::aufgabe Auto beschleunigen | 1
Auf ein Auto der Masse 1200 kg soll beim Anfahren eine Beschleunigung von $2{,}5\,\mathrm{m/s^2}$ wirken. Berechne die nötige resultierende Kraft in N.
@zahl 3000 1 N
@hilfe Welches der drei Gesetze verknüpft Kraft, Masse und Beschleunigung?
@loesung
$F = m\cdot a = 1200\,\mathrm{kg}\cdot 2{,}5\,\mathrm{m/s^2} = 3000\,\mathrm{N}$

Die Antriebskraft muss größer sein, denn sie muss zusätzlich Roll- und Luftwiderstand ausgleichen.
@fehler Die Masse in Gramm oder Tonnen einzusetzen. Newton ergeben sich nur mit kg.
:::

:::aufgabe Konstante Geschwindigkeit | 1
Ein Zug fährt auf gerader Strecke mit konstant 160 km/h. Was gilt für die Kräfte auf den Zug?
@wahl
( ) Die Antriebskraft ist größer als alle Widerstandskräfte zusammen.
(x) Die Summe aller Kräfte ist null.
( ) Es wirken keine Kräfte.
( ) Die resultierende Kraft ist umso größer, je schneller der Zug fährt.
@hilfe Wie groß ist die Beschleunigung, wenn sich die Geschwindigkeit nicht ändert?
@loesung
Die Geschwindigkeit bleibt nach Betrag und Richtung gleich, also ist $a = 0$. Nach dem zweiten Gesetz ist dann auch die resultierende Kraft null. Es wirken durchaus Kräfte, sie heben sich nur auf: Antrieb gegen Widerstand, Gewichtskraft gegen Stützkraft der Schienen.
@fehler Eine größere Antriebskraft würde den Zug schneller machen. Zum Beibehalten einer Geschwindigkeit genügt es, die Widerstände auszugleichen.
:::

:::aufgabe Kraft und Gegenkraft | 2
Ein Buch liegt auf einem Tisch. Welche Kraft gehört nach dem Wechselwirkungsgesetz zur Gewichtskraft des Buches?
@wahl
( ) die Kraft, mit der der Tisch das Buch nach oben drückt
( ) die Kraft, mit der das Buch auf den Tisch drückt
(x) die Kraft, mit der das Buch die Erde anzieht
( ) keine, denn das Buch ruht
@hilfe Formuliere: „Körper A übt auf Körper B eine Kraft aus.“ Vertausche dann A und B.
@loesung
Die Gewichtskraft ist die Kraft, mit der die **Erde** das **Buch** anzieht. Vertauscht man die Körper, erhält man: Das **Buch** zieht die **Erde** an, gleich stark und nach oben gerichtet. Wegen der riesigen Masse der Erde merkt man davon nichts.
@fehler Die Stützkraft des Tisches ist zwar gleich groß, wirkt aber auf denselben Körper. Das ist Kräftegleichgewicht.
:::

:::aufgabe Kiste auf der Rampe | 2
Eine Kiste mit 30 kg steht auf einer Rampe mit 15° Neigung. Berechne die Hangabtriebskraft in N.
@zahl 76.2 0.6 N
@hilfe Zeichne das Kräftedreieck. Liegt die Hangabtriebskraft dem Winkel gegenüber oder an ihm an?
@loesung
$F_H = m\,g\,\sin\alpha = 30\,\mathrm{kg}\cdot 9{,}81\,\mathrm{N/kg}\cdot\sin 15° \approx 76{,}2\,\mathrm{N}$

Um die Kiste ohne Reibung zu halten, genügen also 76 N statt der vollen Gewichtskraft von 294 N.
@fehler Mit dem Kosinus erhält man 284 N, das ist die Normalkraft. Ein sehr falscher Wert entsteht, wenn der Taschenrechner auf Bogenmaß steht.
:::

:::aufgabe Skifahrer am Hang | 2
Eine Skifahrerin startet aus der Ruhe auf einem 20° geneigten Hang und gleitet 50 m hinab. Die Reibungszahl beträgt 0,05, der Luftwiderstand wird vernachlässigt. Berechne ihre Geschwindigkeit nach 50 m in m/s.
@zahl 17.0 0.2 m/s
@hilfe Berechne zuerst die Beschleunigung. Die Masse brauchst du nicht. Danach hilft die Gleichung aus dem Vorwissen ohne Zeit.
@loesung
Beschleunigung: Hangabtrieb minus Reibung, geteilt durch die Masse.

$$a = g(\sin\alpha - \mu\cos\alpha) = 9{,}81\,\mathrm{m/s^2}\cdot(0{,}3420 - 0{,}05\cdot 0{,}9397) \approx 2{,}89\,\mathrm{m/s^2}$$

Geschwindigkeit nach $s = 50$ m:

$$v = \sqrt{2\,a\,s} = \sqrt{2\cdot 2{,}89\,\mathrm{m/s^2}\cdot 50\,\mathrm{m}} \approx 17{,}0\,\mathrm{m/s}$$

Das sind rund 61 km/h. Mit Luftwiderstand wäre sie langsamer.
@fehler Lässt man die Reibung weg, erhält man 18,3 m/s.
:::

:::aufgabe Atwood im Unterricht | 3
An einer Fallmaschine hängen $m_1 = 0{,}52$ kg und $m_2 = 0{,}48$ kg. Der schwerere Körper sinkt aus der Ruhe um 0,60 m und braucht dafür 1,80 s.

a) Berechne die Beschleunigung aus der Messung.

b) Berechne die Beschleunigung, die ohne Reibung zu erwarten ist.

c) Nenne zwei Ursachen für die Abweichung.
@hilfe Für a) gilt die Gleichung für den Weg bei gleichmäßiger Beschleunigung. Für b): Welche Kraft beschleunigt, und welche Masse wird beschleunigt?
@loesung
a) Aus $s = \frac{a}{2}t^2$ folgt
$$a = \frac{2s}{t^2} = \frac{2\cdot 0{,}60\,\mathrm{m}}{(1{,}80\,\mathrm{s})^2} \approx 0{,}37\,\mathrm{m/s^2}$$

b) Es beschleunigt die Differenz der Gewichtskräfte, beschleunigt wird die gesamte Masse:
$$a = \frac{m_1 - m_2}{m_1 + m_2}\,g = \frac{0{,}04\,\mathrm{kg}}{1{,}00\,\mathrm{kg}}\cdot 9{,}81\,\mathrm{m/s^2} \approx 0{,}39\,\mathrm{m/s^2}$$

c) Der Messwert ist etwa 6 % kleiner. Reibung im Rollenlager und Luftwiderstand verringern die beschleunigende Kraft. Außerdem muss auch die Rolle in Drehung versetzt werden, was die Formel nicht berücksichtigt. Dazu kommt die Reaktionszeit beim Stoppen.
@fehler In b) nur durch $m_1$ zu teilen. Der Faden verbindet beide Körper, also werden beide beschleunigt.
:::

:::aufgabe Rakete im leeren Raum | 3
Jemand behauptet: „Eine Rakete kann im Weltall nicht beschleunigen, weil dort nichts ist, wovon sie sich abstoßen kann.“ Nimm Stellung und erkläre den Antrieb mit den Newton’schen Gesetzen. Begründe auch, warum die Beschleunigung bei gleicher Schubkraft im Lauf des Fluges zunimmt.
@hilfe Zwischen welchen zwei Körpern wirken die Kräfte? Was passiert mit der Masse der Rakete?
@loesung
Die Behauptung ist falsch. Erwartete Punkte:

- **Wechselwirkung:** Die Rakete stößt Verbrennungsgase nach hinten aus, sie übt also eine Kraft auf das Gas aus. Nach dem dritten Gesetz übt das Gas eine gleich große Kraft nach vorn auf die Rakete aus. Partner der Wechselwirkung ist das eigene Gas, nicht die Umgebungsluft.
- **Beschleunigung:** Diese Schubkraft beschleunigt die Rakete nach $a = \frac{F}{m}$.
- **Zunahme:** Durch den verbrauchten Treibstoff sinkt $m$. Bei gleicher Kraft wächst deshalb $a$.
- **Nach Brennschluss:** Im leeren Raum fern von anderen Körpern fliegt die Rakete nach dem Trägheitsgesetz mit konstanter Geschwindigkeit weiter.
@fehler Die Kräfte auf Rakete und Gas gegeneinander aufzurechnen. Sie wirken auf zwei verschiedene Körper.
:::
