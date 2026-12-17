/* Trame UI kit v7: gallery behaviour.
   1. icons: the Forgeron pixel set, drawn from icons.js       2. numbering and index rail
   3. every stage cloned into a light pane and a dark pane     4. per-instance setup
   5. interactions, all delegated at document level and scoped to the closest block, because stages exist twice
   6. blueprint scenes painted from the pre-rendered rasters of bp.js with the theme's own tokens. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var NS = 'http://www.w3.org/2000/svg';
  var FORGE = window.FORGE_ICONS || {}, BP = window.BP || {};
  function saved(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
  function norm(s) { return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim(); }
  function replay(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  /* content comes in from the side you moved towards: slide, fade and blur together */
  function slide(el, dir, dist) {
    if (!el || reduce) return;
    el.style.setProperty('--dx', (dir < 0 ? -1 : 1) * (dist || 14) + 'px');
    if (getComputedStyle(el).display === 'inline') el.classList.add('flip');
    replay(el, 'tx-in');
    if (window.Trame) window.Trame.dither(el);
  }
  /* one panel among several: the current one leaves towards the other side, then the target comes in */
  function show(panels, target, dir) {
    if (!target) return;
    var box = target.parentNode;
    function swap() { box._tx = 0; panels.forEach(function (p) { p.classList.remove('tx-out'); p.hidden = p !== target; }); syncAllTabs(); }
    if (box._tx) { clearTimeout(box._tx); box._tx = 0; }
    var cur = panels.filter(function (p) { return !p.hidden; })[0];
    if (cur === target) { swap(); return; }
    if (reduce || !cur) { swap(); slide(target, dir); return; }
    cur.style.setProperty('--dx', (dir < 0 ? 10 : -10) + 'px'); cur.classList.add('tx-out');
    box._tx = setTimeout(function () { swap(); slide(target, dir); }, 110);
  }

  /* ── 1. icons ── */
  var hasLucide = !!(window.lucide && lucide.icons);
  var iconMode = 'pixel';
  function pascal(n) { return n.replace(/(^|-)([a-z0-9])/g, function (m, a, c) { return c.toUpperCase(); }); }
  /* one rectangle per horizontal run of the same tone */
  function runs(rows, ch) {
    var d = '';
    rows.forEach(function (r, y) {
      for (var x = 0; x < r.length;) {
        if (r[x] !== ch) { x++; continue; }
        var s = x; while (x < r.length && r[x] === ch) x++;
        d += 'M' + s + ' ' + y + 'h' + (x - s) + 'v1h-' + (x - s) + 'z';
      }
    });
    return d;
  }
  function icon(name, cls, style) {
    var svg = document.createElementNS(NS, 'svg'), f = FORGE[name], node = hasLucide ? lucide.icons[pascal(name)] : null;
    var px = (iconMode === 'pixel' || !node) ? f : null;
    svg.setAttribute('data-i', name); svg.setAttribute('aria-hidden', 'true');
    if (style) svg.setAttribute('style', style);
    if (px) {
      var g = px.g || 12, rows = px.r || px;
      svg.setAttribute('viewBox', '0 0 ' + g + ' ' + g);
      svg.setAttribute('class', ('lucide pxi ' + (cls || '')).trim());
      [['#', ''], ['o', 'o']].forEach(function (t) {
        var d = runs(rows, t[0]); if (!d) return;
        var p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); if (t[1]) p.setAttribute('class', t[1]); svg.appendChild(p);
      });
    } else if (node) {
      svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('class', ('lucide ' + (cls || '')).trim());
      (node[2] || []).forEach(function (c) {
        var el = document.createElementNS(NS, c[0]);
        Object.keys(c[1]).forEach(function (k) { el.setAttribute(k, c[1][k]); });
        svg.appendChild(el);
      });
    }
    return svg;
  }
  function extra(el) {
    return (el.getAttribute('class') || '').split(/\s+/).filter(function (c) { return c && c !== 'lucide' && c !== 'pxi' && c.indexOf('lucide-') !== 0; }).join(' ');
  }
  function setIcon(el, name) { var n = icon(name, extra(el), el.getAttribute('style')); el.replaceWith(n); return n; }
  function renderIcons(root) { $$('[data-i]', root).forEach(function (el) { setIcon(el, el.getAttribute('data-i')); }); }
  renderIcons();

  /* ── waveforms: deterministic bars ── */
  $$('.wave').forEach(function (w) {
    var n = +w.dataset.n || 48, on = +w.dataset.on || 0, s = (+w.dataset.seed || 1) * 9973, html = '';
    for (var i = 0; i < n; i++) {
      s = (s * 1103515245 + 12345) & 0x7fffffff;
      var env = 0.35 + 0.65 * Math.abs(Math.sin(i * 0.31 + (s % 7)));
      html += '<i' + (i < on ? ' class="on"' : '') + ' style="--h:' + Math.max(3, Math.round((6 + (s % 20)) * env)) + 'px"></i>';
    }
    w.innerHTML = html;
  });

  /* ── 2. numbering + rail ── */
  var groups = { F: 'Fondations', P: 'Primitives', B: 'Blocks' }, counts = { F: 0, P: 0, B: 0 };
  var rail = $('#rail'), lastG = '';
  $$('.spec').forEach(function (sp) {
    var g = sp.dataset.g; if (!groups[g]) return;
    var code = g + '-' + String(++counts[g]).padStart(2, '0');
    var head = $('.spec-h', sp), c = document.createElement('code');
    c.textContent = code; head.insertBefore(c, head.firstChild);
    if (!rail) return;
    /* built node by node: the titles are page text, never parsed as HTML */
    if (g !== lastG) { var h = document.createElement('h2'); h.textContent = groups[g]; rail.appendChild(h); lastG = g; }
    var a = document.createElement('a'), k = document.createElement('code');
    a.href = '#' + sp.id; k.textContent = code; a.appendChild(k);
    a.appendChild(document.createTextNode($('h3', head).textContent));
    rail.appendChild(a);
  });
  [['#n-f', 'F'], ['#n-p', 'P'], ['#n-b', 'B']].forEach(function (p) { var el = $(p[0]); if (el) el.textContent = counts[p[1]]; });

  var auto = 0;
  $$('.stage input, .stage textarea, .stage select').forEach(function (el) { if (!el.id) el.id = 'c' + (++auto); });

  /* ── 3. light + dark panes ── */
  $$('.spec > .stage').forEach(function (stage) {
    var panes = document.createElement('div'); panes.className = 'panes';
    var light = document.createElement('div'); light.className = 'pane t-light'; light.dataset.label = 'Clair';
    var dark = document.createElement('div'); dark.className = 'pane t-dark'; dark.dataset.label = 'Sombre';
    stage.parentNode.insertBefore(panes, stage);
    var twin = stage.cloneNode(true);
    $$('[id]', twin).forEach(function (el) { el.id += '-d'; });
    $$('[for]', twin).forEach(function (el) { el.setAttribute('for', el.getAttribute('for') + '-d'); });
    $$('input[name]', twin).forEach(function (el) { el.name += '-d'; });
    ['aria-labelledby', 'aria-describedby', 'aria-controls'].forEach(function (a) {
      $$('[' + a + ']', twin).forEach(function (el) { el.setAttribute(a, el.getAttribute(a).split(/\s+/).map(function (v) { return v + '-d'; }).join(' ')); });
    });
    /* cloneNode drops the live checked state of radios sharing a name: restore from the markup */
    $$('input[type=radio]', twin).forEach(function (el) { el.checked = el.hasAttribute('checked'); });
    light.appendChild(stage); dark.appendChild(twin);
    panes.appendChild(light); panes.appendChild(dark);
  });
  $$('.sw[data-t]').forEach(function (sw) {
    var t = sw.dataset.t; sw.style.setProperty('--s', 'var(' + t + ')');
    var em = $('em', sw); if (em) em.textContent = getComputedStyle(sw).getPropertyValue(t).trim().toUpperCase();
  });

  /* ── toast, busy button ── */
  var toaster = null;
  function toast(msg) {
    if (!toaster) {
      toaster = document.createElement('div'); toaster.id = 'toasts';
      toaster.setAttribute('role', 'status'); toaster.setAttribute('aria-live', 'polite'); document.body.appendChild(toaster);
    }
    var t = document.createElement('div'); t.className = 'toast toast--ink';
    t.appendChild(icon('check')); t.appendChild(document.createTextNode(msg));
    toaster.appendChild(t);
    while (toaster.children.length > 3) toaster.firstChild.remove();
    setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 220); }, 2400);
  }
  function busy(btn, label, done) {
    if (btn.dataset.lock) return;
    btn.dataset.lock = '1';
    var keep = Array.prototype.slice.call(btn.childNodes);
    btn.style.minWidth = btn.offsetWidth + 'px'; btn.classList.add('is-loading'); btn.textContent = '';
    var sp = document.createElement('span'); sp.className = 'pxl'; sp.setAttribute('data-fx', btn.dataset.fx || 'orbite'); btn.appendChild(sp); btn.appendChild(document.createTextNode(label));
    setTimeout(function () {
      btn.textContent = ''; keep.forEach(function (n) { btn.appendChild(n); });
      btn.classList.remove('is-loading'); btn.style.minWidth = ''; delete btn.dataset.lock;
      if (done) done();
    }, reduce ? 300 : 1300);
  }

  /* ── tabs: the underline slides to the active tab ── */
  /* places the sliding marker of a group: the underline of tabs, the key of a segment or of a pill row */
  function syncTabs(g) {
    var tab = g.classList.contains('tabs'), on = $(tab ? '.tab.on' : ':scope > button.on', g);
    if (!on || !on.offsetWidth) { g.classList.remove('live'); return; }
    g.style.setProperty('--tx', (on.offsetLeft + (tab ? 6 : 0)) + 'px'); g.style.setProperty('--tw', (on.offsetWidth - (tab ? 12 : 0)) + 'px');
    g.style.setProperty('--ty', on.offsetTop + 'px'); g.style.setProperty('--th', on.offsetHeight + 'px');
    g.classList.add('live');
  }
  /* every skeleton learns where it sits in its block, so that all of them ride one diagonal wave */
  function syncSk() {
    $$('.sk').forEach(function (s) {
      var box = s.closest('.pane') || document.body, r = s.getBoundingClientRect(), b = box.getBoundingClientRect();
      s.style.setProperty('--sx', Math.round(b.left - r.left) + 'px'); s.style.setProperty('--sy', Math.round(b.top - r.top) + 'px');
    });
  }
  function syncAllTabs() { $$('.tabs, .seg, .pills').forEach(syncTabs); syncSk(); }

  /* ── calendar ── */
  var MONTHS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
  var MSHORT = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  function day0(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function fmt(d, year) { return d.getDate() + ' ' + MSHORT[d.getMonth()] + (year ? ' ' + d.getFullYear() : ''); }
  function calRender(cal) {
    var v = cal._view, y = v.getFullYear(), m = v.getMonth(), today = day0(new Date()).getTime(), sel = cal._sel ? cal._sel.getTime() : -1;
    var start = new Date(y, m, 1 - ((new Date(y, m, 1).getDay() + 6) % 7));
    var html = '<div class="cal-h"><b>' + MONTHS[m] + ' ' + y + '</b>' +
      '<button class="btn btn--ghost btn--icon btn--sm" data-nav="-1" aria-label="Mois précédent"><i data-i="chevron-left"></i></button>' +
      '<button class="btn btn--ghost btn--icon btn--sm" data-nav="1" aria-label="Mois suivant"><i data-i="chevron-right"></i></button></div><div class="cal-g">';
    ['L', 'M', 'M', 'J', 'V', 'S', 'D'].forEach(function (d) { html += '<span>' + d + '</span>'; });
    for (var i = 0; i < 42; i++) {
      var d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i), t = d.getTime();
      html += '<button data-d="' + t + '" class="' + (d.getMonth() !== m ? 'out ' : '') + (t === today ? 'today ' : '') + (t === sel ? 'on' : '') + '"' +
        (t === sel ? ' aria-pressed="true"' : '') + '>' + d.getDate() + '</button>';
    }
    cal.innerHTML = html + '</div>'; renderIcons(cal);
  }
  function calSet(root, d) {
    var cal = $('[data-cal]', root), out = $('[data-date-out] span', root);
    cal._sel = d; if (d) cal._view = new Date(d.getFullYear(), d.getMonth(), 1);
    calRender(cal); if (out) out.textContent = d ? fmt(d, true) : 'Aucune échéance';
  }
  function calInit(root) {
    var cal = $('[data-cal]', root), p = cal.dataset.cal.split('-');
    cal._sel = new Date(+p[0], +p[1] - 1, +p[2]); cal._view = new Date(+p[0], +p[1] - 1, 1); calRender(cal);
    var now = day0(new Date());
    $$('[data-add]', root).forEach(function (b) {
      var r = $('.r', b); if (r && b.dataset.add !== 'clear') r.textContent = fmt(new Date(now.getFullYear(), now.getMonth(), now.getDate() + (+b.dataset.add)));
    });
  }

  /* ── multi-select ── */
  function multiSync(root) {
    var out = $('[data-multi-out]', root), n = 0; out.textContent = '';
    $$('.menu label', root).forEach(function (l) {
      var inp = $('input', l); if (!inp.checked) return;
      n++;
      var tag = document.createElement('span'), b = document.createElement('button'), name = l.lastElementChild.textContent;
      tag.className = 'tag ' + inp.dataset.c; tag.textContent = name;
      b.type = 'button'; b.setAttribute('aria-label', 'Retirer ' + name); b.dataset.rm = inp.id; b.appendChild(icon('x'));
      tag.appendChild(b); out.appendChild(tag);
    });
    if (!n) { var s = document.createElement('span'); s.className = 'faint'; s.style.paddingLeft = '4px'; s.textContent = 'Aucun libellé'; out.appendChild(s); }
  }

  /* ── notification matrix ── */
  function matrixSync(root) {
    [1, 2, 3].forEach(function (col) {
      var cells = $$('tbody tr', root).map(function (tr) { return $('input', tr.children[col]); });
      var on = cells.filter(function (c) { return c.checked; }).length, head = $('thead [data-col="' + col + '"]', root);
      head.checked = on === cells.length; head.parentNode.classList.toggle('mixed', on > 0 && on < cells.length);
    });
  }

  /* ── shell list ── */
  function shellSync(app) {
    var n = 0, bar = $('.selbar', app);
    $$('.irow', app).forEach(function (r) { var c = $('input', r).checked; r.classList.toggle('sel', c); if (c) n++; });
    bar.classList.toggle('off', !n);
    if (n) bar.firstElementChild.textContent = n + (n > 1 ? ' sélectionnés' : ' sélectionné');
  }
  function shellFilter(app, mode) {
    var grp = '';
    $$('.list > *', app).forEach(function (n) {
      if (n.classList.contains('grp-h')) grp = n.textContent.indexOf('Backlog') >= 0 ? 'b' : 'a';
      n.hidden = mode === 1 ? grp === 'b' : mode === 2 ? grp === 'a' : false;
    });
  }

  /* ── data table ── */
  function euros(td) { var v = parseInt((td.textContent || '').replace(/[^\d]/g, ''), 10); return isNaN(v) ? 0 : v; }
  function tableSync(wrap) {
    var rows = $$('tbody tr', wrap), sel = rows.filter(function (r) { return $('input', r).checked; });
    rows.forEach(function (r) { r.classList.toggle('sel', $('input', r).checked); });
    var head = $('thead .check', wrap);
    $('input', head).checked = sel.length === rows.length; head.classList.toggle('mixed', sel.length > 0 && sel.length < rows.length);
    var foot = $('tfoot tr', wrap), sum = 0;
    (sel.length ? sel : rows).forEach(function (r) { sum += euros(r.lastElementChild); });
    foot.firstElementChild.textContent = sel.length ? sel.length + ' sur ' + rows.length + ' sélectionnées' : rows.length + ' entreprises';
    $('b', foot.lastElementChild).textContent = sum.toLocaleString('fr-FR').replace(/\s/g, ' ') + ' €';
  }
  var STRENGTH = { 'tres forte': 3, 'bonne': 2, 'faible': 1 };
  function sortKey(td, idx) {
    var s = norm(td.textContent), m;
    if (idx === 6) return euros(td);
    if (idx === 5) { m = s.match(/^([\d.]+)(k?)/); return m ? parseFloat(m[1]) * (m[2] ? 1000 : 1) : 0; }
    if (idx === 4) return STRENGTH[s] || 0;
    if (idx === 3) { m = s.match(/(\d+)\s*(heure|jour|mois)/); return m ? +m[1] * (m[2] === 'heure' ? 1 : m[2] === 'jour' ? 24 : 720) : 1e9; }
    return s;
  }
  function tableSort(th) {
    var tr = th.parentNode, idx = Array.prototype.indexOf.call(tr.children, th), tb = $('tbody', th.closest('table'));
    var dir = th.getAttribute('aria-sort') === 'ascending' ? -1 : 1;
    $$('th', tr).forEach(function (h) { h.removeAttribute('aria-sort'); });
    th.setAttribute('aria-sort', dir > 0 ? 'ascending' : 'descending');
    $$('tr', tb).sort(function (a, b) {
      var x = sortKey(a.children[idx], idx), y = sortKey(b.children[idx], idx);
      return (typeof x === 'number' ? x - y : x.localeCompare(y, 'fr')) * dir;
    }).forEach(function (r) { tb.appendChild(r); });
    replay(tb, 'new');
  }

  /* ── ticket ── */
  var CYCLE = ['todo', 'prog', 'done'];
  function subCycle(sub) {
    var svg = $('svg.g', sub), use = $('use', svg), box = sub.parentNode;
    var cur = use.getAttribute('href').slice(3), next = CYCLE[(CYCLE.indexOf(cur) + 1) % 3];
    use.setAttribute('href', '#s-' + next); svg.setAttribute('class', 'g g--' + next);
    if (window.Trame) window.Trame.status(svg, cur, next);
    $('.trunc', sub).classList.toggle('muted', next === 'done');
    var subs = $$('.sub', box), done = subs.filter(function (s) { return $('use', s).getAttribute('href') === '#s-done'; }).length, ring = $('.ring', box);
    ring.style.setProperty('--v', (done / subs.length * 100) + '%'); ring.nextElementSibling.textContent = done + '/' + subs.length;
  }
  function comment(comp) {
    var ta = $('textarea', comp), v = ta.value.trim(); if (!v) { ta.focus(); return; }
    var d = document.createElement('div'); d.className = 'tl-i new';
    d.innerHTML = '<span class="av av--sm c-vio" style="width:20px;height:20px">IM</span><div><b>Inès Morel</b> <span class="faint">à l\'instant</span><p style="color:var(--ink);margin-top:4px"></p></div>';
    $('p', d).textContent = v; $('.tl', comp.parentNode).appendChild(d); ta.value = '';
  }

  /* ── command palette ── */
  function cmdItems(box) { return $$('.cmdk-list .menu-i:not([data-none])', box).filter(function (i) { return !i.hidden; }); }
  function cmdFilter(box) {
    var q = norm($('.cmdk-in input', box).value), label = null, shown = 0, any = false;
    $$('.cmdk-list > *', box).forEach(function (n) {
      if (n.hasAttribute('data-none')) return;
      if (n.classList.contains('menu-l')) { if (label) label.hidden = !shown; label = n; shown = 0; return; }
      var ok = !q || norm(n.textContent).indexOf(q) >= 0; n.hidden = !ok; if (ok) { shown++; any = true; }
    });
    if (label) label.hidden = !shown;
    $('[data-none]', box).hidden = any;
    var items = cmdItems(box);
    if (!items.some(function (i) { return i.classList.contains('on'); })) cmdPick(box, items[0]);
  }
  function cmdPick(box, item) { $$('.cmdk-list .menu-i', box).forEach(function (i) { i.classList.toggle('on', i === item); }); }
  function cmdRun(item) { var c = item.cloneNode(true), r = $('.r', c); if (r) r.remove(); toast('Commande : ' + c.textContent.trim()); }

  /* ── members ── */
  function membersSync(frame) {
    var q = norm($('.input-wrap input', frame).value), tab = ($('.tabs .tab.on', frame) || {}).dataset || {}, kind = tab.m || 'member', n = 0;
    $$('tbody tr', frame).forEach(function (tr) {
      if (tr.hasAttribute('data-none')) return;
      var invite = !!$('[data-invite]', tr), ok = kind !== 'group' && (kind === 'member' || invite) && (!q || norm(tr.textContent).indexOf(q) >= 0);
      tr.hidden = !ok; if (ok) n++;
    });
    var none = $('tr[data-none]', frame); none.hidden = n > 0;
    none.firstElementChild.textContent = kind === 'group' ? 'Aucun groupe pour l\'instant' : q ? 'Aucun résultat pour cette recherche' : 'Aucune invitation en attente';
    var inv = $('[data-invite]', frame), menu = $('.menu', frame);
    if (menu && (!inv || inv.closest('tr').hidden)) { menu.hidden = true; if (inv) inv.setAttribute('aria-expanded', 'false'); }
  }

  /* ── players: the wave fills while it plays ── */
  var playing = new Map();
  function stopPlay(c) {
    var st = playing.get(c); if (!st) return;
    clearInterval(st.timer); playing.delete(c);
    var ic = $('.play [data-i]', c); if (ic) setIcon(ic, 'play');
  }
  function togglePlay(btn) {
    var c = btn.closest('.take, .vrow, .player'), w = c && $('.wave', c); if (!w) return;
    if (playing.has(c)) { stopPlay(c); return; }
    var pane = c.closest('.pane'); playing.forEach(function (st, k) { if (k.closest('.pane') === pane) stopPlay(k); });
    var bars = $$('i', w), pos = bars.filter(function (b) { return b.classList.contains('on'); }).length;
    if (pos >= bars.length) { pos = 0; bars.forEach(function (b) { b.classList.remove('on'); }); }
    setIcon($('.play [data-i]', c), 'pause');
    var clock = w.previousElementSibling; if (!clock || !clock.classList.contains('mono')) clock = null;
    playing.set(c, { timer: setInterval(function () {
      if (pos >= bars.length) { stopPlay(c); return; }
      bars[pos++].classList.add('on');
      if (clock) { var s = Math.round(pos / bars.length * 42); clock.textContent = '0:' + (s < 10 ? '0' : '') + s; }
    }, Math.round(5200 / bars.length)) });
  }

  /* ── inbox ── */
  function inboxSync(box) {
    var n = $$('.ntf:not(.read)', box).length, c = $('.tb .count', box), em = $('.empty', box), cv = $('canvas', em);
    c.textContent = n; c.hidden = !n;
    $('b', em).textContent = n ? n + (n > 1 ? ' notifications non lues' : ' notification non lue') : 'Tout est lu';
    $('p', em).hidden = !n; $('.btn', em).hidden = !n;
    if (cv && cv.dataset.bp !== (n ? 'tray' : 'done')) { cv.dataset.bp = n ? 'tray' : 'done'; bpPaint(cv); }
  }
  function markRead(n) { if (n.classList.contains('read')) return; n.classList.add('read'); var d = $('.t .dot', n); if (d) d.remove(); }

  /* ── dashboard: fictional series per range ── */
  var DASH = {
    w6: { t: 'Produit, 6 dernières semaines', k: ['134', '141'], y: [32, 24, 16, 8, 0], x: ['S9', 'S10', 'S11', 'S12', 'S13', 'S14'], d: [[18, 14], [24, 20], [21, 23], [30, 25], [26, 28], [22, 24]] },
    m3: { t: 'Produit, 3 derniers mois', k: ['269', '298'], y: [64, 48, 32, 16, 0], x: ['S3-4', 'S5-6', 'S7-8', 'S9-10', 'S11-12', 'S13-14'], d: [[52, 41], [47, 45], [58, 49], [42, 34], [51, 48], [48, 52]] },
    m12: { t: 'Produit, 12 derniers mois', k: ['1 048', '1 102'], y: [240, 180, 120, 60, 0], x: ['Mai', 'Juil.', 'Sept.', 'Nov.', 'Janv.', 'Mars'], d: [[142, 120], [168, 151], [190, 176], [201, 188], [214, 204], [187, 209]] }
  };
  function dashSet(head, key, dir) {
    var D = DASH[key], root = head.parentNode; if (!D) return;
    $('.h2', head).textContent = D.t;
    $$('.kpi .v', root).slice(0, 2).forEach(function (v, i) { v.textContent = D.k[i]; });
    $$('.chart-y span', root).forEach(function (s, i) { s.textContent = D.y[i]; });
    $$('.chart-x span', root).forEach(function (s, i) { s.textContent = D.x[i]; });
    $$('.chart-p > div', root).forEach(function (g, i) {
      var b = $$('i', g); b[0].style.setProperty('--h', (D.d[i][0] / D.y[0] * 100) + '%'); b[1].style.setProperty('--h', (D.d[i][1] / D.y[0] * 100) + '%');
    });
    $('.chart-p', root).setAttribute('aria-label', 'Tickets créés puis résolus : ' + D.d.map(function (p, i) { return D.x[i] + ' ' + p[0] + ' et ' + p[1]; }).join(', '));
  }

  /* ── workflow: a trial run walks the nodes ── */
  function runFlow(btn) {
    var flow = btn.closest('.flow'); if (flow.dataset.running) return;
    flow.dataset.running = '1'; btn.disabled = true;
    var nodes = $$('.flow-c > .node', flow), wires = $$('.flow-c > .wire', flow), i = 0;
    wires.forEach(function (w) { w.classList.remove('ok'); });
    (function step() {
      if (i < nodes.length) {
        nodes.forEach(function (n, k) { n.classList.toggle('on', k === i); });
        if (i > 0) wires[i - 1].classList.add('ok');
        i++; setTimeout(step, reduce ? 60 : 520); return;
      }
      var list = $('.flow-s .col', flow), first = $('.run', list), num = (parseInt((first.textContent.match(/\d+/) || ['0'])[0], 10) || 0) + 1;
      var row = document.createElement('div'); row.className = 'run new';
      row.appendChild(icon('circle-check', '', 'color:var(--ok)')); row.appendChild(document.createTextNode('Exécution n° ' + num));
      var when = document.createElement('span'); when.className = 'faint sp'; when.style.fontSize = '12px'; when.textContent = 'à l\'instant'; row.appendChild(when);
      list.insertBefore(row, first); if (list.children.length > 5) list.lastElementChild.remove();
      var done = $('.stat4 b', flow); done.textContent = (+done.textContent || 0) + 1; replay(done, 'flip');
      delete flow.dataset.running; btn.disabled = false;
    })();
  }

  /* ── assistant ── */
  var ANSWERS = {
    'resume le cycle 14': 'Le cycle 14 est avancé à 64 % : 16 tickets terminés sur 25. Un ticket urgent reste sans responsable et deux tickets n\'ont pas d\'estimation.',
    'quels tickets n\'ont pas d\'estimation ?': 'Deux tickets du cycle 14 n\'ont pas d\'estimation : PRD-130, le guide d\'intégration de l\'API, et PRD-131, l\'export CSV.',
    'redige la note de version': 'Version 14. La palette de commandes cherche maintenant dans vos tickets, le thème sombre suit celui du système et l\'export CSV arrive en bêta.'
  };
  var chatStart = new WeakMap();
  function chatSend(chat, text) {
    text = (text || '').trim(); if (!text || chat.dataset.busy) return;
    var list = $('.chat-l', chat), me = document.createElement('div'), p = document.createElement('p');
    me.className = 'msg me'; p.textContent = text; me.appendChild(p); list.appendChild(me);
    chat.dataset.busy = '1';
    var bot = document.createElement('div'), av = document.createElement('span'), body = document.createElement('p');
    bot.className = 'msg'; av.className = 'av av--sq av--ink av--sm'; av.appendChild(icon('sparkles'));
    body.className = 'think'; body.innerHTML = '<span class="pxl" data-fx="onde"></span><span class="shim">Recherche dans les tickets…</span>';
    bot.appendChild(av); bot.appendChild(body); list.appendChild(bot); list.scrollTop = list.scrollHeight;
    setTimeout(function () {
      body.className = 'new';
      body.textContent = ANSWERS[norm(text)] || 'Ceci est une démonstration : l\'assistant n\'est relié à aucune donnée. Essayez l\'une des suggestions sous la conversation.';
      delete chat.dataset.busy; list.scrollTop = list.scrollHeight;
    }, reduce ? 300 : 1400);
  }

  /* ── wizard ── */
  function wizGo(w, d) {
    var ps = $$('.wiz-p', w), i = 0; ps.forEach(function (p, k) { if (!p.hidden) i = k; });
    var n = i + d; if (n >= ps.length) n = 0; if (n < 0) return;
    show(ps, ps[n], n < i ? -1 : 1);
    $$('.stepsbar li', w).forEach(function (li, k) { li.classList.toggle('done', k < n); li.classList.toggle('on', k === n); });
    $('[data-prev]', w).disabled = n === 0;
    $('[data-count]', w).textContent = 'Étape ' + (n + 1) + ' sur ' + ps.length;
    $('[data-next]', w).textContent = n === ps.length - 1 ? 'Recommencer' : n === ps.length - 2 ? 'Créer l\'espace' : 'Continuer';
  }

  /* ── import mapping, voice library ── */
  function importSync(root) {
    var rows = $$('tbody tr', root), n = 0;
    rows.forEach(function (tr) { var on = $('input[type=checkbox]', tr).checked; tr.classList.toggle('off', !on); $('select', tr).disabled = !on; if (on) n++; });
    $('[data-n]', root).textContent = n; $('[data-go]', root).disabled = !n;
  }
  function libSync(frame) {
    var f = ($('[data-filter] .on', frame) || {}).dataset || {}, q = norm($('[data-q]', frame).value), n = 0;
    $$('.vrow', frame).forEach(function (r) {
      var ok = (!f.f || (' ' + r.dataset.tags + ' ').indexOf(' ' + f.f + ' ') >= 0) && (!q || norm(r.textContent).indexOf(q) >= 0);
      r.hidden = !ok; if (ok) n++; else stopPlay(r);
    });
    $('[data-n]', frame).textContent = n + ' voix'; $('.vlist [data-none]', frame).hidden = n > 0;
  }

  /* ── upload simulation ── */
  var uploads = new WeakMap();
  function upload(root, cancel) {
    var file = $('.file', root), meter = $('.meter', file), pct = $('[data-pct]', file), st = uploads.get(root);
    if (st) { clearInterval(st); uploads.delete(root); }
    if (cancel) { meter.style.setProperty('--v', '0%'); pct.textContent = 'Annulé'; return; }
    var v = 0; meter.style.setProperty('--v', '0%'); pct.textContent = '0 %';
    uploads.set(root, setInterval(function () {
      v = Math.min(100, v + 4 + Math.round(Math.random() * 6)); meter.style.setProperty('--v', v + '%');
      pct.textContent = v < 100 ? v + ' %' : 'Importé';
      if (v >= 100) { clearInterval(uploads.get(root)); uploads.delete(root); }
    }, 110));
  }

  /* ── inline title edit ── */
  function inlineEdit(box) {
    if (box.classList.contains('edit')) return;
    var span = $('span', box), inp = document.createElement('input'), open = true;
    inp.value = span.textContent; inp.setAttribute('aria-label', 'Titre'); box.classList.add('edit'); span.hidden = true; box.insertBefore(inp, span);
    inp.focus(); inp.select();
    function done(keep) {
      if (!open) return; open = false;
      if (keep && inp.value.trim()) span.textContent = inp.value.trim();
      span.hidden = false; box.classList.remove('edit'); inp.remove();
    }
    inp.addEventListener('blur', function () { done(true); });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') done(true); else if (e.key === 'Escape') done(false); e.stopPropagation(); });
  }

  /* ── dropdown ── */
  function ddClose(d) { d.classList.remove('open'); $('.dd-m', d).hidden = true; $('button', d).setAttribute('aria-expanded', 'false'); }

  /* ── 4. per-instance setup (after cloning) ── */
  $$('[data-date]').forEach(calInit);
  $$('[data-multi]').forEach(multiSync);
  $$('[data-matrix]').forEach(matrixSync);
  $$('.chat-l').forEach(function (l) { chatStart.set(l, l.innerHTML); });

  /* ── view + icon set ── */
  var body = document.body, view = $('#view'), icons = $('#icons');
  function setView(v) {
    if (['light', 'dark', 'both'].indexOf(v) < 0) v = 'both';
    body.dataset.view = v;
    if (view) $$('button', view).forEach(function (b) { var on = b.dataset.v === v; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    save('trame7-view', v); syncAllTabs(); repaint();
  }
  function setIcons(m) {
    iconMode = m === 'stroke' && hasLucide ? 'stroke' : 'pixel';
    if (icons) $$('button', icons).forEach(function (b) { var on = b.dataset.ic === iconMode; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); if (b.dataset.ic === 'stroke') b.disabled = !hasLucide; });
    renderIcons();
  }

  /* single-choice groups that drive something else */
  function group(el, dir) {
    var d = el.dataset, x;
    if (d.tab && (x = el.closest('[data-tabs]'))) { var ps = $$('[data-panel]', x); show(ps, ps.filter(function (p) { return p.dataset.panel === d.tab; })[0], dir); return; }
    if (d.m && (x = el.closest('.frame'))) { membersSync(x); return; }
    if (d.b) { $$('[data-price], small[data-m]', el.closest('.stage')).forEach(function (p) { p.textContent = p.dataset[d.b]; }); return; }
    if (d.r && (x = el.closest('[data-dash]'))) { dashSet(x, d.r, dir); return; }
    if (d.z && (x = el.closest('[data-road]'))) { x.style.setProperty('--z', d.z); $('.tb .tag', x).textContent = d.z === '2' ? '1er trimestre 2027' : '1er semestre 2027'; return; }
    if (d.f !== undefined && (x = el.closest('[data-lib]'))) { libSync(x); return; }
    if ((x = el.closest('.app')) && el.closest('.tb--sub')) { shellFilter(x, Array.prototype.indexOf.call(el.parentNode.children, el)); }
  }

  /* ── 5. delegated events ── */
  document.addEventListener('click', function (ev) {
    var t = ev.target, el, x;
    if (!t.closest) return;
    $$('.dd.open').forEach(function (d) { if (!d.contains(t) || t.closest('.dd-m .menu-i')) ddClose(d); });

    if ((el = t.closest('#view button'))) { setView(el.dataset.v); return; }
    if ((el = t.closest('#icons button'))) { setIcons(el.dataset.ic); return; }

    el = t.closest('.seg button, .tabs .tab, .pills button, .pager button');
    if (el && el.closest('.pane')) {
      if (el.closest('.pager') && !/^\d+$/.test(el.textContent.trim())) return;
      var sib = $$(':scope > button', el.parentNode), was = sib.indexOf($(':scope > button.on', el.parentNode)), now = sib.indexOf(el);
      sib.forEach(function (b) { b.classList.toggle('on', b === el); });
      if (!el.closest('.pager')) syncTabs(el.parentNode);
      if (now !== was) group(el, now < was ? -1 : 1);
      return;
    }
    if ((el = t.closest('[data-select] .menu-i'))) {
      var root = el.closest('[data-select]'), trig = $('[data-trigger]', root), g = $('svg.g', el), lab = $('span', el);
      $$('.menu-i', root).forEach(function (o) { o.classList.toggle('on', o === el); o.setAttribute('aria-selected', o === el); });
      if (trig && g && lab) {
        var was = $('svg.g', trig), nu = g.cloneNode(true), h0 = $('use', was).getAttribute('href'), h1 = $('use', nu).getAttribute('href');
        was.replaceWith(nu); $('span', trig).textContent = lab.textContent;
        if (window.Trame && h0.indexOf('#s-') === 0 && h1.indexOf('#s-') === 0) window.Trame.status(nu, h0.slice(3), h1.slice(3));
      }
      return;
    }
    if ((el = t.closest('[data-dd] > button'))) {
      x = el.parentNode; var open = !x.classList.contains('open');
      x.classList.toggle('open', open); $('.dd-m', x).hidden = !open; el.setAttribute('aria-expanded', open); return;
    }
    /* primitives */
    if ((el = t.closest('.cal [data-nav]'))) { x = el.closest('.cal'); x._view = new Date(x._view.getFullYear(), x._view.getMonth() + (+el.dataset.nav), 1); calRender(x); return; }
    if ((el = t.closest('.cal [data-d]'))) { calSet(el.closest('[data-date]'), new Date(+el.dataset.d)); return; }
    if ((el = t.closest('[data-date] [data-add]'))) {
      var now = day0(new Date());
      calSet(el.closest('[data-date]'), el.dataset.add === 'clear' ? null : new Date(now.getFullYear(), now.getMonth(), now.getDate() + (+el.dataset.add))); return;
    }
    if ((el = t.closest('[data-rm]'))) { x = document.getElementById(el.dataset.rm); if (x) { x.checked = false; multiSync(x.closest('[data-multi]')); } return; }
    if ((el = t.closest('.acc-h'))) {
      x = el.parentNode; var was = x.classList.contains('open');
      $$('.acc-i', x.parentNode).forEach(function (i) { i.classList.remove('open'); $('.acc-h', i).setAttribute('aria-expanded', 'false'); });
      if (!was) { x.classList.add('open'); el.setAttribute('aria-expanded', 'true'); }
      return;
    }
    if ((el = t.closest('[data-stepper] button'))) {
      x = $('input', el.parentNode); var v = (parseInt(x.value, 10) || 0) + (el === el.parentNode.firstElementChild ? -1 : 1);
      x.value = Math.max(+x.dataset.min, Math.min(+x.dataset.max, v)); return;
    }
    if ((el = t.closest('[data-inline]'))) { inlineEdit(el); return; }
    if ((el = t.closest('[data-copy]'))) {
      var code = $('code', el.parentNode), lab2 = $('span', el);
      try { if (navigator.clipboard) navigator.clipboard.writeText(code.textContent).catch(function () { /* clipboard refused */ }); } catch (e) { /* clipboard unavailable */ }
      if (el.dataset.lock) return; el.dataset.lock = '1';
      lab2.textContent = 'Copié'; setIcon($('[data-i]', el), 'check');
      setTimeout(function () { lab2.textContent = 'Copier'; setIcon($('[data-i]', el), 'copy'); delete el.dataset.lock; }, 1500); return;
    }
    if ((el = t.closest('button.tw'))) { el.closest('li').classList.toggle('open'); return; }
    if ((el = t.closest('.tree-i'))) { $$('.tree-i', el.closest('.tree')).forEach(function (i) { i.classList.toggle('on', i === el); }); return; }
    if ((el = t.closest('[data-drop]'))) { upload(el.closest('[data-upload]')); return; }
    if ((el = t.closest('[data-upload] .file .btn'))) { upload(el.closest('[data-upload]'), true); return; }
    if ((el = t.closest('.toolbar button'))) { var on = !el.classList.contains('on'); el.classList.toggle('on', on); el.setAttribute('aria-pressed', on); return; }
    /* blocks */
    if ((el = t.closest('.selbar [aria-label="Annuler la sélection"]'))) { x = el.closest('.app'); $$('.irow input', x).forEach(function (i) { i.checked = false; }); shellSync(x); return; }
    if ((el = t.closest('.tbl-wrap th')) && !t.closest('.check')) { tableSort(el); return; }
    if ((el = t.closest('.tk-body .sub'))) { subCycle(el); return; }
    if ((el = t.closest('.composer .btn--primary'))) {
      x = el.closest('.composer');
      if (x.closest('.chat')) { var ta = $('textarea', x); chatSend(x.closest('.chat'), ta.value); ta.value = ''; } else if (x.closest('.tk-body')) comment(x);
      return;
    }
    if ((el = t.closest('[data-ask]'))) { chatSend(el.closest('.chat'), el.dataset.ask); return; }
    if ((el = t.closest('.chat [data-reset]'))) { x = $('.chat-l', el.closest('.chat')); x.innerHTML = chatStart.get(x) || ''; renderIcons(x); delete el.closest('.chat').dataset.busy; return; }
    if ((el = t.closest('.cmdk-list .menu-i:not([data-none])'))) { cmdPick(el.closest('.cmdk'), el); cmdRun(el); return; }
    if ((el = t.closest('[data-invite]'))) {
      x = $('.menu', el.closest('.frame')); x.hidden = !x.hidden; el.setAttribute('aria-expanded', !x.hidden);
      if (!x.hidden) { x.style.animation = 'none'; void x.offsetWidth; x.style.animation = 'pop-in .18s cubic-bezier(.2,.8,.2,1)'; }
      return;
    }
    if ((el = t.closest('[data-revoke]'))) {
      x = el.closest('.frame'); var row = $('[data-invite]', x).closest('tr'); row.remove(); el.closest('.menu').hidden = true;
      var cnt = $('.tab[data-m="invite"] .count', x); if (cnt) cnt.textContent = '0';
      membersSync(x); toast('Invitation révoquée'); return;
    }
    if ((el = t.closest('.play'))) { togglePlay(el); return; }
    if ((el = t.closest('.gen-set .btn--ghost'))) { $$('.range', el.closest('.gen-set')).forEach(function (r) { r.value = r.defaultValue; r.style.setProperty('--v', r.value + '%'); }); return; }
    if ((el = t.closest('.ntf'))) { x = el.closest('.inbox'); $$('.ntf', x).forEach(function (n) { n.classList.toggle('on', n === el); }); markRead(el); inboxSync(x); return; }
    if ((el = t.closest('.inbox [aria-label="Tout marquer comme lu"], .inbox .empty .btn'))) { x = el.closest('.inbox'); $$('.ntf', x).forEach(markRead); inboxSync(x); return; }
    if ((el = t.closest('[data-run]'))) { runFlow(el); return; }
    if ((el = t.closest('.flow-c > .node'))) { $$('.node', el.parentNode).forEach(function (n) { n.classList.toggle('on', n === el); }); return; }
    if ((el = t.closest('.wiz [data-next]'))) { wizGo(el.closest('.wiz'), 1); return; }
    if ((el = t.closest('.wiz [data-prev]'))) { wizGo(el.closest('.wiz'), -1); return; }
    if ((el = t.closest('[data-go]'))) { busy(el, 'Import…', function () { toast('128 lignes importées'); }); return; }
    if ((el = t.closest('[data-add]')) && el.closest('.vrow')) {
      var added = !el.classList.contains('on'); el.classList.toggle('on', added);
      $('span', el).textContent = added ? 'Ajoutée' : 'Ajouter'; setIcon($('[data-i]', el), added ? 'check' : 'plus'); return;
    }
    if ((el = t.closest('[data-connect]'))) {
      busy(el, 'Connexion…', function () {
        var card = el.closest('.card'), led = $('.led', card);
        card.dataset.integ = 'on'; led.className = 'led c-green sp'; led.textContent = 'CONNECTÉ';
        el.className = 'btn btn--sm'; el.textContent = 'Gérer'; el.removeAttribute('data-connect');
        toast($('b', card).textContent + ' connecté');
      });
      return;
    }
    if ((el = t.closest('[aria-label="Ajouter aux favoris"]'))) { var fav = !el.classList.contains('on'); el.classList.toggle('on', fav); el.setAttribute('aria-pressed', fav); return; }
    if ((el = t.closest('[data-busy]'))) { busy(el, el.dataset.busy, function () { toast(el.dataset.done); }); return; }
    if ((el = t.closest('[data-toast]'))) { toast(el.dataset.toast); return; }
    if ((el = t.closest('.pane a:not([href])'))) ev.preventDefault();
  });

  document.addEventListener('change', function (ev) {
    var t = ev.target, x;
    if (!t.closest) return;
    if ((x = t.closest('.irow')) && (x = x.closest('.app'))) { shellSync(x); return; }
    if ((x = t.closest('.tbl-wrap'))) { if (t.closest('thead')) $$('tbody input', x).forEach(function (i) { i.checked = t.checked; }); tableSync(x); return; }
    if ((x = t.closest('[data-multi]')) && t.type === 'checkbox') { multiSync(x); return; }
    if ((x = t.closest('[data-matrix]')) && t.closest('table')) {
      if (t.dataset.col) $$('tbody tr', x).forEach(function (tr) { $('input', tr.children[+t.dataset.col]).checked = t.checked; });
      matrixSync(x); return;
    }
    if ((x = t.closest('[data-import]')) && t.type === 'checkbox') { importSync(x); return; }
    if ((x = t.closest('[role="alertdialog"]'))) { confirmSync(x); return; }
    if ((x = t.closest('.flow-s .switch'))) { var tag = $('.tag', x); tag.className = 'tag ' + (t.checked ? 'c-green' : 'c-gray'); tag.lastChild.textContent = t.checked ? 'En service' : 'En pause'; $('.dot', tag).className = 'dot ' + (t.checked ? 'c-green' : 'c-gray'); }
  });
  function confirmSync(dlg) {
    var ok = norm($('.input', dlg).value) === 'atelier nord' && $('input[type=checkbox]', dlg).checked;
    $('.btn--destructive', dlg).disabled = !ok;
  }

  document.addEventListener('input', function (ev) {
    var r = ev.target, x;
    if (!r.closest) return;
    if (r.classList.contains('range')) { var min = +r.min || 0, max = +r.max || 100; r.style.setProperty('--v', ((r.value - min) / (max - min) * 100) + '%'); return; }
    if ((x = r.closest('.cmdk'))) { cmdFilter(x); return; }
    if ((x = r.closest('[role="alertdialog"]'))) { confirmSync(x); return; }
    if (r.closest('.input-wrap') && (x = r.closest('.frame')) && $('[data-m]', x)) { membersSync(x); return; }
    if (r.hasAttribute('data-q') && (x = r.closest('[data-lib]'))) { libSync(x); return; }
    if (r.closest('.menu-search') && (x = r.closest('[data-multi]'))) {
      var q = norm(r.value), n = 0;
      $$('.menu label', x).forEach(function (l) { var ok = !q || norm(l.textContent).indexOf(q) >= 0; l.hidden = !ok; if (ok) n++; });
      $('[data-none]', x).hidden = n > 0; return;
    }
    if ((x = r.closest('[data-stepper]'))) { r.value = r.value.replace(/[^\d]/g, '').slice(0, 2); return; }
    if ((x = r.closest('[data-otp]'))) {
      r.value = r.value.replace(/[^\d]/g, '').slice(-1);
      var cells = $$('input', x), i = cells.indexOf(r);
      if (r.value && cells[i + 1]) cells[i + 1].focus();
      x.classList.toggle('ok', cells.every(function (c) { return c.value; }));
    }
  });
  document.addEventListener('paste', function (ev) {
    var x = ev.target.closest && ev.target.closest('[data-otp]'); if (!x) return;
    var digits = ((ev.clipboardData || window.clipboardData).getData('text') || '').replace(/[^\d]/g, ''); if (!digits) return;
    ev.preventDefault();
    var cells = $$('input', x); cells.forEach(function (c, i) { c.value = digits[i] || ''; });
    x.classList.toggle('ok', cells.every(function (c) { return c.value; }));
    (cells[Math.min(digits.length, cells.length - 1)] || cells[0]).focus();
  });

  document.addEventListener('keydown', function (ev) {
    var t = ev.target, x, k = ev.key;
    if (k === 'Escape') $$('.dd.open').forEach(ddClose);
    if (!t.closest) return;
    if ((x = t.closest('.cmdk'))) {
      var items = cmdItems(x), i = -1; items.forEach(function (it, n) { if (it.classList.contains('on')) i = n; });
      if (k === 'ArrowDown' || k === 'ArrowUp') { ev.preventDefault(); if (items.length) cmdPick(x, items[(i + (k === 'ArrowDown' ? 1 : -1) + items.length) % items.length]); }
      else if (k === 'Enter' && items[i]) { ev.preventDefault(); cmdRun(items[i]); }
      else if (k === 'Escape' && t.value) { t.value = ''; cmdFilter(x); }
      return;
    }
    if (t.tagName === 'TEXTAREA' && (x = t.closest('.composer')) && k === 'Enter') {
      if (x.closest('.chat') ? !ev.shiftKey : (ev.metaKey || ev.ctrlKey)) { ev.preventDefault(); $('.btn--primary', x).click(); }
      return;
    }
    if (t.hasAttribute('data-inline') && (k === 'Enter' || k === ' ')) { ev.preventDefault(); inlineEdit(t); return; }
    if ((x = t.closest('[data-otp]')) && k === 'Backspace' && !t.value) { var c = $$('input', x), p = c[c.indexOf(t) - 1]; if (p) { p.focus(); p.value = ''; x.classList.remove('ok'); } }
  });
  document.addEventListener('submit', function (ev) { ev.preventDefault(); });
  document.addEventListener('mouseover', function (ev) {
    var chip = ev.target.closest && ev.target.closest('.hc .chip');
    if (chip && !(ev.relatedTarget && chip.contains(ev.relatedTarget))) { var card = $('.hc-card', chip.parentNode); card.style.animation = 'none'; void card.offsetWidth; card.style.animation = ''; }
  });
  ['dragover', 'dragleave', 'drop'].forEach(function (type) {
    document.addEventListener(type, function (ev) {
      var z = ev.target.closest && ev.target.closest('[data-drop]'); if (!z) return;
      ev.preventDefault(); z.classList.toggle('over', type === 'dragover');
      if (type === 'drop') upload(z.closest('[data-upload]'));   /* the file itself is never read */
    });
  });

  /* ── kanban: drag a card between columns (mouse or pen) ── */
  var drag = null;
  function bump(col, d) { var c = $('.kb-h .faint', col); if (c) c.textContent = (parseInt(c.textContent, 10) || 0) + d; }
  document.addEventListener('pointerdown', function (ev) {
    if (ev.button || ev.pointerType === 'touch' || !ev.target.closest) return;
    var card = ev.target.closest('.kb-card'); if (!card || ev.target.closest('button')) return;
    drag = { card: card, kb: card.closest('.kb'), from: card.parentNode, x: ev.clientX, y: ev.clientY, on: false };
  });
  document.addEventListener('pointermove', function (ev) {
    if (!drag) return;
    if (!drag.on) {
      if (Math.abs(ev.clientX - drag.x) + Math.abs(ev.clientY - drag.y) < 5) return;
      var r = drag.card.getBoundingClientRect();
      drag.on = true; drag.dx = drag.x - r.left; drag.dy = drag.y - r.top;
      drag.ghost = drag.card.cloneNode(true); drag.ghost.classList.add('kb-ghost'); drag.ghost.style.width = r.width + 'px';
      drag.card.closest('.pane').appendChild(drag.ghost);
      drag.drop = document.createElement('div'); drag.drop.className = 'kb-drop d2'; drag.drop.style.setProperty('--dh', r.height + 'px'); drag.drop.style.setProperty('--dc', 'var(--line-2)');
      drag.from.insertBefore(drag.drop, drag.card); drag.card.hidden = true; body.classList.add('dragging');
    }
    drag.ghost.style.left = (ev.clientX - drag.dx) + 'px'; drag.ghost.style.top = (ev.clientY - drag.dy) + 'px';
    var over = document.elementFromPoint(ev.clientX, ev.clientY), col = over && over.closest('.kb-col');
    if (col && col.closest('.kb') === drag.kb) {
      var before = null;
      $$('.kb-card', col).some(function (c) { if (c.hidden) return false; var cr = c.getBoundingClientRect(); if (ev.clientY < cr.top + cr.height / 2) { before = c; return true; } return false; });
      if (before) { if (drag.drop.nextElementSibling !== before) col.insertBefore(drag.drop, before); }
      else if (col.lastElementChild !== drag.drop) col.appendChild(drag.drop);
    }
    ev.preventDefault();
  });
  function dragEnd() {
    if (!drag) return;
    if (drag.on) {
      var to = drag.drop.parentNode, card = drag.card;
      to.insertBefore(card, drag.drop); drag.drop.remove(); drag.ghost.remove(); card.hidden = false; body.classList.remove('dragging');
      if (to !== drag.from) { bump(drag.from, -1); bump(to, 1); }
      replay(card, 'settle');
    }
    drag = null;
  }
  document.addEventListener('pointerup', dragEnd);
  document.addEventListener('pointercancel', dragEnd);

  /* scroll-spy on the rail */
  if (rail && 'IntersectionObserver' in window) {
    var links = {}; $$('a', rail).forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var cur = null;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        if (cur) cur.classList.remove('on');
        cur = links[e.target.id]; if (cur) cur.classList.add('on');
      });
    }, { rootMargin: '-64px 0px -72% 0px' });
    $$('.spec').forEach(function (s) { io.observe(s); });
  }

  /* ── 6. blueprint scenes ──
     bp.js holds one raster per scene, rendered ahead of time by @forgeron/blueprint: one byte per cell naming a colour slot
     (0 none, 1 background, 2 ink, 3 dim, 4 faint, 5 accent, 6 signal, 7 alert), run-length encoded. The hero also carries
     one delta per frame for a 4 s loop. Slots are resolved here against the tokens of the theme the canvas sits in. */
  var probe = document.createElement('canvas'); probe.width = probe.height = 1;
  var pctx = probe.getContext('2d', { willReadFrequently: true });
  function rgb(css) {
    pctx.clearRect(0, 0, 1, 1); pctx.fillStyle = '#000'; pctx.fillStyle = (css || '').trim() || '#000'; pctx.fillRect(0, 0, 1, 1);
    var d = pctx.getImageData(0, 0, 1, 1).data;
    return ((d[3] << 24) | (d[2] << 16) | (d[1] << 8) | d[0]) >>> 0;
  }
  function bpPalette(el) {
    var cs = getComputedStyle(el), ink = rgb(cs.getPropertyValue('--ink'));
    return [0, 0, ink, rgb(cs.getPropertyValue('--ink-3')), rgb(cs.getPropertyValue('--edge')), ink, ink, rgb(cs.getPropertyValue('--bad'))];
  }
  var rasters = {};
  function bpData(name) {
    var s = BP[name]; if (!s) return null;
    if (!rasters[name]) {
      var bin = atob(s.d), out = new Uint8Array(s.w * s.h), p = 0;
      for (var i = 0; i < bin.length; i += 2) { var c = bin.charCodeAt(i + 1); out.fill(bin.charCodeAt(i), p, p + c); p += c; }
      rasters[name] = out;
    }
    return rasters[name];
  }
  var dpr2 = (window.devicePixelRatio || 1) >= 2;
  function bpScale(cv, s, slack) {
    var host = cv.closest('.hero-art, .pane') || cv.parentNode, avail = host.clientWidth - (host.classList.contains('pane') ? 48 : 0) + (slack || 0);
    if (!avail || avail <= 0) return 2;
    return s.w * 2 <= avail ? 2 : (dpr2 && s.w * 1.5 <= avail) ? 1.5 : 1;
  }
  function bpPaint(cv, data, rows) {
    var s = BP[cv.dataset.bp]; if (!s) return;
    data = data || bpData(cv.dataset.bp);
    var sc = bpScale(cv, s, cv.id === 'scene' ? 40 : 0);
    if (cv.width !== s.w || cv.height !== s.h) { cv.width = s.w; cv.height = s.h; }
    cv.style.width = (s.w * sc) + 'px'; cv.style.height = (s.h * sc) + 'px';
    if (cv.id === 'scene') cv.parentNode.style.height = (s.h * sc) + 'px';
    var ctx = cv.getContext('2d'), img = ctx.createImageData(s.w, s.h), buf = new Uint32Array(img.data.buffer), pal = bpPalette(cv);
    var n = rows == null ? data.length : Math.min(data.length, rows * s.w);
    for (var i = 0; i < n; i++) buf[i] = pal[data[i]];
    ctx.putImageData(img, 0, 0);
  }
  /* hero: printed line by line once, then the packets and the bobbing cube loop */
  var scene = $('#scene'), hero = null, visible = true;
  function heroPaint() { if (hero) bpPaint(scene, hero.data, hero.reveal); }
  function heroStart() {
    var s = BP.hero; if (!scene || !s) return;
    hero = { data: Uint8Array.from(bpData('hero')), k: 0, reveal: reduce ? null : 0, frames: [] };
    heroPaint();
    if (reduce || !s.frames || !s.frames.length) return;
    setInterval(function () {
      if (!visible || document.hidden) return;
      if (hero.reveal != null) { hero.reveal += Math.ceil(s.h / 9); if (hero.reveal >= s.h) hero.reveal = null; }
      var f = hero.frames[hero.k];
      if (!f) { var bin = atob(s.frames[hero.k]); f = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) f[i] = bin.charCodeAt(i); hero.frames[hero.k] = f; }
      for (var j = 0; j < f.length; j += 4) hero.data[f[j] | (f[j + 1] << 8) | (f[j + 2] << 16)] = f[j + 3];
      hero.k = (hero.k + 1) % s.frames.length;
      heroPaint();
    }, 1000 / (s.fps || 10));
  }
  function repaint() { $$('canvas[data-bp]').forEach(function (cv) { if (cv === scene) heroPaint(); else bpPaint(cv); }); }

  /* ── start ── */
  heroStart();
  setIcons(iconMode);
  setView(saved('trame7-view') || 'both');
  if (scene && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(scene);
  var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { syncAllTabs(); repaint(); }, 120); });
  if (window.MutationObserver) new MutationObserver(repaint).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  if (window.matchMedia) { var mq = matchMedia('(prefers-color-scheme: dark)'); if (mq.addEventListener) mq.addEventListener('change', repaint); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { syncAllTabs(); repaint(); });
})();
