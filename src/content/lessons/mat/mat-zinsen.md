---
id: mat-zinsen
fach: mat
titel: Zinsen und Zinseszins, Kredit und Tilgung
kurz: Wie Guthaben und Schulden wachsen, warum Zinseszins exponentiell ist und was ein Kredit wirklich kostet.
minuten: 45
folge: 80
tags: Zinsrechnung, Zinssatz, Kapital, Zinseszins, Kredit, Tilgungsplan, Rate, Restschuld, Tabellenkalkulation, Verdopplungszeit
quellen: lp-mat, vwv-blf
lehrplan: Klasse 10, Lernbereich 5: Vernetzung – Zinsrechnung. Zinsen ohne und mit Zinseszins, Einsatz von Tabellenkalkulation, Kredit und Tilgung (verbindlich)
geprueft: 25.12.2026
---
# Geld hat einen Preis
Wer Geld verleiht, kann es in dieser Zeit nicht selbst ausgeben und trägt das Risiko, es nicht zurückzubekommen. Dafür verlangt er einen Preis: die **Zinsen**. Legst du Geld bei einer Bank an, verleihst du es an die Bank und erhältst Zinsen. Nimmst du einen Kredit auf, zahlst du sie.

Die Mathematik dahinter kennst du schon: Prozentrechnung und exponentielles Wachstum. Neu ist, wie beides zusammenspielt und wie man damit eigene Entscheidungen prüft, vom Sparkonto bis zur Ratenzahlung für ein Handy.

Am Ende kannst du …

- Zinsen für ein Jahr und für einen Teil des Jahres berechnen,
- Kapitalentwicklung ohne und mit Zinseszins unterscheiden und begründen, welche linear und welche exponentiell ist,
- Anfangskapital, Zinssatz und Laufzeit bestimmen,
- einen Tilgungsplan aufstellen, auch mit einer Tabellenkalkulation,
- Kreditangebote rechnerisch vergleichen und begründet bewerten.

:::info BLF 2027
Der Lernbereich 5 „Vernetzung: Zinsrechnung“ ist verbindlicher Stoff der Klasse 10, aber von der BLF Mathematik im Schuljahr 2026/27 ausgenommen. Prozentrechnung und exponentielles Wachstum selbst gehören zum Prüfungsstoff.
:::

# Zinsen sind Prozentrechnung mit Zeit
Drei Begriffe der Prozentrechnung bekommen hier neue Namen:

| Prozentrechnung | Zinsrechnung |
|---|---|
| Grundwert $G$ | **Kapital** $K$ (Guthaben oder Schuld) |
| Prozentsatz $p\,\%$ | **Zinssatz** $p\,\%$ |
| Prozentwert $W$ | **Zinsen** $Z$ |

Ein Zinssatz gilt immer für einen Zeitraum, normalerweise für ein Jahr. Das wird mit „p. a.“ abgekürzt (lateinisch *per annum*, pro Jahr). Ohne diese Angabe sagt ein Zinssatz nichts aus.

:::formel Jahreszinsen
$$ Z = K \cdot \frac{p}{100} $$
$K$ ist das Kapital, $p$ die Prozentzahl des jährlichen Zinssatzes, $Z$ sind die Zinsen für ein ganzes Jahr.
:::

Liegt das Geld nur einen Teil des Jahres auf dem Konto, gibt es nur den entsprechenden Teil der Zinsen. In vielen Schulaufgaben rechnet man mit 30 Tagen je Monat und 360 Tagen im Jahr. Banken benutzen auch andere Zählweisen, etwa die tatsächlichen Kalendertage.

:::beispiel Zinsen für 75 Tage
1200 € werden zu 4 % p. a. für 75 Tage angelegt, gerechnet mit 360 Tagen im Jahr.

Zinsen für ein Jahr: $1200 \cdot 0{,}04 = 48$ €. Anteil des Jahres: $\frac{75}{360}$.

$$ Z = 48 \cdot \frac{75}{360} = 10 $$
Es gibt 10 € Zinsen.
:::

:::fehler Den Zeitraum übersehen
„1 % Zinsen“ klingt wenig. Sind es 1 % **im Monat**, wächst eine unbezahlte Schuld in einem Jahr auf das $1{,}01^{12} \approx 1{,}127$-Fache. Das sind rund 12,7 % im Jahr. Vergleiche nur Zinssätze, die sich auf denselben Zeitraum beziehen.
:::

# Ohne Zinseszins wächst Kapital linear, mit Zinseszins exponentiell
Was geschieht mit den Zinsen am Ende des Jahres? Es gibt zwei Möglichkeiten.

**Ohne Zinseszins:** Die Zinsen werden ausgezahlt oder getrennt gesammelt. Verzinst wird immer nur das Anfangskapital $K_0$. In jedem Jahr kommt deshalb derselbe Betrag dazu. Gleicher Zuwachs in gleichen Zeiten bedeutet **lineares Wachstum**.

**Mit Zinseszins:** Die Zinsen bleiben auf dem Konto und werden im nächsten Jahr mitverzinst. In jedem Jahr wird das vorhandene Kapital mit demselben Faktor multipliziert. Gleicher Faktor in gleichen Zeiten bedeutet **exponentielles Wachstum**.

Bei 3 % Zinsen sind nach einem Jahr 103 % des Kapitals da. Der **Zinsfaktor** ist $q = 1 + \frac{3}{100} = 1{,}03$. Nach zwei Jahren hat man $K_0 \cdot 1{,}03 \cdot 1{,}03$, nach $n$ Jahren $K_0 \cdot 1{,}03^n$.

:::formel Kapital nach n Jahren
Ohne Zinseszins:
$$ K_n = K_0 \cdot \left(1 + n \cdot \frac{p}{100}\right) $$
Mit Zinseszins:
$$ K_n = K_0 \cdot q^n \quad \text{mit} \quad q = 1 + \frac{p}{100} $$
$K_0$ ist das Anfangskapital, $n$ die Zahl der ganzen Jahre. Beide Formeln setzen einen gleichbleibenden Zinssatz voraus und dass nichts eingezahlt oder abgehoben wird.
:::

:::beispiel 2000 € zu 3 Prozent
| Jahre $n$ | ohne Zinseszins | mit Zinseszins | Unterschied |
|---|---|---|---|
| 1 | 2060,00 € | 2060,00 € | 0,00 € |
| 10 | 2600,00 € | 2687,83 € | 87,83 € |
| 30 | 3800,00 € | 4854,52 € | 1054,52 € |

Nach einem Jahr gibt es keinen Unterschied, weil noch keine Zinsen da sind, die sich verzinsen könnten. Später wächst der Abstand immer schneller.
:::

Rekursiv geschrieben sieht man den Unterschied sofort: $K_{n+1} = K_n + K_0 \cdot \frac{p}{100}$ ohne Zinseszins (immer derselbe Summand) und $K_{n+1} = K_n \cdot q$ mit Zinseszins (immer derselbe Faktor). Das sind eine arithmetische und eine geometrische [Zahlenfolge](#/lektion/mat-folgen).

Stelle im Modell „Sparen“ 5000 € und zuerst 2 %, dann 4 % ein. Notiere jeweils das Kapital mit Zinseszins nach 30 Jahren. Verdoppelt sich der **Gewinn**, wenn sich der Zinssatz verdoppelt?

::vis zinsen

Bei 2 % werden aus 5000 € nach 30 Jahren 9057 €, das ist ein Gewinn von 4057 €. Bei 4 % sind es 16 217 €, also 11 217 € Gewinn. Der Gewinn ist mehr als doppelt so groß, weil auch auf die Zinsen früherer Jahre mehr Zinsen kommen. Ohne Zinseszins wäre er genau doppelt so groß.

# Kapital, Zinssatz und Laufzeit zurückrechnen
Die Zinseszinsformel enthält vier Größen. Kennst du drei davon, kannst du die vierte bestimmen.

- **Anfangskapital:** durch $q^n$ teilen, $K_0 = \frac{K_n}{q^n}$.
- **Zinssatz:** durch $K_0$ teilen, dann die $n$-te Wurzel ziehen, $q = \sqrt[n]{\frac{K_n}{K_0}}$.
- **Laufzeit:** Die Unbekannte steht im Exponenten. Das löst du mit dem [Logarithmus](#/lektion/mat-logarithmus), grafisch oder durch Probieren.

:::beispiel Wann hat sich das Kapital verdoppelt?
Zinssatz 3 % p. a. mit Zinseszins. Gesucht ist $n$ mit $K_0 \cdot 1{,}03^n = 2 \cdot K_0$. Das Anfangskapital kürzt sich:

$$ 1{,}03^n = 2 \quad\Rightarrow\quad n = \frac{\ln 2}{\ln 1{,}03} \approx 23{,}4 $$
Probe: $1{,}03^{23} \approx 1{,}97$ und $1{,}03^{24} \approx 2{,}03$. Bei jährlicher Zinszahlung ist das Doppelte erstmals nach **24 Jahren** erreicht. Wie viel Geld anfangs da war, spielt keine Rolle.
:::

:::info Die 72er-Regel
Für einen Überschlag teilt man 72 durch die Prozentzahl. Bei 3 % ergibt das $72 : 3 = 24$ Jahre. Für Zinssätze von wenigen Prozent bis etwa 10 % passt die Regel gut.
:::

:::fehler Prozente über mehrere Jahre teilen
Wächst ein Kapital in 2 Jahren um 10,25 %, sind das nicht 5,125 % im Jahr. Zinsfaktoren werden multipliziert. Deshalb zieht man die Wurzel: $\sqrt{1{,}1025} = 1{,}05$, also 5 % im Jahr.
:::

:::info Zinsen und Preise
Steigen die Preise, kann man sich für dasselbe Geld weniger kaufen. Bei 3 % Zinsen und 5 % Preissteigerung wächst das Guthaben auf das 1,03-Fache, die Preise auf das 1,05-Fache. Die Kaufkraft beträgt nur noch $\frac{1{,}03}{1{,}05} \approx 98{,}1\,\%$. Man hat mehr Euro, kann sich aber weniger leisten.
:::

# Ein Kredit: Die Rate besteht aus Zinsen und Tilgung
Ein **Kredit** wird meist in gleich hohen Raten zurückgezahlt. Jede Rate hat zwei Teile:

- **Zinsen** auf die Schuld, die noch offen ist,
- **Tilgung**, der Rest der Rate. Nur sie verkleinert die Schuld.

Weil die **Restschuld** sinkt, werden die Zinsen von Jahr zu Jahr kleiner. Die Rate bleibt gleich, also wird die Tilgung größer. Eine solche gleichbleibende Rate heißt **Annuität**.

:::merke Aufbau einer Rate
Rate = Zinsen + Tilgung. Nur die Tilgung verringert die Restschuld.
:::

:::beispiel Tilgungsplan für 3000 €
Zinssatz 6 % p. a., Rate 1000 € am Ende jedes Jahres.

| Jahr | Schuld am Anfang | Zinsen | Tilgung | Rate | Restschuld |
|---|---|---|---|---|---|
| 1 | 3000,00 € | 180,00 € | 820,00 € | 1000,00 € | 2180,00 € |
| 2 | 2180,00 € | 130,80 € | 869,20 € | 1000,00 € | 1310,80 € |
| 3 | 1310,80 € | 78,65 € | 921,35 € | 1000,00 € | 389,45 € |
| 4 | 389,45 € | 23,37 € | 389,45 € | 412,82 € | 0,00 € |

So entsteht eine Zeile: Zinsen $3000 \cdot 0{,}06 = 180$. Tilgung $1000 - 180 = 820$. Restschuld $3000 - 820 = 2180$. Die letzte Rate ist kleiner, weil nur noch Restschuld und Zinsen offen sind.

Gezahlt werden insgesamt 3412,82 €. Der Kredit kostet also **412,82 €**.
:::

Schalte im Modell auf „Kredit tilgen“. Stelle 5000 €, 4 % und eine Rate von 800 € ein und lies Laufzeit und Zinsen ab. Halbiere dann die Rate auf 400 €. Senke sie zuletzt auf 200 €.

Mit 800 € ist der Kredit nach 8 Jahren getilgt und kostet 871 € Zinsen. Mit 400 € dauert es 18 Jahre und kostet 2071 €. Die halbe Rate verlängert die Laufzeit auf **mehr** als das Doppelte, denn am Anfang gehen schon 200 € jeder Rate für Zinsen weg. Bei 200 € deckt die Rate nur noch die Zinsen. Die Schuld wird dann nie kleiner.

:::fehler Gesamtzinsen aus der Anfangsschuld berechnen
$3000 \cdot 0{,}06 \cdot 4 = 720$ € wäre im Beispiel zu viel. Zinsen fallen nur auf die Restschuld an, und die sinkt mit jeder Rate.
:::

# Mit der Tabellenkalkulation planen
Zinspläne bestehen aus vielen gleichen Schritten. Das ist eine typische Aufgabe für eine Tabellenkalkulation: Du schreibst jede Formel einmal und kopierst sie nach unten.

Im folgenden Tilgungsplan stehen der Zinssatz `0,06` in `H1` und die Rate `1000` in `H2`:

| | A | B | C | D | E |
|---|---|---|---|---|---|
| 1 | Jahr | Schuld | Zinsen | Tilgung | Restschuld |
| 2 | 1 | 3000 | `=B2*$H$1` | `=$H$2-C2` | `=B2-D2` |
| 3 | 2 | `=E2` | `=B3*$H$1` | `=$H$2-C3` | `=B3-D3` |

- `B2` ist ein **relativer Bezug**. Beim Kopieren nach unten wird daraus `B3`, `B4` und so weiter.
- `$H$1` ist ein **absoluter Bezug**. Die Dollarzeichen halten ihn fest, weil der Zinssatz für alle Jahre in derselben Zelle steht.

Der Vorteil: Änderst du Zinssatz oder Rate, rechnet sich der ganze Plan neu. In der letzten Zeile musst du aufpassen. Ist die Restschuld mit den Zinsen kleiner als die Rate, liefert die Formel eine negative Restschuld. Dann wird nur noch der offene Betrag gezahlt.

:::vertiefung Regelmäßig sparen
Wird am Ende jedes Jahres zusätzlich ein fester Betrag $R$ eingezahlt, gilt $K_{n+1} = K_n \cdot q + R$. Mit 1000 € Startkapital, 3 % Zinsen und 300 € im Jahr hat man nach einem Jahr 1330 €, nach zwei Jahren 1669,90 € und nach drei Jahren rund 2020 €. Ein Kredit folgt derselben Vorschrift, nur wird die Rate abgezogen: $K_{n+1} = K_n \cdot q - R$.
:::

# Kreditangebote bewerten
Ein Kredit ist weder gut noch schlecht. Er macht möglich, etwas sofort zu nutzen und später zu bezahlen. Das kann sinnvoll sein, zum Beispiel bei einer Ausbildung oder einer Wohnung. Für eine begründete Entscheidung helfen diese Fragen:

1. **Was kostet er insgesamt?** Summe aller Zahlungen minus Kreditbetrag.
2. **Was sagt der effektive Jahreszins?** Er berücksichtigt außer den Zinsen weitere vorgeschriebene Kosten und den Zeitpunkt der Zahlungen. Deshalb eignet er sich zum Vergleichen besser als der reine Sollzinssatz.
3. **Kann ich die Rate auch dann zahlen, wenn etwas dazwischenkommt?**
4. **Hält die Sache länger als der Kredit?** Wer eine Reise drei Jahre lang abbezahlt, zahlt noch, wenn sie längst vorbei ist.

:::alltag „Nur 25 € im Monat“
Werbung nennt gern die kleine Monatsrate und nicht die Summe. 25 € im Monat über 36 Monate sind 900 €. Kostet das Gerät bei Barzahlung 750 €, beträgt der Aufpreis 150 €, also 20 % des Barpreises.
:::

# Das Wichtigste
:::begriffe
Kapital :: Geldbetrag, der verzinst wird, als Guthaben oder als Schuld
Zinssatz :: Prozentsatz, der angibt, welcher Anteil des Kapitals je Zeitraum als Zinsen anfällt
Zinseszins :: Zinsen auf Zinsen, die auf dem Konto geblieben sind
Zinsfaktor :: $q = 1 + \frac{p}{100}$, Faktor für die Entwicklung in einem Jahr
Tilgung :: Teil der Rate, der die Schuld verringert
Restschuld :: Teil des Kredits, der noch zurückgezahlt werden muss
Annuität :: gleichbleibende jährliche Zahlung aus Zinsen und Tilgung
:::

:::merke Linear oder exponentiell
Ohne Zinseszins kommt jedes Jahr derselbe Betrag dazu (linear). Mit Zinseszins wird jedes Jahr mit demselben Faktor multipliziert (exponentiell).
:::

:::merke Zinsfaktoren über mehrere Jahre
Zinsfaktoren mehrerer Jahre werden multipliziert, Prozentsätze nicht addiert.
:::

:::merke Zu kleine Rate
Ist die Rate nicht größer als die Zinsen des ersten Jahres, wird ein Kredit nie getilgt.
:::

# Aufgaben
:::aufgabe Zinsen für ein Jahr | 1
2400 € werden zu 2,5 % p. a. angelegt. Wie viel Euro Zinsen gibt es nach einem Jahr?
@zahl 60 0.001 €
@hilfe Rechne im Kopf über 10 %. Welcher Teil davon sind 2,5 %?
@loesung
$Z = 2400 \cdot 0{,}025 = 60$ €. Im Kopf: 10 % sind 240 €, ein Viertel davon sind 60 €.
:::

:::aufgabe Vierzig Tage im Minus | 1
Ein Konto ist 40 Tage lang mit 3600 € überzogen. Der Zinssatz beträgt 5 % p. a., gerechnet wird mit 360 Tagen im Jahr. Wie viel Euro Zinsen fallen an?
@zahl 20 0.001 €
@hilfe Berechne zuerst die Zinsen für ein ganzes Jahr.
@loesung
Jahreszinsen: $3600 \cdot 0{,}05 = 180$ €. Für 40 Tage: $180 \cdot \frac{40}{360} = 180 \cdot \frac{1}{9} = 20$ €.
@fehler 180 € wären die Zinsen für ein ganzes Jahr.
:::

:::aufgabe Welche Art von Wachstum? | 1
Ein Guthaben von 1000 € wird mit 4 % p. a. verzinst. Die Zinsen werden jedes Jahr **ausgezahlt** und in einem Umschlag gesammelt. Wie wachsen Guthaben und gesammelte Zinsen zusammen?
@wahl
( ) exponentiell, weil ein Prozentsatz vorkommt
(x) linear, weil jedes Jahr 40 € dazukommen
( ) exponentiell, weil jedes Jahr mit 1,04 multipliziert wird
( ) gar nicht, weil das Guthaben bei 1000 € bleibt
@hilfe Wie viel Zinsen gibt es im ersten und wie viel im zweiten Jahr?
@loesung
Verzinst werden immer nur die 1000 € auf dem Konto. Jedes Jahr kommen also genau 40 € in den Umschlag. Gleicher Zuwachs in gleichen Zeiten ist lineares Wachstum. Exponentiell würde es erst, wenn die Zinsen auf dem Konto blieben.
:::

:::aufgabe Fünf Jahre mit Zinseszins | 2
1500 € werden für 5 Jahre zu 4 % p. a. mit Zinseszins angelegt. Wie groß ist das Kapital am Ende? Runde auf Cent.
@zahl 1824.98 0.011 €
@hilfe Bestimme zuerst den Zinsfaktor.
@loesung
$K_5 = 1500 \cdot 1{,}04^5 \approx 1824{,}98$ €
@fehler $1500 \cdot 1{,}2 = 1800$ € lässt den Zinseszins weg.
:::

:::aufgabe Zinssatz gesucht | 2
800 € sind in 2 Jahren mit Zinseszins auf 882 € angewachsen. Der Zinssatz war in beiden Jahren gleich. Wie viel Prozent p. a. waren es?
@zahl 5 0.01 %
@hilfe Mit welchem Faktor wurde das Kapital in zwei Jahren multipliziert? Welche Zahl ergibt mit sich selbst multipliziert diesen Faktor?
@loesung
$q^2 = \frac{882}{800} = 1{,}1025$, also $q = \sqrt{1{,}1025} = 1{,}05$. Der Zinssatz beträgt 5 %.

Die negative Lösung $-1{,}05$ entfällt, weil ein Zinsfaktor positiv ist.
@fehler $10{,}25\,\% : 2 = 5{,}125\,\%$ berücksichtigt nicht, dass sich im zweiten Jahr auch die Zinsen verzinsen.
:::

:::aufgabe Das Eineinhalbfache | 2
Ein Kapital wird zu 3,5 % p. a. mit Zinseszins angelegt. Nach wie vielen **vollen** Jahren ist es erstmals auf mindestens das 1,5-Fache gewachsen?
@zahl 12 0 Jahre
@hilfe Das Anfangskapital kürzt sich. Löse $1{,}035^n = 1{,}5$ mit dem Logarithmus oder durch Probieren.
@loesung
$n = \frac{\ln 1{,}5}{\ln 1{,}035} \approx 11{,}8$. Bei jährlicher Verzinsung zählt das nächste volle Jahr: 12.

Probe: $1{,}035^{11} \approx 1{,}460$ und $1{,}035^{12} \approx 1{,}511$.
:::

:::aufgabe Zweites Kreditjahr | 2
Ein Kredit über 5000 € wird mit 4 % p. a. verzinst. Am Ende jedes Jahres wird eine Rate von 800 € gezahlt. Wie viel Euro beträgt die **Tilgung** im zweiten Jahr?
@zahl 624 0.001 €
@hilfe Berechne zuerst die Restschuld nach dem ersten Jahr.
@loesung
1. Jahr: Zinsen $5000 \cdot 0{,}04 = 200$ €, Tilgung $800 - 200 = 600$ €, Restschuld 4400 €.

2. Jahr: Zinsen $4400 \cdot 0{,}04 = 176$ €, Tilgung $800 - 176 = 624$ €.

Die Tilgung ist um 24 € größer als im ersten Jahr, weil genau diese 24 € an Zinsen wegfallen.
:::

:::aufgabe Fehler in der Tabelle | 2
In `H1` steht der Zinssatz. In `C2` steht die Formel `=B2*H1` und wird nach unten in `C3` und `C4` kopiert. In `C3` erscheint 0 statt der Zinsen. Erkläre die Ursache und gib die richtige Formel für `C2` an.
@hilfe Welche Formel steht nach dem Kopieren in `C3`?
@loesung
Beide Bezüge in `=B2*H1` sind relativ. Beim Kopieren um eine Zeile nach unten wird daraus `=B3*H2`. Der Zinssatz steht aber in `H1`. Ist `H2` leer, rechnet das Programm mit 0.

Richtig ist `=B2*$H$1`. Die Dollarzeichen halten Spalte und Zeile des Zinssatzes fest. Der Bezug `B2` muss relativ bleiben, weil jede Zeile ihre eigene Schuld verzinst.
:::

:::aufgabe Die Schuld, die nicht verschwindet | 2
Für einen Kredit über 10 000 € zu 8 % p. a. bietet jemand an, am Ende jedes Jahres 800 € zu zahlen. Untersuche, wie sich die Restschuld entwickelt, und gib an, welche Bedingung die Rate erfüllen muss.
@hilfe Wie hoch sind die Zinsen im ersten Jahr?
@loesung
Zinsen im ersten Jahr: $10\,000 \cdot 0{,}08 = 800$ €. Die Rate deckt genau die Zinsen, die Tilgung ist 0 €. Die Restschuld bleibt bei 10 000 €, und im nächsten Jahr wiederholt sich dasselbe. Der Kredit wird **nie** getilgt.

Die Rate muss **größer als 800 €** sein, also größer als die Zinsen des ersten Jahres. Dann sinkt die Restschuld, und von da an steigt der Tilgungsanteil jedes Jahr. Wäre die Rate kleiner als 800 €, würde die Schuld sogar wachsen.
:::

:::aufgabe Laptop auf Raten | 3
Ein Laptop kostet 900 €. Der Händler bietet zwei Möglichkeiten an:

- **A:** 12 Monatsraten zu je 80 €
- **B:** sofortige Barzahlung mit 3 % Rabatt

Berechne den Preisunterschied in Euro und in Prozent des Barpreises. Nenne je einen Grund, der für A und für B sprechen kann. Beziehe dann begründet Stellung.
@hilfe Berechne beide Gesamtbeträge. Bezugsgröße für den Prozentsatz ist der Preis bei Barzahlung.
@loesung
**A:** $12 \cdot 80 = 960$ €. **B:** $900 \cdot 0{,}97 = 873$ €.

**Unterschied:** $960 - 873 = 87$ €. Bezogen auf den Barpreis sind das $\frac{87}{873} \approx 10{,}0\,\%$.

**Für A** spricht zum Beispiel, dass man den Laptop sofort nutzen kann, etwa für Schule oder Ausbildung, auch wenn das Geld noch nicht gespart ist. **Für B** spricht, dass man deutlich weniger zahlt und danach keine Verpflichtung mehr hat.

**Mögliche Stellungnahme:** Wer die 873 € hat, ohne seine Rücklage ganz aufzubrauchen, sollte bar zahlen, denn rund 10 % Aufpreis für höchstens ein Jahr Aufschub ist teuer. Wer das Gerät dringend braucht, sollte zusätzlich prüfen, ob ein Kredit mit niedrigerem Zinssatz oder ein günstigeres Gerät infrage kommt.

Auch eine andere Entscheidung ist richtig, wenn sie sich auf die Zahlen stützt und die Lebenslage berücksichtigt.
@fehler Der Unterschied beträgt nicht nur 60 €. Der entgangene Rabatt gehört dazu.
:::

:::aufgabe Früh anfangen | 3
Aylin legt mit 20 Jahren einmalig 5000 € an, Ben legt mit 40 Jahren einmalig 10 000 € an. Beide erhalten durchgehend 4 % p. a. mit Zinseszins. Wer hat mit 60 Jahren mehr? Begründe zuerst mit einer Rechnung und dann mit der Verdopplungszeit. Nenne eine Annahme des Modells, die in Wirklichkeit unsicher ist.
@hilfe Wie viele Jahre liegt das Geld jeweils auf dem Konto?
@loesung
**Rechnung:** Aylin hat $5000 \cdot 1{,}04^{40} \approx 24\,005$ €. Ben hat $10\,000 \cdot 1{,}04^{20} \approx 21\,911$ €. **Aylin** hat mehr, obwohl sie nur halb so viel eingezahlt hat.

**Verdopplungszeit:** $\frac{\ln 2}{\ln 1{,}04} \approx 17{,}7$ Jahre. Aylins Geld verdoppelt sich also schon vor ihrem 40. Geburtstag. In dem Moment, in dem Ben 10 000 € einzahlt, hat sie bereits rund 10 956 €. Ab dann wachsen beide mit demselben Faktor, und ihr Vorsprung bleibt.

**Unsichere Annahme:** Ein Zinssatz bleibt selten 40 Jahre lang gleich. Außerdem berücksichtigt das Modell weder Steuern noch die Preissteigerung.
:::
