#!/usr/bin/env python3
"""Nouvelle version de l'appli : à lancer avant chaque publication.

- APP_BUILD devient AAAA-MM-JJ.N (N repart à 1 chaque jour) : l'appli affiche « Mise à jour disponible ».
- Chaque fichier CSS/JS de index.html est appelé avec ?v=<version> : les téléphones téléchargent
  les fichiers modifiés une seule fois, puis les gardent en mémoire (voir sw.js).

Usage : python3 outils/version.py
"""
import datetime, pathlib, re

racine = pathlib.Path(__file__).resolve().parent.parent
index = racine / 'index.html'
html = index.read_text(encoding='utf-8')
jour = datetime.date.today().isoformat()
ancien = re.search(r'APP_BUILD="([^"]+)"', html).group(1)
n = int(ancien.split('.')[-1]) + 1 if ancien.startswith(jour + '.') else 1
version = f'{jour}.{n}'
html = html.replace(f'APP_BUILD="{ancien}"', f'APP_BUILD="{version}"')
html = re.sub(r'((?:src|href)="(?:css|js)/[^"?]+\.(?:css|js))(?:\?v=[^"]*)?"', rf'\1?v={version}"', html)
index.write_text(html, encoding='utf-8')
print(f'{ancien} → {version}')
