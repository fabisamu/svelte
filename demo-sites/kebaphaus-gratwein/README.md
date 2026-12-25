# Kebaphaus Gratwein – Website-Entwurf (Demo)

Scroll-Website mit 3D-Szene: Der Drehspieß dreht sich, das Messer schneidet, Fleisch, Salate und Sauce fallen ins Brot. Danach kommen Öffnungszeiten, „Ruf an. Hol ab.“, die Speisekarte, ein Favoriten-Rad, Anfahrt und Kontakt.

| Datei | Inhalt |
| --- | --- |
| `dist/index.html` | Die fertige Seite als **eine** Datei (3D, Schriften und Foto eingebettet). Einfach im Browser öffnen. |
| `vorschau/kebaphaus-gratwein-vorschau.mp4` | Vorschau-Video Handy (40 s) |
| `vorschau/kebaphaus-gratwein-vorschau-desktop.mp4` | Vorschau-Video Desktop (40 s) |
| `vorschau/vorschau-handy.jpg`, `vorschau/vorschau-desktop.jpg` | Vorschaubilder |
| `src/` | Quellcode: `scene.js` (3D-Szene), `textures.js` (Texturen), `main.js` (Speisekarte, Zeiten, Interaktion), `index.html`, `style.css` |
| `assets/laden.jpg` | Platzhalterfoto |

## Vor dem Livegang ausfüllen / prüfen

- Telefonnummer (`+43000000000` / `[Telefonnummer]`), Adresse (`[Straße Hausnummer]`, `[PLZ]`) und `[Euer Name]` im Footer ersetzen (`src/index.html`).
- Impressum und Datenschutzerklärung ergänzen (Pflicht in Österreich: ECG/Mediengesetz, DSGVO).
- Preise abgleichen: Sie stammen aus dem Facebook-Beitrag vom 03.07.2022 (`src/main.js`, `MENU`). Seite 1 der Karte fehlt noch (laut Schild vermutlich Pizza).
- Das Foto ist ein fremdes Google-Maps-Foto und nur ein Platzhalter. Es muss durch eigene Fotos des Ladens ersetzt werden.
- `<meta name="robots" content="noindex, nofollow">` aus `src/index.html` entfernen, wenn die Seite live geht.

## Neu bauen

```sh
npm install three@0.187.0 esbuild@0.28.2 @fontsource/anton@5.3.1 @fontsource-variable/inter@5.3.2
node build.mjs          # schreibt dist/index.html
```

Vorschau-Video neu erzeugen: siehe Kommentar oben in `tools/vorschau.js` (braucht Playwright und ffmpeg).
