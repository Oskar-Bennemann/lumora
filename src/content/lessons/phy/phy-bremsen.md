---
id: phy-bremsen
fach: phy
titel: Bremsen im Straßenverkehr
kurz: Warum ein bisschen mehr Tempo den Anhalteweg stark verlängert und wie Gurt, Helm und Knautschzone schützen.
minuten: 40
folge: 20
tags: Anhalteweg, Bremsweg, Reaktionsweg, Reaktionszeit, Bremsverzögerung, Bremskraft, Faustregel, Sicherheitsgurt, Knautschzone, ABS
quellen: lp-phy, openstax-phy
lehrplan: Klasse 10, Lernbereich 1: Newton’sche Gesetze und deren Anwendung. Beurteilen von Gefahren bei Bremsvorgängen, Bremsverzögerung, Bremsweg, Bremskraft (verbindlich)
geprueft: 25.12.2026
---
# Ein Kind, 13 Meter voraus
Ein Kind läuft 13 m vor einem Auto auf die Straße. Fährt das Auto 30 km/h, kommt es auf trockener Straße gerade noch zum Stehen. Bei 50 km/h hat der Fahrer an derselben Stelle noch nicht einmal begonnen zu bremsen. Das Auto trifft das Kind mit voller Geschwindigkeit.

Solche Aussagen kann man nachrechnen. Man braucht dafür nur die Bewegungsgesetze aus Klasse 9 und $F = m\cdot a$ aus der Lektion [Newton’sche Gesetze](#/lektion/phy-newton).

Am Ende kannst du …

- Reaktionsweg, Bremsweg und Anhalteweg unterscheiden und berechnen,
- die Formel für den Bremsweg herleiten,
- Bremsverzögerung und Bremskraft bestimmen,
- die Faustregeln der Fahrschule anwenden und beurteilen,
- physikalisch erklären, wie Gurt, Helm und Knautschzone schützen.

# Der Anhalteweg hat zwei Teile
Zwischen dem Erkennen der Gefahr und dem Stillstand liegen zwei Phasen:

1. **Reaktionsphase:** Man muss die Gefahr erkennen, sich entscheiden und den Fuß umsetzen. Dafür vergeht die **Reaktionszeit** $t_R$. Das Auto fährt währenddessen ungebremst weiter und legt den **Reaktionsweg** zurück.
2. **Bremsphase:** Das Auto wird langsamer und legt bis zum Stillstand den **Bremsweg** zurück.

:::merke Anhalteweg
Anhalteweg = Reaktionsweg + Bremsweg. Der Reaktionsweg wächst proportional zur Geschwindigkeit, der Bremsweg mit ihrem Quadrat.
:::

## Reaktionsweg
In der Reaktionsphase ist die Bewegung gleichförmig. Also gilt

$$s_R = v\cdot t_R$$

Im Straßenverkehr rechnet man oft mit $t_R = 1$ s. Bei 50 km/h sind das knapp 14 m, auf denen noch gar nichts passiert. Müdigkeit, Alkohol und Ablenkung verlängern die Reaktionszeit deutlich.

:::fehler km/h nicht umgerechnet
In alle Formeln gehört die Geschwindigkeit in m/s. Eine Stunde hat 3600 s, ein Kilometer 1000 m, deshalb gilt: km/h **geteilt durch 3,6** ergibt m/s. 50 km/h sind 13,9 m/s. Setzt man 50 ein, wird der Bremsweg fast 13-mal zu lang.
:::

# Bremsweg herleiten
Beim Bremsen nimmt die Geschwindigkeit ab. Wie stark, gibt die **Bremsverzögerung** $a$ an. $8\,\mathrm{m/s^2}$ bedeutet: In jeder Sekunde sinkt die Geschwindigkeit um 8 m/s. Wir nehmen an, dass $a$ während des Bremsens konstant bleibt, und rechnen mit dem Betrag.

**Schritt 1: Bremszeit.** Die Geschwindigkeit muss von $v$ auf 0 sinken. Pro Sekunde schafft das Auto $a$, also dauert es

$$t_B = \frac{v}{a}$$

**Schritt 2: Weg aus dem v(t)-Diagramm.** Der zurückgelegte Weg ist die Fläche unter dem Graphen im $v(t)$-Diagramm. Beim gleichmäßigen Bremsen ist der Graph eine fallende Gerade von $v$ bis 0. Die Fläche ist ein rechtwinkliges Dreieck mit der Höhe $v$ und der Grundseite $t_B$:

$$s_B = \frac{1}{2}\cdot v\cdot t_B$$

Anschaulich heißt das: Das Auto fährt im Mittel mit halber Anfangsgeschwindigkeit.

**Schritt 3: Einsetzen.** Mit $t_B = \frac{v}{a}$ fällt die Zeit heraus:

$$s_B = \frac{1}{2}\cdot v\cdot\frac{v}{a} = \frac{v^2}{2a}$$

:::formel Reaktionsweg, Bremsweg, Anhalteweg
$$s_R = v\cdot t_R \qquad s_B = \frac{v^2}{2a} \qquad s_A = v\cdot t_R + \frac{v^2}{2a}$$

- $v$: Geschwindigkeit zu Beginn in m/s
- $t_R$: Reaktionszeit in s
- $a$: Betrag der Bremsverzögerung in $\mathrm{m/s^2}$

Gilt bei konstanter Verzögerung, konstanter Geschwindigkeit während der Reaktion und Bremsen bis zum Stillstand.
:::

Im Bremsweg steht $v^2$. Deshalb bewirkt doppelte Geschwindigkeit den **vierfachen** Bremsweg, dreifache Geschwindigkeit den neunfachen.

:::aufklappen Zweiter Weg zur gleichen Formel: über die Energie
Beim Bremsen wird die gesamte kinetische Energie des Autos durch die Reibungsarbeit der Bremskraft in thermische Energie umgewandelt:

$$\frac{1}{2}\,m\,v^2 = F_B\cdot s_B$$

Nach dem zweiten Newton’schen Gesetz ist $F_B = m\cdot a$. Einsetzen ergibt

$$\frac{1}{2}\,m\,v^2 = m\cdot a\cdot s_B$$

Auf beiden Seiten kürzt sich $m$, und es bleibt $s_B = \frac{v^2}{2a}$. Dieser Weg zeigt auch, **warum** das Quadrat auftritt: Bei doppeltem Tempo steckt viermal so viel Energie im Auto, und bei gleicher Bremskraft braucht es den vierfachen Weg, um sie umzuwandeln.
:::

:::beispiel Anhalteweg bei 50 km/h
Trockene Straße mit $a = 8\,\mathrm{m/s^2}$, Reaktionszeit 1 s. Umrechnen: $v = 50 : 3{,}6 = 13{,}89\,\mathrm{m/s}$

$$s_R = 13{,}89\,\mathrm{m/s}\cdot 1\,\mathrm{s} \approx 13{,}9\,\mathrm{m}$$

$$s_B = \frac{(13{,}89\,\mathrm{m/s})^2}{2\cdot 8\,\mathrm{m/s^2}} \approx 12{,}1\,\mathrm{m}$$

$$s_A \approx 25{,}9\,\mathrm{m}$$

Bei 30 km/h ergeben sich 8,3 m und 4,3 m, zusammen 12,7 m. Das ist weniger als der Reaktionsweg bei 50 km/h.
:::

Untersuche am Modell drei Fragen und notiere die Werte:

1. Trocken, 1 s Reaktionszeit: Wie ändern sich Reaktionsweg und Bremsweg von 50 auf 100 km/h?
2. 50 km/h, trocken: Was kostet eine Reaktionszeit von 2 s statt 1 s?
3. 50 km/h, 1 s: Wie lang wird der Anhalteweg auf Schnee?

::vis bremsen

**Auswertung:** Der Reaktionsweg verdoppelt sich von 13,9 m auf 27,8 m. Der Bremsweg vervierfacht sich von 12,1 m auf 48,2 m. Eine Sekunde Ablenkung kostet bei 50 km/h weitere 13,9 m. Auf Schnee ($a = 2\,\mathrm{m/s^2}$) wächst der Anhalteweg auf gut 62 m.

Das Diagramm im Modell zeigt $v$ über dem **Weg**, nicht über der Zeit. Die Kurve fällt zuerst flach und am Ende steil. Das Auto verliert also auf den ersten Metern des Bremswegs wenig Tempo und auf den letzten viel. Wer den Bremsweg nicht ganz schafft, prallt deshalb noch erstaunlich schnell auf.

# Bremskraft: Was das Auto wirklich bremst
Die Bremse hält die Räder zurück. Verzögert wird das Auto aber durch die Kraft zwischen Reifen und Straße, die **Bremskraft**. Nach dem zweiten Newton’schen Gesetz gilt

$$F_B = m\cdot a$$

Ein Auto mit 1400 kg braucht für $a = 8\,\mathrm{m/s^2}$ also $F_B = 11\,200$ N. Diese Kraft ist begrenzt: Auf waagerechter Straße kann sie höchstens so groß werden wie die Haftreibung $\mu\cdot m\cdot g$. Setzt man das gleich, folgt für die größte mögliche Verzögerung

$$m\cdot a_{max} = \mu\cdot m\cdot g \quad\Rightarrow\quad a_{max} = \mu\cdot g$$

Die Masse kürzt sich heraus. Entscheidend ist die Reibungszahl, also der Zustand von Straße und Reifen. Nässe, Schnee, Eis und abgefahrene Reifen verkleinern sie.

| Fahrbahn | typische Verzögerung | Bremsweg bei 50 km/h |
|---|---|---|
| trocken | $8\,\mathrm{m/s^2}$ | 12,1 m |
| nass | $5{,}5\,\mathrm{m/s^2}$ | 17,5 m |
| Schnee | $2\,\mathrm{m/s^2}$ | 48,2 m |
| Eis | $1\,\mathrm{m/s^2}$ | 96,5 m |

Die Verzögerungen sind Richtwerte. Reifen, Temperatur und Belag verändern sie.

:::info Beladung und ABS
Die Rechnung $a_{max} = \mu g$ gilt nur, solange die Bremsanlage genug Kraft aufbringt. Bei einem überladenen Fahrzeug oder heißen Bremsen ist das nicht sicher, dann verlängert sich der Bremsweg doch.

Blockieren die Räder, rutscht der Reifen. Die Gleitreibung ist meist kleiner als die Haftreibung, und ein rutschendes Rad lässt sich nicht mehr lenken. Das **Antiblockiersystem** (ABS) löst die Bremse in schneller Folge kurz und verhindert so das Blockieren. Der wichtigste Gewinn ist, dass man beim Vollbremsen noch ausweichen kann.
:::

# Reaktionszeit selbst messen
Du brauchst ein Lineal und eine zweite Person. Sie hält das Lineal senkrecht, die Null zwischen deinen geöffneten Fingern. Ohne Ankündigung lässt sie los, du greifst zu und liest den Fallweg $s$ ab.

Das Lineal fällt frei, also gilt $s = \frac{g}{2}t^2$. Umstellen nach der Zeit:

$$t = \sqrt{\frac{2s}{g}}$$

Bei 20 cm Fallweg ergibt das $t = \sqrt{\frac{0{,}40\,\mathrm{m}}{9{,}81\,\mathrm{m/s^2}}} \approx 0{,}20$ s. Miss mindestens zehnmal und bilde den Mittelwert aus den Zeiten.

Im Straßenverkehr ist die Reaktionszeit viel länger. Beim Lineal weißt du, was kommt, und deine Finger sind bereit. Auf der Straße musst du die Gefahr erst erkennen und dann den Fuß vom Gas auf die Bremse setzen, außerdem spricht die Bremse nicht sofort an.

# Faustregeln der Fahrschule
In der Fahrschule rechnet man im Kopf, mit der Geschwindigkeit in km/h und dem Ergebnis in Metern:

:::formel Faustregeln (v in km/h, Weg in m)
- Reaktionsweg: $\frac{v}{10}\cdot 3$
- Bremsweg: $\frac{v}{10}\cdot\frac{v}{10}$
- Bremsweg bei einer Gefahrenbremsung: die Hälfte davon

Grobe Näherung für trockene, ebene Straße und etwa 1 s Reaktionszeit.
:::

Bei 50 km/h liefert das 15 m Reaktionsweg und 25 m Bremsweg, zusammen 40 m. Bei einer Gefahrenbremsung sind es $15\,\mathrm{m} + 12{,}5\,\mathrm{m} = 27{,}5$ m, was gut zur Rechnung oben passt.

:::vertiefung Welche Physik in der Faustregel steckt
Ist $v$ die Geschwindigkeit in m/s, dann ist die Tachozahl $3{,}6\,v$. Für die Faustregeln heißt das:

- Reaktionsweg: $0{,}3\cdot 3{,}6\,v = 1{,}08\,v$. Das entspricht einer Reaktionszeit von 1,08 s.
- Bremsweg: $(0{,}36\,v)^2 = 0{,}1296\,v^2$. Vergleicht man mit $\frac{v^2}{2a}$, folgt $a = \frac{1}{2\cdot 0{,}1296} \approx 3{,}9\,\mathrm{m/s^2}$. Das ist eine normale, kräftige Bremsung.
- Gefahrenbremsung: halber Weg, also doppelte Verzögerung von etwa $7{,}7\,\mathrm{m/s^2}$. Das schaffen Autos auf trockener Straße, auf nasser oder glatter nicht.
:::

:::alltag Abstand halten
Fährt ein Auto vor dir und bremst voll, legt es ebenfalls einen Bremsweg zurück. Du brauchst deshalb mindestens den Reaktionsweg als Abstand. Außerorts gilt die Regel „halber Tacho in Metern“: bei 100 km/h also 50 m. Der Reaktionsweg beträgt dort 27,8 m, es bleibt eine Reserve.
:::

# Wenn der Weg nicht reicht: Aufprall und Schutz
Bei einem Unfall ist der Bremsweg vorgegeben, und zwar sehr kurz. Aus $s_B = \frac{v^2}{2a}$ folgt durch Umstellen $a = \frac{v^2}{2s}$ und mit $F = m\cdot a$

$$F = \frac{m\cdot v^2}{2\,s}$$

Masse und Geschwindigkeit stehen im Moment des Unfalls fest. Verkleinern lässt sich die Kraft nur, indem man den **Bremsweg des Körpers verlängert**. Genau das tun die Schutzsysteme.

:::beispiel Aufprall mit 50 km/h, mit und ohne Gurt
Ein Auto fährt mit 13,9 m/s gegen eine Wand. Die Zahlen sind Modellannahmen: Der Insasse (70 kg) wird gleichmäßig abgebremst.

**Mit Gurt:** Er macht den Bremsweg der Knautschzone mit, dazu gibt der Gurt etwas nach. Angenommen werden 0,60 m.
$$a = \frac{(13{,}89\,\mathrm{m/s})^2}{2\cdot 0{,}60\,\mathrm{m}} \approx 161\,\mathrm{m/s^2} \qquad F = 70\,\mathrm{kg}\cdot 161\,\mathrm{m/s^2} \approx 11\,\mathrm{kN}$$

**Ohne Gurt:** Nach dem Trägheitsgesetz fliegt er mit 13,9 m/s weiter, während das Auto schon steht. Erst Lenkrad oder Scheibe bremsen ihn, auf vielleicht 0,05 m.
$$a \approx 1900\,\mathrm{m/s^2} \qquad F \approx 135\,\mathrm{kN}$$

Der zwölfte Teil des Weges bedeutet die zwölffache Kraft. 11 kN sind schwer, aber meist überlebbar, 135 kN nicht.
:::

- **Knautschzone:** Vorn und hinten verformt sich das Auto planmäßig. Dadurch wird der Bremsweg der stabilen Fahrgastzelle länger, und kinetische Energie wird in Verformung umgewandelt.
- **Sicherheitsgurt:** Er verbindet den Körper früh mit dem Auto, sodass er dessen Bremsweg mitmacht. Er verteilt die Kraft außerdem auf Becken und Brustkorb.
- **Airbag:** Er ergänzt den Gurt, verlängert den Bremsweg des Kopfes und verteilt die Kraft auf eine größere Fläche.
- **Helm:** Der Hartschaum im Inneren wird zusammengedrückt. So wird der Kopf auf wenigen Zentimetern statt auf wenigen Millimetern abgebremst. Nach einem Sturz ist der Schaum verbraucht, der Helm muss ersetzt werden.

In **Crashtests** misst man mit Sensoren in Puppen, welche Beschleunigungen Kopf und Brust erfahren.

:::alltag Vergleich mit einem Sturz
Ein Körper erreicht beim freien Fall aus der Höhe $h = \frac{v^2}{2g}$ die Geschwindigkeit $v$. Für 50 km/h sind das $\frac{(13{,}89\,\mathrm{m/s})^2}{2\cdot 9{,}81\,\mathrm{m/s^2}} \approx 9{,}8$ m. Ein Aufprall mit 50 km/h entspricht also einem Sturz aus etwa dem dritten Stock. Niemand kann sich dabei mit den Armen abstützen.
:::

# Gefahren beurteilen
Bei Beurteilungsaufgaben reicht eine Zahl nicht. Gehe so vor:

1. **Größe berechnen**, die zur Frage gehört, etwa den Anhalteweg oder die Restgeschwindigkeit.
2. **Mit der Situation vergleichen**: Wie weit ist das Hindernis entfernt?
3. **Annahmen prüfen**: Reaktionszeit, Fahrbahn, Gefälle. Was ändert sich, wenn sie ungünstiger sind?
4. **Urteil formulieren** und eine Folgerung nennen, zum Beispiel ein angepasstes Tempo.

:::formel Restgeschwindigkeit
$$v_{Rest} = \sqrt{v^2 - 2\,a\,s}$$

- $s$: Weg, auf dem schon gebremst wurde, ohne Reaktionsweg

Gilt bei konstanter Verzögerung und nur, solange $s$ kleiner als der Bremsweg ist.
:::

Die Formel folgt aus der Energiebilanz: $\frac{1}{2}mv_{Rest}^2 = \frac{1}{2}mv^2 - m\,a\,s$. Teilt man durch $\frac{1}{2}m$ und zieht die Wurzel, steht sie da.

# Das Wichtigste
:::begriffe
Reaktionszeit :: Zeit vom Erkennen einer Gefahr bis zum Beginn des Bremsens
Reaktionsweg :: Strecke, die während der Reaktionszeit ungebremst zurückgelegt wird
Bremsverzögerung :: Betrag der Beschleunigung beim Bremsen, Abnahme der Geschwindigkeit je Sekunde
Bremsweg :: Strecke vom Beginn des Bremsens bis zum Stillstand
Anhalteweg :: Summe aus Reaktionsweg und Bremsweg
Bremskraft :: Kraft zwischen Reifen und Straße, die das Fahrzeug verzögert
Knautschzone :: Fahrzeugteil, der sich beim Aufprall verformt und den Bremsweg der Insassen verlängert
:::

:::merke Tempo und Bremsweg
Doppelte Geschwindigkeit bedeutet doppelten Reaktionsweg, aber vierfachen Bremsweg.
:::

:::merke Schutz beim Aufprall
Je länger der Weg ist, auf dem ein Körper abgebremst wird, desto kleiner ist die Kraft auf ihn.
:::

# Aufgaben
:::aufgabe Faustregel anwenden | 1
Berechne mit den Faustregeln der Fahrschule den Anhalteweg in m bei 70 km/h und normaler Bremsung.
@zahl 70 0.5 m
@hilfe Berechne beide Teilwege einzeln und addiere sie.
@loesung
Reaktionsweg: $\frac{70}{10}\cdot 3 = 21$ m

Bremsweg: $\frac{70}{10}\cdot\frac{70}{10} = 49$ m

Anhalteweg: $21\,\mathrm{m} + 49\,\mathrm{m} = 70$ m
@fehler Nur 49 m anzugeben. Das ist der Bremsweg ohne Reaktion.
:::

:::aufgabe Doppeltes Tempo | 1
Ein Auto fährt 60 km/h statt 30 km/h. Fahrbahn und Reaktionszeit bleiben gleich. Welche Aussagen stimmen?
@wahl
[x] Der Reaktionsweg verdoppelt sich.
[ ] Der Bremsweg verdoppelt sich.
[x] Der Bremsweg vervierfacht sich.
[ ] Der Anhalteweg vervierfacht sich.
[x] Die Bremszeit verdoppelt sich.
@hilfe Schau dir an, in welcher Potenz $v$ in jeder der Formeln vorkommt.
@loesung
$s_R = v\,t_R$ und $t_B = \frac{v}{a}$ sind proportional zu $v$, beide verdoppeln sich. $s_B = \frac{v^2}{2a}$ wächst mit dem Quadrat, also auf das Vierfache. Der Anhalteweg ist die Summe aus einem verdoppelten und einem vervierfachten Teil. Er wächst deshalb auf mehr als das Doppelte, aber weniger als das Vierfache.
:::

:::aufgabe Verzögerung bestimmen | 1
Ein Auto kommt aus 90 km/h in 4,0 s gleichmäßig zum Stehen. Berechne die Bremsverzögerung in m/s².
@zahl 6.25 0.05 m/s²
@hilfe Rechne zuerst in m/s um. Wie viel Geschwindigkeit geht je Sekunde verloren?
@loesung
$v = 90 : 3{,}6 = 25\,\mathrm{m/s}$

$$a = \frac{v}{t_B} = \frac{25\,\mathrm{m/s}}{4{,}0\,\mathrm{s}} = 6{,}25\,\mathrm{m/s^2}$$
@fehler $90 : 4 = 22{,}5$ ist die Abnahme in km/h je Sekunde, nicht in m/s².
:::

:::aufgabe Lineal gefangen | 2
Beim Linealversuch greifst du nach 17 cm Fallweg zu. Berechne deine Reaktionszeit in s.
@zahl 0.186 0.005 s
@hilfe Das Lineal fällt frei. Den Weg musst du in Meter umrechnen.
@loesung
$$t = \sqrt{\frac{2s}{g}} = \sqrt{\frac{2\cdot 0{,}17\,\mathrm{m}}{9{,}81\,\mathrm{m/s^2}}} \approx 0{,}186\,\mathrm{s}$$
@fehler Mit 17 statt 0,17 erhält man 1,86 s. Daran erkennt man den Einheitenfehler, denn in dieser Zeit wäre ein Lineal längst am Boden.
:::

:::aufgabe Nötige Bremskraft | 2
Ein Auto (1500 kg) fährt 72 km/h und soll auf 40 m Bremsweg zum Stehen kommen. Berechne die nötige Bremskraft in N.
@zahl 7500 50 N
@hilfe Stelle die Formel für den Bremsweg nach der Verzögerung um. Dann hilft das zweite Newton’sche Gesetz.
@loesung
$v = 72 : 3{,}6 = 20\,\mathrm{m/s}$

Aus $s_B = \frac{v^2}{2a}$ folgt
$$a = \frac{v^2}{2\,s_B} = \frac{(20\,\mathrm{m/s})^2}{2\cdot 40\,\mathrm{m}} = 5{,}0\,\mathrm{m/s^2}$$

$$F_B = m\cdot a = 1500\,\mathrm{kg}\cdot 5{,}0\,\mathrm{m/s^2} = 7500\,\mathrm{N}$$

Diese Verzögerung ist auch auf nasser Straße etwa erreichbar, auf Schnee nicht.
:::

:::aufgabe Landstraße bei Regen | 2
Ein Auto fährt bei Regen 80 km/h. Reaktionszeit 1,0 s, Bremsverzögerung 5,5 m/s². Berechne den Anhalteweg in m.
@zahl 67.1 0.6 m
@hilfe Zwei Teilwege, beide mit $v$ in m/s.
@loesung
$v = 80 : 3{,}6 = 22{,}22\,\mathrm{m/s}$

$s_R = 22{,}22\,\mathrm{m/s}\cdot 1{,}0\,\mathrm{s} = 22{,}2\,\mathrm{m}$

$$s_B = \frac{(22{,}22\,\mathrm{m/s})^2}{2\cdot 5{,}5\,\mathrm{m/s^2}} \approx 44{,}9\,\mathrm{m}$$

$s_A \approx 67{,}1$ m. Reicht die Sicht nicht so weit, ist das Tempo zu hoch.
:::

:::aufgabe Restgeschwindigkeit | 3
Ein Kind läuft 20 m vor einem Auto auf die Straße. Das Auto fährt 50 km/h, die Reaktionszeit beträgt 1,0 s, die Verzögerung 8,0 m/s². Mit welcher Geschwindigkeit in km/h erreicht das Auto die Stelle?
@zahl 35 1 km/h
@hilfe Wie viele der 20 m bleiben zum Bremsen übrig, wenn der Reaktionsweg abgezogen ist?
@loesung
$v = 13{,}89\,\mathrm{m/s}$, der Reaktionsweg ist 13,89 m. Zum Bremsen bleiben $20\,\mathrm{m} - 13{,}89\,\mathrm{m} = 6{,}11$ m.

$$v_{Rest} = \sqrt{(13{,}89\,\mathrm{m/s})^2 - 2\cdot 8{,}0\,\mathrm{m/s^2}\cdot 6{,}11\,\mathrm{m}} \approx 9{,}75\,\mathrm{m/s}$$

Das sind $9{,}75\cdot 3{,}6 \approx 35$ km/h. Mit 30 km/h (Anhalteweg 12,7 m) wäre das Auto mehr als 7 m vor dem Kind zum Stehen gekommen.
@fehler Die vollen 20 m als Bremsweg einzusetzen. Dann wird der Ausdruck unter der Wurzel negativ, was bedeuten würde, dass das Auto vorher steht.
:::

:::aufgabe Behauptung prüfen | 3
„Mein Auto ist nur halb so schwer wie deins, also steht es bei gleichem Tempo auch nach der halben Strecke.“ Beurteile die Aussage mit einer Herleitung und nenne einen Umstand, unter dem die Masse doch eine Rolle spielt.
@hilfe Setze die größte mögliche Bremskraft gleich $m\cdot a$. Was passiert mit der Masse?
@loesung
Die Aussage ist falsch. Auf waagerechter Straße begrenzt die Haftreibung die Bremskraft: $F_{max} = \mu\,m\,g$. Mit $F = m\,a$ folgt $a_{max} = \mu\,g$ und daraus

$$s_B = \frac{v^2}{2\,\mu\,g}$$

Die Masse kommt nicht mehr vor. Das schwerere Auto braucht zwar die doppelte Bremskraft, seine Räder werden aber auch doppelt so stark auf die Straße gepresst.

Die Masse spielt eine Rolle, wenn nicht die Haftung, sondern die Bremsanlage die Grenze setzt, etwa bei Überladung, defekten oder überhitzten Bremsen. Dann ist $F$ fest vorgegeben, und $a = \frac{F}{m}$ wird bei großer Masse kleiner. Ebenso richtig: Beim Aufprall steckt im schwereren Auto bei gleichem Tempo mehr kinetische Energie.
:::

:::aufgabe Gurt und Knautschzone | 2
Erkläre, warum eine Knautschzone allein ohne Sicherheitsgurt den Insassen kaum hilft.
@hilfe Was macht der Körper des Insassen nach dem Trägheitsgesetz, während die Karosserie zusammengedrückt wird?
@loesung
Die Knautschzone verlängert den Bremsweg der **Fahrgastzelle**. Der Insasse ist ohne Gurt aber kaum mit ihr verbunden. Nach dem Trägheitsgesetz bewegt er sich fast mit der ursprünglichen Geschwindigkeit weiter, während das Auto schon langsamer wird. Er prallt dann auf Lenkrad oder Scheibe und wird auf wenigen Zentimetern abgebremst.

Wegen $F = \frac{m\,v^2}{2s}$ führt der sehr kurze Weg zu einer sehr großen Kraft. Der Gurt überträgt die Bremskraft früh auf den Körper, sodass dieser den langen Bremsweg der Zelle mitmacht. Erst dadurch wirkt die Knautschzone auch für ihn.
@fehler „Der Gurt hält einen fest“ genügt nicht. Entscheidend ist der längere Bremsweg und damit die kleinere Kraft.
:::
