// Vérifie les pages dans un vrai navigateur : accessibilité (axe-core, WCAG 2.1 A et AA + bonnes pratiques),
// erreurs JavaScript, défilement horizontal, langue et liens dans les deux langues, thèmes clair et sombre, bureau et mobile.
// Pages : la page d'accueil, puis le parcours pédagogique (parcours/ : frise et fiches pour la classe).
// Les pages sont servies par un petit serveur local (la frise lit data/timeline.json, ce qu'un fichier ouvert en file:// ne permet pas).
// Usage : npm install --no-save playwright@1.56.0 axe-core@4.10.2 && npx playwright install chromium && node tools/check.js [dossier-captures]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const ROOT = path.resolve(__dirname, '..');
const shots = process.argv[2];
const SITES = ['Observatories', 'SolarExplorers', 'EarthObservers', 'Launchers', 'CrewedSpaceflight'];
const FICHES = ['lumiere', 'orbites', 'terre', 'planete', 'espace'];
const TYPES = { '.html':'text/html; charset=utf-8', '.css':'text/css', '.js':'text/javascript', '.json':'application/json', '.svg':'image/svg+xml' };
const server = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT)) { r.writeHead(403); return r.end(); }
  fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); r.end(b); });
});
const VIEWS = [['desktop', 1280, 'light'], ['dark', 1280, 'dark'], ['mobile', 375, 'light'], ['mobile-dark', 375, 'dark']];
(async () => {
  await new Promise(ok => server.listen(0, '127.0.0.1', ok));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const b = await chromium.launch(); let bad = 0;
  const pages = [['accueil', ''], ['frise', 'parcours/frise.html'], ['fiches', 'parcours/'], ...FICHES.map(f => [f, 'parcours/' + f + '.html'])];
  for (const [pname, rel] of pages) for (const lang of ['en', 'fr']) for (const [vname, width, scheme] of VIEWS) {
    if (pname !== 'accueil' && pname !== 'frise' && vname === 'mobile-dark') continue;
    const name = pname + '-' + lang + '-' + vname;
    const ctx = await b.newContext({ viewport: { width, height: 900 }, colorScheme: scheme });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    p.on('requestfailed', q => { if (q.url().startsWith(base)) errs.push('requête échouée ' + q.url()); });
    await p.goto(base + rel + '#' + lang); await p.waitForTimeout(pname === 'frise' ? 600 : 200);
    await p.addScriptTag({ content: AXE });
    const v = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }))
      .violations.map(x => x.id + ' (' + x.nodes.slice(0, 4).map(n => n.target.join(' ')).join(', ') + ')'));
    const st = await p.evaluate(() => ({ lang: document.documentElement.lang, hs: document.documentElement.scrollWidth - innerWidth,
      links: [...document.querySelectorAll('.site h2 a')].map(a => a.href), title: document.title,
      unset: [...document.querySelectorAll('[data-href]')].filter(a => /\{l\}/.test(a.href)).length,
      both: [...document.querySelectorAll('[data-l]')].filter(e => e.offsetParent !== null && e.getAttribute('data-l') !== document.documentElement.lang).length,
      rows: document.querySelectorAll('#tl .row').length, items: (window.__tlItems || 0) }));
    const pb = [...v, ...errs];
    if (st.lang !== lang) pb.push('langue ' + st.lang);
    if (st.hs > 0) pb.push('défilement horizontal de ' + st.hs + ' px');
    if (st.unset) pb.push(st.unset + ' lien(s) sans langue');
    if (st.both) pb.push(st.both + ' bloc(s) dans l\'autre langue visibles');
    if (pname === 'accueil') SITES.forEach((s, i) => { if (st.links[i] !== 'https://rolgim.github.io/' + s + '/#' + lang + '-') pb.push('lien ' + st.links[i]); });
    if (pname === 'frise' && st.rows < 50) pb.push('frise : ' + st.rows + ' lignes seulement');
    console.log((pb.length ? 'ÉCHEC ' : 'ok    ') + name + (pb.length ? ' : ' + pb.join(' ; ') : ''));
    bad += pb.length;
    if (shots) { fs.mkdirSync(shots, { recursive: true }); await p.screenshot({ path: path.join(shots, name + '.png'), fullPage: true }); }
    await ctx.close();
  }
  // le bouton de langue bascule la page et mémorise le choix
  {
    const ctx = await b.newContext(); const p = await ctx.newPage();
    await p.goto(base); await p.click('#b-lang');
    const after = await p.evaluate(() => [document.documentElement.lang, location.hash, localStorage.getItem('home-lang')]);
    if (after.join() !== 'fr,#fr,fr') { console.log('ÉCHEC bouton de langue : ' + after); bad++; } else console.log('ok    bouton de langue');
    // le choix suit sur le parcours, et le bouton y fonctionne aussi
    await p.goto(base + 'parcours/frise.html');
    const l2 = await p.evaluate(() => document.documentElement.lang);
    await p.click('#b-lang'); await p.waitForTimeout(100);
    const l3 = await p.evaluate(() => [document.documentElement.lang, document.title, document.querySelector('#tl .row a').href]);
    if (l2 !== 'fr' || l3[0] !== 'en' || l3[1] !== 'Timeline of the five sites' || !/#en-/.test(l3[2])) { console.log('ÉCHEC langue du parcours : ' + l2 + ' ' + l3); bad++; } else console.log('ok    langue du parcours');
    await ctx.close();
  }
  // frise : filtres et tableau des sources
  {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } }); const p = await ctx.newPage();
    await p.goto(base + 'parcours/frise.html#fr'); await p.waitForTimeout(400);
    const all = await p.locator('#tl .row').count();
    await p.selectOption('#f-target', 'mars'); const mars = await p.locator('#tl .row').count();
    await p.selectOption('#f-target', ''); await p.uncheck('#f-sites input[value="ln"]'); const noLn = await p.locator('#tl .row').count();
    await p.selectOption('#f-status', 'dev'); const dev = await p.locator('#tl .row').count();
    await p.check('#f-sites input[value="ln"]'); const dev2 = await p.locator('#tl .row').count();
    await p.selectOption('#f-status', ''); await p.click('#v-tab');
    const tab = await p.evaluate(() => ({ rows: document.querySelectorAll('#tab tbody tr').length, srcs: document.querySelectorAll('#tab tbody a[href^="http"]').length, shown: !document.getElementById('table').hidden }));
    const ok = all >= 50 && mars > 0 && mars < all && noLn < all && dev === 0 && dev2 >= 1 && tab.rows === all && tab.srcs >= 2 * all && tab.shown;
    console.log((ok ? 'ok    ' : 'ÉCHEC ') + 'filtres de la frise : ' + JSON.stringify({ all, mars, noLn, dev, dev2, tab }));
    if (!ok) bad++;
    await ctx.close();
  }
  // fiches : chaque parcours renvoie vers une page d'un des cinq sites, et l'impression donne du A4
  {
    const ctx = await b.newContext(); const p = await ctx.newPage();
    for (const f of FICHES) {
      await p.goto(base + 'parcours/' + f + '.html#fr');
      const r = await p.evaluate(S => ({ steps: [...document.querySelectorAll('.steps a')].map(a => a.href),
        q: document.querySelectorAll('section .qa > li').length, a: document.querySelectorAll('details.answers .a').length }), SITES);
      const badLinks = r.steps.filter(u => !SITES.some(s => u.startsWith('https://rolgim.github.io/' + s + '/#fr-')));
      const pdf = await p.pdf({ format: 'A4', preferCSSPageSize: true });
      const ok = r.steps.length >= 4 && !badLinks.length && r.q >= 3 && r.q <= 5 && r.a === r.q && pdf.length > 10000;
      console.log((ok ? 'ok    ' : 'ÉCHEC ') + 'fiche ' + f + ' : ' + r.steps.length + ' étapes, ' + r.q + ' questions' + (badLinks.length ? ', liens hors des sites : ' + badLinks : ''));
      if (!ok) bad++;
    }
    await ctx.close();
  }
  await b.close(); server.close(); process.exit(bad ? 1 : 0);
})();
