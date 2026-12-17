/* Trame effects, shared by the kit and the prototype. Three things, all in the pixel vocabulary of the kit:
   1. pixel loaders: every empty .pxl becomes an n by n grid whose cells light up in steps, in the pattern named by data-fx
   2. status glyphs: Trame.status(svg, from, to) walks through the states in between, then lands with a one-pixel hop
   3. dither reveal: Trame.dither(el) lets an element appear through an ordered-dither mask while it fades in */
(function () {
  'use strict';
  var reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

  /* ── 1. pixel loaders ── each pattern gives a cell the moment it lights up, from 0 to 1; null leaves it unlit */
    function ring(x, y, n) { var c = (n - 1) / 2; return Math.max(Math.abs(x - c), Math.abs(y - c)); }
  function spiral(n) {           /* cell order from the centre outwards */
    var order = {}, x = Math.floor((n - 1) / 2), y = x, dx = 1, dy = 0, len = 1, k = 0, turn = 0, i;
    while (k < n * n) {
      for (i = 0; i < len; i++) { if (x >= 0 && y >= 0 && x < n && y < n) order[x + ',' + y] = k++; x += dx; y += dy; }
      i = dx; dx = -dy; dy = i; if (++turn % 2 === 0) len++;
      if (len > n * 2) break;
    }
    return order;
  }
  var SP = {};
  var FX = {
    onde: function (x, y, n) { var c = (n - 1) / 2; return (Math.abs(x - c) + Math.abs(y - c)) / (2 * c + 1) * 0.8; },
    anneaux: function (x, y, n) { return ring(x, y, n) / ((n - 1) / 2 + 1) * 0.8; },
    repli: function (x, y, n) { var c = (n - 1) / 2; return (c - ring(x, y, n)) / (c + 1) * 0.8; },
    diagonale: function (x, y, n) { return (x + y) / (2 * n - 1) * 0.85; },
    balayage: function (x, y, n) { return x / n * 0.85; },
    orbite: function (x, y, n) {
      var c = (n - 1) / 2, r = ring(x, y, n), a; if (r < 0.4) return null;
      a = Math.atan2(y - c, x - c) / (Math.PI * 2) + 0.25; a -= Math.floor(a);
      return Math.round(r + 0.01) % 2 ? a : 1 - a - 1e-6;
    },
    radar: function (x, y, n) {
      var c = (n - 1) / 2, a; if (ring(x, y, n) < 0.4) return null;
      a = Math.atan2(y - c, x - c) / (Math.PI * 2) + 0.25; return a - Math.floor(a);
    },
    spirale: function (x, y, n) { var o = SP[n] || (SP[n] = spiral(n)); return (o[x + ',' + y] || 0) / (n * n) * 0.82; },
    serpent: function (x, y, n) { return (y * n + (y % 2 ? n - 1 - x : x)) / (n * n); },
    pluie: function (x, y, n) { var v = x * 0.38 + y / n * 0.45; return v - Math.floor(v); }
  };
  function fill(el) {
    if (el.firstChild) return;
    var n = Math.max(2, Math.min(9, parseInt(el.getAttribute('data-n'), 10) || 3)), fx = FX[el.getAttribute('data-fx')] || FX.onde, html = '', x, y, d;
    for (y = 0; y < n; y++) for (x = 0; x < n; x++) {
      d = fx(x, y, n);
      html += d === null ? '<i class="off"></i>' : '<i style="--d:' + d.toFixed(3) + '"></i>';
    }
    el.style.setProperty('--n', n);
    if (!el.hasAttribute('role') && !el.hasAttribute('aria-label')) el.setAttribute('aria-hidden', 'true');
    el.innerHTML = html;
  }
  function scan(root) {
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    if (root.matches && root.matches('.pxl')) fill(root);
    each(root.querySelectorAll('.pxl'), fill);
  }
  scan(document);
  if (window.MutationObserver) new MutationObserver(function (list) {
    list.forEach(function (m) { each(m.addedNodes, scan); });
  }).observe(document.documentElement, { childList: true, subtree: true });

  /* ── 2. status glyphs ── the real <use> already shows the final state; a second one plays the steps on top of it */
  var ORDER = ['backlog', 'todo', 'prog', 'review', 'done'], KNOWN = ORDER.concat('cancel'), NS = 'http://www.w3.org/2000/svg';
  /* a status name read from the page, kept only if it is one of ours: the name is taken from KNOWN, never from the page */
  function known(name) { var k = KNOWN.indexOf(name); return k < 0 ? null : KNOWN[k]; }
  function status(svg, from, to) {
    from = known(from); to = known(to);
    if (!svg || reduce || from === to || !to) return;
    var a = ORDER.indexOf(from), b = ORDER.indexOf(to), path = [], k, tmp, i = 0;
    if (a >= 0 && b >= 0) for (k = a; k !== b;) { k += b > a ? 1 : -1; path.push(ORDER[k]); } else path = [to];
    if (svg._fx) { clearTimeout(svg._fx.t); svg._fx.tmp.remove(); }
    tmp = document.createElementNS(NS, 'use'); svg.appendChild(tmp);
    svg.classList.remove('g-hop'); svg.classList.add('g-anim');
    svg._fx = { tmp: tmp, t: 0 };
    (function step() {
      if (i >= path.length) {
        tmp.remove(); svg._fx = null; svg.classList.remove('g-anim');
        void svg.getBoundingClientRect(); svg.classList.add('g-hop');
        return;
      }
      tmp.setAttribute('href', '#s-' + path[i]); tmp.setAttribute('class', 'gx--' + path[i]); i++;
      svg._fx.t = setTimeout(step, path.length > 2 ? 70 : 90);
    })();
  }
  /* a glyph that advances when its button is pressed: <button data-status-cycle><svg class="g g--todo">…</svg><span>À faire</span></button> */
  var NAMES = { backlog: 'Backlog', todo: 'À faire', prog: 'En cours', review: 'En revue', done: 'Terminé' };
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-status-cycle]'); if (!b) return;
    var svg = b.querySelector('svg.g'), use = svg.querySelector('use'), cur = use.getAttribute('href').slice(3);
    var list = (b.getAttribute('data-status-cycle') || 'backlog todo prog review done').split(' '), next = known(list[(list.indexOf(cur) + 1) % list.length]), lab = b.querySelector('span');
    if (!next) return;
    use.setAttribute('href', '#s-' + next); svg.setAttribute('class', 'g g--' + next); if (lab) lab.textContent = NAMES[next];
    status(svg, cur, next);
  });

  /* a reaction chip that toggles by itself: <button class="react" data-react aria-pressed="false"><span class="e">…</span><span>2</span></button> */
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('.react[data-react]'); if (!b) return;
    var on = b.getAttribute('aria-pressed') !== 'true', n = b.lastElementChild;
    b.setAttribute('aria-pressed', on); n.textContent = Math.max(0, (parseInt(n.textContent, 10) || 0) + (on ? 1 : -1));
    b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop');
  });

  /* ── 3. dither reveal ── sixteen masks from a 4 by 4 Bayer matrix, two CSS pixels per cell; the element fills in cell by cell */
  var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], MASKS = null, CELL = 2;
  function masks() {
    if (MASKS) return MASKS;
    MASKS = [];
    var dpr = Math.max(1, Math.min(3, Math.round(window.devicePixelRatio || 1))), u = CELL * dpr, c = document.createElement('canvas'), g, k, i;
    c.width = c.height = 4 * u; g = c.getContext('2d');
    try {
      for (k = 1; k < 16; k++) {
        g.clearRect(0, 0, c.width, c.height); g.fillStyle = '#000';
        for (i = 0; i < 16; i++) if (BAYER[i] < k) g.fillRect((i % 4) * u, Math.floor(i / 4) * u, u, u);
        MASKS.push('url(' + c.toDataURL() + ')');
      }
    } catch (e) { MASKS = []; }
    return MASKS;
  }
  function clear(el) { el.style.webkitMaskImage = el.style.maskImage = ''; el.style.webkitMaskSize = el.style.maskSize = ''; }
  function dither(el, ms) {
    if (!el || reduce) return;
    var M = masks(), t0 = 0, id = (el._dz = (el._dz || 0) + 1), last = -1;
    if (!M.length) return;
    ms = ms || 220;
    el.style.webkitMaskSize = el.style.maskSize = (4 * CELL) + 'px ' + (4 * CELL) + 'px';
    el.style.webkitMaskImage = el.style.maskImage = M[1];
    requestAnimationFrame(function frame(t) {
      if (el._dz !== id) return;
      if (!t0) t0 = t;
      var p = (t - t0) / ms, k = Math.min(M.length - 1, 1 + Math.floor(p * (M.length - 1)));
      if (p >= 1 || !el.isConnected) { clear(el); return; }
      if (k !== last) { el.style.webkitMaskImage = el.style.maskImage = M[k]; last = k; }
      requestAnimationFrame(frame);
    });
  }

  /* replay button of the kit: <button data-dither-demo> next to an element marked data-dither-target */
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest && ev.target.closest('[data-dither-demo]'); if (!b) return;
    var box = b.closest('.grp') || document, el = box.querySelector('[data-dither-target]'); if (!el) return;
    el.style.setProperty('--dx', '14px'); el.classList.remove('tx-in'); void el.offsetWidth; el.classList.add('tx-in'); dither(el);
  });

  window.Trame = { patterns: Object.keys(FX), pxl: fill, status: status, dither: dither };
})();
