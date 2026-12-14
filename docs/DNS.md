# twosoulsstudio.de mit GitHub Pages verbinden

Die Domain wurde bei der Anmeldung zu Google Workspace gekauft. Verwaltet wird sie dann bei
**Squarespace**. Die DNS-Einträge stellst du dort ein, nicht bei Google.

Wichtig: Die Einträge für **Google Workspace** (MX, TXT mit `v=spf1` oder `google-site-verification`,
DKIM) nicht anfassen, sonst kommt keine E-Mail mehr an.

## 0a. GitHub Pages einschalten

Repo `twosoulsstudio-website` → **Settings** → links **Pages** → bei **Source** „Deploy from a branch“,
darunter **Branch** `main` und Ordner `/ (root)` wählen → **Save**. Nach ein bis zwei Minuten läuft die Seite
unter https://mertonsen218-coder.github.io/twosoulsstudio-website/.

## 0b. Prüfen, wo die Domain liegt

Google Admin-Konsole → **Konto** → **Domains** → **Domains verwalten** → bei twosoulsstudio.de
**Details ansehen** → **Erweiterte DNS-Einstellungen**. Dort steht der Anbieter (meist Squarespace)
und die Zugangsdaten. Steht dort Enom oder DomainDiscount24, gelten die Schritte sinngemäß.

## 1. Domain bei GitHub bestätigen (Schutz vor Übernahme)

1. Auf GitHub oben rechts aufs Profilbild → **Settings** → links **Pages**.
2. **Add a domain** → `twosoulsstudio.de` eintragen → **Add domain**.
3. GitHub zeigt einen **TXT-Eintrag** an, etwa so:
   - Host: `_github-pages-challenge-mertonsen218-coder`
   - Wert: eine lange Zeichenfolge
4. Diesen TXT-Eintrag wie in Schritt 3 bei Squarespace anlegen (Typ **TXT**).
5. Ein paar Minuten warten, dann bei GitHub **Verify** klicken.

## 2. Domain im Repo eintragen

Repo `twosoulsstudio-website` → **Settings** → **Pages** → bei **Custom domain** `twosoulsstudio.de`
eintragen → **Save**. (GitHub legt dabei die Datei `CNAME` im Repo an.)

## 3. DNS-Einträge bei Squarespace

1. Bei Squarespace anmelden ([domains.squarespace.com](https://domains.squarespace.com) oder über den Link
   in der Admin-Konsole aus Schritt 0) und **Domains** öffnen.
2. **twosoulsstudio.de** → **DNS** (oder **DNS-Einstellungen**).
3. Gibt es einen Block **Squarespace Defaults** mit A-Einträgen auf `198.185.159.x` / `198.49.23.x`
   oder einem CNAME `www` → `ext-sq.squarespace.com`: diese Einträge löschen (Papierkorb-Symbol).
   Den Block **Google Workspace** stehen lassen.
4. Unter **Custom records** → **Add record** diese Einträge anlegen:

| Typ | Host | Wert |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | mertonsen218-coder.github.io |

TTL jeweils auf dem Standardwert lassen. Die AAAA-Einträge (IPv6) sind freiwillig, schaden aber nicht.

## 4. Warten und HTTPS einschalten

- Bis die Einträge überall gelten, dauert es meist 10 bis 60 Minuten, manchmal bis 24 Stunden.
- Danach im Repo unter **Settings** → **Pages** einen Haken bei **Enforce HTTPS** setzen.
  Ist der Haken grau, ist das Zertifikat noch nicht fertig: später nochmal schauen.
- Prüfen: https://twosoulsstudio.de und https://www.twosoulsstudio.de müssen die Seite zeigen.

## 5. Play Console anpassen

- **Datenschutzerklärung**: `https://twosoulsstudio.de/datenschutz/`
- **Website** im Store-Eintrag: `https://twosoulsstudio.de`

Quelle der IP-Adressen: [GitHub Docs, Managing a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
