---
id: inf-auszeichnung
fach: inf
titel: Dokumente mit Auszeichnungssprachen gliedern
kurz: Wie HTML, Markdown, LaTeX und XML Inhalte strukturieren, verknüpfen und für verschiedene Ausgaben nutzbar machen.
minuten: 45
folge: 40
tags: HTML, CSS, Markdown, LaTeX, XML, Hyperlink, Überschrift, Tabelle, Literaturverzeichnis, Barrierefreiheit, Markup, Webseite
quellen: lp-inf
lehrplan: Klasse 10, Lernbereich 2: Sprachen. Strukturierung von Daten auf eine Auszeichnungssprache übertragen: Elemente, Verweise, Ausgabeformate (verbindlich; die Wahl der Sprache ist frei)
geprueft: 25.12.2026
---
# Warum fett noch keine Überschrift ist
In einer Facharbeit kann man eine Zeile groß und fett machen. Für dich sieht sie dann wie eine Überschrift aus. Ein Programm weiß davon nichts: Es kann kein Inhaltsverzeichnis erstellen, und ein Vorleseprogramm liest die Zeile wie normalen Text.

Eine **Auszeichnungssprache** (englisch *markup language*) löst das. Man markiert im Text, welche **Aufgabe** ein Abschnitt hat, etwa Überschrift, Listenpunkt oder Verweis. Wie er aussieht, wird getrennt davon festgelegt.

Am Ende kannst du …

- Auszeichnungssprachen von Programmiersprachen unterscheiden,
- ein HTML-Dokument mit Überschriften, Listen, Tabellen und Bildern aufbauen,
- Hyperlinks, Quellenangaben und Literaturverzeichnisse richtig einsetzen,
- Struktur und Gestaltung trennen und begründen, warum das sinnvoll ist,
- ein Dokument auf Barrierefreiheit prüfen.

# Vier Sprachen im Vergleich
Eine Auszeichnungssprache beschreibt Daten und führt nichts aus. Bedingungen und Schleifen wie in [Python](#/lektion/inf-algorithmen) gibt es in HTML oder Markdown nicht.

| Sprache | typischer Einsatz | Überschrift | betonter Text |
|---|---|---|---|
| HTML | Webseiten | `<h1>Titel</h1>` | `<strong>wichtig</strong>` |
| Markdown | Notizen, Anleitungen | `# Titel` | `**wichtig**` |
| LaTeX | wissenschaftliche Texte, Formeln | `\section{Titel}` | `\textbf{wichtig}` |
| XML | Daten austauschen | selbst festgelegt | selbst festgelegt |

**XML** gibt keine Elemente vor. Man benennt sie passend zu den Daten:

```
<buch sprache="de">
  <titel>Netze verstehen</titel>
  <jahr>2024</jahr>
</buch>
```

Diese Lektion arbeitet vor allem mit HTML, weil jeder Browser es anzeigen kann. Der Lehrplan lässt die Wahl offen.

:::merke Auszeichnungssprache
Eine Auszeichnungssprache beschreibt mit Markierungen im Text, welche Struktur und Bedeutung die Inhalte haben. Sie ist keine Programmiersprache.
:::

# Elemente, Attribute und Verschachtelung
Ein **Element** besteht in HTML meist aus Start-Tag, Inhalt und End-Tag. **Attribute** im Start-Tag liefern zusätzliche Angaben:

```
<a href="https://www.example.org">Beispielseite</a>
```

- `<a …>` ist das Start-Tag, `</a>` das End-Tag.
- `href` ist ein Attribut, sein Wert steht in Anführungszeichen.
- „Beispielseite“ ist der Inhalt, also das, was man sieht.

Einige Elemente wie `<img>` haben keinen Inhalt und kein End-Tag.

Elemente lassen sich **verschachteln**. Dabei muss das zuletzt geöffnete zuerst geschlossen werden. So entsteht ein Baum: Jedes Element hat genau ein Elternelement, nur die Wurzel `<html>` nicht. Hier ein vollständiges kleines Dokument:

```
<!DOCTYPE html>
<html lang="de">
  <head>
    <meta charset="utf-8">
    <title>Unser Schulgarten</title>
  </head>
  <body>
    <h1>Unser Schulgarten</h1>
    <p>Seit 2024 pflegt die <strong>Garten-AG</strong>
       drei Beete.</p>
  </body>
</html>
```

`<head>` enthält Angaben *über* das Dokument, `<body>` den sichtbaren Inhalt. `lang="de"` nennt die Sprache, `charset="utf-8"` sorgt dafür, dass Umlaute richtig erscheinen.

:::fehler Über Kreuz geschlossen
`<p>Das ist <strong>wichtig</p></strong>` ist falsch. `<strong>` wurde zuletzt geöffnet und muss zuerst geschlossen werden: `<p>Das ist <strong>wichtig</strong></p>`. Browser versuchen solche Fehler zu reparieren, das Ergebnis ist aber schwer vorhersagbar.
:::

Ob beliebig tief verschachtelte Elemente richtig geschlossen sind, lässt sich mit einem [regulären Ausdruck](#/lektion/inf-regex) allein nicht prüfen. Dafür gibt es eigene Prüfprogramme, sogenannte Validatoren.

# Inhalte strukturieren
## Überschriften und Absätze
Es gibt sechs Ebenen, `<h1>` bis `<h6>`. Sie bilden eine Gliederung wie ein Inhaltsverzeichnis. Man wählt die Ebene nach der **Bedeutung**, nicht nach der Schriftgröße, und überspringt keine Ebene. Absätze stehen in `<p>`.

## Aufzählung und Nummerierung
Ist die Reihenfolge gleichgültig, nimmt man eine Aufzählung (`<ul>`). Kommt es auf sie an, eine Nummerierung (`<ol>`). Jeder Punkt steht in `<li>`:

```
<h2>Aussaat</h2>
<ol>
  <li>Erde lockern</li>
  <li>Samen einlegen</li>
  <li>Angießen</li>
</ol>
```

Der Browser setzt die Nummern selbst. Fügt man einen Schritt ein, stimmt die Zählung weiterhin. Von Hand getippte Nummern müsste man alle ändern.

## Tabellen und Abbildungen beschriften
Eine Beschriftung gehört fest zu ihrer Tabelle oder Abbildung. `<caption>` beschriftet eine Tabelle, `<figcaption>` eine Abbildung:

```
<table>
  <caption>Tabelle 1: Ernte 2026</caption>
  <tr><th>Gemüse</th><th>Menge in kg</th></tr>
  <tr><td>Möhren</td><td>14</td></tr>
  <tr><td>Bohnen</td><td>6</td></tr>
</table>

<figure>
  <img src="beet.jpg" alt="Hochbeet mit blühenden Bohnen">
  <figcaption>Abbildung 1: Beet im Juli 2026</figcaption>
</figure>
```

`<tr>` ist eine Zeile, `<th>` eine Kopfzelle, `<td>` eine Datenzelle. Das Attribut `alt` enthält einen **Alternativtext**, der das Bild ersetzt, wenn man es nicht sehen kann.

Soll ein Text ein Bild umfließen, spricht man von **Umlauf**. In HTML-Dokumenten legt man ihn mit der Gestaltungssprache CSS fest, zum Beispiel mit `float: right`.

## Dasselbe in Markdown
Markdown kommt mit wenigen Zeichen aus und ist auch ungerendert gut lesbar:

```
## Aussaat

1. Erde lockern
2. Samen einlegen
3. Angießen

Mehr dazu im [Gartenplan](plan.html).
```

Programme übersetzen das in HTML. Für einfache Texte reicht Markdown, für Feinheiten wie verbundene Tabellenzellen braucht man HTML oder ein anderes System.

# Verweise setzen
## Hyperlinks
Ein **Hyperlink** verbindet Dokumente oder Stellen im selben Dokument:

| Ziel | Schreibweise |
|---|---|
| andere Website | `<a href="https://www.example.org">Beispiel</a>` |
| Datei im selben Ordner | `<a href="plan.html">Gartenplan</a>` |
| Stelle im selben Dokument | `<a href="#ernte">zur Ernte</a>` |

Für den dritten Fall braucht das Ziel einen Namen: `<h2 id="ernte">Ernte</h2>`. Eine vollständige Adresse mit `https://` heißt **absolut**. Eine Angabe wie `plan.html` ist **relativ**, sie geht vom Ort des aktuellen Dokuments aus und funktioniert weiter, wenn man den ganzen Ordner verschiebt.

Der Linktext soll sagen, wohin es geht. „Gartenplan öffnen“ ist verständlich, „hier klicken“ nicht.

## Literaturverweise
Wer fremde Gedanken oder Daten nutzt, gibt die Quelle an. Dazu gehören zwei Teile: der kurze **Literaturverweis** im Text und der vollständige Eintrag im **Literaturverzeichnis** am Ende. Verbreitet sind drei Zitierarten:

| Zitierart | im Text |
|---|---|
| Autor und Jahr | (Beispiel 2024, S. 17) |
| Nummer | [3] |
| Fußnote | hochgestellte Ziffer, Angabe am Seitenende |

Ein Eintrag im Verzeichnis enthält Verfasser, Titel, Ort oder Verlag und Jahr. Bei Internetquellen kommen die Adresse und das Datum des Abrufs hinzu. Welche Art du verwendest, gibt meist die Schule vor. Entscheidend ist, dass du sie einheitlich durchhältst.

:::beispiel Verweis und Verzeichnis verknüpfen
Quelle und Zahlen sind erfunden:

```
<p>Bohnen verbessern den Boden
  (<a href="#beispiel2024">Beispiel 2024, S. 17</a>).</p>

<h2>Literaturverzeichnis</h2>
<ul>
  <li id="beispiel2024">Beispiel, Ina: Gärtnern lernen.
    Musterverlag, Leipzig 2024.</li>
</ul>
```

Beim Antippen springt der Browser zum passenden Eintrag.
:::

LaTeX und Textverarbeitungen können Verweise automatisch verwalten. Man speichert jede Quelle einmal und verweist mit einem Kürzel darauf, in LaTeX zum Beispiel mit `\cite{beispiel2024}`. Nummern und Verzeichnis erzeugt das Programm. Ebenso funktionieren Verweise wie „siehe Tabelle 1“: Kommt eine Tabelle hinzu, passen sich die Nummern an.

# Struktur und Gestaltung trennen
Das Aussehen einer Webseite beschreibt man mit **CSS** (*Cascading Style Sheets*). Eine Regel nennt zuerst, wofür sie gilt, dann die Eigenschaften:

```
h2 {
  color: #1b5e20;
  font-size: 1.4rem;
}
figure {
  float: right;
  width: 40%;
}
```

Diese Regeln färben alle Überschriften zweiter Ebene dunkelgrün und lassen Text die Abbildungen umfließen. Das Dokument selbst bleibt unverändert.

Die Trennung hat drei Vorteile:

1. **Einheitlichkeit:** Eine Regel wirkt auf alle passenden Elemente.
2. **Änderbarkeit:** Für ein neues Aussehen ändert man eine Stelle statt hundert.
3. **Mehrere Ausgaben:** Dasselbe Dokument kann auf dem Handy, auf Papier und als Präsentation verschieden aussehen.

:::merke Inhalt und Form
HTML beschreibt, was ein Inhalt ist. CSS beschreibt, wie er aussieht.
:::

## Ausgabeformate
| Ausgabe | Besonderheit | möglicher Weg |
|---|---|---|
| Webseite | passt sich der Bildschirmbreite an, Links sind anklickbar | HTML und CSS |
| Textdokument, PDF | feste Seiten, Seitenzahlen, Fußnoten | LaTeX, Textverarbeitung oder Markdown mit Umwandlung |
| Präsentation | wenig Text je Folie, große Schrift | HTML-Folien, LaTeX oder Präsentationsprogramm |

Für einen anderen Zweck genügt es nicht, das Format umzuwandeln. Eine Folie mit einem ganzen Aufsatz bleibt unlesbar. Auch der Umfang muss passen.

## Formeln und Grafiken
Formeln beschreibt man ebenfalls als Text. In LaTeX schreibt man `\frac{a}{b}` für einen Bruch, `x^2` für eine Potenz und `\sqrt{2}` für eine Wurzel. Aus

```
x = \frac{-b + \sqrt{b^2 - 4ac}}{2a}
```

wird

$$x = \frac{-b + \sqrt{b^2 - 4ac}}{2a}$$

Auch Grafiken lassen sich durch Anweisungen beschreiben. **SVG** ist eine XML-Sprache für Formen. Dieses Beispiel zeichnet ein grünes Rechteck mit einem gelben Kreis darauf:

```
<svg viewBox="0 0 200 100" role="img" aria-label="Logo">
  <rect x="10" y="10" width="180" height="80" fill="green"/>
  <circle cx="100" cy="50" r="30" fill="yellow"/>
</svg>
```

Der Nullpunkt liegt links oben, y wächst nach unten. Weil nur Formen gespeichert sind und keine einzelnen Bildpunkte, bleibt die Grafik bei jeder Vergrößerung scharf.

# Barrierefreiheit
**Barrierefrei** ist ein Dokument, wenn alle es nutzen können, auch Menschen, die nicht oder wenig sehen, keine Maus bedienen oder Texte vorlesen lassen. Eine gute Struktur leistet dafür schon viel. **Vorleseprogramme** (Screenreader) springen von Überschrift zu Überschrift und nennen bei Listen die Zahl der Punkte. Das klappt nur mit echten Elementen, nicht mit groß formatiertem Text.

| Prüffrage | Warum? |
|---|---|
| Sind Überschriften als `<h1>` bis `<h6>` ausgezeichnet? | Gliederung und Navigation |
| Haben Bilder einen passenden `alt`-Text? | ersetzt das Bild beim Vorlesen |
| Sind Linktexte aus sich heraus verständlich? | oft werden Links ohne Umgebung vorgelesen |
| Ist der Kontrast groß genug? | Lesbarkeit bei Sehschwäche oder Sonnenlicht |
| Wird Information nur durch Farbe gegeben? | Farbfehlsichtige erkennen sie sonst nicht |
| Ist die Sprache angegeben? | richtige Aussprache beim Vorlesen |

Der Alternativtext beschreibt, was für den Zusammenhang wichtig ist. Rein schmückende Bilder erhalten ein leeres `alt=""`, damit sie beim Vorlesen übersprungen werden. Für normalen Text empfehlen die Richtlinien für barrierefreie Webinhalte (WCAG) ein Kontrastverhältnis von mindestens 4,5 : 1. Schwarz auf Weiß erreicht 21 : 1.

:::alltag Vorteile für alle
Untertitel helfen auch in der lauten Straßenbahn, guter Kontrast hilft in der Sonne. Suchmaschinen werten Überschriften und Alternativtexte aus. Barrierefreie Dokumente sind deshalb meist einfach bessere Dokumente.
:::

# Das Wichtigste
:::begriffe
Auszeichnungssprache :: Sprache, die Struktur und Bedeutung von Inhalten durch Markierungen im Text beschreibt
Element :: Baustein eines Dokuments, in HTML meist aus Start-Tag, Inhalt und End-Tag
Attribut :: Zusatzangabe im Start-Tag, zum Beispiel href oder alt
Hyperlink :: anklickbarer Verweis auf ein Dokument oder eine Stelle darin
Relativer Verweis :: Adresse, die vom Ort des aktuellen Dokuments ausgeht
Literaturverzeichnis :: vollständige Liste der verwendeten Quellen am Ende
CSS :: Sprache, die das Aussehen von HTML-Dokumenten beschreibt
Alternativtext :: Beschreibung, die ein Bild ersetzt, wenn man es nicht sehen kann
Barrierefreiheit :: Gestaltung, die allen Menschen die Nutzung ermöglicht
SVG :: XML-Sprache zum Beschreiben von Grafiken aus Formen
:::

:::merke Verschachtelung
Das zuletzt geöffnete Element wird zuerst geschlossen. Dadurch bildet jedes Dokument einen Baum.
:::

# Aufgaben
:::aufgabe Passendes Element wählen | 1
Du beschreibst den Aufbau eines Zelts in fünf Schritten. Welches HTML-Element umschließt die ganze Liste?
@wahl
( ) `<ul>`
(x) `<ol>`
( ) `<li>`
( ) `<table>`
@hilfe Spielt die Reihenfolge eine Rolle?
@loesung
Die Schritte müssen in einer bestimmten Reihenfolge ablaufen. Deshalb nimmt man die Nummerierung `<ol>` (*ordered list*). `<li>` umschließt nur den einzelnen Punkt.
:::

:::aufgabe Struktur oder Gestaltung? | 1
Welche Angaben gehören zur Gestaltung und damit in CSS?
@wahl
[x] Überschriften sind blau.
[ ] „Ernte“ ist eine Überschrift zweiter Ebene.
[x] Bilder nehmen 40 % der Breite ein.
[ ] Dieser Text verweist auf die Datei plan.html.
@hilfe Würde sich die Bedeutung des Inhalts ändern, wenn du die Angabe weglässt?
@loesung
Farbe und Breite betreffen nur das **Aussehen**, sie gehören in CSS. Die Ebene einer Überschrift und ein Verweis sind Teil der **Struktur**, sie stehen in HTML.
:::

:::aufgabe Fehler im Quelltext | 2
Finde drei Fehler in diesem Ausschnitt und verbessere sie:

```
<h1>Klassenfahrt<h1>
<ul>
  <li>Regenjacke
  <li>Trinkflasche</li>
</ul>
<p>Alle Infos <strong>bis Freitag</p></strong>
<img src="karte.png">
```
@hilfe Prüfe jedes Start-Tag: Gibt es ein passendes End-Tag an der richtigen Stelle? Was fehlt beim Bild?
@loesung
1. Die Überschrift wird nicht geschlossen. Statt des zweiten `<h1>` muss dort `</h1>` stehen.
2. `<strong>` und `<p>` sind über Kreuz geschlossen.
3. Dem Bild fehlt der Alternativtext.

Beim ersten Listenpunkt fehlt außerdem `</li>`. HTML erlaubt das, der Übersicht halber sollte man es trotzdem schreiben.

```
<h1>Klassenfahrt</h1>
<ul>
  <li>Regenjacke</li>
  <li>Trinkflasche</li>
</ul>
<p>Alle Infos <strong>bis Freitag</strong></p>
<img src="karte.png" alt="Karte mit dem Weg zur Herberge">
```
:::

:::aufgabe Von Markdown zu HTML | 2
Übersetze diesen Markdown-Text in HTML:

```
## Quellen

- [Gartenplan](plan.html)
- **Heft 3** der Garten-AG
```
@hilfe Zwei Rauten bedeuten zweite Ebene. Achte darauf, wo Link und Betonung innerhalb der Listenpunkte stehen.
@loesung
```
<h2>Quellen</h2>
<ul>
  <li><a href="plan.html">Gartenplan</a></li>
  <li><strong>Heft 3</strong> der Garten-AG</li>
</ul>
```

Die Bindestriche stehen für eine Aufzählung ohne Reihenfolge, also `<ul>`. Der Link ist relativ, weil keine vollständige Adresse angegeben ist.
@fehler In Markdown steht zuerst der Linktext in eckigen Klammern, dann das Ziel in runden. In HTML steht das Ziel zuerst, nämlich im Attribut.
:::

:::aufgabe Absoluter oder relativer Verweis | 2
Eine Projektgruppe speichert `index.html` und `plan.html` im selben Ordner auf einem USB-Stick. In `index.html` steht `<a href="file:///D:/garten/plan.html">Plan</a>`. Bei der Lehrerin funktioniert der Link nicht. Erkläre das und gib eine Lösung an.
@hilfe Ist die Adresse auf jedem Computer dieselbe?
@loesung
Die Adresse ist **absolut** und nennt das Laufwerk D und den Ordner `garten`. Auf dem Computer der Lehrerin hat der Stick wahrscheinlich einen anderen Laufwerksbuchstaben oder der Ordner einen anderen Ort. Dann gibt es dort keine solche Datei.

Lösung ist ein **relativer** Verweis:

```
<a href="plan.html">Gartenplan</a>
```

Der Browser sucht `plan.html` im selben Ordner wie `index.html`. Solange beide Dateien zusammenbleiben, funktioniert das auf jedem Gerät und auch auf einem Webserver. Der Linktext „Gartenplan“ ist außerdem aussagekräftiger.
:::

:::aufgabe Barrieren finden | 3
Eine Schulseite hat diese Merkmale: Überschriften sind normale Absätze in großer roter Schrift. Ein Diagramm hat den Alternativtext „Bild1“. Freie Kurse sind grün, belegte rot markiert. Unter jedem Kurs steht der Link „hier“. Beschreibe zu jedem Merkmal, wer benachteiligt wird, und schlage eine Verbesserung vor.
@hilfe Denke an Menschen, die sich die Seite vorlesen lassen, und an Menschen, die Rot und Grün schlecht unterscheiden.
@loesung
| Merkmal | Problem | Verbesserung |
|---|---|---|
| Absätze statt Überschriften | Vorleseprogramme können nicht von Abschnitt zu Abschnitt springen | `<h2>` verwenden, Größe und Farbe mit CSS festlegen |
| Alternativtext „Bild1“ | Blinde erfahren nichts über den Inhalt | Kernaussage nennen, zum Beispiel „Säulendiagramm: Anmeldungen steigen von 40 auf 65“ |
| nur Farbe zeigt freie Plätze | Menschen mit Rot-Grün-Sehschwäche erkennen den Unterschied nicht | zusätzlich „frei“ oder „belegt“ schreiben |
| Linktext „hier“ | in einer vorgelesenen Linkliste steht mehrmals „hier“ | „Zum Kurs Robotik anmelden“ |

Alle Verbesserungen helfen auch anderen, etwa beim Ausdruck in Schwarz-Weiß.
:::

:::aufgabe Werkzeug begründet wählen | 3
Drei Dokumente sollen entstehen: a) eine Facharbeit in Physik mit vielen Formeln und Quellen, b) das Protokoll einer AG, das mehrere schnell bearbeiten, c) eine Informationsseite für das Schulfest, die auf Handys gut lesbar ist. Wähle jeweils LaTeX, Markdown oder HTML mit CSS und begründe. Nenne auch je einen Nachteil deiner Wahl.
@hilfe Vergleiche Ausgabeformat, Aufwand und besondere Anforderungen wie Formeln oder Links.
@loesung
**a) LaTeX:** Formeln werden sauber gesetzt, Literaturverzeichnis, Nummern und Verweise verwaltet das System automatisch. Ausgegeben wird ein PDF mit festen Seiten. *Nachteil:* Man muss die Befehle erst lernen, und Fehler im Quelltext verhindern manchmal die Ausgabe.

**b) Markdown:** Es ist schnell geschrieben und auch ohne Umwandlung lesbar. Überschriften und Listen reichen für ein Protokoll aus. *Nachteil:* Aufwendige Tabellen oder Layouts sind kaum möglich.

**c) HTML mit CSS:** Die Seite passt sich der Bildschirmbreite an, enthält Links und lässt sich ohne Zusatzprogramm im Browser öffnen. *Nachteil:* Man benötigt Speicherplatz auf einem Server und muss auf Datenschutz und Barrierefreiheit achten.

Andere Entscheidungen sind möglich, wenn sie zu den Anforderungen passen. Für a) käme auch eine Textverarbeitung mit Formeleditor infrage.
:::
