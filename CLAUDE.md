# Two Diamonds Studio – Website

Website von Champs Studio „Two Diamonds Studio“ unter https://twodiamondsstudio.com (GitHub Pages, Repository twothirdsstudio/twothirdsstudio.github.io, Branch main, `.nojekyll`: alle Dateien werden so ausgeliefert, wie sie hier liegen).

## Wer arbeitet hier
- Die Website macht Claude selbst (nicht Codex) und lädt Änderungen direkt zu GitHub hoch.
- Nach jeder Arbeit einen Eintrag oben in LOGBUCH.md ergänzen.

## Aufbau
- Zweisprachig: Deutsch unter `/`, Englisch unter `/en/`. Jede Seite hat ihr Gegenstück (hreflang, Sitemap).
- Seiten: Start (Studio-Startseite: Leistungen, Beispiele, Ablauf, Werkstatt mit Apps/Projekten, Kontakt), `leistungen/` + `en/services/`, `ordnerei/`, `support/`, `datenschutz/` + `en/privacy/`, `impressum/` + `en/imprint/`, drei Projekte unter `projekte/`, eigene `404.html`.
- Versteckte Weiterleitungen zum App Store (nie verlinken, nicht in die Sitemap): `uni/`, `tiktok/`, `karte/`.
- Unterseiten: `assets/style.css` (seit 02.01.2027 immer dunkel, gleiche Farben und Schriften wie die Startseite, Farben nur als Variablen in `:root`), Skript `assets/site.js`.
- Startseiten (DE/EN) sind seit 01.01.2027 eine Reise durch Welten (Blumen, Uhr, Oldtimer, Bäckerei, Zettelsturm zu Software), immer dunkel, mit eigenem Aussehen: `assets/reise.css` (Farben als Variablen in `:root`), `assets/reise.js`, Bilder und Schriften in `assets/reise/`. Sie nutzen `style.css` und `site.js` nicht. Darunter: `#leistungen`, `#ablauf`, `#apps` mit `#projekte`, `#kontakt`.
- `assets/reise/*.bin` sind Bildfolgen: Uint32LE Gesamtzahl, Anzahl, dann je Bild (Nummer, Länge), danach die WebP-Daten. `grob` lädt zuerst, `fein` bei Annäherung, `-hd-` nur auf großen Bildschirmen. Tempo je Abschnitt: Liste `KN` in `reise.js`, Gesamtlänge: `#track{height}` in `reise.css`.
- HTML-Dateien sind einzeilig/kompakt; Änderungen am besten per Skript mit genauen Ersetzungen und Zählprüfung.

## Regeln
- Studio spricht in der „wir“-Form. Studioname überall „Two Diamonds Studio“.
- Logo: Zeichen A (schwarze und blaue Raute, überlappend). Im Dunkelmodus Zeichen D (dunkle Kachel mit weißer und blauer Raute). Favicon: `assets/favicon.svg` (wechselt selbst), `favicon.ico`, `assets/apple-touch-icon.png`.
- App-Store-Knöpfe nur mit dem offiziellen Apple-Badge (`assets/badge-appstore-de.svg` / `-en.svg`, unverändert) und dem Kampagnen-Link `ct=website`.
- Keine Tracker, keine externen Schriften oder Bibliotheken (alles liegt lokal).
- Handy zuerst: kein graues Tipp-Rechteck, Hover nur in `@media (hover:hover)`, gedrückte Zustände wie bei Apple (leicht kleiner bzw. gedimmt).
- Vor dem Hochladen prüfen: HTML-Validierung, JSON-LD parsebar, Screenshots auf Handy- und Desktop-Breite ansehen.

## Entscheidungen vom 07.12.2026 (1, 2, 3, 4 umgesetzt; Telefon ist wichtigster Kontakt, kein WhatsApp; Technik-Hilfe in „wir“-Form, nicht „Jan kommt“)
1. Neue Angebotsseite `/leistungen/` (EN `/en/services/`), in Navigation, Fußzeile und Sitemap. Absender Two Diamonds Studio („wir“), Jan Wroblewski als Ansprechpartner mit Foto. Anrede auf dieser Seite „Sie“.
2. Leistung „Websites für Unternehmen“: maßgeschneidert, keine Preise, stattdessen kostenloses Erstgespräch.
3. ~~Leistung „Hilfe bei Technik“ vor Ort~~ (am 15.12.2026 entfernt, siehe unten): Jan kommt vorbei, behebt Technikprobleme und erklärt, wie es funktioniert. Seniorenfreundlich und authentisch formulieren. Nicht „Fachinstallation“ schreiben (klingt nach Elektroinstallation). Das kommende Programm „Frau Hemme“ noch nicht nennen.
4. Dunkelmodus für die ganze Website, automatisch nach Systemeinstellung.
5. Handy-Visitenkarte (Bild fürs iPhone, nicht ins Repository): „Jan Wroblewski“, „Web- & App-Entwickler · Marketing Manager“, QR-Code auf twodiamondsstudio.com/leistungen.


## Entscheidungen vom 15.12.2026 (umgesetzt)
1. „Hilfe bei Technik“ (Geräte einrichten für ältere Leute) ist komplett raus, DE und EN. Nicht wieder einbauen.
2. Hauptleistung: Websites für Unternehmen. Zweite Leistung: „Software nach Maß“ (EN „Custom software“): interne Werkzeuge und Automatisierungen für Betriebe, Anker `#software`.
3. Startseite richtet sich an Unternehmen (Sie-Anrede). Navigation: Leistungen, Apps, Kontakt; Support nur noch in der Fußzeile. „Beispiele“ ist seit 27.12.2026 nicht mehr im Hauptmenü (Champ: noch zu wenige); Abschnitt `/#beispiele` und Link in der Fußzeile bleiben. Später wieder einsetzen: in `main-nav` aller Seiten nach Leistungen `<a href="/#beispiele">Beispiele</a>` bzw. `<a href="/en/#beispiele">Examples</a>`.
4. Platz für 2 Demo-Websites unter `/#beispiele` (Kacheln `#demo-1`, `#demo-2`, „Bald hier“). Wenn eine Demo fertig ist: Kachel durch Link-Kachel mit Bild ersetzen, Kennzeichnung „Demo-Website“ beibehalten. Demos nie als echte Kundenprojekte ausgeben, keine erfundenen Referenzen.
5. Vorschaubilder: `assets/og.jpg` (DE) und `assets/og-en.jpg` (EN), seit 02.01.2027 mit den Pfingstrosen und „Wir bauen, was Sie sich vorstellen können.“
- `google7fd2ba7eada61415.html` bestätigt die Google Search Console (URL-Präfix https://twodiamondsstudio.com/). Nie löschen.
- Demo-Websites liegen unter `demos/<name>/` (eigenes Aussehen, Bilder/Schriften als Dateien in `assets/`, `noindex`, nicht in die Sitemap, unten links Hinweis „Demo von Two Diamonds Studio“). Demo 1: `demos/blumen-amelie/` (fiktiver Blumenladen, von Champ mit Codex gebaut).

## Entscheidungen vom 01.01.2027
1. Startseite wird die Reise „Wir bauen, was Sie sich vorstellen können.“ Die Betriebe in der Reise sind erfunden; das steht in der Fußzeile der Startseiten und muss dort bleiben.
2. Dritte Leistung „Bei Google gefunden werden“ (EN „Get found on Google“), Anker `#google` auf `/leistungen/` und `/en/services/`: einmaliges Paket aus Google-Unternehmensprofil, Website fit für Google, Bewertungskarte mit QR-Code. Kein Abo, nie einen Platz in der Suche versprechen, kein Preis.
3. (überholt am 02.01.2027: der Abschnitt Beispiele ist ganz weg)
4. „Split-Flap Countdown“ ist von den Startseiten genommen (Champ). Die Seite `projekte/countdown/` gibt es unter ihrer Adresse weiter.

## Entscheidungen vom 02.01.2027
1. Abschnitt `#beispiele` mit Blumen Amélie ist von den Startseiten und aus den Fußzeilen: die Reise selbst ist die Demo. Die Demo liegt weiter unter `demos/blumen-amelie/`. Ersetzt die älteren Regeln zu `#beispiele`, `#demo-1` und `#demo-2`.
2. Alle Unterseiten tragen das Aussehen der Startseite (immer dunkel, Bodoni für Überschriften, Linien statt Kästen), behalten aber ihren übersichtlichen Aufbau. Ersetzt die Entscheidung „Dunkelmodus nach Systemeinstellung“. Die Projekte unter `projekte/` haben weiter ihr eigenes Aussehen.
3. Texte zum Google-Paket sachlich und professionell halten.
