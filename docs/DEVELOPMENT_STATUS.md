# Entwicklungsstand

Stand: 25.12.2026. Den Stand je Lernbereich zeigt die erzeugte [CURRICULUM_MATRIX](CURRICULUM_MATRIX.md) (`npm run docs`).

## Fertig und im Browser getestet

- Start, Fächer, Lektionen, Suche, Lernkalender, Mein Bereich, Einstellungen, helle und dunkle Darstellung
- Aufgaben mit Eingabeprüfung, Hinweisen und Lösungswegen, Fortschritt, Notizen, Favoriten, Markierungen, Merksätze
- Üben: Karteikarten aus allen Fachbegriffen mit wachsenden Abständen, gemischte Aufgabenrunden, Lernübersicht der letzten zwölf Wochen
- Speicherung in IndexedDB, Export, Import und Abgleich zwischen Geräten per Datei
- Interaktive Modelle in 2D und 3D, jedes wird im Test bedient
- BLF-Bereich: Teil-A-Training mit unbegrenzt vielen Aufgaben, Probeprüfungen mit Zeitmessung und Auswertung in Mathematik, Deutsch und Englisch
- Englische Hörtexte als Audiodateien, auch offline
- Hören: gesprochene Erklärung zu jeder Lektion mit Mitlesen, Tempo und gemerkter Stelle, dazu „Seite vorlesen“ (im Test mit nachgebildeter Gerätestimme)
- Offline-Betrieb nach dem ersten Besuch

Umfang und Ergebnisse der Tests stehen in [TESTING](TESTING.md).

## Fachliche Prüfung

- Alle Lektionen und Prüfungen wurden mit KI-Unterstützung geschrieben.
- Alle Lektionen wurden in einem zweiten KI-gestützten Durchgang vollständig gelesen (`geprueft: <Datum>` im Kopf). Die App zeigt das am Ende der Lektion an.
- Alle sieben Probeprüfungen wurden gelesen, die Zahlenwerte in Mathematik nachgerechnet und die Zeilenangaben der Zitate in Deutsch per Skript geprüft.
- Aktuelle Zahlen (Bevölkerung, Asyl, Hunger, Klima, Regelbedarf) wurden im Dezember 2026 stichprobenartig mit Behörden- und Presseseiten verglichen. Sie veralten und stehen deshalb mit Jahr im Text.
- Nicht online gegengeprüft, sondern aus Fachwissen: lateinische Originalzitate, Verszählung in „Faust“, Grenzwerte für Trinkwasser und Zusatzstoffe, einzelne Studien (LEO 2018, Gesichtserkennung 2018), Beschäftigtenanteile 1950.
- Verteilung der Punkte in den Probeprüfungen und die Dauer in Englisch sind Annahmen. Das steht in den Hinweisen jeder Prüfung.
- Generatoren für Teil A werden im Test unabhängig nachgerechnet.
- Die gesprochenen Erklärungen sind KI-gestützt aus den Lektionen geschrieben und auf ihre Form geprüft. Eine Stichprobe wurde vollständig gegengelesen. Die Aufnahmen prüft eine Spracherkennung, kein Mensch hat alle angehört.
- **Keine Lehrkraft hat die Inhalte geprüft.** Im Zweifel gelten Unterricht und amtliche Unterlagen.

## Nicht getestet

- Echte iPhones und iPads, Safari, Installation auf dem Home-Bildschirm. Getestet wurde in Chromium mit deren Bildschirmgrößen.
- Vorlesen mit den echten Stimmen von iPhone und iPad, auch bei gesperrtem Bildschirm
- VoiceOver
- Nicht amtliche Links in der Quellenliste (Museen, Behörden, Lexika) wurden nicht einzeln aufgerufen.

## Veröffentlichung

Öffentliches Repository `lumora`, Auslieferung über GitHub Pages. Entwickelt wird im privaten Repository, übertragen wird jeweils der geprüfte Stand.

## Bewusst nicht enthalten

- Religion, Ethik, Kunst und Musik
- Ganzschriften und längere Texte aus geschütztem Material
- Themen, die in der Matrix „Recherchiert“ heißen: Der Lehrplaninhalt ist erfasst, eine Lektion gibt es noch nicht. Die App zeigt sie als „Noch offen“. Das betrifft alle Wahlbereiche, Sport und einzelne Lernbereiche in Deutsch, Geschichte und Informatik.
