// Onglet S’entraîner (le premier, affiché à l’ouverture) : l’affiche de chaque exercice, puis questions, conjugaison et rédaction.
// (Mot du jour : motdujour.js · Mots mêlés : motsmeles.js · Cartes : vocabulaire.js · Dictée : dictee.js · cadre commun et vues partagées : exercice.js)
let QS=null;                 // exercice ouvert (q, c, v, d, r, e) ou null : les affiches
let QM='mix',CT='all',RS={i:null,d:{},g:[]};
const wr=q=>q.t||/\(.+\)/.test(q.q)||q.c==='pronomi';

function quizHub(){QS=null;RS.i=null;MM.cur=null;quizHome()}
function quizHome(){
 if(QS){({q:qMenu,c:cMenu,v:words,d:dictee,r:rMenu,e:mmMenu})[QS]();return}
 exo(null);const due=srsDue().length,st=wotdState(),fini=wotdDone(st);
 // Rappel discret : dernière sauvegarde absente ou vieille de plus de 30 jours.
 const rappel=(!S.bk||dayNumber(today())-dayNumber(S.bk)>30)&&Object.keys(S.srs).length>=20;
 V.innerHTML=`<div class="hub">${[
  ['m','Mot du jour',fini?(WOTD_ILLIMITE?'Passe au mot suivant':'Nouveau mot demain'):st.g.length?`Essai ${st.g.length+1} sur ${WT}`:`${WL} lettres, ${WT} essais`,'lettres'],
  ['q','Questions','Grammaire, 8 thèmes','portique'],
  ['c','Conjugaison',`${CJ.length} verbes, 4 temps`,'facade'],
  ['v','Cartes',due?`${due} mot${due>1?'s':''} à réviser`:'Tout le vocabulaire','cartes'],
  ['d','Dictée','Écoute, puis écris','radio'],
  ['r','Rédaction',`${RED.length} textes à traduire`,'lettre'],
  ['e','Mots mêlés',`Une grille par thème, ${mmThemes().length} thèmes`,'edicola']]
  .map(([x,t,s,a])=>`<button class="aff" data-x="${x}">${ART[a]}<span class="at"><strong>${t}</strong><span>${s}</span></span></button>`).join('')}</div>${rappel?'<p class="def note">Pense à <button class="link" id="br">sauvegarder ta progression</button> de temps en temps.</p>':''}`;
 V.querySelectorAll('.aff').forEach(b=>b.onclick=()=>{haptic(8);if(b.dataset.x==='m'){if(fini&&WOTD_ILLIMITE)wotdNext();motDuJour();scrollTo(0,0);return}QS=b.dataset.x;quizHome()});
 if($('#br'))$('#br').onclick=showBackup;
}

// ---------- Questions ----------
const CATX={presente:'io parlo',passato:'ho mangiato',futuro:'partirò',imperativo:'ascolta!',gerundio:'sto leggendo',pronomi:'lo vedo',accordi:'due case belle',prep:'al mercato'};
function qMenu(){
 exoPage('q',{title:'Questions',back:quizHub,stage:`<div class="intro"><p class="big">Quel thème&nbsp;?</p>${ART.portique}</div>`,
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

// ---------- Conjugaison : un verbe, un temps, un tableau de six lignes dont trois à compléter ----------
// [nom, à quoi sert le temps, exemple italien, sa traduction]
const CTN={pres:['Présent','Ce que je fais, maintenant ou d’habitude','io vado','je vais'],pc:['Passé composé','Ce que j’ai fait, une fois : c’est terminé','io sono andato','je suis allé'],
 imp:['Imparfait','Ce que je faisais, une habitude, un décor','io andavo','j’allais'],fut:['Futur','Ce que je ferai plus tard','io andrò','j’irai']};
const FIN={pres:{are:['o','i','a','iamo','ate','ano'],ere:['o','i','e','iamo','ete','ono'],ire:['o','i','e','iamo','ite','ono']},imp:['vo','vi','va','vamo','vate','vano'],fut:['ò','ai','à','emo','ete','anno']};
const PIT=PR.map(p=>p.split(' (')[0]),PFR=PR.map(p=>p.split(' (')[1].slice(0,-1));

// Comment la forme se construit, en étapes. Tout est calculé à partir des formes du verbe (js/donnees/conjugaison.js).
function formation(v,t){
 const it=x=>`<b lang="it">${x}</b>`,liste=a=>a.map(x=>it('-'+x)).join(', '),et=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' et '+a[a.length-1];
 const refl=/si$/.test(v.inf),base=refl?v.inf.slice(0,-2)+'e':v.inf,g=base.slice(-3),rad=base.slice(0,-3),e=refl?[`Commence par le pronom : ${it('mi, ti, si, ci, vi, si')}.`]:[];
 const coeur='Verbe irrégulier à ce temps : ses six formes sont à retenir.',part=s=>`Pars d’un radical particulier : ${it(s+'-')}.`,double=/i$/.test(rad)?` Le&nbsp;${it('i')} ne se double pas.`:'';
 if(t==='pc'){
  const reg=v.pp===rad+{are:'ato',ere:'uto',ire:'ito'}[g],es=v.aux==='e';
  e.push(`Mets ${it(es?'essere':'avere')} au présent.`,`Ajoute le participe${reg?'':' irrégulier'} : ${it(v.pp)}.`,es?`Accorde-le : ${it('-o')} ou ${it('-a')} au singulier, ${it('-i')} ou ${it('-e')} au pluriel. Écris le masculin ou le féminin, les deux sont acceptés.`:'Il ne change pas selon la personne.');
  return e;
 }
 const f=v[t].map(x=>refl?x.split(' ')[1]:x);
 if(t==='imp'){
  const s=f[0].slice(0,-2);if(!f.every((x,i)=>x===s+FIN.imp[i]))return [coeur];
  return e.concat(s===base.slice(0,-2)?`Enlève ${it('-re')} de l’infinitif : ${it(s+'-')}.`:part(s),`Ajoute ${liste(FIN.imp)}.`);
 }
 if(t==='fut'){
  const s=f[0].slice(0,-1),doux=/[cg]i$/.test(rad),r=g==='are'?(doux?rad.slice(0,-1):rad.replace(/([cg])$/,'$1h'))+'er':base.slice(0,-1);
  return e.concat(s!==r?part(s):g==='are'?`Change ${it('-are')} en ${it('-er')}${doux?`, sans le ${it('i')}`:''} : ${it(s+'-')}.`:`Enlève le ${it('-e')} final de l’infinitif : ${it(s+'-')}.`,`Ajoute ${liste(FIN.fut)}.`);
 }
 const isc=g==='ire'&&f[0]===rad+'isco',fin=isc?['isco','isci','isce','iamo','ite','iscono']:FIN.pres[g],s=f[0].slice(0,-1);
 const regle=fin.map(e=>(e[0]==='i'?(/i$/.test(rad)?rad.slice(0,-1):g==='are'?rad.replace(/([cg])$/,'$1h'):rad):rad)+e),n=[0,1,2,3,4,5],irr=n.filter(i=>f[i]!==regle[i]),ok=n.filter(i=>f[i]===regle[i]);
 if(!irr.length)return e.concat(`Enlève ${it('-'+g)} de l’infinitif : ${it(rad+'-')}.`,`Ajoute ${liste(fin)}.${double}`);
 if(f.every((x,i)=>x===s+FIN.pres[g][i]))return e.concat(part(s),`Ajoute ${liste(fin)}.`);
 if(!ok.length||rad.length<3)return [coeur];
 return e.concat(`Retiens ${et(irr.map(i=>it(PIT[i])))} : ces formes sont irrégulières.`,`Pour ${et(ok.map(i=>it(PIT[i])))}, suis la règle : ${it(rad+'-')} avec ${liste(ok.map(i=>fin[i]))}.${double}`);
}
// Forme affichée : la terminaison est en gras, pour repérer ce qui change d’une personne à l’autre (sauf verbes trop irréguliers).
function forme(v,t,i){
 const s=cjForms(v,t)[i].show,nu=(v.inf==='essere'&&t==='imp')||(t==='pres'&&/^(essere|avere|fare|dire|dare|stare|sapere|potere)$/.test(v.inf));
 const m=nu?null:t==='pc'?s.match(/^(.*?)([oi]\/[ae])$/):s.match(new RegExp(`^(.*..)(${t==='pres'?['o','i','[ae]','iamo','[aei]te','[ao]no'][i]:FIN[t][i]})$`));
 return `<span class="cjf" lang="it">${m?`${m[1]}<b>${m[2]}</b>`:s}</span>`;
}

function cMenu(){
 exoPage('c',{title:'Conjugaison',back:quizHub,stage:`<div class="intro"><p class="big">Quel temps&nbsp;?</p>${ART.facade}</div>`,
  body:`<div class="temps">${Object.keys(CTN).map(t=>{const [n,u,a,b]=CTN[t];return `<button class="tp" data-cj="${t}"><strong>${n}</strong><i lang="it">${CJT[t][0]}</i><span>${u}</span><span class="cjx"><b lang="it">${a}</b>${b}</span></button>`}).join('')}
   <button class="tp mix" data-cj="all"><strong>Tous les temps</strong><span>Un temps au hasard à chaque verbe</span></button></div>`});
 V.querySelectorAll('[data-cj]').forEach(b=>b.onclick=()=>{haptic(8);CT=b.dataset.cj;conj()});
}
function conj(){
 const ts=CT==='all'?Object.keys(CJT):[CT],t=ts[Math.floor(Math.random()*ts.length)],v=CJ[Math.floor(Math.random()*CJ.length)],f=cjForms(v,t);
 // Trois formes à trouver, au moins une au singulier et une au pluriel ; les trois autres servent de modèle.
 const n=1+Math.floor(Math.random()*2),hid=sh([0,1,2]).slice(0,n).concat(sh([3,4,5]).slice(0,3-n)).sort();
 exoPage('c',{title:'Conjugaison',back:quizHome,stage:`<div class="verbe" data-inf="${v.inf}" data-t="${t}"><p class="tps">${CTN[t][0]}<i lang="it">${CJT[t][0]}</i></p><p class="big"><span lang="it">${v.inf}</span> ${spk(v.inf)}</p><p class="sens">${v.fr}</p></div>`,
  body:`<p class="consigne">Écris les trois formes qui manquent.</p>
  <div class="tab">${PIT.map((p,i)=>`<div class="lg${hid.includes(i)?' trou':''}"><span class="pr"><b lang="it">${p}</b><span>${PFR[i]}</span></span><div class="cjc">${hid.includes(i)?`<input class="in" data-i="${i}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="${p} (${PFR[i]})">`:forme(v,t,i)}</div></div>`).join('')}</div>
  <div id="fb"></div><details class="aide"><summary>Comment se forme ce temps&nbsp;?</summary>${(e=>e.length>1?`<ol>${e.map(x=>`<li>${x}</li>`).join('')}</ol>`:`<p>${e[0]}</p>`)(formation(v,t))}</details>${act('cv','Vérifier')}`});
 const ins=[...V.querySelectorAll('input[data-i]')];curseur(ins[0]);let done=false;
 const go=()=>{
  if(done){conj();return}
  if(ins.every(x=>!x.value.trim())){ins[0].focus();return}
  done=true;let ko=0;
  ins.forEach(x=>{
   const i=+x.dataset.i,c=f[i],r=x.value.trim(),ok=c.ok.some(a=>norm(a)===norm(r)),bas=s=>s.toLowerCase().replace(/[’']/g,'’'),accent=ok&&!c.ok.some(a=>bas(a)===bas(r).replace(/\s+/g,' '));
   if(!ok)ko++;x.closest('.lg').classList.add(ok?'ok':'ko');
   x.parentNode.innerHTML=`<span class="mq">${ic(ok?'check':'x')}</span><span>${forme(v,t,i)}${ok?(accent?'<small>Attention à l’accent.</small>':''):`<small>${r?`Ta réponse : <s lang="it">${esc(r)}</s>`:'Pas de réponse'}</small>`}</span>`;
  });
  $('#fb').innerHTML=verdict(!ko,`<p>${ko?`${ko===1?'Une forme est corrigée':ko+' formes sont corrigées'} dans le tableau.`:'Les trois formes sont justes.'}</p>`,ko===1,gagne((ins.length-ko)*GAINS.forme));
  if(ko)V.querySelector('.aide').open=true;
  $('#cv').textContent='Nouveau verbe';$('#cv').focus({preventScroll:true});montre()};
 $('#cv').onclick=go;
 ins.forEach((x,k)=>x.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(!done&&k<ins.length-1)ins[k+1].focus();else go()}});
}

// ---------- Rédaction : une carte postale à traduire ----------
const REDI=['user','clock','utensils','calendar','plane','activity','train','building','msg','briefcase','cart'];
const timbre=i=>`<span class="timbre" style="--t:${['#7d3b2c','#2f4a60','#3f5546','#5a4152','#8a6a3a'][i%5]}"><span>${ic(REDI[i]||'pen')}</span></span>`;
const cachet='<svg class="cachet" viewBox="0 0 86 40" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="20" cy="20" r="17"/><circle cx="20" cy="20" r="11"/><path d="M40 10q6-5 12 0t12 0 12 0 9-2M40 18q6-5 12 0t12 0 12 0 9-2M40 26q6-5 12 0t12 0 12 0 9-2M40 34q6-5 12 0t12 0 12 0 9-2"/></g></svg>';
function rMenu(){
 if(RS.i!==null){redac(RS.i);return}
 exoPage('r',{title:'Rédaction',back:quizHub,stage:`<p class="big">Quel texte traduire&nbsp;?</p><p class="xdef">Écris-le en italien, puis compare avec le corrigé.</p>
  <div class="tiles">${RED.map((t,i)=>`<button class="tile" data-r="${i}">${cachet}${timbre(i)}<strong>${t.t}</strong><span>${t.m}</span></button>`).join('')}</div>`});
 V.querySelectorAll('.tile').forEach(b=>b.onclick=()=>{haptic(8);RS.i=+b.dataset.r;quizHome()});
}
// Pendant l’écriture : la phrase à traduire maintenant ressort, et le texte défile jusqu’à elle (elle avance avec les points tapés).
function suitPhrase(){
 const ta=$('#rt'),P=V.querySelectorAll('.rtx span');if(!ta||!P.length)return;
 const points=t=>(t.match(/[.!?…]+(?=\s|$)/g)||[]).length,fait=points(ta.value.slice(0,ta.selectionStart));
 let n=0;for(let c=points(P[0].textContent);n<P.length-1&&fait>=c;c+=points(P[n].textContent))n++;
 P.forEach((p,k)=>p.classList.toggle('la',k===n));
 if(document.body.dataset.ecrit){const b=V.querySelector('.post');b.scrollTo({top:Math.max(0,P[n].offsetTop-14),behavior:'smooth'})}
}
function redac(i){
 const t=RED[i];
 exoPage('r',{title:t.t,back:()=>{RS.i=null;quizHome()},stage:`<div class="post"><div class="ph2">${cachet}${timbre(i)}</div><p class="rtx">${t.s.map(x=>`<span>${nb(x[0])}</span>`).join(' ')}</p></div>
  <details class="vb"><summary>Vocabulaire utile</summary><div class="gl">${t.g.map(g=>`<span class="kw">${g[0]} → <b lang="it">${g[1]}</b></span>`).join('')}</div></details>
  <div class="papier"><textarea class="ta" id="rt" rows="8" placeholder="Ta traduction en italien…" spellcheck="false" autocapitalize="none" autocorrect="off" aria-label="Ta traduction en italien"></textarea></div>
  <div class="row end"><button class="ghost" id="rx">Effacer</button><button class="go" id="rv">Vérifier</button></div><div id="rr"></div>`});
 const ta=$('#rt');ta.value=RS.d[i]||'';ta.oninput=()=>{RS.d[i]=ta.value;suitPhrase()};ta.onclick=ta.onkeyup=suitPhrase;
 $('#rx').onclick=()=>{ta.value='';RS.d[i]='';$('#rr').innerHTML='';curseur(ta)};
 $('#rv').onmousedown=e=>e.preventDefault();   // le bouton ne bouge pas avant le clic (le clavier se fermerait)
 $('#rv').onclick=()=>{
  ta.blur();delete document.body.dataset.ecrit;cale();
  if(!ta.value.trim()){$('#rr').innerHTML='<p class="xnote">Écris d’abord ta traduction.</p>';return}
  const nt=' '+norm(ta.value)+' ';let n=0,ok=0;
  const h=t.s.map(x=>`<div class="rs"><div class="it" lang="it">${phrase(x[1])}</div><div>${x[2].map(k=>{const alts=k.split('|'),y=alts.some(a=>nt.includes(norm(a)));n++;if(y)ok++;return `<span class="kw ${y?'ok':'ko'}">${ic(y?'check':'x')}${alts[0]}</span>`}).join('')}</div></div>`).join('');
  // Un texte ne rapporte des grains qu’une fois.
  const bon=ok>=n*.8,neuf=bon&&!RS.g.includes(i);if(neuf)RS.g.push(i);
  $('#rr').innerHTML=verdict(bon,`<p>${ok===n?'Toutes les expressions attendues y sont.':`${ok} expression${ok>1?'s':''} attendue${ok>1?'s':''} sur ${n}. Un synonyme correct est possible.`}</p>`,ok>=n/2,neuf?gagne(GAINS.redaction):'')+`<div class="corr">${h}</div>`;
  $('#rr').scrollIntoView({block:'start',behavior:'smooth'})};
}
