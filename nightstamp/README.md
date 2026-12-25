# Nightstamp

Clubs und Events in Graz, Wien, Linz, Salzburg und Innsbruck als Plakatstapel zum Wischen. Mit echten Clubs
und Terminen, KI-Assistent, Altersprüfung, Datenschutz/Impressum/AGB und Zahlung über Stripe.

## So funktioniert das Wischen

- Plakat nach rechts: „Ich gehe hin“, der Stempel landet auf dem Plakat. Nach links: weiter. Antippen: Details.
- Es geht auch mit den Knöpfen, mit der Maus und mit den Pfeiltasten. „Zurückholen“ macht den letzten Wisch rückgängig.
- Ohne Anmeldung wird das Event nur im Browser gemerkt und zählt nicht. Nach der Anmeldung werden die gemerkten
  Events als Zusagen eingetragen. Weggewischte Plakate sind nach dem Neuladen wieder da.
- Städte und Tage lassen sich ebenfalls wischen, die Blätter von unten zieht man am Griff nach unten weg.
- Die Plakate zeichnet `public/poster.js` aus den Eventdaten: Farbe und Motiv kommen aus der Musikrichtung, die
  Einzelheiten aus der Event-ID. So braucht kein neues Event ein Bild.

## Starten

```bash
cd nightstamp
npm install
cp .env.example .env   # Werte eintragen, siehe unten
npm start              # http://localhost:3000
```

Ohne Schlüssel läuft die Seite auch: KI und Zahlung zeigen dann einen Hinweis, dass sie noch nicht
eingerichtet sind, und Anmeldelinks erscheinen im Server-Log statt per E-Mail.

## Was du eintragen musst (`.env`)

| Wofür | Variablen | Woher |
| --- | --- | --- |
| KI-Assistent | `ANTHROPIC_API_KEY` | platform.claude.com |
| Zahlung | `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | dashboard.stripe.com |
| E-Mail | `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` | dein E-Mail-Anbieter |
| Rechtstexte | `OPERATOR_*` | deine Betreiberdaten |
| Adresse | `BASE_URL`, `NODE_ENV=production` | deine Domain (https) |

**Stripe einrichten**

1. Im Dashboard unter *Entwickler → Webhooks* einen Endpunkt auf `BASE_URL/api/stripe/webhook` anlegen mit den
   Ereignissen `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `invoice.paid`,
   `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`.
2. Unter *Einstellungen → Zahlungsmethoden* einschalten, was angeboten werden soll (Karte, Apple Pay, Google Pay,
   EPS, PayPal, Klarna …). Der Checkout zeigt automatisch die passenden an.
3. Unter *Einstellungen → Abrechnung → Kundenportal* das Portal aktivieren, damit „Abo und Rechnungen verwalten“
   funktioniert.

Preise stehen in `server.js` (`PLANS`), in Cent und inklusive Umsatzsteuer.

## Online stellen mit Render

Im Repository liegt `render.yaml`. Damit legt Render den Dienst mit allen Einstellungen an
(Frankfurt, Ordner `nightstamp`, dauerhafter Speicher unter `/var/data`, Start-Befehle):

1. Auf render.com mit GitHub anmelden.
2. **New → Blueprint**, das Repository und den Branch `claude/website-ai-privacy-payments-miwodp` wählen.
3. Render fragt die geheimen Werte ab (Schlüssel, E-Mail-Zugang, Betreiberdaten). Was du noch nicht hast,
   lässt du leer und trägst es später unter **Environment** nach. Danach startet der Dienst neu.
4. `BASE_URL` ist zuerst die Adresse, die Render anzeigt, nach dem Verbinden der Domain `https://nightstamp.at`.

Ein bezahlter Plan (Starter) ist nötig: Nur damit gibt es den dauerhaften Speicher und E-Mail-Versand über SMTP.
Prüfen, ob alles läuft: `https://deine-adresse/healthz` zeigt `ok`, und das Log zeigt beim Start, welche
Teile (KI, Zahlung, E-Mail) eingeschaltet sind und ob die Anmeldung beim E-Mail-Server klappt.

## Platzhalterseite bis zum Start

`coming-soon/` enthält eine schwarze „launching soon…“-Seite mit Discolichtern und einer drehenden
3D-Discokugel (Canvas, in voller Bildschirmauflösung). Es ist eine einzige Datei ohne Cookies, Tracking oder
externe Dateien; Schrift und Code sind eingebettet. Ohne JavaScript erscheint eine einfache Kugel aus CSS.
Bis zum Start liegt sie im Webspace beim Domain-Anbieter:

1. `coming-soon/index.html` in den Hauptordner der Domain hochladen (Dateimanager oder FTP).
   Liegt dort eine `index.php` oder eine andere Startseite, hat diese Vorrang und muss weg.
2. Optional `coming-soon/og.jpg` daneben legen: Das ist das Vorschaubild, wenn jemand den Link teilt.

Zum Start zeigt die Domain per DNS auf Render (A-Record und CNAME für `www`, die genauen Werte zeigt Render
beim Hinzufügen der Domain an), dann verschwindet die Platzhalterseite von selbst.

Vorsicht mit der E-Mail: Bei cPanel-Hostern zeigt der MX-Eintrag oft auf `nightstamp.at` selbst und `mail` ist ein
CNAME auf `nightstamp.at`. Würde man dann nur den A-Record der Domain ändern, kämen keine Mails mehr an.
Deshalb **vor** der Umstellung:

1. Die jetzige IP-Adresse aus dem A-Record von `nightstamp.at` notieren (das ist der Mailserver des Hosters).
2. `mail.nightstamp.at` als eigenen A-Record auf genau diese IP setzen (einen CNAME `mail` vorher löschen).
3. Den MX-Eintrag auf `mail.nightstamp.at` stellen, falls er auf `nightstamp.at` zeigt.
4. Erst dann den A-Record von `nightstamp.at` und `www` auf Render ändern. SPF-, DKIM- und DMARC-Einträge (TXT) bleiben.

Webmail und Mail-Programme danach über `mail.nightstamp.at` bzw. den Kundenbereich des Hosters öffnen,
nicht mehr über `nightstamp.at/webmail`. Am sichersten lässt man die Umstellung vom Support des Hosters machen.

## Clubs und Events pflegen

Die Inhalte liegen in zwei Dateien:

- `data/venues.json` – Städte und Clubs (Name, Adresse, Musik, Website)
- `data/events.json` – Termine mit Datum, Uhrzeit, Preis, Mindestalter, Link und Quelle

Felder, die nicht bekannt sind, bleiben `null`; die Website zeigt dann „beim Veranstalter“ statt einer geschätzten
Zahl. Vergangene Termine blendet die Seite von selbst aus. Nach jeder Änderung:

```bash
npm run check   # prüft die Dateien auf Tippfehler
```

und den Server neu starten. Kostenlos sichtbar sind die ersten drei Clubs jeder Stadt in der Reihenfolge der Datei.

## Aufbau

```
server.js          Server: Website, Konten, Zusagen, Live-Meldungen, Erinnerungen, KI, Stripe
public/index.html  Seite
public/app.js      Oberfläche (Deutsch/Englisch)
public/swipe.js    Gesten: Stapel, Blätter von unten, Städteband
public/poster.js   Plakate, gezeichnet aus den Eventdaten
public/legal.js    Datenschutz, Impressum, AGB mit Rücktrittsrecht, Jugendschutz
public/styles.css  Aussehen
public/fonts/      Schriften, lokal ausgeliefert (kein Google-Abruf)
data/              Clubs, Events und die Datenbank-Datei db.json (wird beim Betrieb angelegt)
preview.html       Vorschau in einer Datei, ohne Server (npm run preview baut sie neu)
```

## Datenschutz und Alter in Kürze

- Alterstor beim ersten Besuch (ab 16), Geburtsdatum bei der Registrierung. Gespeichert wird nur „volljährig ja/nein“.
- Premium und Zusagen bei 18+-Events erst ab 18.
- Kein Tracking, keine Werbung, keine Drittanbieter-Skripte, Schriften lokal. Nur ein technisch nötiges Cookie nach der Anmeldung.
- Unter „Konto“: alle Daten herunterladen (Art. 15/20 DSGVO) und Konto sofort löschen (Art. 17).
- KI-Chat erst nach Einwilligung; der Verlauf wird am Server nicht gespeichert.
- Karten- und Kontodaten werden nur bei Stripe eingegeben.

## Vor dem Start erledigen

- Rechtstexte in `public/legal.js` von einer Rechtsberatung prüfen lassen. Sie sind sorgfältig geschrieben, ersetzen aber keine Beratung.
- Auftragsverarbeitungsverträge mit Hosting-Anbieter, E-Mail-Dienst, Stripe und Anthropic abschließen.
- `data/db.json` ist eine einfache Datei. Für eine Instanz reicht das; bei mehreren Servern oder vielen Nutzern auf eine Datenbank umstellen. Regelmäßig sichern.
- Eventdaten laufend aktualisieren (siehe oben) und bei den Clubs gegenprüfen.
