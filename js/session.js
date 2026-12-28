// Onglet Aujourd’hui : session du jour et mot du jour.
// La session enchaîne, en 5 minutes environ : les mots à réviser, 4 mots nouveaux,
// 3 questions de grammaire et une dictée. Pas de points ni de série : juste le travail du jour.

const SES_MAXDUE=12,SES_NEW=4,SES_Q=3;
let SES=null;

function todayView(){
 const due=srsDue().length,done=S.ses===today(),st=wotdState(),wd=wotdDone(st);
 const remind=(!S.bk||dayNumber(today())-dayNumber(S.bk)>30)&&Object.keys(S.srs).length>=20;
 const grille=wd||st.g.length;
 V.innerHTML=`<section class="poster" data-x="s"><div class="pt"><h2>Session du jour</h2>
  <p>${due?`<b>${Math.min(due,SES_MAXDUE)} mot${due>1?'s':''} à réviser</b>, `:''}${SES_NEW} mots nouveaux, ${SES_Q} questions de grammaire${canSay?' et une dictée':''}. Environ 5 minutes.</p>
  ${done?`<p class="fait">${ic('check')}Session faite aujourd’hui</p>`:''}
  <button class="go big" id="ss">${ic('play')}${done?'Refaire une session':'Commencer'}</button></div>${ART.colline}</section>
  <section class="poster" data-x="m"><div class="pt"><h2>Mot du jour</h2>
  ${wd?(WOTD_ILLIMITE?`<p>${wotdWon(st)?'Trouvé':'Pas trouvé'} : <b lang="it">${st.w}</b>. Tu peux enchaîner avec un autre mot.</p>`:`<p>${wotdWon(st)?'Trouvé':'Pas trouvé'} aujourd’hui. Un nouveau mot t’attend demain.</p>`)
     :`<p>Un mot italien de 5 lettres, 5 essais${st.g.length?` (${st.g.length} essai${st.g.length>1?'s':''} déjà joué${st.g.length>1?'s':''})`:''}.</p>`}
  <button class="go big" id="wo">${wd?(WOTD_ILLIMITE?ic('refresh')+'Mot suivant':'Revoir le mot'):ic('grid')+(st.g.length?'Continuer':'Jouer')}</button></div>${grille?`<div class="wg small">${wotdMini()}</div>`:ART.lettres}</section>
  ${remind?`<p class="def note">Pense à <button class="link" id="br">sauvegarder ta progression</button> de temps en temps.</p>`:''}`;
 $('#ss').onclick=sesStart;
 $('#wo').onclick=()=>{if(wd&&WOTD_ILLIMITE)wotdNext();motDuJour();scrollTo(0,0)};
 if($('#br'))$('#br').onclick=showBackup;
}

function sesStart(){
 dessinsCharge();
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
 const n=SES.steps.length,o={prog:`<div class="xp" role="img" aria-label="Étape ${SES.i+1} sur ${n}">${SES.steps.map((_,i)=>`<i${i<SES.i?' class="f"':i===SES.i?' class="c"':''}></i>`).join('')}</div>`,back:()=>{SES=null;render()}};
 const next=()=>{SES.i++;sesStep()};
 if(s.t==='new')sesNew(s.w,o,next);
 else if(s.t==='card')carteView(s.w,{...o,title:'Révision',itf:Math.random()<.5,focus:true,empty:'Je ne sais pas',next,nextLabel:'Continuer',
  ok:w=>srsQuand(srsOk(w[0])),
  ko:w=>{srsKo(w[0]);if(!SES.again.has(w[0])){SES.again.add(w[0]);SES.steps.push({t:'card',w})}return 'Il reviendra à la fin de la session.'}});
 else if(s.t==='q')questionView(s.q,{...o,title:'Grammaire',write:!!s.q.t,next,nextLabel:'Continuer'});
 else dicteeView(s.item,{...o,title:'Dictée',nextLabel:'Terminer',onNext:next});
}

// Mot nouveau : on le découvre, il revient demain en révision.
function sesNew(w,o,next){
 dessinsCharge();
 exoPage('v',{...o,title:'Mot nouveau',stage:`<div class="fc"><i></i><i></i><div class="flip"><div class="face av">${carteCoin(w)}<span class="tools">${star(w[0])}${spk(w[0])}${w[2]?spk(w[2],'msg'):''}</span>${carteDos(w,dessinTire(w[0]))}</div></div></div><p class="xnote">Il reviendra demain dans ta révision.</p>${ART.citrons}`,body:act('nx','Continuer')});
 srsLearn(w[0]);
 $('#nx').onclick=next;$('#nx').focus({preventScroll:true});
}

function sesEnd(){
 S.ses=today();save();SES=null;exo(null);
 const tomorrow=srsDueOn(addDays(today(),1)),st=wotdState();
 V.innerHTML=`<section class="poster" data-x="s"><div class="pt"><h2>Session terminée</h2><p>C’est fait pour aujourd’hui. Demain, ${tomorrow?`${tomorrow} mot${tomorrow>1?'s':''} à réviser`:'pas de mot à réviser'}.</p>
 <div class="row">${wotdDone(st)&&!WOTD_ILLIMITE?'':`<button class="go big" id="wo">${ic('grid')}Mot du jour</button>`}<button class="ghost" id="bh">Retour</button></div></div>${ART.colline}</section>`;
 if($('#wo'))$('#wo').onclick=()=>{if(wotdDone(st)&&WOTD_ILLIMITE)wotdNext();motDuJour();scrollTo(0,0)};
 $('#bh').onclick=()=>{render();scrollTo(0,0)};
}
