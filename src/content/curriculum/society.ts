import type { Subject } from '../types'
import { area, t } from './make'

export const society: Subject[] = [
  { id: 'ges', name: 'Geschichte', short: 'Ges', group: 'Gesellschaftswissenschaften', tagline: 'Kalter Krieg, geteiltes Deutschland und der Umbruch in Europa.', source: 'lp-ges', areas: [
    area('ges-1', 'Lernbereich 1: Beziehungen zwischen USA und UdSSR im 20. Jahrhundert', 16, [
      t('g1a', 'Entstehung des Kalten Krieges', ['ideologische Grundlagen', 'Potsdamer Konferenz', 'Truman-Doktrin, Marshall-Plan, NATO, Warschauer Vertrag'], 'ges-kalter-krieg'),
      t('g1b', 'Konfrontation und Entspannung', ['Kuba-Krise, friedliche Koexistenz', 'Verhältnis in den 80er-Jahren'], 'ges-kalter-krieg'),
      t('g1c', 'USA und Sowjetunion in der Zwischenkriegszeit', ['Selbstverständnis in den 20er-Jahren', 'Anti-Hitler-Koalition'], 'ges-zwischenkriegszeit'),
      t('g1d', 'Nach dem Ende der UdSSR', ['weltpolitische Rolle der USA und Russlands'], 'ges-nach-1991'),
    ]),
    area('ges-2', 'Lernbereich 2: Der Ost-West-Konflikt und Deutschland', 22, [
      t('g2a', 'Besatzung und doppelte Staatsgründung', ['Besatzungszonen, Berlin-Blockade', 'Gründung beider Staaten, West- und Ostintegration'], 'ges-deutschland'),
      t('g2b', 'Anspruch und Wirklichkeit beider Staaten', ['Soziale Marktwirtschaft und Planwirtschaft', '17. Juni 1953, Opposition, MfS', '68er-Bewegung'], 'ges-deutschland'),
      t('g2c', 'Deutsch-deutsche Beziehungen', ['Mauerbau, Neue Ostpolitik, UNO-Beitritt, Maueröffnung'], 'ges-deutschland'),
      t('g2d', 'Geschichte im Film', ['Möglichkeiten und Grenzen von Spielfilm und Dokumentation']),
    ]),
    area('ges-3', 'Lernbereich 3: Politische Wandlungsprozesse in Europa', 14, [
      t('g3a', 'Europäische Einigung', ['Europarat, EGKS, EWG, EG, EU'], 'ges-europa'),
      t('g3b', 'Überwindung der Teilung', ['KSZE, Wandel in Osteuropa', 'Friedliche Revolution, Zwei-plus-Vier-Vertrag', 'Zerfall der UdSSR'], 'ges-revolution'),
    ]),
    area('ges-w', 'Wahlbereiche', undefined, [t('gw1', 'Alltag und Mentalitäten', ['50er-Jahre', '70er-Jahre', 'Zeit der Friedlichen Revolution'])], 'wahl'),
  ] },
  { id: 'geo', name: 'Geographie', short: 'Geo', group: 'Gesellschaftswissenschaften', tagline: 'Weltmeer, Naturraum und Wirtschaftsraum Sachsen, Europa im Wandel.', source: 'lp-geo', areas: [
    area('geo-1', 'Lernbereich 1: Das Weltmeer und seine Nutzung', 12, [
      t('o1a', 'Weltmeer und Klima', ['Gliederung, hypsometrische Kurve', 'Wasserkreislauf, Meeresströmungen', 'Küstenwüsten, El Niño'], 'geo-weltmeer'),
      t('o1b', 'Nutzung des Weltmeeres', ['Rohstoffe, Nahrung, Verkehr'], 'geo-weltmeer'),
    ]),
    area('geo-2', 'Lernbereich 2: Naturraum Sachsen', 10, [t('o2a', 'Oberflächenformen und Böden', ['naturräumliche Gliederung', 'Verwitterung, Erosion, Sedimentation', 'Bodenbildung und Bodenprofil'], 'geo-sachsen')]),
    area('geo-3', 'Lernbereich 3: Wirtschaftsraum Sachsen', 20, [
      t('o3a', 'Wirtschaftssektoren', ['Modell nach Fourastié, Einordnung Sachsens'], 'geo-wirtschaft'), t('o3b', 'Landwirtschaft', ['Einflussfaktoren, EU-Agrarpolitik, ökologischer Landbau'], 'geo-landwirtschaft'),
      t('o3c', 'Standortfaktoren und Raumanalyse', ['Standortwahl, Strukturwandel'], 'geo-wirtschaft'), t('o3d', 'Bevölkerung', ['Struktur und Entwicklung, regionales Beispiel'], 'geo-bevoelkerung'),
    ]),
    area('geo-4', 'Lernbereich 4: Europa im Wandel', 8, [t('o4a', 'Disparitäten und Transformation', ['Ursachen und Ausgleich', 'Transformation am Beispiel Russlands'], 'geo-europa')]),
    area('geo-w', 'Wahlbereiche', undefined, [t('ow1', 'Raumanalyse vor Ort', ['Stadt, ländlicher Raum oder Euroregion'])], 'wahl'),
  ] },
  { id: 'grw', name: 'GRW', short: 'GRW', group: 'Gesellschaftswissenschaften', tagline: 'Soziale Marktwirtschaft, internationale Politik und die Europäische Union.', source: 'lp-grw', areas: [
    area('grw-1', 'Lernbereich 1: Wirtschaft und Wirtschaftsordnung', 25, [
      t('r1a', 'Wirtschaftsordnungen', ['freie Marktwirtschaft und Zentralverwaltungswirtschaft', 'Soziale Marktwirtschaft, Tarifautonomie'], 'grw-marktwirtschaft'),
      t('r1b', 'Markt und Wirtschaftskreislauf', ['Angebot, Nachfrage, Preisbildung', 'erweiterter Kreislauf'], 'grw-marktwirtschaft'),
      t('r1c', 'Konjunktur und Stabilitätsgesetz', ['Konjunkturzyklus, BIP', 'Magisches Vieleck'], 'grw-marktwirtschaft'),
      t('r1d', 'Zukunft der Sozialen Marktwirtschaft', ['Digitalisierung, Klimaschutz, Grundeinkommen'], 'grw-zukunft'),
    ]),
    area('grw-2', 'Lernbereich 2: Herausforderungen für Europa', 25, [
      t('r2a', 'Internationale Politik', ['Frieden, Krieg, Konflikt, Krise', 'UNO, NATO, OSZE, Multilateralismus'], 'grw-international'),
      t('r2b', 'Europäische Union', ['Selbstverständnis, Institutionen, Entscheidungen', 'Demokratiedefizit, Erweiterung'], 'grw-eu'),
      t('r2c', 'Verantwortung in der Welt', ['Entwicklungszusammenarbeit', 'Migration und Asyl'], 'grw-verantwortung'),
    ]),
    area('grw-w', 'Wahlbereiche', undefined, [t('rw1', 'Unternehmen und Entscheidung', ['Gründung planen']), t('rw2', 'Zukunft Europas', ['Zukunftsvision'])], 'wahl'),
  ] },
  { id: 'inf', name: 'Informatik', short: 'Inf', group: 'Informatik und Sport', tagline: 'Algorithmen umsetzen, Sprachen verstehen, Projekte planen.', source: 'lp-inf', areas: [
    area('inf-1', 'Lernbereich 1: Algorithmen', 11, [
      t('i1a', 'Grundstrukturen und Datentypen', ['Zahlen, Zeichenketten, Wahrheitswerte', 'Zuweisung, verknüpfte Bedingungen', 'Unterprogramme und Bibliotheken'], 'inf-algorithmen'),
      t('i1b', 'Maschinelle Entscheidungen', ['autonomes Fahren, Gesichtserkennung'], 'inf-entscheidungen'),
    ]),
    area('inf-2', 'Lernbereich 2: Sprachen', 8, [
      t('i2a', 'Reguläre Sprachen', ['Syntax und Semantik', 'reguläre Ausdrücke'], 'inf-regex'),
      t('i2b', 'Auszeichnungssprachen', ['Struktur, Verweise, Ausgabeformate'], 'inf-auszeichnung'),
    ]),
    area('inf-3', 'Lernbereich 3: Komplexaufgabe', 6, [t('i3a', 'Informatisches Projekt', ['Planung, Umsetzung und Test im Team'])]),
    area('inf-w', 'Wahlbereiche', undefined, [t('iw1', 'Wahlbereiche', ['3D-Computergrafik', 'zeitabhängige Medien', 'Robotik'])], 'wahl'),
  ] },
  { id: 'spo', name: 'Sport', short: 'Spo', group: 'Informatik und Sport', tagline: 'Theorie zu Training und Gesundheit. Praxis findet in der Halle statt.', source: 'lp-spo', areas: [
    area('spo-1', 'Theoretische Grundlagen', undefined, [t('s1a', 'Training und Gesundheit', ['Wirkungen des Sporttreibens', 'Fitness'])], 'pflicht', 'Der Lehrplan ordnet Theorie den Sportarten zu und nennt für Klasse 10 keinen eigenen Theorie-Lernbereich. Dafür gibt es noch keine Lektion.'),
  ] },
]
