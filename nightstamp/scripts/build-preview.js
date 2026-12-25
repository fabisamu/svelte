// Baut preview.html: die ganze Website in einer Datei, ohne Server.
// Anmeldung, KI und Zahlung brauchen den Server und melden das in der Vorschau.
import { readFileSync, writeFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const font = (path) => readFileSync(new URL(`../public${path}`, import.meta.url)).toString('base64');
const json = (value) => JSON.stringify(value).replace(/</g, '\\u003c');

const server = read('server.js');
const venues = JSON.parse(read('data/venues.json'));
const events = JSON.parse(read('data/events.json'));

const css = read('public/styles.css').replace(
	/url\(["']?(\/fonts\/[^"')]+)["']?\)/g,
	(_, path) => `url(data:font/woff2;base64,${font(path)})`
);

const icon = `data:image/svg+xml;base64,${Buffer.from(read('public/icon.svg')).toString('base64')}`;

const data = {
	today: events.updated,
	updated: events.updated,
	cities: venues.cities,
	venues: venues.venues,
	events: events.events.map((e) => ({ ...e, going: 0, live: null })),
	prices: prices(),
	features: { ai: false, pay: false, aiFree: 5, aiPremium: 50 },
	operator: {},
	me: null
};

/** Die Preise stehen nur in server.js, damit es keine zweite Stelle zum Pflegen gibt. */
function prices() {
	const block = server.slice(server.indexOf('const PLANS = {')).split('\n};')[0];
	const plans = [...block.matchAll(/(\w+): \{ cents: (\d+), student: (\d+)/g)];
	if (!plans.length) throw new Error('PLANS in server.js nicht gefunden');
	return Object.fromEntries(plans.map(([, id, cents, student]) => [id, { cents: +cents, student: +student }]));
}

const mock = `
/* Vorschau ohne Server: Die Daten sind eingebettet. */
(function () {
  var DATA = ${json(data)};
  var d = new Date(), iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  if (iso > DATA.today) DATA.today = iso;
  DATA.events = DATA.events.filter(function (e) { return e.date >= DATA.today; });
  function res(status, body) { return Promise.resolve({ ok: status < 400, status: status, json: function () { return Promise.resolve(body); } }); }
  window.fetch = function (url) {
    if (url === '/api/data') return res(200, JSON.parse(JSON.stringify(DATA)));
    if (url === '/api/auth/start') return res(503, { error: 'mail_not_configured' });
    return res(503, { error: 'server_error' });
  };
})();`;

const script = (code) => `<script>${code.replace(/<\/script/gi, '<\\/script')}</script>`;

const html = read('public/index.html')
	.replace(/<link rel="preload"[^>]*>\n/, '')
	.replace('href="/icon.svg"', () => `href="${icon}"`)
	.replace('<link rel="stylesheet" href="/styles.css">', () => `<style>${css}</style>`)
	.replace(/<script src="[^"]+" defer><\/script>\n/g, '')
	.replace('</body>', () =>
		[mock, ...['legal', 'poster', 'swipe', 'app'].map((name) => read(`public/${name}.js`))]
			.map(script)
			.join('\n') + '\n</body>'
	);

writeFileSync(new URL('../preview.html', import.meta.url), html);
console.log(`preview.html: ${Math.round(html.length / 1024)} KB, ${data.events.length} Events`);
