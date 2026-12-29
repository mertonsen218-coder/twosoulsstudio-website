# Two Souls Studio – Website

Die Website von Two Souls Studio unter **https://twosoulsstudio.de**: Studio-Startseite mit den Spielen
ABYSS und Rising Tower, dazu eine eigene Seite für ABYSS.
Reines HTML, CSS und ein kleines Skript, ohne Baukasten und ohne Build-Schritt. GitHub Pages liefert
den Branch `main` direkt aus.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `index.html` | Startseite Deutsch (Studio, Spiele, Über uns, Support) |
| `en/index.html` | Startseite Englisch |
| `abyss/`, `en/abyss/` | Seite zu ABYSS (Helden, Ebenen, Bilder, Fragen) |
| `rising-tower/`, `en/rising-tower/` | Seite zu Rising Tower (Spiel, Bilder, Fragen) |
| `impressum/`, `en/imprint/` | Impressum |
| `datenschutz/`, `en/privacy/` | Datenschutzerklärung (Website und App ABYSS) |
| `abyss/spielen/`, `en/abyss/play/` | Weiterleitung: hier lag bis 29.12.2026 die Testversion im Browser |
| `404.html` | Fehlerseite |
| `assets/css/style.css` | Aussehen (Farben aus `scripts/ui/ui_style.gd` von ABYSS) |
| `assets/js/site.js` | Menü am Handy, Parallax im Kopfbild, Bilder groß ansehen |
| `assets/img/` | Grafiken aus ABYSS als WebP (von Eric), `assets/img/rt/` Icon und Store-Bilder von Rising Tower |
| `assets/fonts/` | Schriften als WOFF2, SIL Open Font License |

## Ändern

- Texte stehen direkt in den HTML-Dateien. Deutsch und Englisch sind getrennte Dateien: eine Änderung
  immer in beiden machen.
- Neue Store-Screenshots: aus `docs/store/screenshots/de|en` im ABYSS-Repo als WebP nach
  `assets/img/shots/de|en/` (große Fassung 1280×720 und `_s` mit 640×360).
- Ändert sich etwas an Daten, Netzwerk, Werbung oder Käufen im Spiel: `datenschutz/` und `en/privacy/`
  anpassen, Datum oben ändern und in der Play Console die Datensicherheit prüfen.
- Lokal ansehen: `python3 -m http.server` im Ordner starten und `http://localhost:8000` öffnen.

## Hosting

GitHub Pages aus `main`, Ordner `/`. Die Domain steht in der Datei `CNAME`, die GitHub beim Eintragen
der eigenen Domain selbst anlegt. DNS-Einträge siehe `docs/DNS.md`.

Keine Rechtsberatung: Impressum und Datenschutzerklärung sind eine sorgfältige Vorlage, ersetzen aber
keine Prüfung durch einen Anwalt.
