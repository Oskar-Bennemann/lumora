# Lumora

Persönliche Lern-App für Klasse 10 am Gymnasium in Sachsen, Schuljahr 2026/27, mit Schwerpunkt auf der Besonderen Leistungsfeststellung (BLF) im März 2027. Lumora läuft als Web-App auf iPhone und iPad, funktioniert offline und speichert alles auf dem Gerät. Es gibt keine Anmeldung, keine KI-Dienste zur Laufzeit und keine laufenden Kosten.

## Was die App kann

- **Lektionen** nach dem sächsischen Lehrplan, mit Erklärung, Modellen, Zusammenfassung und Aufgaben mit Lösungsweg
- **Modelle und Simulationen** in 2D und 3D, die mit den Formeln aus der Lektion rechnen
- **Hören:** zu jeder Lektion eine frei gesprochene Erklärung mit Text zum Mitlesen, dazu „Seite vorlesen“, beides aufgenommen mit einer natürlichen KI-Stimme
- **Üben** mit Karteikarten und gemischten Aufgaben
- **BLF-Bereich** mit Ablauf, Terminen, Lektionen, Probeprüfungen mit Zeitmessung und Teil-A-Training mit immer neuen Aufgaben
- **Lernkalender**, der offene BLF-Lektionen auf die Wochen bis zur Prüfung verteilt
- **Mein Bereich** mit Fortschritt, Favoriten, Merksätzen, Notizen, Markierungen und Verlauf
- **Übertragung zwischen iPhone und iPad** per Export und Import

Den genauen Stand je Thema zeigen [DEVELOPMENT_STATUS](docs/DEVELOPMENT_STATUS.md) und die [Lehrplanmatrix](docs/CURRICULUM_MATRIX.md).

## Entwickeln

```
npm ci
npm run dev        # Entwicklungsserver
npm test           # Logik, Modelle und Inhalte
npm run build      # Typprüfung und Produktionsversion in dist/
npm run e2e        # Browsertest gegen dist/, braucht Playwright mit Chromium
npm run docs       # Lehrplanmatrix und Quellenliste neu erzeugen
```

## Veröffentlichen

`dist/` ist eine reine Sammlung statischer Dateien und läuft auf jedem Webspace mit HTTPS, auch in einem Unterordner. Bei jeder Änderung an `main` testet, baut und veröffentlicht `.github/workflows/pages.yml` die App auf GitHub Pages. Pages muss dafür einmal in den Einstellungen des Repositorys mit der Quelle „GitHub Actions“ eingeschaltet sein. In einem privaten Repository läuft der Ablauf nicht.

Danach auf dem iPhone oder iPad die Adresse in Safari öffnen, „Teilen“ und „Zum Home-Bildschirm“ wählen.

## Dokumentation

[Architektur](docs/ARCHITECTURE.md) · [Lektionen schreiben](docs/CONTENT_FORMAT.md) · [Quellen](docs/SOURCES.md) · [Tests](docs/TESTING.md) · [Ausblick](docs/ROADMAP.md)
