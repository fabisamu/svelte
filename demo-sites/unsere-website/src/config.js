// ===== Eure Daten =====
// Hier eintragen, dann neu bauen (siehe README). Leere Felder erscheinen auf der Seite als „noch eintragen“.
// Achtung: Alles, was hier steht, ist später öffentlich auf der Website zu sehen.
export const KONTAKT = {
  whatsapp: '', // nur Ziffern mit Landesvorwahl, z. B. 436601234567
  mail: '',
  personen: [
    { name: 'Fabian Spenger', tel: '' },
    { name: 'Lukas Glawar-Barth', tel: '' },
  ],
  region: 'Graz und Umgebung',
};

// Pflichtangaben fürs Impressum (E-Commerce-Gesetz, Mediengesetz)
export const IMPRESSUM = {
  inhaber: '', // wer verrechnet, z. B. „Fabian Spenger“ oder eure Gesellschaft
  adresse: '',
  gewerbe: '', // z. B. Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik
  behoerde: '', // z. B. Magistrat Graz
  uid: '', // nur falls vorhanden
  hosting: '', // Hosting-Anbieter der Website (für die Datenschutzerklärung)
};

// Erst auf true stellen, wenn Kontakt und Impressum ausgefüllt sind.
// true: Google darf die Seite finden, der Hinweis „Entwurf“ verschwindet.
export const LIVE = false;
