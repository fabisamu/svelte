#!/usr/bin/env node
/* Baut preview.html: eine einzelne Datei ohne Server, zum Ansehen und Weitergeben.
   Schriften und Icon sind eingebettet, die Clubs und Events kommen aus data/.
   Ein kleines Beispiel-Backend im Browser ersetzt den Server: Anmelden geht ohne E-Mail,
   Lena, Jonas, Mira, Kim und Alex sind Beispielprofile, und nichts wird gespeichert.
   Aufruf: npm run preview */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = (f) => path.join(root, 'public', f);
const read = (f) => fs.readFileSync(f, 'utf8');

/* ---------- Stylesheet mit eingebetteten Schriften ---------- */
let css = read(pub('styles.css')).replace(/url\(\/fonts\/([^)]+\.woff2)\)/g, (_, f) =>
	'url(data:font/woff2;base64,' + fs.readFileSync(pub('fonts/' + f)).toString('base64') + ')'
);
css = css.replace(/100(svh|vh)/g, (_, unit) => `100${unit} - var(--pv)`); // der Hinweis oben nimmt dem Stapel Platz weg
css += `
:root{--pv:calc(2.9rem + env(safe-area-inset-top))}
@media (max-width:59.99rem){.top{padding-top:.4rem}}
.pvbanner{display:flex;align-items:center;justify-content:center;gap:.8rem;height:var(--pv);margin:0;background:var(--surface);padding:env(safe-area-inset-top) 1rem 0;font-size:.82rem;line-height:1.25}
.pvbanner button{flex:none;min-height:2.1rem;border:1px solid var(--line);border-radius:999px;background:none;color:var(--ink);padding:.2rem .8rem;font:inherit;font-weight:700;white-space:nowrap;cursor:pointer}`;

/* ---------- Seite aus index.html ---------- */
const index = read(pub('index.html'));
const body = index.slice(index.indexOf('<body>') + 6, index.indexOf('</body>')).trim();
const icon = 'data:image/svg+xml;base64,' + fs.readFileSync(pub('icon.svg')).toString('base64');

/* ---------- Daten ---------- */
const venues = JSON.parse(read(path.join(root, 'data/venues.json')));
const events = JSON.parse(read(path.join(root, 'data/events.json')));
const server = read(path.join(root, 'server.js'));
const plans = {};
for (const m of server.matchAll(/^\t(week|month|year): \{ cents: (\d+), student: (\d+)/gm)) plans[m[1]] = { cents: +m[2], student: +m[3] };
if (Object.keys(plans).length !== 3) throw new Error('PLANS in server.js nicht gefunden');

const DATA = {
	updated: events.updated,
	cities: venues.cities,
	venues: venues.venues,
	events: events.events,
	prices: plans,
	games: JSON.parse(read(path.join(root, 'data/games.json'))).games
};

/* ---------- Beispiel-Backend (läuft im Browser) ---------- */
function mock(DATA) {
	var pad = function (n) { return String(n).padStart(2, '0'); };
	var d = new Date(), today = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
	var EVENTS = DATA.events.filter(function (e) { return e.date >= today; });
	var byId = {};
	EVENTS.forEach(function (e) { byId[e.id] = e; });
	// Die Beispielprofile gehen zu den nächsten Terminen der jeweiligen Stadt
	var pick = function (city, i) {
		var own = EVENTS.filter(function (e) { return DATA.venues.some(function (v) { return v.id === e.venue && v.city === city; }); });
		return own[i] ? [own[i].id] : [];
	};

	// Beispielprofile. Sie gibt es nur in dieser Vorschau.
	var PEOPLE = [
		{ id: 'demo-lena', name: 'Lena', gender: 'w', code: 'LENA24', findable: true, adult: true, going: pick('graz', 1).concat(pick('graz', 3), pick('wien', 0)) },
		{ id: 'demo-jonas', name: 'Jonas', gender: 'm', code: 'J0NAS7', findable: true, adult: true, going: pick('graz', 1).concat(pick('wien', 1)) },
		{ id: 'demo-mira', name: 'Mira', gender: 'w', code: 'M1RA55', findable: true, adult: true, going: pick('graz', 2).concat(pick('linz', 0)) },
		{ id: 'demo-kim', name: 'Kim', gender: 'd', code: 'K1MK1M', findable: true, adult: true, going: [] },
		{ id: 'demo-alex', name: 'Alex', gender: 'm', code: 'ALEX99', findable: true, adult: true, going: pick('salzburg', 0) }
	];
	var P = {};
	PEOPLE.forEach(function (p) { P[p.id] = p; });

	var account = null; // angelegtes Konto (bleibt bis zum Neuladen)
	var pending = null; // Registrierung, die auf den Link wartet
	var session = false;

	function res(status, body) {
		return Promise.resolve({ ok: status < 400, status: status, json: function () { return Promise.resolve(JSON.parse(JSON.stringify(body))); } });
	}
	function err(status, code) { return res(status, { error: code }); }
	function person(p) { return { id: p.id, name: p.name, gender: p.gender }; }
	function rel(p) {
		var u = account;
		if (u.friends[p.id]) return 'friend';
		if (u.reqOut[p.id]) return 'out';
		if (u.reqIn[p.id]) return 'in';
		return 'none';
	}
	function me() {
		if (!session || !account) return null;
		var u = account;
		return {
			email: u.email, name: u.name, gender: u.gender, needsProfile: false, code: u.code, findable: u.findable, shareGoing: u.shareGoing,
			adult: u.adult, studentEligible: false, premium: u.premium ? { plan: 'month', until: Date.now() + 30 * 86400000, renews: true } : null, billing: false, going: Object.keys(u.going), reminders: [], reports: u.reports
		};
	}
	function list(map) { return Object.keys(map).map(function (id) { return P[id]; }).filter(Boolean); }
	function social() {
		if (!session || !account) return null;
		var u = account;
		return {
			friends: list(u.friends).map(function (p) { var x = person(p); x.going = p.going.filter(function (id) { return byId[id]; }); return x; })
				.sort(function (a, b) { return a.name.localeCompare(b.name, 'de'); }),
			incoming: list(u.reqIn).map(person),
			outgoing: list(u.reqOut).map(person),
			blocked: list(u.blocked).map(person)
		};
	}
	function goingCount(id) {
		var n = account && account.going[id] ? 1 : 0;
		PEOPLE.forEach(function (p) { if (p.going.indexOf(id) !== -1) n++; });
		return n;
	}
	function data() {
		return {
			today: today, updated: DATA.updated, cities: DATA.cities, venues: DATA.venues,
			events: EVENTS.map(function (e) {
				var x = {}; for (var k in e) x[k] = e[k];
				x.going = goingCount(e.id); x.liveNight = e.date === today; x.live = null;
				return x;
			}),
			stats: { events: EVENTS.length, clubs: DATA.venues.length, cities: DATA.cities.length, members: 0 },
			features: { ai: false, pay: false, aiFree: 5, aiPremium: 50 },
			prices: DATA.prices, operator: {}, me: me(), social: social()
		};
	}
	function cleanName(s) {
		s = String(s || '').normalize('NFC').replace(/\s+/g, ' ').trim();
		return s.length >= 2 && s.length <= 24 && /^\p{L}[\p{L}\p{M}\p{N} .'’-]*$/u.test(s) ? s : null;
	}
	function age(birth) {
		var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birth || '');
		if (!m) return null;
		var a = d.getFullYear() - +m[1];
		if (d.getMonth() + 1 < +m[2] || (d.getMonth() + 1 === +m[2] && d.getDate() < +m[3])) a--;
		return a >= 0 && a < 120 ? a : null;
	}
	function reply() { return res(200, { ok: true, me: me(), social: social() }); }
	function other(id) { return P[id] || null; }

	var routes = {
		'/api/data': function () { return res(200, data()); },
		'/api/auth/start': function (b) {
			if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(b.email || '')) return err(400, 'bad_email');
			if (b.mode === 'login') {
				if (!account || account.email !== b.email.toLowerCase()) return res(200, { ok: true, devNoAccount: true });
				pending = null;
				return res(200, { ok: true, devLink: '?confirm=preview' });
			}
			var name = cleanName(b.name);
			if (!name) return err(400, 'bad_name');
			if (['m', 'w', 'd'].indexOf(b.gender) === -1) return err(400, 'bad_gender');
			var a = age(b.birthdate);
			if (a === null) return err(400, 'bad_birthdate');
			if (a < 16) return err(403, 'too_young');
			if (b.privacy !== true) return err(400, 'privacy_required');
			pending = { email: b.email.toLowerCase(), name: name, gender: b.gender, adult: a >= 18, findable: !!b.findable && a >= 18 };
			return res(200, { ok: true, devLink: '?confirm=preview' });
		},
		'/api/auth/confirm': function () {
			var created = false;
			if (pending) {
				account = {
					email: pending.email, name: pending.name, gender: pending.gender, adult: pending.adult, findable: pending.findable, shareGoing: true,
					code: 'NEU' + String(Math.floor(Math.random() * 900) + 100).replace(/[01]/g, '7'), going: {}, reports: {},
					friends: { 'demo-lena': 1, 'demo-jonas': 1 }, reqIn: { 'demo-mira': 1 }, reqOut: {}, blocked: {}
				};
				pending = null;
				created = true;
			} else if (!account) return err(400, 'link_invalid');
			session = true;
			return res(200, { ok: true, created: created, me: me() });
		},
		'/api/auth/logout': function () { session = false; return res(200, { ok: true }); },
		'/api/me/delete': function () { session = false; account = null; return res(200, { ok: true }); },
		'/api/going': function (b) {
			var e = byId[b.eventId];
			if (!e) return err(404, 'no_event');
			if (e.age >= 18 && !account.adult) return err(403, 'adults_only');
			if (b.on) account.going[e.id] = 1; else delete account.going[e.id];
			return res(200, { ok: true, going: goingCount(e.id), me: me() });
		},
		'/api/report': function (b) {
			var e = byId[b.eventId];
			if (!e) return err(404, 'no_event');
			if (e.date !== today) return err(409, 'not_tonight');
			if (!account.going[e.id]) return err(403, 'not_going');
			account.reports[e.id] = b.level;
			return res(200, { ok: true, live: null, me: me() });
		},
		'/api/reminder': function () { return err(402, 'premium_required'); },
		'/api/checkout': function () { return err(503, 'pay_not_configured'); },
		'/api/billing': function () { return err(503, 'pay_not_configured'); },
		'/api/chat': function () { return err(503, 'ai_not_configured'); },
		'/api/games/deck': function (b) {
			if (!account.adult) return err(403, 'adults_only');
			var g = Object.prototype.hasOwnProperty.call(DATA.games, b.game) ? DATA.games[b.game] : null;
			if (!g) return err(404, 'no_game');
			var full = !g.premium || account.premium;
			return res(200, { game: b.game, premium: g.premium, preview: !full, total: g.cards.length, cards: full ? g.cards : g.cards.slice(0, g.preview || 3) });
		},
		'/api/profile': function (b) {
			if ('name' in b) { var n = cleanName(b.name); if (!n) return err(400, 'bad_name'); account.name = n; }
			if ('gender' in b) { if (['m', 'w', 'd'].indexOf(b.gender) === -1) return err(400, 'bad_gender'); account.gender = b.gender; }
			if (typeof b.findable === 'boolean') account.findable = b.findable && account.adult;
			if (typeof b.shareGoing === 'boolean') account.shareGoing = b.shareGoing;
			if (b.newCode === true) account.code = 'NEU' + String(Math.floor(Math.random() * 900) + 100).replace(/[01]/g, '7');
			return reply();
		},
		'/api/friends/search': function (b) {
			var raw = String(b.q || ''), q = raw.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
			var code = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
			var found = PEOPLE.filter(function (p) {
				if (account.blocked[p.id]) return false;
				return p.code === code || (q.length >= 2 && p.findable && p.name.toLowerCase().indexOf(q) !== -1);
			});
			return res(200, { results: found.map(function (p) { var x = person(p); x.rel = rel(p); return x; }) });
		},
		'/api/friends/code': function (b) {
			var code = String(b.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
			if (code === account.code) return err(409, 'own_code');
			var p = PEOPLE.filter(function (x) { return x.code === code && !account.blocked[x.id]; })[0];
			if (!p) return err(404, 'no_code');
			var x = person(p); x.rel = rel(p);
			return res(200, { person: x });
		},
		'/api/friends/request': function (b) {
			var p = other(b.id);
			if (!p) return err(404, 'no_person');
			if (account.blocked[p.id]) return err(409, 'blocked');
			if (account.reqIn[p.id] || (b.code && b.code === p.code)) { delete account.reqIn[p.id]; delete account.reqOut[p.id]; account.friends[p.id] = 1; }
			else if (!account.friends[p.id]) account.reqOut[p.id] = 1;
			return reply();
		},
		'/api/friends/respond': function (b) {
			var p = other(b.id);
			if (!p) return err(404, 'no_person');
			if (account.reqIn[p.id]) { delete account.reqIn[p.id]; if (b.accept) account.friends[p.id] = 1; }
			return reply();
		},
		'/api/friends/remove': function (b) {
			delete account.friends[b.id]; delete account.reqOut[b.id];
			return reply();
		},
		'/api/friends/block': function (b) {
			if (!other(b.id)) return err(404, 'no_person');
			if (b.on === false) delete account.blocked[b.id];
			else { delete account.friends[b.id]; delete account.reqIn[b.id]; delete account.reqOut[b.id]; account.blocked[b.id] = 1; }
			return reply();
		}
	};
	var open = { '/api/data': 1, '/api/auth/start': 1, '/api/auth/confirm': 1, '/api/auth/logout': 1 };

	window.fetch = function (url, opts) {
		var r = routes[url];
		if (!r) return err(404, 'server_error');
		if (!open[url] && !(session && account)) return err(401, 'login_required');
		var b = {};
		try { b = opts && opts.body ? JSON.parse(opts.body) : {}; } catch (e) { b = {}; }
		return new Promise(function (ok) { setTimeout(function () { ok(r(b)); }, 120); });
	};

	// Premium zum Ausprobieren ein- und ausschalten (nur in der Vorschau; echte Zahlung gibt es hier nicht).
	function say(msg) {
		var el = document.getElementById('toast');
		el.innerHTML = '<span></span>';
		el.firstChild.textContent = msg;
		el.classList.add('show');
		setTimeout(function () { el.classList.remove('show'); }, 3600);
	}
	document.addEventListener('click', function (e) {
		var b = e.target.closest && e.target.closest('#pv-prem');
		if (!b) return;
		if (!(session && account)) { say('Registrier dich zuerst, dann kannst du Premium hier testen.'); return; }
		account.premium = !account.premium;
		b.textContent = account.premium ? 'Premium-Test beenden' : 'Premium testen';
		say(account.premium ? 'Vorschau: Premium ist zum Testen an. Es wird nichts bezahlt.' : 'Vorschau: Premium ist wieder aus.');
		var r = document.createElement('button');
		r.type = 'button'; r.hidden = true; r.setAttribute('data-action', 'retry');
		document.body.appendChild(r); r.click(); r.remove();
	});
	document.addEventListener('click', function (e) {
		var b = e.target.closest && e.target.closest('[data-action="logout"],[data-action="delete-yes"]');
		if (b && account) { account.premium = false; var p = document.getElementById('pv-prem'); if (p) p.textContent = 'Premium testen'; }
	}, true);

	// Herunterladen ist in der Vorschau gesperrt: den Export als Hinweis erklären statt ins Leere zu klicken.
	document.addEventListener('click', function (e) {
		var a = e.target.closest && e.target.closest('#export');
		if (!a) return;
		e.preventDefault();
		say('Vorschau: Auf der echten Seite lädt das eine Datei mit allen deinen Daten herunter.');
	}, true);
}

/* ---------- App-Skript mit Vorschau-Texten ---------- */
let app = read(pub('app.js'));
const swap = (from, to) => {
	if (!app.includes(from)) throw new Error('Text nicht gefunden: ' + from);
	app = app.replace(from, to);
};
swap("sentDev: 'Entwicklungsmodus: Es ist kein E-Mail-Versand eingerichtet. Der Link steht auch im Server-Log.',",
	"sentDev: 'Vorschau: Hier wird keine E-Mail verschickt. Tipp einfach auf den Button.',");
swap("sentDev: 'Development mode: no email service is set up. The link is also in the server log.',",
	"sentDev: 'Preview: no email is sent here. Just tap the button.',");
const scripts = ['legal', 'poster', 'swipe'].map((name) => read(pub(name + '.js')));
const noClose = (s) => s.replace(/<\/script/gi, '<\\/script');

const search =
	'Nightstamp ist eine Ausgeh-Seite für Graz, Wien, Linz, Salzburg und Innsbruck: echte Clubnächte und Konzerte als Stapel gezeichneter Plakate zum Wischen, ' +
	'Zusagen per Stempel, „Freunde finden“, bei dem andere nur Name und Geschlecht sehen, und drei Trinkspiele ab 18. ' +
	'Nachtblau, kräftige Druckfarben je Musikrichtung, pinker Stempel. Diese Vorschau läuft ohne Server mit Beispielprofilen.';

const html = `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
<title>Nightstamp zum Wischen</title>
<meta name="claude:search" content="${search.replace(/"/g, '&quot;')}">
<meta name="theme-color" content="#0E1030">
<meta name="color-scheme" content="dark">
<link rel="icon" href="${icon}" type="image/svg+xml">
<style>
${css}
</style>
</head>
<body>
<p class="pvbanner"><span><b>Vorschau</b> mit Beispielprofilen. Nach dem Neuladen ist alles weg.</span><button type="button" id="pv-prem">Premium testen</button></p>
${body}
<script>
(${noClose(mock.toString())})(${noClose(JSON.stringify(DATA))});
</script>
${[...scripts, app].map((code) => '<script>' + noClose(code) + '</script>').join('\n')}
</body>
</html>
`;
fs.writeFileSync(path.join(root, 'preview.html'), html);
console.log('preview.html geschrieben (' + Math.round(html.length / 1024) + ' KB, ' + DATA.events.length + ' Events).');
