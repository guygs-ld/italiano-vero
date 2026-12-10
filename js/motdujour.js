// Mot du jour : deviner un mot italien de 5 lettres en 5 essais, un nouveau mot chaque jour.
// Vert : bonne lettre au bon endroit (elle reste en place pour les essais suivants).
// L’indice (catégorie du mot) est affiché dès le départ. Les cases se retournent une à une à chaque essai.
// Jaune : la lettre est dans le mot, mais ailleurs. Gris : la lettre n’est pas dans le mot.
// Seuls les mots de 5 lettres de la liste de vocabulaire sont acceptés comme essais.

const WL=5,WT=5;

// Mots possibles : mots du vocabulaire de 5 lettres sans accent (article retiré).
// Mots empruntés à l’anglais ou au français : exclus du jeu.
const WOTD_EXCLU=['beige','gilet','hobby','jeans','mouse'];
let WOTD_LIST=null,WOTD_OK=null;
// Essais acceptés : uniquement les mots de 5 lettres de la liste de vocabulaire.
function wotdOk(){
 if(WOTD_OK)return WOTD_OK;
 WOTD_OK=new Set();
 allWords().forEach(w=>{const m=w[0].replace(/^(il|lo|la|i|gli|le) /,'').replace(/^l’/,'');if(/^[a-z]{5}$/.test(m))WOTD_OK.add(m)});
 return WOTD_OK;
}
function wotdList(){
 if(WOTD_LIST)return WOTD_LIST;
 const seen=new Set(),a=[];
 allWords().forEach(w=>{
  const m=w[0].replace(/^(il|lo|la|i|gli|le) /,'').replace(/^l’/,'');
  if(/^[a-z]{5}$/.test(m)&&!seen.has(m)&&w[3]!=='numeri'&&!WOTD_EXCLU.includes(m)){seen.add(m);a.push({m,w})}
 });
 a.sort((x,y)=>x.m.localeCompare(y.m));
 // Mélange fixe (toujours le même ordre) pour que les mots ne se suivent pas par ordre alphabétique.
 let s=20261210;const rnd=()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648};
 for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return WOTD_LIST=a;
}
// Pour l’instant, pas de limite : une fois le mot trouvé (ou raté), on peut enchaîner avec un autre.
// Mettre false pour revenir à un seul mot par jour.
const WOTD_ILLIMITE=true;

function wotdState(){
 const t=today();
 if(!S.wotd||S.wotd.d!==t){const l=wotdList(),e=l[dayNumber(t)%l.length];S.wotd={d:t,w:e.m,k:e.w[0],g:[],h:(S.wotd&&S.wotd.h)||[]};save()}
 return S.wotd;
}
// Mot suivant, au hasard, sans reprendre un des 150 derniers mots joués.
function wotdNext(){
 const l=wotdList(),cur=S.wotd?S.wotd.w:null;let h=((S.wotd&&S.wotd.h)||[]).concat(cur?[cur]:[]).slice(-150);
 let pool=l.filter(x=>!h.includes(x.m));if(!pool.length){h=cur?[cur]:[];pool=l.filter(x=>x.m!==cur)}
 const e=pool[Math.floor(Math.random()*pool.length)];
 S.wotd={d:today(),w:e.m,k:e.w[0],g:[],h};WCUR=[];save();
}
const wotdEntry=st=>wordByKey(st.k)||allWords().find(x=>x[0].endsWith(st.w));

// Couleurs d’un essai (gère les lettres en double comme Wordle).
function wotdScore(guess,ans){
 const r=Array(WL).fill('gr'),left={};
 for(let i=0;i<WL;i++){if(guess[i]===ans[i])r[i]='gn';else left[ans[i]]=(left[ans[i]]||0)+1}
 for(let i=0;i<WL;i++)if(r[i]!=='gn'&&left[guess[i]]){r[i]='ye';left[guess[i]]--}
 return r;
}
const wotdDone=st=>st.g.includes(st.w)||st.g.length>=WT;
const wotdWon=st=>st.g.includes(st.w);

let WCUR=[];      // lettres tapées pour l’essai en cours (hors lettres vertes fixées)
let WREV=-1;     // ligne qui vient d’être validée : ses cases se retournent une à une
let WPOP=-1;     // case qui vient d’être remplie : petit rebond
let WBUSY=false; // pendant l’animation, le clavier attend
let WTAP='';     // touche qui vient d’être pressée : petite animation
let wotdKeyH=null;
const WFLIP=220; // décalage entre deux cases (ms)

// État des touches du clavier d’après une liste d’essais (vert > jaune > gris).
function wotdKeys(gs,ans){
 const ks={};
 gs.forEach(g=>wotdScore(g,ans).forEach((c,i)=>{const o=ks[g[i]];if(c==='gn'||(c==='ye'&&o!=='gn')||!o)ks[g[i]]=c}));
 return ks;
}

// Indice au clavier : à partir du 3e essai, une lettre du mot pas encore trouvée est surlignée ;
// à partir du 4e essai, deux. Toujours les mêmes lettres pour un mot donné.
function wotdHints(st,ks){
 const n=st.g.length>=3?2:st.g.length>=2?1:0;if(!n)return new Set();
 const ls=[...new Set(st.w.split(''))].filter(c=>!ks[c]);
 let h=0;for(const c of st.w)h=(h*31+c.charCodeAt(0))>>>0;
 ls.sort((a,b)=>((a.charCodeAt(0)*h)%97)-((b.charCodeAt(0)*h)%97));
 return new Set(ls.slice(0,n));
}

function motDuJour(){
 jeu(true);
 const st=wotdState(),ans=st.w,done=wotdDone(st),rev=WREV;WREV=-1;
 const tap=WTAP;WTAP='';
 const pop=WPOP;WPOP=-1;
 // Lettres vertes déjà trouvées : elles restent en place dans la ligne suivante.
 const fixed=Array(WL).fill(null);
 st.g.forEach(g=>wotdScore(g,ans).forEach((c,i)=>{if(c==='gn')fixed[i]=g[i]}));
 const free=fixed.map((f,i)=>f?null:i).filter(i=>i!==null);
 WCUR=WCUR.slice(0,free.length);
 const cur=fixed.slice();free.forEach((p,j)=>cur[p]=WCUR[j]||'');
 // Les touches ne prennent leur couleur qu’une fois les cases retournées.
 const ks=wotdKeys(st.g,ans),ksPrev=rev>=0?wotdKeys(st.g.slice(0,-1),ans):ks;
 const hints=done?new Set():wotdHints(st,ks);
 const rows=[];
 for(let r=0;r<WT;r++){
  if(r<st.g.length){const sc=wotdScore(st.g[r],ans);rows.push(st.g[r].split('').map((c,i)=>`<span class="wc ${sc[i]}${r===rev?' rev':''}" style="--i:${i}">${c}</span>`).join(''))}
  else if(r===st.g.length&&!done)rows.push(cur.map((c,i)=>`<span class="wc ${fixed[i]?'gn fix'+(rev>=0?' late':''):c?'in':''}${i===pop?' pop':''}">${c||''}</span>`).join(''));
  else rows.push('<span class="wc"></span>'.repeat(WL));
 }
 const e=wotdEntry(st);
 const KB=['qwertyuiop','asdfghjkl','⏎zxcvbnm⌫'];
 const key=k=>k==='⏎'?`<button class="key wide${tap==='enter'?' tap':''}" data-k="enter" aria-label="Valider">${ic('enter')}</button>`
  :k==='⌫'?`<button class="key wide${tap==='back'?' tap':''}" data-k="back" aria-label="Effacer">${ic('back')}</button>`
  :`<button data-l="${k}" class="key${tap===k?' tap':''} ${ks[k]||''}${ks[k]!==ksPrev[k]?' late':''}${hints.has(k)?' hint':''}" data-k="${k}"${hints.has(k)?' aria-label="'+k+', indice : cette lettre est dans le mot"':''}>${k}</button>`;
 const kb=done?'':`<div class="kb">${KB.map(r=>`<div class="kr">${r.split('').map(key).join('')}</div>`).join('')}</div>`;
 const hint=e?`<span class="whint" aria-label="Indice : catégorie ${WC[e[3]].n}">${ic(IC[e[3]]||'help')}${WC[e[3]].n}</span>`:'';
 const end=done&&e?`<div class="fb wend${rev>=0?' late':''}"><p><strong>${wotdWon(st)?`Trovato ! En ${st.g.length} essai${st.g.length>1?'s':''}.`:'Pas cette fois.'}</strong> Le mot était <b>${e[0]}</b> ${spk(e[0])} : ${e[1]}.</p><p class="x">${e[2]}</p>${TR[e[0]]?`<p class="def">${TR[e[0]]}</p>`:''}${WOTD_ILLIMITE?`<div class="row end"><button class="go" id="wn">${ic('refresh')}Mot suivant</button></div>`:'<p class="def note">Un nouveau mot t’attend demain.</p>'}</div>`:'';
 V.innerHTML=`<div class="card wcard" id="wd"><div class="wtop"><button class="ghost icon" id="wb" aria-label="Retour">${ic('left')}</button><h2>Mot du jour</h2>${hint}</div><div class="wg" aria-label="Grille">${rows.map((r,i)=>`<div class="wr${i===st.g.length&&!done?' cur':''}">${r}</div>`).join('')}<p class="wtoast" id="wm" role="status"></p></div>${end}${kb}</div>`;
 $('#wb').onclick=()=>{render();scrollTo(0,0)};
 const nextWord=()=>{wotdNext();motDuJour()};
 if($('#wn'))$('#wn').onclick=nextWord;
 if(rev>=0){
  WBUSY=true;setTimeout(()=>{WBUSY=false},WFLIP*(WL-1)+700);
  // Une petite vibration à chaque case retournée, plus marquée pour une lettre verte ; une salve si c’est gagné.
  const sc=wotdScore(st.g[rev],ans);sc.forEach((c,i)=>setTimeout(()=>haptic(c==='gn'?18:c==='ye'?12:6),i*WFLIP+300));
  if(wotdWon(st))setTimeout(()=>haptic([25,60,25,60,50]),WFLIP*(WL-1)+900);
 }
 const toast=t=>{const m=$('#wm');m.textContent=t;m.classList.remove('show');void m.offsetWidth;m.classList.add('show')};
 const refuse=t=>{const r=$('.wr.cur');if(r){r.classList.remove('shake');void r.offsetWidth;r.classList.add('shake')}toast(t);haptic([30,50,30])};
 const press=k=>{
  if(WBUSY)return;
  if(wotdDone(st)){if(k==='enter'&&WOTD_ILLIMITE){haptic(10);nextWord()}return}
  if(k==='back'){haptic(8);WCUR.pop();WTAP='back';motDuJour();return}
  if(k==='enter'){
   if(WCUR.length<free.length){refuse('Il manque des lettres');return}
   const g=cur.join('');
   if(!wotdOk().has(g)){refuse(`« ${g} » n’est pas dans le vocabulaire`);return}
   haptic(12);st.g.push(g);WCUR=[];WREV=st.g.length-1;save();motDuJour();return}
  if(/^[a-z]$/.test(k)&&WCUR.length<free.length){haptic(8);WCUR.push(k);WPOP=free[WCUR.length-1];WTAP=k;motDuJour()}
 };
 V.querySelectorAll('.key').forEach(b=>b.onclick=()=>press(b.dataset.k));
 if(wotdKeyH)document.removeEventListener('keydown',wotdKeyH);
 wotdKeyH=ev=>{if(!$('#wd')){document.removeEventListener('keydown',wotdKeyH);wotdKeyH=null;return}if(ev.ctrlKey||ev.metaKey||ev.altKey)return;const k=ev.key==='Enter'?'enter':ev.key==='Backspace'?'back':ev.key.toLowerCase();if(k==='enter'||k==='back'||/^[a-z]$/.test(k)){ev.preventDefault();press(k)}};
 document.addEventListener('keydown',wotdKeyH);
}

// Petit aperçu (sans les lettres) pour l’écran Aujourd’hui.
function wotdMini(){
 const st=wotdState();
 return st.g.map(g=>`<div class="wr mini">${wotdScore(g,st.w).map(c=>`<span class="wc ${c}"></span>`).join('')}</div>`).join('');
}
