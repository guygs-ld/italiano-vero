// Onglet S’entraîner : l’affiche de chaque exercice, puis questions, conjugaison et rédaction.
// (Cartes : vocabulaire.js · Dictée : dictee.js · cadre commun et vues partagées : exercice.js)
let QS=null;                 // exercice ouvert (q, c, v, d, r) ou null : les affiches
let QM='mix',CT='all',RS={i:null,d:{}};
const wr=q=>q.t||/\(.+\)/.test(q.q)||q.c==='pronomi';

function quizHub(){QS=null;RS.i=null;quizHome()}
function quizHome(){
 if(QS){({q:qMenu,c:cMenu,v:words,d:dictee,r:rMenu})[QS]();return}
 exo(null);const due=srsDue().length;
 V.innerHTML=`<div class="hub">${[
  ['q','Questions','Huit thèmes de grammaire','marche'],
  ['c','Conjugaison',`${CJ.length} verbes, quatre temps`,'palazzo'],
  ['v','Cartes',due?`${due} mot${due>1?'s':''} à réviser`:'Tout le vocabulaire','cartes'],
  ['d','Dictée','Écoute, puis écris','radio'],
  ['r','Rédaction',`${RED.length} textes à traduire`,'postale']]
  .map(([x,t,s,a])=>`<button class="aff" data-x="${x}">${ART[a]}<span class="at"><strong>${t}</strong><span>${s}</span></span></button>`).join('')}</div>`;
 V.querySelectorAll('.aff').forEach(b=>b.onclick=()=>{haptic(8);QS=b.dataset.x;quizHome()});
}

// ---------- Questions ----------
const CATX={presente:'io parlo',passato:'ho mangiato',futuro:'partirò',imperativo:'ascolta !',gerundio:'sto leggendo',pronomi:'lo vedo',accordi:'due case belle',prep:'al mercato'};
function qMenu(){
 exoPage('q',{title:'Questions',back:quizHub,stage:`<div class="intro"><p class="big">Quel thème&nbsp;?</p>${ART.marche}</div>`,
  body:`<div class="sc" role="group" aria-label="Format">${[['qcm','Choix'],['write','Écrit'],['mix','Mixte']].map(m=>`<button class="chip" data-m="${m[0]}" aria-pressed="${QM===m[0]}">${m[1]}</button>`).join('')}</div>
  <div class="themes"><button class="th mix" data-c="mix"><strong>Un peu de tout</strong><span>Les huit thèmes mélangés</span></button>${Object.keys(CATS).filter(k=>k!=='mix').map(k=>`<button class="th" data-c="${k}"><strong>${CATS[k]}</strong><span lang="it">${CATX[k]||''}</span></button>`).join('')}</div>`});
 V.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{QM=b.dataset.m;V.querySelectorAll('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 V.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{cat=b.dataset.c;startQuiz()});
}
function startQuiz(){
 const all=(cat==='mix'?Object.keys(Q):[cat]).flatMap(k=>Q[k].map(q=>({...q,c:k}))),pool=all.filter(q=>QM==='qcm'?!q.t:QM==='write'?wr(q):true);
 G={n:0,pool,qs:[]};more();ask()}
// Questions sans fin : quand la liste est épuisée, elle est remélangée (sans répéter la dernière).
function more(){let b=sh(G.pool);const l=G.qs[G.qs.length-1];if(l&&b.length>1&&b[0].q===l.q)b.push(b.shift());G.qs.push(...b.map(q=>({...q,idx:sh([0,1,2]),w:!!(q.t||QM==='write'||(QM==='mix'&&wr(q)&&Math.random()<.5))})))}
function ask(){const q=G.qs[G.n];questionView(q,{title:CATS[q.c],back:quizHome,write:q.w,idx:q.idx,next:()=>{G.n++;if(G.n>=G.qs.length)more();ask()}})}

// ---------- Conjugaison : les six personnes sont les six fenêtres d’un palazzo ----------
const CTX={pres:'io vado',imp:'io andavo',fut:'io andrò',pc:'sono andato'},CTN={pres:'Présent',imp:'Imparfait',fut:'Futur',pc:'Passé composé'};
const forme=(s,k='')=>`<span class="form${k}${s.length>16?' xl':s.length>11?' long':''}" lang="it">${s}</span>`;
const fenetre=(h,c='')=>`<div class="win ${c}"><span class="vol"></span><div class="pane">${h}</div><span class="vol"></span><svg class="fio" viewBox="0 0 70 24" aria-hidden="true"><g fill="#5fa777"><circle cx="12" cy="11" r="6"/><circle cx="58" cy="11" r="6"/><circle cx="35" cy="10" r="7"/></g><g fill="#cf472b"><circle cx="19" cy="7" r="5.500"/><circle cx="29" cy="5" r="5"/><circle cx="42" cy="6" r="5.500"/><circle cx="52" cy="6" r="5"/></g><path d="M6 11h58l-4 12H10z" fill="#8a4a2a"/></svg></div>`;
function cMenu(){
 exoPage('c',{title:'Conjugaison',back:quizHub,body:`<div class="targa"><strong>Quel temps&nbsp;?</strong><span>Un verbe, six fenêtres à compléter</span></div>
  <div class="wins four">${Object.keys(CJT).map(t=>`<button class="wbtn" data-cj="${t}">${fenetre(`<strong>${CTN[t]}</strong><span lang="it">${CTX[t]}</span>`)}</button>`).join('')}</div>
  <button class="porta" data-cj="all"><strong>Tous les temps</strong><span>au hasard</span></button>`});
 V.querySelectorAll('[data-cj]').forEach(b=>b.onclick=()=>{haptic(8);CT=b.dataset.cj;conj()});
}
function conj(){
 const ts=CT==='all'?Object.keys(CJT):[CT],t=ts[Math.floor(Math.random()*ts.length)],v=CJ[Math.floor(Math.random()*CJ.length)],f=cjForms(v,t),hid=sh([0,1,2,3,4,5]).slice(0,3+Math.floor(Math.random()*2));
 const pers=p=>{const m=p.match(/^(.*?) \((.*)\)$/);return `<small><b lang="it">${m?m[1]:p}</b>${m&&m[1]!==m[2]?` ${m[2]}`:''}</small>`};
 exoPage('c',{title:'Conjugaison',back:quizHome,body:`<div class="targa"><strong lang="it">${v.inf} ${spk(v.inf)}</strong><span>${v.fr} · ${CJT[t][1]}</span></div>
  <div class="wins">${PR.map((p,i)=>fenetre(pers(p)+(hid.includes(i)?`<input class="in" data-i="${i}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="${p}">`:forme(f[i].show)))).join('')}</div><div id="fb"></div>${act('cv','Vérifier')}`});
 const ins=[...V.querySelectorAll('input[data-i]')];if(!coarse)ins[0].focus({preventScroll:true});let done=false;
 const go=()=>{
  if(done){conj();return}
  if(ins.every(x=>!x.value.trim())){ins[0].focus();return}
  done=true;let ko=0;
  ins.forEach((x,n)=>{const c=f[+x.dataset.i],ok=c.ok.some(a=>norm(a)===norm(x.value)),win=x.closest('.win');x.disabled=true;x.classList.add(ok?'ok':'ko');if(ok){x.hidden=true;x.insertAdjacentHTML('afterend',forme(c.show))}win.style.setProperty('--d',n*.09+'s');win.classList.add(ok?'ok':'ko');if(!ok){ko++;x.insertAdjacentHTML('afterend',forme(c.show,' fix'))}});
  $('#fb').innerHTML=verdict(!ko,`<p>${ko?`${ko===1?'Une forme est corrigée':ko+' formes sont corrigées'} dans ${ko===1?'sa fenêtre':'leurs fenêtres'}.`:'Toutes les fenêtres sont fleuries.'}</p>`);
  $('#cv').textContent='Nouveau verbe';$('#cv').focus({preventScroll:true});montre();if(!ko)coriandoli(V.querySelector('.wins'))};
 $('#cv').onclick=go;
 ins.forEach((x,k)=>x.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(!done&&k<ins.length-1)ins[k+1].focus();else go()}});
}

// ---------- Rédaction : une carte postale à traduire ----------
const REDI=['user','clock','utensils','calendar','plane','activity','train','building','msg','briefcase','cart'];
const timbre=i=>`<span class="timbre" style="--t:${['#cf472b','#1668a0','#1f6b4a','#6b2d5c','#b9582f'][i%5]}"><span>${ic(REDI[i]||'pen')}</span></span>`;
const cachet='<svg class="cachet" viewBox="0 0 86 40" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="20" cy="20" r="17"/><circle cx="20" cy="20" r="11"/><path d="M40 10q6-5 12 0t12 0 12 0 9-2M40 18q6-5 12 0t12 0 12 0 9-2M40 26q6-5 12 0t12 0 12 0 9-2M40 34q6-5 12 0t12 0 12 0 9-2"/></g></svg>';
function rMenu(){
 if(RS.i!==null){redac(RS.i);return}
 exoPage('r',{title:'Rédaction',back:quizHub,stage:`<p class="big">Quelle carte envoyer&nbsp;?</p><p class="xdef">Choisis un texte français, traduis-le en italien, puis compare.</p>
  <div class="tiles">${RED.map((t,i)=>`<button class="tile" data-r="${i}">${cachet}${timbre(i)}<strong>${t.t}</strong><span>${t.m}</span></button>`).join('')}</div>`});
 V.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{haptic(8);RS.i=+b.dataset.r;quizHome()});
}
function redac(i){
 const t=RED[i];
 exoPage('r',{title:t.t,back:()=>{RS.i=null;quizHome()},stage:`<div class="post"><div class="ph2">${cachet}${timbre(i)}</div><p class="rtx">${nb(t.s.map(x=>x[0]).join(' '))}</p></div>
  <details class="vb"><summary>Vocabulaire utile</summary><div class="gl">${t.g.map(g=>`<span class="kw">${g[0]} → <b lang="it">${g[1]}</b></span>`).join('')}</div></details>
  <div class="papier"><textarea class="ta" id="rt" rows="8" placeholder="Ta traduction en italien…" spellcheck="false" autocapitalize="none" autocorrect="off" aria-label="Ta traduction en italien"></textarea></div>
  <div class="row end"><button class="ghost" id="rx">Effacer</button><button class="go" id="rv">Vérifier</button></div><div id="rr"></div>`});
 const ta=$('#rt');ta.value=RS.d[i]||'';ta.oninput=()=>{RS.d[i]=ta.value};
 $('#rx').onclick=()=>{ta.value='';RS.d[i]='';$('#rr').innerHTML='';ta.focus()};
 $('#rv').onclick=()=>{
  if(!ta.value.trim()){$('#rr').innerHTML='<p class="xnote">Écris d’abord ta traduction.</p>';return}
  const nt=' '+norm(ta.value)+' ';let n=0,ok=0;
  const h=t.s.map(x=>`<div class="rs"><div class="it" lang="it">${phrase(x[1])}</div><div>${x[2].map(k=>{const alts=k.split('|'),y=alts.some(a=>nt.includes(norm(a)));n++;if(y)ok++;return `<span class="kw ${y?'ok':'ko'}">${ic(y?'check':'x')}${alts[0]}</span>`}).join('')}</div></div>`).join('');
  $('#rr').innerHTML=verdict(ok>=n*.8,`<p>${ok===n?'Toutes les expressions attendues y sont.':`${ok} expression${ok>1?'s':''} attendue${ok>1?'s':''} sur ${n}. Un synonyme correct est possible.`}</p>`)+`<div class="corr">${h}</div>`;
  if(ok===n)coriandoli($('#rv'));$('#rr').scrollIntoView({block:'start',behavior:'smooth'})};
}
