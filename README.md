# Promemoria – appli d'italien (PWA, sans traduction)

Petit site installable sur téléphone, hébergé sur GitHub Pages. Il marche hors ligne après une première ouverture.
Aucune clé, aucun serveur : ce sont de simples fichiers.

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html` | La page : en-tête, 4 onglets (S'entraîner, Grammaire, Vocabulaire, Bottega), numéro de version |
| `css/style.css` | Mise en forme générale (thème clair et sombre) |
| `css/exercices.css` | Affiches et décors des exercices |
| `fonts/gloock.woff2` | Police des titres d'exercices (Gloock, licence OFL jointe) |
| `js/utils.js` | Outils communs : texte, dates, icônes |
| `js/app.js` | Cœur : progression enregistrée, thème, audio, favoris, onglets, mises à jour |
| `js/grammaire.js` | Onglet Grammaire |
| `js/vocabulaire.js` | Onglet Vocabulaire, pluriels automatiques, cartes |
| `js/entrainement.js` | Onglet S'entraîner : affiches, questions, conjugaison, rédaction |
| `js/exercice.js` | Cadre commun des exercices (décor, question, carte, résultat) |
| `js/illustrations.js` | Illustrations des exercices dessinées en SVG |
| `js/table.js` | Table de café des cartes : objets qui s'animent au toucher, proverbes du carnet |
| `js/donnees/images.js`, `js/donnees/dessins.js` | Mots illustrés sur les cartes, et leurs dessins (dessins maison et Fluent Emoji recolorés, licence MIT jointe) |
| `js/revision.js` | Révision espacée des mots |
| `js/plage.js` | La plage, table des cartes (pièce rare) : mer, glace, ballon, carte postale, sable où écrire |
| `js/tempi.js` | Les temps de la grammaire : paysages, affiches et fiches illustrées (styles : `css/tempi.css`, textes : `js/donnees/tempi.js`) |
| `js/motsmeles.js` | Mots mêlés : fabrication des grilles, jeu et dessins (styles : `css/motsmeles.css`) |
| `js/bottega.js` | Bottega : grains de café, série des cartes, articles et boutique (styles : `css/bottega.css`) |
| `js/place.js` | Place italienne des questions : objets qui s'animent au toucher, heure en toutes lettres |
| `js/venezia.js` | Venise au crépuscule, pièce rare de la bottega |
| `js/dictee.js` | Dictée |
| `js/motdujour.js` | Mot du jour (5 lettres, 5 essais) |
| `js/sauvegarde.js` | Télécharger et restaurer la progression |
| `js/demarrage.js` | Lance l'appli (chargé en dernier) |
| `js/donnees/*.js` | Contenu seul : questions, vocabulaire (une ligne par mot), conjugaisons, fiches de grammaire, textes de rédaction |
| `manifest.webmanifest` | Nom, couleurs et icônes pour l'installation |
| `sw.js` | Ouverture instantanée et hors ligne : fichiers servis depuis le téléphone, seule la page vérifie le réseau |
| `outils/version.py` | Nouveau numéro de version (à lancer avant chaque publication) |
| `outils/verifier.py` | Vérification des données et test complet dans un navigateur |
| `CLAUDE.md` | Guide du code pour Claude |
| `icon-*.png`, `apple-touch-icon.png` | Icônes |

Les fichiers `js/` sont chargés dans l'ordre de `index.html` et partagent les mêmes variables.
Un nouveau fichier s'ajoute seulement dans `index.html` ; `outils/version.py` lui donne son numéro de version.

## Règles de l'appli

- Pas de fonction de traduction libre (volontairement supprimée).
- Dans l'onglet Vocabulaire, les mots de chaque catégorie sont **toujours rangés par ordre alphabétique**
  (sans tenir compte de l'article ni des accents). Le tri est fait automatiquement : un nouveau mot ajouté
  n'importe où dans les données est classé tout seul.
- **Pas de système de progression façon Duolingo** : ni points, ni séries de jours, ni records. Exercices illimités ; tout en français, niveau B1.

## Fonctions

- **Révision espacée** : un mot réussi revient après 1, 3, 7, 21, 60 puis 120 jours ; un mot raté revient le jour même.
  Les cartes de vocabulaire l'alimentent ; choisir « À réviser aujourd'hui » dans les cartes.
- **Dictée** : écouter une phrase (vitesse normale ou lente), l'écrire, correction mot à mot (vert juste, jaune accent, rouge faux).
- **Mot du jour** : un mot de 5 lettres tiré du vocabulaire ; pour l'instant sans limite (« Mot suivant » après chaque partie, réglage `WOTD_ILLIMITE` dans `js/motdujour.js`) ; vert, jaune, gris ; les lettres vertes restent en place.
- Mot du jour : seuls les mots de 5 lettres du vocabulaire sont acceptés comme essais ; barre d'onglets masquée pendant le jeu ; retour haptique (vibration sur Android, iPhone sous iOS 18 ou plus).
- **Sauvegarde** (bouton en haut à gauche) : télécharger un fichier de sauvegarde et le restaurer plus tard.
- Grammaire (fiches, verbes irréguliers), vocabulaire (favoris ⭐, recherche), S'entraîner (mot du jour, questions, conjugaison, cartes, dictée, rédaction FR → IT), écoute 🔊 (synthèse vocale du navigateur).

## Installer sur le téléphone

Ouvre l'adresse GitHub Pages du dépôt une première fois avec internet.

- **iPhone (Safari)** : Partager → **Sur l'écran d'accueil**.
- **Android (Chrome)** : menu ⋮ → **Installer l'application**.

## Mises à jour

Chaque version porte un numéro dans `index.html` (`const APP_BUILD="AAAA-MM-JJ.N"`). L'appli compare ce numéro avec
celui du dépôt à l'ouverture, au retour au premier plan et toutes les 15 minutes ; s'il a changé, une barre
« Une mise à jour est disponible » avec le bouton **Mettre à jour** apparaît.
Les modifications sont demandées à Claude dans la discussion, qui les envoie directement sur la branche `main`
(en changeant `APP_BUILD`) : GitHub Pages republie en une à deux minutes.

## Test sur ordinateur

Ouvrir `index.html` directement fonctionne pour l'appli, mais pas pour l'installation ni le mode hors ligne
(il faut une adresse `https://` ou `http://localhost`).
