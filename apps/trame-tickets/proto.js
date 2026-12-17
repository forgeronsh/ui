/* Trame, prototype de suivi de tickets. Demo data is fictional and lives in memory: a reload resets it.
   1. data   2. small HTML builders   3. views   4. floating menu   5. overlays (palette, new ticket)
   6. actions, all delegated from data-act   7. board drag   8. keyboard */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const FORGE = window.FORGE_ICONS || {};
  const reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const h = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
  function saved(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }

  /* ── 1. data ── */
  const ME = 'im';
  const USERS = {
    im: { n: 'Inès Morel', i: 'IM', c: 'c-vio' }, tg: { n: 'Théo Garnier', i: 'TG', c: 'c-green' }, cr: { n: 'Camille Roux', i: 'CR', c: 'c-amber' },
    sl: { n: 'Sacha Lemaire', i: 'SL', c: 'c-blue' }, nb: { n: 'Nora Benali', i: 'NB', c: 'c-red' }
  };
  const STATUS = [['backlog', 'Backlog'], ['todo', 'À faire'], ['prog', 'En cours'], ['review', 'En revue'], ['done', 'Terminé'], ['cancel', 'Annulé']];
  const SNAME = Object.fromEntries(STATUS);
  const SORDER = ['review', 'prog', 'todo', 'backlog', 'done', 'cancel'];
  const PRI = [[0, 'Aucune priorité', 'p-none'], [1, 'Urgente', 'p-urgent'], [2, 'Haute', 'p-high'], [3, 'Moyenne', 'p-med'], [4, 'Basse', 'p-low']];
  const LABELS = { bug: ['Bug', 'c-red'], feat: ['Fonctionnalité', 'c-vio'], ux: ['UX', 'c-green'], api: ['API', 'c-blue'], docs: ['Docs', 'c-amber'], design: ['Design', 'c-gray'] };
  const PROJECTS = {
    pal: { n: 'Palette de commandes v2', lead: 'im', due: '30 avr.' }, dash: { n: 'Refonte du tableau de bord', lead: 'tg', due: '15 mai' }, api: { n: 'API publique', lead: 'sl', due: '12 juin' }
  };
  const CYCLES = { c14: { n: 'Cycle 14', d: 'du 24 mars au 6 avril', now: true }, c15: { n: 'Cycle 15', d: 'du 7 au 20 avril' } };
  const TEAMS = { PRD: { n: 'Produit', i: 'PR', c: 'c-blue', next: 134 }, VEN: { n: 'Ventes', i: 'VE', c: 'c-green', next: 43 } };
  const DUE = [[null, 'Aucune échéance'], ['2 avr.', "Aujourd'hui, 2 avr."], ['3 avr.', 'Demain, 3 avr.'], ['6 avr.', 'Fin du cycle, 6 avr.'], ['15 avr.', '15 avr.'], ['30 avr.', '30 avr.']];
  const EST = [null, 1, 2, 3, 5, 8];
  let CLOCK = 0;
  function I(id, t, s, p, a, l, pr, cy, est, due, by, at, d) {
    return { id: id, team: id.split('-')[0], t: t, d: d || '', s: s, p: p, a: a, l: l || [], pr: pr || null, cy: cy || null, est: est || null, due: due || null, by: by, at: at, upd: ++CLOCK,
      subs: [], sub: by === ME || a === ME, re: [], act: [{ k: 'create', u: by, w: 'le ' + at }] };
  }
  const ISSUES = [
    I('PRD-133', 'Le raccourci ⌘K ne s\'ouvre pas dans la vue tableau', 'review', 1, 'im', ['bug'], 'pal', 'c14', 1, '2 avr.', 'cr', '31 mars', 'Dans la vue tableau, le raccourci est intercepté par le glisser-déposer. Il doit ouvrir la palette quelle que soit la vue.'),
    I('PRD-132', 'Afficher les sous-tickets dans les cartes du tableau', 'todo', 3, 'im', ['feat'], 'dash', 'c14', 2, null, 'tg', '31 mars'),
    I('PRD-131', 'Exporter les tickets au format CSV', 'todo', 2, null, ['api'], 'api', 'c14', 3, '15 avr.', 'sl', '1 avr.', 'L\'export reprend les colonnes visibles et les filtres actifs de la vue.'),
    I('PRD-130', 'Rédiger le guide d\'intégration de l\'API', 'todo', 4, 'sl', ['docs'], 'api', 'c15', 2, null, 'sl', '1 avr.'),
    I('PRD-129', 'Ajouter la recherche de tickets à la palette de commandes', 'prog', 2, 'im', ['feat', 'ux'], 'pal', 'c14', 3, '15 avr.', 'im', '23 mars', 'La palette doit trouver un ticket par son identifiant ou par un mot du titre, puis l\'ouvrir avec Entrée. Les résultats apparaissent sous les commandes, triés par date de modification.'),
    I('PRD-128', 'Refondre l\'écran d\'accueil du tableau de bord', 'prog', 1, 'im', ['design'], 'dash', 'c14', 5, '6 avr.', 'tg', '28 mars', 'L\'accueil montre d\'abord les tickets du cycle en cours, puis les indicateurs de la semaine.'),
    I('PRD-127', 'Limiter les appels de l\'API à 60 requêtes par minute', 'todo', 2, 'sl', ['api'], 'api', 'c15', 3, null, 'sl', '30 mars'),
    I('PRD-126', 'Ajouter les filtres enregistrés à la barre latérale', 'backlog', 3, null, ['feat', 'ux'], null, null, null, null, 'im', '29 mars'),
    I('PRD-125', 'Documenter les webhooks de statut', 'backlog', 4, null, ['docs', 'api'], 'api', null, null, null, 'sl', '29 mars'),
    I('PRD-124', 'Détecter automatiquement le thème du système', 'prog', 2, 'tg', ['ux'], 'dash', 'c14', 2, '3 avr.', 'im', '27 mars'),
    I('PRD-123', 'Importer des tickets depuis un fichier CSV', 'backlog', 0, null, ['feat'], null, null, null, null, 'nb', '27 mars'),
    I('PRD-122', 'Revoir les contrastes du thème sombre', 'backlog', 3, 'nb', ['design'], 'dash', null, 2, null, 'nb', '26 mars'),
    I('PRD-121', 'Corriger le tri par date dans la table des entreprises', 'review', 3, 'cr', ['bug'], null, 'c14', 1, null, 'nb', '25 mars'),
    I('PRD-119', 'Mettre à jour les jetons de couleur du thème sombre', 'backlog', 0, null, ['design'], null, null, null, null, 'im', '24 mars'),
    I('PRD-117', 'Préparer la démonstration du cycle 14', 'backlog', 4, 'nb', [], null, null, null, '6 avr.', 'tg', '24 mars'),
    I('PRD-116', 'Mener les entretiens de cadrage', 'done', 3, 'tg', [], 'dash', 'c14', 3, null, 'tg', '20 mars'),
    I('PRD-115', 'Publier la référence de l\'API en ligne', 'done', 2, 'sl', ['api', 'docs'], 'api', 'c14', 2, null, 'sl', '19 mars'),
    I('PRD-114', 'Corriger le défilement de la liste sur mobile', 'done', 2, 'cr', ['bug'], null, 'c14', 1, null, 'cr', '18 mars'),
    I('PRD-112', 'Synchroniser les statuts avec le dépôt de code', 'cancel', 0, null, ['api'], null, null, null, null, 'tg', '15 mars'),
    I('VEN-42', 'Préparer l\'offre annuelle pour les équipes de vingt personnes', 'prog', 2, 'nb', [], null, null, null, '15 avr.', 'nb', '30 mars'),
    I('VEN-41', 'Relancer les essais arrivés à échéance', 'todo', 3, 'nb', [], null, null, null, null, 'nb', '29 mars'),
    I('VEN-40', 'Mettre à jour la page des offres du site', 'backlog', 4, null, ['docs'], null, null, null, null, 'cr', '26 mars'),
    I('VEN-38', 'Rédiger l\'étude de cas Atelier Nord', 'done', 0, 'cr', ['docs'], null, null, null, null, 'cr', '17 mars')
  ];
  const byId = id => ISSUES.filter(i => i.id === id)[0];
  (function seed() {
    const a = byId('PRD-129');
    a.subs = [{ t: 'Indexer les titres côté serveur', s: 'done', a: 'sl' }, { t: 'Afficher les résultats sous les commandes', s: 'prog', a: 'im' }, { t: 'Mettre en évidence le texte trouvé', s: 'todo', a: null }, { t: 'Gérer l\'absence de résultat', s: 'todo', a: null }];
    a.re = [{ e: '👍', l: 'Pouce levé', n: 2 }, { e: '🎉', l: 'Fête', n: 1 }];
    a.act.push({ k: 'change', u: 'tg', f: 's', from: 'todo', to: 'prog', w: 'il y a 4 jours' }, { k: 'comment', u: 'cr', x: 'Pensez aux identifiants saisis sans tiret, par exemple « prd129 ».', w: 'hier à 16:40' });
    byId('PRD-133').act.push({ k: 'comment', u: 'cr', x: 'Reproduit sur la vue tableau uniquement, la liste fonctionne.', w: 'hier à 11:05' });
    byId('PRD-128').subs = [{ t: 'Maquetter la zone des tickets du cycle', s: 'done', a: 'im' }, { t: 'Choisir les trois indicateurs', s: 'todo', a: 'tg' }];
  })();
  const NOTIFS = [
    { id: 1, i: 'PRD-129', u: 'cr', x: 'a commenté : Pensez aux identifiants saisis sans tiret…', w: '12 min' },
    { id: 2, i: 'PRD-124', u: 'tg', x: 'vous a demandé une relecture', w: '26 min' },
    { id: 3, i: 'PRD-133', u: 'cr', x: 'vous a assigné ce ticket', w: '1 h' },
    { id: 4, i: 'PRD-128', u: 'nb', x: 'a passé la priorité à Urgente', w: '3 h', read: true },
    { id: 5, i: 'PRD-116', u: 'tg', x: 'a terminé le ticket', w: 'hier', read: true }
  ];
  const VIEWS_SAVED = [
    { n: 'Bugs ouverts', d: 'Libellé Bug, hors tickets terminés', f: { l: 'bug' }, tab: 'active', ic: 'circle-alert' },
    { n: 'Urgent cette semaine', d: 'Priorité urgente, toutes équipes Produit', f: { p: 1 }, tab: 'all', ic: 'zap' },
    { n: 'Sans assignation', d: 'Tickets que personne n\'a pris', f: { a: 'none' }, tab: 'all', ic: 'user' }
  ];

  const S = { route: { v: 'issues', team: 'PRD', tab: 'all' }, hist: [], layout: 'list', group: 's', filter: {}, sel: {}, cur: -1, ctx: [], loading: true, star: {}, keys: {}, anim: {}, hop: {}, hopRe: null, hide: { backlog: true, cancel: true } };

  /* ── 2. builders ── */
  function runs(rows, ch) {
    let d = '';
    rows.forEach(function (r, y) {
      for (let x = 0; x < r.length;) {
        if (r[x] !== ch) { x++; continue; }
        const s = x; while (x < r.length && r[x] === ch) x++;
        d += 'M' + s + ' ' + y + 'h' + (x - s) + 'v1h-' + (x - s) + 'z';
      }
    });
    return d;
  }
  const ICO = {};
  function ico(name, cls) {
    if (!ICO[name]) {
      const f = FORGE[name]; if (!f) return '';
      const rows = f.r || f, g = f.g || 12, o = runs(rows, 'o');
      ICO[name] = ' viewBox="0 0 ' + g + ' ' + g + '" aria-hidden="true"><path d="' + runs(rows, '#') + '"/>' + (o ? '<path class="o" d="' + o + '"/>' : '') + '</svg>';
    }
    return '<svg class="lucide pxi' + (cls ? ' ' + cls : '') + '"' + ICO[name];
  }
  const sg = (s, key) => '<svg class="g g--' + s + '"' + (key ? ' data-sg="' + key + '"' : '') + '><use href="#s-' + s + '"/></svg>';
  const pg = (p, key) => '<svg class="g ' + (p === 1 ? 'g--urgent' : 'g--pri') + '"' + (key ? ' data-pg="' + key + '"' : '') + '><use href="#' + PRI[p][2] + '"/></svg>';
  function av(u, sm, cls) {
    const m = sm ? ' av--sm' : '';
    return u && USERS[u] ? '<span class="av' + m + ' ' + USERS[u].c + (cls ? ' ' + cls : '') + '" title="' + h(USERS[u].n) + '">' + USERS[u].i + '</span>' : '<span class="av' + m + ' av--empty" title="Non assigné"></span>';
  }
  const tav = (t, sm) => '<span class="av' + (sm ? ' av--sm' : '') + ' ' + TEAMS[t].c + '">' + TEAMS[t].i + '</span>';
  const lab = k => '<span class="badge"><span class="dot ' + LABELS[k][1] + '"></span>' + h(LABELS[k][0]) + '</span>';
  const btnI = (icon, label, act, extra) => '<button class="btn btn--ghost btn--icon btn--sm" aria-label="' + h(label) + '" title="' + h(label) + '" data-act="' + act + '"' + (extra || '') + '>' + ico(icon) + '</button>';
  const R = r => h(JSON.stringify(r));
  const plural = (n, s, p) => n + ' ' + (n > 1 ? p : s);
  function subsDone(i) { return i.subs.filter(s => s.s === 'done').length; }
  /* a property value, as shown in a select, a diff or a menu */
  function val(f, v, key) {
    if (f === 's') return sg(v, key) + h(SNAME[v]);
    if (f === 'p') return pg(v, key) + h(PRI[v][1]);
    if (f === 'a') return v ? av(v, 1) + h(USERS[v].n) : av(null, 1) + 'Non assigné';
    if (f === 'pr') return ico('box', 'faint') + (v ? h(PROJECTS[v].n) : 'Aucun projet');
    if (f === 'cy') return ico('refresh-cw', 'faint') + (v ? h(CYCLES[v].n) : 'Aucun cycle');
    if (f === 'est') return ico('triangle', 'faint') + (v ? plural(v, 'point', 'points') : 'Aucune estimation');
    if (f === 'due') return ico('calendar', 'faint') + (v ? h(v) : 'Aucune échéance');
    return '';
  }
  const FNAME = { s: 'le statut', p: 'la priorité', a: 'l\'assignation', pr: 'le projet', cy: 'le cycle', est: 'l\'estimation', due: 'l\'échéance', l: 'les libellés' };

  /* ── scope, grouping ── */
  function scope() {
    const r = S.route, F = S.filter;
    let L = ISSUES.filter(i => !i.del);
    if (r.v === 'issues') {
      L = L.filter(i => i.team === r.team);
      if (r.tab === 'active') L = L.filter(i => ['todo', 'prog', 'review'].indexOf(i.s) >= 0);
      if (r.tab === 'backlog') L = L.filter(i => i.s === 'backlog');
    } else if (r.v === 'my') {
      L = L.filter(i => r.tab === 'created' ? i.by === ME : r.tab === 'sub' ? i.sub : i.a === ME);
    } else if (r.v === 'project') L = L.filter(i => i.pr === r.id);
    else if (r.v === 'cycles') L = L.filter(i => i.team === r.team && i.cy === r.cy);
    if (F.a) L = L.filter(i => F.a === 'none' ? !i.a : i.a === F.a);
    if (F.p !== undefined) L = L.filter(i => i.p === F.p);
    if (F.l) L = L.filter(i => i.l.indexOf(F.l) >= 0);
    return L.sort((a, b) => ((a.p || 9) - (b.p || 9)) || (b.upd - a.upd));
  }
  function groups(L) {
    const g = S.layout === 'board' ? 's' : S.group, out = [];
    if (g === 's') SORDER.forEach(s => out.push({ k: s, f: 's', head: sg(s) + h(SNAME[s]), items: L.filter(i => i.s === s) }));
    else if (g === 'p') [1, 2, 3, 4, 0].forEach(p => out.push({ k: p, f: 'p', head: pg(p) + h(PRI[p][1]), items: L.filter(i => i.p === p) }));
    else Object.keys(USERS).concat([null]).forEach(u => out.push({ k: u, f: 'a', head: av(u, 1) + h(u ? USERS[u].n : 'Non assigné'), items: L.filter(i => i.a === u) }));
    return out.filter(x => x.items.length);
  }
  const ordered = () => groups(scope()).reduce((a, g) => a.concat(g.items.map(i => i.id)), []);

  /* ── 3. views ── */
  function sideHTML() {
    const r = S.route, unread = NOTIFS.filter(n => !n.read).length;
    const item = (route, inner, on, sub) => '<a class="nav-i' + (on ? ' on' : '') + '" href="#" data-act="go" data-route="' + R(route) + '">' + inner + '</a>';
    const team = t => item({ v: 'issues', team: t, tab: 'all' }, tav(t, 1) + h(TEAMS[t].n), false) +
      '<div class="nav-sub">' + item({ v: 'issues', team: t, tab: 'all' }, 'Tickets', (r.v === 'issues' && r.team === t) || (r.v === 'issue' && byId(r.id).team === t)) +
      item({ v: 'cycles', team: t, cy: 'c14' }, 'Cycles', r.v === 'cycles' && r.team === t) + '</div>';
    return '<div class="ws"><button class="btn btn--ghost btn--sm" style="padding:0 4px;gap:8px;font-weight:600;color:var(--ink)" data-act="ws-menu" aria-haspopup="menu"><span class="av av--sm av--ink" style="min-width:20px;height:20px">AN</span>Atelier Nord' + ico('chevron-down', 'faint') + '</button>' +
      '<span class="sp row" style="gap:2px;flex-wrap:nowrap">' + btnI('search', 'Rechercher, ⌘K', 'palette') + '<button class="btn btn--icon btn--sm" aria-label="Nouveau ticket, C" title="Nouveau ticket, C" data-act="new">' + ico('square-pen') + '</button></span></div>' +
      item({ v: 'inbox' }, ico('inbox') + 'Boîte de réception' + (unread ? '<span class="count count--ink sp">' + unread + '</span>' : ''), r.v === 'inbox') +
      item({ v: 'my', tab: 'assigned' }, ico('circle-user') + 'Mes tickets', r.v === 'my') +
      '<div class="nav-l">Espace</div>' +
      item({ v: 'projects' }, ico('box') + 'Projets', r.v === 'projects' || r.v === 'project') +
      item({ v: 'views' }, ico('layers') + 'Vues', r.v === 'views') +
      '<div class="nav-l">Vos équipes</div>' + team('PRD') + team('VEN') +
      '<div class="side-ft"><span id="sync" class="sync" role="status">' + syncHTML() + '</span><span><span class="kbd">⌘</span><span class="kbd">K</span>Commandes</span><span><span class="kbd">C</span>Nouveau ticket</span></div>';
  }
  const navBtn = '<button class="btn btn--ghost btn--icon btn--sm only-s" aria-label="Ouvrir la navigation" data-act="nav">' + ico('list') + '</button>';
  function tb(crumbs, right) { return '<div class="tb">' + navBtn + '<div class="crumbs">' + crumbs + '</div>' + (right ? '<span class="sp row" style="gap:2px;flex-wrap:nowrap">' + right + '</span>' : '') + '</div>'; }
  const crumbTeam = t => '<a href="#" data-act="go" data-route="' + R({ v: 'issues', team: t, tab: 'all' }) + '">' + tav(t, 1) + h(TEAMS[t].n) + '</a>';
  const sep = ico('chevron-right');

  function pills(key, list, cur) {
    return '<div class="pills" data-k="' + key + '">' + list.map(p => '<button' + (p[0] === cur ? ' class="on"' : '') + ' data-act="tab" data-tab="' + p[0] + '">' + h(p[1]) + '</button>').join('') + '</div>';
  }
  function tools() {
    const F = S.filter, n = Object.keys(F).length;
    return '<span class="sp row" style="gap:6px;flex-wrap:nowrap"><div class="seg" data-k="layout"><button' + (S.layout === 'list' ? ' class="on"' : '') + ' aria-label="Liste" title="Liste" data-act="layout" data-v="list">' + ico('list') + '</button><button' + (S.layout === 'board' ? ' class="on"' : '') + ' aria-label="Tableau" title="Tableau" data-act="layout" data-v="board">' + ico('kanban') + '</button></div>' +
      '<button class="btn" data-act="filter" aria-haspopup="menu">' + ico('list-filter') + 'Filtrer' + (n ? '<span class="count">' + n + '</span>' : '') + '</button>' +
      '<button class="btn" data-act="display" aria-haspopup="menu">' + ico('sliders-horizontal') + 'Affichage</button></span>';
  }
  function fbar() {
    const F = S.filter, out = [];
    const chip = (f, name, v) => '<span class="fchip"><span>' + name + '</span><span class="op">est</span><span>' + v + '</span><button aria-label="Retirer le filtre" data-act="unfilter" data-f="' + f + '">' + ico('x') + '</button></span>';
    if (F.a) out.push(chip('a', ico('user') + 'Assigné', F.a === 'none' ? 'Non assigné' : av(F.a, 1) + h(USERS[F.a].n)));
    if (F.p !== undefined) out.push(chip('p', 'Priorité', pg(F.p) + h(PRI[F.p][1])));
    if (F.l) out.push(chip('l', ico('tag') + 'Libellé', '<span class="dot ' + LABELS[F.l][1] + '"></span>' + h(LABELS[F.l][0])));
    return out.length ? '<div class="fbar">' + out.join('') + '<button class="btn btn--ghost btn--sm" data-act="unfilter">Tout effacer</button></div>' : '';
  }
  function rowHTML(i, k) {
    const d = subsDone(i);
    return '<div class="irow' + (S.sel[i.id] ? ' sel' : '') + (k === S.cur ? ' cur' : '') + '" data-act="open" data-id="' + i.id + '" data-row="' + k + '">' +
      '<label class="check" data-act="noop"><input type="checkbox" data-sel="' + i.id + '"' + (S.sel[i.id] ? ' checked' : '') + ' aria-label="Sélectionner ' + i.id + '"><span></span></label>' +
      '<button class="gb" data-act="prop" data-f="p" data-id="' + i.id + '" aria-label="Priorité : ' + h(PRI[i.p][1]) + '">' + pg(i.p, i.id) + '</button><span class="id">' + i.id + '</span>' +
      '<button class="gb" data-act="prop" data-f="s" data-id="' + i.id + '" aria-label="Statut : ' + h(SNAME[i.s]) + '">' + sg(i.s, i.id) + '</button><span class="t trunc">' + h(i.t) + '</span>' +
      '<span class="meta">' + (i.subs.length ? '<span class="ring" style="--v:' + Math.round(d / i.subs.length * 100) + '%;--c:var(--amber)"></span>' + d + '/' + i.subs.length : '') + i.l.map(lab).join('') +
      (i.due ? '<span class="badge">' + ico('calendar', i.due === '2 avr.' || i.due === '3 avr.' ? 'bad' : '') + h(i.due) + '</span>' : '') +
      '<button class="gb gb--av" data-act="prop" data-f="a" data-id="' + i.id + '" aria-label="Assigné">' + av(i.a, 1) + '</button><span class="dt">' + h(i.at) + '</span></span></div>';
  }
  function listHTML(L) {
    if (S.loading) return '<div class="list skl" aria-busy="true">' + [62, 44, 70, 38, 56, 48, 66, 40, 58].map(w => '<div><div class="sk" style="height:12px"></div><div class="sk"></div><div class="sk" style="height:12px"></div><div class="sk" style="width:' + w + '%"></div><div class="sk" style="height:16px;border-radius:4px"></div><div class="sk" style="height:16px;border-radius:3px"></div></div>').join('') + '</div>';
    const G = groups(L); let k = 0;
    if (!G.length) return '<div class="list"><div class="empty"><canvas class="pxc" data-bp="' + (Object.keys(S.filter).length ? 'search' : S.route.v === 'my' ? 'done' : 'drop') + '" aria-hidden="true"></canvas><b>' + (Object.keys(S.filter).length ? 'Aucun ticket ne correspond' : 'Aucun ticket ici') + '</b><p>Changez de vue, retirez un filtre ou créez le premier ticket.</p><button class="btn btn--primary" data-act="new">' + ico('plus') + 'Nouveau ticket<span class="kbd">C</span></button></div></div>';
    return '<div class="list">' + G.map(g => '<div class="grp-h">' + g.head + '<span class="faint">' + g.items.length + '</span><button class="btn btn--ghost btn--icon btn--sm sp" aria-label="Ajouter un ticket" data-act="new" data-f="' + g.f + '" data-v="' + h(g.k) + '">' + ico('plus') + '</button></div>' +
      g.items.map(i => rowHTML(i, k++)).join('')).join('') + '</div>';
  }
  function boardHTML(L) {
    /* same board as the kit: one tray per status, the hidden ones listed on the side. A tab that only holds one status shows its column. */
    const all = STATUS.map(x => x[0]), shown = s => !S.hide[s] || (S.route.tab === 'backlog' && s === 'backlog');
    const cols = all.filter(shown), hid = all.filter(s => !shown(s)), count = s => L.filter(i => i.s === s).length;
    return '<div class="kb' + (hid.length ? '' : ' kb--all') + '" style="--n:' + cols.length + '">' + cols.map(s => {
      const items = L.filter(i => i.s === s);
      return '<div class="kb-col" data-col="' + s + '"><div class="kb-h">' + sg(s) + h(SNAME[s]) + '<span class="faint">' + items.length + '</span>' +
        '<button class="btn btn--ghost btn--icon btn--sm sp kb-x" aria-label="Masquer la colonne ' + h(SNAME[s]) + '" data-act="col-hide" data-v="' + s + '">' + ico('minus') + '</button>' +
        '<button class="btn btn--ghost btn--icon btn--sm" aria-label="Ajouter un ticket" data-act="new" data-f="s" data-v="' + s + '">' + ico('plus') + '</button></div>' +
        items.map(i => '<div class="kb-card" data-card="' + i.id + '"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><span class="mono faint">' + i.id + '</span>' + av(i.a, 1) + '</div><span class="t">' + h(i.t) + '</span><div class="row" style="gap:6px"><span class="badge badge--g">' + pg(i.p) + '</span>' + i.l.map(lab).join('') + '</div></div>').join('') + '</div>';
    }).join('') + (hid.length ? '<div class="kb-side"><span class="faint">Colonnes masquées</span>' + hid.map(s =>
      '<button class="card state kb-hid" data-act="col-show" data-v="' + s + '" aria-label="Afficher la colonne ' + h(SNAME[s]) + '">' + sg(s) + h(SNAME[s]) + '<span class="faint sp">' + count(s) + '</span></button>').join('') + '</div>' : '') + '</div>';
  }
  function selbar() {
    const n = Object.keys(S.sel).length;
    return '<div class="selbar' + (n ? '' : ' off') + '"><span style="font-weight:500">' + plural(n, 'sélectionné', 'sélectionnés') + '</span><span class="vr"></span>' +
      '<button class="btn btn--ghost btn--sm" data-act="bulk" data-f="s">' + sg('todo') + 'Statut</button><button class="btn btn--ghost btn--sm" data-act="bulk" data-f="p">' + pg(2) + 'Priorité</button><button class="btn btn--ghost btn--sm" data-act="bulk" data-f="a">' + ico('user') + 'Assigner</button>' +
      '<button class="btn btn--ghost btn--sm" data-act="bulk-del">' + ico('trash-2') + 'Supprimer</button>' + btnI('x', 'Annuler la sélection', 'unsel') + '</div>';
  }
  const body = L => (S.layout === 'board' && !S.loading ? boardHTML(L) : fbar() + listHTML(L)) + selbar();

  const VIEW = {
    issues() {
      const r = S.route, L = scope();
      return tb(crumbTeam(r.team) + sep + '<b>Tickets</b>', (S.loading ? '<span class="row muted" style="gap:8px;margin-right:12px;flex-wrap:nowrap"><span class="pxl" data-n="4" data-fx="onde"></span>Chargement</span>' : '') + '<span class="av-stack" style="margin-right:6px">' + av('im', 1) + av('tg', 1) + av('cr', 1) + '</span>' + btnI('bell', 'Boîte de réception', 'go', ' data-route="' + R({ v: 'inbox' }) + '"')) +
        '<div class="tb tb--sub">' + pills('issues', [['all', 'Tous'], ['active', 'Actifs'], ['backlog', 'Backlog']], r.tab) + tools() + '</div><div class="vw">' + body(L) + '</div>';
    },
    my() {
      return tb('<b>' + ico('circle-user') + 'Mes tickets</b>') + '<div class="tb tb--sub">' + pills('my', [['assigned', 'Assignés'], ['created', 'Créés'], ['sub', 'Abonnements']], S.route.tab) + tools() + '</div><div class="vw">' + body(scope()) + '</div>';
    },
    project() {
      const p = PROJECTS[S.route.id], all = ISSUES.filter(i => !i.del && i.pr === S.route.id), done = all.filter(i => i.s === 'done').length;
      return tb('<a href="#" data-act="go" data-route="' + R({ v: 'projects' }) + '">' + ico('box') + 'Projets</a>' + sep + '<b>' + h(p.n) + '</b>') +
        '<div class="cyc"><span class="state">' + av(p.lead, 1) + h(USERS[p.lead].n) + '</span><span class="state muted">' + ico('calendar') + 'Cible : ' + h(p.due) + '</span><div class="meter" style="--v:' + (all.length ? Math.round(done / all.length * 100) : 0) + '%"><i></i></div><span class="faint">' + plural(done, 'ticket terminé', 'tickets terminés') + ' sur ' + all.length + '</span>' + tools() + '</div><div class="vw">' + body(scope()) + '</div>';
    },
    cycles() {
      const r = S.route, c = CYCLES[r.cy], L = scope(), all = ISSUES.filter(i => !i.del && i.team === r.team && i.cy === r.cy), done = all.filter(i => i.s === 'done').length;
      return tb(crumbTeam(r.team) + sep + '<b>Cycles</b>') + '<div class="tb tb--sub">' + pills('cycles', Object.keys(CYCLES).map(k => [k, CYCLES[k].n + (CYCLES[k].now ? ', en cours' : ', à venir')]), r.cy) + tools() + '</div>' +
        '<div class="cyc"><span style="font-weight:500">' + h(c.n) + '</span><span class="muted">' + h(c.d) + '</span><div class="meter" style="--v:' + (all.length ? Math.round(done / all.length * 100) : 0) + '%"><i></i></div><span class="faint">' + plural(done, 'ticket terminé', 'tickets terminés') + ' sur ' + all.length + '</span></div><div class="vw">' + body(L) + '</div>';
    },
    projects() {
      return tb('<b>' + ico('box') + 'Projets</b>', '<button class="btn btn--sm" data-toast="La création de projet n\'est pas dans ce prototype">' + ico('plus') + 'Nouveau projet</button>') + '<div class="vw"><div class="list">' +
        '<div class="grp-h" style="display:grid;grid-template-columns:22px minmax(0,1.6fr) minmax(0,1fr) 72px 170px;gap:12px;font-weight:400;color:var(--ink-2)"><span></span><span>Projet</span><span>Responsable</span><span>Cible</span><span>Avancement</span></div>' +
        Object.keys(PROJECTS).map(k => {
          const p = PROJECTS[k], all = ISSUES.filter(i => !i.del && i.pr === k), done = all.filter(i => i.s === 'done').length, v = all.length ? Math.round(done / all.length * 100) : 0;
          return '<div class="prow" data-act="go" data-route="' + R({ v: 'project', id: k }) + '"><span class="tile-i">' + ico('box') + '</span><span class="trunc" style="font-weight:500">' + h(p.n) + '</span><span class="state trunc">' + av(p.lead, 1) + h(USERS[p.lead].n) + '</span><span class="muted">' + h(p.due) + '</span><span class="row" style="gap:8px;flex-wrap:nowrap"><div class="meter grow" style="--v:' + v + '%"><i></i></div><span class="mono faint">' + done + '/' + all.length + '</span></span></div>';
        }).join('') + '</div></div>';
    },
    views() {
      return tb('<b>' + ico('layers') + 'Vues</b>') + '<div class="vw"><div class="list">' + VIEWS_SAVED.map((v, k) =>
        '<div class="prow" style="grid-template-columns:22px minmax(0,1fr) auto" data-act="view" data-k="' + k + '"><span class="tile-i">' + ico(v.ic) + '</span><span class="col" style="gap:0"><span style="font-weight:500">' + h(v.n) + '</span><span class="faint trunc" style="font-size:12px">' + h(v.d) + '</span></span>' + ico('chevron-right', 'faint') + '</div>').join('') + '</div></div>';
    },
    inbox() {
      const r = S.route, open = r.id && byId(r.id);
      return tb('<b>' + ico('inbox') + 'Boîte de réception</b>', '<button class="btn btn--ghost btn--sm" data-act="read-all">' + ico('check-check') + 'Tout marquer comme lu</button>') +
        '<div class="vw"><div class="inbox' + (open ? ' has-open' : '') + '"><div class="inbox-l">' + NOTIFS.map(n => {
          const i = byId(n.i);
          return '<div class="ntf' + (r.id === n.i && r.n === n.id ? ' on' : '') + (n.read ? ' read' : '') + '" data-act="notif" data-n="' + n.id + '">' + av(n.u) + '<span class="t">' + (n.read ? '' : '<span class="dot" style="--c:var(--ink)"></span>') + '<span class="trunc">' + h(i.t) + '</span></span><time>' + h(n.w) + '</time><span class="s trunc">' + h(USERS[n.u].n) + ' ' + h(n.x) + '</span></div>';
        }).join('') + '</div><div class="inbox-r">' + (open ? issueBar(open, true) + issueHTML(open) : '<div class="empty"><canvas class="pxc" data-bp="' + (NOTIFS.some(n => !n.read) ? 'tray' : 'done') + '" aria-hidden="true"></canvas><b>' + (NOTIFS.some(n => !n.read) ? 'Choisissez une notification' : 'Tout est lu') + '</b><p>Le ticket concerné s\'ouvre ici, sans quitter la boîte de réception.</p></div>') + '</div></div></div>';
    },
    issue() {
      const i = byId(S.route.id);
      return issueBar(i) + '<div class="vw">' + issueHTML(i) + '</div>';
    }
  };
  function issueBar(i, embedded) {
    const pos = S.ctx.indexOf(i.id);
    const crumbs = (embedded ? '' : crumbTeam(i.team) + sep) + '<b><span class="mono faint">' + i.id + '</span><span class="trunc" data-title style="max-width:38ch">' + h(i.t) + '</span></b>';
    const right = (!embedded && pos >= 0 ? '<span class="mono faint pos" style="margin-right:6px;white-space:nowrap">' + (pos + 1) + ' / ' + S.ctx.length + '</span>' + btnI('chevron-up', 'Ticket précédent, K', 'step', ' data-d="-1"' + (pos <= 0 ? ' disabled' : '')) + btnI('chevron-down', 'Ticket suivant, J', 'step', ' data-d="1"' + (pos >= S.ctx.length - 1 ? ' disabled' : '')) : '') +
      (embedded ? btnI('maximize-2', 'Ouvrir le ticket', 'open', ' data-id="' + i.id + '"') : '') + btnI('link', 'Copier le lien', 'copy', ' data-x="' + i.id + '"') + btnI('git-branch', 'Copier le nom de branche', 'copy', ' data-x="' + USERS[ME].i.toLowerCase() + '/' + i.id.toLowerCase() + '"');
    return '<div class="tb">' + (embedded ? '<button class="btn btn--ghost btn--icon btn--sm only-s" aria-label="Retour" data-act="go" data-route="' + R({ v: 'inbox' }) + '">' + ico('chevron-left') + '</button>' : navBtn) + '<div class="crumbs">' + crumbs + '</div>' +
      '<button class="btn btn--ghost btn--icon btn--sm' + (S.star[i.id] ? ' on' : '') + '" aria-label="Ajouter aux favoris" aria-pressed="' + !!S.star[i.id] + '" data-act="star" data-id="' + i.id + '">' + ico('star') + '</button><span class="sp row" style="gap:2px;flex-wrap:nowrap">' + right + '</span></div>';
  }
  function actHTML(i) {
    return i.act.map(a => {
      const u = '<b>' + h(USERS[a.u].n) + '</b>';
      if (a.k === 'create') return '<div class="tl-i"><span class="tl-ic">' + ico('plus') + '</span><div>' + u + ' a créé le ticket <span class="faint">' + h(a.w) + '</span></div></div>';
      if (a.k === 'comment') return '<div class="tl-i">' + av(a.u, 1, 'tl-av') + '<div>' + u + ' <span class="faint">' + h(a.w) + '</span><p style="color:var(--ink);margin-top:4px">' + h(a.x) + '</p></div></div>';
      return '<div class="tl-i"><span class="tl-ic">' + ico('pencil') + '</span><div>' + u + ' a modifié ' + FNAME[a.f] + ' <span class="faint">' + h(a.w) + '</span>' +
        (a.f === 'l' ? '' : '<div class="diff"><span class="state">' + val(a.f, a.from) + '</span>' + ico('arrow-right', 'faint') + '<span class="state" style="color:var(--ink)">' + val(a.f, a.to) + '</span></div>') + '</div></div>';
    }).join('');
  }
  function issueHTML(i) {
    const d = subsDone(i), id = ' data-id="' + i.id + '"';
    const prop = (f, name) => '<dt>' + name + '</dt><dd><button class="pbtn' + (i[f] === null ? ' is-empty' : '') + '" data-act="prop" data-f="' + f + '"' + id + ' aria-haspopup="menu">' + val(f, i[f], i.id) + '</button></dd>';
    const P = i.pr && PROJECTS[i.pr], pall = P ? ISSUES.filter(x => !x.del && x.pr === i.pr) : [], pdone = pall.filter(x => x.s === 'done').length;
    return '<div class="tk"><div class="tk-body"><div class="col" style="gap:18px;max-width:700px">' +
      '<textarea class="tk-title" rows="1" aria-label="Titre du ticket" data-edit="t"' + id + '>' + h(i.t) + '</textarea>' +
      '<textarea class="tk-desc" rows="1" placeholder="Ajouter une description…" aria-label="Description" data-edit="d"' + id + '>' + h(i.d) + '</textarea>' +
      '<div class="row" style="gap:6px">' + i.re.map((r, k) => '<button class="react' + (S.hopRe === i.id + '/' + k ? ' hop' : '') + '" data-act="react"' + id + ' data-k="' + k + '" aria-pressed="' + !!r.me + '" aria-label="' + h(r.l) + ', ' + (r.n + (r.me ? 1 : 0)) + '"><span class="e">' + r.e + '</span><span>' + (r.n + (r.me ? 1 : 0)) + '</span></button>').join('') +
      btnI('smile-plus', 'Ajouter une réaction', 'react-add', id) + btnI('paperclip', 'Joindre un fichier', 'noop', ' data-toast="Les pièces jointes ne sont pas dans ce prototype"') + '</div>' +
      '<div class="col" style="gap:2px"><div class="row" style="padding:0 8px 4px"><span style="font-weight:500">Sous-tickets</span>' + (i.subs.length ? '<span class="ring" style="--v:' + Math.round(d / i.subs.length * 100) + '%;--c:var(--amber)"></span><span class="faint">' + d + '/' + i.subs.length + '</span>' : '') + '<button class="btn btn--ghost btn--icon btn--sm sp" aria-label="Ajouter un sous-ticket" data-act="sub-add"' + id + '>' + ico('plus') + '</button></div>' +
      i.subs.map((s, k) => '<div class="sub" data-act="sub"' + id + ' data-k="' + k + '">' + sg(s.s, i.id + '/' + k) + '<span class="trunc' + (s.s === 'done' ? ' muted' : '') + '">' + h(s.t) + '</span><span class="row" style="gap:6px">' + av(s.a, 1) + '</span></div>').join('') +
      '<div class="sub-add" hidden>' + sg('todo') + '<input placeholder="Titre du sous-ticket, puis Entrée" aria-label="Titre du sous-ticket" data-subin' + id + '></div></div>' +
      '<div class="col" style="gap:6px;border-top:1px solid var(--line);padding-top:16px"><div class="row"><span class="h3">Activité</span><button class="btn btn--ghost btn--sm sp" data-act="subscribe"' + id + '>' + (i.sub ? 'Se désabonner' : 'S\'abonner') + '</button></div>' +
      '<div class="tl">' + actHTML(i) + '</div>' +
      '<div class="composer"><textarea placeholder="Écrire un commentaire…" aria-label="Commentaire" data-comment' + id + '></textarea><div class="row"><button class="btn btn--sm btn--primary sp" data-act="comment"' + id + '>Commenter<span class="kbd">⌘↵</span></button></div></div></div>' +
      '</div></div><aside class="tk-side">' +
      '<div><div class="nav-l">Propriétés</div><dl class="props">' + prop('s', 'Statut') + prop('p', 'Priorité') + prop('a', 'Assigné') + prop('est', 'Estimation') + prop('due', 'Échéance') + prop('cy', 'Cycle') + '</dl></div>' +
      '<div><div class="nav-l">Libellés</div><div class="row" style="gap:6px">' + i.l.map(k => '<span class="badge"><span class="dot ' + LABELS[k][1] + '"></span>' + h(LABELS[k][0]) + '<button aria-label="Retirer ' + h(LABELS[k][0]) + '" data-act="unlabel"' + id + ' data-l="' + k + '">' + ico('x') + '</button></span>').join('') +
      '<button class="pbtn is-empty" style="margin-left:0" data-act="labels"' + id + ' aria-haspopup="menu">' + ico('plus') + (i.l.length ? '' : 'Ajouter un libellé') + '</button></div></div>' +
      '<div><div class="nav-l">Projet</div><div class="col" style="gap:8px"><div><button class="pbtn' + (P ? '' : ' is-empty') + '" data-act="prop" data-f="pr"' + id + ' aria-haspopup="menu">' + val('pr', i.pr) + '</button></div>' +
      (P ? '<div class="meter" style="--v:' + Math.round(pdone / pall.length * 100) + '%"><i></i></div><span class="faint" style="font-size:12px">' + plural(pdone, 'ticket terminé', 'tickets terminés') + ' sur ' + pall.length + '</span>' : '') + '</div></div>' +
      '</aside></div>';
  }

  /* ── render ── */
  function syncKeys() {
    $$('.pills[data-k], .seg[data-k]').forEach(function (g) {
      const on = $(':scope > button.on', g), k = g.dataset.k; if (!on || !on.offsetWidth) return;
      const to = { x: on.offsetLeft, y: on.offsetTop, w: on.offsetWidth, hh: on.offsetHeight }, from = S.keys[k] || to;
      const put = p => { g.style.setProperty('--tx', p.x + 'px'); g.style.setProperty('--ty', p.y + 'px'); g.style.setProperty('--tw', p.w + 'px'); g.style.setProperty('--th', p.hh + 'px'); };
      put(from); g.classList.add('live'); void g.offsetWidth; put(to); S.keys[k] = to;
    });
  }
  function syncSk() {
    const b = $('#main').getBoundingClientRect();
    $$('.sk').forEach(function (s) { const r = s.getBoundingClientRect(); s.style.setProperty('--sx', Math.round(b.left - r.left) + 'px'); s.style.setProperty('--sy', Math.round(b.top - r.top) + 'px'); });
  }
  function grow(t) { t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; }
  /* Navigation is instant: pages, tickets, notifications and layouts change at once. One transition is left, between the tabs of a view:
     the list comes in briefly from the side of the tab that was chosen, through the dither mask. reveal(el, d): d is -1 or 1. */
  function reveal(el, d) {
    if (!el || reduce || !d) return;
    el.style.setProperty('--dx', (d < 0 ? -12 : 12) + 'px'); el.style.setProperty('--dy', '0px');
    el.classList.remove('tx-in'); void el.offsetWidth; el.classList.add('tx-in');
    if (window.Trame) window.Trame.dither(el);
  }
  /* glyphs whose state just changed play the walk from the old state, priorities hop */
  function playGlyphs() {
    Object.keys(S.anim).forEach(function (k) {
      $$('svg[data-sg="' + k + '"]').forEach(function (svg) { if (window.Trame) window.Trame.status(svg, S.anim[k], $('use', svg).getAttribute('href').slice(3)); });
    });
    Object.keys(S.hop).forEach(function (k) { $$('svg[data-pg="' + k + '"]').forEach(function (svg) { svg.classList.add('g-hop'); }); });
    S.anim = {}; S.hop = {};
  }
  function render(dir) {
    const m = $('#main'), old = $('.list, .tk-body, .kb', m), top = old ? old.scrollTop : 0, left = old ? old.scrollLeft : 0;
    $('#side').innerHTML = sideHTML();
    m.innerHTML = VIEW[S.route.v]();
    const now = $('.list, .tk-body, .kb', m);
    const key = JSON.stringify(S.route) + S.layout;
    if (now && key === S.shown) { now.scrollTop = top; now.scrollLeft = left; }
    S.shown = key;
    $$('.tk-desc, .tk-title', m).forEach(grow);
    syncKeys(); syncSk();
    reveal($('.vw', m), dir); playGlyphs(); paintBp();
  }
  function go(route) {
    closeMenu();
    if (route.v !== 'issue' && route.v !== 'inbox') S.ctx = [];
    S.hist.push(S.route); if (S.hist.length > 30) S.hist.shift();
    S.route = route; S.sel = {}; S.cur = -1; $('#app').classList.remove('nav-open');
    render();
  }
  function back() {
    const r = S.hist.pop() || { v: 'issues', team: 'PRD', tab: 'all' };
    S.route = r; S.sel = {}; S.cur = -1; render();
  }
  function openIssue(id) { if (S.route.v !== 'issue') S.ctx = S.route.v === 'inbox' ? [] : ordered(); go({ v: 'issue', id: id }); }

  /* ── blueprint scenes for empty states ── bp.js holds one raster per scene: a byte per cell naming a colour slot, run-length encoded.
     Slots are resolved against the tokens of the current theme, so a scene follows light and dark. */
  const BP = window.BP || {}, RAST = {};
  const probe = document.createElement('canvas'); probe.width = probe.height = 1;
  const pctx = probe.getContext('2d', { willReadFrequently: true });
  function rgba(css) {
    pctx.clearRect(0, 0, 1, 1); pctx.fillStyle = '#000'; pctx.fillStyle = (css || '').trim() || '#000'; pctx.fillRect(0, 0, 1, 1);
    const d = pctx.getImageData(0, 0, 1, 1).data;
    return ((d[3] << 24) | (d[2] << 16) | (d[1] << 8) | d[0]) >>> 0;
  }
  function raster(name) {
    const s = BP[name];
    if (s && !RAST[name]) {
      const bin = atob(s.d), out = new Uint8Array(s.w * s.h); let p = 0;
      for (let i = 0; i < bin.length; i += 2) { const c = bin.charCodeAt(i + 1); out.fill(bin.charCodeAt(i), p, p + c); p += c; }
      RAST[name] = out;
    }
    return RAST[name];
  }
  function paintBp() {
    $$('canvas[data-bp]').forEach(function (cv) {
      const s = BP[cv.dataset.bp], data = raster(cv.dataset.bp); if (!s || !data) { cv.hidden = true; return; }
      const cs = getComputedStyle(cv), ink = rgba(cs.getPropertyValue('--ink'));
      const pal = [0, 0, ink, rgba(cs.getPropertyValue('--ink-3')), rgba(cs.getPropertyValue('--edge')), ink, ink, rgba(cs.getPropertyValue('--bad'))];
      const box = cv.parentNode.clientWidth - 32, sc = +cv.dataset.scale || (box && s.w * 2 > box ? 1 : 2);
      cv.width = s.w; cv.height = s.h; cv.style.width = (s.w * sc) + 'px'; cv.style.height = (s.h * sc) + 'px';
      const ctx = cv.getContext('2d'), img = ctx.createImageData(s.w, s.h), buf = new Uint32Array(img.data.buffer);
      for (let i = 0; i < data.length; i++) buf[i] = pal[data[i]];
      ctx.putImageData(img, 0, 0);
    });
  }

  /* ── toasts ── */
  function toast(msg, action) {
    const box = $('#toasts'), t = document.createElement('div'); t.className = 'toast toast--ink';
    t.innerHTML = ico('check') + '<span>' + h(msg) + '</span>';
    if (action) { const b = document.createElement('button'); b.className = 'toast-a'; b.textContent = action.label; b.addEventListener('click', function () { action.fn(); t.remove(); }); t.appendChild(b); }
    box.appendChild(t);
    while (box.children.length > 3) box.firstChild.remove();
    setTimeout(function () { t.classList.add('out'); setTimeout(function () { t.remove(); }, 220); }, action ? 5200 : 2600);
  }

  /* ── waiting ── two places show a pixel loader: a button whose action takes a moment, and the sync line of the sidebar after any change */
  function wait(btn, label, fx, ms, done) {
    if (!btn || btn.dataset.lock) return;
    const keep = btn.innerHTML; btn.dataset.lock = '1'; btn.style.minWidth = btn.offsetWidth + 'px'; btn.classList.add('is-loading');
    btn.innerHTML = '<span class="pxl" data-fx="' + fx + '"></span>' + h(label);
    setTimeout(function () {
      if (btn.isConnected) { btn.innerHTML = keep; btn.classList.remove('is-loading'); btn.style.minWidth = ''; delete btn.dataset.lock; }
      done();
    }, reduce ? 120 : ms);
  }
  let syncT = 0;
  const syncHTML = () => S.syncing ? '<span class="pxl" data-n="4" data-fx="radar"></span>Synchronisation…' : ico('check') + 'Synchronisé';
  function paintSync() { const el = $('#sync'); if (el) el.innerHTML = syncHTML(); }
  function touch() {
    S.syncing = true; paintSync(); clearTimeout(syncT);
    syncT = setTimeout(function () { S.syncing = false; paintSync(); }, reduce ? 200 : 1200);
  }

  /* ── mutations ── */
  function setProp(ids, f, v) {
    let n = 0;
    ids.forEach(function (id) {
      const i = byId(id); if (!i || i[f] === v) return;
      if (f === 's' && !(id in S.anim)) S.anim[id] = i.s;
      if (f === 'p') S.hop[id] = 1;
      i.act.push({ k: 'change', u: ME, f: f, from: i[f], to: v, w: 'à l\'instant' }); i[f] = v; i.upd = ++CLOCK; n++;
    });
    if (n) touch();
    return n;
  }
  function addIssue(d) {
    const t = TEAMS[d.team], id = d.team + '-' + (t.next++);
    const i = I(id, d.t, d.s, d.p, d.a, d.l.slice(), d.pr, d.cy, null, null, ME, '2 avr.', d.d);
    i.act[0].w = 'à l\'instant'; ISSUES.unshift(i); touch();
    return i;
  }

  /* ── 4. floating menu ── */
  let MENU = null;
  function closeMenu() {
    if (!MENU) return;
    if (MENU.anchor && MENU.anchor.isConnected) MENU.anchor.setAttribute('aria-expanded', 'false');
    MENU.el.remove(); MENU = null;
  }
  function reanchor(a) { if (MENU && a) { MENU.anchor = a; a.setAttribute('aria-expanded', 'true'); } }
  /* cfg: { items: [{ head } | { label, html, key, sel, v }], search, multi, pick(item), right } */
  function menu(anchor, cfg) {
    closeMenu();
    const el = document.createElement('div'); el.className = 'menu fl'; el.setAttribute('role', 'menu'); el.tabIndex = -1;
    el.innerHTML = (cfg.search ? '<label class="menu-search">' + ico('search') + '<input placeholder="' + h(cfg.search) + '" aria-label="' + h(cfg.search) + '"></label>' : '') + '<div></div>';
    $('#layer').appendChild(el);
    const list = el.lastChild, inp = $('input', el); let q = '', cur = -1, shown = [];
    function draw() {
      shown = cfg.items.filter(it => it.head ? !q : !q || norm(it.label).indexOf(q) >= 0);
      if (cur < 0 || !shown[cur] || shown[cur].head) cur = shown.findIndex(it => !it.head && it.sel); if (cur < 0) cur = shown.findIndex(it => !it.head);
      list.innerHTML = shown.map((it, k) => it.head ? '<div class="menu-l">' + h(it.head) + '</div>' :
        '<button class="menu-i' + (k === cur ? ' on' : '') + '" role="menuitem" data-k="' + k + '">' + (it.html || '') + '<span class="trunc">' + h(it.label) + '</span><span class="r">' + (it.sel ? ico('check') : '') + (it.key !== undefined ? '<span class="kbd">' + h(it.key) + '</span>' : '') + '</span></button>').join('') || '<div class="menu-l">Aucun résultat</div>';
    }
    function pick(k) {
      const it = shown[k]; if (!it || it.head) return;
      if (cfg.multi) { it.sel = !it.sel; cfg.pick(it); draw(); place(); } else { closeMenu(); cfg.pick(it); }
    }
    function move(d) {
      let k = cur; for (let n = 0; n < shown.length; n++) { k = (k + d + shown.length) % shown.length; if (!shown[k].head) break; }
      cur = k; $$('.menu-i', list).forEach(b => b.classList.toggle('on', +b.dataset.k === cur));
      const on = $('.menu-i.on', list); if (on) on.scrollIntoView({ block: 'nearest' });
    }
    function place() {
      const a = (MENU && MENU.el === el && MENU.anchor) || anchor, r = a.getBoundingClientRect(), w = el.offsetWidth, hh = el.offsetHeight;
      let x = cfg.right ? r.right - w : r.left, y = r.bottom + 6;
      if (y + hh > innerHeight - 8) y = Math.max(8, r.top - hh - 6);
      el.style.left = Math.max(8, Math.min(x, innerWidth - w - 8)) + 'px'; el.style.top = y + 'px';
    }
    draw(); place();
    el.addEventListener('click', function (ev) { ev.stopPropagation(); const b = ev.target.closest('.menu-i'); if (b) pick(+b.dataset.k); });
    el.addEventListener('mousemove', function (ev) { const b = ev.target.closest('.menu-i'); if (b && +b.dataset.k !== cur) { cur = +b.dataset.k; $$('.menu-i', list).forEach(x => x.classList.toggle('on', x === b)); } });
    el.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowDown') { move(1); ev.preventDefault(); }
      else if (ev.key === 'ArrowUp') { move(-1); ev.preventDefault(); }
      else if (ev.key === 'Enter') { pick(cur); ev.preventDefault(); }
      else if (ev.key === 'Escape') { closeMenu(); if (anchor.isConnected) anchor.focus(); ev.preventDefault(); }
      else if (!inp && ev.key.length === 1) { const k = shown.findIndex(it => it.key === ev.key); if (k >= 0) { pick(k); ev.preventDefault(); } }
      ev.stopPropagation();
    });
    if (inp) inp.addEventListener('input', function () { q = norm(inp.value); cur = -1; draw(); place(); });
    anchor.setAttribute('aria-expanded', 'true');
    MENU = { el: el, anchor: anchor };
    (inp || el).focus();
  }
  function items(f, cur) {
    if (f === 's') return STATUS.map((s, k) => ({ v: s[0], label: s[1], html: sg(s[0]), key: String(k + 1), sel: cur === s[0] }));
    if (f === 'p') return PRI.map(p => ({ v: p[0], label: p[1], html: pg(p[0]), key: String(p[0]), sel: cur === p[0] }));
    if (f === 'a') return [{ v: null, label: 'Non assigné', html: av(null, 1), sel: cur === null }].concat(Object.keys(USERS).map(u => ({ v: u, label: USERS[u].n + (u === ME ? ' (vous)' : ''), html: av(u, 1), sel: cur === u })));
    if (f === 'pr') return [{ v: null, label: 'Aucun projet', html: ico('box'), sel: cur === null }].concat(Object.keys(PROJECTS).map(k => ({ v: k, label: PROJECTS[k].n, html: ico('box'), sel: cur === k })));
    if (f === 'cy') return [{ v: null, label: 'Aucun cycle', html: ico('refresh-cw'), sel: cur === null }].concat(Object.keys(CYCLES).map(k => ({ v: k, label: CYCLES[k].n + (CYCLES[k].now ? ', en cours' : ''), html: ico('refresh-cw'), sel: cur === k })));
    if (f === 'est') return EST.map(e => ({ v: e, label: e ? plural(e, 'point', 'points') : 'Aucune estimation', html: ico('triangle'), sel: cur === e }));
    if (f === 'due') return DUE.map(d => ({ v: d[0], label: d[1], html: ico('calendar'), sel: cur === d[0] }));
    if (f === 'l') return Object.keys(LABELS).map(k => ({ v: k, label: LABELS[k][0], html: '<span class="dot ' + LABELS[k][1] + '" style="margin:0 4px"></span>', sel: (cur || []).indexOf(k) >= 0 }));
    return [];
  }
  const PH = { s: 'Changer le statut…', p: 'Définir la priorité…', a: 'Assigner à…', pr: 'Rattacher à un projet…', cy: 'Ajouter à un cycle…', est: 'Estimer…', due: 'Fixer l\'échéance…', l: 'Ajouter des libellés…' };
  function propMenu(anchor, f, cur, done, right) {
    menu(anchor, { items: items(f, cur), search: f === 'a' || f === 'pr' || f === 'l' ? PH[f] : null, multi: f === 'l', right: right, pick: done });
  }

  /* ── 5. overlays ── */
  let OVL = null, DRAFT = null;
  function closeOvl() { if (OVL) { OVL.remove(); OVL = null; DRAFT = null; } }
  function overlay(html, label) {
    closeOvl(); closeMenu();
    OVL = document.createElement('div'); OVL.className = 'ovl';
    OVL.innerHTML = '<div class="scrim" data-act="close"></div>' + html;
    $('#layer').appendChild(OVL); $('.pop', OVL).setAttribute('aria-label', label);
    return OVL;
  }
  function commands() {
    const goTo = (label, icon, route) => ({ label: label, icon: icon, run: () => go(route) });
    return [
      { label: 'Créer un ticket', icon: 'square-pen', key: 'C', run: () => newIssue() },
      goTo('Aller à la boîte de réception', 'inbox', { v: 'inbox' }), goTo('Aller à mes tickets', 'circle-user', { v: 'my', tab: 'assigned' }),
      goTo('Aller aux tickets de Produit', 'list', { v: 'issues', team: 'PRD', tab: 'all' }), goTo('Aller aux tickets de Ventes', 'list', { v: 'issues', team: 'VEN', tab: 'all' }),
      goTo('Aller aux projets', 'box', { v: 'projects' }), goTo('Aller au cycle en cours', 'refresh-cw', { v: 'cycles', team: 'PRD', cy: 'c14' }),
      { label: 'Afficher en ' + (S.layout === 'list' ? 'tableau' : 'liste'), icon: S.layout === 'list' ? 'kanban' : 'list', run: () => { S.layout = S.layout === 'list' ? 'board' : 'list'; if (['issues', 'my', 'project', 'cycles'].indexOf(S.route.v) < 0) go({ v: 'issues', team: 'PRD', tab: 'all' }); else render(); } },
      { label: 'Passer au thème ' + (theme() === 'dark' ? 'clair' : 'sombre'), icon: 'moon', run: toggleTheme }
    ];
  }
  function palette() {
    const o = overlay('<div class="pop cmdk" role="dialog"><div class="cmdk-in">' + ico('search') + '<span class="pxl" data-fx="balayage" style="display:none"></span><input placeholder="Chercher un ticket ou une commande…" aria-label="Chercher un ticket ou une commande"><span class="kbd">Échap</span></div><div class="cmdk-list"></div>' +
      '<div class="cmdk-ft"><span><span class="kbd">↑</span><span class="kbd">↓</span>parcourir</span><span><span class="kbd">↵</span>ouvrir</span></div></div>', 'Palette de commandes');
    const inp = $('input', o), list = $('.cmdk-list', o), C = commands(); let res = [], cur = 0;
    function draw() {
      const q = norm(inp.value), tix = q ? ISSUES.filter(i => !i.del && (norm(i.t).indexOf(q) >= 0 || norm(i.id).replace('-', '').indexOf(q.replace(/[- ]/g, '')) >= 0)).slice(0, 6) : [];
      const cmds = C.filter(c => !q || norm(c.label).indexOf(q) >= 0);
      res = tix.map(i => ({ html: sg(i.s) + '<span class="mono faint">' + i.id + '</span><span class="trunc">' + h(i.t) + '</span><span class="r">' + av(i.a, 1) + '</span>', run: () => openIssue(i.id) }))
        .concat(cmds.map(c => ({ html: ico(c.icon) + '<span>' + h(c.label) + '</span>' + (c.key ? '<span class="r"><span class="kbd">' + c.key + '</span></span>' : ''), run: c.run })));
      if (cur >= res.length) cur = 0;
      let k = 0;
      list.innerHTML = (tix.length ? '<div class="menu-l">Tickets</div>' + tix.map(() => row(k++)).join('') : '') + (cmds.length ? '<div class="menu-l">Commandes</div>' + cmds.map(() => row(k++)).join('') : '') ||
        '<div class="empty" style="height:auto;padding:22px"><canvas class="pxc" data-bp="search" data-scale="1" aria-hidden="true"></canvas><b>Aucun résultat pour « ' + h(inp.value) + ' »</b><p>Essayez un identifiant, par exemple PRD-129, ou un mot du titre.</p></div>';
      paintBp();
    }
    function row(k) { return '<button class="menu-i' + (k === cur ? ' on' : '') + '" data-k="' + k + '">' + res[k].html + '</button>'; }
    function run(k) { const r = res[k]; if (!r) return; closeOvl(); r.run(); }
    const lens = $('.cmdk-in .pxi', o), seek = $('.cmdk-in .pxl', o); let seekT = 0;
    function seeking(on) { lens.style.display = on ? 'none' : ''; seek.style.display = on ? '' : 'none'; }
    inp.addEventListener('input', function () {
      cur = 0; clearTimeout(seekT);
      if (reduce || !inp.value.trim()) { seeking(false); draw(); return; }
      seeking(true); seekT = setTimeout(function () { seeking(false); draw(); }, 260);
    });
    o.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { cur = (cur + (ev.key === 'ArrowDown' ? 1 : -1) + res.length) % (res.length || 1); draw(); const on = $('.menu-i.on', list); if (on) on.scrollIntoView({ block: 'nearest' }); ev.preventDefault(); }
      else if (ev.key === 'Enter') { run(cur); ev.preventDefault(); }
    });
    list.addEventListener('click', function (ev) { const b = ev.target.closest('.menu-i'); if (b) run(+b.dataset.k); });
    draw(); inp.focus();
  }
  function newIssue(preset) {
    const r = S.route, team = r.team || (r.v === 'issue' ? byId(r.id).team : 'PRD');
    DRAFT = Object.assign({ team: team, t: '', d: '', s: 'todo', p: 0, a: null, l: [], pr: r.v === 'project' ? r.id : null, cy: r.v === 'cycles' ? r.cy : null, more: false }, preset || {});
    const o = overlay('<div class="pop modal" role="dialog"><div class="modal-h"><span class="chip" style="padding-left:3px">' + tav(team, 1) + team + '</span>' + ico('chevron-right', 'faint') + '<span>Nouveau ticket</span><span class="sp row" style="gap:2px">' + btnI('x', 'Fermer', 'close') + '</span></div>' +
      '<div class="modal-b"><input class="title" placeholder="Titre du ticket" aria-label="Titre du ticket"><textarea class="desc" placeholder="Ajouter une description…" aria-label="Description"></textarea><div class="row" style="gap:6px" data-chips></div></div>' +
      '<div class="modal-f"><label class="switch sp muted"><input type="checkbox" data-more><span></span>Créer d\'autres tickets</label><button class="btn btn--primary" data-act="create">Créer le ticket<span class="kbd">⌘↵</span></button></div></div>', 'Nouveau ticket');
    drawChips(); $('.title', o).focus();
  }
  function drawChips() {
    if (!OVL || !DRAFT) return;
    const c = (f, inner) => '<button class="btn btn--sm" data-act="draft" data-f="' + f + '" aria-haspopup="menu">' + inner + '</button>';
    $('[data-chips]', OVL).innerHTML = c('s', val('s', DRAFT.s)) + c('p', val('p', DRAFT.p)) + c('a', val('a', DRAFT.a)) + c('pr', val('pr', DRAFT.pr)) +
      c('l', DRAFT.l.length ? DRAFT.l.map(k => '<span class="dot ' + LABELS[k][1] + '"></span>').join('') + (DRAFT.l.length === 1 ? h(LABELS[DRAFT.l[0]][0]) : DRAFT.l.length + ' libellés') : ico('tag') + 'Libellés');
  }
  function createIssue() {
    if (!OVL || !DRAFT) return;
    const title = $('.title', OVL), t = title.value.trim();
    if (!t) { title.focus(); title.placeholder = 'Un titre est nécessaire pour créer le ticket'; return; }
    wait($('[data-act="create"]', OVL), 'Création…', 'onde', 520, function () {
      if (!OVL || !DRAFT) return;
      DRAFT.t = t; DRAFT.d = $('.desc', OVL).value.trim(); const more = $('[data-more]', OVL).checked;
      const i = addIssue(DRAFT);
      if (more) { title.value = ''; $('.desc', OVL).value = ''; title.placeholder = 'Titre du ticket'; title.focus(); DRAFT.t = ''; DRAFT.d = ''; } else closeOvl();
      render();
      toast('Ticket ' + i.id + ' créé', { label: 'Voir le ticket', fn: () => { closeOvl(); openIssue(i.id); } });
    });
  }

  /* ── theme ── */
  const theme = () => document.documentElement.dataset.theme || 'light';
  function setTheme(t) { document.documentElement.dataset.theme = t; save('trame-proto-theme', t); paintBp(); }
  function toggleTheme() { setTheme(theme() === 'dark' ? 'light' : 'dark'); }

  /* ── 6. actions ── */
  const ACT = {
    noop() {},
    go(el) { go(JSON.parse(el.dataset.route)); },
    nav() { $('#app').classList.toggle('nav-open'); },
    close() { closeOvl(); },
    palette() { palette(); },
    new(el) { const p = {}; if (el.dataset.f) { let v = el.dataset.v; if (el.dataset.f === 'p') v = +v; if (v === '' || v === 'null') v = null; p[el.dataset.f] = v; } newIssue(p); },
    create() { createIssue(); },
    draft(el) {
      const f = el.dataset.f;
      propMenu(el, f, DRAFT[f], function (it) { if (f === 'l') DRAFT.l = it.sel ? DRAFT.l.concat([it.v]) : DRAFT.l.filter(x => x !== it.v); else DRAFT[f] = it.v; drawChips(); if (f === 'l') reanchor($('[data-act="draft"][data-f="l"]', OVL)); });
    },
    open(el) { openIssue(el.dataset.id); },
    tab(el) {
      const sib = $$('button', el.parentNode), was = sib.findIndex(b => b.classList.contains('on')), now = sib.indexOf(el);
      if (was === now) return;
      S.route = Object.assign({}, S.route, S.route.v === 'cycles' ? { cy: el.dataset.tab } : { tab: el.dataset.tab }); S.sel = {}; S.cur = -1; render(now < was ? -1 : 1);
    },
    layout(el) { if (S.layout === el.dataset.v) return; S.layout = el.dataset.v; S.sel = {}; render(); },
    'col-hide'(el) { S.hide[el.dataset.v] = true; render(); },
    'col-show'(el) { delete S.hide[el.dataset.v]; render(); },
    view(el) { const v = VIEWS_SAVED[+el.dataset.k]; S.filter = Object.assign({}, v.f); S.layout = 'list'; go({ v: 'issues', team: 'PRD', tab: v.tab }); },
    filter(el) {
      const F = S.filter;
      const its = [{ head: 'Assigné' }, { f: 'a', v: 'none', label: 'Non assigné', html: av(null, 1), sel: F.a === 'none' }].concat(Object.keys(USERS).map(u => ({ f: 'a', v: u, label: USERS[u].n, html: av(u, 1), sel: F.a === u })),
        [{ head: 'Priorité' }], PRI.map(p => ({ f: 'p', v: p[0], label: p[1], html: pg(p[0]), sel: F.p === p[0] })),
        [{ head: 'Libellé' }], Object.keys(LABELS).map(k => ({ f: 'l', v: k, label: LABELS[k][0], html: '<span class="dot ' + LABELS[k][1] + '" style="margin:0 4px"></span>', sel: F.l === k })));
      menu(el, { items: its, search: 'Filtrer par…', right: true, pick: function (it) { if (F[it.f] === it.v) delete F[it.f]; else F[it.f] = it.v; S.sel = {}; render(); } });
    },
    unfilter(el) { if (el.dataset.f) delete S.filter[el.dataset.f]; else S.filter = {}; render(); },
    display(el) {
      const g = S.group;
      menu(el, { right: true, items: [{ head: 'Disposition' }, { k: 'layout', v: 'list', label: 'Liste', html: ico('list'), sel: S.layout === 'list' }, { k: 'layout', v: 'board', label: 'Tableau', html: ico('kanban'), sel: S.layout === 'board' },
        { head: 'Grouper la liste par' }, { k: 'group', v: 's', label: 'Statut', html: sg('todo'), sel: g === 's' }, { k: 'group', v: 'p', label: 'Priorité', html: pg(2), sel: g === 'p' }, { k: 'group', v: 'a', label: 'Assigné', html: ico('user'), sel: g === 'a' }],
        pick: function (it) { S[it.k] = it.v; S.sel = {}; render(); } });
    },
    prop(el) {
      const f = el.dataset.f, i = byId(el.dataset.id);
      propMenu(el, f, i[f], function (it) { setProp([i.id], f, it.v); render(); }, !!el.closest('.meta'));
    },
    labels(el) {
      const i = byId(el.dataset.id);
      propMenu(el, 'l', i.l, function (it) { i.l = it.sel ? i.l.concat([it.v]) : i.l.filter(x => x !== it.v); i.upd = ++CLOCK; touch(); render(); reanchor($('[data-act="labels"]')); });
    },
    unlabel(el) { const i = byId(el.dataset.id); i.l = i.l.filter(x => x !== el.dataset.l); touch(); render(); },
    bulk(el) {
      const f = el.dataset.f, ids = Object.keys(S.sel);
      propMenu(el, f, undefined, function (it) { const n = setProp(ids, f, it.v); S.sel = {}; render(); toast(plural(n, 'ticket modifié', 'tickets modifiés')); });
    },
    'bulk-del'() {
      const ids = Object.keys(S.sel); ids.forEach(id => { byId(id).del = true; }); S.sel = {}; touch(); render();
      toast(plural(ids.length, 'ticket supprimé', 'tickets supprimés'), { label: 'Annuler', fn: () => { ids.forEach(id => { byId(id).del = false; }); render(); } });
    },
    unsel() { S.sel = {}; render(); },
    step(el) { const k = S.ctx.indexOf(S.route.id) + (+el.dataset.d); if (S.ctx[k]) { S.route = { v: 'issue', id: S.ctx[k] }; render(); } },
    star(el) { const id = el.dataset.id; S.star[id] = !S.star[id]; render(); toast(S.star[id] ? 'Ajouté aux favoris' : 'Retiré des favoris'); },
    copy(el) { const x = el.dataset.x; try { navigator.clipboard.writeText(x).catch(function () {}); } catch (e) { /* clipboard unavailable */ } toast('« ' + x + ' » copié'); },
    react(el) {
      const i = byId(el.dataset.id), k = +el.dataset.k, r = i.re[k]; r.me = !r.me;
      if (!r.n && !r.me) i.re.splice(k, 1); else S.hopRe = i.id + '/' + k;
      touch(); render(); S.hopRe = null;
    },
    'react-add'(el) {
      const i = byId(el.dataset.id);
      menu(el, { items: [['👍', 'Pouce levé'], ['🎉', 'Fête'], ['❤️', 'Cœur'], ['👀', 'Je regarde'], ['🚀', 'Fusée']].map(x => ({ v: x[0], label: x[1], html: '<span style="width:16px;text-align:center">' + x[0] + '</span>' })),
        pick: function (it) {
          let r = i.re.filter(x => x.e === it.v)[0];
          if (!r) { r = { e: it.v, l: it.label, n: 0 }; i.re.push(r); }
          r.me = true; S.hopRe = i.id + '/' + i.re.indexOf(r); touch(); render(); S.hopRe = null;
        } });
    },
    sub(el) { const i = byId(el.dataset.id), s = i.subs[+el.dataset.k]; S.anim[i.id + '/' + el.dataset.k] = s.s; touch(); s.s = s.s === 'todo' ? 'prog' : s.s === 'prog' ? 'done' : 'todo'; render(); },
    'sub-add'(el) { const box = $('.sub-add', el.closest('.tk')); box.hidden = false; $('input', box).focus(); },
    subscribe(el) { const i = byId(el.dataset.id); i.sub = !i.sub; render(); toast(i.sub ? 'Vous suivez ce ticket' : 'Vous ne suivez plus ce ticket'); },
    comment(el) {
      const i = byId(el.dataset.id), ta = $('[data-comment]', el.closest('.tk')), x = ta.value.trim();
      if (!x) { ta.focus(); return; }
      wait($('[data-act="comment"]', el.closest('.tk')), 'Envoi…', 'balayage', 460, function () {
        i.act.push({ k: 'comment', u: ME, x: x, w: 'à l\'instant' }); i.sub = true; touch(); render();
        const tl = $('.tl'); if (tl && tl.lastChild) tl.lastChild.classList.add('new');
      });
    },
    notif(el) {
      const n = NOTIFS.filter(x => x.id === +el.dataset.n)[0]; n.read = true;
      S.route = { v: 'inbox', id: n.i, n: n.id }; render();
    },
    'read-all'() { NOTIFS.forEach(n => { n.read = true; }); touch(); render(); toast('Tout est lu'); },
    'ws-menu'(el) {
      menu(el, { items: [{ k: 'theme', label: 'Thème ' + (theme() === 'dark' ? 'clair' : 'sombre'), html: ico('moon') }, { k: 'pal', label: 'Palette de commandes', html: ico('command'), key: '⌘K' }, { k: 'reset', label: 'Réinitialiser la démo', html: ico('rotate-ccw') }],
        pick: function (it) { if (it.k === 'theme') toggleTheme(); else if (it.k === 'pal') palette(); else location.reload(); } });
    }
  };
  document.addEventListener('click', function (ev) {
    const t = ev.target; if (!t.closest) return;
    if (MENU && !MENU.el.contains(t)) { const same = MENU.anchor && MENU.anchor.contains(t); closeMenu(); if (same) { ev.preventDefault(); return; } }
    const tt = t.closest('[data-toast]'); if (tt) toast(tt.dataset.toast);
    const el = t.closest('[data-act]'); if (!el) return;
    if (el.tagName === 'A') ev.preventDefault();
    if ($('#app').classList.contains('nav-open') && !t.closest('.side') && el.dataset.act !== 'nav') $('#app').classList.remove('nav-open');
    const fn = ACT[el.dataset.act]; if (fn) fn(el, ev);
  });
  document.addEventListener('change', function (ev) {
    const t = ev.target;
    if (t.dataset && t.dataset.sel) { if (t.checked) S.sel[t.dataset.sel] = 1; else delete S.sel[t.dataset.sel]; render(); }
  });
  document.addEventListener('input', function (ev) {
    const t = ev.target, e = t.dataset && t.dataset.edit; if (!e) return;
    const i = byId(t.dataset.id); if (e === 't') t.value = t.value.replace(/\n/g, ' '); i[e] = t.value; grow(t); touch();
    if (e === 't') $$('[data-title]').forEach(x => { x.textContent = t.value; });
  });

  /* ── 7. board drag (mouse and pen; a plain click opens the ticket) ── */
  let drag = null;
  document.addEventListener('pointerdown', function (ev) {
    const card = ev.target.closest && ev.target.closest('.kb-card'); if (!card || ev.button !== 0) return;
    drag = { card: card, x: ev.clientX, y: ev.clientY, on: false, touch: ev.pointerType === 'touch' };
  });
  document.addEventListener('pointermove', function (ev) {
    if (!drag || drag.touch) return;
    if (!drag.on) {
      if (Math.abs(ev.clientX - drag.x) + Math.abs(ev.clientY - drag.y) < 5) return;
      const r = drag.card.getBoundingClientRect();
      drag.on = true; drag.dx = drag.x - r.left; drag.dy = drag.y - r.top;
      drag.ghost = drag.card.cloneNode(true); drag.ghost.classList.add('kb-ghost'); drag.ghost.style.width = r.width + 'px'; document.body.appendChild(drag.ghost);
      drag.drop = document.createElement('div'); drag.drop.className = 'kb-drop d2'; drag.drop.style.setProperty('--dh', r.height + 'px'); drag.drop.style.setProperty('--dc', 'var(--line-2)');
      drag.card.parentNode.insertBefore(drag.drop, drag.card); drag.card.hidden = true; document.body.classList.add('dragging');
    }
    drag.ghost.style.left = (ev.clientX - drag.dx) + 'px'; drag.ghost.style.top = (ev.clientY - drag.dy) + 'px';
    const under = document.elementFromPoint(ev.clientX, ev.clientY), col = under && under.closest('.kb-col');
    if (col) {
      /* the slot sits where the card would land: before the first card whose middle is below the pointer */
      const before = $$('.kb-card', col).find(c => { if (c.hidden) return false; const cr = c.getBoundingClientRect(); return ev.clientY < cr.top + cr.height / 2; });
      if (before) { if (drag.drop.nextElementSibling !== before) col.insertBefore(drag.drop, before); }
      else if (col.lastElementChild !== drag.drop) col.appendChild(drag.drop);
    }
    drag.col = col || drag.col;
  });
  document.addEventListener('pointerup', function () {
    if (!drag) return;
    const d = drag; drag = null;
    if (!d.on) { openIssue(d.card.dataset.card); return; }
    d.ghost.remove(); document.body.classList.remove('dragging');
    const to = d.col && d.col.dataset.col, i = byId(d.card.dataset.card);
    if (to && to !== i.s) { setProp([i.id], 's', to); render(); const c = $('[data-card="' + i.id + '"]'); if (c) c.classList.add('settle'); toast(i.id + ' passé à « ' + SNAME[to] + ' »'); } else render();
  });

  /* ── 8. keyboard ── */
  let gKey = 0;
  document.addEventListener('keydown', function (ev) {
    const t = ev.target, typing = t.matches && t.matches('input, textarea, select, [contenteditable]'), mod = ev.metaKey || ev.ctrlKey;
    if (mod && ev.key.toLowerCase() === 'k') { ev.preventDefault(); if (OVL && $('.cmdk', OVL)) closeOvl(); else palette(); return; }
    if (mod && ev.key === 'Enter') {
      if (OVL && DRAFT) { createIssue(); ev.preventDefault(); } else if (t.dataset && 'comment' in t.dataset) { ACT.comment(t); ev.preventDefault(); }
      return;
    }
    if (ev.key === 'Enter' && !mod && t.dataset && t.dataset.edit === 't') { ev.preventDefault(); t.blur(); return; }
    if (ev.key === 'Enter' && t.dataset && 'subin' in t.dataset) {
      const i = byId(t.dataset.id), x = t.value.trim(); if (x) { i.subs.push({ t: x, s: 'todo', a: null }); touch(); render(); ACT['sub-add']($('[data-act="sub-add"]')); }
      ev.preventDefault(); return;
    }
    if (ev.key === 'Escape') {
      if (MENU) closeMenu(); else if (OVL) closeOvl(); else if (typing) t.blur(); else if (Object.keys(S.sel).length) { S.sel = {}; render(); }
      else if (S.route.v === 'issue') back(); else if (S.route.v === 'inbox' && S.route.id) { S.route = { v: 'inbox' }; render(); }
      return;
    }
    if (typing || mod || ev.altKey || OVL || MENU) return;
    const k = ev.key.toLowerCase();
    if (gKey && Date.now() - gKey < 900) {
      gKey = 0;
      if (k === 'i') go({ v: 'inbox' }); else if (k === 'm') go({ v: 'my', tab: 'assigned' }); else if (k === 't') go({ v: 'issues', team: 'PRD', tab: 'all' }); else if (k === 'p') go({ v: 'projects' });
      return;
    }
    if (k === 'g') { gKey = Date.now(); return; }
    if (k === 'c') { ev.preventDefault(); newIssue(); return; }
    if (k === '/') { ev.preventDefault(); palette(); return; }
    if (S.route.v === 'issue') {
      if (k === 'j' || k === 'k') { const b = $('[data-act="step"][data-d="' + (k === 'j' ? 1 : -1) + '"]'); if (b && !b.disabled) ACT.step(b); }
      else if (k === 's' || k === 'p' || k === 'a') { const b = $('.pbtn[data-f="' + k + '"]'); if (b) { ACT.prop(b); ev.preventDefault(); } }
      return;
    }
    const rows = $$('.irow'); if (!rows.length) return;
    if (k === 'j' || k === 'arrowdown' || k === 'k' || k === 'arrowup') {
      S.cur = Math.max(0, Math.min(rows.length - 1, S.cur + (k === 'j' || k === 'arrowdown' ? 1 : -1)));
      rows.forEach((r, n) => r.classList.toggle('cur', n === S.cur)); rows[S.cur].scrollIntoView({ block: 'nearest' }); ev.preventDefault();
    } else if (k === 'enter' && rows[S.cur]) openIssue(rows[S.cur].dataset.id);
    else if (k === 'x' && rows[S.cur]) { const id = rows[S.cur].dataset.id; if (S.sel[id]) delete S.sel[id]; else S.sel[id] = 1; render(); }
  });
  window.addEventListener('resize', function () { closeMenu(); syncKeys(); syncSk(); paintBp(); $$('.tk-desc, .tk-title').forEach(grow); });

  /* ── start: the first paint shows the skeleton, then the list comes in ── */
  const st = saved('trame-proto-theme');
  setTheme(st === 'dark' || st === 'light' ? st : (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
  render();
  setTimeout(function () { S.loading = false; render(); }, reduce ? 200 : 1500);
})();
