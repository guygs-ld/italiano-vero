// Mot du jour : deviner un mot italien de 5 lettres en 5 essais, un nouveau mot chaque jour.
// Vert : bonne lettre au bon endroit (elle reste en place pour les essais suivants).
// Jaune : la lettre est dans le mot, mais ailleurs. Gris : la lettre n’est pas dans le mot.

const WL=5,WT=5;

// Mots possibles : mots du vocabulaire de 5 lettres sans accent (article retiré).
// Mots empruntés à l’anglais ou au français : exclus du jeu.
const WOTD_EXCLU=['beige','gilet','hobby','jeans','mouse'];
let WOTD_LIST=null;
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
function wotdState(){
 const t=today();
 if(!S.wotd||S.wotd.d!==t){const l=wotdList(),e=l[dayNumber(t)%l.length];S.wotd={d:t,w:e.m,k:e.w[0],g:[]};save()}
 return S.wotd;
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

let WCUR=[];   // lettres tapées pour l’essai en cours (hors lettres vertes fixées)
let wotdKeyH=null;

function motDuJour(){
 const st=wotdState(),ans=st.w,done=wotdDone(st);
 // Lettres vertes déjà trouvées : elles restent en place dans la ligne suivante.
 const fixed=Array(WL).fill(null);
 st.g.forEach(g=>wotdScore(g,ans).forEach((c,i)=>{if(c==='gn')fixed[i]=g[i]}));
 const free=fixed.map((f,i)=>f?null:i).filter(i=>i!==null);
 WCUR=WCUR.slice(0,free.length);
 const cur=fixed.slice();free.forEach((p,j)=>cur[p]=WCUR[j]||'');
 // État des touches du clavier
 const ks={};st.g.forEach(g=>wotdScore(g,ans).forEach((c,i)=>{const o=ks[g[i]];if(c==='gn'||(c==='ye'&&o!=='gn')||(!o))ks[g[i]]=c}));
 const rows=[];
 for(let r=0;r<WT;r++){
  if(r<st.g.length){const sc=wotdScore(st.g[r],ans);rows.push(st.g[r].split('').map((c,i)=>`<span class="wc ${sc[i]}">${c}</span>`).join(''))}
  else if(r===st.g.length&&!done)rows.push(cur.map((c,i)=>`<span class="wc ${fixed[i]?'gn fix':c?'in':''}">${c||''}</span>`).join(''));
  else rows.push('<span class="wc"></span>'.repeat(WL));
 }
 const e=wotdEntry(st);
 const KB=['qwertyuiop','asdfghjkl','⏎zxcvbnm⌫'];
 const kb=done?'':`<div class="kb">${KB.map(r=>`<div class="kr">${r.split('').map(k=>k==='⏎'?`<button class="key wide" data-k="enter" aria-label="Valider">${ic('enter')}</button>`:k==='⌫'?`<button class="key wide" data-k="back" aria-label="Effacer">${ic('back')}</button>`:`<button class="key ${ks[k]||''}" data-k="${k}">${k}</button>`).join('')}</div>`).join('')}</div>`;
 const hint=!done&&st.g.length>=3&&e?`<p class="def note">Indice : catégorie « ${WC[e[3]].n} ».</p>`:'';
 const end=done&&e?`<div class="fb"><p><strong>${wotdWon(st)?`Trovato ! En ${st.g.length} essai${st.g.length>1?'s':''}.`:'Pas cette fois.'}</strong> Le mot était <b>${e[0]}</b> ${spk(e[0])} : ${e[1]}.</p><p class="x">${e[2]}</p>${TR[e[0]]?`<p class="def">${TR[e[0]]}</p>`:''}<p class="def note">Un nouveau mot t’attend demain.</p></div>`:'';
 V.innerHTML=`<button class="ghost back" id="wb">${ic('left')}Retour</button><div class="card" id="wd"><h2>Mot du jour</h2><p class="def">Trouve le mot italien de 5 lettres en 5 essais. Vert : bonne place · jaune : mauvaise place · gris : absente.</p><div class="wg" aria-label="Grille">${rows.map(r=>`<div class="wr">${r}</div>`).join('')}</div><p class="def note" id="wm" role="status"></p>${hint}${end}${kb}</div>`;
 $('#wb').onclick=()=>{render();scrollTo(0,0)};
 const press=k=>{
  if(wotdDone(st))return;
  if(k==='back'){WCUR.pop();motDuJour();return}
  if(k==='enter'){
   if(WCUR.length<free.length){$('#wm').textContent='Il manque des lettres.';return}
   st.g.push(cur.join(''));WCUR=[];save();motDuJour();return}
  if(/^[a-z]$/.test(k)&&WCUR.length<free.length){WCUR.push(k);motDuJour()}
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
