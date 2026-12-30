// Cadre commun des exercices : chaque exercice a son décor (attribut data-x sur <body>, couleurs dans css/exercices.css).
//   q : le portique au choix du thème, puis la place (questions, js/place.js)    c : la façade, puis le tableau (conjugaison)    v : les cartes (vocabulaire)
//   d : la radio (dictée)          r : la correspondance (rédaction)          g : la fiche d’un temps (js/tempi.js, couleurs : data-te)

// Décor de l’exercice en cours (null : retour aux onglets). En-tête et barre d’onglets sont masqués pendant un exercice.
function exo(x){if(x){document.body.dataset.x=x;V.classList.remove('enter')}else{palier(0);delete document.body.dataset.x;delete document.body.dataset.te}themeBar();cale()}
// Cartes sur téléphone : tout tient dans la fenêtre, sans défilement (css/exercices.css). Quand le clavier s’ouvre,
// l’écran prend la hauteur restante : la carte et le champ restent visibles au-dessus du clavier.
function cale(){
 const v=window.visualViewport,B=document.body.dataset,k=v&&B.x==='v'&&innerWidth<=600&&Math.abs(v.scale-1)<.01&&document.documentElement.clientHeight-v.height>100;
 // Rédaction : pendant qu’on écrit, le texte à traduire et la feuille se partagent la hauteur restante (data-ecrit, css/exercices.css).
 const e=!!v&&B.x==='r'&&coarse&&(document.activeElement||0).id==='rt'&&clavier();
 if(e!==!!B.ecrit){if(e){cale.y=scrollY;B.ecrit=1;suitPhrase()}else{delete B.ecrit;if(B.x==='r')scrollTo(0,cale.y)}}
 V.style.cssText=k||e?`height:${Math.round(v.height)}px;transform:translateY(${Math.round(v.offsetTop)}px)`:'';
}
if(window.visualViewport)['resize','scroll'].forEach(e=>visualViewport.addEventListener(e,cale));
// Clavier du téléphone ouvert ? La hauteur visible est alors bien plus petite que la plus grande déjà vue à cette largeur.
const HMAX={};
function clavier(){const v=window.visualViewport,h=v?v.height*v.scale:innerHeight,w=innerWidth;HMAX[w]=Math.max(HMAX[w]||0,h);return HMAX[w]-h>140}
clavier();addEventListener('resize',clavier);if(window.visualViewport)visualViewport.addEventListener('resize',clavier);

// Page d’exercice. o : {title, right, back, stage (zone colorée), body (suite)} · back : quizHub depuis un menu, sinon retour au menu
function exoPage(x,o){
 exo(x);palier(o.back===quizHub?1:2);
 V.innerHTML=`<div class="stage"><div class="xbar"><button class="xb" id="bq" aria-label="Retour">${ic('left')}</button><h2 class="xt">${o.title}</h2>${o.right||''}</div>${o.stage||''}</div><div class="xbody">${o.body||''}</div>`;
 V.querySelector('.xb').onclick=o.back;scrollTo(0,0);
}

// Résultat d’une réponse : un mot italien, puis l’explication. Ton sobre, sans point d’exclamation.
// plus : étiquette des grains gagnés (gagne(), js/bottega.js).
// presque : vrai si la réponse était presque bonne (« Quasi » au lieu de « Non proprio »).
const BRAVI=['Esatto','Giusto','Corretto','Perfetto'];
function verdict(ok,html,presque,plus=''){
 haptic(ok?14:[30,50,30]);
 return `<div class="vd ${ok?'ok':'ko'}" role="status"><span class="vi">${ic(ok?'check':'x')}</span><div class="vt">${plus}<strong lang="it">${ok?BRAVI[Math.floor(Math.random()*BRAVI.length)]:presque?'Quasi':'Non proprio'}</strong>${html}</div></div>`;
}
// La barre de « stanco/a » est trop fine dans la police d’affiche : elle passe en police courante.
const barre=s=>s.replace(/\//g,'<span class="sl">/</span>');
// Phrase italienne suivie de son bouton d’écoute, qui ne se retrouve jamais seul à la ligne.
const phrase=t=>{const s=nb(t),i=s.lastIndexOf(' ');return `${s.slice(0,i+1)}<span class="nw">${s.slice(i+1)} ${spk(t)}</span>`};
// Fait défiler juste ce qu’il faut pour que le résultat soit visible au-dessus du bouton du bas.
const montre=()=>{const v=V.querySelector('.vd');if(v)v.scrollIntoView({block:'nearest',behavior:'smooth'})};
// Place le curseur dans le champ, sauf au doigt : le clavier du téléphone s’ouvrirait tout seul et masquerait la question.
const curseur=e=>{if(!coarse)e.focus({preventScroll:true})};
const act=(id,label,attr='')=>`<div class="act"><button class="go big" id="${id}"${attr}>${label}</button></div>`;

// ---------- Question de grammaire ----------
// « Passato prossimo — io / mangiare » → étiquette + jetons ; « Noi ___ a casa. (restare) » → phrase + indice.
function qPrompt(s,titre){
 s=nb(s);
 const gap='<span class="gap" id="gp"></span>';
 if(!s.includes('___')){
  const i=s.indexOf(' — '),lab=i<0?'':s.slice(0,i),toks=(i<0?s:s.slice(i+3)).split(' / ');
  return `${lab&&lab!==titre?`<p class="qlab">${lab}</p>`:''}<p class="q toks">${toks.map(t=>`<span class="tok">${t}</span>`).join('<span class="plus">+</span>')}</p><p class="q">${gap}</p>`;
 }
 const m=s.match(/^(.*\S)\s*\(([^()]+)\)\s*$/),t=m?m[1]:s;
 return `<p class="q">${t.replace('___',gap)}</p>${m?`<p class="qhint">${m[2].split(', ').map(x=>`<span>${x}</span>`).join('')}</p>`:''}`;
}
// q : {q, o, a | t, ans ; e, x} · o : {title, back, write, idx, next}
function questionView(q,o){
 const w=o.write,ans=q.ans||q.o[q.a],idx=o.idx||sh([0,1,2]);
 exoPage('q',{...o,stage:`<div class="qz">${qPrompt(q.q,o.title)}</div>`+(w?`<div class="ig"><input class="in" id="wa" placeholder="Ta réponse" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Ta réponse"><button class="go" id="wk">Valider</button></div>`
   :`<div class="opts">${idx.map(k=>`<button class="opt" data-k="${k}"><span class="rond">${ic('check')}${ic('x')}</span><span lang="it">${q.o[k]}</span></button>`).join('')}</div>`)+'<div id="fb"></div>'});
 placePose();
 const gp=$('#gp');
 const fin=(good,note='')=>{
  gp.textContent=ans;gp.className='gap '+(good?'ok':'ko');
  $('#fb').innerHTML=verdict(good,`<p>${good?note:`La réponse était <b lang="it">${ans}</b>. `}${nb(q.e)}</p><p class="x" lang="it">${phrase(q.x)}</p>`,false,good?gagne(GAINS.juste):'');
  $('#fb').insertAdjacentHTML('afterend',act('nx','Question suivante'));
  $('#nx').onclick=o.next;$('#nx').focus({preventScroll:true});montre();
 };
 if(w){
  const wa=$('#wa'),go=()=>{const v=wa.value.trim();if(!v||wa.disabled)return;wa.disabled=true;$('#wk').disabled=true;const good=norm(v)===norm(ans);wa.classList.add(good?'ok':'ko');fin(good,v.toLowerCase()!==ans.toLowerCase()?`Écriture exacte : <b lang="it">${ans}</b>. `:'')};
  // Ce qu’on tape s’écrit en direct dans la phrase.
  wa.oninput=()=>{gp.textContent=wa.value.trim();gp.classList.toggle('live',!!wa.value.trim())};
  curseur(wa);$('#wk').onclick=go;wa.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}};
 }else V.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
  const k=+b.dataset.k;
  V.querySelectorAll('.opt').forEach(x=>{x.disabled=true;const i=+x.dataset.k;x.classList.add(i===q.a?'ok':i===k?'ko':'off')});fin(k===q.a)});
}

// ---------- Dessin d’un mot ----------
// Mots illustrés : js/donnees/images.js. Les dessins (js/donnees/dessins.js, lourd) ne sont chargés qu’à l’ouverture des exercices.
const DESSIN_CHANCE=.75;     // une carte illustrable sur quatre reste sans dessin, pour varier
let IMW=null;
const dessinDe=k=>{if(!IMW){IMW={};IMAGES.split('\n').forEach(l=>{const i=l.indexOf(': ');l.slice(i+2).split('; ').forEach(m=>IMW[m]=l.slice(0,i))})}return IMW[k]};
// Clé du dessin à montrer cette fois-ci, ou '' (mot non illustrable, ou carte laissée sans dessin).
const dessinTire=k=>dessinDe(k)&&Math.random()<DESSIN_CHANCE?dessinDe(k):'';
const dessinSvg=d=>typeof DESSINS==='undefined'?'':`<svg viewBox="0 0 32 32"${d[0]==='#'?` style="color:${d}"`:''}>${DESSINS[d[0]==='#'?'tinta':d]||''}</svg>`;
const dessin=d=>d?`<span class="dess${d[0]==='#'?' teinte':''}" data-d="${d}" aria-hidden="true">${dessinSvg(d)}</span>`:'';
function dessinsCharge(){
 if(typeof DESSINS!=='undefined'||dessinsCharge.ok)return;dessinsCharge.ok=true;
 const s=document.createElement('script'),places=f=>V.querySelectorAll('.dess:empty').forEach(f);s.src=$('#dessins').href;
 s.onload=()=>places(e=>{e.innerHTML=dessinSvg(e.dataset.d)});
 s.onerror=()=>{dessinsCharge.ok=false;s.remove();places(e=>e.remove())};   // hors ligne avant le premier chargement : cartes sans dessin
 document.head.appendChild(s);
}

// ---------- Carte de vocabulaire ----------
const carteCoin=w=>`<span class="cc">${ic(IC[w[3]]||'layers')}${WC[w[3]].n}</span>`;
const carteDos=(w,d='')=>`${dessin(d)}<span class="w" lang="it">${barre(w[0])}</span>${pl(w,w[3])?`<small>Pluriel : ${pl(w,w[3])}</small>`:''}<span class="tr">${w[1]}</span>${w[2]?`<span class="ph"><span lang="it">${nb(w[2])}</span>${TR[w[0]]?`<small>${nb(TR[w[0]])}</small>`:''}</span>`:''}`;
// o : {title, right, back, ctrl, itf (italien → français), note, focus, empty (libellé sans réponse), onEmpty, ok(w), ko(w) → message, next}
function carteView(w,o){
 // Le dessin est au recto dans les deux sens : il aide à découvrir un mot italien encore inconnu.
 const front=o.itf?w[0]:w[1],back=o.itf?w[1]:w[0],d=dessinTire(w[0]);dessinsCharge();
 exoPage('v',{...o,right:o.ctrl,stage:`<div class="fc"><i></i><i></i><div class="flip" id="fl">
   <div class="face av">${carteCoin(w)}<span class="tools">${star(w[0])}${o.itf?spk(w[0]):''}</span>${dessin(d)}<span class="w"${o.itf?' lang="it"':''}>${barre(front)}</span><small>${o.itf?'Que veut dire ce mot ?':'Comment dit-on en italien ?'}</small></div>
   <div class="face ar" aria-hidden="true">${carteCoin(w)}<span class="tools">${star(w[0])}${spk(w[0])}${w[2]?spk(w[2],'msg'):''}</span>${carteDos(w,d)}</div></div></div>
  <div class="ig"><input class="in" id="an" placeholder="Ta réponse" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Ta réponse"><button class="go" id="ck">${o.empty}</button></div>
  <div id="fb">${o.note?`<p class="xnote">${o.note}</p>`:`<button class="retourne" id="rt2">${ic('refresh')}Retourner la carte</button>`}</div>${ART.table(enPlace('b'),enPlace('d'),niveau(),enPlace('t'))}`});
 sableEcrit();const an=$('#an'),ck=$('#ck'),fl=$('#fl');let done=false;
 const flip=on=>{fl.classList.toggle('on',on);fl.querySelector('.av').setAttribute('aria-hidden',on);fl.querySelector('.ar').setAttribute('aria-hidden',!on)};
 fl.onclick=e=>{if(!e.target.closest('.spk,.star'))flip(!fl.classList.contains('on'))};
 if($('#rt2'))$('#rt2').onclick=()=>flip(!fl.classList.contains('on'));
 an.oninput=()=>{ck.textContent=an.value.trim()?'Vérifier':o.empty};
 const go=()=>{
  if(done){o.next(true);return}
  if(!an.value.trim()&&o.onEmpty){o.onEmpty();return}
  done=true;an.disabled=true;const ok=!!an.value.trim()&&same(an.value,back),msg=ok?o.ok(w):o.ko(w);
  an.classList.add(ok?'ok':'ko');flip(true);
  const {gain,plein}=carteJouee(ok);
  $('#fb').innerHTML=verdict(ok,`<p>${plein?`${PLEIN[boisson()]} : ${grains(GAINS.serie)} en plus.`:msg}</p>`,false,gain);
  ck.textContent='Carte suivante';ck.focus({preventScroll:true});montre();
 };
 ck.onclick=go;an.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}};
 if(o.focus)curseur(an);
}
