# Promemoria – appli d'italien (PWA, sans traduction)

Petit site installable sur téléphone, hébergé sur GitHub Pages. Il marche hors ligne après une première ouverture.
Aucune clé, aucun serveur : ce sont de simples fichiers.

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html` | L'appli complète : 3 onglets (Grammaire, Vocabulaire, S'entraîner) |
| `manifest.webmanifest` | Nom, couleurs et icônes pour l'installation |
| `sw.js` | Mode hors ligne (réseau d'abord, cache en secours) |
| `icon-*.png`, `apple-touch-icon.png` | Icônes |

## Règles de l'appli

- Pas de fonction de traduction libre (volontairement supprimée).
- Dans l'onglet Vocabulaire, les mots de chaque catégorie sont **toujours rangés par ordre alphabétique**
  (sans tenir compte de l'article ni des accents). Le tri est fait automatiquement : un nouveau mot ajouté
  n'importe où dans les données est classé tout seul.
- Fonctions : grammaire (recherche, favoris ⭐, fiches de verbes irréguliers, prépositions articulées), vocabulaire (favoris, mots à revoir), S'entraîner (questions, conjugaison, cartes, rédaction FR → IT), écoute 🔊 (synthèse vocale du navigateur).
- Pas de points ni de records ; exercices illimités ; tout en français, niveau B1.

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
