import type { Subject } from '../types'
import { area, t } from './make'

export const languages: Subject[] = [
  { id: 'deu', name: 'Deutsch', short: 'Deu', group: 'Sprachen', tagline: 'Texte erschließen, Deutungen belegen und überzeugend schreiben.', source: 'lp-deu', areas: [
    area('deu-1', 'Lernbereich 1: Junge Menschen in der Literatur', 30, [
      t('d1a', 'Sturm und Drang', ['Roman oder Drama der Epoche', 'biografisches und historisches Wissen zur Sinnerschließung', 'Sprachwandel'], 'deu-sturm-drang'),
      t('d1b', 'Epischer Text der Gegenwart', ['Ganzschrift nach Wahl der Schule', 'Vergleich von Motiven']),
    ]),
    area('deu-2', 'Lernbereich 2: Pragmatische Texte', 15, [
      t('d2a', 'Textanalyse und Texterörterung', ['Aufbau erfassen und wiedergeben', 'Argumentation beurteilen', 'eigene Thesen entwickeln'], ['deu-argumentation', 'deu-eroerterung']),
      t('d2b', 'Materialgestütztes Schreiben', ['Material auswerten, Schreibplan, Überarbeitung'], 'deu-material'),
    ]),
    area('deu-3', 'Lernbereich 3: Kurzprosa', 10, [
      t('d3a', 'Kurzgeschichte und Parabel', ['Merkmale, Erzählhaltung, Konfliktgestaltung'], ['deu-text-erschliessen', 'deu-erzaehlen']),
      t('d3b', 'Textinterpretation schreiben', ['Schreibprozess, Aufsatztechnik, Zitieren'], ['deu-stilmittel', 'deu-interpretation']),
    ]),
    area('deu-4', 'Lernbereich 4: Filme untersuchen und gestalten', 10, [t('d4a', 'Filmsprache', ['Kamera, Bild und Ton, Zeit und Raum', 'Literaturverfilmung'], 'deu-film')]),
    area('deu-5', 'Lernbereich 5: Faust', 25, [t('d5a', 'Goethes „Faust I“', ['Rahmenszenen und Gelehrtentragödie', 'Gretchentragödie', 'Faust-Stoff', 'Dramentheorie, Szeneninterpretation'], 'deu-faust')]),
    area('deu-6', 'Lernbereich 6: Sprachfunktionen und Sprachkritik', 10, [t('d6a', 'Sprache und Gesellschaft', ['Spracherwerb, Sprachfunktionen', 'Sprachpflege, Angemessenheit in Medien'], 'deu-sprache')]),
    area('deu-w', 'Wahlbereiche', undefined, [t('dw1', 'Identitätsentwürfe', ['Keun oder Hesse']), t('dw2', 'Sinneserfahrung', ['Süskind oder Schneider']), t('dw3', 'Wahrheit und Verbrechen', ['Dürrenmatt'])], 'wahl'),
  ] },
  { id: 'eng', name: 'Englisch', short: 'Eng', group: 'Sprachen', tagline: 'Hören, Lesen und vor allem Schreiben in den Formaten der BLF.', source: 'lp-eng', areas: [
    area('eng-1', 'Lernbereich 1: Fachbezogene Strategien', undefined, [
      t('e1a', 'Hör- und Lesestrategien', ['Erwartungen aufbauen, skimming, scanning, intensives Lesen'], ['eng-listening', 'eng-reading']),
      t('e1b', 'Schreiben planen und überarbeiten', ['planen, ausführen, kontrollieren'], 'eng-writing'),
    ]),
    area('eng-2', 'Lernbereich 2: Linguistische Grundlagen', undefined, [
      t('e2a', 'Zeiten und komplexe Strukturen', ['tense system', 'Modalität, Emphase, „lassen“', 'gerund und infinitive, participles'], 'eng-grammar'),
      t('e2b', 'Verknüpfungen und Register', ['connectives', 'formal und informal English'], ['eng-writing', 'eng-grammar']),
    ]),
    area('eng-3', 'Lernbereich 3: Texte und Themenbereiche', undefined, [
      t('e3a', 'Personal Identity, Education, Jobs', ['Wortfelder und Schreibanlässe'], ['eng-listening', 'eng-writing']),
      t('e3b', 'Media and Communication', ['Medieneinfluss, soziale Netzwerke'], 'eng-reading'),
      t('e3c', 'Cultural and Social Studies', ['USA, civil rights movement, Englisch als Weltsprache'], 'eng-society'),
      t('e3d', 'Science and Technology, History', ['künstliche Intelligenz, Gentechnik, Geschichte der englischsprachigen Welt'], 'eng-science'),
      t('e3e', 'Literature and Creative Writing', ['Romanauszüge, short stories, poetry'], 'eng-literature'),
    ]),
    area('eng-w', 'Wahlbereiche', undefined, [t('ew1', 'English-speaking Parts of the World', ['zum Beispiel South Africa, Canada']), t('ew2', 'Weitere Wahlbereiche', ['Addictions, English Cooking, Natives and Immigrants, Rock and Pop Music'])], 'wahl'),
  ], },
  { id: 'lat', name: 'Latein', short: 'Lat', group: 'Sprachen', tagline: 'Lektürephase Klasse 10: Ciceros Rhetorik und Catulls Gedichte.', source: 'lp-lat', areas: [
    area('lat-1', 'Lernbereich 1: Fachbezogene Strategien', undefined, [t('l1a', 'Texte erschließen und übersetzen', ['Satzmodell, satzwertige Konstruktionen, Umgang mit dem Wörterbuch'], 'lat-konstruktionen')]),
    area('lat-2', 'Lernbereich 2: Linguistische Grundlagen', undefined, [
      t('l2a', 'Satzwertige Konstruktionen', ['AcI, NcI, Partizipien, Ablativus absolutus, Gerundium und Gerundivum'], 'lat-konstruktionen'),
      t('l2b', 'Modi und Kasus', ['Konjunktiv im Hauptsatz: Optativ, Hortativ, Iussiv, Prohibitiv, Potentialis, Irrealis, Deliberativ', 'weitere Kasusfunktionen'], 'lat-konjunktiv'),
    ]),
    area('lat-3', 'Lernbereich 3: Texte und Themenbereiche', undefined, [
      t('l3a', 'Cicero und die Rhetorik', ['Redegattungen, Aufbau, Stilmittel', 'Leben Ciceros, späte Republik'], 'lat-cicero'),
      t('l3b', 'Catull', ['lyrisches Ich, Neoteriker', 'elegisches Distichon', 'Rezeption'], 'lat-catull'),
    ]),
    area('lat-w', 'Wahlthemen', undefined, [t('lw1', 'Stellung der Frau', ['Quellen und Klischees']), t('lw2', 'Weitere Wahlthemen', ['Entdeckungsliteratur, Urbs Roma, Plinius, Wertvorstellungen, romanische Sprachen'])], 'wahl'),
  ] },
]
