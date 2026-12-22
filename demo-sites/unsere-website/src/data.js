// ===== Angebote und Preise =====
// Stand der Verkaufsmappe (Blätter B1, B2, B3). Bei Änderungen beide Stellen anpassen.
export const PAKETE = [
  { id: 'start', name: 'Start', preis: 390, satz: 'Das Wichtigste, schnell online.',
    punkte: ['Eine Seite, am Handy optimiert', 'Speisekarte mit Preisen', 'Öffnungszeiten mit „Jetzt geöffnet“', 'Anruf- und Routen-Button', 'Impressum und Datenschutz', '2 Korrekturrunden'] },
  { id: 'standard', name: 'Standard', preis: 690, tipp: 'Unsere Empfehlung', satz: 'Für die meisten Lokale: alles, was Gäste suchen.',
    basis: 'Alles aus Start, dazu:',
    punkte: ['Fotos vor Ort von Essen und Lokal', 'Google-Unternehmensprofil gepflegt und mit der Seite verknüpft', 'QR-Speisekarte für Tische und Fenster', '1 Stunde Coaching inklusive'] },
  { id: 'premium', name: 'Premium', preis: 990, satz: 'Für Restaurants mit mehr Angebot und vielen Touristen.',
    basis: 'Alles aus Standard, dazu:',
    punkte: ['Mehrere Unterseiten, z. B. Mittagsmenü und Catering', 'Zweisprachig, z. B. Deutsch und Englisch', 'Instagram-Einbindung', 'Bewertungs-QR-Aufsteller', 'Moderne Animationen'] },
];
export const EXTRAS = [
  { id: 'qr', name: 'QR-Aufsteller für Tische und Fenster', preis: 30, ab: true },
  { id: 'fotos', name: 'Neue Fotos, z. B. für die neue Saison', preis: 50, ab: true },
  { id: 'druck', name: 'Speisekarte als Druck-PDF', preis: 40, ab: true },
  { id: 'aktion', name: 'Aktions- oder Eröffnungsseite', preis: 80, ab: true },
  { id: 'sprache', name: 'Weitere Sprache', preis: 90 },
  { id: 'effekt', name: '3D-Effekt beim Scrollen', preis: 590, ab: true },
];
export const BETREUUNG = [
  { id: 'rundum', name: 'Rundum', preis: 29, satz: 'Sie schicken uns Änderungen per WhatsApp, wir setzen sie innerhalb von 48 Stunden um.' },
  { id: 'hosting', name: 'Nur Hosting', preis: 12, satz: 'Domain, Hosting und technische Updates. Änderungen nach Aufwand.' },
];
export const COACHING = [
  { id: 'einzel', name: 'Einzeltermin', preis: 75, satz: '60 Minuten bei Ihnen im Lokal, an Ihrem Handy.' },
  { id: 'paket', name: 'Paket „Online sichtbar“', preis: 199, satz: '3 Termine zu je 60 Minuten, verteilt auf ca. 3 Monate.' },
];

// ===== Beispiel-Lokale für das 3D-Handy (erfunden) =====
export const LOKALE = {
  cafe: { chat: 'Melange ab morgen 4,10 €', label: 'Café', farbe: '#c2402a', zeile: 'Frühstück, Kaffee und Kuchen', offen: '7:30–19:00', heute: 'bis 19:00 Uhr',
    karte: [['Melange', 'mit Milchschaum', '3,90'], ['Großer Brauner', 'doppelter Espresso, Milch', '4,20'], ['Frühstück für eine Person', 'Semmeln, Ei, Marmelade', '9,80'], ['Apfelstrudel', 'mit Schlagobers', '5,20'], ['Topfentorte', 'hausgemacht', '4,90']],
    en: [['Melange', '3,90'], ['Double espresso', '4,20'], ['Breakfast', '9,80'], ['Apple strudel', '5,20']] },
  imbiss: { chat: 'Döner ab morgen 5,80 €', label: 'Imbiss', farbe: '#c2402a', zeile: 'Döner, Dürüm und Falafel', offen: '10:00–22:00', heute: 'bis 22:00 Uhr',
    karte: [['Döner', 'Salate und Sauce nach Wahl', '5,50'], ['Dürüm', 'im dünnen Fladen gerollt', '6,50'], ['Falafel', 'vegetarisch', '5,20'], ['Teller mit Pommes', 'Fleisch, Salat, Brot', '10,50'], ['Ayran', '0,25 l', '2,20']],
    en: [['Doner kebab', '5,50'], ['Durum wrap', '6,50'], ['Falafel', '5,20'], ['Plate with fries', '10,50']] },
  pizzeria: { chat: 'Salami ab morgen 11,20 €', label: 'Pizzeria', farbe: '#2f7d4f', zeile: 'Pizza aus dem Steinofen', offen: '11:00–22:30', heute: 'bis 22:30 Uhr',
    karte: [['Margherita', 'Tomaten, Mozzarella, Basilikum', '9,50'], ['Salami', 'Tomaten, Mozzarella, Salami', '10,90'], ['Vegetaria', 'Gemüse der Saison', '10,90'], ['Lasagne', 'hausgemacht', '11,50'], ['Tiramisu', 'nach Familienrezept', '5,90']],
    en: [['Margherita', '9,50'], ['Salami', '10,90'], ['Lasagne', '11,50'], ['Tiramisu', '5,90']] },
  gasthaus: { chat: 'Schnitzel ab morgen 15,50 €', label: 'Gasthaus', farbe: '#2f5d46', zeile: 'Steirische Küche', offen: '11:00–23:00', heute: 'bis 23:00 Uhr',
    karte: [['Wiener Schnitzel', 'vom Schwein, Erdäpfelsalat', '14,90'], ['Backhendlsalat', 'mit Kernöl', '13,90'], ['Kürbiscremesuppe', 'mit Kernöl und Brot', '5,90'], ['Käferbohnensalat', 'mit Zwiebel', '6,50'], ['Kaiserschmarrn', 'mit Zwetschkenröster', '9,90']],
    en: [['Viennese schnitzel', '14,90'], ['Fried chicken salad', '13,90'], ['Pumpkin soup', '5,90'], ['Kaiserschmarrn', '9,90']] },
};
export const FARBEN = [['Ziegelrot', '#c2402a'], ['Tannengrün', '#2f5d46'], ['Meerblau', '#1f6f9c'], ['Beere', '#8c2f5b'], ['Senf', '#b9791a']];

export const euro = (n) => n.toLocaleString('de-AT', { useGrouping: 'always' }).replace(/\s/g, '.') + ' €';
