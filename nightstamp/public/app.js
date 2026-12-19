/* Nightstamp – Oberfläche. Aufbau und Aussehen folgen der Vorschau; die Daten kommen vom Server. */
(function () {
  'use strict';

  /* ---------- Icons ---------- */
  var ICON = {
    search: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4.2-4.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 2.8l2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17.1l-5.6 2.9 1.1-6.2L2.9 9.4l6.3-.9z" fill="currentColor"/></svg>',
    person: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    ext: '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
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
      note: function (d) { return 'Eventdaten Stand ' + d + ' · ohne Gewähr · ab 16'; },
      q1: 'Was geht', q2: 'in', q3: '?',
      whenLabel: 'Zeitraum', cityLabel: 'Stadt', langLabel: 'Sprache', nav: 'Hauptmenü',
      when: { today: 'heute', tomorrow: 'morgen', weekend: 'am Wochenende', all: 'demnächst' },
      hint: 'Echte Clubs und Termine aus öffentlichen Veranstaltungskalendern. Die Quelle steht bei jedem Event. Prüfe Zeit und Tickets vor dem Losgehen beim Veranstalter.',
      genreLabel: 'Musikrichtung', all: 'Alle',
      genres: { techno: 'Techno', rave: 'Rave', dnb: 'Drum & Bass', hiphop: 'HipHop', house: 'House', latin: 'Latin', rock: 'Rock', pop: 'Pop & Indie', party: 'Party', festival: 'Festival', student: 'Studentenparty' },
      events: 'Events', clubs: 'Clubs', premium: 'Premium', discover: 'Entdecken', signin: 'Anmelden', account: 'Konto',
      today: 'Heute', tomorrow: 'Morgen', noTime: 'offen',
      go: 'Ich gehe hin', gone: 'Bin dabei',
      going: function (n) { return n === 0 ? 'Noch keine Zusagen' : n === 1 ? '1 geht hin' : n + ' gehen hin'; },
      ticketsFrom: function (p) { return 'Tickets ab ' + p + ' €'; },
      from: function (p) { return 'ab ' + p + ' €'; },
      free: 'Eintritt frei', infoTickets: 'Infos & Tickets', priceUnknown: 'Preis beim Veranstalter',
      emptyEvents: function (c) { return 'Dazu ist in ' + c + ' gerade nichts eingetragen.'; },
      emptyClubs: function (c) { return 'Dazu ist in ' + c + ' kein Club eingetragen.'; },
      showAllDates: 'Alle Termine zeigen', showAll: 'Alle Musikrichtungen zeigen',
      back: 'Zurück zur Liste',
      fWhen: 'Wann', fWhere: 'Wo', fMusic: 'Musik', fEntry: 'Einlass', fSource: 'Quelle',
      fAddress: 'Adresse', fWeb: 'Website', fProgram: 'Programm',
      fromTime: function (t) { return 'ab ' + t; }, timeOpen: 'Uhrzeit beim Veranstalter',
      age: function (a) { return a ? 'ab ' + a + ' Jahren' : 'Mindestalter beim Veranstalter erfragen. Ausweis mitnehmen.'; },
      buyNote: 'Du kaufst direkt beim Veranstalter. Nightstamp verkauft keine Tickets und verlangt keinen Aufschlag.',
      sourceLine: function (s, d) { return 'Quelle: ' + s + ' · Stand ' + d; },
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
      signedIn: 'Angemeldet.', signedVote: 'Angemeldet. Deine Zusage zählt.',
      welcomeTitle: function (n) { return 'Du bist dabei, ' + n + '!'; },
      welcomeText: 'Tipp: Lade gleich deine Leute ein. Sobald jemand annimmt, seht ihr gegenseitig, wo ihr hingeht.',
      welcomeGo: 'Events ansehen',
      profTitle: 'Dein Profil', profNeedTitle: 'Fast fertig', profNeedText: 'Wie sollen dich deine Freunde sehen? Andere sehen nur Name und Geschlecht.',
      profSave: 'Speichern', profEdit: 'Profil bearbeiten', profSaved: 'Gespeichert.',
      accTitle: 'Dein Konto', accConfirmed: function (e) { return e + ', bestätigt'; },
      accPrivate: function (e) { return 'E-Mail ' + e + ' (siehst nur du)'; },
      plan: 'Dein Plan', planFree: 'Kostenlos',
      planNames: { week: 'Wochenpass', month: 'Monatsabo', year: 'Jahresabo' },
      planUntil: function (n, d, renews) { return 'Premium, ' + n + '. ' + (renews ? 'Verlängert sich am ' + d + '.' : 'Läuft bis ' + d + ' und endet dann von selbst.'); },
      manage: 'Abo und Rechnungen verwalten',
      myGoing: 'Deine Zusagen', myNone: 'Noch keine Zusagen. Tippe bei einem Event auf „Ich gehe hin“.',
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
      frAdd: 'Anfrage senden', frSentState: 'Angefragt', frAccept: 'Annehmen', frDecline: 'Ablehnen', frIsFriend: 'Befreundet',
      frWithdraw: 'Zurückziehen', frRemove: 'Entfernen', frBlock: 'Blockieren', frUnblock: 'Freigeben', frMore: 'Mehr',
      frRequests: 'Anfragen an dich', frOutgoing: 'Von dir angefragt', frList: 'Deine Freunde', frBlocked: 'Blockiert',
      frNone: 'Noch keine Freunde. Schick deinen Einladungslink: Sobald jemand annimmt, seht ihr gegenseitig, wo ihr hingeht.',
      frPlans: 'Wo deine Freunde hingehen', frPlansNone: 'Deine Freunde haben gerade nichts zugesagt. Sei die erste Person und setz deinen Stempel.',
      frNext: function (title, day) { return 'geht zu ' + title + ' · ' + day; }, frNoPlan: 'gerade keine Zusage',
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
      gameTap: 'Tipp auf die Karte für die nächste.',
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
      heroTitle: 'Wo gehst du heute hin – und wer kommt mit?',
      heroLead: 'Nightstamp zeigt dir echte Clubnächte und Konzerte in deiner Stadt. Setz deinen Stempel, wenn du hingehst, und sieh sofort, welche Freunde auch dort sind.',
      heroCta: 'Kostenlos Konto erstellen', heroLogin: 'Ich habe schon ein Konto',
      heroFine: 'Ab 16 · kein Passwort · keine Werbung, kein Tracking',
      statEvents: 'Events demnächst', statClubs: 'Clubs', statCities: 'Städte', statMembers: 'Leute dabei',
      teaserTitle: 'Demnächst auf Nightstamp',
      teaserMore: function (n) { return 'Noch ' + n + ' weitere Events, dazu Clubs, Live-Andrang und deine Freunde. Mit Konto siehst du alles.'; },
      howTitle: 'So funktioniert’s',
      how: [
        ['Konto in einer Minute', 'Name, Geschlecht, E-Mail. Kein Passwort: Du meldest dich per Link an.'],
        ['Stempel setzen', 'Tipp bei einem Event auf „Ich gehe hin“. Fertig.'],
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
      finalCta: 'Bereit fürs Wochenende?',
      landingInvite: 'Du wurdest zu Nightstamp eingeladen. Erstell dein Konto, danach nimmst du die Einladung mit einem Tipp an.',
      aiBtn: 'KI fragen', aiTitle: 'Ausgeh-Assistent', aiTag: 'KI · kann sich irren',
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
      note: function (d) { return 'Event data as of ' + d + ' · no guarantee · 16+'; },
      q1: 'What’s on', q2: 'in', q3: '?',
      whenLabel: 'Time span', cityLabel: 'City', langLabel: 'Language', nav: 'Main menu',
      when: { today: 'today', tomorrow: 'tomorrow', weekend: 'this weekend', all: 'soon' },
      hint: 'Real clubs and dates from public event calendars. Every event names its source. Check time and tickets with the organiser before you head out.',
      genreLabel: 'Music', all: 'All',
      genres: { techno: 'Techno', rave: 'Rave', dnb: 'Drum & bass', hiphop: 'Hip hop', house: 'House', latin: 'Latin', rock: 'Rock', pop: 'Pop & indie', party: 'Party', festival: 'Festival', student: 'Student party' },
      events: 'Events', clubs: 'Clubs', premium: 'Premium', discover: 'Discover', signin: 'Sign in', account: 'Account',
      today: 'Today', tomorrow: 'Tomorrow', noTime: 'tba',
      go: 'I’m going', gone: 'I’m in',
      going: function (n) { return n === 0 ? 'Nobody yet' : n + ' going'; },
      ticketsFrom: function (p) { return 'Tickets from €' + p; },
      from: function (p) { return 'from €' + p; },
      free: 'Free entry', infoTickets: 'Info & tickets', priceUnknown: 'Price from the organiser',
      emptyEvents: function (c) { return 'Nothing is listed for that in ' + c + ' right now.'; },
      emptyClubs: function (c) { return 'No club is listed for that in ' + c + '.'; },
      showAllDates: 'Show all dates', showAll: 'Show all music',
      back: 'Back to the list',
      fWhen: 'When', fWhere: 'Where', fMusic: 'Music', fEntry: 'Admission', fSource: 'Source',
      fAddress: 'Address', fWeb: 'Website', fProgram: 'Programme',
      fromTime: function (t) { return 'from ' + t; }, timeOpen: 'time from the organiser',
      age: function (a) { return a ? a + ' and over' : 'Ask the organiser about the minimum age. Bring ID.'; },
      buyNote: 'You buy straight from the organiser. Nightstamp sells no tickets and adds no fee.',
      sourceLine: function (s, d) { return 'Source: ' + s + ' · as of ' + d; },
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
      signedIn: 'Signed in.', signedVote: 'Signed in. Your vote counts.',
      welcomeTitle: function (n) { return 'You’re in, ' + n + '!'; },
      welcomeText: 'Tip: invite your people right away. As soon as someone accepts, you see where each other is going.',
      welcomeGo: 'See events',
      profTitle: 'Your profile', profNeedTitle: 'Almost done', profNeedText: 'How should your friends see you? Others only see your name and gender.',
      profSave: 'Save', profEdit: 'Edit profile', profSaved: 'Saved.',
      accTitle: 'Your account', accConfirmed: function (e) { return e + ', confirmed'; },
      accPrivate: function (e) { return 'Email ' + e + ' (only you see it)'; },
      plan: 'Your plan', planFree: 'Free',
      planNames: { week: 'Week pass', month: 'Monthly', year: 'Yearly' },
      planUntil: function (n, d, renews) { return 'Premium, ' + n + '. ' + (renews ? 'Renews on ' + d + '.' : 'Runs until ' + d + ' and then ends by itself.'); },
      manage: 'Manage subscription and invoices',
      myGoing: 'Events you’re going to', myNone: 'Nothing yet. Tap “I’m going” on an event.',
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
      frAdd: 'Send request', frSentState: 'Requested', frAccept: 'Accept', frDecline: 'Decline', frIsFriend: 'Friends',
      frWithdraw: 'Withdraw', frRemove: 'Remove', frBlock: 'Block', frUnblock: 'Unblock', frMore: 'More',
      frRequests: 'Requests for you', frOutgoing: 'Requested by you', frList: 'Your friends', frBlocked: 'Blocked',
      frNone: 'No friends yet. Send your invite link: as soon as someone accepts, you see where each other is going.',
      frPlans: 'Where your friends are going', frPlansNone: 'Your friends haven’t picked anything yet. Be the first and set your stamp.',
      frNext: function (title, day) { return 'going to ' + title + ' · ' + day; }, frNoPlan: 'no plans right now',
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
      gameTap: 'Tap the card for the next one.',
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
      heroTitle: 'Where are you going tonight – and who’s coming?',
      heroLead: 'Nightstamp shows you real club nights and gigs in your city. Set your stamp when you’re going and see right away which friends will be there too.',
      heroCta: 'Create a free account', heroLogin: 'I already have an account',
      heroFine: '16+ · no password · no ads, no tracking',
      statEvents: 'upcoming events', statClubs: 'clubs', statCities: 'cities', statMembers: 'people in',
      teaserTitle: 'Coming up on Nightstamp',
      teaserMore: function (n) { return n + ' more events, plus clubs, live crowd levels and your friends. With an account you see everything.'; },
      howTitle: 'How it works',
      how: [
        ['Account in a minute', 'Name, gender, email. No password: you sign in by link.'],
        ['Set your stamp', 'Tap “I’m going” on an event. Done.'],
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
      finalCta: 'Ready for the weekend?',
      landingInvite: 'You’ve been invited to Nightstamp. Create your account, then accept the invitation with one tap.',
      aiBtn: 'Ask AI', aiTitle: 'Going-out assistant', aiTag: 'AI · can be wrong',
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

  /* ---------- Speicher im Browser (nur Sprache, KI-Einwilligung, offene Einladung) ---------- */
  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (err) { return null; } }
  function lsSet(k, v) { try { if (v === null) window.localStorage.removeItem(k); else window.localStorage.setItem(k, v); } catch (err) { /* privater Modus */ } }
  function ssGet(k) { try { return window.sessionStorage.getItem(k); } catch (err) { return null; } }
  function ssSet(k, v) { try { if (v === null) window.sessionStorage.removeItem(k); else window.sessionStorage.setItem(k, v); } catch (err) { /* privater Modus */ } }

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
    city: 'graz', when: 'today', genre: 'all', tab: 'events',
    view: { type: 'list' }, just: null, scrollY: 0,
    dialog: null, returnFocus: null,
    fr: { q: '', results: null, busy: false, short: false },
    game: null,
    gamePlayers: ['', ''],
    pass: 'week', student: false, confirmDelete: false, buyErr: false,
    ai: { consent: lsGet('ns_ai_consent') === '1', msgs: [], busy: false, left: null, draft: '' },
    loadError: false
  };

  function t() { return T[state.lang]; }
  function me() { return DATA && DATA.me; }
  function isPremium() { return !!(me() && me().premium); }
  function locale() { return state.lang === 'de' ? 'de-AT' : 'en-GB'; }
  function fmtDate(iso, opts) { return new Intl.DateTimeFormat(locale(), Object.assign({ timeZone: 'UTC' }, opts)).format(new Date(iso + 'T12:00:00Z')); }
  function fmtDay(iso) { return fmtDate(iso, { weekday: 'short', day: 'numeric', month: 'short' }); }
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
  function avatar(p, size) {
    var h = 0, id = String(p.id || p.name || '');
    for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
    return '<span class="av' + (size ? ' ' + size : '') + '" style="--av:var(' + AV[h % AV.length] + ')" aria-hidden="true">' + esc(initials(p.name)) + '</span>';
  }
  function meAsPerson() { var m = me(); return { id: m.code, name: m.name, gender: m.gender }; }
  function friendLine(e) {
    var fs = friendsAt(e);
    if (!fs.length) return '';
    var names = fs.slice(0, fs.length > 3 ? 2 : 3).map(function (f) { return f.name; });
    return '<p class="fline"><span class="fstack">' + fs.slice(0, 3).map(function (f) { return avatar(f, 'sm'); }).join('') + '</span>' +
      esc(t().fGoing(names, fs.length - names.length)) + '</p>';
  }
  function pendingInvite() {
    try { var x = JSON.parse(lsGet('ns_invite') || 'null'); return x && Date.now() - x.at < 14 * 86400000 ? x.code : null; } catch (err) { return null; }
  }
  function inviteUrl() { return window.location.origin + '/?add=' + encodeURIComponent(me().code); }

  function inWhen(off, when) {
    if (when === 'today') return off === 0;
    if (when === 'tomorrow') return off === 1;
    if (when === 'weekend') {
      var dow = new Date(DATA.today + 'T12:00:00Z').getUTCDay();
      if (dow === 0) return off === 0;
      return off >= Math.max(0, 5 - dow) && off <= 7 - dow;
    }
    return true;
  }
  function cityClubs(cityId) { return DATA.venues.filter(function (v) { return v.city === cityId; }); }
  function clubLocked(v) { return !isPremium() && cityClubs(v.city).slice(0, FREE_CLUBS).indexOf(v) === -1; }
  function filteredEvents() {
    return EVENTS.filter(function (e) {
      return e.city === state.city && inWhen(e.off, state.when) && (state.genre === 'all' || e.genre === state.genre);
    });
  }
  function filteredClubs() {
    return cityClubs(state.city).filter(function (v) { return state.genre === 'all' || v.genres.indexOf(state.genre) !== -1; });
  }
  function cityGenres() {
    var have = {};
    cityClubs(state.city).forEach(function (v) { v.genres.forEach(function (g) { have[g] = 1; }); });
    EVENTS.forEach(function (e) { if (e.city === state.city) have[e.genre] = 1; });
    return GENRE_ORDER.filter(function (g) { return have[g]; });
  }
  function pickDefaultWhen() {
    var has = function (w) { return EVENTS.some(function (e) { return e.city === state.city && inWhen(e.off, w); }); };
    state.when = has('today') ? 'today' : (has('weekend') ? 'weekend' : 'all');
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
    var on = isGoing(e);
    return '<button type="button" class="stampbtn' + (state.just === e.id && on ? ' just' : '') + '" id="go-' + esc(e.id) + '" data-action="go" data-id="' + esc(e.id) + '" aria-pressed="' + on + '">' +
      esc(on ? t().gone : t().go) + '</button>';
  }
  function genreChip(g) { return '<span class="chip" style="--g:var(--g-' + g + ')"><i></i>' + esc(t().genres[g] || g) + '</span>'; }
  function priceLabel(e) {
    var L = t();
    return e.price === 0 ? L.free : (e.price ? L.ticketsFrom(e.price) : L.infoTickets);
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
    var d = dayLabel(e);
    return '<article class="row" style="--g:var(--g-' + e.genre + ')">' +
      '<div class="time">' + esc(e.time || t().noTime) + '</div>' +
      '<div class="body">' +
        '<h3><button type="button" class="linkbtn" id="' + prefix + 'ev-' + esc(e.id) + '" data-action="event" data-id="' + esc(e.id) + '">' + esc(e.title) + '</button></h3>' +
        '<p class="where">' + esc(withDate ? (d.rel ? d.rel + ', ' : '') + d.date + ', ' + e.venue.name : e.venue.name) + '</p>' +
        '<p class="meta">' + genreChip(e.genre) + ticketBit(e) + liveBit(e, prefix) + '</p>' +
        friendLine(e) +
      '</div>' +
      '<div class="go">' + stampBtn(e) + '<span class="count">' + esc(t().going(e.going)) + '</span></div>' +
    '</article>';
  }
  function emptyBlock(text) {
    var L = t(), h = '<div class="empty"><p>' + esc(text) + '</p><div class="acts">';
    if (state.tab === 'events' && state.when !== 'all') h += '<button type="button" class="primary" id="e-all-dates" data-action="alldates">' + esc(L.showAllDates) + '</button>';
    if (state.genre !== 'all') h += '<button type="button" class="ghost" id="e-all" data-action="genre" data-genre="all">' + esc(L.showAll) + '</button>';
    return h + '</div></div>';
  }

  /* ---------- Ansichten ---------- */
  function viewList() {
    var L = t(), c = city(state.city), cityName = c[state.lang];
    var evs = filteredEvents(), clubs = filteredClubs();
    var h = '';

    h += '<h1 class="question"><span>' + esc(L.q1) + '</span> ' +
      '<span class="pickwrap"><select class="pick" id="when" aria-label="' + esc(L.whenLabel) + '">';
    ['today', 'tomorrow', 'weekend', 'all'].forEach(function (w) {
      h += '<option value="' + w + '"' + (state.when === w ? ' selected' : '') + '>' + esc(L.when[w]) + '</option>';
    });
    h += '</select></span> <span>' + esc(L.q2) + '</span> ' +
      '<span class="pickwrap"><select class="pick" id="city" aria-label="' + esc(L.cityLabel) + '">';
    DATA.cities.forEach(function (x) {
      h += '<option value="' + x.id + '"' + (state.city === x.id ? ' selected' : '') + '>' + esc(x[state.lang]) + '</option>';
    });
    h += '</select></span><span>' + esc(L.q3) + '</span><span class="measure" aria-hidden="true"></span></h1>';
    h += '<p class="hint">' + esc(L.hint) + '</p>';

    h += '<div class="genres" role="group" aria-label="' + esc(L.genreLabel) + '">';
    h += '<button type="button" class="gchip" id="g-all" data-action="genre" data-genre="all" aria-pressed="' + (state.genre === 'all') + '">' + esc(L.all) + '</button>';
    cityGenres().forEach(function (g) {
      h += '<button type="button" class="gchip" id="g-' + g + '" style="--g:var(--g-' + g + ')" data-action="genre" data-genre="' + g + '" aria-pressed="' + (state.genre === g) + '"><i></i>' + esc(L.genres[g]) + '</button>';
    });
    h += '</div>';

    h += '<div class="tabs">' +
      '<button type="button" class="tab" id="tab-events" data-action="tab" data-tab="events" aria-pressed="' + (state.tab === 'events') + '">' + esc(L.events) + '<span class="n">' + evs.length + '</span></button>' +
      '<button type="button" class="tab" id="tab-clubs" data-action="tab" data-tab="clubs" aria-pressed="' + (state.tab === 'clubs') + '">' + esc(L.clubs) + '<span class="n">' + clubs.length + '</span></button>' +
    '</div>';

    if (state.tab === 'events') {
      if (!evs.length) {
        h += emptyBlock(L.emptyEvents(cityName));
      } else {
        var last = -1;
        evs.forEach(function (e) {
          if (e.off !== last) {
            var d = dayLabel(e);
            h += '<h2 class="day">' + (d.rel ? '<b>' + esc(d.rel) + '</b>' : '') + esc(d.date) + '</h2>';
            last = e.off;
          }
          h += eventRow(e, false, 'l');
        });
      }
    } else if (!clubs.length) {
      h += emptyBlock(L.emptyClubs(cityName));
    } else {
      var open = clubs.filter(function (v) { return !clubLocked(v); });
      var shut = clubs.filter(clubLocked);
      open.forEach(function (v) {
        var n = EVENTS.filter(function (e) { return e.venue.id === v.id; }).length;
        h += '<article class="club">' +
          '<h3><button type="button" class="linkbtn" id="cl-' + v.id + '" data-action="club" data-id="' + v.id + '">' + esc(v.name) + '</button></h3>' +
          '<p class="where">' + esc(addr(v)) + '</p>' +
          '<p class="meta">' + v.genres.map(genreChip).join('') + (n ? '<span class="count">' + n + ' ' + esc(L.events) + '</span>' : '') + '</p>' +
        '</article>';
      });
      if (shut.length) {
        var gs = [];
        shut.forEach(function (v) { v.genres.forEach(function (g) { if (gs.indexOf(g) === -1) gs.push(g); }); });
        h += '<div class="locked">' + ICON.lock + '<div><p><b>' + esc(L.moreClubs(shut.length, cityName)) + '</b></p>' +
          '<p class="meta">' + gs.map(genreChip).join('') + '</p>' +
          '<p class="fine">' + esc(L.moreClubsText) + '</p>' +
          '<button type="button" class="primary hot" id="clubs-premium" data-action="premium">' + ICON.star + esc(L.allClubsBtn) + '</button></div></div>';
      }
    }
    return h;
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
      h += '<button type="button" class="primary hot" id="live-premium" data-action="premium">' + ICON.star + esc(L.seePremium) + '</button>';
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
    var L = t(), on = isPremium() && hasReminder(e);
    var h = '<button type="button" class="back" id="back" data-action="back">' + esc(L.back) + '</button>';
    h += '<article style="--g:var(--g-' + e.genre + ')">';
    h += '<h1 class="title" id="view-title" tabindex="-1">' + esc(e.title) + '</h1>';
    h += '<p class="lede">' + esc(whenText(e) + ', ' + e.venue.name) + '</p>';

    h += '<div class="buy"><div class="buytop"><div>' +
      '<span class="bigprice">' + esc(e.price === 0 ? L.free : (e.price ? L.from(e.price) : L.priceUnknown)) + '</span>' +
      '<span class="fine">' + esc(L.buyNote) + '</span></div>' +
      '<a class="primary hot" id="tk-main" href="' + esc(safeUrl(e.url)) + '" target="_blank" rel="noopener noreferrer">' + esc(L.infoTickets) + ICON.ext + '</a></div>' +
      '<div class="acts"><button type="button" class="ghost" id="reminder" data-action="reminder" data-id="' + esc(e.id) + '" aria-pressed="' + on + '">' + ICON.bell + esc(on ? L.remOn : L.remOff) + (isPremium() ? '' : ICON.lock) + '</button></div>' +
      '</div>';

    h += '<div class="gobox">' + stampBtn(e) + '<span class="count">' + esc(L.going(e.going)) + '</span><p class="fine">' + esc(L.voteRule) + '</p></div>';
    var fs = friendsAt(e);
    if (fs.length) {
      h += '<section class="fgoing"><h2>' + esc(L.fGoingHead) + '</h2><ul class="plist">' + fs.map(function (f) {
        return '<li>' + avatar(f, 'sm') + '<b>' + esc(f.name) + '</b><span class="gender">' + esc(genderName(f.gender)) + '</span></li>';
      }).join('') + '</ul></section>';
    }
    h += liveBox(e);
    h += '<dl class="facts top-rule">' +
      '<div><dt>' + esc(L.fWhen) + '</dt><dd>' + esc(whenText(e)) + '</dd></div>' +
      '<div><dt>' + esc(L.fWhere) + '</dt><dd>' +
        '<button type="button" class="linkbtn" id="to-club" data-action="club" data-id="' + e.venue.id + '">' + esc(e.venue.name) + '</button>' +
        '<span class="fine">' + esc(addr(e.venue)) + '</span></dd></div>' +
      '<div><dt>' + esc(L.fMusic) + '</dt><dd>' + genreChip(e.genre) + '</dd></div>' +
      '<div><dt>' + esc(L.fEntry) + '</dt><dd>' + esc(L.age(e.age)) + '</dd></div>' +
      '<div><dt>' + esc(L.fSource) + '</dt><dd>' + esc(e.source) + '<span class="fine">' + esc(L.sourceLine(e.source, fmtStand()).split(' · ')[1]) + '</span></dd></div>' +
    '</dl>';
    h += '<div class="acts"><button type="button" class="ghost" id="copy" data-action="copy" data-id="' + esc(e.id) + '">' + esc(L.copy) + '</button>' +
      (DATA.features.ai ? '<button type="button" class="ghost" id="ask-ai" data-action="ask-ai" data-id="' + esc(e.id) + '">' + ICON.spark + esc(L.askAi) + '</button>' : '') + '</div>';
    h += '</article>';
    return h;
  }

  function viewClub(v) {
    var L = t(), locked = clubLocked(v);
    var next = EVENTS.filter(function (e) { return e.venue.id === v.id; }).slice(0, 8);
    var h = '<button type="button" class="back" id="back" data-action="back">' + esc(L.back) + '</button>';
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
        '<button type="button" class="primary hot" id="club-premium" data-action="premium">' + ICON.star + esc(L.seePremium) + '</button></div></div>';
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
    var mine = EVENTS.filter(isGoing);
    var rems = EVENTS.filter(hasReminder);
    var h = '<h1 class="title" id="view-title" tabindex="-1">' + esc(L.accTitle) + '</h1>';
    h += '<div class="mecard">' + avatar(meAsPerson(), 'lg') + '<div class="pbody"><b>' + esc(m.name) + '</b><span class="gender">' + esc(genderName(m.gender)) + '</span>' +
      '<span class="fine">' + esc(L.accPrivate(m.email)) + '</span></div></div>';
    h += '<div class="acts"><button type="button" class="ghost" id="acc-profile" data-action="profile">' + esc(L.profEdit) + '</button>' +
      '<button type="button" class="ghost" id="acc-friends" data-action="friends">' + ICON.users + esc(L.friends) + '</button></div>';
    h += '<h2 class="sub">' + esc(L.plan) + '</h2>';
    if (isPremium()) h += '<p>' + esc(L.planUntil(L.planNames[m.premium.plan] || m.premium.plan, fmtTs(m.premium.until), m.premium.renews)) + '</p>';
    else h += '<p>' + esc(L.planFree) + '</p>';
    h += '<div class="acts">';
    if (!isPremium()) h += '<button type="button" class="primary hot" id="acc-premium" data-action="premium">' + ICON.star + esc(L.seePremium) + '</button>';
    if (m.billing) h += '<button type="button" class="ghost" id="manage" data-action="billing">' + esc(L.manage) + ICON.ext + '</button>';
    h += '</div>';
    h += '<h2 class="sub">' + esc(L.myGoing) + '</h2>';
    if (!mine.length) h += '<p class="fine">' + esc(L.myNone) + '</p>';
    else h += '<div style="margin-top:.6rem">' + mine.map(function (e) { return eventRow(e, true, 'a'); }).join('') + '</div>';
    if (rems.length) {
      h += '<h2 class="sub">' + esc(L.myReminders) + '</h2><div style="margin-top:.6rem">' + rems.map(function (e) { return eventRow(e, true, 'm'); }).join('') + '</div>';
    }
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
    if (r === 'in') return '<button type="button" class="primary hot slim" id="' + x + '-ok" data-action="fr-accept" data-id="' + id + '">' + esc(L.frAccept) + '</button>';
    if (r === 'blocked') return '<button type="button" class="ghost slim" id="' + x + '-ub" data-action="fr-unblock" data-id="' + id + '">' + esc(L.frUnblock) + '</button>';
    return '<button type="button" class="primary slim" id="' + x + '-add" data-action="fr-add" data-id="' + id + '">' + ICON.plus + esc(L.frAdd) + '</button>';
  }
  function personRow(p, sub, acts) {
    return '<li class="person">' + avatar(p) + '<div class="pbody"><b>' + esc(p.name) + '</b><span class="gender">' + esc(genderName(p.gender)) + '</span>' + (sub || '') + '</div>' +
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
        return '<button type="button" class="linkbtn plan" id="fp-' + esc(f.id) + '" data-action="event" data-id="' + esc(e.id) + '">' + esc(L.frNext(e.title, d.rel || d.date)) + '</button>';
      }
    }
    return '<span class="fine">' + esc(L.frNoPlan) + '</span>';
  }

  function viewFriends() {
    var L = t(), m = me(), s = social(), f = state.fr, h = '';
    h += '<h1 class="title" id="view-title" tabindex="-1">' + esc(L.friends) + '</h1><p class="lede">' + esc(L.frLead) + '</p>';

    h += '<div class="mecard">' + avatar(meAsPerson(), 'lg') + '<div class="pbody"><b>' + esc(m.name) + '</b><span class="gender">' + esc(genderName(m.gender)) + '</span>' +
      '<span class="fine">' + esc(L.frCodeLabel) + ': <span class="code">' + esc(m.code) + '</span></span></div></div>';
    h += '<div class="acts"><button type="button" class="primary hot" id="fr-invite" data-action="fr-invite">' + ICON.share + esc(L.frInvite) + '</button>' +
      '<button type="button" class="ghost" id="fr-copycode" data-action="fr-copycode">' + esc(L.frCopyCode) + '</button></div>';

    if (s.incoming.length) {
      h += '<h2 class="sub">' + esc(L.frRequests) + ' <span class="n">' + s.incoming.length + '</span></h2><ul class="people">';
      s.incoming.forEach(function (p) {
        var id = esc(p.id);
        h += personRow(p, '', '<button type="button" class="primary hot slim" id="in-ok-' + id + '" data-action="fr-accept" data-id="' + id + '">' + esc(L.frAccept) + '</button>' +
          '<button type="button" class="ghost slim" id="in-no-' + id + '" data-action="fr-decline" data-id="' + id + '">' + esc(L.frDecline) + '</button>' +
          '<button type="button" class="linkbtn tiny" id="in-bl-' + id + '" data-action="fr-block" data-id="' + id + '">' + esc(L.frBlock) + '</button>');
      });
      h += '</ul>';
    }

    if (s.friends.length) {
      var plans = EVENTS.filter(function (e) { return friendsAt(e).length; });
      h += '<h2 class="sub">' + esc(L.frPlans) + '</h2>';
      if (!plans.length) h += '<p class="fine">' + esc(L.frPlansNone) + '</p>';
      else h += '<div style="margin-top:.6rem">' + plans.slice(0, 12).map(function (e) { return eventRow(e, true, 'f'); }).join('') + '</div>';
    }

    h += '<h2 class="sub" id="fr-find">' + esc(L.frFind) + '</h2>';
    h += '<form class="searchform" id="friendForm" role="search" novalidate><label class="sr" for="fr-q">' + esc(L.frSearchLabel) + '</label>' +
      '<input class="input" id="fr-q" name="q" maxlength="40" autocomplete="off" autocapitalize="words" placeholder="' + esc(L.frSearchLabel) + '" value="' + esc(f.q) + '">' +
      '<button type="submit" class="primary" id="fr-go"' + (f.busy ? ' disabled' : '') + '>' + ICON.search + '<span class="sr">' + esc(L.frSearchBtn) + '</span></button></form>';
    if (f.short) h += '<p class="err">' + esc(L.frShort) + '</p>';
    if (f.results) {
      if (!f.results.length) h += '<p class="fine" style="margin-top:.8rem">' + esc(L.frNoResults) + '</p>';
      else h += '<ul class="people">' + f.results.map(function (p) { return personRow(p, '', relButtons(p, 'sr')); }).join('') + '</ul>';
    }
    h += '<p class="fine">' + esc(L.frSearchFine) + '</p>';

    h += '<h2 class="sub">' + esc(L.frList) + ' <span class="n">' + s.friends.length + '</span></h2>';
    if (!s.friends.length) h += '<p class="fine">' + esc(L.frNone) + '</p>';
    else h += '<ul class="people">' + s.friends.map(function (p) { return personRow(p, nextPlan(p), moreMenu(p)); }).join('') + '</ul>';

    if (s.outgoing.length) {
      h += '<h2 class="sub">' + esc(L.frOutgoing) + '</h2><ul class="people">' + s.outgoing.map(function (p) {
        return personRow(p, '', '<button type="button" class="ghost slim" id="out-wd-' + esc(p.id) + '" data-action="fr-withdraw" data-id="' + esc(p.id) + '">' + esc(L.frWithdraw) + '</button>');
      }).join('') + '</ul>';
    }

    h += '<h2 class="sub">' + esc(L.frSettings) + '</h2>';
    h += '<div class="check"><input id="set-findable" type="checkbox"' + (m.findable ? ' checked' : '') + (m.adult ? '' : ' disabled') + '><label for="set-findable">' + esc(L.frFindable) + '</label></div>';
    if (!m.adult) h += '<p class="fine" style="margin:.3rem 0 0 1.8rem">' + esc(L.findMinor) + '</p>';
    h += '<div class="check"><input id="set-share" type="checkbox"' + (m.shareGoing ? ' checked' : '') + '><label for="set-share">' + esc(L.frShare) + '</label></div>';
    h += '<div class="acts"><button type="button" class="linkbtn tiny" id="fr-newcode" data-action="fr-newcode">' + esc(L.frNewCode) + '</button></div>';

    if (s.blocked.length) {
      h += '<h2 class="sub">' + esc(L.frBlocked) + '</h2><ul class="people">' + s.blocked.map(function (p) {
        return personRow(p, '', '<button type="button" class="ghost slim" id="bl-ub-' + esc(p.id) + '" data-action="fr-unblock" data-id="' + esc(p.id) + '">' + esc(L.frUnblock) + '</button>');
      }).join('') + '</ul>';
    }
    return h;
  }

  /* Startseite für Leute ohne Konto: zeigt echte Termine als Vorgeschmack, alles Weitere gibt es mit Konto. */
  function teaserRow(e) {
    var L = t(), v = e.venue, c = city(v.city)[state.lang];
    return '<article class="trow" style="--g:var(--g-' + e.genre + ')">' +
      '<div class="tdate"><b>' + esc(fmtDate(e.date, { day: 'numeric' })) + '</b><span>' + esc(fmtDate(e.date, { weekday: 'short' })) + '</span></div>' +
      '<div class="body"><h3>' + esc(e.title) + '</h3>' +
        '<p class="where">' + esc(v.name + ' · ' + c + (e.time ? ' · ' + e.time : '')) + '</p>' +
        '<p class="meta">' + genreChip(e.genre) + (e.going ? '<span class="count">' + esc(L.going(e.going)) + '</span>' : '') + '</p></div>' +
      '<button type="button" class="stampbtn" id="t-go-' + esc(e.id) + '" data-action="signup">' + esc(L.go) + '</button>' +
    '</article>';
  }
  function viewWelcome() {
    var L = t(), st = DATA.stats || {}, h = '';
    if (pendingInvite()) h += '<p class="note invite">' + ICON.users + esc(L.landingInvite) + '</p>';
    h += '<section class="hero">' +
      '<div class="herotop"><p class="kicker">' + esc(DATA.cities.map(function (c) { return c[state.lang]; }).join(' · ')) + '</p>' +
      '<span class="herostamp" aria-hidden="true">' + esc(L.gone) + '</span></div>' +
      '<h1 class="herotitle" id="view-title" tabindex="-1">' + esc(L.heroTitle) + '</h1>' +
      '<p class="herolead">' + esc(L.heroLead) + '</p>' +
      '<div class="acts"><button type="button" class="primary hot big" id="cta-signup" data-action="signup">' + esc(L.heroCta) + '</button>' +
      '<button type="button" class="ghost big" id="cta-login" data-action="login">' + esc(L.heroLogin) + '</button></div>' +
      '<p class="fine">' + esc(L.heroFine) + '</p></section>';

    var stats = [[st.events, L.statEvents], [st.clubs, L.statClubs], [st.cities, L.statCities]];
    if (st.members >= 100) stats.push([st.members, L.statMembers]);
    h += '<div class="stats">' + stats.map(function (x) { return '<div class="stat"><b>' + esc(String(x[0] || 0)) + '</b><span>' + esc(x[1]) + '</span></div>'; }).join('') + '</div>';

    var next = EVENTS.slice(0, 5);
    if (next.length) {
      h += '<h2 class="sub">' + esc(L.teaserTitle) + '</h2><div class="teaser">' + next.map(teaserRow).join('') + '</div>';
      if (EVENTS.length > next.length) h += '<p class="fine">' + esc(L.teaserMore(EVENTS.length - next.length)) + '</p>';
    }

    h += '<h2 class="sub">' + esc(L.howTitle) + '</h2><ol class="steps">' + L.how.map(function (x) {
      return '<li><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></li>';
    }).join('') + '</ol>';

    h += '<h2 class="sub">' + esc(L.featsTitle) + '</h2><ul class="feats">' + L.feats.filter(function (x) { return x[2] !== 'ai' || DATA.features.ai; }).map(function (x) {
      return '<li><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></li>';
    }).join('') + '</ul>';

    h += '<div class="panel promise"><h2>' + ICON.lock + esc(L.promiseTitle) + '</h2><p>' + esc(L.promise) + '</p></div>';
    h += '<div class="finalcta"><p class="herolead"><b>' + esc(L.finalCta) + '</b></p><button type="button" class="primary hot big" id="cta-signup2" data-action="signup">' + esc(L.heroCta) + '</button></div>';
    return h;
  }

  function viewLegal(page) {
    var L = t();
    var h = '<button type="button" class="back" id="back" data-action="back">' + esc(L.back) + '</button>';
    h += '<article class="legal"><h1 class="title" id="view-title" tabindex="-1">' + esc(legalName(page)) + '</h1>';
    if (L.legalLang) h += '<p class="fine">' + esc(L.legalLang) + '</p>';
    h += window.NS_LEGAL.html(page, { operator: DATA.operator, prices: DATA.prices, updated: fmtStand() });
    return h + '</article>';
  }

  /* ---------- Dialoge ---------- */
  function profileFields(d, x) {
    var L = t(), h = '';
    h += '<div class="field"><label for="' + x + '-name">' + esc(L.nameLabel) + '</label>' +
      '<input class="input" id="' + x + '-name" name="name" maxlength="24" autocomplete="given-name" autocapitalize="words" value="' + esc(d.name || '') + '" aria-describedby="' + x + '-name-help ' + x + '-name-err"' + (d.errName ? ' aria-invalid="true"' : '') + '>' +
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
    h += '<h2 id="dlg-title">' + esc(L.authHead[reg ? 'register' : 'login']) + '</h2><p>' + esc(L.authLead[reg ? 'register' : 'login']) + '</p>';
    h += '<form id="authForm" novalidate>';
    if (reg) h += profileFields(d, 'auth');
    h += '<div class="field"><label for="auth-email">' + esc(L.emailLabel) + '</label>' +
      '<input class="input" id="auth-email" name="email" type="email" autocomplete="email" inputmode="email" value="' + esc(d.email || '') + '" aria-describedby="auth-email-err"' + (d.errEmail ? ' aria-invalid="true"' : '') + '>' +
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
    h += '<p class="fine" style="margin-top:1rem">' + ICON.lock + ' ' + esc(L.authFine) + '</p>';
    h += '<button type="button" class="ghost" id="dlg-close" data-action="close">' + esc(L.cancel) + '</button>';
    return h;
  }
  function profileDialog(d) {
    var L = t(), m = me(), h = '';
    h += '<h2 id="dlg-title">' + esc(d.locked ? L.profNeedTitle : L.profTitle) + '</h2>';
    if (d.locked) h += '<p>' + esc(L.profNeedText) + '</p>';
    h += '<form id="profileForm" novalidate>' + profileFields(d, 'prof') + findCheck(d, 'prof', m.adult) +
      '<p class="err" id="prof-err" role="alert">' + (d.error ? esc(d.error) : '') + '</p>' +
      '<button type="submit" class="primary hot wide" id="prof-submit"' + (d.busy ? ' disabled' : '') + '>' + esc(L.profSave) + '</button></form>';
    if (!d.locked) h += '<div class="acts"><button type="button" class="ghost" id="dlg-close" data-action="close">' + esc(L.cancel) + '</button></div>';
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
      '<input class="input" id="chat-input" maxlength="1000" autocomplete="off" placeholder="' + esc(L.aiPlaceholder) + '" value="' + esc(a.draft) + '">' +
      '<button type="submit" class="primary hot" id="chat-send"' + (a.busy ? ' disabled' : '') + '>' + esc(L.aiSend) + '</button></form>';
    h += '<p class="fine" style="margin:.5rem 0 0">' + esc(L.aiFine) + (a.left !== null ? ' ' + esc(L.aiLeft(a.left)) + '.' : '') + '</p>';
    h += '<div class="chatfine"><button type="button" class="linkbtn" data-action="ai-clear">' + esc(L.aiClear) + '</button>' +
      '<button type="button" class="linkbtn" data-action="ai-revoke">' + esc(L.aiRevoke) + '</button></div>';
    return h;
  }
  function dialogHtml(d) {
    var L = t(), h = '';
    if (d.type === 'auth') h = authDialog(d);
    else if (d.type === 'chat') h = chatDialog();
    else if (d.type === 'profile') h = profileDialog(d);
    else if (d.type === 'sent') {
      h += '<h2 id="dlg-title">' + esc(L.sentTitle) + '</h2><p>' + esc(L.sentText(d.email)) + '</p>';
      if (d.devLink) h += '<p class="note">' + esc(L.sentDev) + '</p><div class="acts"><button type="button" class="primary hot" id="dlg-go" data-action="devconfirm" data-link="' + esc(d.devLink) + '">' + esc(L.sentDevBtn) + '</button></div>';
      if (d.devNoAccount) h += '<p class="note">' + esc(L.sentDevNone) + '</p>';
      h += '<div class="acts"><button type="button" class="ghost" id="dlg-close" data-action="close">' + esc(L.close) + '</button></div>';
    } else if (d.type === 'welcome') {
      h += '<span class="herostamp" aria-hidden="true">' + esc(L.gone) + '</span>';
      h += '<h2 id="dlg-title">' + esc(L.welcomeTitle(me().name)) + '</h2><p>' + esc(L.welcomeText) + '</p>';
      h += '<div class="acts"><button type="button" class="primary hot" id="dlg-go" data-action="fr-invite">' + ICON.share + esc(L.frInvite) + '</button>' +
        '<button type="button" class="ghost" id="dlg-close" data-action="close">' + esc(L.welcomeGo) + '</button></div>';
    } else if (d.type === 'invite') {
      var p = d.person;
      h += '<h2 id="dlg-title">' + esc(L.inviteTitle) + '</h2><div class="person solo">' + avatar(p, 'lg') + '<div class="pbody"><b>' + esc(p.name) + '</b><span class="gender">' + esc(genderName(p.gender)) + '</span></div></div>';
      h += '<p>' + esc(L.inviteText(p.name, genderName(p.gender))) + '</p>';
      h += '<div class="acts"><button type="button" class="primary hot" id="dlg-go" data-action="invite-yes" data-id="' + esc(p.id) + '">' + ICON.plus + esc(L.inviteAdd) + '</button>' +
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
    return '<div class="scrim" data-action="close"></div><div class="dialog' + (d.type === 'chat' ? ' chat' : '') + '" role="dialog" aria-modal="true" aria-labelledby="dlg-title">' + h + '</div>';
  }
  var layer = document.getElementById('layer');
  var page = document.getElementById('page');
  var bar = document.getElementById('bar');
  var fab = document.getElementById('aifab');
  var app = document.getElementById('app');

  function setInert(on) {
    [page, bar, fab].forEach(function (el) {
      if (on) { el.setAttribute('inert', ''); el.setAttribute('aria-hidden', 'true'); }
      else { el.removeAttribute('inert'); el.removeAttribute('aria-hidden'); }
    });
    document.body.style.overflow = on ? 'hidden' : '';
  }
  function renderLayer() {
    if (!state.dialog) { layer.innerHTML = ''; setInert(false); return; }
    layer.innerHTML = dialogHtml(state.dialog);
    setInert(true);
    var box = document.getElementById('msgs');
    if (box) box.scrollTop = box.scrollHeight;
  }
  function focusId(id) {
    var el = id && document.getElementById(id);
    if (el && el.focus) { try { el.focus({ preventScroll: true }); } catch (err) { el.focus(); } return true; }
    return false;
  }
  function openDialog(d) {
    var a = document.activeElement;
    if (!state.dialog) state.returnFocus = a && a.id ? a.id : null;
    state.dialog = d;
    renderLayer();
    var first = d.type === 'auth' ? (d.mode === 'login' ? 'auth-email' : 'auth-name') : (d.type === 'profile' ? 'prof-name' : (d.type === 'chat' && state.ai.consent ? 'chat-input' : 'dlg-go'));
    focusId(first) || focusId('dlg-close');
  }
  function closeDialog(keepFocus, force) {
    if (state.dialog && state.dialog.locked && !force) return;
    state.dialog = null;
    renderLayer();
    if (!keepFocus) focusId(state.returnFocus);
  }

  /* ---------- Zeichnen ---------- */
  function fitPicks() {
    var m = app.querySelector('.measure');
    if (!m) return;
    var picks = app.querySelectorAll('select.pick');
    for (var i = 0; i < picks.length; i++) {
      var s = picks[i];
      m.textContent = s.options[s.selectedIndex].text;
      var em = parseFloat(window.getComputedStyle(s).fontSize) || 32;
      s.style.width = Math.ceil(m.getBoundingClientRect().width + em * 0.75) + 'px';
    }
    m.textContent = '';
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
    if (!state.game || state.game.id !== id) state.game = { id: id, phase: 'intro', deck: null, preview: false, total: 0, seq: [], i: 0, err: '', busy: false };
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
    g.phase = 'play';
  }
  function gameText(x) {
    return String(x[state.lang] || x.de).replace(/\{p\}/g, x.p || '').replace(/\{q\}/g, x.q || '');
  }
  function fairPanel() {
    var L = t();
    return '<section class="panel fair"><h2>' + esc(L.fairTitle) + '</h2><ul>' + L.fair.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
      '<p class="fine">' + link('youth', legalName('youth')) + '</p></section>';
  }
  function gameBadge(id) {
    var L = t();
    return GAME_PREMIUM[id] ? '<span class="gbadge prem">' + ICON.star + esc(L.gamePremium) + '</span>' : '<span class="gbadge">' + esc(L.gameFree) + '</span>';
  }
  function viewGames() {
    var L = t();
    var h = '<h1 class="title" id="view-title" tabindex="-1">' + esc(L.gamesTitle) + '</h1>';
    if (!me().adult) return h + '<p class="note">' + esc(L.gamesAdult) + '</p>';
    h += '<p class="lede">' + esc(L.gamesLead) + '</p><ul class="glist">';
    GAME_IDS.forEach(function (id) {
      var info = L.gameList[id], locked = GAME_PREMIUM[id] && !isPremium();
      h += '<li class="gitem g-' + id + '"><div class="ghead"><h2>' + esc(info[0]) + '</h2>' + gameBadge(id) + '</div><p>' + esc(info[1]) + '</p>' +
        '<button type="button" class="' + (locked ? 'ghost' : 'primary hot') + '" id="play-' + id + '" data-action="game-open" data-id="' + id + '">' + esc(locked ? L.gameTry : L.gamePlay) + '</button></li>';
    });
    return h + '</ul>' + fairPanel();
  }
  function gameCard(g) {
    var L = t(), x = g.seq[g.i], label, text;
    if (x.type === 'water') { label = L.gameTypes.water; text = L.gameWater; }
    else if (g.id === 'nie') { label = L.gameNie; text = '… ' + gameText(x) + '.'; }
    else if (g.id === 'eher') { label = L.gameEher; text = '… ' + gameText(x) + '?'; }
    else { label = L.gameTypes[x.type] || ''; text = gameText(x); }
    var h = '<button type="button" class="gcard t-' + esc(x.type) + '" id="game-card" data-action="game-next" aria-describedby="game-tap">' +
      '<span class="gtype">' + esc(label) + '</span><span class="gtext" aria-live="polite">' + esc(text) + '</span></button>';
    if (g.id === 'runde' && x.type !== 'rule') {
      for (var k = g.i - 1; k >= 0; k--) {
        if (g.seq[k].type === 'rule') { h += '<p class="grule"><b>' + esc(L.gameRuleOn) + '</b> ' + esc(gameText(g.seq[k])) + '</p>'; break; }
      }
    }
    return h;
  }
  function viewGame(id) {
    var L = t(), g = gameFor(id), info = L.gameList[id];
    var h = '<button type="button" class="back" id="back" data-action="games">' + esc(L.gameAll) + '</button>';
    h += '<div class="ghead"><h1 class="title" id="view-title" tabindex="-1">' + esc(info[0]) + '</h1>' + gameBadge(id) + '</div>';
    if (!me().adult) return h + '<p class="note">' + esc(L.gamesAdult) + '</p>';

    if (g.phase === 'play') {
      var n = g.seq.length;
      h += '<div class="gprog" aria-hidden="true"><i style="width:' + Math.round((g.i + 1) / n * 100) + '%"></i></div>';
      h += '<p class="fine gcount">' + (g.i + 1) + ' / ' + n + '</p>';
      h += gameCard(g);
      h += '<p class="fine" id="game-tap">' + esc(L.gameTap) + '</p>';
      h += '<div class="acts gnav"><button type="button" class="ghost" id="game-back" data-action="game-back"' + (g.i ? '' : ' disabled') + '>' + esc(L.gameBack) + '</button>' +
        '<button type="button" class="primary hot" id="game-next" data-action="game-next">' + esc(L.gameNext) + '</button></div>';
      h += '<button type="button" class="linkbtn" id="game-quit" data-action="game-quit">' + esc(L.gameQuit) + '</button>';
      return h;
    }
    if (g.phase === 'end') {
      h += '<div class="panel gover"><h2>' + esc(L.gameOverTitle) + '</h2><p>' + esc(L.gameOverText) + '</p>' +
        '<div class="acts"><button type="button" class="primary hot" id="game-again" data-action="game-again">' + esc(L.gameAgain) + '</button>' +
        '<button type="button" class="ghost" id="game-invite" data-action="fr-invite">' + ICON.share + esc(L.gameOverInvite) + '</button></div></div>';
      return h + '<button type="button" class="linkbtn" id="game-all" data-action="games">' + esc(L.gameAll) + '</button>';
    }
    if (g.phase === 'paywall') {
      h += '<div class="panel gover"><h2>' + esc(L.gamePaywallTitle) + '</h2><p>' + esc(L.gamePaywall(g.total)) + '</p>' +
        '<div class="acts"><button type="button" class="primary hot" id="game-prem" data-action="premium">' + ICON.star + esc(L.gamePaywallBtn) + '</button>' +
        '<button type="button" class="ghost" id="game-all" data-action="games">' + esc(L.gameAll) + '</button></div></div>';
      return h;
    }

    // Vor dem Spiel: Regeln, bei der Stempelrunde die Namen.
    h += '<p class="lede">' + esc(L.gameRules[id]) + '</p>';
    if (GAME_PREMIUM[id] && !isPremium()) h += '<p class="note">' + esc(L.gameTryNote) + '</p>';
    h += '<form id="gameForm" novalidate>';
    if (id === 'runde') {
      h += '<fieldset class="field gplayers"><legend>' + esc(L.gamePlayers) + '</legend>';
      state.gamePlayers.forEach(function (name, i) {
        h += '<div class="gp"><input class="input" id="game-p-' + i + '" data-i="' + i + '" type="text" maxlength="16" autocomplete="off" autocapitalize="words" enterkeyhint="next" value="' + esc(name) + '" aria-label="' + esc(L.gamePlayer(i + 1)) + '" placeholder="' + esc(L.gamePlayer(i + 1)) + '">' +
          (state.gamePlayers.length > 2 ? '<button type="button" class="ghost gdel" id="game-del-' + i + '" data-action="game-delp" data-i="' + i + '" aria-label="' + esc(L.gameDelPlayer(i + 1)) + '">×</button>' : '') + '</div>';
      });
      if (state.gamePlayers.length < GAME_MAX_PLAYERS) h += '<button type="button" class="linkbtn" id="game-addp" data-action="game-addp">' + ICON.plus + esc(L.gameAddPlayer) + '</button>';
      h += '<p class="fine">' + esc(L.gamePlayersFine) + '</p></fieldset>';
    }
    h += '<p class="err" id="game-err" role="alert">' + esc(g.err) + '</p>';
    h += '<button type="submit" class="primary hot wide" id="game-start"' + (g.busy ? ' disabled' : '') + '>' + esc(L.gameStart) + '</button></form>';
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
      focusId('game-card');
    }, function (err) {
      g.busy = false;
      g.err = errText(err);
      render();
    });
  }
  function stepGame(d) {
    var g = state.game;
    if (!g || g.phase !== 'play') return;
    if (d < 0) { if (g.i > 0) g.i--; }
    else if (g.i < g.seq.length - 1) g.i++;
    else g.phase = g.preview ? 'paywall' : 'end';
    render();
    if (g.phase !== 'play') { window.scrollTo(0, 0); focusId(g.phase === 'end' ? 'game-again' : 'game-prem'); }
  }

  function renderChrome() {
    var L = t(), vt = state.view.type;
    document.documentElement.lang = state.lang;
    document.getElementById('demoNote').textContent = DATA ? L.note(fmtStand()) : '';
    document.getElementById('foot').innerHTML = DATA
      ? '<ul class="footlinks">' + window.NS_LEGAL.pages.map(function (p) { return '<li>' + link(p, legalName(p)) + '</li>'; }).join('') + '</ul><p style="margin:0">' + esc(L.footNote(fmtStand())) + '</p>'
      : '';
    document.getElementById('langGroup').setAttribute('aria-label', L.langLabel);
    document.getElementById('langDe').setAttribute('aria-pressed', String(state.lang === 'de'));
    document.getElementById('langEn').setAttribute('aria-pressed', String(state.lang === 'en'));
    bar.setAttribute('aria-label', L.nav);
    var inside = !!me();
    document.body.classList.toggle('out', !inside);
    bar.hidden = !inside;
    var hl = document.getElementById('hdrLogin');
    hl.hidden = inside || !DATA;
    hl.textContent = L.signin;
    var nd = document.getElementById('nav-discover'), nf = document.getElementById('nav-friends'), np = document.getElementById('nav-premium'), na = document.getElementById('nav-account');
    var ng = document.getElementById('nav-games');
    ng.hidden = !(inside && me().adult);
    ng.innerHTML = ICON.cards + '<span>' + esc(L.games) + '</span>';
    var reqs = inside ? social().incoming.length : 0;
    nd.innerHTML = ICON.search + '<span>' + esc(L.discover) + '</span>';
    nf.innerHTML = ICON.users + '<span>' + esc(L.friends) + '</span>' + (reqs ? '<b class="badge">' + reqs + '<span class="sr"> ' + esc(L.frRequests) + '</span></b>' : '');
    np.innerHTML = ICON.star + '<span>' + esc(L.premium) + '</span>';
    na.innerHTML = ICON.person + '<span>' + esc(L.account) + '</span>';
    [[nd, vt === 'list' || vt === 'event' || vt === 'club'], [nf, vt === 'friends'], [np, vt === 'premium'], [ng, vt === 'games' || vt === 'game'], [na, vt === 'account']].forEach(function (p) {
      if (p[1]) p[0].setAttribute('aria-current', 'page'); else p[0].removeAttribute('aria-current');
    });
    fab.innerHTML = ICON.spark + '<span>' + esc(L.aiBtn) + '</span>';
    fab.hidden = !DATA || !inside || vt === 'game';
  }
  function render() {
    var v = state.view, keep = document.activeElement && document.activeElement.id;
    renderChrome();
    if (!DATA) {
      app.innerHTML = state.loadError
        ? '<div class="empty" style="margin-top:2rem"><p>' + esc(t().loadFail) + '</p><button type="button" class="primary" data-action="retry">' + esc(t().retry) + '</button></div>'
        : '';
      return;
    }
    // Ohne Konto gibt es nur die Startseite und die Rechtstexte.
    if (!me() && v.type !== 'legal') { state.view = v = { type: 'welcome' }; }
    else if (me() && v.type === 'welcome') { state.view = v = { type: 'list' }; }
    var ev = v.type === 'event' ? eventById(v.id) : null;
    var cl = v.type === 'club' ? venue(v.id) : null;
    if (v.type === 'welcome') app.innerHTML = viewWelcome();
    else if (ev) app.innerHTML = viewEvent(ev);
    else if (cl) app.innerHTML = viewClub(cl);
    else if (v.type === 'premium') app.innerHTML = viewPremium();
    else if (v.type === 'account') app.innerHTML = viewAccount();
    else if (v.type === 'friends') app.innerHTML = viewFriends();
    else if (v.type === 'games') app.innerHTML = viewGames();
    else if (v.type === 'game' && Object.prototype.hasOwnProperty.call(GAME_PREMIUM, v.id)) app.innerHTML = viewGame(v.id);
    else if (v.type === 'legal') app.innerHTML = viewLegal(v.page);
    else { state.view = { type: 'list' }; app.innerHTML = viewList(); fitPicks(); }
    state.just = null;
    renderLayer();
    if (keep && !state.dialog) focusId(keep);
  }

  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 3600);
  }

  function open(view) {
    if (state.view.type === 'list') state.scrollY = window.scrollY || 0;
    state.view = view;
    state.confirmDelete = false;
    state.buyErr = false;
    render();
    window.scrollTo(0, 0);
    focusId('view-title');
  }
  function goList(restore) {
    state.view = { type: me() ? 'list' : 'welcome' };
    render();
    window.scrollTo(0, restore ? state.scrollY : 0);
  }

  /* ---------- Aktionen mit Server ---------- */
  function needLogin(pending) {
    if (me()) return false;
    ssSet('ns_pending', pending ? JSON.stringify(pending) : null);
    openDialog({ type: 'auth', mode: 'register' });
    return true;
  }
  function toggleGoing(id, forceOn) {
    var e = eventById(id);
    if (!e) return Promise.resolve();
    var on = forceOn || !isGoing(e);
    return api('/api/going', { eventId: id, on: on }).then(function (r) {
      e.going = r.going;
      setMe(r.me);
      if (on) state.just = id;
      render();
    }, fail);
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
    if (a === 'lang') { state.lang = el.getAttribute('data-lang'); lsSet('ns_lang', state.lang); render(); }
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
      if (token) confirmLogin(token).then(function (c) { return reload().then(function () { pickDefaultWhen(); render(); afterConfirm(c); }); }).catch(fail);
    }
    else if (a === 'genre') { state.genre = el.getAttribute('data-genre'); render(); }
    else if (a === 'tab') { state.tab = el.getAttribute('data-tab'); render(); }
    else if (a === 'alldates') { state.when = 'all'; render(); }
    else if (a === 'go') { if (!needLogin({ type: 'go', id: id })) toggleGoing(id); }
    else if (a === 'report') { sendReport(id, el.getAttribute('data-level')); }
    else if (a === 'reminder') {
      if (needLogin()) return;
      if (!isPremium()) { openDialog({ type: 'upsell', feature: 'reminder' }); return; }
      toggleReminder(id);
    }
    else if (a === 'upsell') { openDialog({ type: 'upsell', feature: el.getAttribute('data-feature') }); }
    else if (a === 'to-premium') { closeDialog(true); open({ type: 'premium' }); }
    else if (a === 'event') { closeDialog(true); open({ type: 'event', id: id }); }
    else if (a === 'club') { open({ type: 'club', id: id }); }
    else if (a === 'premium') { open({ type: 'premium' }); }
    else if (a === 'discover') { goList(false); }
    else if (a === 'account') { if (!needLogin()) open({ type: 'account' }); }
    else if (a === 'friends') { if (!needLogin()) open({ type: 'friends' }); }
    else if (a === 'games') { if (!needLogin()) { state.game = null; open({ type: 'games' }); } }
    else if (a === 'game-open') { state.game = null; open({ type: 'game', id: id }); }
    else if (a === 'game-next') { stepGame(1); }
    else if (a === 'game-back') { stepGame(-1); }
    else if (a === 'game-quit') { state.game = null; open({ type: 'games' }); }
    else if (a === 'game-again') { if (state.game) { dealGame(state.game); render(); window.scrollTo(0, 0); focusId('game-card'); } }
    else if (a === 'game-addp') { if (state.gamePlayers.length < GAME_MAX_PLAYERS) { state.gamePlayers.push(''); render(); focusId('game-p-' + (state.gamePlayers.length - 1)); } }
    else if (a === 'game-delp') { state.gamePlayers.splice(+el.getAttribute('data-i'), 1); render(); focusId('game-addp') || focusId('game-p-0'); }
    else if (a === 'profile') { openProfile(false); }
    else if (a === 'back') { goList(true); }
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
      api('/api/auth/logout', {}).then(function () { return reload(); }).then(function () { state.confirmDelete = false; state.fr = { q: '', results: null, busy: false, short: false }; state.game = null; state.gamePlayers = ['', '']; goList(false); toast(L.loggedOut); }, fail);
    }
    else if (a === 'delete') { state.confirmDelete = true; render(); focusId('del-yes'); }
    else if (a === 'delete-no') { state.confirmDelete = false; render(); focusId('del'); }
    else if (a === 'delete-yes') {
      api('/api/me/delete', {}).then(function () { return reload(); }).then(function () { state.confirmDelete = false; state.fr = { q: '', results: null, busy: false, short: false }; state.game = null; state.gamePlayers = ['', '']; goList(false); toast(L.deleted); }, fail);
    }
    else if (a === 'copy') {
      var e = eventById(id);
      if (!e) return;
      var price = e.price === 0 ? L.free : (e.price ? L.from(e.price) : '');
      copyText('Nightstamp: ' + e.title + ', ' + whenText(e) + ', ' + e.venue.name + ', ' + addr(e.venue) + (price ? ', ' + price : '') + ' – ' + e.url, L.copied);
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
        if (wasLocked) { if (!checkInvite()) openDialog({ type: 'welcome' }); }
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
    if (el.id === 'when') { state.when = el.value; render(); }
    else if (el.id === 'city') { state.city = el.value; state.genre = 'all'; pickDefaultWhen(); render(); }
    else if (el.id === 'set-findable' || el.id === 'set-share') {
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
    else if (evt.target.id.indexOf('game-p-') === 0) state.gamePlayers[+evt.target.getAttribute('data-i')] = evt.target.value;
  });
  document.addEventListener('keydown', function (evt) {
    if (evt.key === 'Escape' && state.dialog && !state.dialog.locked) { evt.preventDefault(); closeDialog(); }
    // Im Spiel blättern die Pfeiltasten die Karten.
    else if (!state.dialog && state.view.type === 'game' && state.game && state.game.phase === 'play' && (evt.key === 'ArrowRight' || evt.key === 'ArrowLeft') &&
      !/^(INPUT|TEXTAREA|SELECT)$/.test((evt.target && evt.target.tagName) || '')) {
      evt.preventDefault();
      stepGame(evt.key === 'ArrowRight' ? 1 : -1);
    }
  });

  window.addEventListener('resize', fitPicks);
  if (document.fonts && document.fonts.ready) { document.fonts.ready.then(fitPicks); }

  /* ---------- Start ---------- */
  function confirmLogin(token) {
    return api('/api/auth/confirm', { token: token }).then(function (r) { return r.created ? 'new' : 'ok'; }, function (err) { return err; });
  }
  function afterConfirm(confirmed) {
    if ((confirmed === 'ok' || confirmed === 'new') && me()) {
      var pending = null;
      try { pending = JSON.parse(ssGet('ns_pending') || 'null'); } catch (err) { pending = null; }
      ssSet('ns_pending', null);
      if (me().needsProfile) { openProfile(true); return; }
      if (pending && pending.type === 'go' && eventById(pending.id)) {
        toggleGoing(pending.id, true).then(function () { toast(t().signedVote); });
      } else if (confirmed === 'ok') toast(t().signedIn);
      if (!checkInvite() && confirmed === 'new') openDialog({ type: 'welcome' });
    } else if (confirmed) {
      fail(confirmed);
    }
  }
  function boot() {
    var q = new URLSearchParams(window.location.search);
    var token = q.get('confirm'), paid = q.get('paid'), add = q.get('add');
    if (add) lsSet('ns_invite', JSON.stringify({ code: add.slice(0, 12), at: Date.now() }));
    if (token || paid || add) window.history.replaceState(null, '', window.location.pathname);
    state.loadError = false;

    var first = token ? confirmLogin(token) : Promise.resolve(null);

    first.then(function (confirmed) {
      return reload().then(function () {
        pickDefaultWhen();
        render();
        if (confirmed) afterConfirm(confirmed);
        else if (me() && me().needsProfile) openProfile(true);
        else checkInvite();
        if (paid === '1') { open({ type: 'premium' }); toast(t().paidWait); waitForPremium(8); }
        else if (paid === '0') { open({ type: 'premium' }); toast(t().paidCancel); }
      });
    }).catch(function () { state.loadError = true; render(); });
  }

  render();
  boot();
})();
