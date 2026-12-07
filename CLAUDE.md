# Two Diamonds Studio – Website

Website von Champs Studio „Two Diamonds Studio“ unter https://twodiamondsstudio.com (GitHub Pages, Repository twothirdsstudio/twothirdsstudio.github.io, Branch main, `.nojekyll`: alle Dateien werden so ausgeliefert, wie sie hier liegen).

## Wer arbeitet hier
- Die Website macht Claude selbst (nicht Codex) und lädt Änderungen direkt zu GitHub hoch.
- Nach jeder Arbeit einen Eintrag oben in LOGBUCH.md ergänzen.

## Aufbau
- Zweisprachig: Deutsch unter `/`, Englisch unter `/en/`. Jede Seite hat ihr Gegenstück (hreflang, Sitemap).
- Seiten: Start (App-Hub), `ordnerei/`, `support/`, `datenschutz/` + `en/privacy/`, `impressum/` + `en/imprint/`, drei Projekte unter `projekte/`, eigene `404.html`.
- Versteckte Weiterleitungen zum App Store (nie verlinken, nicht in die Sitemap): `uni/`, `tiktok/`, `karte/`.
- Gemeinsames Aussehen in `assets/style.css` (Farben als Variablen in `:root`), Skript `assets/site.js`.
- HTML-Dateien sind einzeilig/kompakt; Änderungen am besten per Skript mit genauen Ersetzungen und Zählprüfung.

## Regeln
- Studio spricht in der „wir“-Form. Studioname überall „Two Diamonds Studio“.
- Logo: Zeichen A (schwarze und blaue Raute, überlappend). Im Dunkelmodus Zeichen D (dunkle Kachel mit weißer und blauer Raute). Favicon: `assets/favicon.svg` (wechselt selbst), `favicon.ico`, `assets/apple-touch-icon.png`.
- App-Store-Knöpfe nur mit dem offiziellen Apple-Badge (`assets/badge-appstore-de.svg` / `-en.svg`, unverändert) und dem Kampagnen-Link `ct=website`.
- Keine Tracker, keine externen Schriften oder Bibliotheken (alles liegt lokal).
- Handy zuerst: kein graues Tipp-Rechteck, Hover nur in `@media (hover:hover)`, gedrückte Zustände wie bei Apple (leicht kleiner bzw. gedimmt).
- Vor dem Hochladen prüfen: HTML-Validierung, JSON-LD parsebar, Screenshots auf Handy- und Desktop-Breite ansehen.
