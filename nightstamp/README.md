# Nightstamp

Clubs und Events in Graz, Wien, Linz, Salzburg und Innsbruck – und sehen, welche Freunde mitgehen.
Mit echten Clubs und Terminen (jeweils mit Quelle), Pflicht-Konto mit Name und Geschlecht, „Freunde finden“,
KI-Assistent, Altersprüfung, Datenschutz/Impressum/AGB und Zahlung über Stripe.

## Starten

```bash
cd nightstamp
npm install
cp .env.example .env   # Werte eintragen, siehe unten
npm start              # http://localhost:3000
```

Ohne Schlüssel läuft die Seite auch: KI und Zahlung zeigen dann einen Hinweis, dass sie noch nicht
eingerichtet sind, und Anmeldelinks erscheinen im Server-Log statt per E-Mail. **Mit `NODE_ENV=production`
geht Registrieren nur mit `SMTP_URL`** – ohne E-Mail-Versand kann sich niemand anmelden.

`npm run preview` baut `preview.html`: eine einzelne Datei ohne Server zum Herzeigen. Registrieren geht dort ohne
E-Mail, die Freunde sind deutlich markierte Beispielprofile, und nichts wird gespeichert.

## Konto und Freunde

- Ohne Konto sieht man nur die Startseite mit ein paar Terminen. Registrieren: Name (2–24 Zeichen), Geschlecht
  (Mann, Frau, Divers), E-Mail, Geburtsdatum (ab 16), Zustimmung zum Datenschutz. Angemeldet wird per Link, ohne Passwort.
- Andere sehen von einer Person **nur Name und Geschlecht** – nie E-Mail, Alter oder sonst etwas.
- Freunde finden über: Namenssuche (nur wer das selbst einschaltet und volljährig ist; ab Werk aus),
  6-stelligen Freundescode oder Einladungslink `BASE_URL/?add=CODE`. Wer einen Einladungslink annimmt, ist sofort befreundet.
- Freunde sehen gegenseitig ihre Zusagen (abschaltbar). Bei jedem Event steht, welche Freunde hingehen.
- Anfragen annehmen, ablehnen, zurückziehen; Freunde entfernen; blockieren (die andere Person merkt nichts und findet einen nicht mehr).
- Grenzen gegen Spam: höchstens 40 Anfragen pro Tag, 200 offene Anfragen, 30 Suchen pro Minute.

## Trinkspiele

Unter „Spiele“ (nur für Konten ab 18 sichtbar):

| Spiel | Karten | Zugang |
| --- | --- | --- |
| Ich hab noch nie … | 64 | gratis für alle Konten ab 18 |
| Wer würde eher … | 50 | Premium; ohne Premium 3 Probekarten, dann Hinweis auf Premium |
| Stempelrunde (mit Namen, Aufgaben, Duellen, Regeln) | 63 | Premium; ohne Premium 3 Probekarten |

- Eine Runde hat bis zu 40 Karten, alle 12 Karten kommt eine Wasserpause.
- Die Karten liegen in `data/games.json` und gehen nur über den Server raus (`POST /api/games/deck`). Premium-Karten
  sind also nicht im öffentlichen JavaScript zu finden. Unter 18 antwortet der Server mit „ab 18“.
- Regeln für neue Karten: höchstens drei Schlucke, kein Exen und keine Shots, nichts Gefährliches, nichts Sexuelles,
  niemanden bloßstellen. `npm run check` prüft unter anderem, dass DE und EN vorhanden sind und keine Shots vorkommen.
- „Fair spielen“ steht bei jedem Spiel: Jeder Schluck darf alkoholfrei sein, niemand muss trinken, wer fährt, trinkt nichts.
- Spielernamen bleiben im Browser und werden nicht gespeichert. Am Ende einer Runde gibt es „Runde auf Nightstamp einladen“.

## Was du eintragen musst (`.env`)

| Wofür | Variablen | Woher |
| --- | --- | --- |
| KI-Assistent | `ANTHROPIC_API_KEY` | platform.claude.com |
| Zahlung | `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` | dashboard.stripe.com |
| E-Mail | `SMTP_URL`, `MAIL_FROM` | dein E-Mail-Anbieter |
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
public/legal.js    Datenschutz, Impressum, AGB mit Rücktrittsrecht, Jugendschutz
public/styles.css  Aussehen (aus der Vorschau, plus Ergänzungen)
public/og.png      Vorschaubild beim Teilen (WhatsApp, Instagram, …), 1200×630
public/icon-*.png  App-Icons (Startbildschirm), dazu manifest.webmanifest und robots.txt
scripts/           check-data.js (Daten prüfen), build-preview.js (preview.html bauen)
public/fonts/      Schriften, lokal ausgeliefert (kein Google-Abruf)
data/              Clubs, Events, Spielkarten (games.json) und die Datenbank-Datei db.json (wird beim Betrieb angelegt)
```

## Datenschutz und Alter in Kürze

- Geburtsdatum bei der Registrierung (ab 16). Gespeichert wird nur „volljährig ja/nein“.
- Name und Geschlecht sind für andere sichtbar, sonst nichts. Namenssuche ist Opt-in und nur für Volljährige.
- Premium und Zusagen bei 18+-Events erst ab 18.
- Kein Tracking, keine Werbung, keine Drittanbieter-Skripte, Schriften lokal. Nur ein technisch nötiges Cookie nach der Anmeldung.
- Unter „Konto“: alle Daten herunterladen (Art. 15/20 DSGVO, inklusive Profil, Freunde, Anfragen und Blockierungen)
  und Konto sofort löschen (Art. 17) – man verschwindet dabei auch aus allen Freundeslisten.
- KI-Chat erst nach Einwilligung; der Verlauf wird am Server nicht gespeichert.
- Karten- und Kontodaten werden nur bei Stripe eingegeben.

## Vor dem Start erledigen

**Ohne diese Punkte funktioniert die Seite nicht richtig:**

- [ ] `NODE_ENV=production` und `BASE_URL=https://deine-domain.at` setzen (für sichere Cookies und das Vorschaubild beim Teilen).
- [ ] `SMTP_URL` und `MAIL_FROM` eintragen und eine Test-Registrierung machen. Ohne E-Mail-Versand kann sich niemand registrieren.
- [ ] Alle `OPERATOR_*` eintragen. Sonst zeigen Impressum und Datenschutz rote Platzhalter.
- [ ] Wenn ein Reverse-Proxy davor steht: `TRUST_PROXY=1`.
- [ ] Stripe (siehe oben) zuerst mit `sk_test_…` durchspielen, dann auf Live-Schlüssel wechseln. Ohne Schlüssel zeigt Premium „noch nicht eingerichtet“.
- [ ] `ANTHROPIC_API_KEY` für den KI-Assistenten (optional; ohne ihn bleibt der Button mit Hinweis).
- [ ] `data/db.json` regelmäßig sichern (enthält alle Konten und Freundschaften).

**Außerdem:**

- Rechtstexte in `public/legal.js` von einer Rechtsberatung prüfen lassen. Sie sind sorgfältig geschrieben, ersetzen aber keine Beratung.
- Auftragsverarbeitungsverträge mit Hosting-Anbieter, E-Mail-Dienst, Stripe und Anthropic abschließen.
- `data/db.json` ist eine einfache Datei. Für eine Instanz reicht das; bei mehreren Servern oder vielen Nutzern auf eine Datenbank umstellen. Regelmäßig sichern.
- Eventdaten laufend aktualisieren (siehe oben) und bei den Clubs gegenprüfen.
