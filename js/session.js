// Onglet Aujourd’hui : session du jour et mot du jour.
// La session enchaîne, en 5 minutes environ : les mots à réviser, 4 mots nouveaux,
// 3 questions de grammaire et une dictée. Pas de points ni de série : juste le travail du jour.

const SES_MAXDUE=12,SES_NEW=4,SES_Q=3;
let SES=null;

function todayView(){
 const due=srsDue().length,done=S.ses===today(),st=wotdState(),wd=wotdDone(st);
 const remind=(!S.bk||dayNumber(today())-dayNumber(S.bk)>30)&&Object.keys(S.srs).length>=20;
 V.innerHTML=`<div class="card hero"><h2>Session du jour</h2>
  <p class="def">Environ 5 minutes : ${due?`<b>${Math.min(due,SES_MAXDUE)} mot${due>1?'s':''} à réviser</b>, `:''}${SES_NEW} mots nouveaux, ${SES_Q} questions de grammaire${canSay?' et une dictée':''}.</p>
  ${done?`<p class="def note">${ic('check')} Session faite aujourd’hui. Tu peux en refaire une si tu veux.</p>`:''}
  <div class="row"><button class="go" id="ss">${ic('play')}${done?'Refaire une session':'Commencer'}</button></div></div>
  <div class="card"><h2>Mot du jour</h2>
  ${wd?`<div class="wg small">${wotdMini()}</div>${WOTD_ILLIMITE?`<p class="def">${wotdWon(st)?'Trouvé':'Pas trouvé'} : <b>${st.w}</b>. Tu peux enchaîner avec un autre mot.</p><div class="row"><button class="go" id="wo">${ic('refresh')}Mot suivant</button></div>`:`<p class="def">${wotdWon(st)?'Trouvé':'Pas trouvé'} aujourd’hui. Un nouveau mot t’attend demain.</p><div class="row"><button class="ghost" id="wo">Revoir le mot</button></div>`}`
     :`<p class="def">Devine le mot italien de 5 lettres en 5 essais.${st.g.length?` (${st.g.length} essai${st.g.length>1?'s':''} sur 5)`:''}</p><div class="row"><button class="go" id="wo">${ic('grid')}${st.g.length?'Continuer':'Jouer'}</button></div>`}</div>
  ${remind?`<p class="def note">Pense à <button class="link" id="br">sauvegarder ta progression</button> de temps en temps.</p>`:''}`;
 $('#ss').onclick=sesStart;
 $('#wo').onclick=()=>{if(wd&&WOTD_ILLIMITE)wotdNext();motDuJour();scrollTo(0,0)};
 if($('#br'))$('#br').onclick=showBackup;
}

function sesStart(){
 const steps=[];
 srsDue().slice(0,SES_MAXDUE).forEach(k=>steps.push({t:'card',w:wordByKey(k)}));
 srsNew(SES_NEW).forEach(w=>steps.push({t:'new',w}));
 const qs=sh(Object.keys(Q).flatMap(k=>Q[k])).slice(0,SES_Q);
 qs.forEach(q=>steps.push({t:'q',q}));
 if(canSay)steps.push({t:'dic',item:dicteePick('court')});
 SES={steps,i:0,again:new Set(),seen:0};
 sesStep();
}

function sesStep(){
 const s=SES.steps[SES.i];
 if(!s){sesEnd();return}
 const prog=`<div class="sp"><span>${SES.i+1} / ${SES.steps.length}</span><div class="bar"><i style="width:${Math.round(SES.i/SES.steps.length*100)}%"></i></div></div>`;
 V.innerHTML=`<button class="ghost back" id="sq">${ic('left')}Quitter</button>${prog}<div class="card" id="sc"></div>`;
 $('#sq').onclick=()=>{SES=null;render()};
 const el=$('#sc'),next=()=>{SES.i++;sesStep();scrollTo(0,0)};
 if(s.t==='new')sesNew(el,s.w,next);
 else if(s.t==='card')sesCard(el,s.w,next);
 else if(s.t==='q')sesQuestion(el,s.q,next);
 else dicteeCard(el,s.item,{nextLabel:'Terminer',onNext:next});
}

// Mot nouveau : on le découvre, il revient demain en révision.
function sesNew(el,w,next){
 el.innerHTML=`<p class="lbl">Mot nouveau</p><div class="fc"><div class="flash static"><span class="w">${w[0]}</span>${pl(w,w[3])?`<small>Pluriel : ${pl(w,w[3])}</small>`:''}<span class="tr">${w[1]}</span><span class="ph">${w[2]}</span>${TR[w[0]]?`<small>${TR[w[0]]}</small>`:''}</div><span class="tools">${star(w[0])}${spk(w[0])}${spk(w[2],'msg')}</span></div>
 <p class="def note">Il reviendra demain dans ta révision.</p><div class="row end"><button class="go" id="nx">Continuer</button></div>`;
 srsLearn(w[0]);
 $('#nx').onclick=next;$('#nx').focus();
}

// Mot à réviser : on tape la traduction (sens au hasard).
function sesCard(el,w,next){
 const itf=Math.random()<.5,front=itf?w[0]:w[1],back=itf?w[1]:w[0];
 el.innerHTML=`<p class="lbl">Révision</p><div class="fc"><div class="flash static"><span class="w">${front}</span><small>${itf?'Que veut dire ce mot ?':'Comment dit-on en italien ?'}</small></div><span class="tools">${itf?spk(w[0]):''}</span></div>
 <div class="ig"><input class="in" id="an" placeholder="Ta réponse" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Ta réponse"><button class="go" id="ck">Vérifier</button></div><div id="fb"></div>`;
 const an=$('#an');an.focus();let done=false;
 const go=()=>{
  if(done){next();return}
  done=true;an.disabled=true;
  const ok=!!an.value.trim()&&same(an.value,back);
  let msg;
  if(ok)msg=srsQuand(srsOk(w[0]));
  else{srsKo(w[0]);if(!SES.again.has(w[0])){SES.again.add(w[0]);SES.steps.push({t:'card',w})}msg='Il reviendra à la fin de la session.'}
  $('#fb').innerHTML=`<div class="fb"><p><strong>${ok?'Bravo !':'Pas tout à fait.'}</strong> ${ok?'':`Réponse : <b>${back}</b>. `}${msg}</p><p class="x">${w[2]} ${spk(w[2],'msg')}</p>${TR[w[0]]?`<p class="def">${TR[w[0]]}</p>`:''}</div>`;
  $('#ck').textContent='Continuer';$('#ck').focus();
 };
 $('#ck').onclick=go;an.onkeydown=e=>{if(e.key==='Enter')go()};
}

// Question de grammaire (choix multiple, ou réponse à écrire).
function sesQuestion(el,q,next){
 const txt=q.q.replace('___','<span class="gap" id="gp">&nbsp;&nbsp;&nbsp;</span>'),idx=sh([0,1,2]);
 el.innerHTML=`<p class="lbl">Grammaire</p><p class="q">${txt}</p>${q.t?`<div class="ig"><input class="in" id="wa" placeholder="Ta réponse" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Ta réponse"><button class="go" id="wk">Valider</button></div>`:`<div class="opts">${idx.map(k=>`<button class="opt" data-k="${k}">${q.o[k]}</button>`).join('')}</div>`}<div id="fb"></div>`;
 const fin=(good,ans)=>{const g=$('#gp');if(g){g.textContent=ans;g.className='gap '+(good?'ok':'ko')}
  $('#fb').innerHTML=`<div class="fb"><p><strong>${good?'Bravo !':'Pas tout à fait.'}</strong> ${good?'':`Réponse : <b>${ans}</b>. `}${q.e}</p><p class="x">${q.x}</p></div><div class="row end"><button class="go" id="nx">Continuer</button></div>`;
  $('#nx').onclick=next;$('#nx').focus()};
 if(q.t){const wa=$('#wa');wa.focus();const go=()=>{if(!wa.value.trim())return;wa.disabled=true;$('#wk').disabled=true;fin(norm(wa.value)===norm(q.ans),q.ans)};$('#wk').onclick=go;wa.onkeydown=e=>{if(e.key==='Enter')go()}}
 else el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;el.querySelectorAll('.opt').forEach(x=>{x.disabled=true;const i=+x.dataset.k;if(i===q.a)x.classList.add('ok');else if(i===k)x.classList.add('ko')});fin(k===q.a,q.o[q.a])});
}

function sesEnd(){
 S.ses=today();save();SES=null;
 const tomorrow=srsDueOn(addDays(today(),1)),st=wotdState();
 V.innerHTML=`<div class="card hero"><h2>Session terminée</h2><p class="def">C’est fait pour aujourd’hui. Demain, ${tomorrow?`${tomorrow} mot${tomorrow>1?'s':''} à réviser`:'pas de mot à réviser'}.</p>
 <div class="row">${wotdDone(st)&&!WOTD_ILLIMITE?'':`<button class="go" id="wo">${ic('grid')}Mot du jour</button>`}<button class="ghost" id="bh">Retour</button></div></div>`;
 if($('#wo'))$('#wo').onclick=()=>{if(wotdDone(st)&&WOTD_ILLIMITE)wotdNext();motDuJour();scrollTo(0,0)};
 $('#bh').onclick=()=>{render();scrollTo(0,0)};
}
