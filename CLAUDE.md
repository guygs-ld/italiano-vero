# Promemoria (dépôt italiano-vero) — guide pour Claude

Appli web d’apprentissage de l’italien pour Guy, francophone, niveau B1. Site statique (GitHub Pages, branche `main`),
installable sur téléphone, sans outil de compilation : on modifie directement les fichiers.
Tout ce qui est affiché est en français (sauf l’italien appris). Réponds à Guy en français.

## Règles voulues par Guy
- Pas de système de progression façon Duolingo : ni séries de jours, ni records, ni rien qui se perde. Seule exception, voulue par Guy (29/12) :
  la série de bonnes réponses aux cartes (la tasse se remplit, cinq crans) et les grains de café, à échanger dans la bottega. Une erreur vide la tasse,
  jamais les grains. Une bonne réponse rapporte des grains dans tous les exercices (`GAINS` dans `js/bottega.js`).
- Pas de traduction libre.
- Vocabulaire toujours trié par ordre alphabétique (fait automatiquement à l’affichage).
- Colonne « Singulier » : chaque mot est écrit au singulier avec son article (il, lo, la, l’), traduction française au singulier.
  Seuls les mots qui s’emploient au pluriel en italien (gli occhiali, le forbici, i soldi, i pantaloni…) gardent
  l’article pluriel : ils s’affichent alors dans la colonne « Pluriel ».
- Noms des sections de grammaire en italien.
- Français de Belgique pour l’heure : « dix heures moins quart », pas « moins le quart ». Proverbes : l’équivalent français attesté, pas un mot à mot.
- Ponctuation : pas d’espace avant `! ? : ;` en italien (« Dove abiti? »), une espace en français (« Où habites-tu ? »).
- Un QCM n’a qu’une seule bonne réponse : pas de proposition fausse qui serait juste dans une autre lecture (« siamo a casa / in casa »).
- Quatre onglets : S’entraîner (le premier, affiché à l’ouverture), Grammaire, Vocabulaire, Bottega. L’onglet Aujourd’hui et sa session du jour
  ont été retirés à la demande de Guy (28/12) : ne pas les remettre. Le mot du jour est la première affiche de S’entraîner.
- Mot du jour : 5 lettres, 5 essais, seuls les mots du vocabulaire sont acceptés ; pour l’instant sans limite
  d’un mot par jour (`WOTD_ILLIMITE` dans `js/motdujour.js`).

## Où est quoi
| Besoin | Fichier |
|---|---|
| Ajouter / corriger un mot | `js/donnees/vocabulaire.js` : une ligne `italien|français|exemple|traduction` sous `#catégorie`. Pluriel irrégulier → `PLO`, sans pluriel → `NP` |
| Illustrer un mot sur les cartes | `js/donnees/images.js` : ajouter le mot à la ligne d’un dessin existant (`dessin: mot; mot`) |
| Dessins des cartes (SVG) | `js/donnees/dessins.js` (400 Ko, ne pas le lire en entier : `grep -o "^'[^']*'"` donne les noms) |
| Questions de grammaire (S’entraîner) | `js/donnees/questions.js` |
| Fiches de grammaire (textes, exemples) | `js/donnees/grammaire.js` (`GX`, `EXS`) et la mise en page dans `js/grammaire.js` |
| Temps de la grammaire (affiches et fiches) | `js/donnees/tempi.js` (textes, verbes modèles, mots), `js/tempi.js` (paysages, ligne du temps), `css/tempi.css` (couleurs `data-te`) ; la suite de chaque fiche est dans `js/grammaire.js` (`tempo()`) |
| Conjugaisons | `js/donnees/conjugaison.js` |
| Textes de rédaction | `js/donnees/redaction.js` |
| État sauvegardé, thème, audio, onglets, haptique | `js/app.js` |
| Outils (texte, dates, icônes `ICO`) | `js/utils.js` |
| Affiches et déroulé de S’entraîner (questions, conjugaison, rédaction) | `js/entrainement.js` |
| Cadre commun des exercices, vue question, vue carte, résultat | `js/exercice.js` |
| Illustrations SVG (`ART`) | `js/illustrations.js` |
| Table de café des cartes : gestes au toucher (café, biscuits, stylo, carnet) et proverbes | `js/table.js` (dessin : `ART.table(boisson,douceur,niveau)`) |
| Place des questions : dessin, gestes au toucher (lanternes, fontaine, campanile, vélo, pigeons), heure en toutes lettres | `js/place.js` |
| Venise (pièce rare) : dessin et gestes (feu d’artifice, gondole, eau) | `js/venezia.js` |
| Plage (table des cartes, pièce rare) : rivage, glace, ballon, carte postale, sable où écrire au doigt | `js/plage.js`, eau du large dans `css/bottega.css` |
| Bottega : grains, série, articles et prix (`RAYONS`), gestes de la moka et du spritz | `js/bottega.js`, couleurs et fonds dans `css/bottega.css` |
| Mots mêlés (une grille par catégorie ; un seul niveau, le difficile, et de grandes lettres : voulu par Guy ; kiosque `ART.edicola`) | `js/motsmeles.js`, `css/motsmeles.css` : une nouvelle catégorie de vocabulaire y apparaît toute seule dès 15 mots simples |
| Mot du jour | `js/motdujour.js` |
| Révision espacée | `js/revision.js` |
| Dictée | `js/dictee.js` |
| Sauvegarde fichier | `js/sauvegarde.js` |
| Styles | `css/style.css` (général, mot du jour) et `css/exercices.css` (affiches et exercices) |
| Hors ligne | `sw.js` (à ne pas modifier pour ajouter un fichier) |

Les scripts sont de simples `<script>` chargés dans l’ordre de `index.html` et partagent leurs variables
(`S`, `WC`, `TR`, `V`, `$`, `ic`, `say`, `haptic`…). Un nouveau fichier JS : l’ajouter dans `index.html` avant
`js/demarrage.js`. Les données ne doivent rien appeler au chargement en dehors d’elles-mêmes.

## Univers visuel des exercices
Registre voulu par Guy : **sobre et adulte, pas enfantin**. Couleurs sourdes, aplats, filets fins, angles discrets ; illustrations
façon affiche de voyage ou planche botanique ; ni confettis, ni rebonds, ni boutons en relief, ni points d’exclamation dans les résultats.
Chaque exercice a son lieu et sa couleur : q portique au choix du thème, puis place italienne (vert bouteille), c façade au choix du temps, puis tableau (brique), v table de café (bois sombre ; Guy n’aimait pas les citrons),
d radio en noyer (bleu nuit), r correspondance (vieux rose), m mot du jour (ardoise), e mots mêlés : magazine de jeux et edicola (prune).
- `exoPage(x,{title,right,stage,body,back})` pose le décor : `data-x` sur `<body>` choisit les couleurs (`--top --on --pg --gb --gt`)
  et masque en-tête et onglets. `render()` et `jeu()` l’enlèvent. Version de nuit : `[data-theme=dark] [data-x=…]`.
- Affiches de S’entraîner : six, en deux colonnes égales (trois sur ordinateur), puis Mots mêlés sur toute la largeur ; sous-titre court, sur une ligne.
- Dessins des cartes : mots concrets seulement (pas « secondario »), et **pas à chaque fois** : `DESSIN_CHANCE` dans `js/exercice.js`
  laisse une carte illustrable sur quatre sans dessin (variation voulue par Guy). Le dessin est au recto **dans les deux
  sens** : Guy apprend, l’image l’aide à découvrir un mot inconnu. Nouveau dessin : cadre 32 × 32, aplats, couleurs déjà utilisées dans le fichier.
- Cartes sur téléphone : tout tient dans la fenêtre, **aucun défilement** (voulu par Guy). `#view` est fixe, la carte (`--fc`) s’adapte à la hauteur,
  la table prend le reste ; clavier ouvert, `cale()` (`js/exercice.js`) réduit l’écran à la hauteur visible. Une seule ligne en haut (retour, catégorie, sens).
- Questions : la place occupe tout l’espace libre sous les réponses (`placeCale()`), jamais derrière elles ; le résultat se pose par-dessus.
- Bouton retour du téléphone (voulu par Guy, 30/12) : il fait comme la flèche en haut à gauche, il ne ferme pas l’appli. Tout nouvel écran avec une flèche annonce sa
  profondeur par `palier(n)` (`js/app.js` ; `exoPage` le fait seul) et sa flèche s’appelle `.xb`, `#wb` ou `#bb` (voir `retour()`). Ne pas ajouter d’étape hors d’un toucher : Chrome la saute.
- Dictée : la phrase ne se lit jamais toute seule (voulu par Guy), seulement au toucher de la radio.
- Le clavier du téléphone ne s’ouvre jamais tout seul (voulu par Guy) : pour placer le curseur dans un champ, passer par `curseur(e)`, pas `e.focus()`.
  Au toucher du décor, un champ encore actif perd le curseur si le clavier est refermé (`clavier()`), sinon Android le rouvre.
- Rédaction, clavier ouvert : le texte à traduire reste visible au-dessus de la feuille (voulu par Guy). `cale()` pose `data-ecrit` sur `<body>`,
  `suitPhrase()` fait ressortir la phrase à traduire et défile jusqu’à elle.
- Temps de la grammaire (choix de Guy, 30/12, il trouvait l’onglet fade) : le même village au bord de la mer à six moments, l’image rappelle le sens du temps.
  Terminaisons en couleur, un verbe à la fois, pas de grand tableau à faire défiler ; les irréguliers viennent de `conjugaison.js`. Le bas du paysage a la couleur `--top`.
- Conjugaison : la lisibilité d’abord (Guy trouvait les fenêtres illisibles). Une ligne par personne, trois formes à écrire, terminaison en gras,
  police courante. L’aide « Comment se forme ce temps ? » est calculée pour chaque verbe par `formation(v,t)` : rien à rédiger pour un nouveau verbe.
- Nouvel article de la bottega : une ligne dans `RAYONS`, puis son dessin : table → fond dans `css/bottega.css` (`data-table`) ; place → `MOMENTS` dans
  `js/place.js` et ciel dans `css/bottega.css` (`data-place`) ; boisson → `BOIRE` (avec un groupe `.niveau`) et douceur → `MANGER` dans `js/illustrations.js`.
  Lieu entièrement différent (Venise) : une fonction dans `LIEUX` (`js/venezia.js`), avec les outils `TRAITS` de `js/place.js`, dessinée seulement à l’affichage.
  Table avec ses propres objets (plage : glace, ballon, carte postale, sable) : une fonction dans `ART.COUVERTS` (`js/plage.js`), à la place de la boisson,
  des douceurs, du carnet et du stylo. Guy veut des objets italiens simples et familiers ; il a refusé calice, raisin, codex et plume (« trop loin »),
  puis la mosaïque elle-même (30/12), devenue la plage : `normState` transforme l’ancien achat `mosaico` en `spiaggia`.
  L’eau bouge **lentement** (voulu par Guy) par `translate` / `transform` seulement : aucun redessin, à préserver.
  Pièces rares (`rare()`, 500 grains et plus : plage 600, Venise 1000) : très chères, voulu par Guy. Ne pas les brader.
  Les vignettes de la boutique utilisent les vrais dessins. Table claire : le texte posé dessus passe sur une étiquette.
- Résultat : `verdict(ok,html,presque,plus)` (plus : `gagne(n)`, les grains) ; bouton du bas toujours au même endroit : `act(id,label)`.
- Police d’affiche : Gloock (`fonts/`, licence OFL), par `var(--disp)`, pour les titres et l’italien en grand seulement
  (sa barre oblique est trop fine : passer par `barre()` pour « stanco/a »).

## Performances (à préserver)
- Onglets Vocabulaire et Grammaire : le contenu d’une section n’est créé qu’à son ouverture (événement `toggle`).
  Ne pas tout construire d’avance.
- Recherche du vocabulaire : index préparé une fois (`vocabIndex`) et saisie différée de 150 ms.
- `js/donnees/dessins.js` n’est pas dans les `<script>` de `index.html` : il est chargé par `dessinsCharge()` à l’ouverture des cartes,
  jamais au démarrage (S’entraîner est l’écran d’ouverture).
- Les listes dérivées sont mises en cache (`allWords`, `wotdList`, `wotdOk`, `GRAM`) : si on ajoute des mots
  pendant l’exécution, remettre ces caches à `null`.
- `sw.js` sert les fichiers depuis le téléphone ; seule la page est vérifiée sur le réseau.

## Publier une modification
1. `python3 outils/version.py` : nouveau numéro de version et `?v=` des fichiers (sinon les téléphones gardent l’ancienne version).
2. `python3 outils/verifier.py` : données + test complet dans un navigateur (`--captures` pour des captures dans `/tmp`).
3. Commit en français, puis push sur `main`.

L’appli s’ouvre sans serveur (`file://…/index.html`) pour les tests ; le mode hors ligne ne se teste qu’en HTTP
(`python3 -m http.server`).
