# Crédits et licences

Registre de tout ce que la page affiche. Même règle que pour les trois sites : chaque élément qui ne vient pas de la page elle-même est listé avec sa source, sa licence et son statut. Version lisible par une machine : [data/credits.json](data/credits.json).

Relu le 2026-12-10 (parcours pédagogique ajouté ; page d'accueil relue le 2026-11-25). Statut **ok** : licence vérifiée sur la page citée.

## Éléments extérieurs

| Élément | Auteur | Licence | Statut | Source | Transformations |
|---|---|---|---|---|---|
| Police Archivo | Omnibus-Type | [SIL Open Font License 1.1](https://openfontlicense.org/) | ok | [Google Fonts](https://fonts.google.com/specimen/Archivo) | aucune (chargée depuis Google Fonts) |
| Police IBM Plex Mono | IBM | [SIL Open Font License 1.1](https://openfontlicense.org/) | ok | [Google Fonts](https://fonts.google.com/specimen/IBM+Plex+Mono) | aucune (chargée depuis Google Fonts) |

## Éléments faits pour la page

Couverts par la licence Apache 2.0 du dépôt. Ce sont des dessins vectoriels (SVG) écrits à la main dans `index.html` ; aucun n'est tiré d'une photo, d'une maquette 3D ou d'une image d'agence.

| Élément | Ce qu'il montre | Approximation |
|---|---|---|
| Illustration « Observatoires en orbite » | un miroir segmenté hexagonal sur un pare-soleil, évoquant le télescope Webb | schéma, sans échelle ni nombre réel de segments |
| Illustration « Explorateurs du Système solaire » | le Soleil, des orbites de planètes et une sonde en orbite autour de Mars | schéma, sans échelle ni positions réelles |
| Illustration « Observateurs de la Terre » | la Terre, deux orbites inclinées et un satellite | schéma : continents stylisés, orbites sans échelle |
| Illustration « Lanceurs » | une fusée à deux propulseurs d'appoint sur son pas de tir | schéma, ne représente aucun lanceur précis |
| Illustration « Vols habités » | une station à panneaux solaires et un vaisseau amarré | schéma, sans échelle ; ne représente aucune station précise |
| Icône `favicon.svg` et logo de l'en-tête | cinq points aux couleurs de surlignage des cinq sites | — |

## Parcours pédagogique (`parcours/`)

Aucune image ni média extérieur : seulement du texte, des dessins CSS et SVG et les données de la frise.

| Élément | Origine | Licence |
|---|---|---|
| Frise (`data/timeline.json`) | dates, noms et agences tirés des registres des cinq sites ; chaque date garde la source citée par le site (titre, éditeur, adresse), affichée dans le tableau de la frise | faits sourcés ; mise en forme sous Apache 2.0 |
| Drapeaux de la frise (`parcours/flags.js`) | dessins SVG simplifiés faits pour ce dépôt d'après les drapeaux nationaux et le drapeau européen (l'ESA et EUMETSAT portent le drapeau européen ; URSS ou Russie selon les dates, bascule au 26 décembre 1991) | drapeaux : domaine public ; dessins sous Apache 2.0 |
| Repère « Spoutnik 1, 4 octobre 1957 » | [NASA NSSDCA, Sputnik 1 (1957-001B)](https://nssdc.gsfc.nasa.gov/nmc/spacecraft/display.action?id=1957-001B) | fait cité avec sa source |
| Fiches pour la classe | textes écrits pour ce dépôt ; chiffres repris des fiches des sites, qui les sourcent ; physique générale sourcée en bas de chaque fiche ([NASA, Imagine the Universe!](https://imagine.gsfc.nasa.gov/science/toolbox/emspectrum_observatories1.html)) | Apache 2.0 |
| Intitulés des programmes scolaires | cités (titres de thèmes seulement) avec un lien vers le texte officiel ou sa copie : [Éduscol, cycle 4](https://eduscol.education.gouv.fr/4362/enseigner-au-cycle-4), [seconde, physique-chimie](https://cache.media.education.gouv.fr/file/SP1-MEN-22-1-2019/98/9/spe634_annexe_1062989.pdf), [première, enseignement scientifique](https://www.snes.edu/wp-content/uploads/ens_sci_com_annexe_1eg_bo.pdf), [terminale, enseignement scientifique](https://www.education.gouv.fr/sites/default/files/ensel807_annexe.pdf) | courte citation |

Les noms des sites, leurs descriptions et les nombres de missions résument les trois sites eux-mêmes ; leurs propres registres de crédits sont dans leurs dépôts : [Observatories](https://github.com/Rolgim/Observatories/blob/main/LICENSES.md), [SolarExplorers](https://github.com/Rolgim/SolarExplorers/blob/main/CREDITS.md), [EarthObservers](https://github.com/Rolgim/EarthObservers/blob/main/CREDITS.md).
