---
id: che-titration
fach: che
titel: Konzentration und Titration
kurz: Wie man angibt, wie viel Stoff in einer Lösung steckt, und wie man eine unbekannte Säurekonzentration durch Titration bestimmt.
minuten: 45
folge: 60
tags: Stoffmengenkonzentration, mol/l, Maßlösung, Äquivalenzpunkt, Bürette, Indikator, Phenolphthalein, Leitfähigkeitstitration, Neutralisation, Verdünnen
quellen: lp-che, openstax-che
lehrplan: Klasse 10, Lernbereich 3: Den Stoffen analytisch auf der Spur. Stoffmengenkonzentration und Titration (verbindlich)
geprueft: 25.12.2026
---
# Wie viel Säure in einer Flasche Essig steckt
Auf einer Essigflasche steht „5 % Säure“. Ein Labor, das diese Angabe prüft, sieht der klaren Flüssigkeit nichts an. Es lässt die Säure mit einer Lauge reagieren, deren Gehalt genau bekannt ist, und misst, wie viel davon nötig ist. Dieses Verfahren heißt **Titration**. Es gehört zur quantitativen Analyse und beantwortet die Frage: *Wie viel* ist enthalten?

Am Ende kannst du …

- Stoffmengenkonzentrationen berechnen und zwischen Masse, Stoffmenge und Volumen umrechnen,
- Aufbau und Ablauf einer Säure-Base-Titration beschreiben,
- aus dem Verbrauch an Maßlösung die unbekannte Konzentration berechnen,
- den Verlauf einer Leitfähigkeitstitration mit den Ionen in der Lösung erklären,
- typische Messfehler erkennen und ihre Wirkung einschätzen.

# Stoffmengenkonzentration
Reaktionen laufen zwischen Teilchen ab. Deshalb ist es sinnvoll, die gelösten Teilchen zu zählen, statt die Masse anzugeben. Teilchenmengen misst man als **Stoffmenge** $n$ in der Einheit Mol. Die **Stoffmengenkonzentration** $c$ gibt an, wie viel Mol eines Stoffs in einem Liter der Lösung enthalten sind.

:::formel Stoffmengenkonzentration
$$c = \frac{n}{V}$$

$c$: Stoffmengenkonzentration in mol/l, $n$: Stoffmenge des gelösten Stoffs in mol, $V$: Volumen der **fertigen Lösung** in l.
:::

Die Stoffmenge erhält man aus der Masse und der molaren Masse $M$:

$$n = \frac{m}{M}$$

:::beispiel Von der Masse zur Konzentration
2,0 g Natriumhydroxid ($M = 40\,\mathrm{g/mol}$) werden gelöst und mit Wasser auf 250 ml aufgefüllt.

$$n = \frac{2{,}0\,\mathrm{g}}{40\,\mathrm{g/mol}} = 0{,}050\,\mathrm{mol}$$

$$c = \frac{0{,}050\,\mathrm{mol}}{0{,}250\,\mathrm{l}} = 0{,}20\,\mathrm{mol/l}$$
:::

:::beispiel Von der Konzentration zur Masse
Wie viel Gramm Natriumchlorid ($M = 58{,}5\,\mathrm{g/mol}$) stecken in 200 ml Lösung mit $c = 0{,}15\,\mathrm{mol/l}$?

$$n = c \cdot V = 0{,}15\,\mathrm{mol/l} \cdot 0{,}200\,\mathrm{l} = 0{,}030\,\mathrm{mol}$$

$$m = n \cdot M = 0{,}030\,\mathrm{mol} \cdot 58{,}5\,\mathrm{g/mol} \approx 1{,}8\,\mathrm{g}$$
:::

Praktisch beim Rechnen mit kleinen Mengen: 1 mol/l ist dasselbe wie 1 mmol/ml. Setzt man Volumina in Milliliter ein, erhält man die Stoffmenge direkt in Millimol.

## Verdünnen
Gibt man Wasser zu, bleibt die Stoffmenge des gelösten Stoffs gleich, nur das Volumen wächst. Daraus folgt:

$$c_1 \cdot V_1 = c_2 \cdot V_2$$

Werden 10 ml einer Lösung auf 100 ml aufgefüllt, sinkt die Konzentration auf ein Zehntel.

:::fehler Volumen des Wassers eingesetzt
In die Formel gehört das Volumen der fertigen Lösung, nicht das des zugegebenen Wassers. Deshalb löst man den Stoff zuerst in wenig Wasser und füllt erst dann im Messkolben bis zur Marke auf.
:::

# Das Prinzip der Titration
Eine saure Lösung mit unbekannter Konzentration reagiert mit Natronlauge bekannter Konzentration. Diese heißt **Maßlösung**. Bei Salzsäure lautet die Gleichung:

$$\mathrm{HCl + NaOH \rightarrow NaCl + H_2O}$$

Die eigentliche Reaktion ist die Neutralisation:

$$\mathrm{H_3O^{+} + OH^{-} \rightarrow 2\,H_2O}$$

Ein Oxonium-Ion reagiert mit genau einem Hydroxid-Ion. Ist so viel Lauge zugegeben, dass die Stoffmenge des Natriumhydroxids gleich der Stoffmenge der Säure ist, ist der **Äquivalenzpunkt** erreicht. Dort gilt für eine Säure, deren Moleküle je ein Proton abgeben (**einwertige Säure**):

$$n(\mathrm{S\ddot{a}ure}) = n(\mathrm{NaOH})$$

:::formel Auswertung der Titration
$$c(\mathrm{S\ddot{a}ure}) = \frac{c(\mathrm{NaOH}) \cdot V(\mathrm{NaOH})}{V(\mathrm{S\ddot{a}ure})}$$

$V(\mathrm{NaOH})$: Verbrauch bis zum Äquivalenzpunkt, $V(\mathrm{S\ddot{a}ure})$: Volumen der vorgelegten Probe. Gilt nur, wenn Säure und Hydroxid im Verhältnis 1 : 1 reagieren.
:::

## So wird titriert
| Gerät | Aufgabe |
|---|---|
| Pipette (Vollpipette) | misst das Probenvolumen genau ab |
| Erlenmeyerkolben | enthält Probe, etwas destilliertes Wasser und Indikator |
| Bürette | gibt die Maßlösung tropfenweise zu und zeigt das Volumen an |

1. Bürette mit Maßlösung spülen, füllen und den Stand ablesen.
2. Probe mit der Pipette in den Kolben geben und zwei bis drei Tropfen Indikator zusetzen.
3. Maßlösung unter ständigem Umschwenken zugeben, gegen Ende nur noch tropfenweise.
4. Sobald die Farbe nach dem Umschwenken bestehen bleibt, das Volumen ablesen.
5. Eine grobe Vortitration und mindestens zwei genaue Titrationen durchführen und die genauen Werte mitteln.

Das destillierte Wasser im Kolben verfälscht nichts. Es verdünnt zwar die Probe, ändert aber die Stoffmenge der Säure nicht.

:::info Sicher im Labor
Natronlauge ist ätzend und besonders für die Augen gefährlich. Schutzbrille tragen, die Bürette nicht über Augenhöhe füllen, Spritzer sofort mit viel Wasser abspülen. Titriert wird im Chemieraum.
:::

# Den Umschlag mit einem Indikator erkennen
Bearbeite mit dem Modell diese Aufträge. In der Bürette ist Natronlauge mit 0,1 mol/l, im Kolben sind 20 ml Säure mit Phenolphthalein.

1. Wähle Salzsäure und pH-Wert. Gib zuerst große, dann kleine Mengen zu, bis die Lösung rosa wird. Notiere das Volumen und berechne $c$. Kontrolliere mit „Äquivalenzpunkt und Lösung“.
2. Wie stark ändert sich der pH-Wert bei den ersten 10 ml, wie stark in der Umgebung des Umschlags?
3. Wechsle zu Essigsäure. Vergleiche den pH-Wert am Anfang und am Äquivalenzpunkt.

::vis titration

**Zu 1:** Bei der Starteinstellung schlägt der Indikator bei 16 ml um. Es folgt

$$c = \frac{0{,}1\,\mathrm{mol/l} \cdot 16\,\mathrm{ml}}{20\,\mathrm{ml}} = 0{,}08\,\mathrm{mol/l}$$

**Zu 2:** Bis 10 ml ändert sich der pH-Wert wenig. Um den Äquivalenzpunkt springt er dagegen innerhalb von 0,2 ml von etwa 3,6 auf 10,4. Ein pH-Schritt von 1 bedeutet, dass sich die Konzentration der Oxonium-Ionen auf ein Zehntel verringert. Sind fast alle verbraucht, senkt schon ein Tropfen Lauge ihre Konzentration um mehrere Zehnerpotenzen.

**Zu 3:** Die Essigsäurelösung beginnt bei einem höheren pH-Wert, weil nur ein kleiner Teil der Moleküle Protonen abgegeben hat. Der Verbrauch ist trotzdem gleich. Während der Titration geben weitere Moleküle ihre Protonen ab, sodass am Ende alle erfasst werden. Am Äquivalenzpunkt liegt der pH-Wert bei etwa 8,7 und nicht bei 7. Die Lösung enthält dann Ethanoat-Ionen, die Wassermolekülen in geringem Maß Protonen entziehen.

Der Indikator muss dort umschlagen, wo der pH-Wert springt. **Phenolphthalein** mit einem Umschlagsbereich von etwa 8,2 bis 10 passt für beide Säuren. Methylorange schlägt schon bei 3,1 bis 4,4 um. Bei Essigsäure wäre das weit vor dem Äquivalenzpunkt.

:::merke Äquivalenzpunkt
Am Äquivalenzpunkt ist die Stoffmenge der zugegebenen Hydroxid-Ionen gleich der Stoffmenge der Protonen, die die Säure insgesamt abgeben kann. Nur bei starken Säuren und starken Laugen ist der pH-Wert dort gleich 7.
:::

# Leitfähigkeitstitration
Manche Proben sind trüb oder farbig, ein Umschlag ist dann nicht zu erkennen. Stattdessen kann man die elektrische **Leitfähigkeit** verfolgen. Ein Sensor taucht in die Lösung, der Rechner zeichnet die Werte zum zugegebenen Volumen auf.

Die Leitfähigkeit hängt davon ab, wie viele Ionen vorhanden sind und wie beweglich sie sind. Oxonium- und Hydroxid-Ionen leiten besonders gut, die übrigen Ionen deutlich schlechter:

| Ion | relative Leitfähigkeit (Natrium-Ion = 1, gerundet) |
|---|---|
| Oxonium-Ion $\mathrm{H_3O^{+}}$ | 7 |
| Hydroxid-Ion $\mathrm{OH^{-}}$ | 4 |
| Chlorid-Ion $\mathrm{Cl^{-}}$ | 1,5 |
| Natrium-Ion $\mathrm{Na^{+}}$ | 1 |

Stelle im Modell Salzsäure und Leitfähigkeit ein und gib Natronlauge zu. Achte darauf, bei welchem Volumen die Leitfähigkeit am kleinsten ist.

Die Kurve bei Salzsäure hat zwei Äste:

1. **Vor dem Äquivalenzpunkt** sinkt die Leitfähigkeit. Hydroxid-Ionen verbinden sich mit Oxonium-Ionen zu ungeladenem Wasser. An die Stelle der sehr gut leitenden Oxonium-Ionen treten schlechter leitende Natrium-Ionen. Die Gesamtzahl der Ionen bleibt dabei gleich.
2. **Nach dem Äquivalenzpunkt** steigt sie wieder. Es sind keine Oxonium-Ionen mehr da, die reagieren könnten. Jede weitere Zugabe bringt Natrium- und gut leitende Hydroxid-Ionen in die Lösung.

Der tiefste Punkt liegt am Äquivalenzpunkt. Bei Messwerten legt man durch jeden Ast eine Ausgleichsgerade. Der **Schnittpunkt** der Geraden liefert das gesuchte Volumen. Damit die Äste möglichst gerade werden, verdünnt man die Probe vorher mit Wasser. Im Modell geschieht das nicht, deshalb ist der fallende Ast dort leicht gekrümmt.

Bei Essigsäure sieht die Kurve anders aus. Sie beginnt niedrig, weil kaum Ionen vorhanden sind. Durch die Lauge entstehen Ethanoat- und Natrium-Ionen, die Leitfähigkeit **steigt** also schon vor dem Äquivalenzpunkt. Danach steigt sie steiler, da nun Hydroxid-Ionen übrig bleiben. Der Knick zeigt auch hier das gesuchte Volumen.

:::fehler Warum die Leitfähigkeit nicht null wird
Am Äquivalenzpunkt sind zwar fast alle Oxonium- und Hydroxid-Ionen verbraucht, aber Natrium- und Chlorid-Ionen sind noch gelöst. Die Lösung ist eine Kochsalzlösung und leitet den Strom weiterhin.
:::

# Anwendung: Speiseessig untersuchen
Essig ist für eine Maßlösung mit 0,1 mol/l zu konzentriert. Deshalb wird er zuerst verdünnt.

:::beispiel Vom Verbrauch zur Angabe auf dem Etikett
10 ml Speiseessig werden mit destilliertem Wasser auf 100 ml aufgefüllt. Davon werden jeweils 20 ml mit Natronlauge ($c = 0{,}10\,\mathrm{mol/l}$) gegen Phenolphthalein titriert. Verbrauch: 16,7 ml, 16,8 ml und 16,9 ml.

**1. Mittelwert:** $V(\mathrm{NaOH}) = 16{,}8\,\mathrm{ml}$

**2. Konzentration der verdünnten Lösung:**

$$c = \frac{0{,}10\,\mathrm{mol/l} \cdot 16{,}8\,\mathrm{ml}}{20\,\mathrm{ml}} = 0{,}084\,\mathrm{mol/l}$$

**3. Zurückrechnen auf den Essig:** Er wurde auf das Zehnfache verdünnt, also ist $c = 0{,}84\,\mathrm{mol/l}$.

**4. Masse der Essigsäure in einem Liter** ($M = 60\,\mathrm{g/mol}$):

$$m = 0{,}84\,\mathrm{mol} \cdot 60\,\mathrm{g/mol} \approx 50\,\mathrm{g}$$

Das sind 5,0 g in 100 ml. Die Angabe „5 % Säure“ stimmt.
:::

## Wie sich Messfehler auswirken
| Fehler | Verbrauch | berechnete Konzentration |
|---|---|---|
| Luftblase in der Bürettenspitze, die sich beim Titrieren löst | scheinbar zu groß | zu groß |
| Bürette noch nass von Wasser | zu groß, da Maßlösung verdünnt | zu groß |
| über den Umschlag hinaus titriert | zu groß | zu groß |
| ein Teil der Probe geht beim Pipettieren verloren | zu klein | zu klein |
| Kolben noch nass von destilliertem Wasser | unverändert | richtig |

Systematische Fehler verschieben alle Werte in eine Richtung. Mehrfaches Messen gleicht nur zufällige Abweichungen aus.

:::vertiefung Säuren mit zwei Protonen
Schwefelsäure oder Oxalsäure können je Molekül zwei Protonen abgeben. Bei vollständiger Neutralisation ist dann $n(\mathrm{NaOH}) = 2 \cdot n(\mathrm{S\ddot{a}ure})$. Der Verbrauch ist bei gleicher Konzentration doppelt so groß. Der Lehrplan nennt nur einwertige Säuren.
:::

# Das Wichtigste
:::begriffe
Stoffmengenkonzentration :: Stoffmenge des gelösten Stoffs pro Volumen der Lösung, Einheit mol/l
Titration :: Verfahren, bei dem eine Lösung bekannter Konzentration zugegeben wird, bis die Probe vollständig reagiert hat
Maßlösung :: Lösung mit genau bekannter Konzentration
Äquivalenzpunkt :: Punkt, an dem Säure und Lauge im Verhältnis der Reaktionsgleichung vorliegen
Einwertige Säure :: Säure, deren Moleküle je ein Proton abgeben können
Bürette :: Glasrohr mit Skala und Hahn zum genauen Zugeben der Maßlösung
Leitfähigkeitstitration :: Titration, bei der man den Äquivalenzpunkt am Verlauf der Leitfähigkeit erkennt
:::

:::merke Rechenweg der Titration
Aus dem Verbrauch die Stoffmenge der Lauge berechnen, über die Reaktionsgleichung auf die Stoffmenge der Säure schließen, durch das Probenvolumen teilen. Eine Verdünnung am Ende zurückrechnen.
:::

# Aufgaben
:::aufgabe Konzentration berechnen | 1
11,7 g Natriumchlorid ($M = 58{,}5\,\mathrm{g/mol}$) werden gelöst und auf 500 ml aufgefüllt. Berechne die Stoffmengenkonzentration in mol/l.
@zahl 0.4 0.004 mol/l
@hilfe Berechne zuerst die Stoffmenge und wandle das Volumen in Liter um.
@loesung
$$n = \frac{11{,}7\,\mathrm{g}}{58{,}5\,\mathrm{g/mol}} = 0{,}20\,\mathrm{mol}$$

$$c = \frac{0{,}20\,\mathrm{mol}}{0{,}500\,\mathrm{l}} = 0{,}40\,\mathrm{mol/l}$$
@fehler Wer mit 500 statt 0,5 rechnet, erhält 0,0004. Das wäre die Angabe in mol/ml.
:::

:::aufgabe Salzsäure verdünnen | 1
Aus Salzsäure mit 2,0 mol/l sollen 500 ml Lösung mit 0,10 mol/l hergestellt werden. Wie viel Milliliter der konzentrierteren Lösung braucht man?
@zahl 25 0.1 ml
@hilfe Die Stoffmenge bleibt beim Verdünnen gleich.
@loesung
$$V_1 = \frac{c_2 \cdot V_2}{c_1} = \frac{0{,}10\,\mathrm{mol/l} \cdot 500\,\mathrm{ml}}{2{,}0\,\mathrm{mol/l}} = 25\,\mathrm{ml}$$

Die 25 ml Säure gibt man in einen Messkolben, in dem schon Wasser ist, und füllt auf 500 ml auf.
@fehler Man gibt nicht 500 ml Wasser dazu. Das Gesamtvolumen soll 500 ml betragen.
:::

:::aufgabe Salzsäure titrieren | 2
25,0 ml Salzsäure verbrauchen bei der Titration 18,5 ml Natronlauge mit 0,10 mol/l. Berechne die Konzentration der Salzsäure in mol/l.
@zahl 0.074 0.0006 mol/l
@hilfe Berechne die Stoffmenge der Natronlauge. Salzsäure ist einwertig.
@loesung
$$n(\mathrm{NaOH}) = 0{,}10\,\mathrm{mol/l} \cdot 18{,}5\,\mathrm{ml} = 1{,}85\,\mathrm{mmol}$$

Wegen des Verhältnisses 1 : 1 ist auch $n(\mathrm{HCl}) = 1{,}85\,\mathrm{mmol}$.

$$c(\mathrm{HCl}) = \frac{1{,}85\,\mathrm{mmol}}{25{,}0\,\mathrm{ml}} = 0{,}074\,\mathrm{mol/l}$$

Plausibel: Es wurde weniger Lauge als Säure verbraucht, also muss die Säure geringer konzentriert sein als 0,10 mol/l.
@fehler Vertauscht man die Volumina, erhält man 0,135 mol/l. Die Plausibilitätsprüfung deckt das auf.
:::

:::aufgabe Knick in der Leitfähigkeit | 2
20 ml Salzsäure werden mit 80 ml Wasser verdünnt und mit Natronlauge (0,10 mol/l) titriert. Aus den Messwerten ergeben sich zwei Ausgleichsgeraden für die Leitfähigkeit $\kappa$ in mS/cm, wobei $V$ das zugegebene Volumen in ml ist:

- fallender Ast: $\kappa = 5{,}10 - 0{,}31 \cdot V$
- steigender Ast: $\kappa = 0{,}20 \cdot V - 1{,}02$

Berechne die Konzentration der ursprünglichen Salzsäure in mol/l.
@zahl 0.06 0.0006 mol/l
@hilfe Der Schnittpunkt der Geraden liefert das Volumen am Äquivalenzpunkt. Welche Rolle spielen die 80 ml Wasser?
@loesung
**Schnittpunkt:**

$$5{,}10 - 0{,}31 \cdot V = 0{,}20 \cdot V - 1{,}02$$

$$6{,}12 = 0{,}51 \cdot V \quad\Rightarrow\quad V = 12{,}0$$

Der Verbrauch beträgt 12,0 ml.

**Konzentration:** $n(\mathrm{HCl}) = 0{,}10\,\mathrm{mol/l} \cdot 12{,}0\,\mathrm{ml} = 1{,}20\,\mathrm{mmol}$. Diese Stoffmenge war in den ursprünglichen 20 ml enthalten:

$$c(\mathrm{HCl}) = \frac{1{,}20\,\mathrm{mmol}}{20\,\mathrm{ml}} = 0{,}060\,\mathrm{mol/l}$$
@fehler Teilt man durch 100 ml, erhält man die Konzentration nach dem Verdünnen. Gefragt ist die ursprüngliche Lösung.
:::

:::aufgabe Welcher Umstand verfälscht nicht? | 2
Welcher der folgenden Umstände hat **keinen** Einfluss auf das Ergebnis der Titration?
@wahl
( ) Die Bürette wurde mit Wasser gespült und nicht getrocknet.
(x) Im Erlenmeyerkolben war vor der Probe noch etwas destilliertes Wasser.
( ) Es wurde weitertitriert, bis die Lösung kräftig violett war.
( ) Der Anfangsstand der Bürette lag bei 1,5 ml, wurde aber als null angenommen.
@hilfe Wann ändert sich die Stoffmenge der Säure, wann die Konzentration der Maßlösung?
@loesung
Destilliertes Wasser im **Kolben** ändert die Stoffmenge der Säure nicht. Der Verbrauch bleibt gleich.

Wasser in der **Bürette** verdünnt die Maßlösung, der Verbrauch steigt. Bei kräftig violetter Farbe wurde zu viel Lauge zugegeben. Ein falscher Anfangsstand macht das berechnete Volumen falsch.
:::

:::aufgabe Kurvenverlauf erklären | 3
Eine Probe Salzsäure wird mit Natronlauge titriert. Skizziere den Verlauf der Leitfähigkeit und erkläre beide Äste mithilfe der vorhandenen Ionen. Gib an, welche Ionen am Äquivalenzpunkt vorliegen, und begründe, warum der steigende Ast flacher ist als der fallende.
@hilfe Schreibe für jeden Abschnitt auf, welche Ionen hinzukommen und welche verschwinden. Nutze die Tabelle der Ionenleitfähigkeiten.
@loesung
**Skizze:** Die Kurve beginnt hoch, fällt nahezu geradlinig bis zu einem Tiefpunkt und steigt danach wieder an.

**Fallender Ast:** Vorhanden sind $\mathrm{H_3O^{+}}$ und $\mathrm{Cl^{-}}$. Zugegebene $\mathrm{OH^{-}}$-Ionen reagieren mit $\mathrm{H_3O^{+}}$ zu Wasser. Für jedes verbrauchte Oxonium-Ion kommt ein Natrium-Ion hinzu, das viel schlechter leitet. Die Leitfähigkeit sinkt.

**Äquivalenzpunkt:** Die Lösung enthält praktisch nur noch $\mathrm{Na^{+}}$ und $\mathrm{Cl^{-}}$. Die Leitfähigkeit ist am kleinsten, aber nicht null.

**Steigender Ast:** Zugegebene $\mathrm{Na^{+}}$- und $\mathrm{OH^{-}}$-Ionen bleiben gelöst. Die Zahl der Ionen wächst, die Leitfähigkeit steigt.

**Steigung:** Nach der Tabelle bringt das Ersetzen von $\mathrm{H_3O^{+}}$ durch $\mathrm{Na^{+}}$ eine Änderung von $1 - 7 = -6$. Danach kommen mit jedem Schritt $\mathrm{Na^{+}}$ und $\mathrm{OH^{-}}$ hinzu, also $1 + 4 = +5$. Der Betrag ist kleiner. Zusätzlich verdünnt die zugegebene Lösung die Ionen, was den Anstieg weiter abflacht.
:::

:::aufgabe Essigessenz | 3
5,0 ml Essigessenz werden auf 250 ml verdünnt. 20,0 ml dieser Lösung verbrauchen 16,6 ml Natronlauge mit 0,10 mol/l. Berechne, wie viel Gramm Essigsäure ($M = 60\,\mathrm{g/mol}$) in 100 ml Essigessenz enthalten sind. Runde auf ganze Gramm.
@zahl 25 0.5 g
@hilfe Gehe in drei Schritten vor: verdünnte Lösung, Verdünnungsfaktor, Masse in 100 ml.
@loesung
**1. Verdünnte Lösung:**

$$c = \frac{0{,}10\,\mathrm{mol/l} \cdot 16{,}6\,\mathrm{ml}}{20{,}0\,\mathrm{ml}} = 0{,}083\,\mathrm{mol/l}$$

**2. Verdünnungsfaktor:** $250\,\mathrm{ml} : 5{,}0\,\mathrm{ml} = 50$, also

$$c(\mathrm{Essenz}) = 50 \cdot 0{,}083\,\mathrm{mol/l} = 4{,}15\,\mathrm{mol/l}$$

**3. Masse in 100 ml:**

$$m = c \cdot V \cdot M = 4{,}15\,\mathrm{mol/l} \cdot 0{,}100\,\mathrm{l} \cdot 60\,\mathrm{g/mol} = 24{,}9\,\mathrm{g} \approx 25\,\mathrm{g}$$

Das passt zu üblichen Essigessenzen mit etwa 25 % Säure. In dieser Konzentration ist die Lösung ätzend und muss vor Gebrauch stark verdünnt werden.
@fehler Wird der Faktor 50 vergessen, ergeben sich nur 0,5 g in 100 ml. Das wäre weniger als in Speiseessig und kann daher nicht stimmen.
:::
