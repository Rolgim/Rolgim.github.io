/* Frise commune (parcours pédagogique) : réunit les data/timeline.json des cinq sites en un seul data/timeline.json,
   lu par parcours/frise.html. Chaque site écrit le sien à sa construction (socle/data/timeline.js) et le publie avec son site.
   Usage : node tools/timeline.js                       lit les fichiers publiés (https://rolgim.github.io/<Site>/data/timeline.json)
           node tools/timeline.js --from <dossier>      lit <dossier>/<dépôt>/data/timeline.json (clones locaux, développement)
   Lancé chaque semaine par le workflow « Frise » (.github/workflows/frise.yml), qui commite le résultat s'il a changé.
   Un site injoignable garde ses entrées de la version précédente (avertissement, pas d'échec) ; un fichier mal formé fait échouer. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), OUT = path.join(ROOT, 'data', 'timeline.json');
const SITES = [['Observatories', 'observatories', 'obs'], ['SolarExplorers', 'solarexplorers', 'sse'], ['EarthObservers', 'earthobservers', 'eo'],
  ['Launchers', 'launchers', 'ln'], ['CrewedSpaceflight', 'crewedspaceflight', 'cs']];
const args = process.argv.slice(2), from = args[0] === '--from' ? path.resolve(args[1]) : null;
/* repère de début de l'ère spatiale, propre à la frise (aucun site ne le décrit) */
const EPOCH = { date:'1957-10-04', name:{ fr:'Spoutnik 1, premier satellite artificiel', en:'Sputnik 1, the first artificial satellite' },
  src:{ t:'Sputnik 1 (1957-001B)', p:'NASA NSSDCA', u:'https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1957-001B' } };

function check(j, name){
  if (!j || j.version !== 1 || j.site !== name || !Array.isArray(j.items)) throw new Error(name + ' : timeline.json mal formé');
  for (const i of j.items) if (!i.id || !/^\d{4}-\d{2}-\d{2}$/.test(i.start) || !i.src) throw new Error(name + ' : entrée mal formée ' + JSON.stringify(i).slice(0, 80));
  return j;
}
async function load([name, repo]){
  if (from) return JSON.parse(fs.readFileSync(path.join(from, repo, 'data', 'timeline.json'), 'utf8'));
  const r = await fetch('https://rolgim.github.io/' + name + '/data/timeline.json', { headers:{ 'user-agent':'rolgim-timeline' } });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.json();
}
(async () => {
  const old = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : { sites:[], items:[] };
  const sites = [], items = [], targets = {}, agencies = {};
  for (const s of SITES){
    const [name, , key] = s;
    let j;
    try { j = check(await load(s), name); }
    catch(e){
      if (/mal formé/.test(e.message)) throw e;
      const prev = old.sites.find(x => x.site === name);
      if (!prev) { console.warn('::warning::' + name + ' : ' + e.message + ' (site absent de la frise)'); continue; }
      console.warn('::warning::' + name + ' : ' + e.message + ' (entrées de la version précédente gardées)');
      sites.push(prev); items.push(...old.items.filter(i => i.site === key)); continue;
    }
    sites.push({ site:name, key, title:j.title, kind:j.kind, url:j.url, mark:j.mark, count:j.items.length });
    Object.assign(targets, j.targets); Object.assign(agencies, j.agencies);
    for (const i of j.items) items.push(Object.assign({ site:key }, i));
  }
  items.sort((a, b) => a.start < b.start ? -1 : a.start > b.start ? 1 : a.site + a.id < b.site + b.id ? -1 : 1);
  const out = { version:1, epoch:EPOCH, sites, targets:Object.keys(targets).length ? targets : old.targets, agencies:Object.keys(agencies).length ? Object.assign({}, old.agencies, agencies) : old.agencies, items };
  fs.mkdirSync(path.dirname(OUT), { recursive:true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('data/timeline.json : ' + items.length + ' entrées, ' + sites.map(s => s.site + ' ' + s.count).join(', '));
})().catch(e => { console.error(e.message); process.exit(1); });
