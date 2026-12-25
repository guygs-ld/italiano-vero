// Dictée (S’entraîner > Dictée, et dernière étape de la session du jour) :
// écouter une phrase italienne, l’écrire, puis comparer mot à mot.
// Vert : mot juste · jaune : seul l’accent manque · rouge : mot manquant ou faux.

let DL='court',DI=null,DP=null;

// Phrases disponibles : exemples du vocabulaire et de la grammaire, avec leur traduction.
function dicteePool(){
 if(DP)return DP;
 const seen=new Set(),a=[];
 const add=(it,fr)=>{if(!it||!fr||seen.has(it))return;seen.add(it);a.push({it,fr,n:dTok(it).length})};
 allWords().forEach(w=>add(w[2],TR[w[0]]));
 Object.values(EXS).forEach(l=>l.forEach(e=>add(e[0],e[1])));
 return DP=a.filter(x=>x.n>=3);
}
function dicteePick(len){
 const p=dicteePool().filter(x=>len==='court'?x.n<=6:len==='long'?x.n>6:true);
 return p[Math.floor(Math.random()*p.length)];
}

// Découpe en mots : majuscules, ponctuation et type d’apostrophe ne comptent pas ; les accents, si.
const dTok=s=>s.replace(/[’`´]/g,"'").replace(/[.,;:!?«»"()…–—]/g,' ').replace(/'/g,"' ").split(/\s+/).filter(Boolean);
const dLoose=t=>t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');

// Aligne la phrase attendue et la réponse (plus longue sous-suite commune, en ignorant les accents).
function dCompare(expected,typed){
 const E=dTok(expected),T=dTok(typed),n=E.length,m=T.length;
 const L=Array.from({length:n+1},()=>new Array(m+1).fill(0));
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=dLoose(E[i])===dLoose(T[j])?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
 const res=[],extra=[];let i=0,j=0;
 while(i<n&&j<m){
  if(dLoose(E[i])===dLoose(T[j])){res.push({w:E[i],k:E[i].toLowerCase()===T[j].toLowerCase()?'ok':'acc',t:T[j]});i++;j++}
  else if(L[i+1][j]>=L[i][j+1]){res.push({w:E[i],k:'ko'});i++}
  else{extra.push(T[j]);j++}
 }
 while(i<n){res.push({w:E[i],k:'ko'});i++}
 while(j<m){extra.push(T[j]);j++}
 return {res,extra,ok:res.every(r=>r.k==='ok')&&!extra.length};
}

// Affiche une dictée. La radio sert de bouton d’écoute ; le petit bouton à droite lit plus lentement.
// o : {title, prog, back, ctrl (cadran de réglage), nextLabel, onNext}
function dicteeView(item,o){
 if(!canSay){exoPage('d',{...o,stage:'<p class="big">Pas de voix ici</p><p class="xdef">La lecture audio n’est pas disponible sur cet appareil : la dictée ne peut pas fonctionner.</p>'});return}
 exoPage('d',{...o,stage:`<div class="radio"><span class="antenne"></span><button class="hp" id="dp" aria-label="Écouter la phrase"><span class="hpi">${ic('play')}</span></button>
   <div class="reglages"><div class="cadran">${o.ctrl||'<span class="fm">Écoute bien</span>'}</div><button class="lent" id="ds"><span class="bouton"></span>Plus lentement</button></div></div>
  <div class="papier"><textarea class="ta dt" id="dt" rows="3" placeholder="Écris ce que tu entends…" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" aria-label="Ta dictée"></textarea></div>
  <div class="acc" role="group" aria-label="Lettres accentuées">${['à','è','é','ì','ò','ù'].map(c=>`<button class="chip" data-c="${c}">${c}</button>`).join('')}</div>
  <div id="dr"></div>${ART.mer}`,body:act('dv','Vérifier')});
 const ta=$('#dt'),hp=$('#dp'),lire=r=>{hp.classList.add('on');say(item.it,r,()=>hp.classList.remove('on'));clearTimeout(lire.t);lire.t=setTimeout(()=>hp.classList.remove('on'),1500+item.it.length*(r<.7?170:110))};
 hp.onclick=()=>lire(.85);$('#ds').onclick=()=>lire(.55);
 V.querySelectorAll('.acc .chip').forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{const c=b.dataset.c,s=ta.selectionStart??ta.value.length,e=ta.selectionEnd??s;ta.value=ta.value.slice(0,s)+c+ta.value.slice(e);ta.focus();ta.selectionStart=ta.selectionEnd=s+1}});
 setTimeout(()=>{if(hp.isConnected)lire(.85)},350);
 $('#dv').onclick=()=>{
  if(!ta.value.trim()){$('#dr').innerHTML='<p class="xnote">Écris d’abord ce que tu as entendu.</p>';return}
  const c=dCompare(item.it,ta.value);ta.disabled=true;V.querySelector('.acc').remove();
  $('#dr').innerHTML=verdict(c.ok,`<p class="dw" lang="it">${c.res.map(r=>`<span class="${r.k}">${esc(r.w)}</span>`).join(' ')}</p>
   ${c.extra.length?`<p>En trop : ${c.extra.map(x=>`<span class="dx">${esc(x)}</span>`).join(' ')}</p>`:''}<p>${nb(esc(item.fr))}</p>
   ${c.ok?'':'<p class="leg"><span class="kw ok">juste</span><span class="kw acc">accent</span><span class="kw ko">manquant ou faux</span></p>'}`);
  $('#dv').parentNode.outerHTML=act('dn',o.nextLabel||'Phrase suivante');
  $('#dn').onclick=()=>o.onNext(c.ok);$('#dn').focus({preventScroll:true});montre();if(c.ok)coriandoli(hp);
 };
}

// Écran S’entraîner > Dictée.
function dictee(){
 if(!DI)DI=dicteePick(DL);
 const l=[['court','Courtes'],['long','Longues'],['tout','Toutes']];
 dicteeView(DI,{title:'Dictée',back:quizHub,onNext:()=>{DI=dicteePick(DL);dictee()},
  ctrl:`<div class="stations" role="group" aria-label="Longueur des phrases" style="--p:${l.findIndex(m=>m[0]===DL)}">${l.map(m=>`<button data-l="${m[0]}" aria-pressed="${DL===m[0]}">${m[1]}</button>`).join('')}<i></i></div>`});
 V.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{DL=b.dataset.l;DI=dicteePick(DL);dictee()});
}
