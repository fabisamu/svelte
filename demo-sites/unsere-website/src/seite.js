// Erzeugt den Seiteninhalt beim Bauen. Preise kommen aus data.js, Kontaktdaten aus config.js.
import { PAKETE, EXTRAS, BETREUUNG, COACHING, LOKALE, euro } from './data.js';
import { KONTAKT, IMPRESSUM, LIVE } from './config.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const offen = (v, was) => (v ? esc(v) : `<span class="fehlt">${was} noch eintragen</span>`);
const nb = (n) => euro(n).replace(' ', '&nbsp;');
const haken = '<svg class="haken" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg>';
const liste = (a) => `<ul class="punkte">${a.map((t) => `<li>${haken}<span>${t}</span></li>`).join('')}</ul>`;

const paketKarte = (p) => `<article class="paket${p.tipp ? ' paket-tipp' : ''}" data-kipp>
  ${p.tipp ? `<p class="tipp">${p.tipp}</p>` : ''}
  <h3>${p.name}</h3>
  <p class="preis"><strong>${nb(p.preis)}</strong> einmalig</p>
  <p class="satz">${p.satz}</p>
  ${p.basis ? `<p class="basis">${p.basis}</p>` : ''}
  ${liste(p.punkte)}
  <button class="knopf ${p.tipp ? 'knopf-haupt' : 'knopf-rand'}" type="button" data-waehle="${p.id}">${p.name} auswählen</button>
</article>`;

const wahl = (art, name, o) => `<label class="wahl">
  <input type="${art}" name="${name}" value="${o.id}" id="${name}-${o.id}"${o.an ? ' checked' : ''}>
  <span class="wahl-text"><b>${o.name}${o.marke ? ` <em>${o.marke}</em>` : ''}</b>${o.satz ? `<small>${o.satz}</small>` : ''}</span>
  <span class="wahl-preis">${o.preisText}</span></label>`;

const schritte = [
  ['Kennenlernen', 'Wir besprechen, was Sie brauchen, und füllen kurz den Auftrag aus.', ''],
  ['Fotos und Infos', 'Wir kommen vorbei, machen Fotos und nehmen Ihre Speisekarte mit.', 'Dauert ca. 15 Minuten'],
  ['Entwurf', 'Wir schicken Ihnen den Link per WhatsApp. Sie sehen Ihre Seite am eigenen Handy.', 'Nach 3 bis 5 Tagen'],
  ['Ihr Okay', 'Zwei Korrekturrunden sind dabei. Erst wenn alles passt, zahlen Sie die Anzahlung.', '50&nbsp;% Anzahlung'],
  ['Online', 'Ihre Seite geht online und wird mit Google verknüpft.', '50&nbsp;% Restbetrag'],
];
const brauchen = ['Ihre Speisekarte (ein Foto reicht)', 'Öffnungszeiten und Ruhetage', 'Logo, falls vorhanden', '15 Minuten Zeit für Fotos', 'Ihre Firmendaten fürs Impressum', 'Wunsch-Adresse, z. B. ihr-lokal.at'];
const fragen = [
  ['Was ist, wenn mir der Entwurf nicht gefällt?', 'Dann zahlen Sie nichts. Zwei Korrekturrunden sind dabei. Erst wenn Sie den Entwurf freigeben, wird die Anzahlung von 50&nbsp;% fällig.'],
  ['Ich habe schon Instagram oder Facebook. Reicht das nicht?', 'Behalten Sie es unbedingt, im Paket Premium binden wir Instagram in die Website ein. Aber nicht jeder hat Instagram, und bei Google erscheint es selten mit Speisekarte. Auf der Website steht alles auf einen Blick.'],
  ['Ich bin bei einem Lieferdienst. Wozu noch eine Website?', 'Dort zahlen Sie für Bestellungen Provision. Wer Sie direkt findet, ruft an oder holt ab, ohne diese Gebühr.'],
  ['Wie viel Zeit kostet mich das?', 'Etwa 15 Minuten für Fotos und Speisekarte, dazu ein kurzer Blick auf den Entwurf. Den Rest machen wir.'],
  ['Kann ich selbst etwas ändern?', 'Mit der Rundum-Betreuung schicken Sie uns Änderungen per WhatsApp, wir setzen sie innerhalb von 48 Stunden um. Wie Sie Google-Profil, Fotos und Instagram selbst pflegen, zeigen wir Ihnen im Coaching.'],
  ['Wie lange bin ich gebunden?', 'Die Website ist ein einmaliger Preis. Die Betreuung läuft mindestens 6 Monate, danach können Sie monatlich kündigen. Domain und Inhalte übergeben wir Ihnen dann.'],
  ['Was passiert, wenn ihr mit dem Studium fertig seid?', 'Die Seite gehört Ihnen. Wenn wir aufhören, übergeben wir alles, und jemand anderer kann weitermachen.'],
  ['Komme ich damit bei Google auf Platz 1?', 'Das kann niemand seriös versprechen, wir auch nicht. Wir sorgen dafür, dass Ihr Google-Profil stimmt, Ihre Seite schnell lädt und Gäste sofort finden, was sie suchen.'],
];
const tour = [
  ['zeiten', 'Habt ihr gerade offen?', 'Ihre Seite zeigt „Jetzt geöffnet“ und alle Zeiten auf einen Blick. Das spart Ihnen Anrufe wegen der Öffnungszeiten.'],
  ['karte', 'Was gibt es, und was kostet es?', 'Die Speisekarte steht mit Preisen direkt auf der Seite, gut lesbar am Handy.'],
  ['anruf', 'Kann ich vorbestellen?', 'Ein Tipp auf „Anrufen“, und das Handy wählt Ihre Nummer.'],
  ['route', 'Wie komme ich hin?', 'Ein Tipp auf „Route“, und Google Maps führt den Gast zu Ihrer Tür.'],
];
const person = (p, i) => `<li><img src="%%PORTRAET${i}%%" width="96" height="96" alt="">
  <div><b>${p.name}</b>${p.tel ? `<a href="tel:${esc(p.tel.replace(/[^+\d]/g, ''))}">${esc(p.tel)}</a>` : offen('', 'Telefonnummer')}</div></li>`;

export const body = () => `
<a class="sprung" href="#pakete">Zu den Paketen</a>
<header class="kopf"><div class="kopf-innen">
  <a class="marke" href="#start"><b>Spenger &amp; Glawar-Barth</b><span>Websites &amp; Coaching für Lokale</span></a>
  <nav class="nav" id="nav" aria-label="Hauptmenü">
    <a href="#pakete">Pakete</a><a href="#planer">Preisrechner</a><a href="#betreuung">Betreuung</a><a href="#ablauf">Ablauf</a><a href="#fragen">Fragen</a><a href="#kontakt">Kontakt</a>
  </nav>
  <button class="menue" type="button" aria-expanded="false" aria-controls="nav"><span></span><span></span><i>Menü</i></button>
</div></header>

<main>
<section class="buehne" id="start">
  <div class="rahmen">
  <div class="stage" id="stage-hero">
    <div class="slot slot-hero" data-slot="hero"></div><div class="slot slot-tour" data-slot="tour"></div>
    <img class="poster" src="%%POSTER%%" alt="3D-Modell: ein Café mit rot-weißer Markise, davor ein großes Handy mit der Website des Cafés">
  </div>
  <div class="hero">
    <div class="hero-text">
      <h1>Ihre Website. In&nbsp;7&nbsp;Tagen online.</h1>
      <p>Für Lokale, Cafés und kleine Restaurants in ${esc(KONTAKT.region)}<span class="lang">: am Handy schön, mit Speisekarte, Öffnungszeiten und Anruf-Button. Und bei Google gut zu finden</span>.</p>
      <div class="hero-knoepfe"><a class="knopf knopf-haupt" href="#planer">Preis berechnen</a><a class="knopf knopf-hell" href="#pakete">Pakete ansehen</a></div>
      <p class="sicher">${haken}<span>Sie zahlen erst, wenn Ihnen der Entwurf gefällt.</span></p>
    </div>
    <form class="probe" id="probe" autocomplete="off">
      <div class="probe-name"><label for="lokalname">Wie heißt Ihr Lokal?</label>
        <input id="lokalname" name="lokalname" type="text" maxlength="28" placeholder="Name eintippen" enterkeyhint="done"></div>
      <fieldset class="chips"><legend>Art</legend>${Object.entries(LOKALE).map(([k, l], i) => `<label><input type="radio" name="typ" id="typ-${k}" value="${k}"${i ? '' : ' checked'}><span>${l.label}</span></label>`).join('')}</fieldset>
      <button class="tagnacht" type="button" id="abend" aria-pressed="false"><span class="tn-knopf" aria-hidden="true"></span><span>Abend</span></button>
    </form>
  </div>
  <div class="tour">
    <h2>Vier Fragen, die Ihre Gäste am Handy haben</h2>
    <ul class="tour-karten">${tour.map(([k, f, t], i) => `<li class="tour-schritt${i ? '' : ' an'}" data-spot="${k}"><h3>${f}</h3><p>${t}</p></li>`).join('')}</ul>
    <div class="tour-punkte">${tour.map(([, f], i) => `<button type="button" data-tour="${i}" aria-label="Frage ${i + 1}: ${f}"></button>`).join('')}</div>
  </div>
  </div>
</section>

<section class="pakete" id="pakete"><div class="breit">
  <div class="kopfzeile"><h2>Drei Pakete mit festem Preis</h2><p>Alle Preise sind Endpreise in Euro. Was Sie hier sehen, zahlen Sie auch.</p></div>
  <div class="paket-reihe">${PAKETE.map(paketKarte).join('')}</div>
  <div class="immer"><h3>Bei jedem Paket dabei</h3>${liste(['Gebaut für das Handy', 'Schnell geladen', 'Gut lesbare Speisekarte', 'Ein Tipp zum Anrufen oder zur Route', 'Impressum und Datenschutz', 'Die Seite gehört Ihnen'])}</div>
  <div class="garantie"><div><h3>Sie sehen Ihre fertige Seite, bevor Sie etwas zahlen.</h3><p>Gefällt Ihnen der Entwurf nicht, zahlen Sie nichts.</p></div>
    <ol><li><b>0&nbsp;€</b><span>bis zum fertigen Entwurf</span></li><li><b>50&nbsp;%</b><span>nach Ihrem Okay zum Entwurf</span></li><li><b>50&nbsp;%</b><span>wenn die Seite online ist</span></li></ol></div>
</div></section>

<section class="planer" id="planer">
  <div class="planer-kopf"><h2>Stellen Sie Ihr Paket zusammen</h2><p>Was Sie auswählen, erscheint sofort im Modell und im Preis.</p></div>
  <div class="stage" id="stage-planer"><div class="slot slot-planer" data-slot="planer"></div><img class="poster" src="%%POSTER%%" alt=""><div class="schilder" id="schilder" aria-hidden="true"></div></div>
  <form class="regler" id="regler" autocomplete="off">
    <div class="reiter" id="reiter" role="group" aria-label="Schritte im Preisrechner">${[['paket', 'Website'], ['betreuung', 'Betreuung'], ['extra', 'Extras'], ['coaching', 'Coaching'], ['uebersicht', 'Übersicht']].map(([k, n]) => `<button type="button" data-gehe="${k}">${n}</button>`).join('')}</div>
    <div class="felder">
    <fieldset data-schritt="paket"><legend>Welche Website passt zu Ihnen?</legend>
      ${PAKETE.map((p) => wahl('radio', 'paket', { ...p, an: p.id === 'standard', marke: p.tipp ? 'Empfehlung' : '', preisText: nb(p.preis) })).join('')}
      ${wahl('radio', 'paket', { id: 'keine', name: 'Nur Coaching', satz: 'Auch ohne Website von uns buchbar.', preisText: '' })}
    </fieldset>
    <fieldset data-schritt="betreuung"><legend>Wer betreut die Seite danach?</legend>
      ${BETREUUNG.map((b, i) => wahl('radio', 'betreuung', { ...b, an: !i, preisText: `${nb(b.preis)}<small>pro Monat</small>` })).join('')}
      <p class="hinweis">Mindestlaufzeit 6 Monate, danach monatlich kündbar.</p>
    </fieldset>
    <fieldset data-schritt="extra"><legend>Möchten Sie Extras dazu?</legend>
      ${EXTRAS.map((e) => wahl('checkbox', 'extra', { ...e, preisText: `${e.ab ? 'ab ' : ''}${nb(e.preis)}` })).join('')}
      <p class="hinweis" data-ab-standard>QR-Speisekarte und Fotos vor Ort sind in Ihrem Paket schon dabei. Aufsteller und neue Fotos kommen zusätzlich dazu.</p>
    </fieldset>
    <fieldset data-schritt="coaching"><legend>Welches Coaching passt zu Ihnen?</legend>
      ${wahl('radio', 'coaching', { id: 'kein', name: 'Kein zusätzliches Coaching', satz: '<span id="coaching-hinweis">1 Stunde ist in Ihrem Paket schon dabei.</span>', preisText: '', an: true })}
      ${COACHING.map((c) => wahl('radio', 'coaching', { ...c, preisText: nb(c.preis) })).join('')}
    </fieldset>
    <div class="auswahl" data-schritt="uebersicht"><h3>Ihre Auswahl</h3><dl id="auswahl-liste"></dl><p id="auswahl-text"></p></div>
    </div>
    <div class="summe"><div class="summe-zahlen" aria-live="polite"><p><span>Einmalig</span><strong id="summe-einmalig">690&nbsp;€</strong></p><p id="summe-monat-zeile"><span>Pro Monat</span><strong id="summe-monat">29&nbsp;€</strong></p></div>
      <button class="knopf knopf-haupt" type="button" id="weiter" hidden>Weiter</button><a class="knopf knopf-haupt" id="anfragen" href="#anfrage">Anfragen</a></div>
  </form>
</section>

<section class="betreuung" id="betreuung"><div class="breit">
  <div class="kopfzeile"><h2>Nach dem Start: Wir oder Sie.</h2><p>Preise ändern sich, Feiertage kommen, neue Gerichte auch. Sie entscheiden: Wir kümmern uns darum, oder wir zeigen Ihnen, wie Sie es in wenigen Minuten selbst machen.</p></div>
  <div class="zwei">
    <div class="spalte spalte-wir"><h3>Wir kümmern uns: Betreuung</h3>
      <article><header><h4>Rundum</h4><p class="preis"><strong>29&nbsp;€</strong> pro Monat</p></header><p class="satz">Weniger als 1&nbsp;€ am Tag. Eine Nachricht genügt, den Rest machen wir.</p>
        ${liste(['Domain und Hosting inklusive', 'Technische Updates und Sicherheit', 'Änderungen an Speisekarte, Preisen und Öffnungszeiten per WhatsApp, umgesetzt innerhalb von 48 Stunden', 'Sonderöffnungszeiten an Feiertagen'])}</article>
      <article><header><h4>Nur Hosting</h4><p class="preis"><strong>12&nbsp;€</strong> pro Monat</p></header><p class="satz">Wenn sich bei Ihnen selten etwas ändert.</p>
        ${liste(['Domain und Hosting inklusive', 'Technische Updates', 'Änderungen nach Aufwand: 60&nbsp;€ pro Stunde, abgerechnet in 15-Minuten-Schritten'])}</article>
      <p class="hinweis">Mindestlaufzeit 6 Monate, danach monatlich kündbar.</p></div>
    <div class="spalte spalte-sie" id="coaching"><h3>Sie machen es selbst: Coaching</h3>
      <article><header><h4>Einzeltermin</h4><p class="preis"><strong>75&nbsp;€</strong> 60 Minuten</p></header>
        ${liste(['Bei Ihnen im Lokal, an Ihrem Handy', 'Google-Profil fit machen: Öffnungszeiten, Fotos, Speisekarte', 'Auf Bewertungen richtig antworten', 'Mit Spickzettel zum Aufhängen'])}</article>
      <article><header><h4>Paket „Online sichtbar“</h4><p class="preis"><strong>199&nbsp;€</strong> 3 Termine</p></header>
        <ol class="termine"><li>Google-Profil und Bewertungen</li><li>Fotos, die Hunger machen, und eine aktuelle Speisekarte</li><li>Instagram und Facebook für Ihr Lokal</li></ol>
        <p class="satz">Je 60 Minuten, verteilt auf ca. 3 Monate. Fragen zwischendurch per WhatsApp.</p></article>
      <p class="hinweis">Auch ohne Website von uns buchbar. In Standard und Premium ist eine Coaching-Stunde schon dabei. Danach brauchen Sie etwa 15 Minuten pro Woche.</p></div>
  </div>
</div></section>

<section class="ablauf" id="ablauf"><div class="breit">
  <div class="kopfzeile"><h2>So läuft’s ab</h2><p>Von Ihnen brauchen wir nur 15 Minuten und ein paar Infos. Den Rest machen wir.</p></div>
  <ol class="weg">${schritte.map(([t, x, z]) => `<li><h3>${t}</h3><p>${x}</p>${z ? `<p class="zeit">${z}</p>` : ''}</li>`).join('')}</ol>
  <div class="brauchen"><div><h3>Was wir von Ihnen brauchen</h3><p id="bereit" aria-live="polite">Haken Sie ab, was Sie schon haben.</p></div>
    <div class="check">${brauchen.map((b, i) => `<label><input type="checkbox" name="bereit" id="bereit-${i}"><span>${b}</span></label>`).join('')}</div></div>
</div></section>

<section class="wir" id="wir"><div class="breit wir-innen">
  <div class="figuren"><img src="%%PORTRAET0%%" width="300" height="300" alt=""><img src="%%PORTRAET1%%" width="300" height="300" alt=""></div>
  <div><h2>Zwei Studenten, zwei Ansprechpartner</h2><p>Wir sind Fabian Spenger und Lukas <span class="ganz">Glawar-Barth</span> und machen Websites und Online-Auftritte für Lokale. Persönlich, aus der Gegend und mit festen Preisen. Sie haben immer mit uns beiden zu tun, nie mit einem Callcenter.</p></div>
</div></section>

<section class="fragen" id="fragen"><div class="breit fragen-innen">
  <h2>Häufige Fragen</h2>
  <div>${fragen.map(([f, a], i) => `<details${i ? '' : ' open'}><summary>${f}</summary><p>${a}</p></details>`).join('')}</div>
</div></section>

<section class="kontakt" id="kontakt"><div class="breit kontakt-innen">
  <div><h2>Reden wir über Ihr Lokal</h2><p>Rufen Sie uns an oder schreiben Sie uns. Das Kennenlernen und der Entwurf kosten Sie nichts, solange Sie ihn nicht freigeben.</p>
    <ul class="personen">${KONTAKT.personen.map(person).join('')}</ul>
    <p class="mail">E-Mail: ${KONTAKT.mail ? `<a href="mailto:${esc(KONTAKT.mail)}">${esc(KONTAKT.mail)}</a>` : offen('', 'Adresse')}</p></div>
  <div class="brief" id="anfrage"><label for="nachricht">Ihre Nachricht, aus dem Preisrechner vorbereitet</label>
    <textarea id="nachricht" name="nachricht" rows="13"></textarea>
    <div class="brief-knoepfe">${KONTAKT.whatsapp ? '<a class="knopf knopf-haupt" id="per-whatsapp" target="_blank" rel="noopener" href="#kontakt">In WhatsApp öffnen</a>' : ''}${KONTAKT.mail ? '<a class="knopf knopf-rand" id="per-mail" href="#kontakt">Als E-Mail öffnen</a>' : ''}<button class="knopf ${KONTAKT.whatsapp ? 'knopf-rand' : 'knopf-haupt'}" type="button" id="kopieren">Text kopieren</button><button class="knopf knopf-text" type="button" id="neu-fuellen" hidden>Wieder aus dem Preisrechner füllen</button></div>
    <p class="hinweis" id="kopiert" role="status">Der Text wird nicht automatisch verschickt. Sie senden ihn selbst.</p></div>
</div></section>
</main>

<footer class="fuss"><div class="breit">
  <details id="impressum"><summary>Impressum</summary><dl>
    <dt>Medieninhaber und Diensteanbieter</dt><dd>${offen(IMPRESSUM.inhaber, 'Name')}</dd><dt>Anschrift</dt><dd>${offen(IMPRESSUM.adresse, 'Adresse')}</dd>
    <dt>Kontakt</dt><dd>${KONTAKT.mail ? esc(KONTAKT.mail) : offen('', 'E-Mail')}</dd><dt>Unternehmensgegenstand</dt><dd>${offen(IMPRESSUM.gewerbe, 'Gewerbe')}</dd><dt>Gewerbebehörde</dt><dd>${offen(IMPRESSUM.behoerde, 'Behörde')}</dd>${IMPRESSUM.uid ? `<dt>UID-Nummer</dt><dd>${esc(IMPRESSUM.uid)}</dd>` : ''}
    <dt>Grundlegende Richtung</dt><dd>Information über unsere Leistungen: Websites, Betreuung und Coaching für Lokale.</dd></dl></details>
  <details id="datenschutz"><summary>Datenschutz</summary>
    <p>Diese Seite setzt keine Cookies, verwendet keine Analyse-Dienste und lädt keine Schriften oder Skripte von fremden Servern. Was Sie im Preisrechner oder im Namensfeld eingeben, bleibt in Ihrem Browser und wird nicht an uns übertragen.</p>
    <p>Wenn Sie uns anrufen oder schreiben, verwenden wir Ihre Angaben, um Ihre Anfrage zu beantworten und ein Angebot vorzubereiten. Für Nachrichten über WhatsApp gelten zusätzlich die Bestimmungen von WhatsApp.</p>
    <p>Verantwortlich: ${offen(IMPRESSUM.inhaber, 'Name')}. Hosting: ${offen(IMPRESSUM.hosting, 'Anbieter')}. Der Hosting-Anbieter verarbeitet beim Aufruf technisch notwendige Daten wie die IP-Adresse.</p>
    <p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch. Beschwerden nimmt die Österreichische Datenschutzbehörde entgegen.</p></details>
  <p class="klein">Das Lokal im 3D-Modell ist ein erfundenes Beispiel. Kein Versprechen für bestimmte Plätze bei Google oder bestimmte Umsätze.</p>
  <p class="klein">Spenger &amp; <span class="ganz">Glawar-Barth</span>, Websites &amp; Coaching für Lokale${LIVE ? '' : ' <span class="fehlt">Entwurf: Kontaktdaten und Impressum fehlen noch</span>'}</p>
</div></footer>`;

export const head = () => `<title>Websites für Lokale</title>
<meta name="claude:search" content="Website von Fabian Spenger und Lukas Glawar-Barth: Websites, Betreuung und Coaching für Lokale, Cafés und Restaurants. Mit 3D-Modell, drei Paketen (Start 390 €, Standard 690 €, Premium 990 €), Preisrechner, Ablauf, Fragen und Kontakt.">
<meta name="description" content="Websites für Lokale, Cafés und kleine Restaurants in ${esc(KONTAKT.region)}. Pakete ab 390 €, Betreuung ab 12 € im Monat. Sie zahlen erst, wenn Ihnen der Entwurf gefällt.">
${LIVE ? '' : '<meta name="robots" content="noindex">'}`;
