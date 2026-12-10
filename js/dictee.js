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

// Affiche une dictée dans « el ». onNext : appelé par le bouton du bas après la correction.
function dicteeCard(el,item,o){
 o=o||{};
 if(!canSay){el.innerHTML=`<h2>Dictée</h2><p class="def">La lecture audio n’est pas disponible sur cet appareil : la dictée ne peut pas fonctionner ici.</p>`;return}
 el.innerHTML=`${o.title===false?'':'<h2>Dictée</h2>'}<p class="def">Écoute la phrase, écris-la, puis vérifie. Les accents comptent.</p>
 ${o.head||''}
 <div class="row dplay"><button class="go" id="dp">${ic('volume')}Écouter</button><button class="ghost" id="ds">Plus lentement</button></div>
 <textarea class="in dt" id="dt" rows="3" placeholder="Écris ce que tu entends…" autocomplete="off" autocapitalize="sentences" autocorrect="off" spellcheck="false" aria-label="Ta dictée"></textarea>
 <div class="acc" aria-label="Lettres accentuées">${['à','è','é','ì','ò','ù'].map(c=>`<button class="chip" data-c="${c}">${c}</button>`).join('')}</div>
 <div class="row end"><button class="go" id="dv">Vérifier</button></div><div id="dr"></div>`;
 const ta=el.querySelector('#dt');
 el.querySelector('#dp').onclick=()=>say(item.it,.85);
 el.querySelector('#ds').onclick=()=>say(item.it,.55);
 el.querySelectorAll('.acc .chip').forEach(b=>{b.onmousedown=e=>e.preventDefault();b.onclick=()=>{const c=b.dataset.c,s=ta.selectionStart??ta.value.length,e=ta.selectionEnd??s;ta.value=ta.value.slice(0,s)+c+ta.value.slice(e);ta.focus();ta.selectionStart=ta.selectionEnd=s+1}});
 setTimeout(()=>say(item.it,.85),250);
 el.querySelector('#dv').onclick=()=>{
  if(!ta.value.trim()){el.querySelector('#dr').innerHTML=`<p class="def note">Écris d’abord ce que tu as entendu.</p>`;return}
  const c=dCompare(item.it,ta.value);ta.disabled=true;
  el.querySelector('#dv').parentNode.remove();el.querySelector('.acc').remove();
  el.querySelector('#dr').innerHTML=`<div class="fb"><p><strong>${c.ok?'Parfait !':'Correction'}</strong></p>
   <p class="dw">${c.res.map(r=>`<span class="${r.k}">${esc(r.w)}</span>`).join(' ')}</p>
   ${c.extra.length?`<p class="def note">En trop : ${c.extra.map(x=>`<span class="dx">${esc(x)}</span>`).join(' ')}</p>`:''}
   <p class="x">${esc(item.fr)}</p>
   ${c.ok?'':`<p class="leg"><span class="kw ok">juste</span><span class="kw acc">accent</span><span class="kw ko">manquant ou faux</span></p>`}</div>
   <div class="row end"><button class="go" id="dn">${o.nextLabel||'Phrase suivante'}</button></div>`;
  el.querySelector('#dn').onclick=()=>(o.onNext||(()=>{}))(c.ok);
  el.querySelector('#dn').focus();
 };
}

// Écran S’entraîner > Dictée.
function dictee(){
 const el=$('#dw');if(!el)return;
 if(!DI)DI=dicteePick(DL);
 const head=`<fieldset class="grp"><legend>Longueur</legend><div class="chips">${[['court','Courtes'],['long','Longues'],['tout','Toutes']].map(m=>`<button class="chip" data-l="${m[0]}" aria-pressed="${DL===m[0]}">${m[1]}</button>`).join('')}</div></fieldset>`;
 dicteeCard(el,DI,{head,onNext:()=>{DI=dicteePick(DL);dictee()}});
 el.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{DL=b.dataset.l;DI=dicteePick(DL);dictee()});
}
