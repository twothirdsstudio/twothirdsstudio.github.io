# Logbuch – Website Two Diamonds Studio

Neuester Eintrag oben.

## 2027-01-02 – Claude
- Ziel: Website wirkt aus einem Guss, der Wechsel von der Startseite auf die Unterseiten fällt nicht mehr auf.
- Neu gemacht: `style.css` im Aussehen der Startseite (alle Unterseiten samt 404), gleiche Fußzeile überall, „Zur Startseite“ auf Leistungen. Abschnitt Beispiele entfernt. Google-Paket neu formuliert (DE/EN). Neue Vorschaubilder `og.jpg`, `og-en.jpg`. Alter Studioname in den Beschreibungen ersetzt.
- Geprüft: HTML-Validierung, JSON-LD, interne Links und Anker, Handy- und Desktop-Breite in Chromium.

## 2027-01-01 – Claude
- Ziel: Die Startseite zeigt durch eine Reise beim Scrollen, was das Studio kann.
- Neu gemacht: Startseite DE/EN als Reise durch fünf Welten (`assets/reise.css`, `reise.js`, `assets/reise/`), darunter Leistungen, Beispiele, Ablauf, Apps, Projekte, Kontakt. Dritte Leistung „Bei Google gefunden werden“ auf Start und Leistungen (DE/EN, auch in den JSON-LD-Angaben). Sitemap-Datum der vier Seiten.
- Geprüft: HTML-Validierung, JSON-LD, interne Links und Anker, Handy- und Desktop-Breite in Chromium, keine fremden Adressen. Nicht auf einem echten iPhone geprüft.
- Nach Champs iPhone-Test: Name und Menü verschwinden beim Scrollen (Zeichen bleibt), Texte direkter, Uhr kippt am Handy schräg ins Hochformat (`dreh`, `TILT` in `reise.js`), Überschriften passen sich dem Platz über dem Bild an (`fit`), auch bei vergrößerter Schrift.
- Datenmenge bei ganzer Reise: Handy etwa 26 MB, großer Bildschirm etwa 44 MB, lädt in Etappen.
- Split-Flap Countdown von den Startseiten genommen, Seite selbst bleibt erreichbar. Von Champ freigegeben und veröffentlicht.
- Nächster Schritt: Ausrollen beim Scrollen am Handy flüssiger machen.

## 2026-12-30 01:30 – Claude
- Ziel: Champ findet die Website unter „Two Diamond Studio“ (ohne s) nicht auf Seite 1.
- Gemessen (google.de, ohne Personalisierung `pws=0`): „2 diamond studio“, „2 diamonds studio“, „to diamond studio“ Platz 1; „two diamond studio“ nicht auf Seite 1 (vorn: doublediamond.studio), obwohl Google die Startseite mit `alternateName` am 27.12. gelesen hat.
- Neu gemacht: Sichtbarer Satz mit den Schreibweisen unter „Kontakt“ auf Start DE/EN (`.name-note`), weitere Varianten im `alternateName` des Studios. Keine versteckten Texte und keine Extra-Seiten je Schreibweise (gegen Googles Spam-Regeln).
- Nächster Schritt: In etwa einer Woche mit `pws=0` nachmessen. Google-Unternehmensprofil (macht Champ) dürfte zusätzlich helfen.

## 2026-12-27 18:00 – Claude
- Ziel: Auffindbar auch unter „Two Diamond Studio“, „2 Diamonds Studio“, „2 Diamond Studio“; „Beispiele“ aus dem Hauptmenü.
- Neu gemacht: Schreibvarianten in allen JSON-LD `alternateName`-Listen ergänzt, Sitemap-Datum aktualisiert. Menüpunkt „Beispiele“/„Examples“ oben auf allen 13 Seiten entfernt (Abschnitt auf der Startseite und Link in der Fußzeile bleiben).
- Stand: `alternateName` ist für Google nur ein Hinweis, keine Garantie für Platzierungen.
- Nächster Schritt: Wieder einsetzen des Menüpunkts, wenn es mehr Beispiele gibt (Anleitung in CLAUDE.md).

## 2026-12-18 17:00 – Claude
- Ziel: Auffindbar unter „Two Diamonds Studio“, „TDS“ und Schreibvarianten.
- Neu gemacht: JSON-LD `alternateName` (TDS, Two Diamonds, TwoDiamondsStudio, twodiamondsstudio) am Studio; `WebSite`-Eintrag mit Namen/alternateName auf Start DE/EN wieder ergänzt (Googles Website-Name). Fußzeile „© 2026 Two Diamonds Studio (TDS)“ auf allen Seiten. Indexierung der Startseite neu beantragt.
- Stand: Online. „TDS“ allein ist ein sehr verbreitetes Kürzel, dafür sind gute Plätze nicht realistisch; „TDS Delmenhorst“ o. Ä. eher.
- Nächster Schritt: Demo 2.

## 2026-12-18 14:45 – Claude
- Ziel: Champs Demo „Blumen Amélie“ in Slot Demo 1 bringen.
- Neu gemacht: `demos/blumen-amelie/` aus Champs einzelner HTML-Datei (Bilder und Schriften aus base64 in Dateien ausgelagert, `noindex`, Demo-Hinweis unten links). Kachel `#demo-1` auf Start DE/EN verlinkt mit Vorschaubild `assets/projekte/blumen-amelie*`; Einleitung „Beispiele“ sagt jetzt, dass die Betriebe erfunden sind.
- Stand: Online. Geprüft: Startseite vnu ohne Fehler (Demo hat einen kleinen Favicon-Hinweis aus dem Original), keine fehlenden Dateien, Screenshots Handy/Desktop.
- Nächster Schritt: Demo 2.

## 2026-12-18 14:10 – Claude
- Ziel: Kartei (fertige Web-App, https://kartei-7a61b.web.app/) auf der Studio-Website unterbringen.
- Neu gemacht: Kartei als zweite App unter „Apps“ auf der Startseite DE/EN (Karte mit Screenshot `assets/projekte/kartei*.jpg/webp`, „Web-App · Lernen“), in der Fußzeile unter Apps auf allen Seiten, und als eigenes Beispiel im Abschnitt „Software nach Maß“ auf `/leistungen/` und `/en/services/`.
- Stand: Online. Geprüft: vnu ohne Fehler, Screenshots Handy/Desktop.
- Nächster Schritt: Demo-Websites.

## 2026-12-15 22:50 – Claude
- Ziel: Google Search Console einrichten (Champs Wunsch, über sein Chrome).
- Neu gemacht: Property „URL-Präfix https://twodiamondsstudio.com/“ in Champs Google-Konto, bestätigt per Datei `google7fd2ba7eada61415.html` (nicht löschen). Indexierung der Startseite beantragt, `sitemap.xml` eingereicht.
- Stand: Google crawlt neu; Titel meist in Tagen, Favicon bis zu einigen Wochen.
- Nächster Schritt: In ein paar Tagen Sitemap-Status und Suchergebnis prüfen.

## 2026-12-15 22:30 – Claude
- Ziel: Google zeigt noch Ordnerei-Symbol und alten Titel.
- Neu gemacht: Studio-Symbol als PNG mit hellem Hintergrund `assets/icon-192.png`/`icon-512.png` (für Google-Suchergebnisse, die runde Ausschnitte zeigen), `site.webmanifest`, beides auf allen Seiten verlinkt. Alte Favicons waren schon seit 07.12. das Studio-Logo; das Ordnerei-Symbol bei Google ist Googles alter Zwischenspeicher.
- Stand: Online. Google übernimmt Symbol und Titel erst nach erneutem Crawlen; beschleunigen über Search Console (Domain bestätigen, Startseite „Indexierung beantragen“).
- Nächster Schritt: Champ richtet Search Console ein, danach Demo-Websites.

## 2026-12-15 21:30 – Claude
- Ziel: Website auf Webdesign als Hauptleistung umbauen, Technik-Hilfe raus.
- Neu gemacht: Startseite DE/EN neu (Hero „Websites nach Maß. Für Ihr Unternehmen.“, zwei Leistungskarten, Beispiele mit 2 Demo-Platzhaltern plus dieser Website, Ablauf in 4 Schritten, Werkstatt mit Ordnerei und Projekten, Kontakt mit Jan). `/leistungen/` und `/en/services/`: Technik-Abschnitt ersetzt durch „Software nach Maß“, Meta, JSON-LD und Vorschaubilder neu. Navigation und Fußzeile auf allen Seiten neu, 404 verlinkt Leistungen. Smart App Banner von der Startseite entfernt (bleibt auf Ordnerei-Seiten). Nicht mehr genutzte CSS-Regeln (.easy, .call, .huge) entfernt.
- Stand: Online. Geprüft: vnu ohne Fehler, JSON-LD parsebar, Screenshots Handy/Desktop hell/dunkel.
- Nächster Schritt: 2 Demo-Websites bauen (Champ besorgt Higgsfield für Bilder), dann Platzhalter ersetzen.

## 2026-12-07 11:50 – Claude
- Ziel: Angebotsseite und Dunkelmodus.
- Neu gemacht: `/leistungen/` und `/en/services/` (Sie-Anrede, „wir“-Form, Websites für Unternehmen mit Ablauf in 4 Schritten und dieser Website als Beispiel, Hilfe bei Technik mit großer Schrift und Anruf-Knopf, Jan als Ansprechpartner mit Foto `assets/jan-*.webp`/`jan.jpg`), JSON-LD (ProfessionalService + 2 Services), in Navigation, Fußzeile und Sitemap mit hreflang. Dunkelmodus nach Systemeinstellung über Variablen in `:root` (feste Farben in style.css auf Variablen umgestellt), theme-color hell/dunkel auf allen Seiten, Logo im Kopf im Dunkeln weiß/blau. Projektseiten haben eigenes Aussehen und bleiben unverändert.
- Stand: Online. Kein WhatsApp (Champ: erst mal ohne). Geprüft: vnu-Validierung ohne Fehler, JSON-LD parsebar, Screenshots Handy/Desktop hell/dunkel.
- Nächster Schritt: Handy-Visitenkarte (PNG bzw. Wallet-Karte, nicht ins Repo).

## 2026-12-07 11:25 – Claude
- Ziel: Ausbau planen (Angebotsseite, Technik-Hilfe, Dunkelmodus, Handy-Visitenkarte).
- Neu gemacht: Steckbrief mit Champ abgestimmt, Entscheidungen in CLAUDE.md unter „Geplant“ festgehalten. Noch nichts gebaut.
- Stand: Offen sind Kontaktwege (Telefon/Mail/WhatsApp), Foto von Jan und Screenshot der Visitenkarte seines Vaters als Vorlage.
- Nächster Schritt: Neuer Chat baut nach CLAUDE.md, zuerst grober Entwurf der Seite zum Antippen.

## 2026-12-07 11:05 – Claude
- Ziel: Studio-Logo bei Google und im Browser statt Ordnerei-Icon; Tippen auf dem Handy ohne graues Rechteck.
- Neu gemacht: Logo A im Kopf und Fuß aller Seiten; neues `assets/favicon.svg` (hell A, im Dunkelmodus D), `favicon.ico` (16/32/48), `assets/favicon-96.png`, `assets/favicon-192.png`, `assets/apple-touch-icon.png` (A auf hell), `assets/logo.svg` und `logo-512.png` auf A. Ordnerei-Seiten behalten das Ordnerei-Icon als Apple-Touch-Icon. Tipp-Markierung abgeschaltet, gedrückte Zustände (Links dimmen, Karten und Badge werden leicht kleiner), Hover nur noch mit Maus. CLAUDE.md und dieses Logbuch angelegt, beide in robots.txt gesperrt.
- Stand: Online. Google übernimmt das neue Symbol erst beim nächsten Besuch der Startseite (Tage bis Wochen).
- Nächster Schritt: Champs Antworten zu Angebotsseite „Websites“, Handy-Visitenkarte und Dunkelmodus abwarten, dann Entwurf zeigen.

## 2026-11-22 04:45 – Claude
- Ziel: Website optimieren (Punkte 1–10 aus dem Website-Check).
- Neu gemacht: /karte-Weiterleitung, Ordnerei-Seite DE/EN aktualisiert und auf Suchbegriffe ausgerichtet, offizielles App-Store-Badge mit Kampagne `website`, Smart App Banner, strukturierte Daten, Sitemap mit hreflang, Vorschaubilder, 404-Seite, WebP-Bilder, Mondjahr schneller.
- Stand: Online. Impressum (noch Privatadresse) und Google Search Console bewusst verschoben.
- Nächster Schritt: Impressum auf Etisoft-Adresse umstellen, sobald die Händleradresse im App Store geändert ist.
