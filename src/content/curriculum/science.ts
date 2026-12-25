import type { Subject } from '../types'
import { area, t } from './make'

export const science: Subject[] = [
  { id: 'bio', name: 'Biologie', short: 'Bio', group: 'Naturwissenschaften', tagline: 'Wie Erbinformation gespeichert, weitergegeben und verändert wird, und wie daraus Vielfalt entsteht.', source: 'lp-bio', areas: [
    area('bio-1', 'Lernbereich 1: Genetik', 25, [
      t('b1a', 'Genotyp und Phänotyp', ['Mutation und Modifikation', 'Mendelsche Regeln, homozygot und heterozygot', 'dominant-rezessive und intermediäre Erbgänge', 'Würdigung Mendels'], 'bio-mendel'),
      t('b1b', 'Speicherung der Erbinformation', ['Chromosomen', 'Nukleinsäuren DNA und RNA', 'Leistungen von Franklin, Wilkins, Watson und Crick'], 'bio-dna'),
      t('b1c', 'Identische Replikation', ['Replikationsgabel, kontinuierlicher Mechanismus'], 'bio-dna'),
      t('b1d', 'Mitose und Meiose', ['Prinzip und Bedeutung', 'Körperzellen und Keimzellen', 'genetische Variabilität'], 'bio-meiose'),
      t('b1e', 'Prinzip der Proteinsynthese', ['Gen und genetischer Code', 'Transkription und Translation', 'Bedeutung für die Merkmalsausbildung'], 'bio-proteinsynthese'),
      t('b1f', 'Mutationen', ['Ursachen und Mutagene', 'Gen-, Chromosomen- und Genommutation'], 'bio-humangenetik'),
      t('b1g', 'Humangenetik', ['Blutgruppen (AB0, Rhesus)', 'Vererbung des Geschlechts', 'Stammbaumanalyse', 'Trisomie 21, Katzenschreisyndrom, Phenylketonurie, Hämophilie'], 'bio-humangenetik'),
      t('b1h', 'Humangenetische Beratung', ['ethische, soziale und rechtliche Aspekte', 'beschreibende und bewertende Aussagen unterscheiden'], 'bio-humangenetik'),
      t('b1i', 'Züchtung und Gentechnik', ['Kreuzungs-, Auslese- und Mutationszüchtung', 'Prinzip der gentechnischen Veränderung'], 'bio-zuechtung'),
    ]),
    area('bio-2', 'Lernbereich 2: Entstehung der Artenvielfalt', 16, [
      t('b2a', 'Evolutionsfaktoren', ['historische Vorstellungen: Linné, Lamarck, Darwin', 'Art- und Populationsbegriff', 'Mutation, Rekombination, Selektion, Isolation', 'Artbildung'], 'bio-evolution'),
      t('b2b', 'Progression', ['Differenzierung pflanzlicher Gewebe', 'Lungenoberfläche und Atmung', 'wechselwarme und gleichwarme Tiere'], 'bio-progression'),
      t('b2c', 'Angepasstheit und Verhalten', ['Vogelschnäbel, Insekten und Blüten', 'proximate und ultimate Ursachen von Verhalten'], 'bio-verhalten'),
      t('b2d', 'Belege für die Evolution', ['Fossilien und Altersbestimmung', 'Zwischenformen', 'Homologien'], 'bio-evolution'),
    ]),
    area('bio-3', 'Lernbereich 3: Stammesgeschichte des Menschen', 9, [
      t('b3a', 'Stellung des Menschen', ['Vergleich mit Menschenaffen in Anatomie und Verhalten', 'Modell zum Hominidenstammbaum'], 'bio-mensch'),
      t('b3b', 'Stammesentwicklung', ['Australopithecinen, Homo habilis, erectus, neanderthalensis, sapiens', 'biologische und kulturelle Evolution', 'prinzipielle Gleichartigkeit heutiger Menschen'], 'bio-mensch'),
    ]),
    area('bio-w', 'Wahlbereiche', undefined, [
      t('bw1', 'Transgene Organismen', ['Nutzen und Risiken']), t('bw2', 'Entstehung des Lebens auf der Erde', ['Hypothesen, chemische Evolution']), t('bw3', 'Lernen und Gedächtnis', ['Kurz- und Langzeitgedächtnis, Lernstrategien']),
    ], 'wahl'),
  ] },
  { id: 'che', name: 'Chemie', short: 'Che', group: 'Naturwissenschaften', tagline: 'Funktionelle Gruppen, Nährstoffe, Analytik und Kunststoffe: Struktur bestimmt Eigenschaft.', source: 'lp-che', areas: [
    area('che-1', 'Lernbereich 1: Von der Essigsäure zu den Estern', 12, [
      t('c1a', 'Vom Ethanol zur Ethansäure', ['Hydroxy- und Carboxygruppe', 'Reaktionen: Neutralisation, unedle Metalle', 'Protonenübergang mit Wasser', 'Milchsäure, Oxalsäure, Acrylsäure'], 'che-carbonsaeuren'),
      t('c1b', 'Bildung und Zerfall von Estern', ['Kondensation und Hydrolyse', 'unvollständiger Stoffumsatz', 'Aromastoffe'], 'che-ester'),
      t('c1c', 'Chemisches Gleichgewicht', ['Einstellung des Gleichgewichts', 'dynamisches Gleichgewicht'], 'che-ester'),
    ]),
    area('che-2', 'Lernbereich 2: Zusammensetzung unserer Lebensmittel', 14, [
      t('c2a', 'Fette', ['Fette als Ester', 'gesättigte und ungesättigte Fettsäuren', 'Löseverhalten, Fettfleckprobe'], 'che-naehrstoffe'),
      t('c2b', 'Kohlenhydrate', ['Glucose, Fructose, Saccharose, Stärke', 'reduzierende Wirkung der Glucose', 'Fehling, Tollens, Stärkenachweis'], 'che-naehrstoffe'),
      t('c2c', 'Eiweiße', ['Glycin und Alanin', 'Peptidgruppe, Bildung und Zerfall eines Dipeptids', 'Denaturierung, Biuretreaktion'], 'che-naehrstoffe'),
      t('c2d', 'Lebensmittelzusatzstoffe und Ernährung', ['E-Nummern', 'Dokumentation zu einem Lebensmittel', 'Ernährungsforschung bewerten'], 'che-zusatzstoffe'),
    ]),
    area('che-3', 'Lernbereich 3: Den Stoffen analytisch auf der Spur', 15, [
      t('c3a', 'Qualitative Nachweise von Ionen', ['Flammenfärbung, Phosphorsalzperle', 'Halogenid-, Sulfat- und Carbonat-Ionen', 'Indikatoren'], 'che-nachweise'),
      t('c3b', 'Stoffmengenkonzentration', ['Berechnungen zum Konzentrationsmaß'], 'che-titration'),
      t('c3c', 'Titration', ['Säure-Base-Titration mit Indikator', 'Leitfähigkeitstitration', 'quantitative Auswertung'], 'che-titration'),
      t('c3d', 'Untersuchung eines Alltagsprodukts', ['Dünge-, Wasch-, Reinigungsmittel, Boden- oder Wasserproben'], 'che-alltagsprodukt'),
    ]),
    area('che-4', 'Lernbereich 4: Moderne Werkstoffe – Kunststoffe', 9, [
      t('c4a', 'Struktur, Eigenschaften, Verwendung', ['Thermoplaste, Duroplaste, Elastomere, Biokunststoffe', 'Anwendung funktionaler Kunststoffe'], 'che-kunststoffe'),
      t('c4b', 'Herstellung', ['Monomer und Polymer', 'Polymerisation und Polykondensation'], 'che-kunststoffe'),
      t('c4c', 'Abfall und Recycling', ['Vermeidung und Verwertung, Stellungnahme'], 'che-kunststoffe'),
    ]),
    area('che-w', 'Wahlbereiche', undefined, [t('cw1', 'Lösungsmittel im Alltag', ['polar und unpolar, Extraktion']), t('cw2', 'Wasseruntersuchung', ['Ionen, Sauerstoffgehalt, Gesamthärte']), t('cw3', 'Duft- und Aromastoffe', ['Ester als Aromen, Gewinnung von Duftstoffen'])], 'wahl'),
  ] },
  { id: 'phy', name: 'Physik', short: 'Phy', group: 'Naturwissenschaften', tagline: 'Von Newtons Gesetzen über Schwingungen und Licht bis zum Aufbau des Kosmos.', source: 'lp-phy', areas: [
    area('phy-1', 'Lernbereich 1: Newton’sche Gesetze und deren Anwendung', 7, [
      t('p1a', 'Newton’sche Gesetze', ['Trägheit, Grundgesetz F = m · a, Wechselwirkung', 'Überlagerung von Kräften, geneigte Ebene'], 'phy-newton'),
      t('p1b', 'Bremsvorgänge im Straßenverkehr', ['Bremsverzögerung, Bremsweg, Bremskraft', 'Reaktionszeit, Faustregeln, Sicherheitstechnik'], 'phy-bremsen'),
    ]),
    area('phy-2', 'Lernbereich 2: Mechanische Schwingungen und Wellen', 10, [
      t('p2a', 'Schwingungen beschreiben', ['Amplitude, Periodendauer, Frequenz', 'gedämpft und ungedämpft, Energieumwandlung', 'y(t)-Diagramm'], 'phy-schwingungen'),
      t('p2b', 'Fadenpendel und Federschwinger', ['Gleichungen für die Periodendauer und ihre Gültigkeit'], 'phy-schwingungen'),
      t('p2c', 'Erzwungene Schwingung und Resonanz', ['Eigenschwingung, Resonanzkurve, Gefahren'], 'phy-schwingungen'),
      t('p2d', 'Mechanische Wellen', ['Kopplung, Wellenlänge, v = λ · f', 'y(s)-Diagramm'], 'phy-wellen'),
      t('p2e', 'Akustik und Ausbreitung', ['Tonhöhe und Frequenz, Lautstärke und Amplitude', 'Reflexion, Beugung, Brechung'], 'phy-wellen'),
      t('p2f', 'Interferenz', ['Überlagerung linearer Wellen, zwei Kreiswellen'], 'phy-wellen'),
    ]),
    area('phy-3', 'Lernbereich 3: Kosmos, Erde und Mensch', 18, [
      t('p3a', 'Körper des Sonnensystems', ['Aufbau und Strahlung der Sonne, Kernfusion', 'Planeten und Erdmond'], 'phy-kosmos'),
      t('p3b', 'Orientierung am Himmel', ['Himmelshalbkugel, Sternbilder, Polarstern', 'scheinbare Bahnen'], 'phy-kosmos'),
      t('p3c', 'Wandel der Weltsicht', ['geozentrisch und heliozentrisch', 'Kepler’sche Gesetze (qualitativ), Gravitation'], 'phy-kosmos'),
      t('p3d', 'Methoden der Astronomie', ['trigonometrische Entfernungsbestimmung', 'Spektralanalyse', 'Hertzsprung-Russell-Diagramm, Sternentwicklung'], 'phy-sterne'),
    ]),
    area('phy-4', 'Lernbereich 4: Licht als Strahl und Welle', 9, [
      t('p4a', 'Brechung und Totalreflexion', ['Brechungsgesetz, Grenzwinkel', 'Lichtleiter'], 'phy-licht'),
      t('p4b', 'Dispersion', ['Farbzerlegung, Grenzen des Strahlenmodells'], 'phy-licht'),
      t('p4c', 'Interferenz des Lichts', ['Doppelspalt und Gitter', 'Wellenlänge bestimmen'], 'phy-licht'),
      t('p4d', 'Elektromagnetisches Spektrum', ['Bereiche, Anwendungen, Grenzen der Wahrnehmung'], 'phy-licht'),
    ]),
    area('phy-5', 'Lernbereich 5: Physikalisches Praktikum', 6, [t('p5a', 'Selbstständig experimentieren', ['Linsengleichung, Fallbeschleunigung mit dem Fadenpendel', 'Messreihen planen und auswerten'], 'phy-praktikum')]),
    area('phy-w', 'Wahlbereiche', undefined, [t('pw1', 'Fernrohre', ['Kepler- und Newtonfernrohr, Vergrößerung']), t('pw2', 'Kommunikation mit elektronischen Medien', ['Modulation und Demodulation']), t('pw3', 'Fernsehbildtechnik', ['Bildschirmarten, additive Farbmischung'])], 'wahl'),
  ] },
  { id: 'mat', name: 'Mathematik', short: 'Mat', group: 'Mathematik', tagline: 'Wachstum, Perioden, Dreiecke und Funktionen, dazu das Grundwissen für die BLF.', source: 'lp-mat', areas: [
    area('mat-1', 'Lernbereich 1: Wachstumsvorgänge und periodische Vorgänge', 22, [
      t('m1a', 'Wachstum und Exponentialfunktionen', ['lineares, exponentielles, beschränktes Wachstum', 'rekursive und explizite Beschreibung', 'Einfluss von Parametern', 'exponentielle Regression mit Hilfsmitteln'], 'mat-wachstum'),
      t('m1b', 'Periodische Vorgänge und Sinusfunktion', ['Grad- und Bogenmaß', 'Eigenschaften der Sinusfunktion', 'Einfluss von Parametern'], 'mat-sinus'),
    ]),
    area('mat-2', 'Lernbereich 2: Diskrete Zufallsgrößen', 16, [t('m2a', 'Verteilung, Erwartungswert, Streuung', ['Wahrscheinlichkeitsverteilung, Histogramm', 'genau, mindestens, höchstens k', 'Erwartungswert, Varianz, Standardabweichung', 'faire Spiele'], 'mat-zufall')], 'pflicht', 'Nicht Teil der BLF 2027.'),
    area('mat-3', 'Lernbereich 3: Algebraisches Lösen geometrischer Probleme', 20, [t('m3a', 'Sinussatz und Kosinussatz', ['Herleitung', 'Flächeninhaltsformel für Dreiecke', 'allgemeine Dreiecke, Pyramiden, Kegel'], 'mat-dreiecke')]),
    area('mat-4', 'Lernbereich 4: Funktionale Zusammenhänge', 42, [
      t('m4a', 'Umkehrfunktion und Logarithmus', ['Logarithmus und Logarithmengesetze', 'Exponentialgleichungen', 'Tangensfunktion als Verknüpfung'], 'mat-logarithmus'),
      t('m4b', 'Systematik reeller Funktionen', ['Graphen und Eigenschaften der Grundfunktionen ohne Hilfsmittel', 'Parameterdarstellung des Kreises'], 'mat-funktionen'),
      t('m4c', 'Zahlenfolgen', ['explizite und rekursive Bildungsvorschrift', 'Schranke und Grenzwert'], 'mat-folgen'),
    ], 'pflicht', 'Nicht Teil der BLF 2027.'),
    area('mat-5', 'Lernbereich 5: Vernetzung – Zinsrechnung', 4, [t('m5a', 'Zinsen und Zinseszins', ['mit und ohne Zinseszins', 'Kredit und Tilgung'], 'mat-zinsen')], 'pflicht', 'Nicht Teil der BLF 2027.'),
    area('mat-g', 'Grundwissen Klasse 5 bis 9', undefined, [
      t('mg1', 'Rechnen, Brüche, Prozente', ['rationale Zahlen, Anteile, Prozentrechnung, Einheiten'], 'mat-g-rechnen'),
      t('mg2', 'Terme, Gleichungen, Potenzen', ['Umformen, binomische Formeln, lineare und quadratische Gleichungen, Gleichungssysteme, Potenzgesetze'], 'mat-g-algebra'),
      t('mg3', 'Funktionen', ['lineare, quadratische und Potenzfunktionen, Verschiebung, Nullstellen'], 'mat-g-funktionen'),
      t('mg4', 'Geometrie und Trigonometrie', ['Winkel, Ähnlichkeit, Pythagoras, Sinus, Kosinus, Tangens, Flächen und Körper'], 'mat-g-geometrie'),
      t('mg5', 'Daten und Zufall', ['Mittelwerte, Streuung, Pfadregeln, bedingte Situationen'], 'mat-g-daten'),
    ], 'grundlage', 'Für die BLF gilt der Lehrplan bis einschließlich Klasse 10 mit den genannten Ausnahmen. Dieses Grundwissen ist Prüfungsstoff.'),
    area('mat-w', 'Wahlbereiche', undefined, [t('mw1', 'Komplexe Zahlen', ['Gauß’sche Zahlenebene']), t('mw2', 'Logistisches Wachstum', ['Modell und Grenzen']), t('mw3', 'Kurven in Parameterdarstellung', ['Polarkoordinaten, Rollkurven'])], 'wahl'),
  ] },
]
