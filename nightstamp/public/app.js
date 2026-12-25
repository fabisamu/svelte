/* Nightstamp – Oberfläche. Die Daten kommen vom Server.
   poster.js zeichnet die Plakate, swipe.js bewegt sie, diese Datei hält den Zustand und die Ansichten. */
(function () {
  'use strict';

  /* ---------- Icons ---------- */
  var ICON = {
    stack: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8.5 6.5l9.2-2 2.6 12-2.3.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><rect x="4" y="7.5" width="11.5" height="13" rx="1" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    door: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3 21h18M6 21V4a1 1 0 0 1 1-1h7v18M14 5l4 1.6V21" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="10.8" cy="12.5" r="1.3" fill="currentColor"/></svg>',
    stamp: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 13.5c.6-2-1.4-3.6-1.4-6a4.4 4.4 0 0 1 8.8 0c0 2.4-2 4-1.4 6M5 17.5v-2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2zM5 21h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>',
    cross: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    undo: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5L4 9l4 4M4.6 9H14a5.5 5.5 0 0 1 0 11H9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    note: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M9 18V5.5l10-2V16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="2.7" fill="currentColor"/><circle cx="16.5" cy="16" r="2.7" fill="currentColor"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M14.5 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.1l-5.6 2.9 1.1-6.2L2.9 9.4l6.3-.9z" fill="currentColor"/></svg>',
    person: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    ext: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    search: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4.2-4.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    bell: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 20.5a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    cards: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3" y="6.5" width="11" height="15" rx="2" transform="rotate(-10 8.5 14)" fill="none" stroke="currentColor" stroke-width="2"/><rect x="10" y="3" width="11" height="15" rx="2" transform="rotate(8 15.5 10.5)" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    users: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="9" cy="8" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2.5 20c1-3.6 3.6-5.5 6.5-5.5s5.5 1.9 6.5 5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14.8c1.7.7 2.9 2.4 3.5 5.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    share: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3v12M7.5 7.5L12 3l4.5 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    spark: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" fill="currentColor"/></svg>'
  };
  var LEVELS = ['quiet', 'good', 'full', 'queue'];
  var GENRE_ORDER = ['techno', 'rave', 'dnb', 'house', 'hiphop', 'latin', 'rock', 'pop', 'party', 'festival', 'student'];
  var FREE_CLUBS = 3;

  /* ---------- Texte ---------- */
  var T = {
    de: {
      question: function (c) { return 'Was geht in ' + c + '?'; },
      cityLabel: 'Stadt wählen', langSwitch: 'EN, switch to English', nav: 'Hauptmenü',
      hint: 'Echte Termine aus öffentlichen Kalendern, die Quelle steht bei jedem Event. Prüfe Zeit und Tickets vor dem Losgehen beim Veranstalter.',
      deckLabel: 'Eventstapel', daysLabel: 'Tag wählen',
      skip: 'Nicht meins', undo: 'Zurückholen', details: function (x) { return x + ': Details öffnen'; },
      howto: 'Rechts wischen: hingehen. Links: weiter. Antippen: Details.',
      howtoKeys: 'Ziehen, klicken oder die Pfeiltasten benutzen.',
      stampSaved: 'Gemerkt', stampGoing: 'Bin dabei!',
      now: function (x) { return 'Oben liegt jetzt: ' + x; },
      nToday: function (n) { return n + (n === 1 ? ' Event' : ' Events'); },
      endTitle: function (c) { return 'Mehr ist in ' + c + ' gerade nicht eingetragen.'; },
      endPicked: function (n) { return n === 1 ? 'Einen Abend hast du dir ausgesucht.' : n + ' Abende hast du dir ausgesucht.'; },
      endNone: 'Hol die weggewischten Plakate zurück oder schau in eine andere Stadt.',
      again: function (n) { return n === 1 ? 'Das weggewischte Plakat zurückholen' : 'Alle ' + n + ' weggewischten zurückholen'; },
      toNights: 'Meine Nächte ansehen', fromStart: 'Ab heute anzeigen',
      listTitle: function (c) { return 'Alle Termine in ' + c; },
      saved: 'Nur gemerkt, zählt noch nicht.',
      nights: 'Meine Nächte',
      nightsNone: 'Hier landet alles, wo du hingehst. Wische im Stapel nach rechts oder tippe auf „Ich gehe hin“.',
      toDeck: 'Zum Stapel',
      nightsWait: function (n) { return n === 1 ? 'Ein Event ist nur in diesem Browser gemerkt.' : n + ' Events sind nur in diesem Browser gemerkt.'; },
      nightsWaitText: 'Sie zählen erst, wenn du sie zusagst.',
      nightsRetry: 'Jetzt zusagen',
      remove: 'Entfernen', removeLabel: function (x) { return x + ' entfernen'; },
      music: 'Musik', musicAll: 'Alle Musik', musicTitle: 'Welche Musik?', musicText: function (c) { return 'Der Stapel zeigt dann nur diese Richtung in ' + c + '.'; },
      nextAt: 'Als Nächstes',
      all: 'Alle',
      genres: { techno: 'Techno', rave: 'Rave', dnb: 'Drum & Bass', hiphop: 'HipHop', house: 'House', latin: 'Latin', rock: 'Rock', pop: 'Pop & Indie', party: 'Party', festival: 'Festival', student: 'Studentenparty' },
      clubs: 'Clubs', premium: 'Premium', discover: 'Entdecken', signin: 'Anmelden', account: 'Konto',
      today: 'Heute', tomorrow: 'Morgen', noTime: 'offen',
      go: 'Ich gehe hin', gone: 'Bin dabei',
      going: function (n) { return n === 0 ? 'Noch keine Zusagen' : n === 1 ? '1 geht hin' : n + ' gehen hin'; },
      ticketsFrom: function (p) { return 'Tickets ab ' + p + ' €'; },
      from: function (p) { return 'ab ' + p + ' €'; },
      free: 'Eintritt frei', infoTickets: 'Infos & Tickets', priceUnknown: 'Preis beim Veranstalter',
      emptyEvents: function (c) { return 'Dazu ist in ' + c + ' gerade nichts eingetragen.'; },
      emptyClubs: function (c) { return 'Dazu ist in ' + c + ' kein Club eingetragen.'; },
      showAll: 'Alle Musikrichtungen zeigen',
      back: 'Zurück',
      fWhen: 'Wann', fWhere: 'Wo', fMusic: 'Musik', fEntry: 'Einlass', fSource: 'Quelle',
      fAddress: 'Adresse', fWeb: 'Website',
      fromTime: function (t) { return 'ab ' + t; }, timeOpen: 'Uhrzeit beim Veranstalter',
      age: function (a) { return a ? 'ab ' + a + ' Jahren' : 'Mindestalter beim Veranstalter erfragen. Ausweis mitnehmen.'; },
      buyNote: 'Du kaufst direkt beim Veranstalter. Nightstamp verkauft keine Tickets und verlangt keinen Aufschlag.',
      sourceLine: function (s, d) { return s + ', Stand ' + d; },
      remOff: 'Erinnerung am Eventtag', remOn: 'Erinnerung ist an',
      remSet: 'Erinnerung an. Du bekommst am Eventtag eine E-Mail.', remUnset: 'Erinnerung aus.',
      voteRule: 'Eine Stimme pro Konto. Alle anderen sehen nur die Zahl. Deine Freunde sehen deinen Namen, außer du schaltest das unter „Freunde“ ab.',
      liveTitle: 'Wie voll ist es?', liveAsk: 'Bist du schon dort? Wie voll ist es?',
      lv: { quiet: 'Ruhig', good: 'Gut besucht', full: 'Voll', queue: 'Lange Schlange' },
      liveMeta: function (m, n) { return 'Letzte Meldung vor ' + m + ' Min., ' + n + (n === 1 ? ' Meldung' : ' Meldungen') + ' in der letzten Stunde'; },
      liveNone: 'Noch keine Meldung', liveNoneText: 'In der letzten Stunde hat niemand gemeldet.',
      liveLater: 'Live-Meldungen gibt es am Abend des Events.',
      liveLocked: 'Mit Premium siehst du live, wie voll es ist und ob eine Schlange steht.',
      liveWho: 'Melden kann, wer zugesagt hat.',
      liveThanks: 'Danke! Deine Meldung hilft allen, die noch unterwegs sind.',
      liveTeaser: 'Wie voll?',
      copy: 'Infos kopieren', copied: 'Kopiert', copyFail: 'Kopieren ist hier gesperrt.',
      askAi: 'KI zu diesem Event fragen',
      askAiPrompt: function (t, v) { return 'Erzähl mir mehr über „' + t + '“ im ' + v + '. Was sollte ich wissen und was passt sonst noch dazu?'; },
      site: function (v) { return 'Website von ' + v; },
      next: 'Nächste Events', noNext: 'Bei uns ist gerade kein Termin eingetragen. Das aktuelle Programm findest du auf der Website des Clubs.',
      moreClubs: function (n, c) { return 'Noch ' + n + (n === 1 ? ' Club' : ' Clubs') + ' in ' + c; },
      moreClubsText: 'Kostenlos siehst du drei Clubs jeder Stadt. Mit Premium siehst du alle.',
      allClubsBtn: 'Alle Clubs mit Premium',
      clubLocked: 'Website, Programm und Live-Andrang dieses Clubs siehst du mit Premium.',
      seePremium: 'Premium ansehen',
      close: 'Schließen', cancel: 'Abbrechen',
      up: {
        live: ['Live-Andrang gibt es mit Premium', 'Sieh vor dem Losgehen, wie voll es gerade ist und ob eine Schlange steht. Die Meldungen kommen von Leuten, die schon dort sind.'],
        reminder: ['Erinnerungen gibt es mit Premium', 'Wir schicken dir am Eventtag eine E-Mail mit Zeit, Ort und Ticketlink.'],
        clubs: ['Alle Clubs gibt es mit Premium', 'Kostenlos siehst du drei Clubs jeder Stadt. Mit Premium siehst du alle, mit Website, Programm und Live-Andrang.']
      },
      upPrice: 'Ab 4,99 € pro Woche, für Studierende ab 3,99 €.',
      authHead: { register: 'Konto erstellen', login: 'Willkommen zurück' },
      authLead: {
        register: 'Dauert eine Minute. Kein Passwort: Du bekommst einen Bestätigungslink per E-Mail.',
        login: 'Gib die E-Mail-Adresse deines Kontos ein. Wir schicken dir einen Anmeldelink.'
      },
      newHere: 'Neu hier', haveAccount: 'Ich habe ein Konto',
      nameLabel: 'Vorname oder Spitzname', nameHelp: 'So sehen dich deine Freunde.',
      genderLabel: 'Geschlecht', genders: { m: 'Mann', w: 'Frau', d: 'Divers' },
      findLabel: 'Andere dürfen mich in „Freunde finden“ suchen. Sie sehen nur meinen Namen und mein Geschlecht.',
      findMinor: 'In der Suche erscheinen nur Leute ab 18. Bis dahin finden dich Freunde über deinen Einladungslink.',
      errName: 'Gib 2 bis 24 Zeichen ein: Buchstaben, Ziffern, Leerzeichen oder Bindestrich.',
      errGender: 'Bitte wähle eins aus.',
      authSubmitReg: 'Konto erstellen', authSubmitLogin: 'Anmeldelink schicken',
      emailLabel: 'E-Mail-Adresse', birthLabel: 'Geburtsdatum',
      birthHelp: 'Nightstamp ist ab 16. Wir prüfen damit nur dein Alter und speichern lediglich, ob du volljährig bist.',
      privacyLabel1: 'Ich habe die ', privacyLabel2: ' gelesen und bin einverstanden, dass mein Konto angelegt wird.',
      errEmail: 'Gib eine E-Mail-Adresse ein, zum Beispiel name@beispiel.at.',
      errBirth: 'Gib dein Geburtsdatum ein.',
      errPrivacy: 'Bitte bestätige die Datenschutzerklärung.',
      authFine: 'Andere sehen von dir nur Name und Geschlecht. E-Mail-Adresse und Alter sieht niemand.',
      sentTitle: 'Schau in dein Postfach',
      sentText: function (e) { return 'Wir haben dir eine E-Mail an ' + e + ' geschickt. Öffne den Link darin auf diesem Gerät. Er gilt 30 Minuten. Nichts da? Schau auch im Spam-Ordner nach.'; },
      sentDev: 'Entwicklungsmodus: Es ist kein E-Mail-Versand eingerichtet. Der Link steht auch im Server-Log.',
      sentDevNone: 'Entwicklungsmodus: Zu dieser Adresse gibt es kein Konto. Im Betrieb bekäme die Person einen Hinweis per E-Mail.',
      sentDevBtn: 'Anmeldelink jetzt öffnen',
      signedIn: 'Angemeldet.', signedVote: function (n) { return n === 1 ? 'Angemeldet. Deine Zusage zählt.' : 'Angemeldet. Deine ' + n + ' Zusagen zählen.'; },
      pickLeft: function (n) { return (n === 1 ? 'Eine Zusage' : n + ' Zusagen') + ' ging nicht: Dort ist der Einlass erst ab 18.'; },
      welcomeTitle: function (n) { return 'Du bist dabei, ' + n + '!'; },
      welcomeText: 'Tipp: Lade gleich deine Leute ein. Sobald jemand annimmt, seht ihr gegenseitig, wo ihr hingeht.',
      welcomeGo: 'Events ansehen',
      profTitle: 'Dein Profil', profNeedTitle: 'Fast fertig', profNeedText: 'Wie sollen dich deine Freunde sehen? Andere sehen nur Name und Geschlecht.',
      profSave: 'Speichern', profEdit: 'Profil bearbeiten', profSaved: 'Gespeichert.',
      accTitle: 'Dein Konto',
      accPrivate: function (e) { return 'E-Mail ' + e + ' (siehst nur du)'; },
      plan: 'Dein Plan', planFree: 'Kostenlos',
      planNames: { week: 'Wochenpass', month: 'Monatsabo', year: 'Jahresabo' },
      planUntil: function (n, d, renews) { return 'Premium, ' + n + '. ' + (renews ? 'Verlängert sich am ' + d + '.' : 'Läuft bis ' + d + ' und endet dann von selbst.'); },
      manage: 'Abo und Rechnungen verwalten',
      myReminders: 'Deine Erinnerungen',
      myData: 'Deine Daten',
      myDataText: 'Andere sehen von dir nur Name und Geschlecht. Bei Events ist für alle nur die Anzahl der Zusagen sichtbar; deine Freunde sehen deinen Namen, wenn du das erlaubst. Du kannst alles, was wir zu deinem Konto speichern, als Datei herunterladen oder dein Konto samt Daten sofort löschen.',
      exportBtn: 'Meine Daten herunterladen',
      logout: 'Abmelden', del: 'Konto löschen', delConfirm: 'Konto und alle Daten löschen',
      delAsk: 'Dein Konto, dein Profil, deine Freundesliste, Zusagen, Erinnerungen und Meldungen werden sofort gelöscht. Ein laufendes Abo wird beendet. Das lässt sich nicht rückgängig machen.',
      loggedOut: 'Abgemeldet.', deleted: 'Konto gelöscht. Deine Daten sind entfernt.',
      premiumLead: 'Events, Zusagen und Ticketlinks bleiben kostenlos. Premium zeigt dir mehr, bevor du losgehst.',
      reasons: [
        ['Alle Clubs der Stadt', 'Kostenlos siehst du drei pro Stadt.'],
        ['Live sehen, wie voll es ist', 'Vor dem Losgehen, nicht erst vor der Tür.'],
        ['Kein Event vergessen', 'Erinnerung per E-Mail am Eventtag.'],
        ['Mehr Fragen an die KI', 'Bis zu 50 Fragen pro Tag an den Ausgeh-Assistenten.'],
        ['Zwei Trinkspiele mehr', '„Wer würde eher …“ und die Stempelrunde für den Vorabend. Ab 18.']
      ],
      priceLabel: 'Preis', normal: 'Normalpreis', studentL: 'Studierende',
      studentOk: 'Dein Konto läuft auf eine Hochschul-Adresse. Der Studierendenpreis gilt.',
      studentNote: 'Den Studierendenpreis bekommst du, wenn dein Konto mit der E-Mail-Adresse einer österreichischen Hochschule angelegt ist (zum Beispiel …@uni-graz.at oder …ac.at).',
      choose: 'Wähle deinen Pass',
      passes: [
        { id: 'week', n: 'Wochenpass', u: 'einmalig', d: 'Für den Urlaub. Einmal zahlen, endet nach 7 Tagen von selbst.' },
        { id: 'month', n: 'Monatsabo', u: 'pro Monat', d: 'Jeden Monat kündbar.' },
        { id: 'year', n: 'Jahresabo', u: 'pro Jahr', d: 'Entspricht 3,33 € im Monat.', ds: 'Entspricht 2,50 € im Monat.' }
      ],
      termsLabel1: 'Ich akzeptiere die ', termsLabel2: ' und habe die ', termsLabel3: ' gelesen.',
      withdrawLabel: 'Ich möchte, dass Premium sofort freigeschaltet wird. Mir ist bekannt, dass ich bei einem Rücktritt innerhalb von 14 Tagen den Anteil für die bereits genutzte Zeit zahle.',
      buyPass: function (n, p) { return n + ' für ' + p + ' kaufen'; },
      payMethods: 'Du bezahlst sicher über Stripe: mit Karte, Apple Pay oder Google Pay, je nach Verfügbarkeit auch mit EPS-Überweisung, PayPal oder Klarna. Alle Preise inklusive Umsatzsteuer. Deine Zahlungsdaten gibst du nur bei Stripe ein, wir sehen sie nie.',
      buyFine: 'Abos kannst du jederzeit zum Ende der Laufzeit in deinem Konto kündigen. Premium gibt es ab 18.',
      payOff: 'Die Zahlung ist auf diesem Server noch nicht eingerichtet. Premium kann gerade nicht gekauft werden.',
      errTerms: 'Bitte bestätige beide Kästchen.',
      paidWait: 'Danke! Die Zahlung wird bestätigt …', paidOk: 'Premium ist aktiv. Viel Spaß!',
      paidSlow: 'Die Zahlung ist noch nicht bestätigt. Das kann ein paar Minuten dauern. Lade die Seite dann neu.',
      paidCancel: 'Zahlung abgebrochen. Es wurde nichts abgebucht.',
      premActive: 'Premium ist aktiv',
      includes: 'Kostenlos und Premium im Vergleich', colFeature: 'Funktion', colFree: 'Kostenlos', colPrem: 'Premium', yes: 'Ja', no: 'Nein',
      cmp: function (f) {
        return [
          ['Alle Events und Ticketlinks', 1, 1],
          ['„Ich gehe hin“', 1, 1],
          ['Freunde finden und sehen, wer mitgeht', 1, 1],
          ['Clubs', FREE_CLUBS + ' je Stadt', 'Alle'],
          ['Live: Wie voll ist es?', 'Nur melden', 1],
          ['Erinnerung am Eventtag', 0, 1],
          ['KI-Assistent', f.aiFree + ' Fragen pro Tag', f.aiPremium + ' pro Tag'],
          ['Trinkspiele (ab 18)', '1 Spiel', 'Alle 3']
        ];
      },
      friends: 'Freunde',
      frLead: 'Sieh, wer mitgeht, und verabredet euch. Andere sehen von dir nur Name und Geschlecht.',
      frCodeLabel: 'Dein Freundescode',
      frInvite: 'Freunde einladen', frCopyCode: 'Code kopieren', frNewCode: 'Neuen Code erstellen',
      frInviteText: function (n) { return n + ' ist auf Nightstamp. Schau, was in deiner Stadt geht, und wer von uns hingeht:'; },
      frInviteCopied: 'Einladungslink kopiert. Schick ihn per WhatsApp, Instagram oder SMS.',
      frCodeCopied: 'Code kopiert.', frNewCodeDone: 'Neuer Code erstellt. Alte Einladungslinks gelten nicht mehr.',
      frFind: 'Freunde finden', frSearchLabel: 'Name oder Freundescode', frSearchBtn: 'Suchen',
      frSearchFine: 'Über den Namen findest du Leute ab 18, die das erlaubt haben. Über den Freundescode findest du alle, die ihn dir geben. Du siehst nur Name und Geschlecht.',
      frShort: 'Gib mindestens 2 Zeichen ein.',
      frNoResults: 'Niemand gefunden. Frag nach dem Freundescode oder schick deinen Einladungslink.',
      frAdd: 'Anfrage senden', frAccept: 'Annehmen', frDecline: 'Ablehnen', frIsFriend: 'Befreundet',
      frWithdraw: 'Zurückziehen', frRemove: 'Entfernen', frBlock: 'Blockieren', frUnblock: 'Freigeben', frMore: 'Mehr',
      frRequests: 'Anfragen an dich', frOutgoing: 'Von dir angefragt', frList: 'Deine Freunde', frBlocked: 'Blockiert',
      frNone: 'Noch keine Freunde. Schick deinen Einladungslink: Sobald jemand annimmt, seht ihr gegenseitig, wo ihr hingeht.',
      frPlans: 'Wo deine Freunde hingehen', frPlansNone: 'Deine Freunde haben gerade nichts zugesagt. Sei die erste Person und setz deinen Stempel.',
      frNext: function (title, day, rel) { return 'geht ' + (rel ? rel.toLowerCase() : 'am ' + day) + ' zu ' + title; }, frNoPlan: 'gerade keine Zusage',
      frSettings: 'Sichtbarkeit',
      frFindable: 'In „Freunde finden“ auffindbar sein (nur Name und Geschlecht)',
      frShare: 'Freunde sehen, zu welchen Events ich gehe',
      frReqSent: 'Anfrage gesendet.', frNowFriends: function (n) { return 'Du und ' + n + ' seid jetzt Freunde.'; },
      frDeclined: 'Anfrage abgelehnt.', frRemoved: 'Entfernt.', frWithdrawn: 'Anfrage zurückgezogen.',
      frBlockedDone: 'Blockiert. Diese Person kann dich nicht mehr finden oder anfragen.', frUnblocked: 'Freigegeben.',
      frBlockTitle: function (n) { return n + ' blockieren?'; },
      frBlockText: function (n) { return 'Ihr seid dann nicht mehr befreundet und ' + n + ' kann dich weder finden noch anfragen. ' + n + ' erfährt davon nichts. Du kannst das jederzeit wieder aufheben.'; },
      inviteTitle: 'Einladung', inviteText: function (n, g) { return n + ' (' + g + ') möchte mit dir auf Nightstamp befreundet sein.'; },
      inviteAdd: 'Hinzufügen', inviteNo: 'Nicht jetzt', inviteSelf: 'Das ist dein eigener Einladungslink. Schick ihn deinen Freunden.',
      inviteBad: 'Dieser Einladungslink gilt nicht mehr. Frag nach dem neuen.',
      fGoing: function (names, more) { return names.join(names.length === 2 && !more ? ' und ' : ', ') + (more ? ' und ' + more + ' weitere' : '') + (names.length + more === 1 ? ' geht hin' : ' gehen hin'); },
      fGoingHead: 'Von deinen Freunden gehen hin',
      games: 'Spiele',
      gamesTitle: 'Trinkspiele',
      gamesLead: 'Drei Spiele für den Vorabend oder die Hausparty. Ein Handy reicht für die ganze Runde. Eines ist gratis, zwei gibt es mit Premium.',
      gamesAdult: 'Die Trinkspiele gibt es erst ab 18. Bis dahin: Schau, was in deiner Stadt los ist, und setz deinen Stempel.',
      gameList: {
        nie: ['Ich hab noch nie …', 'Der Klassiker mit 64 Karten rund ums Fortgehen. Wer es schon gemacht hat, trinkt.'],
        eher: ['Wer würde eher …', 'Auf drei zeigen alle auf eine Person. 50 Karten über eure Ausgeh-Macken.'],
        runde: ['Stempelrunde', 'Aufgaben, Duelle, Regeln und Abstimmungen mit euren Namen. 63 Karten, jede Runde anders.']
      },
      gameFree: 'Gratis', gamePremium: 'Premium', gamePlay: 'Spielen', gameTry: '3 Karten testen',
      gameRules: {
        nie: 'Lest die Karte laut vor. Alle, die das schon einmal gemacht haben, trinken einen Schluck. Dann gebt das Handy weiter.',
        eher: 'Lest die Karte laut vor. Auf drei zeigen alle gleichzeitig auf eine Person. Wer die meisten Stimmen hat, trinkt zwei Schlucke.',
        runde: 'Gebt eure Namen ein und legt das Handy in die Mitte. Jede Karte sagt, wer dran ist und was passiert. Eine neue Regel gilt, bis die nächste kommt.'
      },
      gameTryNote: 'Ohne Premium spielt ihr die ersten 3 Karten zum Ausprobieren.',
      fairTitle: 'Fair spielen',
      fair: [
        'Jeder Schluck darf Wasser, Limo oder etwas Alkoholfreies sein.',
        'Niemand muss trinken. Kein Exen, keine Shots auf Kommando.',
        'Wer fährt, trinkt nichts.',
        'Achtet aufeinander und hört rechtzeitig auf.'
      ],
      gamePlayers: 'Wer spielt mit?', gamePlayer: function (n) { return 'Person ' + n; },
      gameAddPlayer: 'Person hinzufügen', gameDelPlayer: function (n) { return 'Person ' + n + ' entfernen'; },
      gamePlayersFine: 'Die Namen bleiben auf diesem Handy und werden nirgends gespeichert.',
      gameNeedPlayers: 'Gebt mindestens zwei Namen ein.',
      gameStart: 'Los geht’s', gameNext: 'Weiter', gameBack: 'Zurück', gameQuit: 'Spiel beenden', gameAgain: 'Neu mischen', gameAll: 'Alle Spiele',
      gameTap: 'Wischen oder antippen für die nächste Karte.', gameCount: function (i, n) { return 'Karte ' + i + ' von ' + n; },
      gameNie: 'Ich hab noch nie …', gameEher: 'Wer würde eher …',
      gameTypes: { task: 'Aufgabe', duel: 'Duell', cat: 'Kategorie', vote: 'Abstimmung', truth: 'Wahrheit oder Schluck', rule: 'Neue Regel', all: 'Alle', water: 'Wasserpause' },
      gameWater: 'Alle trinken einen Schluck Wasser. Kurz durchatmen, dann geht’s weiter.',
      gameRuleOn: 'Gilt gerade:',
      gameOverTitle: 'Runde vorbei',
      gameOverText: 'Gut gespielt! Trinkt ein Glas Wasser, bevor ihr losgeht, und schaut, wer heute wo hingeht.',
      gameOverInvite: 'Runde auf Nightstamp einladen',
      gamePaywallTitle: 'Das waren die Probekarten',
      gamePaywall: function (n) { return 'Mit Premium spielt ihr alle ' + n + ' Karten, dazu das zweite Premium-Spiel, alle Clubs, Live-Andrang und Erinnerungen.'; },
      gamePaywallBtn: 'Premium ansehen',
      heroTitle: 'Wo gehst du heute hin, und wer kommt mit?',
      heroLead: 'Echte Clubnächte und Konzerte, von heute bis zum Frühling. Wisch dich durch, setz deinen Stempel und sieh, welche Freunde auch dort sind.',
      heroCta: function (n) { return n ? 'Konto erstellen (' + n + ' gemerkt)' : 'Kostenlos Konto erstellen'; }, heroLogin: 'Ich habe schon ein Konto',
      heroFine: 'Ab 16. Kein Passwort, keine Werbung, kein Tracking.',
      statLine: function (s) { return s.events + ' Termine und ' + s.clubs + ' Clubs in Graz, Wien, Linz, Salzburg und Innsbruck.'; },
      howtoGuest: 'Rechts wischen: merken. Links: weiter.',
      guestEnd: function (n) { return 'Das war der Anfang. Es warten noch ' + n + ' Termine.'; }, guestEndText: 'Mit Konto siehst du alle, dazu Clubs, Live-Andrang und deine Freunde.',
      guestWhy: 'Details, Tickets und wer hingeht siehst du mit einem Konto.', guestPicks: function (n) { return n === 1 ? 'Dein gemerkter Abend wird danach gleich zugesagt.' : 'Deine ' + n + ' gemerkten Abende werden danach gleich zugesagt.'; },
      langLabel: 'Sprache', langName: 'English',
      howTitle: 'So funktioniert’s',
      how: [
        ['Konto in einer Minute', 'Name, Geschlecht, E-Mail. Kein Passwort: Du meldest dich per Link an.'],
        ['Stempel setzen', 'Wisch das Plakat nach rechts oder tipp auf „Ich gehe hin“.'],
        ['Sehen, wer mitgeht', 'Deine Freunde sehen, wo du hingehst, und du siehst, wo sie hingehen.']
      ],
      featsTitle: 'Was du bekommst',
      feats: [
        ['Echte Termine', 'Aus öffentlichen Veranstaltungskalendern, mit Quelle und Ticketlink direkt zum Veranstalter. Ohne Aufschlag.'],
        ['Freunde finden', 'Über Name, Code oder Einladungslink. Sichtbar sind nur Name und Geschlecht.'],
        ['Wie voll ist es?', 'Live-Meldungen von Leuten, die schon dort sind. Bevor du losgehst, nicht erst vor der Tür.'],
        ['Vorglühen', 'Drei Trinkspiele für den Abend davor, eines davon gratis. Ab 18, und jeder Schluck darf alkoholfrei sein.'],
        ['Ausgeh-Assistent', 'Frag die KI nach dem passenden Abend, auf Deutsch oder Englisch.', 'ai']
      ],
      promiseTitle: 'Deine Daten bleiben deine',
      promise: 'Andere sehen von dir nur Name und Geschlecht. Deine E-Mail-Adresse und dein Alter sieht niemand. Keine Werbung, kein Tracking, kein Verkauf von Daten. Du kannst dein Konto jederzeit mit einem Tipp löschen.',
      landingInvite: 'Du wurdest zu Nightstamp eingeladen. Erstell dein Konto, danach nimmst du die Einladung mit einem Tipp an.',
      aiBtn: 'KI fragen', aiShort: 'KI', aiTitle: 'Ausgeh-Assistent', aiTag: 'KI, kann sich irren',
      aiHello: 'Hi! Sag mir Stadt, Tag oder Musik und ich suche dir aus unseren Terminen etwas Passendes.',
      aiSugg: function (c) { return ['Was geht am Wochenende in ' + c + '?', 'Welche Clubs in ' + c + ' spielen Techno?', 'Ich mag Indie und Rock. Was passt in den nächsten Wochen?']; },
      aiPlaceholder: 'Deine Frage …', aiSend: 'Senden', aiClear: 'Verlauf löschen', aiRevoke: 'Einwilligung widerrufen',
      aiFine: 'Antworten kommen von einer KI und können falsch sein. Prüfe Zeit und Tickets beim Veranstalter.',
      aiLeft: function (n) { return 'Heute noch ' + n + (n === 1 ? ' Frage' : ' Fragen'); },
      aiConsentTitle: 'Bevor es losgeht',
      aiConsentText: [
        'Der Ausgeh-Assistent ist eine künstliche Intelligenz (Claude von Anthropic), kein Mensch.',
        'Deine Nachrichten werden zur Beantwortung an Anthropic in die USA übermittelt. Dein Konto und deine E-Mail-Adresse schicken wir nicht mit. Wir speichern den Verlauf nicht.',
        'Schreib bitte keine sensiblen Daten in den Chat. Die Antworten können Fehler enthalten.'
      ],
      aiConsentMore1: 'Mehr dazu in der ', aiConsentMore2: '.',
      aiConsentBtn: 'Einverstanden, Chat starten',
      aiRevoked: 'Einwilligung widerrufen. Der Verlauf ist gelöscht.',
      aiOff: 'Der KI-Assistent ist auf diesem Server noch nicht eingerichtet.',
      legalLang: '',
      footNote: function (d) { return 'Stand der Eventdaten: ' + d + '. Alle Angaben ohne Gewähr. Nightstamp ist nicht Veranstalter und verkauft keine Tickets. Keine Werbung, kein Tracking.'; },
      loadFail: 'Die Daten konnten nicht geladen werden.', retry: 'Nochmal versuchen',
      err: {
        bad_name: 'Gib 2 bis 24 Zeichen ein: Buchstaben, Ziffern, Leerzeichen oder Bindestrich.', bad_gender: 'Bitte wähle dein Geschlecht.',
        profile_required: 'Bitte vervollständige zuerst dein Profil.', no_person: 'Diese Person gibt es nicht mehr.', no_code: 'Zu diesem Code gibt es niemanden.',
        own_code: 'Das ist dein eigener Code.', blocked: 'Du hast diese Person blockiert. Gib sie zuerst unter „Blockiert“ frei.', too_many_requests: 'Du hast sehr viele offene Anfragen. Warte, bis welche angenommen werden.',
        privacy_required: 'Bitte bestätige die Datenschutzerklärung.',
        too_young: 'Nightstamp ist erst ab 16 Jahren.', bad_email: 'Diese E-Mail-Adresse sieht nicht richtig aus.', bad_birthdate: 'Dieses Geburtsdatum sieht nicht richtig aus.',
        slow_down: 'Das war etwas schnell. Warte kurz und versuch es nochmal.', mail_not_configured: 'Der E-Mail-Versand ist noch nicht eingerichtet. Anmelden geht gerade nicht.',
        link_invalid: 'Dieser Anmeldelink ist abgelaufen oder wurde schon benutzt. Fordere einen neuen an.',
        login_required: 'Bitte melde dich zuerst an.', adults_only: 'Das geht erst ab 18.', not_going: 'Melden kann, wer zugesagt hat.', not_tonight: 'Melden geht nur am Abend des Events.',
        premium_required: 'Das gibt es mit Premium.', pay_not_configured: 'Die Zahlung ist noch nicht eingerichtet.', not_student: 'Der Studierendenpreis gilt nur mit Hochschul-E-Mail-Adresse.',
        already_premium: 'Du hast schon ein laufendes Abo.', no_event: 'Dieses Event gibt es nicht mehr.', no_game: 'Dieses Spiel gibt es nicht.', cancel_failed: 'Dein Abo konnte nicht beendet werden. Versuch es später nochmal oder schreib uns.',
        ai_not_configured: 'Der KI-Assistent ist noch nicht eingerichtet.', ai_busy: 'Der Assistent ist gerade überlastet. Versuch es gleich nochmal.',
        ai_limit_free: 'Du hast dein Tageslimit erreicht. Mit Premium kannst du mehr fragen.', ai_limit_premium: 'Du hast dein Tageslimit erreicht. Morgen geht es weiter.',
        ai_refused: 'Dabei kann ich nicht helfen.', ai_error: 'Da ist etwas schiefgegangen. Versuch es nochmal.',
        server_error: 'Da ist etwas schiefgegangen. Versuch es nochmal.', offline: 'Keine Verbindung zum Server.'
      }
    },
    en: {
      question: function (c) { return 'What’s on in ' + c + '?'; },
      cityLabel: 'Choose a city', langSwitch: 'DE, auf Deutsch umschalten', nav: 'Main menu',
      hint: 'Real dates from public calendars, with the source named on every event. Check time and tickets with the organiser before you head out.',
      deckLabel: 'Event stack', daysLabel: 'Choose a day',
      skip: 'Not for me', undo: 'Bring back', details: function (x) { return x + ': open details'; },
      howto: 'Swipe right: going. Left: next. Tap: details.',
      howtoKeys: 'Drag, click or use the arrow keys.',
      stampSaved: 'Saved', stampGoing: 'I’m in!',
      now: function (x) { return 'Now on top: ' + x; },
      nToday: function (n) { return n + (n === 1 ? ' event' : ' events'); },
      endTitle: function (c) { return 'That’s all we have listed in ' + c + '.'; },
      endPicked: function (n) { return n === 1 ? 'You picked one night.' : 'You picked ' + n + ' nights.'; },
      endNone: 'Bring back the posters you swiped away, or look at another city.',
      again: function (n) { return n === 1 ? 'Bring back the one you skipped' : 'Bring back all ' + n + ' you skipped'; },
      toNights: 'See my nights', fromStart: 'Show from today',
      listTitle: function (c) { return 'All dates in ' + c; },
      saved: 'Only saved, it doesn’t count yet.',
      nights: 'My nights',
      nightsNone: 'Everything you’re going to lands here. Swipe right in the stack or tap “I’m going”.',
      toDeck: 'Go to the stack',
      nightsWait: function (n) { return n === 1 ? 'One event is saved only in this browser.' : n + ' events are saved only in this browser.'; },
      nightsWaitText: 'They only count once you confirm them.',
      nightsRetry: 'Confirm now',
      remove: 'Remove', removeLabel: function (x) { return 'Remove ' + x; },
      music: 'Music', musicAll: 'All music', musicTitle: 'What kind of music?', musicText: function (c) { return 'The stack then shows only this style in ' + c + '.'; },
      nextAt: 'Coming up',
      all: 'All',
      genres: { techno: 'Techno', rave: 'Rave', dnb: 'Drum & bass', hiphop: 'Hip hop', house: 'House', latin: 'Latin', rock: 'Rock', pop: 'Pop & indie', party: 'Party', festival: 'Festival', student: 'Student party' },
      clubs: 'Clubs', premium: 'Premium', discover: 'Discover', signin: 'Sign in', account: 'Account',
      today: 'Today', tomorrow: 'Tomorrow', noTime: 'tba',
      go: 'I’m going', gone: 'I’m in',
      going: function (n) { return n === 0 ? 'Nobody yet' : n + ' going'; },
      ticketsFrom: function (p) { return 'Tickets from €' + p; },
      from: function (p) { return 'from €' + p; },
      free: 'Free entry', infoTickets: 'Info & tickets', priceUnknown: 'Price from the organiser',
      emptyEvents: function (c) { return 'Nothing is listed for that in ' + c + ' right now.'; },
      emptyClubs: function (c) { return 'No club is listed for that in ' + c + '.'; },
      showAll: 'Show all music',
      back: 'Back',
      fWhen: 'When', fWhere: 'Where', fMusic: 'Music', fEntry: 'Admission', fSource: 'Source',
      fAddress: 'Address', fWeb: 'Website',
      fromTime: function (t) { return 'from ' + t; }, timeOpen: 'time from the organiser',
      age: function (a) { return a ? a + ' and over' : 'Ask the organiser about the minimum age. Bring ID.'; },
      buyNote: 'You buy straight from the organiser. Nightstamp sells no tickets and adds no fee.',
      sourceLine: function (s, d) { return s + ', as of ' + d; },
      remOff: 'Reminder on the day', remOn: 'Reminder is on',
      remSet: 'Reminder on. We’ll email you on the day.', remUnset: 'Reminder off.',
      voteRule: 'One vote per account. Everyone else sees only the number. Your friends see your name unless you turn that off under “Friends”.',
      liveTitle: 'How full is it?', liveAsk: 'Already there? How full is it?',
      lv: { quiet: 'Quiet', good: 'Lively', full: 'Packed', queue: 'Long queue' },
      liveMeta: function (m, n) { return 'Last report ' + m + ' min ago, ' + n + (n === 1 ? ' report' : ' reports') + ' in the past hour'; },
      liveNone: 'No report yet', liveNoneText: 'Nobody has reported in the past hour.',
      liveLater: 'Live reports start on the night of the event.',
      liveLocked: 'With Premium you see live how full it is and whether there’s a queue.',
      liveWho: 'Only people who said they’re going can report.',
      liveThanks: 'Thanks! Your report helps everyone still on their way.',
      liveTeaser: 'How full?',
      copy: 'Copy details', copied: 'Copied', copyFail: 'Copying is blocked here.',
      askAi: 'Ask the AI about this event',
      askAiPrompt: function (t, v) { return 'Tell me more about “' + t + '” at ' + v + '. What should I know, and what else would fit?'; },
      site: function (v) { return v + ' website'; },
      next: 'Coming up', noNext: 'We have no date listed right now. You’ll find the current programme on the club’s website.',
      moreClubs: function (n, c) { return n + (n === 1 ? ' more club' : ' more clubs') + ' in ' + c; },
      moreClubsText: 'Free shows three clubs in each city. Premium shows all of them.',
      allClubsBtn: 'All clubs with Premium',
      clubLocked: 'Premium shows this club’s website, programme and live crowd level.',
      seePremium: 'See Premium',
      close: 'Close', cancel: 'Cancel',
      up: {
        live: ['Live crowd levels come with Premium', 'See how full it is and whether there’s a queue before you head out. Reports come from people who are already there.'],
        reminder: ['Reminders come with Premium', 'We email you on the day with time, place and ticket link.'],
        clubs: ['All clubs come with Premium', 'Free shows three clubs in each city. Premium shows all of them, with website, programme and live crowd level.']
      },
      upPrice: 'From €4.99 a week, students from €3.99.',
      authHead: { register: 'Create account', login: 'Welcome back' },
      authLead: {
        register: 'Takes a minute. No password: we email you a confirmation link.',
        login: 'Enter your account’s email address and we’ll send you a sign-in link.'
      },
      newHere: 'New here', haveAccount: 'I have an account',
      nameLabel: 'First name or nickname', nameHelp: 'This is how your friends see you.',
      genderLabel: 'Gender', genders: { m: 'Man', w: 'Woman', d: 'Non-binary' },
      findLabel: 'Others may find me in “Find friends”. They only see my name and gender.',
      findMinor: 'Search only shows people aged 18 and over. Until then, friends can add you through your invite link.',
      errName: 'Enter 2 to 24 characters: letters, digits, spaces or hyphens.',
      errGender: 'Please pick one.',
      authSubmitReg: 'Create account', authSubmitLogin: 'Send sign-in link',
      emailLabel: 'Email address', birthLabel: 'Date of birth',
      birthHelp: 'Nightstamp is 16+. We only use it to check your age and store nothing but whether you are 18 or over.',
      privacyLabel1: 'I have read the ', privacyLabel2: ' and agree to my account being created.',
      errEmail: 'Enter an email address, for example name@example.com.',
      errBirth: 'Enter your date of birth.',
      errPrivacy: 'Please confirm the privacy policy.',
      authFine: 'Others only see your name and gender. Nobody sees your email address or age.',
      sentTitle: 'Check your inbox',
      sentText: function (e) { return 'We sent an email to ' + e + '. Open the link in it on this device. It is valid for 30 minutes. Nothing there? Check your spam folder too.'; },
      sentDev: 'Development mode: no email service is set up. The link is also in the server log.',
      sentDevNone: 'Development mode: there is no account for this address. In production the person would get a note by email.',
      sentDevBtn: 'Open sign-in link now',
      signedIn: 'Signed in.', signedVote: function (n) { return n === 1 ? 'Signed in. Your vote counts.' : 'Signed in. Your ' + n + ' votes count.'; },
      pickLeft: function (n) { return (n === 1 ? 'One vote' : n + ' votes') + ' didn’t go through: entry there is 18+.'; },
      welcomeTitle: function (n) { return 'You’re in, ' + n + '!'; },
      welcomeText: 'Tip: invite your people right away. As soon as someone accepts, you see where each other is going.',
      welcomeGo: 'See events',
      profTitle: 'Your profile', profNeedTitle: 'Almost done', profNeedText: 'How should your friends see you? Others only see your name and gender.',
      profSave: 'Save', profEdit: 'Edit profile', profSaved: 'Saved.',
      accTitle: 'Your account',
      accPrivate: function (e) { return 'Email ' + e + ' (only you see it)'; },
      plan: 'Your plan', planFree: 'Free',
      planNames: { week: 'Week pass', month: 'Monthly', year: 'Yearly' },
      planUntil: function (n, d, renews) { return 'Premium, ' + n + '. ' + (renews ? 'Renews on ' + d + '.' : 'Runs until ' + d + ' and then ends by itself.'); },
      manage: 'Manage subscription and invoices',
      myReminders: 'Your reminders',
      myData: 'Your data',
      myDataText: 'Others only see your name and gender. On events, everyone sees only the number of people going; your friends see your name if you allow it. You can download everything we store for your account, or delete your account and data right away.',
      exportBtn: 'Download my data',
      logout: 'Sign out', del: 'Delete account', delConfirm: 'Delete account and all data',
      delAsk: 'Your account, profile, friends list, votes, reminders and reports are deleted right away. A running subscription ends. This can’t be undone.',
      loggedOut: 'Signed out.', deleted: 'Account deleted. Your data is gone.',
      premiumLead: 'Events, votes and ticket links stay free. Premium shows you more before you head out.',
      reasons: [
        ['Every club in town', 'Free shows three per city.'],
        ['See live how full it is', 'Before you leave, not at the door.'],
        ['Never forget an event', 'Email reminder on the day.'],
        ['More questions for the AI', 'Up to 50 questions a day for the going-out assistant.'],
        ['Two more drinking games', '“Who’s most likely to …” and Stamp Round for pre-drinks. 18+.']
      ],
      priceLabel: 'Price', normal: 'Standard', studentL: 'Students',
      studentOk: 'Your account uses a university address. The student price applies.',
      studentNote: 'You get the student price if your account uses the email address of an Austrian university (for example …@uni-graz.at or …ac.at).',
      choose: 'Choose your pass',
      passes: [
        { id: 'week', n: 'Week pass', u: 'one-off', d: 'For a trip. Pay once, ends by itself after 7 days.' },
        { id: 'month', n: 'Monthly', u: 'per month', d: 'Cancel any month.' },
        { id: 'year', n: 'Yearly', u: 'per year', d: 'Works out at €3.33 a month.', ds: 'Works out at €2.50 a month.' }
      ],
      termsLabel1: 'I accept the ', termsLabel2: ' and have read the ', termsLabel3: '.',
      withdrawLabel: 'I want Premium to start right away. I understand that if I withdraw within 14 days, I pay for the share of time already used.',
      buyPass: function (n, p) { return 'Buy ' + n + ' for ' + p; },
      payMethods: 'You pay securely through Stripe: by card, Apple Pay or Google Pay, and where available EPS bank transfer, PayPal or Klarna. All prices include VAT. You enter payment details only at Stripe; we never see them.',
      buyFine: 'You can cancel subscriptions in your account at any time, effective at the end of the paid period. Premium is for ages 18 and over.',
      payOff: 'Payment is not set up on this server yet. Premium can’t be bought right now.',
      errTerms: 'Please tick both boxes.',
      paidWait: 'Thanks! Confirming your payment …', paidOk: 'Premium is active. Have fun!',
      paidSlow: 'Your payment isn’t confirmed yet. That can take a few minutes. Then reload the page.',
      paidCancel: 'Payment cancelled. Nothing was charged.',
      premActive: 'Premium is active',
      includes: 'Free and Premium compared', colFeature: 'Feature', colFree: 'Free', colPrem: 'Premium', yes: 'Yes', no: 'No',
      cmp: function (f) {
        return [
          ['All events and ticket links', 1, 1],
          ['“I’m going”', 1, 1],
          ['Find friends and see who’s going', 1, 1],
          ['Clubs', FREE_CLUBS + ' per city', 'All'],
          ['Live: how full is it?', 'Report only', 1],
          ['Reminder on the day', 0, 1],
          ['AI assistant', f.aiFree + ' questions a day', f.aiPremium + ' a day'],
          ['Drinking games (18+)', '1 game', 'All 3']
        ];
      },
      friends: 'Friends',
      frLead: 'See who’s going and make plans. Others only see your name and gender.',
      frCodeLabel: 'Your friend code',
      frInvite: 'Invite friends', frCopyCode: 'Copy code', frNewCode: 'Make a new code',
      frInviteText: function (n) { return n + ' is on Nightstamp. See what’s on in your city and who of us is going:'; },
      frInviteCopied: 'Invite link copied. Send it via WhatsApp, Instagram or text.',
      frCodeCopied: 'Code copied.', frNewCodeDone: 'New code made. Old invite links no longer work.',
      frFind: 'Find friends', frSearchLabel: 'Name or friend code', frSearchBtn: 'Search',
      frSearchFine: 'By name you find people aged 18+ who allow it. By friend code you find anyone who gives it to you. You only see name and gender.',
      frShort: 'Enter at least 2 characters.',
      frNoResults: 'Nobody found. Ask for their friend code or send your invite link.',
      frAdd: 'Send request', frAccept: 'Accept', frDecline: 'Decline', frIsFriend: 'Friends',
      frWithdraw: 'Withdraw', frRemove: 'Remove', frBlock: 'Block', frUnblock: 'Unblock', frMore: 'More',
      frRequests: 'Requests for you', frOutgoing: 'Requested by you', frList: 'Your friends', frBlocked: 'Blocked',
      frNone: 'No friends yet. Send your invite link: as soon as someone accepts, you see where each other is going.',
      frPlans: 'Where your friends are going', frPlansNone: 'Your friends haven’t picked anything yet. Be the first and set your stamp.',
      frNext: function (title, day, rel) { return 'going to ' + title + (rel ? ' ' + rel.toLowerCase() : ' on ' + day); }, frNoPlan: 'no plans right now',
      frSettings: 'Visibility',
      frFindable: 'Let people find me in “Find friends” (name and gender only)',
      frShare: 'Friends can see which events I’m going to',
      frReqSent: 'Request sent.', frNowFriends: function (n) { return 'You and ' + n + ' are now friends.'; },
      frDeclined: 'Request declined.', frRemoved: 'Removed.', frWithdrawn: 'Request withdrawn.',
      frBlockedDone: 'Blocked. This person can no longer find or request you.', frUnblocked: 'Unblocked.',
      frBlockTitle: function (n) { return 'Block ' + n + '?'; },
      frBlockText: function (n) { return 'You will no longer be friends and ' + n + ' can neither find nor request you. ' + n + ' won’t be told. You can undo this any time.'; },
      inviteTitle: 'Invitation', inviteText: function (n, g) { return n + ' (' + g + ') wants to be friends with you on Nightstamp.'; },
      inviteAdd: 'Add', inviteNo: 'Not now', inviteSelf: 'That’s your own invite link. Send it to your friends.',
      inviteBad: 'This invite link no longer works. Ask for the new one.',
      fGoing: function (names, more) { return names.join(names.length === 2 && !more ? ' and ' : ', ') + (more ? ' and ' + more + ' more' : '') + (names.length + more === 1 ? ' is going' : ' are going'); },
      fGoingHead: 'Friends who are going',
      games: 'Games',
      gamesTitle: 'Drinking games',
      gamesLead: 'Three games for pre-drinks or a house party. One phone is enough for the whole group. One is free, two come with Premium.',
      gamesAdult: 'The drinking games are 18+. Until then: see what’s on in your city and set your stamp.',
      gameList: {
        nie: ['Never have I ever …', 'The classic, with 64 cards about going out. If you’ve done it, you drink.'],
        eher: ['Who’s most likely to …', 'On three, everyone points at someone. 50 cards about your going-out quirks.'],
        runde: ['Stamp Round', 'Tasks, duels, rules and votes with your names. 63 cards, different every round.']
      },
      gameFree: 'Free', gamePremium: 'Premium', gamePlay: 'Play', gameTry: 'Try 3 cards',
      gameRules: {
        nie: 'Read the card out loud. Everyone who has done it takes a sip. Then pass the phone on.',
        eher: 'Read the card out loud. On three, everyone points at one person at the same time. Whoever gets the most votes takes two sips.',
        runde: 'Enter your names and put the phone in the middle. Each card says whose turn it is and what happens. A new rule stays until the next one.'
      },
      gameTryNote: 'Without Premium you play the first 3 cards to try it out.',
      fairTitle: 'Play fair',
      fair: [
        'Any sip can be water, soda or something alcohol-free.',
        'Nobody has to drink. No chugging, no shots on command.',
        'Whoever is driving doesn’t drink.',
        'Look out for each other and stop in time.'
      ],
      gamePlayers: 'Who’s playing?', gamePlayer: function (n) { return 'Player ' + n; },
      gameAddPlayer: 'Add player', gameDelPlayer: function (n) { return 'Remove player ' + n; },
      gamePlayersFine: 'The names stay on this phone and aren’t saved anywhere.',
      gameNeedPlayers: 'Enter at least two names.',
      gameStart: 'Let’s go', gameNext: 'Next', gameBack: 'Back', gameQuit: 'End game', gameAgain: 'Shuffle again', gameAll: 'All games',
      gameTap: 'Swipe or tap for the next card.', gameCount: function (i, n) { return 'Card ' + i + ' of ' + n; },
      gameNie: 'Never have I ever …', gameEher: 'Who’s most likely to …',
      gameTypes: { task: 'Task', duel: 'Duel', cat: 'Category', vote: 'Vote', truth: 'Truth or sip', rule: 'New rule', all: 'Everyone', water: 'Water break' },
      gameWater: 'Everyone has a sip of water. Take a breath, then carry on.',
      gameRuleOn: 'Current rule:',
      gameOverTitle: 'Round over',
      gameOverText: 'Well played! Have a glass of water before you head out, and see who’s going where tonight.',
      gameOverInvite: 'Invite the group to Nightstamp',
      gamePaywallTitle: 'Those were the sample cards',
      gamePaywall: function (n) { return 'With Premium you play all ' + n + ' cards, plus the second Premium game, every club, live crowd levels and reminders.'; },
      gamePaywallBtn: 'See Premium',
      heroTitle: 'Where are you going tonight, and who’s coming?',
      heroLead: 'Real club nights and gigs, from today into spring. Swipe through, set your stamp and see which friends will be there too.',
      heroCta: function (n) { return n ? 'Create account (' + n + ' saved)' : 'Create a free account'; }, heroLogin: 'I already have an account',
      heroFine: '16+. No password, no ads, no tracking.',
      statLine: function (s) { return s.events + ' events and ' + s.clubs + ' clubs in Graz, Vienna, Linz, Salzburg and Innsbruck.'; },
      howtoGuest: 'Swipe right to save, left to pass.',
      guestEnd: function (n) { return 'That was just the start. ' + n + ' more events are waiting.'; }, guestEndText: 'With an account you see all of them, plus clubs, live crowd levels and your friends.',
      guestWhy: 'You see details, tickets and who’s going with an account.', guestPicks: function (n) { return n === 1 ? 'The night you saved will count as “I’m going” right after.' : 'The ' + n + ' nights you saved will count as “I’m going” right after.'; },
      langLabel: 'Language', langName: 'Deutsch',
      howTitle: 'How it works',
      how: [
        ['Account in a minute', 'Name, gender, email. No password: you sign in by link.'],
        ['Set your stamp', 'Swipe the poster to the right or tap “I’m going”.'],
        ['See who’s coming', 'Your friends see where you’re going, and you see where they’re going.']
      ],
      featsTitle: 'What you get',
      feats: [
        ['Real dates', 'From public event calendars, with source and a ticket link straight to the organiser. No fees.'],
        ['Find friends', 'By name, code or invite link. Only name and gender are visible.'],
        ['How full is it?', 'Live reports from people already there. Before you leave, not at the door.'],
        ['Pre-drinks', 'Three drinking games for the night before, one of them free. 18+, and every sip can be alcohol-free.'],
        ['Going-out assistant', 'Ask the AI for the right night out, in English or German.', 'ai']
      ],
      promiseTitle: 'Your data stays yours',
      promise: 'Others only see your name and gender. Nobody sees your email address or age. No ads, no tracking, no selling of data. You can delete your account with one tap at any time.',
      landingInvite: 'You’ve been invited to Nightstamp. Create your account, then accept the invitation with one tap.',
      aiBtn: 'Ask AI', aiShort: 'AI', aiTitle: 'Going-out assistant', aiTag: 'AI, can be wrong',
      aiHello: 'Hi! Tell me a city, a day or the music you like and I’ll find something from our listings.',
      aiSugg: function (c) { return ['What’s on in ' + c + ' this weekend?', 'Which clubs in ' + c + ' play techno?', 'I like indie and rock. What fits in the next weeks?']; },
      aiPlaceholder: 'Your question …', aiSend: 'Send', aiClear: 'Clear chat', aiRevoke: 'Withdraw consent',
      aiFine: 'Answers come from an AI and can be wrong. Check time and tickets with the organiser.',
      aiLeft: function (n) { return n + (n === 1 ? ' question' : ' questions') + ' left today'; },
      aiConsentTitle: 'Before we start',
      aiConsentText: [
        'The going-out assistant is an artificial intelligence (Claude by Anthropic), not a person.',
        'Your messages are sent to Anthropic in the USA to be answered. We don’t send your account or email address along, and we don’t store the conversation.',
        'Please don’t put sensitive data in the chat. Answers can contain mistakes.'
      ],
      aiConsentMore1: 'More in the ', aiConsentMore2: '.',
      aiConsentBtn: 'Agree and start chat',
      aiRevoked: 'Consent withdrawn. The chat is cleared.',
      aiOff: 'The AI assistant is not set up on this server yet.',
      legalLang: 'Legal texts are provided in German, the language of the contract.',
      footNote: function (d) { return 'Event data as of ' + d + '. No guarantee for any details. Nightstamp is not an organiser and sells no tickets. No ads, no tracking.'; },
      loadFail: 'The data could not be loaded.', retry: 'Try again',
      err: {
        bad_name: 'Enter 2 to 24 characters: letters, digits, spaces or hyphens.', bad_gender: 'Please pick your gender.',
        profile_required: 'Please complete your profile first.', no_person: 'This person no longer exists.', no_code: 'Nobody has this code.',
        own_code: 'That’s your own code.', blocked: 'You blocked this person. Unblock them under “Blocked” first.', too_many_requests: 'You have a lot of open requests. Wait until some are accepted.',
        privacy_required: 'Please confirm the privacy policy.',
        too_young: 'Nightstamp is for ages 16 and over.', bad_email: 'That email address doesn’t look right.', bad_birthdate: 'That date of birth doesn’t look right.',
        slow_down: 'That was a bit fast. Wait a moment and try again.', mail_not_configured: 'Email isn’t set up yet, so signing in doesn’t work right now.',
        link_invalid: 'This sign-in link has expired or was already used. Request a new one.',
        login_required: 'Please sign in first.', adults_only: 'That’s for ages 18 and over.', not_going: 'Only people who said they’re going can report.', not_tonight: 'Reports only work on the night of the event.',
        premium_required: 'That comes with Premium.', pay_not_configured: 'Payment isn’t set up yet.', not_student: 'The student price needs a university email address.',
        already_premium: 'You already have a running subscription.', no_event: 'This event no longer exists.', no_game: 'This game doesn’t exist.', cancel_failed: 'We couldn’t end your subscription. Try again later or write to us.',
        ai_not_configured: 'The AI assistant isn’t set up yet.', ai_busy: 'The assistant is busy right now. Try again in a moment.',
        ai_limit_free: 'You’ve reached today’s limit. Premium lets you ask more.', ai_limit_premium: 'You’ve reached today’s limit. More tomorrow.',
        ai_refused: 'I can’t help with that.', ai_error: 'Something went wrong. Try again.',
        server_error: 'Something went wrong. Try again.', offline: 'No connection to the server.'
      }
    }
  };

  /* ---------- Speicher im Browser (Sprache, Stadt, KI-Einwilligung, gemerkte Events, offene Einladung) ---------- */
  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (err) { return null; } }
  function lsSet(k, v) { try { if (v === null) window.localStorage.removeItem(k); else window.localStorage.setItem(k, v); } catch (err) { /* privater Modus */ } }
  function readPicks() { try { var p = JSON.parse(lsGet('ns_picks') || '[]'); return Array.isArray(p) ? p.filter(function (x) { return typeof x === 'string'; }) : []; } catch (err) { return []; } }

  /* ---------- Hilfen ---------- */
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function safeUrl(u) { return /^https:\/\//.test(u || '') ? u : '#'; }
  function dayDiff(a, b) { return Math.round((Date.parse(a + 'T12:00:00Z') - Date.parse(b + 'T12:00:00Z')) / 86400000); }

  /* ---------- Zustand ---------- */
  var DATA = null, VENUES = {}, EVENTS = [];
  var state = {
    lang: lsGet('ns_lang') || ((navigator.language || 'de').toLowerCase().indexOf('de') === 0 ? 'de' : 'en'),
    city: lsGet('ns_city') || 'graz', genre: 'all', from: 0,
    view: { type: 'list' }, just: null, scrollY: 0, depth: 0,
    picks: readPicks(),   // gemerkt ohne Konto, nur in diesem Browser
    skips: [],            // weggewischt, nur bis zum Neuladen
    sending: {},          // Zusage ist unterwegs zum Server
    trail: [],            // für „Zurückholen“
    nudged: false,
    dialog: null, returnFocus: null,
    fr: { q: '', results: null, busy: false, short: false },
    game: null, gamePlayers: ['', ''],
    pass: 'week', student: false, confirmDelete: false, buyErr: false,
    ai: { consent: lsGet('ns_ai_consent') === '1', msgs: [], busy: false, left: null, draft: '' },
    loadError: false
  };
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var wide = window.matchMedia('(min-width:60rem)');
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)');
  var DECK = null, STRIP = null, GAME = null, GUEST = [];

  function t() { return T[state.lang]; }
  function me() { return DATA && DATA.me; }
  function isPremium() { return !!(me() && me().premium); }
  function locale() { return state.lang === 'de' ? 'de-AT' : 'en-GB'; }
  function fmtDate(iso, opts) { return new Intl.DateTimeFormat(locale(), Object.assign({ timeZone: 'UTC' }, opts)).format(new Date(iso + 'T12:00:00Z')); }
  function fmtDay(iso) {
    var w = fmtDate(iso, { weekday: 'short' }).replace('.', ''), d = fmtDate(iso, { day: 'numeric' }).replace('.', ''), m = fmtDate(iso, { month: 'short' }).replace('.', '');
    return state.lang === 'de' ? w + ' ' + d + '. ' + m : w + ' ' + d + ' ' + m;
  }
  function fmtPrice(p) { var x = p % 1 ? p.toFixed(2) : String(p); return state.lang === 'de' ? x.replace('.', ',') : x; }
  function fmtStand() { return DATA ? fmtDate(DATA.updated, { day: 'numeric', month: 'numeric', year: 'numeric' }) : ''; }
  function fmtTs(ms) { return new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(ms)); }
  function euro(cents) { var s = (cents / 100).toFixed(2); return state.lang === 'de' ? s.replace('.', ',') + ' €' : '€' + s; }
  function venue(id) { return VENUES[id] || null; }
  function city(id) { for (var i = 0; i < DATA.cities.length; i++) { if (DATA.cities[i].id === id) return DATA.cities[i]; } return DATA.cities[0]; }
  function eventById(id) { for (var i = 0; i < EVENTS.length; i++) { if (EVENTS[i].id === id) return EVENTS[i]; } return null; }
  function addr(v) { return v.street + ', ' + v.zip + ' ' + city(v.city)[state.lang]; }
  function dayLabel(e) {
    var rel = e.off === 0 ? t().today : (e.off === 1 ? t().tomorrow : '');
    return { rel: rel, date: fmtDay(e.date) };
  }
  function whenText(e) { var d = dayLabel(e); return (d.rel ? d.rel + ', ' : '') + d.date + ', ' + (e.time ? t().fromTime(e.time) : t().timeOpen); }
  function isGoing(e) { return !!(me() && me().going.indexOf(e.id) !== -1); }
  function isPicked(e) { return state.picks.indexOf(e.id) !== -1; }
  function isIn(e) { return isGoing(e) || isPicked(e) || !!state.sending[e.id]; }
  function isSkipped(e) { return state.skips.indexOf(e.id) !== -1; }
  function savePicks() { lsSet('ns_picks', state.picks.length ? JSON.stringify(state.picks) : null); }
  function unpick(id) { state.picks = state.picks.filter(function (x) { return x !== id; }); savePicks(); }
  function hasReminder(e) { return !!(me() && me().reminders.indexOf(e.id) !== -1); }
  function passById(id) { var P = t().passes; for (var i = 0; i < P.length; i++) { if (P[i].id === id) return P[i]; } return P[0]; }
  function passPrice(p) { var x = DATA.prices[p.id]; return euro(state.student ? x.student : x.cents); }
  function passDesc(p) { return state.student && p.ds ? p.ds : p.d; }

  function setData(d) {
    DATA = d;
    VENUES = {};
    d.venues.forEach(function (v) { VENUES[v.id] = v; });
    EVENTS = d.events.filter(function (e) { return VENUES[e.venue]; }).map(function (e) {
      var v = VENUES[e.venue];
      return Object.assign({}, e, { venue: v, city: v.city, off: Math.max(0, dayDiff(e.date, d.today)) });
    }).sort(function (a, b) { return a.off - b.off || ((a.time || '99') < (b.time || '99') ? -1 : 1); });
    if (!d.cities.some(function (c) { return c.id === state.city; })) state.city = d.cities[0].id;
    GUEST = guestPick();
    // Vorbei ist vorbei: Gemerktes, das es nicht mehr gibt, fällt weg
    var alive = state.picks.filter(eventById);
    if (alive.length !== state.picks.length) { state.picks = alive; savePicks(); }
  }
  function setMe(m) { if (DATA) DATA.me = m; }
  function setSocial(r) { if (DATA) { if (r.me) DATA.me = r.me; if (r.social) DATA.social = r.social; } }

  /* ---------- Freunde ---------- */
  var AV = ['--g-techno', '--g-rave', '--g-hiphop', '--g-house', '--g-latin', '--g-dnb', '--g-festival', '--g-pop', '--g-student'];
  function social() { return (DATA && DATA.social) || { friends: [], incoming: [], outgoing: [], blocked: [] }; }
  function friendsAt(e) { return social().friends.filter(function (f) { return f.going.indexOf(e.id) !== -1; }); }
  function genderName(g) { return t().genders[g] || ''; }
  function relOf(id) {
    var s = social(), has = function (list) { return list.some(function (p) { return p.id === id; }); };
    return has(s.friends) ? 'friend' : (has(s.outgoing) ? 'out' : (has(s.incoming) ? 'in' : (has(s.blocked) ? 'blocked' : 'none')));
  }
  function personById(id) {
    var s = social(), all = s.friends.concat(s.incoming, s.outgoing, s.blocked, state.fr.results || []);
    if (state.dialog && state.dialog.person) all.push(state.dialog.person);
    for (var i = 0; i < all.length; i++) { if (all[i].id === id) return all[i]; }
    return null;
  }
  function initials(name) {
    var parts = String(name || '?').trim().split(/\s+/);
    var a = Array.from(parts[0])[0] || '?', b = parts.length > 1 ? (Array.from(parts[parts.length - 1])[0] || '') : '';
    return (a + b).toUpperCase();
  }
  function avColor(p) {
    var h = 0, id = String(p.id || p.name || '');
    for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
    return AV[h % AV.length];
  }
  function avatar(p, size) {
    return '<span class="av' + (size ? ' ' + size : '') + '" style="--av:var(' + avColor(p) + ')" aria-hidden="true">' + esc(initials(p.name)) + '</span>';
  }
  function meAsPerson() { var m = me(); return { id: m.code, name: m.name, gender: m.gender }; }
  function friendLine(e) {
    var fs = friendsAt(e);
    return fs.length ? '<p class="fline">' + friendStack(fs) + '<span>' + esc(friendNames(fs)) + '</span></p>' : '';
  }
  function pendingInvite() {
    try { var x = JSON.parse(lsGet('ns_invite') || 'null'); return x && Date.now() - x.at < 14 * 86400000 ? x.code : null; } catch (err) { return null; }
  }
  function inviteUrl() { return window.location.origin + '/?add=' + encodeURIComponent(me().code); }


  function cityClubs(cityId) { return DATA.venues.filter(function (v) { return v.city === cityId; }); }
  function clubLocked(v) { return !isPremium() && cityClubs(v.city).slice(0, FREE_CLUBS).indexOf(v) === -1; }
  function filteredEvents() {
    return EVENTS.filter(function (e) { return e.city === state.city && (state.genre === 'all' || e.genre === state.genre); });
  }
  function fromEvents() { return filteredEvents().filter(function (e) { return e.off >= state.from; }); }
  /* Startseite: ein paar echte Termine, reihum aus allen Städten */
  function guestPick() {
    var out = [];
    for (var k = 0; k < 2; k++) DATA.cities.forEach(function (c) {
      var e = EVENTS.filter(function (x) { return x.city === c.id && out.indexOf(x) === -1; })[0];
      if (e && out.length < 8) out.push(e);
    });
    return out.sort(function (a, b) { return a.off - b.off; });
  }
  function deckEvents() { return (me() ? fromEvents() : GUEST).filter(function (e) { return !isSkipped(e) && !isIn(e); }); }
  function nightEvents() { return EVENTS.filter(isIn); }
  function filteredClubs() {
    return cityClubs(state.city).filter(function (v) { return state.genre === 'all' || v.genres.indexOf(state.genre) !== -1; });
  }
  function cityGenres() {
    var have = {};
    cityClubs(state.city).forEach(function (v) { v.genres.forEach(function (g) { have[g] = 1; }); });
    EVENTS.forEach(function (e) { if (e.city === state.city) have[e.genre] = 1; });
    return GENRE_ORDER.filter(function (g) { return have[g]; });
  }
  /* ---------- Server ---------- */
  function api(path, body) {
    var opts = body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {};
    opts.credentials = 'same-origin';
    return fetch(path, opts).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (!r.ok) { var e = new Error(j.error || 'server_error'); e.code = j.error || 'server_error'; throw e; }
        return j;
      });
    }, function () { var e = new Error('offline'); e.code = 'offline'; throw e; });
  }
  function errText(err) { var L = t().err; return L[err && err.code] || L.server_error; }
  function fail(err) { toast(errText(err)); }
  function reload() { return api('/api/data').then(function (d) { setData(d); return d; }); }

  /* ---------- Bausteine ---------- */
  function link(page, text) { return '<button type="button" class="linkbtn" data-action="legal" data-page="' + page + '">' + esc(text) + '</button>'; }
  function legalName(page) { return window.NS_LEGAL.title(page, state.lang); }
  function stampBtn(e) {
    var on = isIn(e), saved = on && !isGoing(e) && !state.sending[e.id];
    return '<button type="button" class="stampbtn' + (state.just === e.id && on ? ' just' : '') + '" id="go-' + esc(e.id) + '" data-action="go" data-id="' + esc(e.id) + '" aria-pressed="' + on + '">' +
      esc(on ? (saved ? t().stampSaved : t().gone) : t().go) + '</button>';
  }
  function stampMark(e, on) {
    return '<div class="stampmark' + (on ? ' on' : '') + '" aria-hidden="true"><span>' + esc(me() ? t().stampGoing : t().stampSaved) + '</span></div>';
  }
  function friendStack(fs) { return '<span class="fstack" aria-hidden="true">' + fs.slice(0, 3).map(function (f) { return avatar(f, 'sm'); }).join('') + '</span>'; }
  function friendNames(fs) {
    var names = fs.slice(0, fs.length > 3 ? 2 : 3).map(function (f) { return f.name; });
    return t().fGoing(names, fs.length - names.length);
  }
  function posterHtml(e, ratio, small) {
    var L = t(), d = dayLabel(e), foot = [L.genres[e.genre] || e.genre], fs = friendsAt(e);
    if (e.price === 0) foot.push(L.free); else if (e.price) foot.push(L.from(fmtPrice(e.price)));
    if (e.age) foot.push(e.age + '+');
    if (e.going) foot.push(L.going(e.going));
    return window.NS_POSTER.poster({
      id: e.id, genre: e.genre, title: e.title, venue: esc(e.venue.name + (me() ? '' : ', ' + city(e.city)[state.lang])),
      date: esc(d.rel && e.off < 2 ? d.rel : d.date), time: esc(e.time || ''), foot: foot.map(esc),
      friends: fs.length && !small ? friendStack(fs) + '<span>' + esc(friendNames(fs)) + '</span>' : ''
    }, ratio);
  }
  function genreChip(g) { return '<span class="chip" style="--g:var(--g-' + g + ')"><i></i>' + esc(t().genres[g] || g) + '</span>'; }
  function priceLabel(e) {
    var L = t();
    return e.price === 0 ? L.free : (e.price ? L.ticketsFrom(fmtPrice(e.price)) : L.infoTickets);
  }
  function ticketBit(e) {
    return '<a class="ticketbtn" href="' + esc(safeUrl(e.url)) + '" target="_blank" rel="noopener noreferrer">' + esc(priceLabel(e)) + ICON.ext + '</a>';
  }
  function liveBit(e, prefix) {
    var L = t();
    if (!e.liveNight) return '';
    if (isPremium()) {
      if (!e.live || !e.live.level) return '<span class="live" style="--lv:var(--lv-quiet)">' + esc(L.liveNone) + '</span>';
      return '<span class="live" style="--lv:var(--lv-' + e.live.level + ')"><i></i>' + esc(L.lv[e.live.level]) + '</span>';
    }
    return '<button type="button" class="livelock" id="' + prefix + 'lv-' + esc(e.id) + '" data-action="upsell" data-feature="live">' + ICON.lock + esc(L.liveTeaser) + '</button>';
  }
  function eventRow(e, withDate, prefix) {
    var L = t(), d = dayLabel(e), when = e.time || L.noTime;
    return '<article class="row' + (isSkipped(e) ? ' skipped' : '') + '" style="--g:var(--g-' + e.genre + ')">' +
      '<div class="thumb" aria-hidden="true">' + window.NS_POSTER.art(e.genre, e.id) + '</div>' +
      '<div class="body">' +
        '<h3><button type="button" class="linkbtn" id="' + prefix + 'ev-' + esc(e.id) + '" data-action="event" data-id="' + esc(e.id) + '">' + esc(e.title) + '</button></h3>' +
        '<p class="where"><b>' + esc((withDate ? (d.rel || d.date) + ', ' : '') + when) + '</b> ' + esc(e.venue.name) + '</p>' +
        '<p class="meta"><span>' + esc(L.genres[e.genre] || e.genre) + '</span>' + ticketBit(e) + liveBit(e, prefix) + '</p>' + friendLine(e) +
      '</div>' +
      '<div class="go">' + stampBtn(e) + (e.going ? '<span class="count">' + esc(L.going(e.going)) + '</span>' : '') + '</div>' +
    '</article>';
  }
  function emptyBlock(text) {
    return '<div class="empty"><p>' + esc(text) + '</p>' +
      (state.genre !== 'all' ? '<div class="acts"><button type="button" class="ghost" id="e-all" data-action="genre" data-genre="all">' + esc(t().showAll) + '</button></div>' : '') + '</div>';
  }

  /* ---------- Ansichten ---------- */
  function stripHtml() {
    return '<div class="strip" id="strip" role="group" aria-label="' + esc(t().cityLabel) + '">' + DATA.cities.map(function (c) {
      return '<button type="button" class="cityw" id="city-' + c.id + '" data-action="city" data-city="' + c.id + '" aria-pressed="' + (c.id === state.city) + '">' + esc(c[state.lang]) + '</button>';
    }).join('') + '</div>';
  }
  function musicBtn() {
    var L = t();
    return '<button type="button" class="musicbtn" id="music" data-action="music" aria-haspopup="dialog" aria-pressed="' + (state.genre !== 'all') + '"' + (state.genre !== 'all' ? ' style="--g:var(--g-' + state.genre + ')"' : '') + '>' + ICON.note + '<span>' + esc(state.genre === 'all' ? L.musicAll : L.genres[state.genre]) + '</span></button>';
  }
  /* Datumsband: ein Punkt je Event, in der Farbe der Musik */
  function ribbonHtml() {
    var L = t(), days = [], h = '', top = deckEvents()[0], month = '';
    filteredEvents().forEach(function (e) {
      if (!days.length || days[days.length - 1].off !== e.off) days.push({ off: e.off, date: e.date, list: [] });
      days[days.length - 1].list.push(e);
    });
    days.forEach(function (d) {
      var m = fmtDate(d.date, { month: 'long' }), wd = d.off === 0 ? L.today : fmtDate(d.date, { weekday: 'short' }).replace('.', '');
      if (month && m !== month) h += '<span class="month">' + esc(m) + '</span>';
      month = m;
      h += '<button type="button" class="dayb" id="day-' + d.off + '" data-action="day" data-off="' + d.off + '"' + (top && top.off === d.off ? ' aria-current="date"' : '') + '>' +
        '<span class="sr">' + esc((d.off === 0 ? L.today + ', ' : '') + fmtDate(d.date, { weekday: 'long', day: 'numeric', month: 'long' }) + ', ' + L.nToday(d.list.length)) + '</span>' +
        '<span class="wd" aria-hidden="true">' + esc(wd) + '</span><span class="dn" aria-hidden="true">' + Number(d.date.slice(8)) + '</span><span class="dots" aria-hidden="true">' +
        d.list.slice(0, 5).map(function (e) { return '<i class="' + (isIn(e) ? 'in' : (isSkipped(e) ? 'off' : '')) + '" style="--g:var(--g-' + e.genre + ')"></i>'; }).join('') + '</span></button>';
    });
    return h;
  }
  function listHtml() {
    var L = t(), evs = fromEvents(), last = -1;
    var h = '<h2 class="sub first">' + esc(L.listTitle(city(state.city)[state.lang])) + '</h2>';
    if (state.from > 0) h += '<button type="button" class="linkbtn quiet" id="l-start" data-action="day" data-off="0">' + esc(L.fromStart) + '</button>';
    if (!evs.length) return h + emptyBlock(L.emptyEvents(city(state.city)[state.lang]));
    evs.forEach(function (e) {
      if (e.off !== last) {
        var d = dayLabel(e);
        h += '<h3 class="day">' + (d.rel ? '<b>' + esc(d.rel) + '</b> ' : '') + esc(d.date) + '</h3>';
        last = e.off;
      }
      h += eventRow(e, false, 'l');
    });
    return h + '<p class="hint">' + esc(L.hint) + '</p>';
  }
  function deckHtml(howto) {
    var L = t();
    return '<section class="deckcol" id="deckcol" aria-label="' + esc(L.deckLabel) + '">' +
      '<div class="deck" id="deck"><div class="deckend" id="deckend"></div></div>' +
      '<div class="deckctl">' +
        '<button type="button" class="ctl undo" id="d-undo" data-action="undo" aria-label="' + esc(L.undo) + '">' + ICON.undo + '</button>' +
        '<button type="button" class="ctl skip" id="d-skip" data-action="skip">' + ICON.cross + '<span>' + esc(L.skip) + '</span></button>' +
        '<button type="button" class="ctl yes" id="d-yes" data-action="yes">' + ICON.stamp + '<span>' + esc(L.go) + '</span></button>' +
      '</div>' +
      '<p class="howto">' + esc(howto) + '<span class="keys"> ' + esc(L.howtoKeys) + '</span></p>' +
      '<p class="sr" id="decknow" aria-live="polite"></p>' +
    '</section>';
  }
  function deckEndHtml() {
    var L = t(), c = city(state.city)[state.lang], all = fromEvents();
    if (!me()) {
      return '<p class="endt">' + esc(L.guestEnd(Math.max(0, EVENTS.length - GUEST.length))) + '</p><p>' + esc(L.guestEndText) + '</p>' +
        '<button type="button" class="primary" id="end-signup" data-action="signup">' + esc(L.heroCta(state.picks.length)) + '</button>';
    }
    var gone = all.filter(isSkipped).length, picked = nightEvents().length;
    if (!all.length) return '<p class="endt">' + esc(L.emptyEvents(c)) + '</p>' + (state.genre !== 'all' ? '<button type="button" class="primary" data-action="genre" data-genre="all">' + esc(L.showAll) + '</button>' : '');
    return '<p class="endt">' + esc(L.endTitle(c)) + '</p><p>' + esc(picked ? L.endPicked(picked) : L.endNone) + '</p>' +
      (picked ? '<button type="button" class="primary" id="end-nights" data-action="nights">' + esc(L.toNights) + '</button>' : '') +
      (gone ? '<button type="button" class="ghost" id="end-again" data-action="again">' + ICON.undo + esc(L.again(gone)) + '</button>' : '');
  }
  function viewList() {
    var L = t();
    return '<h1 class="sr" id="view-title" tabindex="-1">' + esc(L.question(city(state.city)[state.lang])) + '</h1>' + stripHtml() +
      '<div class="ribbonrow">' + musicBtn() + '<div class="ribbon" id="ribbon" role="group" aria-label="' + esc(L.daysLabel) + '">' + ribbonHtml() + '</div></div>' +
      '<div class="discover">' +
        deckHtml(L.howto) +
        '<section class="listcol" id="listcol">' + listHtml() + '</section>' +
      '</div>';
  }

  function clubsHtml() {
    var L = t(), cityName = city(state.city)[state.lang], clubs = filteredClubs(), h = '';
    if (!clubs.length) return emptyBlock(L.emptyClubs(cityName));
    var open = clubs.filter(function (v) { return !clubLocked(v); }), shut = clubs.filter(clubLocked);
    h += '<div class="clubs">';
    var seen = [];
    open.forEach(function (v) {
      var g = v.genres.filter(function (x) { return seen.indexOf(x) === -1; })[0] || v.genres[0];
      seen.push(g);
      var next = EVENTS.filter(function (e) { return e.venue.id === v.id; })[0], d = next && dayLabel(next);
      h += '<article class="club" style="--g:var(--g-' + g + ')"><div class="clubart" aria-hidden="true">' + window.NS_POSTER.art(g, v.id) + '</div><div class="clubin">' +
        '<h2><button type="button" class="linkbtn" id="cl-' + v.id + '" data-action="club" data-id="' + v.id + '">' + esc(v.name) + '</button></h2>' +
        '<p class="where">' + esc(addr(v)) + '</p><p class="meta">' + v.genres.map(genreChip).join('') + '</p>' +
        (next ? '<p class="nextev">' + esc(L.nextAt) + ' <button type="button" class="linkbtn" id="cn-' + v.id + '" data-action="event" data-id="' + esc(next.id) + '">' + esc((d.rel || d.date) + ', ' + next.title) + '</button></p>' : '') +
      '</div></article>';
    });
    h += '</div>';
    if (shut.length) {
      var gs = [];
      shut.forEach(function (v) { v.genres.forEach(function (g) { if (gs.indexOf(g) === -1) gs.push(g); }); });
      h += '<div class="locked">' + ICON.lock + '<div><p><b>' + esc(L.moreClubs(shut.length, cityName)) + '</b></p>' +
        '<p class="meta">' + gs.map(genreChip).join('') + '</p>' +
        '<p class="fine">' + esc(L.moreClubsText) + '</p>' +
        '<button type="button" class="primary" id="clubs-premium" data-action="premium">' + ICON.star + esc(L.allClubsBtn) + '</button></div></div>';
    }
    return h;
  }
  function viewClubs() {
    var L = t();
    return '<h1 class="sr" id="view-title" tabindex="-1">' + esc(L.clubs + ', ' + city(state.city)[state.lang]) + '</h1>' + stripHtml() +
      '<div class="ribbonrow lone">' + musicBtn() + '</div><div id="clublist">' + clubsHtml() + '</div>';
  }

  function viewNights() {
    var L = t(), evs = nightEvents(), wait = EVENTS.filter(function (e) { return isPicked(e) && !isGoing(e); }).length;
    var h = '<h1 class="title" id="view-title" tabindex="-1">' + esc(L.nights) + '</h1>';
    if (!evs.length) return h + '<p class="lede">' + esc(L.nightsNone) + '</p><div class="acts"><button type="button" class="primary" id="n-deck" data-action="discover">' + esc(L.toDeck) + '</button></div>';
    if (wait) {
      h += '<div class="panel"><h2>' + esc(L.nightsWait(wait)) + '</h2><p>' + esc(L.nightsWaitText) + '</p>' +
        '<button type="button" class="primary hot" id="n-confirm" data-action="confirm-picks">' + esc(L.nightsRetry) + '</button></div>';
    }
    return h + '<ul class="wall">' + evs.map(function (e) {
      return '<li><div class="mini">' + posterHtml(e, 1.3, true) + stampMark(e, true) +
        '<button type="button" class="tap" id="nv-' + esc(e.id) + '" data-action="event" data-id="' + esc(e.id) + '" aria-label="' + esc(L.details(e.title + ', ' + whenText(e) + ', ' + e.venue.name)) + '"></button></div>' +
        (friendsAt(e).length ? '<p class="who">' + esc(friendNames(friendsAt(e))) + '</p>' : '') +
        '<button type="button" class="linkbtn quiet" id="nr-' + esc(e.id) + '" data-action="go" data-id="' + esc(e.id) + '" aria-label="' + esc(L.removeLabel(e.title)) + '">' + esc(L.remove) + '</button></li>';
    }).join('') + '</ul>';
  }

  function liveBox(e) {
    var L = t(), h = '<section class="livebox"><h2>' + esc(L.liveTitle) + '</h2>';
    if (!e.liveNight) return h + '<p class="fine">' + esc(L.liveLater) + '</p></section>';
    var mine = me() && me().reports[e.id];
    if (isPremium()) {
      if (e.live && e.live.level) {
        h += '<p class="livebig" style="--lv:var(--lv-' + e.live.level + ')"><i></i>' + esc(L.lv[e.live.level]) + '</p>';
        h += '<p class="fine">' + esc(L.liveMeta(e.live.mins, e.live.n)) + '</p>';
      } else {
        h += '<p class="livebig" style="--lv:var(--lv-quiet)">' + esc(L.liveNone) + '</p><p class="fine">' + esc(L.liveNoneText) + '</p>';
      }
    } else {
      h += '<p style="margin:.4rem 0 .7rem">' + esc(L.liveLocked) + '</p>';
      h += '<button type="button" class="primary" id="live-premium" data-action="premium">' + ICON.star + esc(L.seePremium) + '</button>';
    }
    if (isGoing(e)) {
      h += '<p class="lvask">' + esc(L.liveAsk) + '</p><div class="lvrow" role="group" aria-label="' + esc(L.liveTitle) + '">';
      LEVELS.forEach(function (k) {
        h += '<button type="button" class="lvbtn" id="rep-' + k + '" style="--lv:var(--lv-' + k + ')" data-action="report" data-id="' + esc(e.id) + '" data-level="' + k + '" aria-pressed="' + (mine === k) + '"><i></i>' + esc(L.lv[k]) + '</button>';
      });
      h += '</div>';
    } else {
      h += '<p class="fine" style="margin-top:.8rem">' + esc(L.liveWho) + '</p>';
    }
    return h + '</section>';
  }

  function viewEvent(e) {
    var L = t(), on = isPremium() && hasReminder(e), saved = isPicked(e) && !isGoing(e);
    var h = '<button type="button" class="back" id="back" data-action="back">' + ICON.back + esc(L.back) + '</button>';
    h += '<h1 class="sr" id="view-title" tabindex="-1">' + esc(e.title) + '</h1>';
    h += '<article class="evgrid"><div class="evposter' + (state.just === e.id ? ' just' : '') + '" id="evposter" aria-hidden="true">' + posterHtml(e, wide.matches ? 1.3 : 1) + (isIn(e) ? stampMark(e, true) : '') + '</div><div class="evinfo">';

    h += '<div class="buy"><div class="buytop"><div>' +
      '<span class="bigprice">' + esc(e.price === 0 ? L.free : (e.price ? L.from(fmtPrice(e.price)) : L.priceUnknown)) + '</span></div>' +
      '<a class="primary" id="tk-main" href="' + esc(safeUrl(e.url)) + '" target="_blank" rel="noopener noreferrer">' + esc(L.infoTickets) + ICON.ext + '</a></div>' +
      '<p class="fine">' + esc(L.buyNote) + '</p></div>';

    h += '<div class="gobox">' + stampBtn(e) + '<span class="count">' + esc(L.going(e.going)) + '</span>' +
      (saved ? '<p class="savednote">' + esc(L.saved) + ' <button type="button" class="linkbtn" id="ev-signin" data-action="confirm-picks">' + esc(L.nightsRetry) + '</button></p>' : '') +
      '<p class="fine">' + esc(L.voteRule) + '</p></div>';
    var fs = friendsAt(e);
    if (fs.length) {
      h += '<section class="fgoing"><h2>' + esc(L.fGoingHead) + '</h2><ul>' + fs.map(function (f) {
        return '<li>' + avatar(f) + '<b>' + esc(f.name) + '</b></li>';
      }).join('') + '</ul></section>';
    }
    h += '<dl class="facts top-rule">' +
      '<div><dt>' + esc(L.fWhen) + '</dt><dd>' + esc(whenText(e)) + '</dd></div>' +
      '<div><dt>' + esc(L.fWhere) + '</dt><dd>' +
        '<button type="button" class="linkbtn" id="to-club" data-action="club" data-id="' + e.venue.id + '">' + esc(e.venue.name) + '</button>' +
        '<span class="fine">' + esc(addr(e.venue)) + '</span></dd></div>' +
      '<div><dt>' + esc(L.fMusic) + '</dt><dd>' + genreChip(e.genre) + '</dd></div>' +
      '<div><dt>' + esc(L.fEntry) + '</dt><dd>' + esc(L.age(e.age)) + '</dd></div>' +
      '<div><dt>' + esc(L.fSource) + '</dt><dd>' + esc(L.sourceLine(e.source, fmtStand())) + '</dd></div>' +
    '</dl>';
    h += liveBox(e);
    h += '<div class="acts"><button type="button" class="ghost" id="reminder" data-action="reminder" data-id="' + esc(e.id) + '" aria-pressed="' + on + '">' + ICON.bell + esc(on ? L.remOn : L.remOff) + (isPremium() ? '' : ICON.lock) + '</button>' +
      '<button type="button" class="ghost" id="copy" data-action="copy" data-id="' + esc(e.id) + '">' + esc(L.copy) + '</button>' +
      (DATA.features.ai ? '<button type="button" class="ghost" id="ask-ai" data-action="ask-ai" data-id="' + esc(e.id) + '">' + ICON.spark + esc(L.askAi) + '</button>' : '') + '</div>';
    return h + '</div></article>';
  }

  function viewClub(v) {
    var L = t(), locked = clubLocked(v);
    var next = EVENTS.filter(function (e) { return e.venue.id === v.id; }).slice(0, 8);
    var h = '<button type="button" class="back" id="back" data-action="back">' + ICON.back + esc(L.back) + '</button>';
    h += '<h1 class="title" id="view-title" tabindex="-1">' + esc(v.name) + '</h1>';
    h += '<dl class="facts top-rule">' +
      '<div><dt>' + esc(L.fAddress) + '</dt><dd>' + esc(addr(v)) + '</dd></div>' +
      '<div><dt>' + esc(L.fMusic) + '</dt><dd class="meta" style="margin:0">' + v.genres.map(genreChip).join('') + '</dd></div>';
    if (!locked) {
      h += '<div><dt>' + esc(L.fWeb) + '</dt><dd><a class="ticketbtn" id="site-' + v.id + '" href="' + esc(safeUrl(v.url)) + '" target="_blank" rel="noopener noreferrer">' + esc(L.site(v.name)) + ICON.ext + '</a></dd></div>';
    }
    h += '</dl>';
    if (locked) {
      h += '<div class="locked">' + ICON.lock + '<div><p>' + esc(L.clubLocked) + '</p>' +
        '<button type="button" class="primary" id="club-premium" data-action="premium">' + ICON.star + esc(L.seePremium) + '</button></div></div>';
      return h;
    }
    h += '<h2 class="sub">' + esc(L.next) + '</h2>';
    if (!next.length) h += '<p class="fine">' + esc(L.noNext) + '</p>';
    else h += '<div style="margin-top:.6rem">' + next.map(function (e) { return eventRow(e, true, 'c'); }).join('') + '</div>';
    return h;
  }

  function viewPremium() {
    var L = t(), sel = passById(state.pass), m = me();
    var h = '<h1 class="title" id="view-title" tabindex="-1">' + esc(L.premium) + '</h1><p class="lede">' + esc(L.premiumLead) + '</p>';
    h += '<ul class="reasons">' + L.reasons.map(function (r) {
      return '<li>' + ICON.check + '<b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></li>';
    }).join('') + '</ul>';

    if (isPremium()) {
      h += '<div class="panel"><h2>' + esc(L.premActive) + '</h2><p>' + esc(L.planUntil(L.planNames[m.premium.plan] || m.premium.plan, fmtTs(m.premium.until), m.premium.renews)) + '</p>' +
        (m.billing ? '<button type="button" class="ghost" id="manage" data-action="billing">' + esc(L.manage) + ICON.ext + '</button>' : '') + '</div>';
    }
    if (!isPremium() || !m.premium.renews) {
      h += '<div class="seg full" role="group" aria-label="' + esc(L.priceLabel) + '">' +
        '<button type="button" id="price-normal" data-action="pricing" data-student="0" aria-pressed="' + !state.student + '">' + esc(L.normal) + '</button>' +
        '<button type="button" id="price-student" data-action="pricing" data-student="1" aria-pressed="' + state.student + '">' + esc(L.studentL) + '</button></div>';
      if (state.student) h += '<p class="fine" style="margin:.5rem 0 0">' + esc(m && m.studentEligible ? L.studentOk : L.studentNote) + '</p>';
      h += '<fieldset class="passes"><legend class="sub" style="margin-top:1rem">' + esc(L.choose) + '</legend>';
      L.passes.forEach(function (p) {
        h += '<label class="passopt" for="pass-' + p.id + '">' +
          '<input type="radio" name="pass" id="pass-' + p.id + '" value="' + p.id + '"' + (state.pass === p.id ? ' checked' : '') + '>' +
          '<span class="pn">' + esc(p.n) + '</span><span class="pp">' + esc(passPrice(p)) + '</span>' +
          '<span class="pd">' + esc(passDesc(p)) + '</span><span class="pu">' + esc(p.u) + '</span></label>';
      });
      h += '</fieldset>';
      if (!DATA.features.pay) {
        h += '<p class="note">' + esc(L.payOff) + '</p>';
      } else {
        h += '<div class="check"><input id="buy-terms" type="checkbox"><label for="buy-terms">' + esc(L.termsLabel1) + link('terms', legalName('terms')) + esc(L.termsLabel2) + link('privacy', legalName('privacy')) + esc(L.termsLabel3) + '</label></div>';
        h += '<div class="check"><input id="buy-withdraw" type="checkbox"><label for="buy-withdraw">' + esc(L.withdrawLabel) + '</label></div>';
        h += '<p class="err" id="buy-err" role="alert">' + (state.buyErr ? esc(L.errTerms) : '') + '</p>';
        h += '<button type="button" class="primary hot wide" id="buy" data-action="buy">' + esc(L.buyPass(sel.n, passPrice(sel))) + '</button>';
        h += '<p class="fine" style="margin:.6rem 0 0">' + esc(L.payMethods) + '</p>';
      }
      h += '<p class="fine" style="margin:.6rem 0 0">' + esc(L.buyFine) + '</p>';
    }

    h += '<h2 class="sub">' + esc(L.includes) + '</h2>';
    h += '<table class="cmp"><thead><tr><th scope="col"><span class="sr">' + esc(L.colFeature) + '</span></th><th scope="col">' + esc(L.colFree) + '</th><th scope="col">' + esc(L.colPrem) + '</th></tr></thead><tbody>';
    L.cmp(DATA.features).forEach(function (r) {
      h += '<tr><th scope="row" style="font-weight:500">' + esc(r[0]) + '</th>' + cmpCell(r[1]) + cmpCell(r[2]) + '</tr>';
    });
    h += '</tbody></table>';
    return h;
  }
  function cmpCell(v) {
    var L = t();
    if (v === 1) return '<td>' + ICON.check + '<span class="sr">' + esc(L.yes) + '</span></td>';
    if (v === 0) return '<td class="no"><span aria-hidden="true">–</span><span class="sr">' + esc(L.no) + '</span></td>';
    return '<td class="txt">' + esc(v) + '</td>';
  }

  function viewAccount() {
    var L = t(), m = me();
    var rems = EVENTS.filter(hasReminder);
    var h = '<h1 class="title" id="view-title" tabindex="-1">' + esc(L.accTitle) + '</h1>';
    h += '<div class="mecard">' + avatar(meAsPerson(), 'lg') + '<div class="pbody"><b>' + esc(m.name) + '</b><span>' + esc(genderName(m.gender)) + '</span><span class="fine">' + esc(L.accPrivate(m.email)) + '</span></div></div>';
    h += '<div class="acts"><button type="button" class="ghost" id="acc-profile" data-action="profile">' + esc(L.profEdit) + '</button>' +
      '<button type="button" class="ghost" id="acc-nights" data-action="nights">' + ICON.stamp + esc(L.nights) + '</button>' +
      '<button type="button" class="ghost" id="acc-friends" data-action="friends">' + ICON.users + esc(L.friends) + '</button></div>';
    h += '<h2 class="sub">' + esc(L.plan) + '</h2>';
    if (isPremium()) h += '<p>' + esc(L.planUntil(L.planNames[m.premium.plan] || m.premium.plan, fmtTs(m.premium.until), m.premium.renews)) + '</p>';
    else h += '<p>' + esc(L.planFree) + '</p>';
    h += '<div class="acts">';
    if (!isPremium()) h += '<button type="button" class="primary" id="acc-premium" data-action="premium">' + ICON.star + esc(L.seePremium) + '</button>';
    if (m.billing) h += '<button type="button" class="ghost" id="manage" data-action="billing">' + esc(L.manage) + ICON.ext + '</button>';
    h += '</div>';
    if (rems.length) {
      h += '<h2 class="sub">' + esc(L.myReminders) + '</h2><div style="margin-top:.6rem">' + rems.map(function (e) { return eventRow(e, true, 'm'); }).join('') + '</div>';
    }
    h += '<h2 class="sub">' + esc(L.langLabel) + '</h2><div class="acts"><button type="button" class="ghost" id="acc-lang" data-action="lang" lang="' + (state.lang === 'de' ? 'en' : 'de') + '" aria-label="' + esc(L.langSwitch) + '">' + esc(L.langName) + '</button></div>';
    h += '<h2 class="sub">' + esc(L.myData) + '</h2><p class="fine">' + esc(L.myDataText) + '</p>';
    if (state.confirmDelete) {
      h += '<div class="panel"><p>' + esc(L.delAsk) + '</p><div class="acts">' +
        '<button type="button" class="primary hot" id="del-yes" data-action="delete-yes">' + esc(L.delConfirm) + '</button>' +
        '<button type="button" class="ghost" id="del-no" data-action="delete-no">' + esc(L.cancel) + '</button></div></div>';
    } else {
      h += '<div class="acts"><a class="ghost" id="export" href="/api/me/export" download>' + esc(L.exportBtn) + '</a>' +
        '<button type="button" class="ghost" id="logout" data-action="logout">' + esc(L.logout) + '</button>' +
        '<button type="button" class="ghost danger" id="del" data-action="delete">' + esc(L.del) + '</button></div>';
    }
    return h;
  }

  function relButtons(p, where) {
    var L = t(), r = relOf(p.id), id = esc(p.id), x = where + '-' + id;
    if (r === 'friend') return '<span class="relstate">' + ICON.check + esc(L.frIsFriend) + '</span>';
    if (r === 'out') return '<button type="button" class="ghost slim" id="' + x + '-wd" data-action="fr-withdraw" data-id="' + id + '">' + esc(L.frWithdraw) + '</button>';
    if (r === 'in') return '<button type="button" class="primary slim" id="' + x + '-ok" data-action="fr-accept" data-id="' + id + '">' + esc(L.frAccept) + '</button>';
    if (r === 'blocked') return '<button type="button" class="ghost slim" id="' + x + '-ub" data-action="fr-unblock" data-id="' + id + '">' + esc(L.frUnblock) + '</button>';
    return '<button type="button" class="primary slim" id="' + x + '-add" data-action="fr-add" data-id="' + id + '">' + ICON.plus + esc(L.frAdd) + '</button>';
  }
  function personRow(p, sub, acts) {
    return '<li class="person">' + avatar(p) + '<div class="pbody"><b>' + esc(p.name) + '</b><span class="fine">' + esc(genderName(p.gender)) + '</span>' + (sub || '') + '</div>' +
      '<div class="pacts">' + (acts || '') + '</div></li>';
  }
  function moreMenu(p) {
    var L = t(), id = esc(p.id);
    return '<details class="more"><summary aria-label="' + esc(L.frMore + ': ' + p.name) + '">⋯</summary><div class="menu">' +
      '<button type="button" id="fm-rm-' + id + '" data-action="fr-remove" data-id="' + id + '">' + esc(L.frRemove) + '</button>' +
      '<button type="button" id="fm-bl-' + id + '" data-action="fr-block" data-id="' + id + '">' + esc(L.frBlock) + '</button></div></details>';
  }
  function nextPlan(f) {
    var L = t();
    for (var i = 0; i < EVENTS.length; i++) {
      var e = EVENTS[i];
      if (f.going.indexOf(e.id) !== -1) {
        var d = dayLabel(e);
        return '<button type="button" class="linkbtn plan" id="fp-' + esc(f.id) + '" data-action="event" data-id="' + esc(e.id) + '">' + esc(L.frNext(e.title, d.date, d.rel)) + '</button>';
      }
    }
    return '<span class="fine">' + esc(L.frNoPlan) + '</span>';
  }

  function viewFriends() {
    var L = t(), m = me(), s = social(), f = state.fr, h = '', my = meAsPerson();
    h += '<h1 class="title" id="view-title" tabindex="-1">' + esc(L.friends) + '</h1><p class="lede">' + esc(L.frLead) + '</p>';

    if (s.incoming.length) {
      h += '<h2 class="sub">' + esc(L.frRequests) + '</h2><ul class="people">' + s.incoming.map(function (p) {
        var id = esc(p.id);
        return personRow(p, '', '<button type="button" class="primary slim" id="in-ok-' + id + '" data-action="fr-accept" data-id="' + id + '">' + esc(L.frAccept) + '</button>' +
          '<button type="button" class="ghost slim" id="in-no-' + id + '" data-action="fr-decline" data-id="' + id + '">' + esc(L.frDecline) + '</button>' +
          '<button type="button" class="linkbtn quiet" id="in-bl-' + id + '" data-action="fr-block" data-id="' + id + '">' + esc(L.frBlock) + '</button>');
      }).join('') + '</ul>';
    }

    if (s.friends.length) {
      var plans = EVENTS.filter(function (e) { return friendsAt(e).length; }).slice(0, 12);
      h += '<h2 class="sub">' + esc(L.frPlans) + '</h2>';
      if (!plans.length) h += '<p class="fine">' + esc(L.frPlansNone) + '</p>';
      else h += '<ul class="reel" tabindex="0" aria-label="' + esc(L.frPlans) + '">' + plans.map(function (e) {
        return '<li><div class="mini">' + posterHtml(e, 1.3, true) + (isIn(e) ? stampMark(e, true) : '') +
          '<button type="button" class="tap" id="fv-' + esc(e.id) + '" data-action="event" data-id="' + esc(e.id) + '" aria-label="' + esc(L.details(e.title + ', ' + whenText(e) + ', ' + e.venue.name)) + '"></button></div>' +
          '<p>' + esc(friendNames(friendsAt(e))) + '</p></li>';
      }).join('') + '</ul>';
    }

    h += '<h2 class="sub">' + esc(L.frInvite) + '</h2>' +
      '<div class="fcard" style="--g:var(' + avColor(my) + ')"><div class="fc-top"><b>' + esc(m.name) + '</b><span>' + esc(genderName(m.gender)) + '</span></div>' +
      '<div class="fc-code"><span>' + esc(L.frCodeLabel) + '</span><b class="code">' + esc(m.code) + '</b></div></div>' +
      '<div class="acts"><button type="button" class="primary" id="fr-invite" data-action="fr-invite">' + ICON.share + esc(L.frInvite) + '</button>' +
      '<button type="button" class="ghost" id="fr-copycode" data-action="fr-copycode">' + esc(L.frCopyCode) + '</button>' +
      '<button type="button" class="linkbtn quiet" id="fr-newcode" data-action="fr-newcode">' + esc(L.frNewCode) + '</button></div>';

    h += '<h2 class="sub" id="fr-find">' + esc(L.frFind) + '</h2>';
    h += '<form class="searchform" id="friendForm" role="search" novalidate><label class="sr" for="fr-q">' + esc(L.frSearchLabel) + '</label>' +
      '<input class="input" id="fr-q" name="q" maxlength="40" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="words" enterkeyhint="search" placeholder="' + esc(L.frSearchLabel) + '" value="' + esc(f.q) + '">' +
      '<button type="submit" class="primary" id="fr-go"' + (f.busy ? ' disabled' : '') + '>' + ICON.search + esc(L.frSearchBtn) + '</button></form>';
    if (f.short) h += '<p class="err" role="alert">' + esc(L.frShort) + '</p>';
    if (f.results) {
      if (!f.results.length) h += '<p class="note" role="status">' + esc(L.frNoResults) + '</p>';
      else h += '<ul class="people">' + f.results.map(function (p) { return personRow(p, '', relButtons(p, 'sr')); }).join('') + '</ul>';
    }
    h += '<p class="fine under">' + esc(L.frSearchFine) + '</p>';

    h += '<h2 class="sub">' + esc(L.frList) + (s.friends.length ? ' (' + s.friends.length + ')' : '') + '</h2>';
    if (!s.friends.length) h += '<p class="fine under">' + esc(L.frNone) + '</p>';
    else h += '<ul class="people">' + s.friends.map(function (p) { return personRow(p, nextPlan(p), moreMenu(p)); }).join('') + '</ul>';

    if (s.outgoing.length) {
      h += '<h2 class="sub">' + esc(L.frOutgoing) + '</h2><ul class="people">' + s.outgoing.map(function (p) {
        return personRow(p, '', '<button type="button" class="ghost slim" id="out-wd-' + esc(p.id) + '" data-action="fr-withdraw" data-id="' + esc(p.id) + '">' + esc(L.frWithdraw) + '</button>');
      }).join('') + '</ul>';
    }

    h += '<h2 class="sub">' + esc(L.frSettings) + '</h2>';
    h += '<div class="check"><input id="set-share" type="checkbox"' + (m.shareGoing ? ' checked' : '') + '><label for="set-share">' + esc(L.frShare) + '</label></div>';
    h += '<div class="check"><input id="set-findable" type="checkbox"' + (m.findable ? ' checked' : '') + (m.adult ? '' : ' disabled') + '><label for="set-findable">' + esc(L.frFindable) + '</label></div>';
    if (!m.adult) h += '<p class="fine under">' + esc(L.findMinor) + '</p>';

    if (s.blocked.length) {
      h += '<h2 class="sub">' + esc(L.frBlocked) + '</h2><ul class="people">' + s.blocked.map(function (p) {
        return personRow(p, '', '<button type="button" class="ghost slim" id="bl-ub-' + esc(p.id) + '" data-action="fr-unblock" data-id="' + esc(p.id) + '">' + esc(L.frUnblock) + '</button>');
      }).join('') + '</ul>';
    }
    return h;
  }

  /* Startseite für Leute ohne Konto: derselbe Stapel mit ein paar echten Terminen. Alles Weitere gibt es mit Konto. */
  function viewWelcome() {
    var L = t(), h = '';
    if (pendingInvite()) h += '<p class="note invite">' + ICON.users + '<span>' + esc(L.landingInvite) + '</span></p>';
    h += '<div class="hero"><h1 class="herotitle" id="view-title" tabindex="-1">' + esc(L.heroTitle) + '</h1>' + deckHtml(L.howtoGuest) +
      '<div class="herotext"><p class="lede">' + esc(L.heroLead) + '</p>' +
        '<div class="ctabar"><button type="button" class="primary" id="cta-signup" data-action="signup">' + esc(L.heroCta(state.picks.length)) + '</button></div>' +
        '<button type="button" class="linkbtn quiet" id="cta-login" data-action="login">' + esc(L.heroLogin) + '</button>' +
        '<p class="fine">' + esc(L.statLine(DATA.stats || { events: EVENTS.length, clubs: DATA.venues.length })) + ' ' + esc(L.heroFine) + '</p></div></div>';
    h += '<section class="how"><h2 class="sub">' + esc(L.howTitle) + '</h2><ol>' + L.how.map(function (x) {
      return '<li><h3>' + esc(x[0]) + '</h3><p>' + esc(x[1]) + '</p></li>';
    }).join('') + '</ol></section>';
    h += '<section class="feats"><h2 class="sub">' + esc(L.featsTitle) + '</h2><dl>' + L.feats.filter(function (x) { return x[2] !== 'ai' || DATA.features.ai; }).map(function (x) {
      return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>';
    }).join('') + '</dl></section>';
    return h + '<section class="panel promise"><h2>' + esc(L.promiseTitle) + '</h2><p>' + esc(L.promise) + '</p></section>';
  }

  function viewLegal(page) {
    var L = t();
    var h = '<button type="button" class="back" id="back" data-action="back">' + ICON.back + esc(L.back) + '</button>';
    h += '<article class="legal"><h1 class="title" id="view-title" tabindex="-1">' + esc(legalName(page)) + '</h1>';
    if (L.legalLang) h += '<p class="fine">' + esc(L.legalLang) + '</p>';
    h += window.NS_LEGAL.html(page, { operator: DATA.operator, prices: DATA.prices, updated: fmtStand() });
    return h + '</article>';
  }

  /* ---------- Trinkspiele ---------- */
  var GAME_IDS = ['nie', 'eher', 'runde'];
  var GAME_PREMIUM = { nie: false, eher: true, runde: true };
  var GAME_ROUND = 40, GAME_WATER = 12, GAME_MAX_PLAYERS = 12;
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; }
    return a;
  }
  function gameFor(id) {
    if (!state.game || state.game.id !== id) state.game = { id: id, phase: 'intro', deck: null, preview: false, total: 0, seq: [], i: 0, dirs: [], err: '', busy: false };
    return state.game;
  }
  function gamePlayers() {
    return state.gamePlayers.map(function (n) { return String(n || '').replace(/\s+/g, ' ').trim().slice(0, 16); }).filter(Boolean);
  }
  /** Mischt eine Runde: höchstens 40 Karten, alle 12 Karten eine Wasserpause, in der Stempelrunde mit Namen. */
  function dealGame(g) {
    var players = gamePlayers(), n = players.length, turn = 0;
    var cards = g.preview ? g.deck.slice() : shuffle(g.deck.slice()).slice(0, GAME_ROUND);
    g.seq = [];
    cards.forEach(function (c, k) {
      if (!g.preview && k && k % GAME_WATER === 0) g.seq.push({ type: 'water' });
      var x = { type: c.type || g.id, de: c.de, en: c.en };
      if (g.id === 'runde' && n) {
        var pi = turn++ % n, qi = (pi + 1 + Math.floor(Math.random() * (n - 1))) % n;
        x.p = players[pi]; x.q = players[qi];
      }
      g.seq.push(x);
    });
    g.i = 0;
    g.dirs = [];
    g.phase = 'play';
  }
  function gameText(x) {
    return String(x[state.lang] || x.de).replace(/\{p\}/g, x.p || '').replace(/\{q\}/g, x.q || '');
  }
  /* Farbe der Karte: in der Stempelrunde nach Art, sonst reihum durch die Druckfarben */
  var GAME_COLORS = { duel: 'hiphop', cat: 'dnb', vote: 'rave', truth: 'latin', rule: 'festival', all: 'house', task: 'pop', water: 'techno' };
  var GAME_TURNS = { nie: ['latin', 'pop', 'dnb', 'festival'], eher: ['rave', 'hiphop', 'house', 'pop'] };
  var GAME_COVER = { nie: ['latin', 'latin'], eher: ['rave', 'party'], runde: ['house', 'festival'] };
  function gameColor(g, x, i) { return GAME_COLORS[x.type] || GAME_TURNS[g.id][i % 4]; }
  function fairPanel() {
    var L = t();
    return '<section class="panel fair"><h2>' + esc(L.fairTitle) + '</h2><ul>' + L.fair.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
      '<p class="fine">' + link('youth', legalName('youth')) + '</p></section>';
  }
  function gameBadge(id) {
    var L = t();
    return '<span class="gbadge">' + (GAME_PREMIUM[id] ? ICON.star : '') + esc(GAME_PREMIUM[id] ? L.gamePremium : L.gameFree) + '</span>';
  }
  function gameArt(id) { return window.NS_POSTER.art(GAME_COVER[id][1], 'spiel-' + id); }
  function viewGames() {
    var L = t();
    var h = '<h1 class="title" id="view-title" tabindex="-1">' + esc(L.gamesTitle) + '</h1>';
    if (!me().adult) return h + '<p class="note">' + esc(L.gamesAdult) + '</p>';
    h += '<p class="lede">' + esc(L.gamesLead) + '</p><ul class="reel covers">';
    GAME_IDS.forEach(function (id) {
      var info = L.gameList[id], locked = GAME_PREMIUM[id] && !isPremium();
      h += '<li class="cover" style="--g:var(--g-' + GAME_COVER[id][0] + ')"><div class="coverart" aria-hidden="true">' + gameArt(id) + '</div><div class="coverin">' + gameBadge(id) +
        '<h2>' + esc(info[0]) + '</h2><p>' + esc(info[1]) + '</p>' +
        '<button type="button" class="inkbtn" id="play-' + id + '" data-action="game-open" data-id="' + id + '" aria-label="' + esc((locked ? L.gameTry : L.gamePlay) + ': ' + info[0]) + '">' + esc(locked ? L.gameTry : L.gamePlay) + '</button></div></li>';
    });
    return h + '</ul>' + fairPanel();
  }
  function cardParts(g, i) {
    var L = t(), x = g.seq[i];
    if (x.type === 'water') return [L.gameTypes.water, L.gameWater];
    if (g.id === 'nie') return [L.gameNie, '… ' + gameText(x) + '.'];
    if (g.id === 'eher') return [L.gameEher, '… ' + gameText(x) + '?'];
    return [L.gameTypes[x.type] || '', gameText(x)];
  }
  function gameCardHtml(g, i, ratio) {
    var c = cardParts(g, i), x = g.seq[i], size = window.NS_POSTER.fit(c[1], (100 * ratio - 34) / 1.1, 14);
    return '<div class="poster gcard" style="--g:var(--g-' + gameColor(g, x, i) + ')"><div class="p-in"><p class="p-when"><span>' + esc(c[0]) + '</span></p>' +
      '<p class="gtext" style="font-size:' + size + 'cqw">' + esc(c[1]) + '</p></div></div>' +
      '<button type="button" class="tap" id="tap-' + i + '" data-action="game-next" aria-label="' + esc(c[0] + ' ' + c[1]) + '"></button>';
  }
  function ruleHtml(g) {
    if (g.id !== 'runde') return '';
    for (var k = g.i - 1; k >= 0; k--) if (g.seq[k].type === 'rule') return '<b>' + esc(t().gameRuleOn) + '</b> ' + esc(gameText(g.seq[k]));
    return '';
  }
  function viewGame(id) {
    var L = t(), g = gameFor(id), info = L.gameList[id];
    if (!me().adult) return viewGames();
    if (g.phase === 'play') {
      return '<h1 class="sr" id="view-title" tabindex="-1">' + esc(info[0]) + '</h1>' +
        '<div class="gtop"><button type="button" class="back" id="game-quit" data-action="game-quit">' + ICON.back + esc(L.gameQuit) + '</button><span id="gcount"></span></div>' +
        '<div class="gprog" aria-hidden="true"><i id="gbar"></i></div>' +
        '<section class="deckcol" id="deckcol" aria-label="' + esc(info[0]) + '"><div class="deck" id="deck"></div>' +
        '<div class="deckctl two"><button type="button" class="ctl undo" id="game-back" data-action="game-back" aria-label="' + esc(L.gameBack) + '">' + ICON.undo + '</button>' +
          '<button type="button" class="ctl next" id="game-next" data-action="game-next">' + esc(L.gameNext) + '</button></div>' +
        '<p class="grule" id="grule"></p><p class="howto">' + esc(L.gameTap) + '</p><p class="sr" id="decknow" aria-live="polite"></p></section>';
    }
    var h = '<button type="button" class="back" id="back" data-action="games">' + ICON.back + esc(L.gameAll) + '</button>';
    h += '<div class="gintro" style="--g:var(--g-' + GAME_COVER[id][0] + ')"><div class="coverart" aria-hidden="true">' + gameArt(id) + '</div>' +
      '<div><h1 class="title" id="view-title" tabindex="-1">' + esc(g.phase === 'end' ? L.gameOverTitle : (g.phase === 'paywall' ? L.gamePaywallTitle : info[0])) + '</h1>';
    if (g.phase === 'end') {
      return h + '<p class="lede">' + esc(L.gameOverText) + '</p><div class="acts"><button type="button" class="primary" id="game-again" data-action="game-again">' + esc(L.gameAgain) + '</button>' +
        '<button type="button" class="ghost" id="game-invite" data-action="fr-invite">' + ICON.share + esc(L.gameOverInvite) + '</button></div></div></div>';
    }
    if (g.phase === 'paywall') {
      return h + '<p class="lede">' + esc(L.gamePaywall(g.total)) + '</p><div class="acts"><button type="button" class="primary" id="game-prem" data-action="premium">' + ICON.star + esc(L.gamePaywallBtn) + '</button></div></div></div>';
    }
    // Vor dem Spiel: Regeln, bei der Stempelrunde die Namen
    h += '<p class="lede">' + esc(L.gameRules[id]) + '</p>';
    if (GAME_PREMIUM[id] && !isPremium()) h += '<p class="note">' + esc(L.gameTryNote) + '</p>';
    h += '<form id="gameForm" novalidate>';
    if (id === 'runde') {
      h += '<fieldset class="field gplayers"><legend>' + esc(L.gamePlayers) + '</legend>';
      state.gamePlayers.forEach(function (name, i) {
        h += '<div class="gp"><input class="input" id="game-p-' + i + '" data-i="' + i + '" type="text" maxlength="16" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="words" enterkeyhint="next" value="' + esc(name) + '" aria-label="' + esc(L.gamePlayer(i + 1)) + '" placeholder="' + esc(L.gamePlayer(i + 1)) + '">' +
          (state.gamePlayers.length > 2 ? '<button type="button" class="xbtn" id="game-del-' + i + '" data-action="game-delp" data-i="' + i + '" aria-label="' + esc(L.gameDelPlayer(i + 1)) + '">×</button>' : '') + '</div>';
      });
      if (state.gamePlayers.length < GAME_MAX_PLAYERS) h += '<button type="button" class="linkbtn quiet" id="game-addp" data-action="game-addp">' + ICON.plus + ' ' + esc(L.gameAddPlayer) + '</button>';
      h += '<p class="fine">' + esc(L.gamePlayersFine) + '</p></fieldset>';
    }
    h += '<p class="err" id="game-err" role="alert">' + esc(g.err) + '</p>';
    h += '<button type="submit" class="primary wide" id="game-start"' + (g.busy ? ' disabled' : '') + '>' + esc(L.gameStart) + '</button></form></div></div>';
    return h + fairPanel();
  }
  function startGame() {
    var g = state.game, L = t();
    if (!g || g.busy) return;
    g.err = '';
    if (g.id === 'runde' && gamePlayers().length < 2) { g.err = L.gameNeedPlayers; render(); focusId('game-p-0'); return; }
    var ready = g.deck ? Promise.resolve() : api('/api/games/deck', { game: g.id }).then(function (r) {
      g.deck = r.cards; g.preview = !!r.preview; g.total = r.total;
    });
    g.busy = true;
    render();
    ready.then(function () {
      g.busy = false;
      dealGame(g);
      render();
      window.scrollTo(0, 0);
      focusId('tap-0');
    }, function (err) {
      g.busy = false;
      g.err = errText(err);
      render();
    });
  }
  /* Die Karten liegen auf demselben Stapel wie die Plakate, nur ohne Stempel: beide Richtungen heißen „weiter“ */
  function mountGame() {
    var el = document.getElementById('deck'), g = state.game;
    GAME = window.NS_SWIPE.deck(el, {
      plain: true,
      list: function () {
        var ratio = el.clientHeight / Math.max(1, el.clientWidth), out = [];
        for (var i = g.i; i < Math.min(g.seq.length, g.i + 4); i++) out.push({ id: i, tilt: ((i * 37) % 7 - 3) * 0.7, html: gameCardHtml(g, i, ratio) });
        return out;
      },
      commit: function (id, dir) { g.dirs[g.i] = dir; g.i++; },
      changed: function () { afterCard(true); }
    });
    afterCard(false);
  }
  function afterCard(moved) {
    var g = state.game, n = g.seq.length, L = t();
    if (g.i >= n) {
      g.phase = g.preview ? 'paywall' : 'end';
      setTimeout(function () { if (state.game !== g || state.view.type !== 'game') return; render(); window.scrollTo(0, 0); focusId('view-title'); }, calm.matches ? 0 : 340);
      return;
    }
    document.getElementById('gcount').textContent = L.gameCount(g.i + 1, n);
    document.getElementById('gbar').style.width = Math.round((g.i + 1) / n * 100) + '%';
    document.getElementById('grule').innerHTML = ruleHtml(g);
    document.getElementById('game-back').disabled = !g.i;
    if (moved) document.getElementById('decknow').textContent = cardParts(g, g.i).join(' ');
  }
  function stepGame(d) {
    var g = state.game, at = document.activeElement;
    if (!g || g.phase !== 'play' || !GAME) return;
    var onCard = at && at.classList.contains('tap');
    if (d > 0) GAME.commit(1);
    else if (g.i > 0) { g.i--; GAME.bring(g.dirs[g.i] || 1); }
    if (onCard) focusId('tap-' + g.i);
  }

  /* ---------- Dialoge ---------- */
  function profileFields(d, x) {
    var L = t(), h = '';
    h += '<div class="field"><label for="' + x + '-name">' + esc(L.nameLabel) + '</label>' +
      '<input class="input" id="' + x + '-name" name="name" maxlength="24" autocomplete="given-name" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="next" value="' + esc(d.name || '') + '" aria-describedby="' + x + '-name-help ' + x + '-name-err"' + (d.errName ? ' aria-invalid="true"' : '') + '>' +
      '<p class="fine" id="' + x + '-name-help" style="margin:0">' + esc(L.nameHelp) + '</p>' +
      '<p class="err" id="' + x + '-name-err">' + (d.errName ? esc(L.errName) : '') + '</p></div>';
    h += '<fieldset class="field"><legend>' + esc(L.genderLabel) + '</legend><div class="gpick">';
    ['m', 'w', 'd'].forEach(function (g) {
      h += '<label class="gopt"><input type="radio" name="' + x + '-gender" id="' + x + '-g-' + g + '" value="' + g + '"' + (d.gender === g ? ' checked' : '') + '><span>' + esc(L.genders[g]) + '</span></label>';
    });
    h += '</div><p class="err" id="' + x + '-gender-err" role="alert">' + (d.errGender ? esc(L.errGender) : '') + '</p></fieldset>';
    return h;
  }
  function findCheck(d, x, adult) {
    var L = t();
    if (adult === false) return '<p class="fine" style="margin:1rem 0 0">' + esc(L.findMinor) + '</p>';
    return '<div class="check"><input id="' + x + '-find" name="findable" type="checkbox"' + (d.findable ? ' checked' : '') + '><label for="' + x + '-find">' + esc(L.findLabel) + '</label></div>';
  }
  function authDialog(d) {
    var L = t(), reg = d.mode !== 'login', h = '';
    h += '<div class="seg full authseg" role="group">' +
      '<button type="button" id="mode-reg" data-action="auth-mode" data-mode="register" aria-pressed="' + reg + '">' + esc(L.newHere) + '</button>' +
      '<button type="button" id="mode-login" data-action="auth-mode" data-mode="login" aria-pressed="' + !reg + '">' + esc(L.haveAccount) + '</button></div>';
    h += '<h2 id="dlg-title" tabindex="-1">' + esc(L.authHead[reg ? 'register' : 'login']) + '</h2><p>' + esc(d.why === 'event' && reg ? L.guestWhy : L.authLead[reg ? 'register' : 'login']) + '</p>';
    if (state.picks.length) h += '<p class="note">' + esc(L.guestPicks(state.picks.length)) + '</p>';
    h += '<form id="authForm" novalidate>';
    if (reg) h += profileFields(d, 'auth');
    h += '<div class="field"><label for="auth-email">' + esc(L.emailLabel) + '</label>' +
      '<input class="input" id="auth-email" name="email" type="email" autocomplete="email" inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" value="' + esc(d.email || '') + '" aria-describedby="auth-email-err"' + (d.errEmail ? ' aria-invalid="true"' : '') + '>' +
      '<p class="err" id="auth-email-err">' + (d.errEmail ? esc(L.errEmail) : '') + '</p></div>';
    if (reg) {
      h += '<div class="field"><label for="auth-birth">' + esc(L.birthLabel) + '</label>' +
        '<input class="input" id="auth-birth" name="birthdate" type="date" autocomplete="bday" min="1900-01-01" max="' + esc(DATA.today) + '" value="' + esc(d.birth || '') + '" aria-describedby="auth-birth-help auth-birth-err"' + (d.errBirth ? ' aria-invalid="true"' : '') + '>' +
        '<p class="fine" id="auth-birth-help" style="margin:0">' + esc(L.birthHelp) + '</p>' +
        '<p class="err" id="auth-birth-err">' + (d.errBirth ? esc(d.errBirth === true ? L.errBirth : d.errBirth) : '') + '</p></div>';
      h += findCheck(d, 'auth');
      h += '<div class="check"><input id="auth-privacy" name="privacy" type="checkbox"' + (d.privacy ? ' checked' : '') + ' aria-describedby="auth-privacy-err"' + (d.errPrivacy ? ' aria-invalid="true"' : '') + '>' +
        '<label for="auth-privacy">' + esc(L.privacyLabel1) + link('privacy', legalName('privacy')) + esc(L.privacyLabel2) + '</label></div>' +
        '<p class="err" id="auth-privacy-err">' + (d.errPrivacy ? esc(L.errPrivacy) : '') + '</p>';
    }
    h += '<p class="err" id="auth-err" role="alert">' + (d.error ? esc(d.error) : '') + '</p>' +
      '<button type="submit" class="primary hot wide" id="auth-submit"' + (d.busy ? ' disabled' : '') + '>' + esc(reg ? L.authSubmitReg : L.authSubmitLogin) + '</button>' +
    '</form>';
    h += '<p class="fine" style="margin-top:1rem">' + esc(L.authFine) + '</p>';
    h += '<button type="button" class="ghost" id="dlg-close" data-action="close">' + esc(L.cancel) + '</button>';
    return h;
  }
  function profileDialog(d) {
    var L = t(), m = me(), h = '';
    h += '<h2 id="dlg-title" tabindex="-1">' + esc(d.locked ? L.profNeedTitle : L.profTitle) + '</h2>';
    if (d.locked) h += '<p>' + esc(L.profNeedText) + '</p>';
    h += '<form id="profileForm" novalidate>' + profileFields(d, 'prof') + findCheck(d, 'prof', m.adult) +
      '<p class="err" id="prof-err" role="alert">' + (d.error ? esc(d.error) : '') + '</p>' +
      '<button type="submit" class="primary hot wide" id="prof-submit"' + (d.busy ? ' disabled' : '') + '>' + esc(L.profSave) + '</button></form>';
    if (!d.locked) h += '<div class="acts"><button type="button" class="ghost" id="dlg-close" data-action="close">' + esc(L.cancel) + '</button></div>';
    // Das Fenster ist Pflicht, aber niemand soll darin festsitzen
    else h += '<div class="acts outs">' + link('privacy', legalName('privacy')) + '<button type="button" class="linkbtn quiet" id="prof-out" data-action="logout">' + esc(L.logout) + '</button></div>';
    return h;
  }
  function chatDialog() {
    var L = t(), a = state.ai, h = '';
    h += '<div class="chathead"><div><h2 id="dlg-title">' + esc(L.aiTitle) + '</h2><span class="aitag">' + esc(L.aiTag) + '</span></div>' +
      '<button type="button" class="xbtn" id="dlg-close" data-action="close" aria-label="' + esc(L.close) + '">×</button></div>';
    if (!DATA.features.ai) return h + '<p class="note">' + esc(L.aiOff) + '</p>';
    if (!a.consent) {
      h += '<h3 class="sub" style="margin:.4rem 0 .6rem">' + esc(L.aiConsentTitle) + '</h3>';
      L.aiConsentText.forEach(function (p) { h += '<p>' + esc(p) + '</p>'; });
      h += '<p class="fine">' + esc(L.aiConsentMore1) + link('privacy', legalName('privacy')) + esc(L.aiConsentMore2) + '</p>';
      h += '<div class="acts"><button type="button" class="primary hot" id="dlg-go" data-action="ai-consent">' + esc(L.aiConsentBtn) + '</button>' +
        '<button type="button" class="ghost" data-action="close">' + esc(L.cancel) + '</button></div>';
      return h;
    }
    h += '<div class="msgs" id="msgs" role="log" aria-live="polite">';
    h += '<div class="msg assistant">' + esc(L.aiHello) + '</div>';
    a.msgs.forEach(function (m, i) {
      var wait = a.busy && i === a.msgs.length - 1 && m.role === 'assistant' && !m.content;
      h += '<div class="msg ' + m.role + (m.err ? ' err' : '') + (wait ? ' wait' : '') + '">' + esc(m.content) + '</div>';
    });
    h += '</div>';
    if (!a.msgs.length) {
      h += '<div class="sugg">' + L.aiSugg(city(state.city)[state.lang]).map(function (s) {
        return '<button type="button" data-action="ai-sugg" data-text="' + esc(s) + '">' + esc(s) + '</button>';
      }).join('') + '</div>';
    }
    h += '<form class="chatform" id="chatForm"><label class="sr" for="chat-input">' + esc(L.aiPlaceholder) + '</label>' +
      '<input class="input" id="chat-input" maxlength="1000" autocomplete="off" enterkeyhint="send" placeholder="' + esc(L.aiPlaceholder) + '" value="' + esc(a.draft) + '">' +
      '<button type="submit" class="primary hot" id="chat-send"' + (a.busy ? ' disabled' : '') + '>' + esc(L.aiSend) + '</button></form>';
    h += '<p class="fine" style="margin:.5rem 0 0">' + esc(L.aiFine) + (a.left !== null ? ' ' + esc(L.aiLeft(a.left)) + '.' : '') + '</p>';
    h += '<div class="chatfine"><button type="button" class="linkbtn" data-action="ai-clear">' + esc(L.aiClear) + '</button>' +
      '<button type="button" class="linkbtn" data-action="ai-revoke">' + esc(L.aiRevoke) + '</button></div>';
    return h;
  }
  function dialogHtml(d) {
    var L = t(), h = '';
    if (d.type === 'auth') h = authDialog(d);
    else if (d.type === 'profile') h = profileDialog(d);
    else if (d.type === 'music') h = musicDialog();
    else if (d.type === 'chat') h = chatDialog();
    else if (d.type === 'sent') {
      h += '<h2 id="dlg-title">' + esc(L.sentTitle) + '</h2><p>' + esc(L.sentText(d.email)) + '</p>';
      if (d.devLink) h += '<p class="note">' + esc(L.sentDev) + '</p><div class="acts"><button type="button" class="primary hot" id="dlg-go" data-action="devconfirm" data-link="' + esc(d.devLink) + '">' + esc(L.sentDevBtn) + '</button></div>';
      if (d.devNoAccount) h += '<p class="note">' + esc(L.sentDevNone) + '</p>';
      h += '<div class="acts"><button type="button" class="ghost" id="dlg-close" data-action="close">' + esc(L.close) + '</button></div>';
    } else if (d.type === 'welcome') {
      h += '<div class="stampmark on inline" aria-hidden="true"><span>' + esc(L.gone) + '</span></div>';
      h += '<h2 id="dlg-title">' + esc(L.welcomeTitle(me().name)) + '</h2><p>' + esc(L.welcomeText) + '</p>';
      h += '<div class="acts"><button type="button" class="primary" id="dlg-go" data-action="fr-invite">' + ICON.share + esc(L.frInvite) + '</button>' +
        '<button type="button" class="ghost" id="dlg-close" data-action="close">' + esc(L.welcomeGo) + '</button></div>';
    } else if (d.type === 'invite') {
      var p = d.person;
      h += '<h2 id="dlg-title">' + esc(L.inviteTitle) + '</h2><div class="person solo">' + avatar(p, 'lg') + '<div class="pbody"><b>' + esc(p.name) + '</b><span class="fine">' + esc(genderName(p.gender)) + '</span></div></div>';
      h += '<p>' + esc(L.inviteText(p.name, genderName(p.gender))) + '</p>';
      h += '<div class="acts"><button type="button" class="primary" id="dlg-go" data-action="invite-yes" data-id="' + esc(p.id) + '">' + ICON.plus + esc(L.inviteAdd) + '</button>' +
        '<button type="button" class="ghost" id="dlg-close" data-action="close">' + esc(L.inviteNo) + '</button></div>';
    } else if (d.type === 'block') {
      h += '<h2 id="dlg-title">' + esc(L.frBlockTitle(d.person.name)) + '</h2><p>' + esc(L.frBlockText(d.person.name)) + '</p>';
      h += '<div class="acts"><button type="button" class="primary hot" id="dlg-go" data-action="fr-block-yes" data-id="' + esc(d.person.id) + '">' + esc(L.frBlock) + '</button>' +
        '<button type="button" class="ghost" id="dlg-close" data-action="close">' + esc(L.cancel) + '</button></div>';
    } else if (d.type === 'upsell') {
      var u = L.up[d.feature];
      h += '<h2 id="dlg-title">' + esc(u[0]) + '</h2><p>' + esc(u[1]) + '</p><p class="fine">' + esc(L.upPrice) + '</p>';
      h += '<div class="acts"><button type="button" class="primary hot" id="dlg-go" data-action="to-premium">' + ICON.star + esc(L.seePremium) + '</button>' +
        '<button type="button" class="ghost" id="dlg-close" data-action="close">' + esc(L.close) + '</button></div>';
    }
    return '<div class="scrim" data-action="close"></div><div class="dialog' + (d.type === 'chat' && DATA.features.ai ? ' chat' : '') + '" role="dialog" aria-modal="true" aria-labelledby="dlg-title"><div class="grip' + (d.locked ? ' fixed' : '') + '" aria-hidden="true"></div>' + h + '</div>';
  }
  function musicDialog() {
    var L = t(), base = EVENTS.filter(function (e) { return e.city === state.city; }), onClubs = state.view.type === 'clubs';
    var h = '<h2 id="dlg-title">' + esc(L.musicTitle) + '</h2>' + (onClubs ? '' : '<p>' + esc(L.musicText(city(state.city)[state.lang])) + '</p>') + '<div class="mtiles">';
    h += '<button type="button" class="mtile all" id="g-all" data-action="genre" data-genre="all" aria-pressed="' + (state.genre === 'all') + '"><span>' + esc(L.musicAll) + '</span>' + (onClubs ? '' : '<b>' + base.length + '</b>') + '</button>';
    cityGenres().forEach(function (g) {
      var c = base.filter(function (e) { return e.genre === g; }).length;
      if (!onClubs && !c) return;
      h += '<button type="button" class="mtile" id="g-' + g + '" style="--g:var(--g-' + g + ')" data-action="genre" data-genre="' + g + '" aria-pressed="' + (state.genre === g) + '">' + window.NS_POSTER.art(g, 'tile-' + g) + '<span>' + esc(L.genres[g]) + '</span>' + (onClubs ? '' : '<b>' + c + '</b>') + '</button>';
    });
    return h + '</div><button type="button" class="ghost" id="dlg-close" data-action="close">' + esc(L.close) + '</button>';
  }
  var layer = document.getElementById('layer');
  var page = document.getElementById('page');
  var fab = document.getElementById('aibtn');
  var app = document.getElementById('app');

  function setInert(on) {
    [page].forEach(function (el) {
      if (on) { el.setAttribute('inert', ''); el.setAttribute('aria-hidden', 'true'); }
      else { el.removeAttribute('inert'); el.removeAttribute('aria-hidden'); }
    });
    document.body.style.overflow = on ? 'hidden' : '';
  }
  function renderLayer() {
    if (!state.dialog) { layer.innerHTML = ''; setInert(false); return; }
    layer.innerHTML = dialogHtml(state.dialog);
    setInert(true);
    if (!state.dialog.locked) window.NS_SWIPE.sheet(layer.querySelector('.dialog'), function () { closeDialog(); });
    var box = document.getElementById('msgs');
    if (box) box.scrollTop = box.scrollHeight;
  }
  function focusId(id) {
    var el = id && document.getElementById(id);
    if (el && el.focus) { try { el.focus({ preventScroll: true }); } catch (err) { el.focus(); } return true; }
    return false;
  }
  function openDialog(d) {
    hush();
    var a = document.activeElement;
    if (!state.dialog) state.returnFocus = a && a.id ? a.id : null;
    state.dialog = d;
    renderLayer();
    // Am Handy nicht sofort ins Feld springen: Sonst klappt die Tastatur auf, bevor man das Formular gesehen hat
    var first = d.type === 'auth' ? (d.mode === 'login' ? 'auth-email' : 'auth-name') : (d.type === 'profile' ? 'prof-name' : null);
    if (first) focusId(fine.matches ? first : 'dlg-title');
    else focusId(d.type === 'chat' && state.ai.consent ? 'chat-input' : 'dlg-go') || focusId('dlg-close');
  }
  function closeDialog(keepFocus, force) {
    if (state.dialog && state.dialog.locked && !force) return;
    state.dialog = null;
    renderLayer();
    if (!keepFocus) focusId(state.returnFocus);
  }

  /* ---------- Zeichnen ---------- */
  function current(id, on) {
    var el = document.getElementById(id);
    if (on) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
  }
  function renderChrome() {
    var L = t(), vt = state.view.type;
    document.documentElement.lang = state.lang;
    document.getElementById('foot').innerHTML = DATA
      ? '<ul class="footlinks">' + window.NS_LEGAL.pages.map(function (p) { return '<li>' + link(p, legalName(p)) + '</li>'; }).join('') + (me() ? '<li><button type="button" class="linkbtn" id="foot-lang" data-action="lang" lang="' + (state.lang === 'de' ? 'en' : 'de') + '" aria-label="' + esc(L.langSwitch) + '">' + esc(L.langName) + '</button></li>' : '') + '</ul><p>' + esc(L.footNote(fmtStand())) + '</p>'
      : '';
    var lb = document.getElementById('langbtn'), m = me(), prem = document.getElementById('nav-premium'), acc = document.getElementById('nav-account'), login = document.getElementById('nav-login');
    document.body.classList.toggle('out', !m);
    lb.textContent = state.lang === 'de' ? 'EN' : 'DE';
    lb.setAttribute('aria-label', L.langSwitch);
    lb.hidden = !!m;
    login.hidden = !DATA || !!m;
    login.textContent = L.signin;
    prem.hidden = !m || isPremium();
    prem.innerHTML = ICON.star + '<span>' + esc(L.premium) + '</span>';
    acc.hidden = !m;
    acc.innerHTML = m ? avatar(meAsPerson()) + '<span class="sr">' + esc(L.account) + '</span>' : '';
    var nav = document.getElementById('bar');
    nav.setAttribute('aria-label', L.nav);
    nav.hidden = !m;
    document.getElementById('nav-games').hidden = !m || !m.adult;
    [
      ['nav-discover', ICON.stack, L.discover, vt === 'list' || vt === 'event'],
      ['nav-clubs', ICON.door, L.clubs, vt === 'clubs' || vt === 'club'],
      ['nav-nights', ICON.stamp, L.nights, vt === 'nights'],
      ['nav-friends', ICON.users, L.friends, vt === 'friends'],
      ['nav-games', ICON.cards, L.games, vt === 'games' || vt === 'game']
    ].forEach(function (x) { document.getElementById(x[0]).innerHTML = x[1] + '<span>' + esc(x[2]) + '</span>'; current(x[0], x[3]); });
    current('nav-premium', vt === 'premium');
    current('nav-account', vt === 'account');
    var asks = social().incoming.length;
    if (asks) document.getElementById('nav-friends').insertAdjacentHTML('beforeend', '<b class="badge">' + asks + '<span class="sr"> ' + esc(L.frRequests) + '</span></b>');
    renderBadge(false);
    fab.innerHTML = ICON.spark + '<span class="long">' + esc(L.aiBtn) + '</span><span class="short">' + esc(L.aiShort) + '</span>';
    fab.setAttribute('aria-label', L.aiBtn);
    fab.hidden = !m;
  }
  function renderBadge(hop) {
    var el = document.getElementById('nav-nights'), k = DATA ? nightEvents().length : 0, b = el.querySelector('.badge');
    if (b) b.remove();
    if (!k) return;
    el.insertAdjacentHTML('beforeend', '<b class="badge' + (hop ? ' hop' : '') + '">' + k + '</b>');
  }
  function render() {
    var v = state.view, keep = document.activeElement && document.activeElement.id;
    DECK = STRIP = GAME = null;
    // Ohne Konto gibt es nur die Startseite und die Rechtstexte
    if (DATA && !me() && v.type !== 'legal') { state.view = v = { type: 'welcome' }; }
    else if (me() && v.type === 'welcome') { state.view = v = { type: 'list' }; }
    renderChrome();
    if (!DATA) {
      app.innerHTML = state.loadError
        ? '<div class="empty"><p>' + esc(t().loadFail) + '</p><button type="button" class="primary" data-action="retry">' + esc(t().retry) + '</button></div>'
        : '';
      renderLayer();
      return;
    }
    var ev = v.type === 'event' ? eventById(v.id) : null;
    var cl = v.type === 'club' ? venue(v.id) : null;
    if (v.type === 'welcome') app.innerHTML = viewWelcome();
    else if (ev) app.innerHTML = viewEvent(ev);
    else if (cl) app.innerHTML = viewClub(cl);
    else if (v.type === 'clubs') { app.innerHTML = viewClubs(); mountStrip(); }
    else if (v.type === 'nights') app.innerHTML = viewNights();
    else if (v.type === 'premium') app.innerHTML = viewPremium();
    else if (v.type === 'account') app.innerHTML = viewAccount();
    else if (v.type === 'friends') app.innerHTML = viewFriends();
    else if (v.type === 'games') app.innerHTML = viewGames();
    else if (v.type === 'game' && Object.prototype.hasOwnProperty.call(GAME_PREMIUM, v.id)) app.innerHTML = viewGame(v.id);
    else if (v.type === 'legal') app.innerHTML = viewLegal(v.page);
    else { state.view = { type: 'list' }; app.innerHTML = viewList(); }
    var play = state.view.type === 'game' && !!document.getElementById('gbar');
    page.setAttribute('data-view', play ? 'play' : state.view.type);
    // Erst jetzt stimmt die Höhe des Stapels, und danach richtet sich der Satz der Plakate
    if (play) mountGame();
    else if (document.getElementById('deck')) { if (state.view.type === 'list') mountStrip(); mountDeck(); }
    state.just = null;
    renderLayer();
    if (keep && !state.dialog) focusId(keep);
  }

  /* ---------- Entdecken: Stapel, Datumsband, Städte ---------- */
  function mountStrip() {
    var el = document.getElementById('strip');
    STRIP = window.NS_SWIPE.strip(el, function (id) { setCity(id); });
    STRIP.to(state.city, false);
  }
  function mountDeck() {
    var el = document.getElementById('deck');
    DECK = window.NS_SWIPE.deck(el, {
      list: function () {
        var ratio = el.clientHeight / Math.max(1, el.clientWidth);
        return deckEvents().slice(0, 4).map(function (e) {
          return { id: e.id, tilt: (window.NS_POSTER.hash(e.id + 'x') % 7 - 3) * 0.7, html: posterHtml(e, ratio) + stampMark(e) + '<div class="nope" aria-hidden="true"><span>' + esc(t().skip) + '</span></div>' +
            '<button type="button" class="tap" id="tap-' + esc(e.id) + '" data-action="event" data-id="' + esc(e.id) + '" aria-label="' + esc(t().details(e.title + ', ' + whenText(e) + ', ' + e.venue.name)) + '"></button>' };
        });
      },
      commit: onSwipe,
      changed: function () { afterSwipe(true); }
    });
    afterSwipe(false);
  }
  function onSwipe(id, dir) {
    state.trail.push({ id: id, dir: dir });
    if (dir < 0) { state.skips.push(id); return; }
    if (!me()) {
      state.picks.push(id);
      savePicks();
      return;
    }
    state.sending[id] = 1;
    sendGoing(id, true).then(function () { delete state.sending[id]; afterSwipe(false); }, function (err) {
      delete state.sending[id];
      state.trail = state.trail.filter(function (x) { return x.id !== id; });
      if (DECK) DECK.bring(1);
      fail(err);
    });
  }
  function afterSwipe(moved) {
    var rib = document.getElementById('ribbon'), end = document.getElementById('deckend'), cta = document.getElementById('cta-signup'), top = deckEvents()[0], L = t();
    renderBadge(moved);
    if (!end) return;
    end.innerHTML = deckEndHtml();
    end.toggleAttribute('inert', !!top);
    document.getElementById('d-undo').disabled = !state.trail.length;
    document.getElementById('d-skip').disabled = document.getElementById('d-yes').disabled = !top;
    if (moved) document.getElementById('decknow').textContent = top ? L.now(top.title + ', ' + whenText(top) + ', ' + top.venue.name) : end.querySelector('.endt').textContent;
    if (cta) {
      if (cta.textContent !== L.heroCta(state.picks.length)) { cta.textContent = L.heroCta(state.picks.length); cta.classList.remove('hop'); void cta.offsetWidth; if (moved) cta.classList.add('hop'); }
      return;
    }
    rib.innerHTML = ribbonHtml();
    var cur = rib.querySelector('[aria-current]');
    if (cur) rib.scrollTo({ left: cur.offsetLeft - rib.offsetLeft - 8, behavior: moved && !calm.matches ? 'smooth' : 'auto' });
    document.getElementById('listcol').innerHTML = listHtml();
  }
  function undoSwipe() {
    var last = state.trail.pop();
    if (!last || !DECK) return;
    if (last.dir < 0) state.skips = state.skips.filter(function (x) { return x !== last.id; });
    else if (state.picks.indexOf(last.id) !== -1) unpick(last.id);
    else {
      me().going = me().going.filter(function (x) { return x !== last.id; });
      sendGoing(last.id, false).then(function () { afterSwipe(false); }, fail);
    }
    DECK.bring(last.dir);
  }
  /* Nach einem Wechsel von Stadt, Tag oder Musik: nur neu zeichnen, was sich ändert */
  function refresh(dir) {
    var L = t(), name = city(state.city)[state.lang];
    state.trail = [];
    app.querySelectorAll('.cityw').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-city') === state.city)); });
    var mb = document.getElementById('music');
    if (mb) mb.outerHTML = musicBtn();
    if (state.view.type === 'clubs') {
      document.getElementById('view-title').textContent = L.clubs + ', ' + name;
      document.getElementById('clublist').innerHTML = clubsHtml();
    } else if (DECK) {
      document.getElementById('view-title').textContent = L.question(name);
      DECK.deal(dir);
      afterSwipe(false);
    }
  }
  function setCity(id) {
    if (id === state.city) return;
    var ids = DATA.cities.map(function (c) { return c.id; }), dir = ids.indexOf(id) > ids.indexOf(state.city) ? 1 : -1;
    state.city = id;
    state.from = 0;
    lsSet('ns_city', id);
    if (state.genre !== 'all' && cityGenres().indexOf(state.genre) === -1) state.genre = 'all';
    refresh(dir);
  }
  function setDay(off) {
    var dir = off < state.from ? -1 : 1, first = filteredEvents()[0];
    state.from = first && off <= first.off ? 0 : off;
    // Wer einen Tag antippt, will ihn sehen, auch wenn dort schon etwas weggewischt ist
    state.skips = state.skips.filter(function (id) { var e = eventById(id); return !e || e.off !== off || e.city !== state.city; });
    refresh(dir);
  }
  function maybeNudge() {
    if (state.nudged || state.view.type !== 'welcome') return;
    state.nudged = true;
    if (state.picks.length) return;
    setTimeout(function () { if (DECK && !state.dialog && !state.trail.length) DECK.nudge(); }, 900);
  }

  var toastTimer = null;
  function toast(msg, act) {
    var el = document.getElementById('toast');
    el.innerHTML = '<span>' + esc(msg) + '</span>' + (act ? '<button type="button" data-action="' + act.action + '">' + esc(act.label) + '</button>' : '');
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, act ? 6500 : 3600);
  }

  function hush() { clearTimeout(toastTimer); document.getElementById('toast').classList.remove('show'); }

  /* ---------- Wege durch die Seite ---------- */
  /* Das Plakat wächst vom Stapel in die Detailansicht und zurück, wo der Browser das kann */
  function morph(from, change, to) {
    if (!document.startViewTransition || calm.matches) { change(); return; }
    if (from) from.style.viewTransitionName = 'poster';
    var land = null;
    var vt = document.startViewTransition(function () { change(); land = to ? to() : null; if (land) land.style.viewTransitionName = 'poster'; });
    vt.finished.then(function () { if (land) land.style.viewTransitionName = ''; }, function () { /* abgebrochen */ });
  }
  function remember(view, replace) {
    try { window.history[replace ? 'replaceState' : 'pushState']({ v: view }, '', window.location.pathname); if (!replace) state.depth++; } catch (err) { /* eingebettete Vorschau */ }
  }
  function show(view, scroll) {
    state.view = view;
    state.confirmDelete = false;
    state.buyErr = false;
    render();
    window.scrollTo(0, scroll || 0);
    if (me() && me().needsProfile && view.type !== 'legal' && !state.dialog) openProfile(true);
  }
  function open(view, from) {
    if (state.view.type === 'list' || state.view.type === 'welcome') state.scrollY = window.scrollY || 0;
    hush();
    remember(view);
    morph(from, function () { show(view); focusId('view-title'); }, view.type === 'event' ? function () { return app.querySelector('#evposter'); } : null);
  }
  function goList() {
    if (state.view.type === 'list' || state.view.type === 'welcome') { window.scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' }); return; }
    open({ type: 'list' });
  }
  function goBack() {
    if (state.depth > 0) window.history.back();
    else goList();
  }
  window.addEventListener('popstate', function (evt) {
    if (!DATA) return;
    var was = state.view, view = (evt.state && evt.state.v) || { type: 'list' };
    state.depth = Math.max(0, state.depth - 1);
    if (state.dialog && !state.dialog.locked) state.dialog = null;
    hush();
    morph(was.type === 'event' ? app.querySelector('#evposter') : null, function () { show(view, view.type === 'list' || view.type === 'welcome' ? state.scrollY : 0); }, function () {
      return was.type === 'event' ? app.querySelector('.card[data-pos="0"][data-id="' + was.id + '"]') : null;
    });
  });

  /* ---------- Aktionen mit Server ---------- */
  function needLogin(why) {
    if (me()) return false;
    openDialog({ type: 'auth', mode: 'register', why: why });
    return true;
  }
  function sendGoing(id, on) {
    var e = eventById(id);
    return api('/api/going', { eventId: id, on: on }).then(function (r) { e.going = r.going; setMe(r.me); });
  }
  /* „Ich gehe hin“ außerhalb des Stapels */
  function toggleIn(id) {
    var e = eventById(id);
    if (!e || needLogin()) return;
    if (isPicked(e)) { unpick(id); render(); return; }
    var on = !isGoing(e);
    sendGoing(id, on).then(function () { if (on) state.just = id; render(); }, fail);
  }
  /* Gemerktes nach dem Anmelden als Zusage an den Server schicken */
  function submitPicks() {
    var todo = state.picks.slice(), done = 0, left = 0, why = null;
    return todo.reduce(function (p, id) {
      return p.then(function () {
        return sendGoing(id, true).then(function () { done++; unpick(id); }, function (err) { left++; why = err; });
      });
    }, Promise.resolve()).then(function () { return { done: done, left: left, why: why }; });
  }
  function picksText(r) {
    if (!r.left) return t().signedVote(r.done);
    return r.why && r.why.code === 'adults_only' ? t().pickLeft(r.left) : errText(r.why);
  }
  function confirmPicks() {
    if (needLogin()) return;
    submitPicks().then(function (r) { render(); toast(picksText(r)); });
  }
  function sendReport(id, level) {
    api('/api/report', { eventId: id, level: level }).then(function (r) {
      var e = eventById(id);
      if (e && r.live) e.live = r.live;
      setMe(r.me);
      render();
      toast(t().liveThanks);
    }, fail);
  }
  function toggleReminder(id) {
    var e = eventById(id), on = !hasReminder(e);
    api('/api/reminder', { eventId: id, on: on }).then(function (r) {
      setMe(r.me);
      render();
      toast(on ? t().remSet : t().remUnset);
    }, fail);
  }
  function buy() {
    var L = t();
    if (needLogin()) return;
    if (!me().adult) { toast(L.err.adults_only); return; }
    var a = document.getElementById('buy-terms'), b = document.getElementById('buy-withdraw');
    if (!a || !b || !a.checked || !b.checked) {
      state.buyErr = true;
      document.getElementById('buy-err').textContent = L.errTerms;
      focusId(a && !a.checked ? 'buy-terms' : 'buy-withdraw');
      return;
    }
    var btn = document.getElementById('buy');
    btn.disabled = true;
    api('/api/checkout', { plan: state.pass, student: state.student, terms: true, withdrawal: true, lang: state.lang }).then(function (r) {
      window.location.href = r.url;
    }, function (err) { btn.disabled = false; fail(err); });
  }
  function billing() {
    api('/api/billing', { lang: state.lang }).then(function (r) { window.location.href = r.url; }, fail);
  }
  function waitForPremium(tries) {
    reload().then(function () {
      if (isPremium()) { render(); toast(t().paidOk); }
      else if (tries > 0) setTimeout(function () { waitForPremium(tries - 1); }, 2000);
      else { render(); toast(t().paidSlow); }
    }, function () { toast(t().paidSlow); });
  }

  /* ---------- Freunde: Aktionen ---------- */
  function friendCall(path, body, msg) {
    return api(path, body).then(function (r) {
      setSocial(r);
      render();
      if (msg) toast(typeof msg === 'function' ? msg(r) : msg);
      return r;
    }, function (err) { fail(err); throw err; });
  }
  function nameOf(id) { var p = personById(id); return p ? p.name : ''; }
  function friendAction(a, id) {
    var L = t();
    if (a === 'fr-add') return friendCall('/api/friends/request', { id: id }, function () { return relOf(id) === 'friend' ? L.frNowFriends(nameOf(id)) : L.frReqSent; });
    if (a === 'fr-accept') return friendCall('/api/friends/respond', { id: id, accept: true }, L.frNowFriends(nameOf(id)));
    if (a === 'fr-decline') return friendCall('/api/friends/respond', { id: id, accept: false }, L.frDeclined);
    if (a === 'fr-withdraw') return friendCall('/api/friends/remove', { id: id }, L.frWithdrawn);
    if (a === 'fr-remove') return friendCall('/api/friends/remove', { id: id }, L.frRemoved);
    if (a === 'fr-unblock') return friendCall('/api/friends/block', { id: id, on: false }, L.frUnblocked);
    if (a === 'fr-block-yes') return friendCall('/api/friends/block', { id: id, on: true }, L.frBlockedDone);
  }
  function runFriend(a, id) {
    var pr = friendAction(a, id);
    if (pr) pr.catch(function () { render(); });
  }
  function searchFriends(q) {
    var f = state.fr;
    f.q = q;
    f.short = q.trim().length < 2;
    if (f.short) { f.results = null; render(); focusId('fr-q'); return; }
    f.busy = true;
    render();
    api('/api/friends/search', { q: q }).then(function (r) {
      f.busy = false; f.results = r.results; render(); focusId('fr-q');
    }, function (err) { f.busy = false; render(); fail(err); });
  }
  function copyText(text, msg) {
    try {
      navigator.clipboard.writeText(text).then(function () { toast(msg); }, function () { toast(t().copyFail); });
    } catch (err) { toast(t().copyFail); }
  }
  function shareInvite() {
    var L = t(), text = L.frInviteText(me().name), url = inviteUrl();
    if (navigator.share) {
      navigator.share({ title: 'Nightstamp', text: text, url: url }).catch(function (err) {
        // Abbrechen ist kein Fehler; wenn Teilen gesperrt ist, kopieren wir den Text stattdessen.
        if (!err || err.name !== 'AbortError') copyText(text + ' ' + url, L.frInviteCopied);
      });
      return;
    }
    copyText(text + ' ' + url, L.frInviteCopied);
  }
  function openProfile(locked) {
    var m = me();
    openDialog({ type: 'profile', locked: !!locked, name: m.name || '', gender: m.gender || '', findable: m.findable });
  }
  /** Offene Einladung (Link mit ?add=CODE) nach der Anmeldung anbieten. */
  function checkInvite() {
    var code = pendingInvite();
    if (!code || !me() || me().needsProfile) return false;
    lsSet('ns_invite', null);
    if (code === me().code) { toast(t().inviteSelf); return true; }
    api('/api/friends/code', { code: code }).then(function (r) {
      if (r.person.rel === 'friend') { toast(t().frNowFriends(r.person.name)); return; }
      openDialog({ type: 'invite', person: r.person, code: code });
    }, function (err) { toast(err.code === 'own_code' ? t().inviteSelf : t().inviteBad); });
    return true;
  }

  /* ---------- KI-Chat ---------- */
  function askAi(text) {
    var a = state.ai, L = t();
    text = String(text || '').trim();
    if (!text || a.busy) return;
    a.msgs = a.msgs.filter(function (m) { return !m.err; });
    a.msgs.push({ role: 'user', content: text });
    var reply = { role: 'assistant', content: '' };
    // Der Server erwartet abwechselnd Frage und Antwort. Fragen ohne Antwort (nach einem Fehler) fallen weg.
    var history = [];
    a.msgs.forEach(function (m) {
      if (!m.content) return;
      if (history.length && history[history.length - 1].role === m.role) history.pop();
      history.push(m);
    });
    history = history.slice(-23);
    while (history.length && history[0].role !== 'user') history.shift();
    a.msgs.push(reply);
    a.busy = true;
    a.draft = '';
    renderLayer();
    focusId('chat-input');

    function bubble() { var box = document.getElementById('msgs'); return box ? box.lastElementChild : null; }
    function paint() {
      var el = bubble();
      if (el) { el.textContent = reply.content; el.classList.toggle('wait', !reply.content); el.parentNode.scrollTop = el.parentNode.scrollHeight; }
    }
    function finish(code) {
      a.busy = false;
      if (code) {
        if (reply.content) a.msgs.push({ role: 'assistant', content: L.err[code] || L.err.ai_error, err: true });
        else { reply.content = L.err[code] || L.err.ai_error; reply.err = true; }
      }
      if (state.dialog && state.dialog.type === 'chat') { var hadFocus = document.activeElement && document.activeElement.id === 'chat-input'; renderLayer(); if (hadFocus) focusId('chat-input'); }
    }

    fetch('/api/chat', {
      method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ consent: true, lang: state.lang, messages: history.map(function (m) { return { role: m.role, content: m.content }; }) })
    }).then(function (r) {
      if (!r.ok || !r.body) return r.json().catch(function () { return {}; }).then(function (j) { finish(j.error || 'ai_error'); });
      var reader = r.body.getReader(), dec = new TextDecoder(), buf = '', errCode = null;
      function pump() {
        return reader.read().then(function (x) {
          if (x.done) { finish(errCode || (reply.content ? null : 'ai_error')); return; }
          buf += dec.decode(x.value, { stream: true });
          var parts = buf.split('\n\n');
          buf = parts.pop();
          parts.forEach(function (p) {
            if (p.indexOf('data: ') !== 0) return;
            var msg;
            try { msg = JSON.parse(p.slice(6)); } catch (err) { return; }
            if (msg.t) { reply.content += msg.t; paint(); }
            if (msg.error) errCode = msg.error;
            if (msg.done && typeof msg.left === 'number') a.left = msg.left;
          });
          return pump();
        });
      }
      return pump();
    }).catch(function () { finish('offline'); });
  }
  function openChat(draft) {
    if (draft) state.ai.draft = draft;
    openDialog({ type: 'chat' });
  }

  /* ---------- Ereignisse ---------- */
  document.addEventListener('click', function (evt) {
    var el = evt.target.closest ? evt.target.closest('[data-action]') : null;
    if (!el) return;
    var a = el.getAttribute('data-action'), id = el.getAttribute('data-id'), L = t();
    if (a === 'lang') { state.lang = state.lang === 'de' ? 'en' : 'de'; lsSet('ns_lang', state.lang); hush(); render(); }
    else if (a === 'retry') { boot(); }
    else if (a === 'legal') { closeDialog(true, true); open({ type: 'legal', page: el.getAttribute('data-page') }); }
    else if (!DATA) { return; }
    else if (a === 'signup' || a === 'login') { openDialog({ type: 'auth', mode: a === 'login' ? 'login' : 'register' }); }
    else if (a === 'auth-mode') {
      var d0 = state.dialog;
      if (!d0 || d0.type !== 'auth' || d0.busy) return;
      keepAuthInput(d0);
      d0.mode = el.getAttribute('data-mode'); d0.error = '';
      renderLayer(); focusId(el.id);
    }
    else if (a === 'devconfirm') {
      var token = null;
      try { token = new URL(el.getAttribute('data-link'), window.location.href).searchParams.get('confirm'); } catch (err) { token = null; }
      closeDialog(true);
      if (token) confirmLogin(token).then(function (c) { return reload().then(function () { render(); afterConfirm(c); }); }).catch(fail);
    }
    else if (a === 'city') { if (STRIP) STRIP.to(el.getAttribute('data-city'), true); setCity(el.getAttribute('data-city')); }
    else if (a === 'day') { setDay(Number(el.getAttribute('data-off'))); }
    else if (a === 'music') { openDialog({ type: 'music' }); }
    else if (a === 'genre') { state.genre = el.getAttribute('data-genre'); state.from = 0; if (state.dialog) closeDialog(); refresh(1); focusId('music'); }
    else if (a === 'skip') { if (DECK) DECK.commit(-1); }
    else if (a === 'yes') { if (DECK) DECK.commit(1); }
    else if (a === 'undo') { undoSwipe(); }
    else if (a === 'again') {
      var here = fromEvents().map(function (x) { return x.id; });
      state.skips = state.skips.filter(function (x) { return here.indexOf(x) === -1; });
      refresh(-1);
    }
    else if (a === 'go') { toggleIn(id); }
    else if (a === 'confirm-picks') { confirmPicks(); }
    else if (a === 'nights') { open({ type: 'nights' }); }
    else if (a === 'clubs') { open({ type: 'clubs' }); }
    else if (a === 'report') { sendReport(id, el.getAttribute('data-level')); }
    else if (a === 'reminder') {
      if (needLogin()) return;
      if (!isPremium()) { openDialog({ type: 'upsell', feature: 'reminder' }); return; }
      toggleReminder(id);
    }
    else if (a === 'upsell') { openDialog({ type: 'upsell', feature: el.getAttribute('data-feature') }); }
    else if (a === 'to-premium') { closeDialog(true); open({ type: 'premium' }); }
    else if (a === 'event') { if (needLogin('event')) return; var card = el.closest('.card, .mini'); open({ type: 'event', id: id }, card); }
    else if (a === 'club') { open({ type: 'club', id: id }); }
    else if (a === 'premium') { open({ type: 'premium' }); }
    else if (a === 'discover') { goList(); }
    else if (a === 'account') { if (!needLogin()) open({ type: 'account' }); }
    else if (a === 'friends') { if (!needLogin()) open({ type: 'friends' }); }
    else if (a === 'games') { if (!needLogin()) { state.game = null; open({ type: 'games' }); } }
    else if (a === 'game-open') { state.game = null; open({ type: 'game', id: id }); }
    else if (a === 'game-next') { stepGame(1); }
    else if (a === 'game-back') { stepGame(-1); }
    else if (a === 'game-quit') { state.game = null; if (state.depth > 0) goBack(); else open({ type: 'games' }); }
    else if (a === 'game-again') { if (state.game) { dealGame(state.game); render(); window.scrollTo(0, 0); focusId('tap-0'); } }
    else if (a === 'game-addp') { if (state.gamePlayers.length < GAME_MAX_PLAYERS) { state.gamePlayers.push(''); render(); focusId('game-p-' + (state.gamePlayers.length - 1)); } }
    else if (a === 'game-delp') { state.gamePlayers.splice(+el.getAttribute('data-i'), 1); render(); focusId('game-addp') || focusId('game-p-0'); }
    else if (a === 'profile') { openProfile(false); }
    else if (a === 'back') { goBack(); }
    else if (a === 'close') { closeDialog(); }
    else if (a === 'pricing') { state.student = el.getAttribute('data-student') === '1'; render(); }
    else if (a === 'buy') { buy(); }
    else if (a === 'billing') { billing(); }
    else if (a === 'ai') { openChat(); }
    else if (a === 'ask-ai') { var ev = eventById(id); if (ev) openChat(L.askAiPrompt(ev.title, ev.venue.name)); }
    else if (a === 'ai-consent') { state.ai.consent = true; lsSet('ns_ai_consent', '1'); renderLayer(); focusId('chat-input'); }
    else if (a === 'ai-sugg') { askAi(el.getAttribute('data-text')); }
    else if (a === 'ai-clear') { if (!state.ai.busy) { state.ai.msgs = []; renderLayer(); focusId('chat-input'); } }
    else if (a === 'ai-revoke') {
      if (state.ai.busy) return;
      state.ai.consent = false; state.ai.msgs = []; state.ai.draft = ''; lsSet('ns_ai_consent', null);
      closeDialog(); toast(L.aiRevoked);
    }
    else if (a === 'fr-invite') { closeDialog(true); shareInvite(); }
    else if (a === 'fr-copycode') { copyText(me().code, L.frCodeCopied); }
    else if (a === 'fr-newcode') { friendCall('/api/profile', { newCode: true }, L.frNewCodeDone).catch(function () { /* Meldung kam schon */ }); }
    else if (a === 'fr-block') { var bp = personById(id); if (bp) openDialog({ type: 'block', person: bp }); }
    else if (a === 'fr-block-yes') { closeDialog(true); runFriend(a, id); }
    else if (a === 'invite-yes') {
      var code = state.dialog && state.dialog.code;
      closeDialog(true);
      friendCall('/api/friends/request', { id: id, code: code }, function () { return relOf(id) === 'friend' ? L.frNowFriends(nameOf(id)) : L.frReqSent; }).catch(function () { /* Meldung kam schon */ });
    }
    else if (a.indexOf('fr-') === 0) { el.disabled = true; runFriend(a, id); }
    else if (a === 'logout') {
      api('/api/auth/logout', {}).then(function () { return reload(); }).then(function () { leave(); toast(L.loggedOut); }, fail);
    }
    else if (a === 'delete') { state.confirmDelete = true; render(); focusId('del-yes'); }
    else if (a === 'delete-no') { state.confirmDelete = false; render(); focusId('del'); }
    else if (a === 'delete-yes') {
      api('/api/me/delete', {}).then(function () { return reload(); }).then(function () { leave(); toast(L.deleted); }, fail);
    }
    else if (a === 'copy') {
      var e = eventById(id);
      if (!e) return;
      var price = e.price === 0 ? L.free : (e.price ? L.from(fmtPrice(e.price)) : '');
      var text = 'Nightstamp: ' + e.title + ', ' + whenText(e) + ', ' + e.venue.name + ', ' + addr(e.venue) + (price ? ', ' + price : '') + ', ' + e.url;
      copyText(text, L.copied);
    }
  });

  function val(id) { var el = document.getElementById(id); return el ? el.value : ''; }
  function checked(id) { var el = document.getElementById(id); return !!(el && el.checked); }
  function radio(name) { var el = document.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : ''; }
  /** Eingaben merken, bevor der Dialog neu gezeichnet wird. */
  function keepAuthInput(d) {
    if (document.getElementById('auth-name')) { d.name = val('auth-name'); d.gender = radio('auth-gender'); d.birth = val('auth-birth'); d.findable = checked('auth-find'); d.privacy = checked('auth-privacy'); }
    d.email = val('auth-email').trim();
  }
  function checkProfile(d) {
    d.name = String(d.name || '').replace(/\s+/g, ' ').trim();
    d.errName = d.name.length < 2 || d.name.length > 24 || !/^[^\s\d.'’-]/.test(d.name);
    d.errGender = ['m', 'w', 'd'].indexOf(d.gender) === -1;
    return !d.errName && !d.errGender;
  }

  /* Nach Abmelden oder Löschen bleibt nichts Persönliches stehen */
  function leave() {
    state.confirmDelete = false;
    state.dialog = null;
    state.fr = { q: '', results: null, busy: false, short: false };
    state.game = null; state.gamePlayers = ['', '']; state.trail = []; state.skips = [];
    remember({ type: 'welcome' }, true);
    show({ type: 'welcome' });
  }

  document.addEventListener('submit', function (evt) {
    var f = evt.target;
    if (!f) return;
    if (f.id === 'chatForm') {
      evt.preventDefault();
      askAi(document.getElementById('chat-input').value);
      return;
    }
    if (f.id === 'gameForm') { evt.preventDefault(); startGame(); return; }
    if (f.id === 'friendForm') {
      evt.preventDefault();
      searchFriends(val('fr-q'));
      return;
    }
    if (f.id === 'profileForm') {
      evt.preventDefault();
      var p = state.dialog;
      p.name = val('prof-name'); p.gender = radio('prof-gender'); p.findable = checked('prof-find'); p.error = '';
      if (!checkProfile(p)) { renderLayer(); focusId(p.errName ? 'prof-name' : 'prof-g-m'); return; }
      p.busy = true;
      renderLayer();
      api('/api/profile', { name: p.name, gender: p.gender, findable: p.findable }).then(function (r) {
        setSocial(r);
        var wasLocked = p.locked;
        closeDialog(true, true);
        render();
        if (wasLocked) enter(true);
        else toast(t().profSaved);
      }, function (err) {
        p.busy = false;
        if (err.code === 'bad_name') p.errName = true; else if (err.code === 'bad_gender') p.errGender = true; else p.error = errText(err);
        renderLayer();
      });
      return;
    }
    if (f.id !== 'authForm') return;
    evt.preventDefault();
    var d = state.dialog, L = t(), reg = d.mode !== 'login';
    keepAuthInput(d);
    d.error = '';
    d.errEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email);
    var ok = !d.errEmail;
    if (reg) {
      ok = checkProfile(d) && ok;
      d.errBirth = !/^\d{4}-\d{2}-\d{2}$/.test(d.birth);
      d.errPrivacy = !d.privacy;
      ok = ok && !d.errBirth && !d.errPrivacy;
    }
    if (!ok) {
      renderLayer();
      focusId(d.errName ? 'auth-name' : (d.errGender ? 'auth-g-m' : (d.errEmail ? 'auth-email' : (d.errBirth ? 'auth-birth' : 'auth-privacy'))));
      return;
    }
    d.busy = true;
    renderLayer();
    var body = reg
      ? { mode: 'register', name: d.name, gender: d.gender, email: d.email, birthdate: d.birth, findable: d.findable, privacy: true, lang: state.lang }
      : { mode: 'login', email: d.email, lang: state.lang };
    api('/api/auth/start', body).then(function (r) {
      state.dialog = { type: 'sent', email: d.email, devLink: r.devLink || '', devNoAccount: !!r.devNoAccount };
      renderLayer();
      focusId('dlg-go') || focusId('dlg-close');
    }, function (err) {
      d.busy = false;
      if (err.code === 'too_young' || err.code === 'bad_birthdate') d.errBirth = L.err[err.code];
      else if (err.code === 'bad_email') d.errEmail = true;
      else if (err.code === 'bad_name') d.errName = true;
      else if (err.code === 'bad_gender') d.errGender = true;
      else d.error = errText(err);
      renderLayer();
      focusId(d.errName ? 'auth-name' : (d.errBirth ? 'auth-birth' : (d.errEmail ? 'auth-email' : 'auth-submit')));
    });
  });

  document.addEventListener('change', function (evt) {
    var el = evt.target;
    if (el.id === 'set-findable' || el.id === 'set-share') {
      var body = el.id === 'set-findable' ? { findable: el.checked } : { shareGoing: el.checked };
      friendCall('/api/profile', body, t().profSaved).then(function () { focusId(el.id); }, function () { render(); });
    }
    else if (el.name === 'pass') {
      state.pass = el.value;
      var p = passById(state.pass), b = document.getElementById('buy');
      if (b) b.textContent = t().buyPass(p.n, passPrice(p));
    }
  });
  document.addEventListener('input', function (evt) {
    if (evt.target.id === 'chat-input') state.ai.draft = evt.target.value;
    else if (evt.target.id === 'fr-q') state.fr.q = evt.target.value;
    else if (evt.target.id.indexOf('game-p-') === 0) {
      state.gamePlayers[+evt.target.getAttribute('data-i')] = evt.target.value;
      document.getElementById('game-err').textContent = state.game.err = '';
    }
  });
  document.addEventListener('keydown', function (evt) {
    if (evt.key === 'Escape' && state.dialog) { evt.preventDefault(); closeDialog(); return; }
    // Im Spiel blättern die Pfeiltasten: rechts die nächste Karte, links zurück
    if ((evt.key === 'ArrowRight' || evt.key === 'ArrowLeft') && GAME && !state.dialog && !evt.altKey && !evt.metaKey && !evt.ctrlKey) { evt.preventDefault(); stepGame(evt.key === 'ArrowRight' ? 1 : -1); return; }
    if ((evt.key === 'ArrowRight' || evt.key === 'ArrowLeft') && DECK && !state.dialog && !evt.altKey && !evt.metaKey && !evt.ctrlKey) {
      var at = document.activeElement, col = document.getElementById('deckcol'), inCol = col && col.contains(at);
      if (at && at !== document.body && !inCol && at.id !== 'view-title') return;
      evt.preventDefault();
      var onCard = at && at.classList.contains('tap');
      if (DECK.commit(evt.key === 'ArrowRight' ? 1 : -1) && onCard) focusId('tap-' + DECK.top());
    }
  });

  var sized = window.innerWidth;
  window.addEventListener('resize', function () {
    // Nur die Breite zählt: auf dem Handy ändert sich die Höhe schon beim Scrollen
    if (window.innerWidth === sized) return;
    sized = window.innerWidth;
    if (DECK) DECK.reset();
    if (GAME) GAME.reset();
    if (STRIP) STRIP.to(state.city, false);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (STRIP) STRIP.to(state.city, false); });

  // iOS Safari zeigt :active erst, wenn die Seite auf touchstart hört
  document.addEventListener('touchstart', function () {}, { passive: true });
  // Ein offenes Menü schließt, sobald man woanders hintippt
  document.addEventListener('pointerdown', function (evt) {
    app.querySelectorAll('details.more[open]').forEach(function (d) { if (!d.contains(evt.target)) d.open = false; });
  });

  /* ---------- Start ---------- */
  function confirmLogin(token) {
    return api('/api/auth/confirm', { token: token }).then(function (r) { return r.created ? 'new' : 'ok'; }, function (err) { return err; });
  }
  /* Angemeldet: Gemerktes zusagen, dann die Einladung oder der Willkommensgruß */
  function enter(isNew) {
    var had = state.picks.length;
    return (had ? submitPicks() : Promise.resolve(null)).then(function (r) {
      if (had) render();
      if (!checkInvite() && isNew) openDialog({ type: 'welcome' });
      if (r) toast(picksText(r));
      else if (!isNew) toast(t().signedIn);
    });
  }
  function afterConfirm(confirmed) {
    if ((confirmed === 'ok' || confirmed === 'new') && me()) {
      if (me().needsProfile) { openProfile(true); return; }
      enter(confirmed === 'new');
    } else if (confirmed) fail(confirmed);
  }
  function boot() {
    var q = new URLSearchParams(window.location.search);
    var token = q.get('confirm'), paid = q.get('paid'), add = q.get('add');
    if (add) lsSet('ns_invite', JSON.stringify({ code: add.slice(0, 12), at: Date.now() }));
    if (token || paid || add) window.history.replaceState(null, '', window.location.pathname);
    state.loadError = false;

    (token ? confirmLogin(token) : Promise.resolve(null)).then(function (confirmed) {
      return reload().then(function () {
        render();
        remember(state.view, true);
        if (confirmed) afterConfirm(confirmed);
        else if (me() && me().needsProfile) openProfile(true);
        else checkInvite();
        maybeNudge();
        if (paid === '1') { open({ type: 'premium' }); toast(t().paidWait); waitForPremium(8); }
        else if (paid === '0') { open({ type: 'premium' }); toast(t().paidCancel); }
      });
    }).catch(function () { state.loadError = true; render(); });
  }

  render();
  boot();
})();
