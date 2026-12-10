# Fiches pour la classe : écrit parcours/index.html et les cinq fiches (parcours/<fiche>.html) à partir de tools/fiches/contenu.py.
# Usage : python3 tools/fiches/build.py      (puis relire les pages et lancer node tools/check.js)
# Le texte des fiches se modifie dans contenu.py ; les pages HTML produites sont commitées et publiées telles quelles.
import html, sys, os
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', '..', 'parcours')
SITES = {'obs': ('Observatories', 'Observatoires en orbite', 'Observatories in orbit'),
         'sse': ('SolarExplorers', 'Explorateurs du Système solaire', 'Solar System Explorers'),
         'eo': ('EarthObservers', 'Observateurs de la Terre', 'Earth Observers'),
         'ln': ('Launchers', 'Lanceurs', 'Launchers'),
         'cs': ('CrewedSpaceflight', 'Vols habités', 'Crewed Spaceflight')}

import re
def nb(fr):
    """typographie française : espace insécable avant : ; ? ! » et après «"""
    return re.sub(r' ([:;?!»])', '\u00a0\\1', fr).replace('« ', '«\u00a0')

def page(txt):
    """applique nb() à tout ce qui suit <body (le texte anglais n'a pas d'espace avant ces signes)"""
    i = txt.index('<body')
    return txt[:i] + nb(txt[i:])

def bi(fr, en, tag='span', cls=None):
    c = f' class="{cls}"' if cls else ''
    return f'<{tag}{c} data-l="en">{en}</{tag}><{tag}{c} data-l="fr">{fr}</{tag}>'

def link(site, route, fr, en):
    name = SITES[site][0]
    return f'<a href="https://rolgim.github.io/{name}/#en-{route}" data-href="https://rolgim.github.io/{name}/#{{l}}-{route}">{bi(fr, en)}</a>'

HEAD = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title_en}</title>
<meta name="description" content="{desc_en}">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<meta name="theme-color" content="#14171A">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..800&family=IBM+Plex+Mono:wght@400;500&display=swap">
<script>
(function(){{
  var d = document.documentElement, t, l;
  try {{ t = localStorage.getItem('home-theme'); }} catch(e){{}}
  if (t === 'dark' || t === 'light') d.setAttribute('data-theme', t);
  var m = /^#(en|fr)\\b/.exec(location.hash || ''); l = m && m[1];
  if (!l) try {{ l = localStorage.getItem('home-lang'); }} catch(e){{}}
  d.lang = (l === 'fr') ? 'fr' : 'en';
}})();
</script>
<link rel="stylesheet" href="parcours.css">
</head>
<body data-title-en="{title_en}" data-title-fr="{title_fr}"
  data-desc-en="{desc_en}"
  data-desc-fr="{desc_fr}">
<a class="skip" href="#main">{skip}</a>
<header class="top">
  <a class="mark" href="../" data-href="../#{{l}}">
    <svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="12" fill="#14171A"/><circle cx="20" cy="20" r="7" fill="#FFD21F"/><circle cx="44" cy="20" r="7" fill="#2F6FE4"/><circle cx="20" cy="44" r="7" fill="#2FA872"/><circle cx="44" cy="44" r="7" fill="#FF7A2F"/></svg>
    <span>{brand}</span>
  </a>
  <nav class="crumbs" aria-label="Parcours">
    <a href="frise.html" data-href="frise.html#{{l}}">{n_tl}</a>
    <a href="./" data-href="./#{{l}}"{cur}>{n_sheets}</a>
  </nav>
  <div class="tools">
    <button type="button" id="b-lang" lang="fr" aria-label="Lire en français">FR</button>
    <button type="button" id="b-theme" aria-label="Dark theme"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zm0 1.5v10a5 5 0 0 1 0-10z" fill="currentColor"/></svg></button>
  </div>
</header>
'''
FOOT = '''<footer>
  {made}
  <a href="https://github.com/Rolgim/rolgim.github.io/tree/main/parcours">{code}</a>
  <a href="https://github.com/Rolgim/rolgim.github.io/blob/main/CREDITS.md">{cred}</a>
</footer>
<script src="parcours.js"></script>
</body>
</html>
'''
def head(title_fr, title_en, desc_fr, desc_en, index=False):
    e = lambda s: html.escape(s, quote=True)
    return HEAD.format(title_en=e(title_en), title_fr=e(title_fr), desc_en=e(desc_en), desc_fr=e(desc_fr),
        skip=bi('Aller au contenu', 'Skip to content'), brand=bi('Regards depuis l’espace', 'Views from space'),
        n_tl=bi('Frise', 'Timeline'), n_sheets=bi('Fiches pour la classe', 'Classroom sheets'), cur=' aria-current="page"' if index else '')
def foot():
    return FOOT.format(made=bi('Un projet personnel, non commercial.', 'A personal, non-commercial project.'),
        code=bi('Code source des fiches', 'Source of these sheets'), cred=bi('Crédits et licences', 'Credits and licences'))

PROG = {
 'c4': ('https://eduscol.education.gouv.fr/4362/enseigner-au-cycle-4', 'Éduscol, « Enseigner au cycle 4 » (programmes de 2020 en vigueur)', 'Éduscol, “Enseigner au cycle 4” (2020 curricula in force)'),
 '2pc': ('https://cache.media.education.gouv.fr/file/SP1-MEN-22-1-2019/98/9/spe634_annexe_1062989.pdf', 'Programme de physique-chimie de seconde générale et technologique (BO spécial n° 1 du 22 janvier 2019)', 'French upper-secondary physics-chemistry curriculum, year 10 (“seconde”), official bulletin of 22 January 2019'),
 '1es': ('https://www.snes.edu/wp-content/uploads/ens_sci_com_annexe_1eg_bo.pdf', 'Programme d’enseignement scientifique de première générale (annexe du BO, copie publiée par le SNES)', 'French “enseignement scientifique” curriculum, year 11 (“première”), annex of the official bulletin (copy published by SNES)'),
 'tes': ('https://www.education.gouv.fr/sites/default/files/ensel807_annexe.pdf', 'Programme d’enseignement scientifique de terminale générale (annexe du BO spécial n° 8 du 25 juillet 2019)', 'French “enseignement scientifique” curriculum, year 12 (“terminale”), official bulletin of 25 July 2019'),
}

def fiche(n, slug, sites, t_fr, t_en, lede_fr, lede_en, level_fr, level_en, dur_fr, dur_en, prog, steps, vocab, qs, extra_src):
    out = [head(t_fr + ' · Fiche pour la classe', t_en + ' · Classroom sheet', lede_fr, lede_en)]
    out.append('<main id="main" class="sheet" tabindex="-1">')
    out.append('<p class="draft no-print" id="draft">' + bi('Version de travail, pas encore relue par un enseignant. Vos remarques sont les bienvenues (lien « Code source des fiches », en bas de page).',
        'Working version, not yet reviewed by a teacher. Comments are welcome (see “Source of these sheets” at the bottom of the page).') + '</p>')
    out.append('<div class="intro">')
    out.append(f'<p class="kicker">{bi(f"Fiche pour la classe · {n} sur 5", f"Classroom sheet · {n} of 5")}</p>')
    out.append(f'<h1>{bi(t_fr, t_en)}</h1>')
    out.append(f'<p class="lede" data-l="en">{lede_en}</p><p class="lede" data-l="fr">{lede_fr}</p>')
    out.append('</div>')
    dots = ''.join(f'<span class="dot {s}" aria-hidden="true"></span>' for s in sites)
    sn_fr = ', '.join(SITES[s][1] for s in sites); sn_en = ', '.join(SITES[s][2] for s in sites)
    out.append('<dl class="facts">')
    out.append(f'<div><dt>{bi("Niveau", "Level")}</dt><dd>{bi(level_fr, level_en)}</dd></div>')
    out.append(f'<div><dt>{bi("Durée", "Duration")}</dt><dd>{bi(dur_fr, dur_en)}</dd></div>')
    out.append(f'<div><dt>{bi("Sites", "Sites")}</dt><dd><span class="dots">{dots}</span> {bi(sn_fr, sn_en)}</dd></div>')
    out.append(f'<div><dt>{bi("Matériel", "You need")}</dt><dd>{bi("un ordinateur ou une tablette par binôme ; la fiche imprimée", "one computer or tablet per pair; the printed sheet")}</dd></div>')
    out.append('</dl>')
    out.append(f'<p class="no-print"><button type="button" class="print-btn" id="b-print">{bi("Imprimer la fiche (A4)", "Print the sheet (A4)")}</button> <span class="note">{bi("Les réponses ne sont imprimées que si le bloc « Réponses pour l’enseignant » est ouvert.", "Answers are printed only if the “Answers for the teacher” block is open.")}</span></p>')
    out.append('<div class="cols"><section aria-labelledby="h-steps">')
    out.append(f'<h2 id="h-steps">{bi("Parcours dans les sites", "Path through the sites")}</h2><ol class="steps">')
    for s in steps:
        site, route, lab_fr, lab_en, txt_fr, txt_en = s
        out.append(f'<li><span class="site">{bi(SITES[site][1], SITES[site][2])}</span><br>{link(site, route, lab_fr, lab_en)}<span data-l="fr"> : {txt_fr}</span><span data-l="en">: {txt_en}</span></li>')
    out.append('</ol></section><aside>')
    out.append(f'<div class="box"><h2>{bi("Programmes visés", "Curriculum links")}</h2><ul>')
    for k, fr, en in prog:
        out.append(f'<li>{bi(fr, en)} (<a href="{PROG[k][0]}">{bi("texte", "text")}</a>)</li>')
    out.append('</ul></div>')
    out.append(f'<div class="box" style="margin-top:16px"><h2>{bi("Vocabulaire", "Vocabulary")}</h2><dl>')
    for fr, en, dfr, den in vocab:
        out.append(f'<dt><dfn>{bi(fr, en)}</dfn></dt><dd style="margin:0 0 8px">{bi(dfr, den)}</dd>')
    out.append('</dl></div></aside></div>')
    out.append(f'<section aria-labelledby="h-q"><h2 id="h-q">{bi("Questions", "Questions")}</h2><ol class="qa">')
    for q in qs:
        out.append(f'<li><p class="q">{bi(q[0], q[1])}</p></li>')
    out.append('</ol></section>')
    out.append(f'<section aria-labelledby="h-src"><h2 id="h-src">{bi("Sources", "Sources")}</h2><ul class="sources">')
    out.append(f'<li>{bi("Chiffres et dates des sites : chaque valeur est sourcée sur la fiche de l’engin (numéros de source à côté de chaque ligne).", "Figures and dates from the sites: every value is sourced on the spacecraft’s fact sheet (source numbers next to each row).")}</li>')
    for u, fr, en in extra_src:
        out.append(f'<li>{bi(fr, en)} : <a href="{u}">{html.escape(u.split("/")[2])}</a></li>')
    for k, fr, en in prog:
        out.append(f'<li>{bi(PROG[k][1], PROG[k][2])} : <a href="{PROG[k][0]}">{PROG[k][0].split("/")[2]}</a></li>')
    out.append('</ul></section>')
    out.append(f'<details class="answers"><summary><h2 style="display:inline">{bi("Réponses pour l’enseignant", "Answers for the teacher")}</h2></summary><p class="answers-note note">{bi(t_fr + " : réponses", t_en + ": answers")}</p><ol class="qa">')
    for q in qs:
        out.append(f'<li><p class="q">{bi(q[0], q[1])}</p><p class="a">{bi(q[2], q[3])}</p></li>')
    out.append('</ol></details>')
    out.append('</main>')
    out.append(foot())
    open(os.path.join(OUT, slug + '.html'), 'w', encoding='utf-8').write(page('\n'.join(out)))
    return (slug, sites, t_fr, t_en, lede_fr, lede_en, level_fr, level_en, dur_fr, dur_en)

exec(open(os.path.join(HERE, 'contenu.py'), encoding='utf-8').read())

# ---------- index ----------
o = [head('Fiches pour la classe', 'Classroom sheets', 'Cinq fiches pour la classe, du collège au lycée, qui font parcourir les cinq sites : la lumière et les télescopes, les orbites, observer la Terre, explorer une planète, aller dans l’espace.',
          'Five classroom sheets, for 11 to 18 year olds, that take pupils through the five sites: light and telescopes, orbits, watching the Earth, exploring a planet, getting to space.', index=True)]
o.append('<main id="main" tabindex="-1"><div class="intro">')
o.append(f'<p class="kicker">{bi("Parcours pédagogique", "Learning path")}</p><h1>{bi("Fiches pour la classe", "Classroom sheets")}</h1>')
o.append('<p class="lede" data-l="en">Five sheets, one per theme, for French lower and upper secondary school (cycle 4, “seconde”, “enseignement scientifique”). Each one gives an objective, a path through the sites, three to five questions with answers for the teacher, and its sources. They print on A4.</p>')
o.append('<p class="lede" data-l="fr">Cinq fiches, une par thème, pour le collège (cycle 4) et le lycée (seconde, enseignement scientifique de première et de terminale). Chacune donne un objectif, un parcours dans les sites, trois à cinq questions avec leurs réponses pour l’enseignant, et ses sources. Elles s’impriment sur A4.</p>')
o.append('</div>')
o.append('<p class="draft" id="draft">' + bi('Version de travail : ces fiches n’ont pas encore été relues par un enseignant.', 'Working version: these sheets have not yet been reviewed by a teacher.') + '</p>')
o.append(f'<h2>{bi("Les cinq fiches", "The five sheets")}</h2><ul class="cards">')
for i, (slug, sites, t_fr, t_en, l_fr, l_en, lv_fr, lv_en, d_fr, d_en) in enumerate(FICHES, 1):
    dots = ''.join(f'<span class="dot {s}" aria-hidden="true"></span>' for s in sites)
    o.append(f'<li class="card"><p class="meta">{bi(f"Fiche {i} · {lv_fr} · {d_fr}", f"Sheet {i} · {lv_en} · {d_en}")}</p><h3><a href="{slug}.html" data-href="{slug}.html#{{l}}">{bi(t_fr, t_en)}</a></h3><p data-l="en">{l_en}</p><p data-l="fr">{l_fr}</p><span class="dots">{dots}</span></li>')
o.append('</ul>')
o.append(f'<h2>{bi("Et pour situer les engins dans le temps", "And to place them in time")}</h2>')
TLA = '<a href="frise.html" data-href="frise.html#{l}">'
o.append('<p>' + bi('La ' + TLA + 'frise des cinq sites</a> place tous les engins de 1957 à aujourd’hui ; plusieurs questions des fiches s’y appuient.', 'The ' + TLA + 'timeline of the five sites</a> places every spacecraft from 1957 to today; several questions in the sheets use it.') + '</p>')
o.append(f'<h2>{bi("Comment les fiches sont faites", "How the sheets are made")}</h2>')
o.append('<p data-l="en">Every figure in a sheet comes from a page of one of the sites, where it is sourced; the sheet links to that page. General physics (why the atmosphere blocks X-rays, for instance) cites its own source at the bottom of the sheet. The answers are written for the teacher and can be printed on a separate page.</p>')
o.append('<p data-l="fr">Chaque chiffre d’une fiche vient d’une page d’un des sites, où il est sourcé ; la fiche renvoie à cette page. La physique générale (pourquoi l’atmosphère arrête les rayons X, par exemple) cite sa propre source en bas de fiche. Les réponses sont écrites pour l’enseignant et peuvent s’imprimer sur une page à part.</p>')
o.append('</main>')
o.append(foot())
open(os.path.join(OUT, 'index.html'), 'w', encoding='utf-8').write(page('\n'.join(o)))
print('ok', len(FICHES))
