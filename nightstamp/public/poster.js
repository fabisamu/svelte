/* Nightstamp – Plakate. Jedes Event bekommt ein gedrucktes Clubplakat, gezeichnet aus seinen Daten.
   Es gibt keine Fotos, weil wir keine echten haben. Das Motiv kommt aus der Musikrichtung,
   die Einzelheiten aus der Event-ID: dasselbe Event sieht immer gleich aus.
   Farben je Plakat: Genrefarbe, Nachtblau (a), Papierweiß (b), Zwischenton (c), Genrefarbe als Fläche (g). */
(function () {
  'use strict';

  function hash(s) {
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var x = Math.imul(a ^ (a >>> 15), 1 | a);
      x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    };
  }
  function n(x) { return Math.round(x * 10) / 10; }
  function circle(x, y, r, c) { return '<circle class="' + c + '" cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '"/>'; }
  function rect(x, y, w, h, c) { return '<rect class="' + c + '" x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '"/>'; }
  function poly(pts, c) { return '<polygon class="' + c + '" points="' + pts.map(function (p) { return n(p[0]) + ',' + n(p[1]); }).join(' ') + '"/>'; }

  function safe(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  var uid = 0;

  /* Alle Motive füllen ein Feld von 300 × 300 und vertragen Beschnitt an jeder Seite. */
  var MOTIF = {
    // Gleichmäßiger Puls: ein Punktraster, das von einer Welle durchlaufen wird
    techno: function (r) {
      var h = '', cx = 60 + r() * 180, cy = 60 + r() * 180, f = 0.028 + r() * 0.022, ph = r() * 6, hot = Math.floor(r() * 11);
      for (var i = 0; i < 11; i++) for (var j = 0; j < 11; j++) {
        var x = 13.6 + i * 27.3, y = 13.6 + j * 27.3, d = Math.hypot(x - cx, y - cy);
        h += circle(x, y, 2.4 + 11.6 * Math.pow(Math.abs(Math.sin(d * f + ph)), 1.4), j === hot ? 'b' : 'a');
      }
      return h;
    },
    // Laser aus einem Punkt
    rave: function (r) {
      var h = '', cx = 70 + r() * 160, cy = 90 + r() * 120, k = 13 + Math.floor(r() * 6), a = r() * 6.28, hot = Math.floor(r() * k);
      for (var i = 0; i < k; i++) {
        var a1 = a + i * 6.283 / k, w = (0.42 + r() * 0.34) * 3.14 / k;
        h += poly([[cx, cy], [cx + Math.cos(a1 - w) * 460, cy + Math.sin(a1 - w) * 460], [cx + Math.cos(a1 + w) * 460, cy + Math.sin(a1 + w) * 460]], i === hot ? 'b' : 'a');
      }
      return h + circle(cx, cy, 30 + r() * 14, 'g') + circle(cx, cy, 15, 'a');
    },
    // Ein Breakbeat als Schrittfolge: 16 Schritte, Bassdrum, Snare und Hi-Hats
    dnb: function (r) {
      var h = '', step = 18.75, rows = [
        [0, 10].concat(r() > 0.5 ? [7] : [2]),
        [4, 12].concat(r() > 0.5 ? [15] : [9]),
        [0, 2, 4, 6, 8, 10, 12, 14], [3, 6, 11, 14], [1, 5, 13], [7, 8, 15]
      ], order = r() > 0.5 ? [2, 0, 3, 1, 4, 5] : [4, 1, 2, 5, 0, 3], hs = [34, 74, 30, 66, 44, 52], y = 0;
      order.forEach(function (ri, k) {
        var on = rows[ri];
        for (var i = 0; i < 16; i++) {
          var hit = on.indexOf(i) !== -1;
          h += hit ? rect(i * step + 1.5, y + 2, step - 3, hs[k] - 4, ri === 1 ? 'b' : 'a') : rect(i * step + 7.4, y + hs[k] / 2 - 2, 4, 4, 'a');
        }
        y += hs[k];
      });
      return h;
    },
    // Vier Schläge, vier Bögen
    house: function (r) {
      var h = '', hot = Math.floor(r() * 4);
      for (var i = 0; i < 4; i++) {
        var x = i * 75 + 37.5, top = 46 + r() * 130, ring = [36, 28, 20, 12];
        ring.forEach(function (q, k) {
          var c = k % 2 ? 'g' : (i === hot && k === 2 ? 'b' : 'a');
          h += '<path class="' + c + '" d="M' + n(x - q) + ' 300V' + n(top) + 'a' + q + ' ' + q + ' 0 0 1 ' + q * 2 + ' 0V300z"/>';
        });
      }
      return h;
    },
    // Schallplatte, vom Scratch in Streifen verschoben
    hiphop: function (r) {
      var id = 'v' + (++uid), cx = 110 + r() * 80, cy = 130 + r() * 40, disc = circle(cx, cy, 128, 'a'), h = '<defs>', use = '';
      [108, 94, 80, 66].forEach(function (q) { disc += '<circle class="ln" cx="' + n(cx) + '" cy="' + n(cy) + '" r="' + q + '"/>'; });
      disc += circle(cx, cy, 46, 'b') + circle(cx, cy, 7, 'a');
      var cuts = [0, 62 + r() * 26, 122 + r() * 30, 186 + r() * 30, 300];
      for (var i = 0; i < 4; i++) {
        h += '<clipPath id="' + id + i + '"><rect x="-200" y="' + n(cuts[i]) + '" width="700" height="' + n(cuts[i + 1] - cuts[i]) + '"/></clipPath>';
        use += '<g clip-path="url(#' + id + i + ')"><g transform="translate(' + n((i % 2 ? 1 : -1) * (10 + r() * 44)) + ' 0)">' + disc + '</g></g>';
      }
      return h + '</defs>' + use;
    },
    // Hüftschwung
    latin: function (r) {
      var h = '', amp = 16 + r() * 16, wl = 95 + r() * 60, hot = 1 + Math.floor(r() * 5), ph = r() * 6;
      for (var i = -1; i < 9; i++) {
        var d = '', y0 = i * 38 + 10;
        for (var x = -10; x <= 310; x += 10) d += (d ? 'L' : 'M') + x + ' ' + n(y0 + Math.sin(x / wl * 6.283 + ph + i * 0.35) * amp);
        h += '<path class="' + (i === hot ? 'wb' : 'wa') + '" d="' + d + '"/>';
      }
      return h;
    },
    // Verzerrte Wellenform
    rock: function (r) {
      var h = '', k = 25, w = 300 / k;
      [['c', 150, 1], ['a', 150, 0.72]].forEach(function (lay) {
        var up = [], dn = [];
        for (var i = 0; i <= k; i++) {
          var a = (i % 2 ? 0.12 : 1) * (36 + r() * 124) * lay[2] * (0.45 + 0.55 * Math.sin(i / k * 3.14));
          up.push([i * w, lay[1] - a]); dn.unshift([i * w, lay[1] + a * (0.7 + r() * 0.5)]);
        }
        h += poly(up.concat(dn), lay[0]);
      });
      return h + rect(0, 147, 300, 6, 'b');
    },
    // Eine große Blüte, angeschnitten
    pop: function (r) {
      function flower(cx, cy, q, k, c, mid) {
        var h = '', a = r() * 60;
        for (var i = 0; i < k; i++) h += '<ellipse class="' + c + '" cx="' + n(cx) + '" cy="' + n(cy - q * 0.66) + '" rx="' + n(q * 1.95 / k) + '" ry="' + n(q * 0.42) + '" transform="rotate(' + n(a + i * 360 / k) + ' ' + n(cx) + ' ' + n(cy) + ')"/>';
        return h + circle(cx, cy, q * 0.27, mid);
      }
      var left = r() > 0.5;
      return flower(left ? 110 : 190, 146, 124, 7 + Math.floor(r() * 3), 'a', 'b') + flower(left ? 258 : 42, 60 + r() * 24, 62, 6, 'c', 'b') + flower(left ? 254 : 46, 232, 50, 5, 'a', 'b');
    },
    // Discokugel
    party: function (r) {
      var h = '', cx = 150, cy = 158, R = 124, rows = 11, rot = r() * 0.4;
      h += rect(147, 0, 6, 60, 'a') + circle(cx, cy, R, 'a');
      for (var j = 0; j < rows; j++) {
        var t1 = -Math.PI / 2 + Math.PI * j / rows, t2 = -Math.PI / 2 + Math.PI * (j + 1) / rows, k = 14;
        for (var i = 0; i < k; i++) {
          var l1 = -Math.PI / 2 + Math.PI * (i + rot) / k, l2 = l1 + Math.PI / k;
          if (l2 > Math.PI / 2) l2 = Math.PI / 2;
          var q = r(), c = q > 0.86 ? 'b' : (q > 0.42 ? 'g' : 'c');
          if (q < 0.16) continue;
          var g = 0.035;
          h += poly([
            [cx + R * Math.cos(t1 + g) * Math.sin(l1 + g), cy + R * Math.sin(t1 + g)], [cx + R * Math.cos(t1 + g) * Math.sin(l2 - g), cy + R * Math.sin(t1 + g)],
            [cx + R * Math.cos(t2 - g) * Math.sin(l2 - g), cy + R * Math.sin(t2 - g)], [cx + R * Math.cos(t2 - g) * Math.sin(l1 + g), cy + R * Math.sin(t2 - g)]
          ], c);
        }
      }
      return h;
    },
    // Wimpelketten
    festival: function (r) {
      var h = '';
      for (var j = 0; j < 5; j++) {
        var y = 10 + j * 62, sag = 14 + r() * 16, k = 7, sh = r() * 20;
        for (var i = 0; i < k; i++) {
          var x = i * 46 - sh, q = (x + 20) / 300, dy = Math.sin(Math.max(0, Math.min(1, q)) * 3.14) * sag;
          h += poly([[x, y + dy], [x + 40, y + dy], [x + 20, y + dy + 44]], r() > 0.82 ? 'b' : 'a');
        }
      }
      return h;
    },
    // Karopapier
    student: function (r) {
      var h = '';
      for (var i = 0; i < 8; i++) for (var j = 0; j < 8; j++) if ((i + j) % 2 === 0 || r() > 0.9) h += rect(i * 37.5, j * 37.5, 37.5, 37.5, r() > 0.93 ? 'b' : 'a');
      return h;
    }
  };

  function art(genre, seed, cls) {
    var draw = MOTIF[genre] || MOTIF.party;
    return '<svg class="' + (cls || 'art') + '" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + draw(rng(hash(String(seed)))) + '</svg>';
  }

  /* Größte Schrift, bei der der Titel in seine Fläche passt (Breite 88, Höhe room; Einheit: 1 % der Plakatbreite) */
  function titleSize(title, room, max) {
    var words = title.split(/\s+/), CW = 0.47;
    for (var s = max; s > 6; s -= 0.4) {
      var lines = 1, x = 0, fits = true;
      for (var i = 0; i < words.length; i++) {
        var w = words[i].length * CW * s;
        if (w > 88) { fits = false; break; }
        if (x && x + CW * s * 0.5 + w > 88) { lines++; x = w; } else x += (x ? CW * s * 0.5 : 0) + w;
      }
      if (fits && lines * s * 0.94 <= room) return n(s);
    }
    return 6;
  }

  /* p: {id, genre, date, time, title, venue, foot:[…], friends?: fertiges HTML}, ratio: Höhe / Breite */
  function poster(p, ratio) {
    var seed = hash(p.id), r = ratio || 1.3, v = r < 0.86 ? 2 : seed % 3; // auf flachen Karten bliebe vom Motiv sonst nur ein Streifen
    var room = v === 2 ? Math.max(30, 100 * r - 52) : Math.max(22, 100 * r * 0.36);
    var size = titleSize(p.title, room, v === 2 ? 27 : 22);
    var head = '<p class="p-when"><span>' + p.date + '</span><span>' + p.time + '</span></p>';
    var title = '<p class="p-title" style="font-size:' + size + 'cqw">' + safe(p.title).replace(/\S+-\S+/g, function (w) { return w.length > 14 ? w : '<span class="nb">' + w + '</span>'; }) + '</p>';
    var where = '<p class="p-venue">' + p.venue + '</p>';
    var foot = '<p class="p-foot">' + p.foot.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</p>' + (p.friends ? '<p class="p-friends">' + p.friends + '</p>' : '');
    var pic = '<div class="p-art">' + art(p.genre, p.id) + '</div>';
    var inner = v === 0 ? head + pic + title + where + foot
      : v === 1 ? head + title + where + pic + foot
      : pic + head + title + where + foot;
    return '<div class="poster v' + v + '" style="--g:var(--g-' + p.genre + ')"><div class="p-in">' + inner + '</div></div>';
  }

  window.NS_POSTER = { art: art, poster: poster, hash: hash, fit: titleSize };
})();
