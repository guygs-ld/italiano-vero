#!/usr/bin/env python3
"""Vérification rapide de l'appli, à lancer avant chaque publication.

Contrôle :
- les données de vocabulaire (format, doublons, traductions manquantes, pluriels douteux) ;
- l'appli dans un navigateur (Playwright, écran de téléphone) : aucune erreur JavaScript,
  chaque onglet et chaque section s'ouvre, session du jour, dictée, mot du jour, cartes.

Usage : python3 outils/verifier.py            (sort avec le code 1 en cas de problème)
        python3 outils/verifier.py --captures (enregistre aussi des captures dans /tmp/promemoria-*.png)
"""
import pathlib, re, sys

racine = pathlib.Path(__file__).resolve().parent.parent
problemes = []

# ---------- 1. Données de vocabulaire ----------
src = (racine / 'js/donnees/vocabulaire.js').read_text(encoding='utf-8')
bloc = src[src.index('`') + 1: src.rindex('`')]
# Mots qui s'emploient au pluriel en italien : seuls autorisés avec i / gli / le dans la colonne Singulier.
PLURIEL_OK = {'le scale', 'le strisce pedonali', 'i frutti di mare', 'le ferie', 'i baffi', 'i jeans', 'le mutande',
              'gli occhiali', 'i pantaloni', 'gli scacchi', 'i contanti', 'i saldi', 'i soldi', 'le forbici', 'le cuffie', 'i social'}
vus, cat, n = {}, None, 0
for i, l in enumerate(bloc.split('\n'), 1):
    if not l:
        continue
    p = l.split('|')
    if l.startswith('#'):
        if len(p) != 4:
            problemes.append(f'vocabulaire, ligne {i} : catégorie mal formée « {l} »')
        cat = p[0][1:]
        continue
    if len(p) != 4 or not all(x.strip() for x in p):
        problemes.append(f'vocabulaire, ligne {i} ({cat}) : il faut 4 champs remplis « {l} »')
    if p[0] in vus:
        problemes.append(f'vocabulaire : « {p[0]} » en double ({vus[p[0]]} et {cat})')
    vus[p[0]] = cat
    n += 1
    if p[0].startswith(('i ', 'gli ', 'le ')) and p[0] not in PLURIEL_OK:
        problemes.append(f'vocabulaire, ligne {i} : « {p[0]} » doit être écrit au singulier (ou ajouté à PLURIEL_OK s’il ne s’emploie qu’au pluriel)')
    if "'" in l:
        problemes.append(f'vocabulaire, ligne {i} : apostrophe droite, utiliser ’ « {l} »')
print(f'Vocabulaire : {n} mots, {bloc.count(chr(10) + "#") + 1} catégories')

# ---------- 2. L'appli dans un navigateur ----------
try:
    from playwright.sync_api import sync_playwright
except ImportError:
    print('Playwright absent : test navigateur ignoré.')
    sync_playwright = None

if sync_playwright:
    captures = '--captures' in sys.argv
    with sync_playwright() as pw:
        nav = pw.chromium.launch()
        page = nav.new_page(viewport={'width': 390, 'height': 844})
        erreurs = []
        page.on('pageerror', lambda e: erreurs.append(str(e)))
        page.on('console', lambda m: m.type == 'error' and erreurs.append(m.text))
        page.goto((racine / 'index.html').as_uri())
        page.wait_for_timeout(400)

        def ouvrir_tout():
            for _ in range(3):
                page.evaluate('document.querySelectorAll("#view details").forEach(d=>d.open=true)')
                page.wait_for_timeout(150)

        def onglet(t):
            page.click(f'#tabs button[data-t={t}]')
            page.wait_for_timeout(150)
            if captures:
                page.screenshot(path=f'/tmp/promemoria-{t}.png')

        onglet('gram'); ouvrir_tout()
        onglet('vocab'); ouvrir_tout()
        texte = page.inner_text('#view')
        for mauvais in ['undefined', 'null', 'NaN', '[object']:
            if mauvais in texte:
                problemes.append(f'onglet Vocabulaire : « {mauvais} » affiché')
        page.fill('#sr', 'cas'); page.wait_for_timeout(300)
        onglet('quiz')
        for s in page.eval_on_selector_all('.seg button', 'b=>b.map(x=>x.dataset.s)'):
            page.click(f'.seg button[data-s={s}]'); page.wait_for_timeout(120)
        onglet('today')
        page.click('#ss'); page.wait_for_timeout(150)
        page.click('#sq'); page.wait_for_timeout(100)
        page.click('#wo'); page.wait_for_timeout(150)
        mot = page.evaluate('S.wotd.w')
        for c in mot:
            page.keyboard.press(c)
        page.keyboard.press('Enter'); page.wait_for_timeout(2200)
        if not page.evaluate('wotdWon(S.wotd)'):
            problemes.append('mot du jour : le bon mot n’est pas reconnu')
        if captures:
            page.screenshot(path='/tmp/promemoria-motdujour.png')
        stats = page.evaluate('({mots:allWords().length,motsJeu:wotdList().length,essais:wotdOk().size})')
        print(f'Appli : {stats["mots"]} mots chargés, {stats["motsJeu"]} mots possibles pour le mot du jour')
        problemes += [f'erreur JavaScript : {e}' for e in erreurs]
        nav.close()

# ---------- 3. Poids ----------
total = sum(f.stat().st_size for f in list(racine.glob('js/**/*.js')) + list(racine.glob('css/*.css')) + [racine / 'index.html'])
print(f'Poids (HTML + CSS + JS) : {total // 1024} Ko')

if problemes:
    print('\nProblèmes :')
    for p in problemes:
        print(' -', p)
    sys.exit(1)
print('Tout est bon.')
