# Passwortgeschützte Spiel-Version (verschlüsselt)

Damit liegt ein Web-Spiel nur **verschlüsselt** (AES-GCM, Schlüssel per PBKDF2 aus dem Passwort) im öffentlichen Repo.
Erst im Browser wird es mit dem Passwort entschlüsselt (Service Worker in `shell/sw.js`).

## Neue Spielversion oder neues Passwort

```
node tools/rt-lock/encrypt.mjs <entpackter-spielordner> <zielordner> "<passwort>"
cp -r tools/rt-lock/shell/* <zielordner>/
```

`<entpackter-spielordner>` ist der Ordner mit der `index.html` des Spiels. Alte Dateien in `<zielordner>/e/`
werden dabei ersetzt. Wer schon entsperrt hatte, muss nach einem Passwortwechsel das neue Passwort eingeben.

Wer schon entsperrt hatte, wird nach einer neuen Version automatisch zur Passwortseite geschickt.
Auf der Passwortseite gibt es einen Link „Seite zurücksetzen“ für hängende Browser.

Den Zielordner nirgends verlinken und nicht in `sitemap.xml` oder `robots.txt` eintragen.
