/* Nightstamp – Wischen. Bewegt den Plakatstapel und die Blätter, die von unten hereinkommen.
   Kennt keine Events: app.js sagt, welche Karten es gibt, und erfährt, wohin gewischt wurde. */
(function () {
  'use strict';

  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  function buzz(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (err) { /* nicht jedes Gerät kann das */ } }

  /* Feder: führt value nach 0 und ruft step(value) in jedem Bild auf */
  function spring(from, velocity, step, done) {
    var x = from, v = velocity, last = 0, raf = 0;
    if (calm.matches) { step(0); if (done) done(); return function () {}; }
    function tick(now) {
      var dt = last ? Math.min(0.032, (now - last) / 1000) : 0.016;
      last = now;
      for (var i = 0; i < 4; i++) { v += (-380 * x - 32 * v) * dt / 4; x += v * dt / 4; }
      if (Math.abs(x) < 0.0015 && Math.abs(v) < 0.02) { step(0); if (done) done(); return; }
      step(x);
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return function () { cancelAnimationFrame(raf); };
  }

  /* opts.list()        → Karten in Reihenfolge: [{id, html, tilt}]
     opts.commit(id,d)  ← gewischt: 1 rechts, -1 links
     opts.changed()     ← oberste Karte ist eine andere
     opts.plain         → ohne Stempel, beide Richtungen sind gleich (Spielkarten) */
  function deck(el, opts) {
    var DEPTH = 4, k = 0, stopK = null, drag = null, busy = false;

    function cards() { return Array.prototype.slice.call(el.querySelectorAll('.card:not(.out)')); }
    function top() { return el.querySelector('.card[data-pos="0"]:not(.out)'); }
    function setK(x) { k = x; el.style.setProperty('--k', x.toFixed(4)); }
    function settle(from, v) { if (stopK) stopK(); stopK = spring(from, v || 0, setK); }
    function place(card, x, y, r) {
      card.style.setProperty('--x', x + 'px');
      card.style.setProperty('--y', y + 'px');
      card.style.setProperty('--r', r + 'deg');
      var s = Math.max(-1, Math.min(1, x / (el.clientWidth * 0.3)));
      card.style.setProperty('--yes', Math.max(0, s).toFixed(3));
      card.style.setProperty('--no', Math.max(0, -s).toFixed(3));
    }
    function make(item) {
      var c = document.createElement('div');
      c.className = 'card';
      c.setAttribute('data-id', item.id);
      c.style.setProperty('--tilt', item.tilt + 'deg');
      c.innerHTML = item.html;
      return c;
    }
    function sync() {
      var want = opts.list().slice(0, DEPTH), have = {}, keep = {};
      cards().forEach(function (c) { have[c.getAttribute('data-id')] = c; });
      want.forEach(function (it, i) {
        var c = have[it.id];
        if (!c) { c = make(it); el.appendChild(c); }
        keep[it.id] = 1;
        c.setAttribute('data-pos', i);
        c.style.setProperty('--p', i);
        c.style.zIndex = 10 - i;
        if (i) { c.setAttribute('inert', ''); c.setAttribute('aria-hidden', 'true'); }
        else { c.removeAttribute('inert'); c.removeAttribute('aria-hidden'); }
      });
      Object.keys(have).forEach(function (id) { if (!keep[id]) have[id].remove(); });
      el.classList.toggle('done', !want.length);
    }
    function reset() { el.querySelectorAll('.card').forEach(function (c) { c.remove(); }); if (stopK) stopK(); setK(0); drag = null; busy = false; sync(); }

    /* Karten der Reihe nach austeilen, wenn die Stadt oder die Musik wechselt */
    function deal(dir) {
      reset();
      if (calm.matches) return;
      cards().slice(0, 3).reverse().forEach(function (c, i) {
        c.animate([{ translate: (dir * 115) + '% 2rem', rotate: (dir * 9) + 'deg' }, { translate: '0 0', rotate: '0deg' }], { duration: 420, delay: i * 70, easing: 'cubic-bezier(.2,.85,.25,1)', fill: 'backwards' });
      });
    }

    function throwOut(card, dir, vx, vy) {
      var w = window.innerWidth, x = parseFloat(card.style.getPropertyValue('--x')) || 0, y = parseFloat(card.style.getPropertyValue('--y')) || 0, r = parseFloat(card.style.getPropertyValue('--r')) || 0;
      card.classList.add('out');
      card.setAttribute('inert', '');
      card.style.zIndex = 20;
      if (calm.matches) { card.remove(); return; }
      var stamped = dir > 0 && !opts.plain, hold = stamped ? 260 : 0, far = dir * (w * 0.5 + el.clientWidth * 0.75);
      var T = function (a, b, c) { return 'translate3d(' + a + 'px,' + b + 'px,0) rotate(' + c + 'deg)'; };
      // Der Stempel sitzt kurz, bevor das Plakat verschwindet
      var frames = stamped
        ? [{ transform: T(x, y, r) }, { transform: T(x * 0.9, y, r), offset: 0.42, easing: 'cubic-bezier(.5,0,.8,.4)' }, { transform: T(far, y + vy * 90 - 30, r + dir * 14) }]
        : [{ transform: T(x, y, r), easing: 'cubic-bezier(.4,.1,.7,.7)' }, { transform: T(far, y + vy * 120 + 40, r + dir * 16) }];
      var dur = stamped ? hold + 330 : Math.max(200, Math.min(380, Math.abs(far - x) / Math.max(1.6, Math.abs(vx))));
      card.animate(frames, { duration: dur, fill: 'forwards' }).onfinish = function () { card.remove(); };
    }

    function commit(dir, vx, vy) {
      var card = top();
      if (!card || busy) return false;
      var id = card.getAttribute('data-id');
      if (dir > 0 && !opts.plain) {
        card.style.setProperty('--yes', 1);
        card.classList.add('stamped');
        buzz(18);
      } else card.style.setProperty('--no', 1);
      card.style.setProperty('--no', dir > 0 ? 0 : 1);
      throwOut(card, dir, vx || 0, vy || 0);
      opts.commit(id, dir);
      sync();
      settle(k - 1, 0);
      opts.changed();
      return true;
    }

    /* Zurückholen: die Karte kommt von der Seite zurück, auf der sie verschwunden ist */
    function bring(dir) {
      sync();
      var card = top();
      if (!card) return;
      settle(1, 0);
      opts.changed();
      if (calm.matches) return;
      card.animate([{ translate: (dir * 130) + '% 1rem', rotate: (dir * 14) + 'deg' }, { translate: '0 0', rotate: '0deg' }], { duration: 380, easing: 'cubic-bezier(.2,.85,.25,1)' });
    }

    /* Einmal kurz anstupsen, damit man sieht, dass sich der Stapel bewegen lässt */
    function nudge() {
      var card = top();
      if (!card || calm.matches || drag) return;
      var t0 = 0, dead = false;
      function stop() { dead = true; }
      el.addEventListener('pointerdown', stop, { once: true });
      function tick(now) {
        if (dead || !card.isConnected || card.classList.contains('out')) return;
        if (!t0) t0 = now;
        var q = (now - t0) / 1500;
        if (q >= 1) { place(card, 0, 0, 0); setK(0); return; }
        var x = Math.sin(q * 6.283) * (1 - q * 0.35) * el.clientWidth * 0.17;
        place(card, x, 0, x / el.clientWidth * 14);
        setK(Math.min(1, Math.abs(x) / (el.clientWidth * 0.45)));
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    el.addEventListener('pointerdown', function (evt) {
      if (evt.button || drag) return;
      var card = evt.target.closest ? evt.target.closest('.card') : null;
      if (!card || card.classList.contains('out') || card.getAttribute('data-pos') !== '0') return;
      var box = card.getBoundingClientRect();
      drag = { id: evt.pointerId, card: card, x0: evt.clientX, y0: evt.clientY, on: false, side: evt.clientY > box.top + box.height / 2 ? -1 : 1, past: 0, pts: [[evt.timeStamp, evt.clientX, evt.clientY]] };
    });
    el.addEventListener('pointermove', function (evt) {
      if (!drag || evt.pointerId !== drag.id) return;
      var dx = evt.clientX - drag.x0, dy = evt.clientY - drag.y0;
      if (!drag.on) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (evt.pointerType !== 'mouse' && Math.abs(dy) > Math.abs(dx)) { drag = null; return; }
        drag.on = true;
        drag.x0 = evt.clientX; drag.y0 = evt.clientY; dx = dy = 0;
        if (stopK) stopK();
        try { el.setPointerCapture(evt.pointerId); } catch (err) { /* Zeiger schon weg */ }
        drag.card.classList.add('held');
      }
      drag.pts.push([evt.timeStamp, evt.clientX, evt.clientY]);
      if (drag.pts.length > 6) drag.pts.shift();
      var w = el.clientWidth;
      place(drag.card, dx, dy * 0.45, drag.side * dx / w * 16);
      setK(Math.min(1, Math.abs(dx) / (w * 0.55)));
      var past = dx > w * 0.3 ? 1 : dx < -w * 0.3 ? -1 : 0;
      if (past !== drag.past) { if (past && !opts.plain) buzz(8); drag.past = past; }
    });
    function release(evt, cancelled) {
      if (!drag || evt.pointerId !== drag.id) return;
      var d = drag;
      drag = null;
      if (!d.on) return;
      d.card.classList.remove('held');
      // Der Klick nach dem Ziehen soll das Plakat nicht öffnen
      var eat = function (e) { e.preventDefault(); e.stopPropagation(); };
      window.addEventListener('click', eat, { capture: true, once: true });
      setTimeout(function () { window.removeEventListener('click', eat, true); }, 60);

      var a = d.pts[0], b = d.pts[d.pts.length - 1], dt = Math.max(8, b[0] - a[0]);
      var vx = evt.timeStamp - b[0] > 90 ? 0 : (b[1] - a[1]) / dt, vy = (b[2] - a[2]) / dt, dx = evt.clientX - d.x0, w = el.clientWidth;
      var aim = dx + vx * 260;
      var dir = cancelled ? 0 : aim > w * 0.36 && dx > 24 ? 1 : aim < -w * 0.36 && dx < -24 ? -1 : 0;
      if (dir && commit(dir, vx, vy)) return;
      var x = dx, y = (evt.clientY - d.y0) * 0.45, r = d.side * dx / w * 16, k0 = k;
      spring(1, x ? vx * 1000 / x : 0, function (q) { if (!drag || drag.card !== d.card) { place(d.card, x * q, y * q, r * q); setK(k0 * Math.max(0, Math.min(1, Math.abs(q)))); } });
    }
    el.addEventListener('pointerup', function (evt) { release(evt, false); });
    el.addEventListener('pointercancel', function (evt) { release(evt, true); });
    el.addEventListener('dragstart', function (evt) { evt.preventDefault(); });

    sync();
    return { sync: sync, reset: reset, deal: deal, commit: commit, bring: bring, nudge: nudge, top: function () { var c = top(); return c ? c.getAttribute('data-id') : null; } };
  }

  /* Blatt von unten: am Griff nach unten ziehen schließt es */
  function sheet(box, close) {
    var grip = box.querySelector('.grip');
    if (!grip) return;
    var d = null;
    grip.addEventListener('pointerdown', function (evt) {
      if (evt.button) return;
      d = { y0: evt.clientY, t0: evt.timeStamp, y: 0 };
      grip.setPointerCapture(evt.pointerId);
      box.style.transition = 'none';
    });
    grip.addEventListener('pointermove', function (evt) {
      if (!d) return;
      d.y = Math.max(0, evt.clientY - d.y0);
      box.style.transform = 'translateY(' + d.y + 'px)';
    });
    function end(evt) {
      if (!d) return;
      var y = d.y, v = y / Math.max(1, evt.timeStamp - d.t0);
      d = null;
      box.style.transition = '';
      if (y > box.clientHeight * 0.3 || (v > 0.6 && y > 40)) {
        box.style.transform = 'translateY(105%)';
        setTimeout(close, calm.matches ? 0 : 200);
      } else box.style.transform = '';
    }
    grip.addEventListener('pointerup', end);
    grip.addEventListener('pointercancel', end);
  }

  /* Städte: das Wort, das links einrastet, ist gewählt */
  function strip(el, picked) {
    var timer = 0, mute = 0;
    function items() { return Array.prototype.slice.call(el.children); }
    function pad() { return parseFloat(getComputedStyle(el).paddingLeft) || 0; }
    function near() {
      var best = null, dist = 1e9, p = pad();
      items().forEach(function (it) { var q = Math.abs(it.offsetLeft - el.offsetLeft - p - el.scrollLeft); if (q < dist) { dist = q; best = it; } });
      return best;
    }
    function to(id, smooth) {
      var it = items().filter(function (x) { return x.getAttribute('data-city') === id; })[0];
      if (!it || el.scrollWidth <= el.clientWidth + 2) return;
      mute = Date.now() + (smooth ? 700 : 60);
      el.scrollTo({ left: it.offsetLeft - el.offsetLeft - pad(), behavior: smooth && !calm.matches ? 'smooth' : 'auto' });
    }
    el.addEventListener('scroll', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        if (Date.now() < mute || el.scrollWidth <= el.clientWidth + 2) return;
        var it = near();
        if (it) picked(it.getAttribute('data-city'));
      }, 110);
    }, { passive: true });
    return { to: to };
  }

  window.NS_SWIPE = { deck: deck, sheet: sheet, strip: strip };
})();
