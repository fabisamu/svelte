# Website von Spenger & Glawar-Barth

Verkaufsseite für Websites, Betreuung und Coaching. Preise und Leistungen stammen aus der Verkaufsmappe (Blätter B1 bis B3).

Fertige Seite: `dist/index.html` (eine Datei, läuft ohne Internet-Nachladen auf jedem Webspace).

## Vor dem Veröffentlichen

1. `src/config.js` ausfüllen: WhatsApp, E-Mail, Telefonnummern, Impressum, Hosting-Anbieter. Alles darin steht später öffentlich auf der Seite.
2. Prüfen, dass nirgends mehr „noch eintragen“ steht.
3. `LIVE` auf `true` stellen. Erst dann darf Google die Seite aufnehmen.
4. Neu bauen und `dist/index.html` hochladen.
5. Impressum und Datenschutz vorher prüfen lassen, z. B. bei der Wirtschaftskammer.

## Preise ändern

Pakete, Extras, Betreuung und Coaching stehen in `src/data.js`. Karten und Preisrechner übernehmen sie von dort. Die Texte im Abschnitt „Nach dem Start“ stehen in `src/seite.js`, dort die Preise mitändern, ebenso in der Verkaufsmappe.

## Bauen

```sh
npm install --no-save three@0.187.0 esbuild@0.28.2 @fontsource-variable/gabarito@5.3.1 @fontsource-variable/figtree@5.3.1
node build.mjs
```

`node tools/bilder.cjs` rendert Vorschaubild und Figuren neu (braucht Playwright, nur nötig, wenn sich das 3D-Modell ändert).

## Farben

- Blau: Grundfarbe, wirkt verlässlich.
- Orange: nur für die wichtigsten Knöpfe, damit klar ist, wo es weitergeht.
- Grün: nur für Häkchen und das Versprechen „Sie zahlen erst, wenn Ihnen der Entwurf gefällt“.
- Gelb: Haus und „Wir“-Abschnitt, warm und persönlich.

Bewusst nicht dabei: Countdown, „nur noch 2 Plätze“, erfundene Bewertungen oder Kundenzahlen. „Beliebt“ aus der Mappe fehlt bei der Betreuung, solange es noch keine Kunden gibt.
