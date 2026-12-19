# Verkaufsmappe: Websites & Coaching für Lokale

Für Fabian Spenger und Lukas Glawar-Barth. Alles zum Ausdrucken, damit ihr im Lokal gut vorbereitet seid.

## Was ist drin?

| Datei | Wofür |
| --- | --- |
| `pdf/Verkaufsmappe_komplett.pdf` | Alle 21 Seiten: Deckblatt und die Register A, B und C |
| `pdf/1_Fuer_euch_intern.pdf` | **Register A**: Spickzettel, Ablauf, Gesprächsleitfaden, Einwände, interne Preise, Coaching-Pläne, Rechtliches (12 Seiten) |
| `pdf/2_Zum_Herzeigen.pdf` | **Register B**: Preisblätter für Kunden (Start, Standard, Premium), Betreuung & Coaching, Extras, Spickzettel für das Lokal (4 Seiten) |
| `pdf/3_Formulare.pdf` | **Register C**: Besuchsliste, Besuchsprotokoll, Auftrag, Fragebogen, Coaching-Plan (5 Seiten) |
| `Visitenkarten.html` | Editor für die Visitenkarten. Im Browser öffnen, Daten eintragen, drucken |
| `pdf/Visitenkarten_Vorschau_A4.pdf` | Vorschau: 10 Karten pro A4-Seite mit Schnittmarken (noch ohne Kontaktdaten) |
| `pdf/Visitenkarten_Vorschau_Druckerei.pdf` | Vorschau: Druckerei-Format 85 × 55 mm mit 3 mm Beschnitt (noch ohne Kontaktdaten) |
| `Verkaufsmappe.html` | Die Mappe als Webseite. Oben Kontaktdaten eintragen und einzelne Register drucken |

## Die drei Register

- **A · Für euch (intern):** nie dem Kunden zeigen. A1 ist der Spickzettel für die Jackentasche.
- **B · Zum Herzeigen:** in Klarsichthüllen zeigen und als Set dalassen. Alle Preise sind Endpreise.
- **C · Zum Ausfüllen:** vor jedem Rundgang frisch drucken. Mengen stehen in A2.

## Kontaktdaten eintragen

Die PDFs haben bei Telefon und E-Mail noch leere Schreiblinien. So kommen eure Daten hinein:

1. **Visitenkarten:** `Visitenkarten.html` öffnen und Telefon, E-Mail und Website eintragen. Der QR-Code erscheint automatisch. Die Daten bleiben nur in eurem Browser gespeichert.
2. **Kundenblätter:** `Verkaufsmappe.html` öffnen und oben in der dunklen Leiste die Daten eintragen. Mit „B Kundenblätter“ drucken. Im selben Browser werden die Daten aus dem Visitenkarten-Editor meist automatisch übernommen (je nach Browser).

**Wichtig:** Dieses Repository ist öffentlich. Tragt Telefonnummern und E-Mail-Adressen nicht in `src/mappe.html` ein und committet sie nicht. Nutzt dafür die Eingabefelder im Browser.

## Drucken

**Mappe:**
- Im Druckdialog „Ränder: Keine“ wählen und „Hintergrundgrafiken“ einschalten.
- Einmal komplett drucken und in einen Ordner mit drei Trennblättern (A, B, C) heften.
- B1 bis B3 zusätzlich 5-mal drucken, zum Dalassen.

**Visitenkarten:**
- **Zu Hause:** „A4-Bogen drucken“ wählen, Skalierung 100 %, doppelseitig über die lange Kante drucken, auf dickem Papier (250–300 g). Dann an den Schnittmarken schneiden.
- **Druckerei** (z. B. Flyeralarm, Vistaprint oder ein Copyshop): „Druckerei-PDF“ wählen und als PDF speichern.
  - Das PDF hat 4 Seiten: Fabian vorne, Fabian hinten, Lukas vorne, Lukas hinten.
  - Format 85 × 55 mm, 3 mm Beschnitt, 300 g matt.
  - Bei Online-Druckereien meist je Person ein eigener Auftrag (2 Seiten).
  - Sieht deutlich professioneller aus als selbst gedruckt.

## Preise ändern

Die Preise stehen an mehreren Stellen in `src/mappe.html` und müssen überall gleich sein:

| Seite | Inhalt |
| --- | --- |
| A1 | Preisübersicht |
| A4 | Gesprächsleitfaden |
| A5 | Coaching |
| A7 | Preise intern |
| A9 | Anrechnung des Einzeltermins |
| B1, B2, B3 | Preisblätter für Kunden |
| C3 | Auftrag |

Danach neu bauen.

## Neu bauen

```sh
npm install @fontsource/anton@5.3.1 @fontsource/inter@5.2.8 qrcode-generator@1.4.4 playwright
NODE_PATH=./node_modules node build.mjs        # HTML + PDFs
NODE_PATH=./node_modules node build.mjs --nopdf # nur HTML
```

Die Quelltexte liegen in `src/`. Das Build bettet die Schriften Anton und Inter (SIL Open Font License) und den QR-Generator qrcode-generator (MIT) ein. Dadurch funktionieren beide HTML-Dateien auch offline.

*Kein Rechtsrat. Rechtliches (Gewerbe, Steuer, Verträge) im Zweifel bei der WKO-Gründungsberatung klären.*
