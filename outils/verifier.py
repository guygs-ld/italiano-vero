#!/usr/bin/env python3
"""Vérification rapide de l'appli, à lancer avant chaque publication.

Contrôle :
- les données de vocabulaire (format, doublons, traductions manquantes, pluriels douteux) ;
- l'appli dans un navigateur (Playwright, écran de téléphone) : aucune erreur JavaScript,
  chaque onglet et chaque section s'ouvre, chaque exercice est joué (bonne et mauvaise réponse),
  mot du jour joué depuis son affiche.

Usage : python3 outils/verifier.py            (sort avec le code 1 en cas de problème)
        python3 outils/verifier.py --captures (enregistre aussi des captures dans /tmp/promemoria-*.png)
"""
import pathlib, re, sys

racine = pathlib.Path(__file__).resolve().parent.parent

# Conjugaison régulière d’un verbe modèle, pour relire les fiches des temps (js/donnees/tempi.js).
def modele(temps, inf):
    r, g = inf[:-3], inf[-3:]
    isc = inf == 'finire'
    pres = {'are': 'o i a iamo ate ano', 'ere': 'o i e iamo ete ono', 'ire': 'isco isci isce iamo ite iscono' if isc else 'o i e iamo ite ono'}[g].split()
    if temps == 'Presente':
        return [r + x for x in pres]
    if temps == 'Imperfetto':
        return [inf[:-2] + x for x in 'vo vi va vamo vate vano'.split()]
    if temps == 'Futuro semplice':
        return [r + {'are': 'er', 'ere': 'er', 'ire': 'ir'}[g] + x for x in 'ò ai à emo ete anno'.split()]
    if temps == 'Passato prossimo':
        pp = r + {'are': 'at', 'ere': 'ut', 'ire': 'it'}[g]
        if inf == 'andare':
            return [f'{a} {pp}{f}' for a, f in zip('sono sei è siamo siete sono'.split(), ['o/a'] * 3 + ['i/e'] * 3)]
        return [f'{a} {pp}o' for a in 'ho hai ha abbiamo avete hanno'.split()]
    if temps == 'Gerundio':
        return [f'{a} {r}{"ando" if g == "are" else "endo"}' for a in 'sto stai sta stiamo state stanno'.split()]
    tu = r + ('a' if g == 'are' else 'isci' if isc else 'i')
    lei = r + ('i' if g == 'are' else 'isca' if isc else 'a')
    return [tu, lei, f'non {inf}', f'non {lei}']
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
    if len(p) == 4 and re.search(r' [!?:;»]|« ', p[0] + ' ' + p[2]):
        problemes.append(f'vocabulaire, ligne {i} : en italien, pas d’espace avant ! ? : ; « {p[0]} | {p[2]} »')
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

        # L’appli s’ouvre sur S’entraîner, premier des trois onglets.
        if page.eval_on_selector_all('#tabs button', 'b=>b.map(x=>x.dataset.t+":"+x.ariaSelected).join()') != 'quiz:true,gram:false,vocab:false,bottega:false' or not page.locator('.hub').count():
            problemes.append('onglets : S’entraîner doit être le premier et s’ouvrir au démarrage')
        if page.evaluate("typeof DESSINS!=='undefined'"):
            problemes.append('démarrage : dessins.js (400 Ko) ne doit être chargé qu’à l’ouverture des cartes')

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
        # ---- Les temps : chaque affiche ouvre sa fiche, chaque verbe s’affiche, et les formes sont celles de conjugaison.js ----
        page.set_viewport_size({'width': 360, 'height': 640})
        if page.locator('.te-hub .te-aff').count() != 6:
            problemes.append('grammaire : six affiches de temps attendues')
        for i in range(6):
            page.evaluate('scrollTo(0,140)'); page.evaluate('i=>document.querySelectorAll(".te-hub .te-aff")[i].click()', i)
            nom = page.inner_text('.te-tit h2')
            for bloc in range(page.locator('.te-v').count()):
                for v in range(page.locator('.te-v').nth(bloc).locator('.te-ch button').count()):
                    page.evaluate('([b,v])=>document.querySelectorAll(".te-v")[b].querySelectorAll(".te-ch button")[v].click()', [bloc, v])
                    faux = page.evaluate('''b=>{const d=document.querySelectorAll(".te-v")[b],inf=d.querySelector("[aria-pressed=true]").textContent,t={Presente:"pres","Passato prossimo":"pc",Imperfetto:"imp","Futuro semplice":"fut"}[document.querySelector(".te-tit h2").textContent],
                      f=[...d.querySelectorAll(".te-cj span")].map(e=>e.textContent),v=CJ.find(x=>x.inf===inf),r=[];
                      if(t&&v&&cjForms(v,t).map(c=>c.show).join()!==f.join())r.push(inf+" : "+f.join());
                      if([...d.querySelectorAll(".te-cj span")].some(e=>e.offsetHeight>40))r.push(inf+" : une forme passe à la ligne");
                      return r}''', bloc)
                    problemes += [f'grammaire, {nom} : {x}' for x in faux]
                    # Verbes modèles : formes recalculées ici, à part, à partir de l’infinitif.
                    if bloc == 0:
                        inf = page.inner_text('.te-v .te-ch [aria-pressed=true]'); lu = page.locator('.te-v').first.locator('.te-cj span').all_inner_texts()
                        if lu != modele(nom, inf):
                            problemes.append(f'grammaire, {nom} : {inf} → {lu}, attendu {modele(nom, inf)}')
            texte = page.inner_text('#view')
            problemes += [f'grammaire, {nom} : « {m} » affiché' for m in ['undefined', 'null', 'NaN', '[object'] if m in texte]
            if page.evaluate('document.documentElement.scrollWidth>innerWidth'):
                problemes.append(f'grammaire, {nom} : la page déborde en largeur')
            if not page.is_visible('nav'):
                problemes.append(f'grammaire, {nom} : la barre d’onglets doit rester visible')
            if captures:
                page.screenshot(path=f'/tmp/promemoria-tempo-{i}.png', full_page=True)
            page.click('#bq'); page.wait_for_timeout(60)
            if page.evaluate('scrollY!==140||!!document.body.dataset.te||!!document.body.dataset.x||!document.querySelector(".te-hub")'):
                problemes.append(f'grammaire, {nom} : le retour doit ramener à la liste, au même endroit')
        page.set_viewport_size({'width': 390, 'height': 844})
        onglet('vocab'); ouvrir_tout()
        texte = page.inner_text('#view')
        for mauvais in ['undefined', 'null', 'NaN', '[object']:
            if mauvais in texte:
                problemes.append(f'onglet Vocabulaire : « {mauvais} » affiché')
        page.fill('#sr', 'cas'); page.wait_for_timeout(300)
        # ---- Exercices : chacun est joué une fois avec une bonne réponse et une fois avec une mauvaise ----
        def attendu(quoi, cond):
            if not cond:
                problemes.append(f'exercice : {quoi}')

        def capture(nom):
            page.wait_for_timeout(700 if captures else 60)
            if captures:
                page.screenshot(path=f'/tmp/promemoria-{nom}.png')
            texte = page.inner_text('#view')
            for mauvais in ['undefined', 'null', 'NaN', '[object']:
                attendu(f'« {mauvais} » affiché ({nom})', mauvais not in texte)
            attendu(f'débordement horizontal ({nom})', page.evaluate('document.documentElement.scrollWidth<=innerWidth'))

        def ouvrir(x):
            page.evaluate("selectTab('quiz')")
            page.click(f'.aff[data-x={x}]')
            attendu(f'décor « {x} » absent', page.evaluate('document.body.dataset.x') == x)

        def verdict(ok, quoi):
            attendu(f'{quoi} : résultat {"juste" if ok else "faux"} attendu', page.locator('.vd.ok' if ok else '.vd.ko').count() == 1)

        onglet('quiz')
        attendu('il manque une affiche', page.locator('.aff').count() == 7)
        ouvrir('q'); capture('questions-themes')
        for theme in page.eval_on_selector_all('[data-c]', 'b=>b.map(x=>x.dataset.c)'):
            for fmt in ['qcm', 'write']:
                page.evaluate("(a)=>{QM=a[1];cat=a[0];startQuiz()}", [theme, fmt])
                for bon in [True, False]:
                    q = page.evaluate('(()=>{const q=G.qs[G.n];return {w:q.w,a:q.a,r:q.ans||q.o[q.a]}})()')
                    if q['w']:
                        page.fill('#wa', q['r'] if bon else 'zzz'); page.keyboard.press('Enter')
                    else:
                        page.click(f'.opt[data-k="{q["a"] if bon else (q["a"] + 1) % 3}"]')
                    verdict(bon, f'question {theme} {fmt}')
                    attendu(f'la bonne réponse ne s’affiche pas dans la phrase ({theme})', page.inner_text('#gp') == q['r'])
                    if theme == 'mix' and not bon:
                        capture(f'question-{fmt}')
                    page.click('#nx')
        # La place : chaque objet s’anime sans erreur, sans toucher à la réponse en cours ; le décor reste sous les réponses.
        page.evaluate("QM='write';cat='prep';startQuiz()"); page.fill('#wa', 'zz')
        for objet, effet in [('lanternes', "PLACE.lum&&o.querySelector('.feu').getAttribute('opacity')==='1'"), ('campanile', "PLACE.h!==null&&document.querySelector('.eit').textContent.length>5"),
                             ('fontaine', 'true'), ('velo', 'true'), ('pigeons', "o.querySelector('.pig').getAnimations().length===0")]:
            page.evaluate(f"document.querySelector('[data-o={objet}] > rect[fill-opacity=\"0\"]').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))")
            attendu(f'« {objet} » ne s’anime pas', page.evaluate("document.querySelector('.place').getAnimations({subtree:true}).length>0"))
            page.wait_for_function("!document.querySelector('.obj[data-bouge]')", timeout=15000)
            attendu(f'« {objet} » : état final inattendu', page.evaluate(f"(()=>{{const o=document.querySelector('[data-o={objet}]');return !!({effet})}})()"))
        attendu('la place a changé la réponse en cours', page.input_value('#wa') == 'zz' and page.locator('.vd').count() == 0)
        page.evaluate('ask()')
        attendu('les lanternes doivent rester allumées à la question suivante', page.evaluate("document.querySelector('.feu').getAttribute('opacity')") == '1')
        attendu('heure en toutes lettres incorrecte', page.evaluate("[780,570,645,0,1435].map(m=>heures(m)[0].join(' ')).join('|')")
                == 'È l’una. Il est une heure.|Sono le nove e mezza. Il est neuf heures et demie.|Sono le undici meno un quarto. Il est onze heures moins quart.|È mezzanotte. Il est minuit.|Sono le dodici meno cinque. Il est minuit moins cinq.')
        for souci in page.evaluate("""(()=>{const r=[];for(let m=0;m<1440;m+=5){const h=heures(m);if(new Set(h.map(x=>x[0])).size<h.length||h.some(x=>/undefined|NaN|moins le quart/.test(x.join())))r.push(m+' '+h.join(' '))}return r})()"""):
            problemes.append(f'heure en toutes lettres : {souci}')
        for larg, haut in [(320, 568), (360, 640), (375, 547), (390, 844), (1180, 800)]:
            page.set_viewport_size({'width': larg, 'height': haut})
            for fmt in ['qcm', 'write']:
                page.evaluate("(m)=>{QM=m;cat='passato';startQuiz()}", fmt)
                attendu(f'la place passe derrière les réponses ({larg}×{haut}, {fmt})', page.evaluate("(()=>{const s=document.querySelector('.place');return s.style.visibility==='hidden'||s.getBoundingClientRect().top>=Math.max(...[...document.querySelectorAll('.opts,.ig')].map(e=>e.getBoundingClientRect().bottom))})()"))
                attendu(f'question {larg}×{haut} : l’écran défile avant la réponse', page.evaluate('document.documentElement.scrollHeight<=innerHeight'))
        page.set_viewport_size({'width': 390, 'height': 844})
        ouvrir('c'); capture('conjugaison-temps')
        page.click('[data-cj=all]')
        for bon in [True, False]:
            formes = page.evaluate("""(()=>{const d=document.querySelector('.verbe').dataset,f=cjForms(CJ.find(v=>v.inf===d.inf),d.t);
              return [...document.querySelectorAll('.cjc input')].map(i=>f[+i.dataset.i].ok[0])})()""")
            attendu('trois formes à compléter', len(formes) == 3)
            for i, forme in enumerate(formes):
                page.locator('.cjc input').nth(i).fill(forme if bon else 'zzz')
            page.click('#cv'); verdict(bon, 'conjugaison')
            attendu('lignes mal corrigées', page.locator('.lg.ok' if bon else '.lg.ko').count() == len(formes))
            attendu('l’aide doit s’ouvrir après une erreur', page.evaluate("document.querySelector('.aide').open") == (not bon))
            capture('conjugaison'); page.click('#cv')
        # Toutes les formes tiennent sur une ligne du tableau, et l’aide existe pour chaque verbe et chaque temps.
        for souci in page.evaluate("""(()=>{const r=[];CJ.forEach(v=>Object.keys(CJT).forEach(t=>{const a=formation(v,t).join(' ');if(!a||/undefined|NaN|null/.test(a))r.push('aide : '+v.inf+' '+t);
          document.querySelectorAll('.cjc').forEach((c,i)=>{c.innerHTML=forme(v,t,i);const e=c.firstChild;if(e.offsetHeight>36||e.scrollWidth>c.clientWidth)r.push('forme trop longue : '+e.textContent)})}));return r})()"""):
            problemes.append(f'conjugaison, {souci}')
        # Dessins des cartes : chaque mot illustré existe, une seule fois, et son dessin aussi.
        ouvrir('v'); page.wait_for_function("typeof DESSINS!=='undefined'")
        for souci in page.evaluate("""(()=>{const vus={},r=[];IMAGES.split('\\n').forEach(l=>{const i=l.indexOf(': '),d=l.slice(0,i);
          if(i<0||!(d[0]==='#'?/^#[0-9a-f]{6}$/.test(d):DESSINS[d]))r.push('dessin introuvable : '+l);
          l.slice(i+2).split('; ').forEach(m=>{if(!wordByKey(m))r.push('mot illustré absent du vocabulaire : '+m);if(vus[m])r.push('mot illustré deux fois : '+m);vus[m]=1})});return r})()"""):
            problemes.append(souci)
        ouvrir('v'); capture('cartes')
        # Dessin au recto et au verso, dans les deux sens (il aide à découvrir un mot inconnu).
        # Une carte illustrable reste parfois sans dessin, et un mot abstrait n’en a jamais.
        for mot, sens, tirage, recto, verso in [('il gatto', 'fr', .1, 1, 1), ('il gatto', 'it', .1, 1, 1), ('il gatto', 'fr', .9, 0, 0), ('il dubbio', 'fr', .1, 0, 0)]:
            vu = page.evaluate("""([m,s,t])=>{const R=Math.random;Math.random=()=>t;W.dir=s;W.dc=W.cat||'';W.deck=[wordByKey(m)];W.i=0;words();Math.random=R;
              return ['.av','.ar'].map(f=>document.querySelectorAll('.face'+f+' .dess svg').length)}""", [mot, sens, tirage])
            attendu(f'dessin de « {mot} » ({sens}, tirage {tirage}) : {vu}', vu == [recto, verso])
        page.evaluate("W.deck=null;W.dir='it';words()")
        # Téléphone : l’écran des cartes tient dans la fenêtre, sans défilement, résultat compris ; clavier ouvert, le champ reste visible.
        for larg, haut in [(320, 568), (360, 560), (360, 640), (375, 547), (390, 664), (412, 732), (430, 932)]:
            page.set_viewport_size({'width': larg, 'height': haut})
            for reponse in [None, 'zzz']:
                page.evaluate("W.dir='it';W.deck=[wordByKey('la televisione')];W.i=0;words()")
                if reponse:
                    page.fill('#an', reponse); page.click('#ck'); page.wait_for_timeout(450)
                bas = page.evaluate("Math.max(...['.ig','.retourne','.vd'].map(s=>{const e=document.querySelector(s);return e?e.getBoundingClientRect().bottom:0}))")
                defile = page.evaluate("(()=>{V.scrollTop=99;scrollTo(0,99);return V.scrollTop+scrollY})()")
                attendu(f'cartes {larg}×{haut} : l’écran défile ou déborde ({defile}, {bas})', defile == 0 and bas <= haut)
            page.evaluate("words()"); page.focus('#an')
            page.evaluate("h=>{Object.defineProperty(visualViewport,'height',{configurable:true,get:()=>h});visualViewport.dispatchEvent(new Event('resize'))}", 340)
            attendu(f'cartes {larg}×{haut} : le clavier cache le champ', page.evaluate("document.querySelector('.ig').getBoundingClientRect().bottom") <= 340)
            page.evaluate("delete visualViewport.height;visualViewport.dispatchEvent(new Event('resize'))")
        page.set_viewport_size({'width': 390, 'height': 844})
        page.evaluate("W.deck=null;words()")
        # Table de café : chaque objet s’anime sans erreur, sans toucher à la carte ni à la réponse en cours.
        page.fill('#an', 'zz')
        for objet, effet in [('cafe', "getAnimations.call(document).some(a=>a.effect.target.matches('.cuil'))"), ('biscuit', "o.querySelector('.gateau').getAttribute('clip-path')"),
                             ('stylo', "getComputedStyle(document.querySelector('.mot')).opacity==='1'"), ('carnet', "o.dataset.on==='1'&&o.querySelectorAll('.page text').length>=3"), ('carnet', "!o.dataset.on")]:
            page.evaluate(f"document.querySelector('[data-o={objet}] rect[fill-opacity=\"0\"]:last-child').dispatchEvent(new MouseEvent('click',{{bubbles:true}}))")
            if objet != 'cafe':
                page.wait_for_function("!document.querySelector('.obj[data-bouge]')", timeout=9000)
            attendu(f'« {objet} » ne s’anime pas', page.evaluate(f"(()=>{{const o=document.querySelector('[data-o={objet}]'),getAnimations=document.getAnimations;return !!({effet})}})()"))
        # Chaque proverbe tient sur la page du carnet, entre les deux filets.
        for souci in page.evaluate("""(()=>{const g=document.querySelector('[data-o=carnet] .page');return PROVERBES.filter(p=>{ecritProverbe(g,p);const b=g.getBBox();return p.length!==2||b.width>104||b.y<-59||b.y+b.height>64}).map(p=>p[0])})()"""):
            problemes.append(f'proverbe trop grand pour le carnet : {souci}')
        attendu('la table a changé la carte ou la réponse', page.evaluate("[document.querySelector('#an').value,document.querySelectorAll('.flip.on').length].join()") == 'zz,0')
        page.evaluate("words()")
        for bon in [True, False]:
            page.fill('#an', page.evaluate("W.deck[W.i][1].split(/[,/]/)[0]") if bon else 'zzz')
            page.keyboard.press('Enter'); verdict(bon, 'carte'); capture('carte-verso')
            attendu('la carte ne se retourne pas', page.locator('.flip.on').count() == 1)
            page.click('#ck')
        page.click('#rt2'); attendu('« Retourner la carte » sans effet', page.locator('.flip.on').count() == 1)
        page.click('#wd2'); attendu('le sens ne change pas', page.evaluate('W.dir') == 'fr')
        # Dictée : rien ne se lit tout seul, seulement au toucher.
        page.evaluate("()=>{window.LU=0;window.say=()=>{LU++}}")
        ouvrir('d'); page.wait_for_timeout(700)
        if page.evaluate('canSay'):
            attendu('dictée : la phrase se lit toute seule', page.evaluate('LU') == 0)
            page.click('#dp'); attendu('dictée : le bouton de lecture ne lit rien', page.evaluate('LU') == 1)
            page.click('[data-l=long]'); page.wait_for_timeout(700); attendu('dictée : lecture seule après un réglage', page.evaluate('LU') == 1)
            page.fill('#dt', 'zzz'); page.click('#dv'); page.click('#dn'); page.wait_for_timeout(700)
            attendu('dictée : la phrase suivante se lit toute seule', page.evaluate('LU') == 1)
        else:
            problemes.append('dictée : lecture automatique non vérifiée')
        if page.evaluate('canSay'):
            for bon in [True, False]:
                page.fill('#dt', page.evaluate('DI.it') if bon else 'zzz'); page.click('#dv'); verdict(bon, 'dictée')
                capture('dictee'); page.click('#dn')
        ouvrir('r'); capture('redaction-textes')
        for i in range(page.locator('.tile').count()):
            page.locator('.tile').nth(i).click()
            page.fill('#rt', page.evaluate(f"RED[{i}].s.map(x=>x[1]).join(' ')")); page.click('#rv')
            attendu(f'rédaction {i} : le corrigé lui-même n’est pas reconnu', page.locator('.corr .kw.ko').count() == 0)
            if i == 0:
                capture('redaction')
            page.click('#bq')
        # ---- Mot du jour, depuis son affiche ----
        page.evaluate("selectTab('quiz')")
        page.click('.aff[data-x=m]'); page.wait_for_timeout(150)
        attendu('mot du jour : la barre d’onglets reste affichée', not page.is_visible('nav'))
        mot = page.evaluate('S.wotd.w')
        for c in mot:
            page.keyboard.press(c)
        page.keyboard.press('Enter'); page.wait_for_timeout(2200)
        if not page.evaluate('wotdWon(S.wotd)'):
            problemes.append('mot du jour : le bon mot n’est pas reconnu')
        page.click('#wb'); page.wait_for_timeout(100)
        attendu('mot du jour : Retour doit ramener aux affiches, avec les onglets', page.locator('.hub').count() == 1 and page.is_visible('nav'))
        attendu('mot du jour : l’affiche n’annonce pas le mot suivant', 'mot suivant' in page.inner_text('.aff[data-x=m]'))
        page.click('.aff[data-x=m]'); page.wait_for_timeout(100)
        attendu('mot du jour : l’affiche doit lancer un nouveau mot', page.evaluate('S.wotd.w') != mot and page.locator('.kb').count() == 1)
        if captures:
            page.screenshot(path='/tmp/promemoria-motdujour.png')
        # ---- Au doigt : le clavier ne s’ouvre jamais tout seul, et la question à écrire reste visible au-dessus de lui ----
        ctx = nav.new_context(viewport={'width': 360, 'height': 640}, has_touch=True, is_mobile=True); tel = ctx.new_page()
        tel.on('pageerror', lambda e: erreurs.append(str(e)))
        tel.goto((racine / 'index.html').as_uri())
        attendu('écran tactile non simulé', tel.evaluate('coarse'))
        ouvert = "document.activeElement.matches('input,textarea')"
        def sans_clavier(quoi):
            tel.wait_for_timeout(80)
            attendu(f'{quoi} : le clavier s’ouvre tout seul', not tel.evaluate(ouvert))
        tel.evaluate("selectTab('quiz');QS='v';words()"); sans_clavier('cartes')
        for _ in range(2):
            tel.tap('#an'); tel.keyboard.type('zz'); tel.keyboard.press('Enter'); sans_clavier('cartes, résultat')
            tel.tap('#ck'); sans_clavier('cartes, carte suivante')
        # Clavier refermé par le téléphone (le champ garde le curseur), puis toucher du décor : il ne doit pas se rouvrir.
        for ecran, objet in [("S.bar.s=0;W.deck=[wordByKey('il gatto')];W.i=0;QS='v';words()", 'stylo'), ("QS='q';QM='write';cat='prep';startQuiz()", 'velo')]:
            tel.evaluate(ecran); champ = '#an' if objet == 'stylo' else '#wa'
            tel.tap(champ); attendu(f'décor ({objet}) : le champ doit prendre le curseur', tel.evaluate(ouvert))
            tel.tap(f'.stage [data-o={objet}]', force=True); tel.wait_for_timeout(60)
            attendu(f'décor ({objet}) : le clavier se rouvre', not tel.evaluate(ouvert))
            attendu(f'décor ({objet}) : l’objet doit s’animer', tel.evaluate(f"document.querySelector('.stage [data-o={objet}]').dataset.bouge==='1'"))
        # Clavier encore ouvert : on continue d’écrire.
        tel.evaluate("QS='q';QM='write';startQuiz()"); tel.tap('#wa')
        tel.evaluate("Object.defineProperty(visualViewport,'height',{configurable:true,get:()=>340});visualViewport.dispatchEvent(new Event('resize'))")
        tel.tap('.stage [data-o=velo]', force=True); tel.wait_for_timeout(60)
        attendu('décor : le clavier ouvert doit le rester', tel.evaluate(ouvert))
        tel.evaluate("delete visualViewport.height;visualViewport.dispatchEvent(new Event('resize'));document.activeElement.blur()")
        tel.evaluate("QS='q';QM='write';cat='mix';startQuiz()"); sans_clavier('questions')
        for _ in range(2):
            attendu('questions : le clavier masquerait le champ', tel.evaluate("document.querySelector('.ig').getBoundingClientRect().bottom") <= 340)
            tel.tap('#wa'); tel.keyboard.type('zz'); tel.keyboard.press('Enter'); sans_clavier('questions, résultat')
            tel.tap('#nx'); sans_clavier('questions, question suivante')
        for ecran in ["QS='c';CT='all';conj()", "QS='d';dictee()", "QS='r';RS.i=null;rMenu()"]:
            tel.evaluate(ecran); sans_clavier(ecran)
        # Rédaction, clavier ouvert : le texte à traduire, la feuille et le bouton tiennent au-dessus du clavier.
        clav = lambda h: tel.evaluate("h=>{h?Object.defineProperty(visualViewport,'height',{configurable:true,get:()=>h}):delete visualViewport.height;visualViewport.dispatchEvent(new Event('resize'))}", h)
        place = lambda q: tel.evaluate("q=>{const r=document.querySelector(q).getBoundingClientRect();return [r.top,r.bottom,r.height]}", q)
        for i in range(tel.evaluate('RED.length')):
            tel.evaluate(f'redac({i})'); sans_clavier('rédaction')
            tel.tap('#rt'); clav(340); tel.wait_for_timeout(60)
            t, f, b = place('.post'), place('.papier'), place('#rv')
            attendu(f'rédaction {i}, clavier ouvert : texte {t}, feuille {f}, bouton {b}', t[0] >= 0 and t[2] >= 90 and t[1] <= f[0] and f[2] >= 76 and f[1] <= b[0] and b[1] <= 340)
            for phrase in tel.evaluate("[...document.querySelectorAll('.rtx span')].map(p=>p.textContent)"):
                tel.wait_for_function("t=>{const p=document.querySelector('.post').getBoundingClientRect(),l=document.querySelector('.rtx .la'),r=l.getBoundingClientRect();return l.textContent===t&&r.top>=p.top-1&&r.bottom<=p.bottom+1}", arg=phrase, timeout=4000)
                tel.keyboard.type('Va bene.' + ' Ecco.' * (len(re.findall(r'[.!?…]+(?=\s|$)', phrase)) - 1) + ' ')
            clav(None); tel.wait_for_timeout(40)
            attendu(f'rédaction {i} : la page doit revenir à la normale, clavier fermé', not tel.evaluate("document.body.dataset.ecrit||V.style.cssText") and tel.is_visible('.xbar'))
        clav(340); tel.tap('#rv'); clav(None); tel.wait_for_timeout(100)
        attendu('rédaction : le résultat doit s’afficher après « Vérifier »', not tel.evaluate("document.body.dataset.ecrit") and tel.is_visible('#rr'))
        # Plage : on écrit dans le sable au doigt, la page ne bouge pas, le texte reste d’une carte à l’autre ; un simple toucher et la vague efface.
        tel.evaluate("Object.assign(S.bar,{a:['spiaggia'],t:'spiaggia',s:0});habille();W.deck=[wordByKey('il gatto'),wordByKey('il pane')];W.i=0;QS='v';words()"); tel.wait_for_timeout(80)
        x, y = tel.evaluate("(()=>{const m=document.querySelector('.stage>.fond').getScreenCTM();return [190*m.a+m.e,150*m.d+m.f]})()")
        doigt = ctx.new_cdp_session(tel)
        for n in range(2):
            for genre, pts in [('touchStart', [(x + 30 * n, y)])] + [('touchMove', [(x + 30 * n + d, y - d)]) for d in range(2, 26, 2)] + [('touchEnd', [])]:
                doigt.send('Input.dispatchTouchEvent', {'type': genre, 'touchPoints': [{'x': a, 'y': c} for a, c in pts]})
        tel.wait_for_timeout(80)
        attendu('sable : deux traits attendus, sans vague', tel.evaluate("PLAGE.traits.length===2&&!document.querySelector('.obj[data-bouge]')&&scrollY===0"))
        tel.evaluate('W.i=1;words()'); attendu('sable : les traits doivent rester à la carte suivante', tel.locator('.stage .sillons>g').count() == 2)
        tel.touchscreen.tap(x, y); tel.wait_for_timeout(1700)
        attendu('sable : la vague doit effacer', tel.locator('.stage .sillons>g').count() == 0)
        tel.evaluate("S.bar=normState({}).bar;save();habille()"); tel.close()
        # ---- Mots mêlés : grilles justes dans tous les thèmes, puis une partie jouée au doigt et au toucher ----
        tel = ctx.new_page(); tel.on('pageerror', lambda e: problemes.append(f'erreur JavaScript (mots mêlés) : {e}'))
        tel.goto((racine / 'index.html').as_uri()); tel.wait_for_timeout(150)
        problemes += [f'mots mêlés : {m}' for m in tel.evaluate('''()=>{const r=[];
          for(const k of mmThemes())for(let z=0;z<8;z++){const q=mmGrille(k),N=MMW;if(!q){r.push(k+" : pas de grille");continue}
           if(q.mots.length!==MMNB||q.g.length!==MMW*MMH||q.g.some(c=>!/^[a-z]$/.test(c)))r.push(k+" : grille incomplète");
           for(const w of q.mots){const p=[...mmPlaces(q.g,w.m)],dx=Math.sign(w.b%N-w.a%N),dy=Math.sign((w.b/N|0)-(w.a/N|0));
            if(p.length!==1||p[0]!==Math.min(w.a,w.b)+"-"+Math.max(w.a,w.b))r.push(k+" : "+w.m+" est à "+p.length+" endroit(s)");
            if(!WC[k].w.some(x=>x[0]===w.it&&x[1]===w.fr))r.push(k+" : "+w.it+" n’est pas de ce thème");
            if(!MM8.some(d=>d[0]===dx&&d[1]===dy))r.push(k+" : mot hors ligne")}}
          return r}''')]
        doigt = ctx.new_cdp_session(tel); envoie = lambda g, p=(): doigt.send('Input.dispatchTouchEvent', {'type': g, 'touchPoints': [{'x': p[0], 'y': p[1]}] if p else []})
        coin = lambda i, b: tel.evaluate("([i,b])=>{const r=document.querySelector(`#mg [data-i='${MM.p[MM.cur].mots[i][b]}']`).getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}", [i, b])
        reste = lambda: tel.evaluate("MM.p[MM.cur]?MM.p[MM.cur].mots.length-MM.p[MM.cur].n:0")
        for niv, langue in [('(liste italienne)', 'it'), ('(liste française)', 'fr')]:
            tel.evaluate("selectTab('quiz')"); tel.tap('.aff[data-x=e]'); tel.tap(f'[data-l={langue}]'); tel.tap('.mm-th [data-k=animali]'); tel.wait_for_timeout(80)
            attendu(f'mots mêlés {niv} : la page doit tenir dans l’écran', tel.evaluate('document.documentElement.scrollHeight<=innerHeight+1&&document.documentElement.scrollWidth<=innerWidth'))
            attendu(f'mots mêlés {niv} : lettres trop petites', tel.evaluate("document.querySelector('#mg button').offsetWidth") >= 30)
            attendu(f'mots mêlés {niv} : le surlignage doit suivre les cases', tel.evaluate("(()=>{const g=document.querySelector('#mg').getBoundingClientRect(),b=document.querySelector('#mg [data-i=\"119\"]').getBoundingClientRect();return Math.abs(g.right-b.right)<1&&Math.abs(g.bottom-b.bottom)<1&&Math.abs(b.width-b.height)<.5})()"))
            avant = tel.evaluate('S.bar.g'); n = reste()
            tel.tap('#mi'); attendu(f'mots mêlés {niv} : l’indice doit montrer une lettre', tel.locator('#mg .ici').count() == 1)
            (x, y), (X, Y) = coin(0, 'a'), coin(0, 'b')
            envoie('touchStart', (x, y)); [envoie('touchMove', (x + (X - x) * k / 6, y + (Y - y) * k / 6)) for k in range(1, 7)]; envoie('touchEnd'); tel.wait_for_timeout(40)
            attendu(f'mots mêlés {niv} : mot glissé non reconnu', reste() == n - 1 and tel.evaluate('scrollY') == 0)
            tel.touchscreen.tap(*coin(1, 'b')); tel.touchscreen.tap(*coin(1, 'a')); tel.wait_for_timeout(40)      # touché, et de la fin vers le début
            attendu(f'mots mêlés {niv} : mot touché non reconnu', reste() == n - 2)
            tel.go_back(); tel.wait_for_timeout(100)
            attendu(f'mots mêlés {niv} : grille commencée non signalée', f'2 sur {n}' in tel.inner_text('.mm-th [data-k=animali]'))
            tel.tap('.mm-th [data-k=animali]'); tel.wait_for_timeout(60); attendu(f'mots mêlés {niv} : la grille doit reprendre', reste() == n - 2 and tel.locator('#mt line').count() == 2)
            for i in range(2, n):
                tel.touchscreen.tap(*coin(i, 'a')); tel.touchscreen.tap(*coin(i, 'b'))
            tel.wait_for_selector('#mf', timeout=4000)
            attendu(f'mots mêlés {niv} : grains de fin de grille', tel.evaluate('S.bar.g') == avant + 5 and tel.locator('.mm-f li').count() == n)
            tel.tap('#mz'); tel.wait_for_timeout(60); attendu(f'mots mêlés {niv} : « Autre grille » doit en ouvrir une neuve', reste() == n)
        tel.close()
        # ---- Bouton retour du téléphone : il recule d’un écran, comme la flèche en haut à gauche, sans quitter l’appli ----
        tel = ctx.new_page(); tel.on('pageerror', lambda e: problemes.append(f'erreur JavaScript (retour) : {e}'))
        tel.goto('about:blank'); tel.goto((racine / 'index.html').as_uri()); tel.wait_for_timeout(150)
        ou = lambda: 'sorti' if tel.url == 'about:blank' else tel.evaluate("[tab,document.body.dataset.x||(document.body.classList.contains('jeu')?'m':'-'),ecran,etape(),document.querySelectorAll('dialog[open],#bb').length].join(' ')")
        def etape(geste, attendue):
            geste(); tel.wait_for_timeout(120)
            attendu(f'retour : « {ou()} », attendu « {attendue} »', ou() == attendue)
        touche = lambda q: (lambda: tel.locator(q).first.tap())
        recule = lambda: tel.go_back()
        for x, q in [('q', '.th'), ('c', '.tp'), ('r', '.tile'), ('e', '.mm-th [data-k=animali]'), ('v', None), ('d', None), ('m', None)]:
            etape(touche(f'.aff[data-x={x}]'), f'quiz {x} 1 1 0')
            if q:
                etape(touche(q), f'quiz {x} 2 2 0'); etape(recule, f'quiz {x} 1 1 0')
            etape(recule, 'quiz - 0 0 0')
        etape(touche('#tabs [data-t=gram]'), 'gram - 0 0 0')
        for i in range(6):
            etape(touche(f'.te-hub .te-aff:nth-child({i + 1})'), 'gram g 1 1 0')
            etape([recule, touche('#bq'), touche('#tabs [data-t=gram]')][i % 3], 'gram - 0 0 0')   # bouton, flèche ou onglet : même résultat
        etape(touche('#tabs [data-t=bottega]'), 'bottega - 0 0 0')
        etape(touche('.art-b'), 'bottega - 1 1 1'); etape(recule, 'bottega - 0 0 0')
        etape(touche('.art-b'), 'bottega - 1 1 1'); etape(touche('#fx'), 'bottega - 0 0 0')
        etape(lambda: tel.evaluate('showBackup()'), 'bottega - 1 1 1'); etape(recule, 'bottega - 0 0 0')
        etape(touche('#tabs [data-t=quiz]'), 'quiz - 0 0 0'); etape(touche('.aff[data-x=q]'), 'quiz q 1 1 0'); etape(lambda: tel.reload(), 'quiz - 0 0 0')
        etape(recule, 'sorti')   # depuis un onglet, le bouton quitte l’appli, comme partout ailleurs
        tel.close()
        # ---- Série des cartes, grains et bottega ----
        bar = lambda: page.evaluate('JSON.parse(JSON.stringify(S.bar))')
        page.evaluate("S.bar=normState({}).bar;save();habille();selectTab('quiz');QS='v';W.dir='it';W.cat=null;W.dc='';W.deck=['il gatto','la casa','il pane','la porta','il treno','la notte','il cane'].map(wordByKey);W.i=0;words()")
        def carte(bon):
            page.fill('#an', page.evaluate("wordByKey(document.querySelector('.face.av .w').textContent)[1]") if bon else 'zzz')
            page.click('#ck'); page.wait_for_timeout(60)
        cran = lambda: page.evaluate("+document.querySelector('.niveau').style.transform.slice(6,-1)")
        attendu('bottega : 40 grains de bienvenue', bar()['g'] == 40)
        attendu('série : la tasse doit être vide au départ', cran() < .01)
        hauteurs = []
        for n in range(5):
            carte(True); hauteurs.append(cran()); page.click('#ck')
        attendu(f'série : la tasse doit monter à chaque bonne réponse et être pleine à cinq {hauteurs}', hauteurs == sorted(set(hauteurs)) and hauteurs[-1] == 1)
        attendu('série : cinq bonnes réponses doivent rapporter 5 + 5 grains', bar()['g'] == 50 and bar()['s'] == 5)
        attendu('série : tasse resservie vide après la cinquième', cran() < .01)
        carte(True); page.click('#ck'); carte(False)
        attendu('série : une erreur vide la tasse sans toucher aux grains', cran() < .01 and bar()['g'] == 51 and bar()['s'] == 0)
        page.evaluate("QS='q';QM='qcm';cat='prep';startQuiz()"); page.evaluate("document.querySelectorAll('.opt').forEach(b=>{if(+b.dataset.k===G.qs[0].a)b.click()})")
        attendu('grains : une question juste rapporte un grain', bar()['g'] == 52)
        page.evaluate("selectTab('bottega')"); capture('bottega')
        attendu('bottega : un article trop cher ne doit pas s’acheter', (page.click('[data-c=neve]'), page.is_disabled('#fa'), page.click('#fx'))[1] and 'neve' not in bar()['a'])
        page.click('[data-c=marmo]'); page.click('#fa')
        attendu('bottega : achat du marbre', bar()['g'] == 12 and bar()['a'] == ['marmo'] and page.evaluate('document.body.dataset.table') == 'marmo' and page.locator('dialog').count() == 0)
        page.reload(); attendu('bottega : l’achat doit rester après rechargement', page.evaluate("document.body.dataset.table==='marmo'&&S.bar.g===12"))
        attendu('bottega : sauvegarde abîmée mal gérée', page.evaluate("(()=>{const o=S.bar;S.bar=normState({bar:{g:'x',a:7,t:'neve',p:'rien',b:'spritz'}}).bar;const r=S.bar.g===0&&S.bar.s===0&&enPlace('t')==='legno'&&enPlace('p')==='giorno'&&enPlace('b')==='espresso';S.bar=o;return r})()"))
        # Chaque article s’affiche et s’anime sans erreur ; les grains gagnés ailleurs ne changent pas la mise en page.
        page.evaluate("S.bar.a=RAYONS.flatMap(r=>r.a.map(a=>a[0]));save()")
        clic = "o=>document.querySelector(`.stage [data-o=${o}] rect[fill-opacity=\"0\"]`).dispatchEvent(new MouseEvent('click',{bubbles:true}))"
        for rayon, code in page.evaluate("RAYONS.flatMap(r=>r.a.map(a=>[r.k,a[0]]))"):
            # La plage a ses propres objets : boissons et douceurs se testent sur une autre table.
            page.evaluate("([k,c])=>{if(k!=='t'){S.bar.t='legno';habille()}selectTab('bottega');installe(article(c))}", [rayon, code])
            attendu(f'bottega : « {code} » n’est pas en place', page.evaluate('k=>enPlace(k)', rayon) == code)
            page.evaluate("S.bar.s=3;W.deck=[wordByKey('il gatto')];W.i=0;selectTab('quiz');QS='v';words()" if rayon != 'p' else "selectTab('quiz');QS='q';QM='write';cat='prep';startQuiz()")
            objet = {'b': 'cafe' if code in ('espresso', 'cappuccino') else code, 'd': 'biscuit', 'p': None if code == 'giorno' else 'ciel'}.get(rayon)
            for objet in ['gelato', 'ballon', 'cartolina', 'cartolina', 'sable'] if code == 'spiaggia' else [] if not objet else ['artifice', 'gondole', 'eau', 'lanternes', 'campanile', 'pigeons'] if code == 'venezia' else [objet]:
                avant = page.inner_html(f'.stage [data-o={objet}]'); page.evaluate(clic, objet); page.wait_for_timeout(60)
                attendu(f'« {code} » ({objet}) ne s’anime pas', page.evaluate("document.querySelector('.stage svg.fond,.stage svg.place').getAnimations({subtree:true}).length>0") or page.inner_html(f'.stage [data-o={objet}]') != avant)
                page.wait_for_function("!document.querySelector('.obj[data-bouge]')", timeout=15000)
        # Pièces rares : montrées en grand avec le chemin parcouru, et des éclats de soleil quand la coupe est pleine à la plage.
        page.evaluate("Object.assign(S.bar,{g:150,a:[],t:'legno'});selectTab('bottega')")
        attendu('bottega : deux pièces rares, avec leur filet de progression', page.locator('.rare .chemin').count() == 2 and page.evaluate("document.querySelector('[data-c=spiaggia] .chemin i').style.width") == '25%')
        attendu('plage : l’achat de l’ancienne mosaïque doit suivre', page.evaluate("(()=>{const r=normState({bar:{g:5,a:['marmo','mosaico'],t:'mosaico'}}).bar;return r.t==='spiaggia'&&r.a.join()==='marmo,spiaggia'})()"))
        attendu('plage : l’eau de la vignette ne doit pas déborder', page.evaluate("['::before','::after'].every(q=>getComputedStyle(document.querySelector('.vig[data-table=spiaggia]'),q).position==='absolute')"))
        page.evaluate("Object.assign(S.bar,{a:['spiaggia'],t:'spiaggia',s:0});habille();W.deck=['il gatto','la casa','il pane','la porta'].map(wordByKey);W.i=0;selectTab('quiz');QS='v';words()")
        boules = lambda: page.evaluate("[...document.querySelectorAll('.stage .boule')].filter(b=>!b.style.transform).length")
        eau = lambda: page.evaluate("['::before','::after'].map(q=>getComputedStyle(document.body,q).translate).join()+getComputedStyle(document.querySelector('.stage .houle')).transform")
        t0 = eau(); page.wait_for_timeout(400); attendu('plage : l’eau ne bouge pas', eau() != t0)
        attendu('plage : la mer passe devant la carte', page.evaluate("['.fc','#an','#ck'].every(q=>{const e=document.querySelector(q),r=e.getBoundingClientRect(),v=document.elementFromPoint(r.x+r.width/2,r.y+r.height*.8);return e.contains(v)})"))
        vues = [boules()]
        for bon in (True, True, False):
            carte(bon); vues.append(boules()); page.click('#ck')
        attendu(f'glace : une boule par bonne réponse, coupe vide après une erreur {vues}', vues == [0, 1, 2, 0])
        page.evaluate("Object.assign(S.bar,{a:['spiaggia'],t:'spiaggia',s:4});habille();W.deck=[wordByKey('il gatto')];W.i=0;selectTab('quiz');QS='v';words()")
        carte(True); attendu('plage : pas d’éclat quand la tasse est pleine', page.locator('.luce').count() > 10)
        page.wait_for_timeout(4200); attendu('plage : les éclats doivent disparaître', page.locator('.luce').count() == 0)
        page.evaluate("S.bar=normState({}).bar;save();habille()")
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
