# Parliamo – appli d'italien installable (sans traduction)

Petit site installable sur téléphone (PWA). Il marche hors ligne une fois ouvert une première fois.
Aucune clé, aucun serveur : ce sont de simples fichiers.

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | L'appli complète (fiches, grammaire, vocabulaire, exercices) |
| `manifest.webmanifest` | Nom, couleurs et icônes pour l'installation |
| `sw.js` | Mode hors ligne et mises à jour automatiques |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` | Icônes |
| `.nojekyll` | Dit à GitHub de servir les fichiers tels quels |

## 1. Mettre le site en ligne avec GitHub Pages (gratuit, sans ligne de commande)

1. Crée un compte sur https://github.com si tu n'en as pas.
2. Clique sur **New repository** (le « + » en haut à droite).
   - Nom : `parliamo` (par exemple)
   - Visibilité : **Public** (GitHub Pages gratuit l'exige pour les comptes gratuits)
   - Clique sur **Create repository**.
3. Sur la page du dépôt, clique sur **uploading an existing file**.
4. Dézippe `parliamo-pwa.zip` sur ton ordinateur, puis glisse **tous les fichiers du dossier** dans la page
   (y compris `.nojekyll` s'il est visible ; s'il est masqué, ce n'est pas grave, l'appli marchera quand même).
   Les fichiers doivent être à la racine du dépôt, pas dans un sous-dossier.
5. Clique sur **Commit changes**.
6. Va dans **Settings → Pages**.
   - Source : **Deploy from a branch**
   - Branch : **main**, dossier **/ (root)** → **Save**.
7. Attends une à deux minutes. L'adresse apparaît en haut de la page Pages :
   `https://TON-NOM.github.io/parliamo/`

## 2. Installer l'appli sur le téléphone

Ouvre l'adresse ci-dessus **une première fois avec internet**.

- **iPhone (Safari obligatoire)** : bouton Partager → **Sur l'écran d'accueil** → Ajouter.
- **Android (Chrome)** : menu ⋮ → **Installer l'application** (ou « Ajouter à l'écran d'accueil »).

L'icône « P » apparaît sur l'écran d'accueil. L'appli s'ouvre en plein écran, sans barre de navigateur,
et marche ensuite sans connexion.

## 3. Mises à jour automatiques

L'appli installée vérifie à chaque ouverture (avec internet) s'il existe une version plus récente sur GitHub
et la télécharge toute seule. **Il n'y a plus de numéro de version à changer ni de réinstallation à faire.**
Sans internet, elle s'ouvre avec la dernière version enregistrée.

Pour publier une nouvelle version, il suffit que `index.html` soit mis à jour dans le dépôt GitHub.
Trois façons de le faire, de la plus simple à la plus manuelle :

1. **Claude Code (appli Mac)** : clone le dépôt sur ton ordinateur (`git clone`), ouvre le dossier dans Claude Code
   et demande par exemple « ajoute 50 mots de vocabulaire, puis publie ». Claude Code modifie `index.html`
   et fait le `git push` ; GitHub Pages republie en une à deux minutes, et le téléphone suit.
2. **Connecteur GitHub dans Claude** (si ton compte en propose un dans Paramètres → Connecteurs) :
   Claude peut alors envoyer les fichiers directement depuis la discussion.
3. **À la main** : sur la page du dépôt, **Add file → Upload files**, glisse le nouvel `index.html` (même nom,
   il remplace l'ancien) → **Commit changes**.

## À savoir

- **Sauvegarde** : l'appli ne garde presque rien sur le téléphone (pas de compte, pas de score). Tu ne perds donc rien en la réinstallant.
- **Traduction libre** : volontairement absente de ce paquet (elle demande Claude). La recherche dans l'onglet Vocabulaire
  (mot en italien ou en français) fonctionne, elle, hors ligne.
- **Polices** : l'appli utilise la police du système, pour rester 100 % hors ligne.
- **Test sur ordinateur** : ouvrir `index.html` directement marche pour l'appli, mais pas pour l'installation ni le mode hors ligne
  (le navigateur exige une adresse `https://` ou `http://localhost`).
