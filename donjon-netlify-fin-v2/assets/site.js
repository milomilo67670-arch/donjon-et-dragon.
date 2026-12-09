/* Donjon & Dragon — comportement du site */
(function () {
'use strict';
const $ = id => document.getElementById(id);
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc = x => String(x).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

/* ---------- données ---------- */
const H = [
['⚔️','Aldric, le Chevalier','Mêlée • Roulade','Dernier garde de la Flamme d’Aube. Son armure est cabossée, son serment intact. Il descend seul dans le premier donjon.'],
['🏹','Lior, l’Archer','Distance • Pluie de flèches','Éclaireur de la forêt d’Elmire, capturé par les gobelins. Une flèche, un sourire, jamais deux fois la même cible.'],
['🔮','Mérine, la Mage','Distance • Boule de feu','Gardienne des grimoires scellés dans la crypte. Elle sait ce que cherche le dragon, et ce que cela coûtera.'],
['🪓','Grogar, le Barbare','Mêlée lourde • Tourbillon','Chasseur des marais. Il ne parle pas beaucoup. Sa hache, si.'],
['🗡️','Zéphyr, le Voleur','Mêlée rapide • Roulade','Entré à la Forge pour voler une clé, il en est ressorti avec une cause.'],
['✨','Anselme, le Prêtre','Distance • Lumière divine','Dernier gardien du sanctuaire englouti. Sa lumière soigne ses alliés et brûle les ténèbres.']];
const C = [
['Les Cachots','La Flamme vacille. Sous la montagne Cendrecroc, des gobelins ont rouvert les cachots. Aldric descend l’escalier, une torche dans une main, son épée dans l’autre. Au fond, un prisonnier l’attend : Lior, l’archer.'],
['La Crypte','Les morts ne dorment plus. Des fantômes errent entre les tombes, attirés par une voix venue d’en bas. Dans la bibliothèque scellée, Mérine tient tête aux spectres depuis des jours.'],
['Le Marais','Un brouillard vert recouvre le marais. Des gelées géantes dévorent tout ce qui bouge. Grogar rejoint le groupe en silence : il a perdu son village, pas sa hache.'],
['La Forge','Les forges des nains crachent à nouveau du feu, mais ce sont des diablotins qui riaient sur les enclumes. Zéphyr, venu voler une clé, décide de rester.'],
['L’Antre du néant','Le chef orc garde la porte du néant. Derrière, un sanctuaire englouti et un prêtre qui prie encore : Anselme. Le groupe est enfin au complet, et le dragon vient de se réveiller.'],
['Les Glaciers','Le dragon a fui vers le nord. La glace a gardé d’anciens chevaliers, qui se lèvent maintenant, maudits et furieux, fidèles à un maître qu’ils ne reconnaissent plus.'],
['Le Désert maudit','Sous le sable, des gelées antiques et des diablotins se disputent les ruines d’un temple. Quelqu’un a tout organisé. Quelqu’un attend.'],
['Les Catacombes rouges','Les murs saignent. Chaque couloir répète les mêmes noms : ceux des héros partis combattre le dragon et jamais revenus. Lior les compte à voix basse, puis s’arrête.'],
['La Citadelle d’ombre','Les chevaliers maudits gardent la dernière porte. Ils étaient les gardiens de la Flamme, avant. Aldric reconnaît l’emblème sur leurs boucliers : c’est le sien.'],
['Le Trône du dragon-roi','Vorgath n’était pas un monstre : il était le gardien de la Flamme, maudit par un serment brisé. Le vaincre, c’est le libérer. À l’aube, la Flamme se rallume, et les six héros rentrent enfin chez eux.'],
['Les Abysses','Mais la Flamme n’éclaire pas que le ciel. Sous la mer d’Aldoria, une porte s’est ouverte, et des araignées grosses comme des chevaux tissent leurs toiles dans l’eau noire. Les héros replongent, sans se plaindre.'],
['La Forêt hantée','Les arbres chuchotent les noms des disparus. Des bombes vivantes dérivent entre les troncs, attirées par la moindre lumière. Lior reconnaît un sentier : celui de son enfance.'],
['Le Volcan','Le feu qui a tout détruit vient d’ici. La lave coule dans les galeries et les diablotins y dansent. Zéphyr jure qu’il a déjà vu cet endroit dans un rêve.'],
['Le Ciel brisé','Des îles flottantes, des ponts de pierre suspendus, et des chevaliers maudits qui montent la garde dans le vent. Au loin, une lumière dorée bat comme un cœur.'],
['Le Cœur de la Flamme','Au centre de tout, le Seigneur-Flamme attend : la première étincelle, devenue colère à force de brûler seule. Le battre, c’est lui offrir enfin le repos. Les six héros avancent ensemble.']];
const B = [
['👺','Gobelin','Rapide, nombreux, pas très malin. Premier visiteur de chaque donjon.'],
['💀','Squelette','Lent mais solide. Il ne se fatigue jamais.'],
['🦇','Chauve-souris','Vole en zigzag. Difficile à toucher, facile à entendre.'],
['🏹','Archer','Garde ses distances et tire de loin. Rapproche-toi vite.'],
['👻','Fantôme','Niveau 2. Flotte à travers la crypte en ondulant.'],
['🟢','Gelée du marais','Niveau 3. Lente et résistante. Elle se divise en deux quand elle tombe.'],
['😈','Diablotin','Niveau 4. Vole, recule et lance des boules de feu.'],
['🛡️','Chevalier maudit','Niveau 5. Une armure noire, une grande épée, très peu de patience.'],
['👹','Chef orc','Boss de la vague 5 aux niveaux 1, 4, 7, 10 et 13. Charge tête baissée : esquive. Il s’énerve quand il est blessé.'],
['🐉','Vorgath, le dragon','Boss de la vague 10. Souffle des flammes et appelle des squelettes.'],
['🕷️','Araignée géante','Niveaux 11 à 15. Zigzague, puis se jette sur toi d’un bond.'],
['💣','Bombe vivante','Niveaux 11 à 15. Fonce sur toi et explose. Tue-la de loin : l’explosion blesse aussi les autres monstres.'],
['🧙','Nécromancien','Boss de la vague 5 aux niveaux 2, 5, 8, 11 et 14. Se téléporte, lance des éclairs violets et invoque des squelettes.'],
['🗿','Golem de pierre','Boss de la vague 5 aux niveaux 3, 6, 9, 12 et 15. Lent, mais son coup de poing fait trembler toute la salle.'],
['🔥','Seigneur-Flamme','Boss final du niveau 15. Anneaux de feu, tourbillons de flammes, et trois phases de plus en plus violentes.'],
['♾️','Mode infini','Débloqué après le niveau 5. Vagues sans fin, un boss toutes les 5 vagues. Combien de temps tiendras-tu ?']];
const BOSS = new Set([8, 9, 12, 13, 14]);

/* ---------- sauvegarde du jeu (même origine que l’iframe) ---------- */
function unl() {
  try {
    const slot = parseInt(localStorage.getItem('dd_slot') || '0', 10);
    const raw = localStorage.getItem('dd_save' + (slot ? '_' + localStorage.getItem('dd_slot') : '')) || '{}';
    return Math.min(15, Math.max(1, JSON.parse(raw).unlocked || 1));
  } catch (e) { return 1; }
}
let lastU = -1;
function render() {
  const u = unl();
  if (u === lastU) return;
  lastU = u;
  $('hgrid').innerHTML = H.map((h, i) => {
    const ok = u > i;
    return '<article class="card' + (ok ? ' ok' : ' lock') + '"><div class="med" aria-hidden="true">' + (ok ? h[0] : '🔒') + '</div><h3>' + (ok ? h[1] : 'Compagnon inconnu') + '</h3><small>' + h[2] + '</small><p>' +
      (ok ? h[3] : 'Un compagnon t’attend plus loin dans les donjons…') + '</p><span class="tag' + (ok ? ' ok' : '') + '">' + (i === 0 ? 'Dès le début' : ok ? 'Débloqué' : 'Bats le niveau ' + i) + '</span></article>';
  }).join('');
  $('chaps').innerHTML = C.map((c, i) => {
    const ok = u >= i + 1;
    return '<li class="chap' + (ok ? '' : ' lock') + '"><div class="n" aria-hidden="true">' + (i + 1) + '</div><div class="b"><h3>' + (ok ? c[0] : '🔒 Chapitre à venir') + '</h3><p>' +
      (ok ? c[1] : 'Bats le dragon du niveau ' + i + ' pour lire la suite.') + '</p></div></li>';
  }).join('');
  $('prog').textContent = 'Progression : niveau ' + u + ' sur 15 débloqué';
  $('progbar').style.width = (u / 15 * 100) + '%';
}
$('bgrid').innerHTML = B.map((b, i) => {
  const boss = BOSS.has(i), mode = i === 15;
  return '<article class="card' + (boss ? ' is-boss' : '') + '" data-k="' + (boss ? 'boss' : mode ? 'mode' : 'mob') + '"><div class="med" aria-hidden="true">' + b[0] + '</div><h3>' + b[1] + '</h3><p>' + b[2] + '</p>' +
    (boss ? '<span class="tag boss">Boss</span>' : mode ? '<span class="tag">Mode</span>' : '') + '</article>';
}).join('');
document.querySelectorAll('.chips button').forEach(btn => btn.addEventListener('click', () => {
  const f = btn.dataset.f;
  document.querySelectorAll('.chips button').forEach(x => x.setAttribute('aria-pressed', String(x === btn)));
  document.querySelectorAll('#bgrid .card').forEach(c => { c.hidden = !(f === 'all' || c.dataset.k === f); });
}));
render();
setInterval(render, 3000);
addEventListener('focus', render);
addEventListener('storage', render);
document.addEventListener('visibilitychange', () => { if (!document.hidden) render(); });

/* ---------- entrée spectaculaire ---------- */
const it = $('intro');
function closeIntro() {
  it.classList.add('gone');
  document.body.classList.remove('introlock');
  setTimeout(() => it.remove(), 1200);
  scrollTo(0, 0);
}
let seen = false;
try { seen = sessionStorage.getItem('dd_intro') === '1' && !/[?&]intro=1/.test(location.search); } catch (e) {}
if (seen) { it.remove(); document.body.classList.remove('introlock'); }
else {
  const ih = $('ih'), ip = $('ip'), ib = $('ib'), T = [];
  const fin = () => { it.classList.add('dim', 'out'); ih.textContent = 'La Flamme d’Aube s’est éteinte.'; ip.textContent = 'Aldoria a besoin d’un héros.'; ib.classList.add('show'); ib.focus(); };
  if (reduce) fin();
  else {
    T.push(setTimeout(() => { ip.textContent = 'Mais une nuit sans lune, un souffle l’a atteinte.'; }, 1800));
    T.push(setTimeout(() => { it.classList.add('dim'); ih.textContent = 'La Flamme d’Aube s’éteint…'; ip.textContent = 'Les ombres reviennent.'; }, 3000));
    T.push(setTimeout(() => { it.classList.add('out'); ih.textContent = 'La Flamme d’Aube s’est éteinte.'; ip.textContent = 'Aldoria a besoin d’un héros.'; }, 6300));
    T.push(setTimeout(() => { ib.classList.add('show'); ib.focus(); }, 7300));
  }
  const mark = () => { try { sessionStorage.setItem('dd_intro', '1'); } catch (e) {} };
  ib.onclick = () => { T.forEach(clearTimeout); it.classList.remove('dim', 'out'); it.classList.add('relit'); mark(); setTimeout(closeIntro, 900); };
  $('is').onclick = () => { T.forEach(clearTimeout); mark(); closeIntro(); };
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.getElementById('intro')) $('is').click(); });
}

/* ---------- raccourcis vers le jeu ---------- */
function gameOpen(name) {
  history.replaceState(null, '', '#jeu');
  $('jeu').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  let n = 0;
  const t = setInterval(() => {
    n++;
    try { const w = document.querySelector('#frame iframe').contentWindow; if (w && w.DDX) { clearInterval(t); w.DDX.open(name); } } catch (e) {}
    if (n > 60) clearInterval(t);
  }, 150);
}
$('qd').onclick = () => gameOpen('daily');
$('qc').onclick = () => gameOpen('chest');
$('qlb').onclick = () => gameOpen('lb');
$('wlb').onclick = () => gameOpen('lb');

/* plein écran (masqué si le navigateur ne sait pas le faire) */
const fsBtn = $('fs'), stage = $('stage');
const canFs = stage.requestFullscreen || stage.webkitRequestFullscreen;
if (!canFs) fsBtn.hidden = true;
fsBtn.onclick = () => {
  const d = document;
  if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
  else (stage.requestFullscreen || stage.webkitRequestFullscreen).call(stage);
};

/* ---------- mur des héros ---------- */
const HE = { knight: ['⚔️', 'Aldric'], archer: ['🏹', 'Lior'], mage: ['🔮', 'Mérine'], barbarian: ['🪓', 'Grogar'], rogue: ['🗡️', 'Zéphyr'], priest: ['✨', 'Anselme'] };
function wall() {
  fetch('/api/scores').then(r => r.ok ? r.json() : Promise.reject(r.status)).then(L => {
    L = L.filter(e => e.l !== 'Défi').slice(0, 6);
    if (!L.length) { $('wallmsg').textContent = 'Le mur est vide : sois le premier héros à y graver ton nom !'; $('wall').innerHTML = ''; return; }
    $('wallmsg').textContent = '';
    $('wall').innerHTML = L.map((e, i) => {
      const h = HE[e.c] || ['🛡️', e.c || '?'];
      return '<article class="card' + (i === 0 ? ' top1' : '') + '"><div class="rank" aria-label="Rang ' + (i + 1) + '">' + (['🥇', '🥈', '🥉'][i] || '#' + (i + 1)) + '</div><div class="med" aria-hidden="true">' + h[0] + '</div><b>' + esc(e.n) +
        '</b><span class="meta">' + esc(h[1]) + ' • ' + esc(e.l) + ' • vague ' + esc(e.w) + '</span><div class="sc">' + esc(e.g) + ' 🪙</div></article>';
    }).join('');
  }).catch(() => { $('wall').innerHTML = ''; $('wallmsg').textContent = 'Le mur des héros se réveille bientôt. En attendant, lance une partie !'; });
}
wall();
setInterval(() => { if (!document.hidden) wall(); }, 60000);

/* ---------- navigation : menu mobile, barre de progression, section active ---------- */
const nav = $('nav'), navb = $('navb'), sp = $('sp'), tp = $('top');
navb.onclick = () => { const o = nav.classList.toggle('open'); navb.setAttribute('aria-expanded', o); navb.setAttribute('aria-label', o ? 'Fermer le menu' : 'Ouvrir le menu'); };
nav.querySelectorAll('.menu a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); navb.setAttribute('aria-expanded', 'false'); }));
addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); navb.setAttribute('aria-expanded', 'false'); navb.focus(); } });
let ticking = false;
function onScroll() {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => {
    const h = document.documentElement, m = h.scrollHeight - h.clientHeight;
    sp.style.width = (m > 0 ? h.scrollTop / m * 100 : 0) + '%';
    tp.classList.toggle('show', h.scrollTop > 700);
    ticking = false;
  });
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();
tp.onclick = () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });

const links = [...nav.querySelectorAll('.menu a')];
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

  /* apparition douce au défilement */
  const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { threshold: .01, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.rv').forEach((el, i) => { el.style.setProperty('--d', (i % 3) * .08 + 's'); rv.observe(el); });
} else document.querySelectorAll('.rv').forEach(el => el.classList.add('in'));

/* ---------- braises de la bannière ---------- */
(function embers() {
  const c = $('embers'); if (!c || reduce) return;
  const x = c.getContext('2d'); let w = 0, h = 0, dpr = 1, P = [], on = false, last = 0;
  const mk = init => ({ x: Math.random() * w, y: init ? Math.random() * h : h + 10, r: Math.random() * 1.8 + .6, vy: -(Math.random() * 30 + 16), vx: Math.random() * 16 - 6, ph: Math.random() * 6.28, hot: Math.random() });
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2); w = c.clientWidth; h = c.clientHeight;
    c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.max(24, Math.min(80, Math.round(w / 20)));
    while (P.length < n) P.push(mk(true)); P.length = n;
  }
  function frame(t) {
    if (!on) return;
    const dt = Math.min(.05, (t - last) / 1000 || .016); last = t;
    x.clearRect(0, 0, w, h);
    x.globalCompositeOperation = 'lighter';
    for (const p of P) {
      p.y += p.vy * dt; p.x += (p.vx + Math.sin(t / 700 + p.ph) * 14) * dt;
      if (p.y < -10) Object.assign(p, mk(false));
      const a = Math.max(0, Math.min(1, p.y / h * 1.6)) * (.55 + .45 * Math.sin(t / 180 + p.ph));
      const g = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
      g.addColorStop(0, p.hot > .5 ? 'rgba(255,230,150,' + a + ')' : 'rgba(255,150,60,' + a + ')');
      g.addColorStop(1, 'rgba(255,90,20,0)');
      x.fillStyle = g; x.beginPath(); x.arc(p.x, p.y, p.r * 5, 0, 7); x.fill();
    }
    requestAnimationFrame(frame);
  }
  function go(v) { if (v && !on && !document.hidden) { on = true; last = performance.now(); requestAnimationFrame(frame); } else if (!v) on = false; }
  size(); addEventListener('resize', size);
  let vis = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { vis = es[0].isIntersecting; go(vis); }).observe(c);
  else go(true);
  document.addEventListener('visibilitychange', () => go(vis && !document.hidden));
})();

/* ---------- hors ligne ---------- */
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
})();
