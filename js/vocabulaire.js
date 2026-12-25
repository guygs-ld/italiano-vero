// Onglet Vocabulaire, pluriels automatiques et cartes de vocabulaire.
function adjPl(it){const n=it.split('/')[0];if(['blu','rosa','viola'].includes(n))return n+' (invariable)';if(/ico$/.test(n)){const b=n.slice(0,-2);return `${b}ci / ${b}che`}if(/(co|go)$/.test(n)){const b=n.slice(0,-2),h=n.endsWith('co')?'ch':'gh';return `${b}${h}i / ${b}${h}e`}if(/io$/.test(n)){const b=n.slice(0,-1);return `${b} / ${b}e`}if(/o$/.test(n)){const b=n.slice(0,-1);return `${b}i / ${b}e`}if(/e$/.test(n))return n.slice(0,-1)+'i';return null}
function pl(w,k){const it=w[0];if(PLO[it])return PLO[it];if(NP.includes(it))return null;
 const m=it.match(/^(il|lo|la|i|gli|le) (.+)$/)||it.match(/^(l’)(.+)$/);
 if(!m){if(/ì$/.test(it))return 'i '+it;return WC[k]&&WC[k].adj?adjPl(it):null}
 const a=m[1],parts=m[2].split(' ');if(a==='i'||a==='gli'||a==='le')return null;
 const n=parts[0],tail=parts.slice(1).join(' '),f=a==='la'||(a==='l’'&&/a$/.test(n));let p;
 if(/[àèìòù]$/.test(n))p=n;
 else if(/[cg]a$/.test(n))p=n.slice(0,-1)+'he';
 else if(/[^aeiou][cg]ia$/.test(n))p=n.slice(0,-2)+'e';
 else if(/(co|go)$/.test(n))p=n.slice(0,-2)+(/ico$/.test(n)?'ci':n.endsWith('co')?'chi':'ghi');
 else if(/io$/.test(n))p=n.slice(0,-1);
 else if(/o$/.test(n))p=n.slice(0,-1)+'i';
 else if(/ie$/.test(n))p=n.slice(0,-1);
 else if(/a$/.test(n))p=n.slice(0,-1)+'e';
 else if(/e$/.test(n))p=n.slice(0,-1)+'i';
 else p=n;
 return (f?'le':a==='il'?'i':'gli')+' '+p+(tail?' '+tail:'')}
// Mot qui s’emploie au pluriel : écrit avec i, gli ou le dans les données.
const plOnly=w=>/^(i|gli|le) /.test(w[0]);
let VF=false;
// Onglet Vocabulaire. Pour rester rapide avec ~1 800 mots :
// - le tri alphabétique est fait une seule fois ;
// - une catégorie fermée n’est pas construite : son tableau est créé à la première ouverture ;
// - la recherche utilise un index préparé une fois, et attend que l’on ait fini de taper.
let VSORTED=false,VINDEX=null,VTIMER=0;
function vocabSort(){
 if(VSORTED)return;VSORTED=true;
 // Tri alphabétique automatique (sans tenir compte de l’article ni des accents) : les nouveaux mots sont rangés tout seuls.
 const coll=new Intl.Collator('it'),K=new Map();
 Object.values(WC).forEach(c=>{c.w.forEach(w=>K.set(w,noart(norm(w[0]))));c.w.sort((a,b)=>coll.compare(K.get(a),K.get(b))||coll.compare(a[0],b[0]))});
}
// Index de recherche : pour chaque mot, l’italien sans article, le français et le pluriel, normalisés.
const vocabIndex=()=>VINDEX||(VINDEX=new Map(allWords().map(w=>[w[0],[noart(norm(w[0])),norm(w[0]),norm(w[1]),norm(pl(w,w[3])||'')]])));
function vocabMatch(w,n){
 const x=vocabIndex().get(w[0]);if(!x)return false;
 // Une seule lettre : mots qui commencent par cette lettre ; sinon, recherche dans le mot, la traduction et le pluriel.
 return n.length===1?x[0].startsWith(n)||x[2].startsWith(n):x[1].includes(n)||x[2].includes(n)||x[3].includes(n);
}
function vocab(){
 vocabSort();
 const ks=Object.keys(WC).sort((a,b)=>(b==='general')-(a==='general')||WC[a].n.localeCompare(WC[b].n,'fr'));
 V.innerHTML=`<div class='toolbar'><label class='field'>${ic('search')}<input class='in' id='sr' type='search' placeholder='Chercher un mot…' aria-label='Chercher un mot'></label><button class='ghost tog' id='vf' aria-pressed='${VF}'>${ic('star')}Favoris</button></div><div id='vl'></div>`;
 // Colonne Singulier : le mot au singulier. Un mot qui s’emploie au pluriel (gli occhiali, le forbici…)
 // est écrit avec son article pluriel dans les données : il s’affiche dans la colonne Pluriel.
 const table=(k,r)=>T(['Singulier','Pluriel','Français'],r.map(w=>plOnly(w)?[star(w[0])+' —',w[0],w[1]]:[star(w[0])+' '+w[0],pl(w,k)||'—',w[1]]));
 const draw=q=>{
  const n=norm(q.trim()),filt=!!n||VF;
  const html=ks.map(k=>{
   const r=filt?WC[k].w.filter(w=>(!VF||S.fav.w.includes(w[0]))&&(!n||vocabMatch(w,n))):WC[k].w;
   return r.length?`<details class='card sec' data-k='${k}'${filt?' open':''}><summary><span class='ci'>${ic(IC[k])}</span><h2>${WC[k].n}</h2><span class='cnt'>${r.length}</span></summary><div class='sb'>${filt?table(k,r):''}</div></details>`:'';
  }).join('');
  $('#vl').innerHTML=html||(VF?`<p class='def empty'>Aucun favori pour l’instant : touche l’étoile à côté d’un mot.</p>`:`<p class='def empty'>Aucun mot trouvé.</p>`);
  if(!filt)$('#vl').querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{const b=d.querySelector('.sb');if(d.open&&!b.firstChild)b.innerHTML=table(d.dataset.k,WC[d.dataset.k].w)}));
 };
 draw('');
 $('#sr').oninput=e=>{clearTimeout(VTIMER);const v=e.target.value;VTIMER=setTimeout(()=>draw(v),150)};
 $('#vf').onclick=()=>{VF=!VF;vocab()};
}
// Cartes de vocabulaire (S’entraîner > Cartes). Chaque réponse tapée alimente la révision espacée (revision.js).
// La carte elle-même (recto, verso, réponse) est dans exercice.js : carteView.
function words(){
 W.dir=W.dir||'it';
 const src=()=>{
  if(W.cat==='__fav')return allWords().filter(x=>S.fav.w.includes(x[0]));
  if(W.cat==='__due')return srsDue().map(wordByKey);
  if(W.cat&&WC[W.cat])return WC[W.cat].w.map(x=>[...x,W.cat]);
  return allWords()};
 const mkd=()=>{let d=src();if(!d.length){W.note=W.cat==='__due'?'Rien à réviser pour le moment : voici tous les mots.':'Aucun mot ici pour l’instant : tous les mots sont affichés.';d=allWords()}return sh(d)};
 if(!W.deck||W.dc!==(W.cat||'')){W.deck=mkd();W.dc=W.cat||'';W.i=0}
 const w=W.deck[W.i%W.deck.length],itf=W.dir==='it',note=W.note;W.note='';
 const next=tape=>{W.i++;if(W.i>=W.deck.length){W.deck=mkd();W.i=0}W.tape=!!tape;words()};
 const cats=Object.keys(WC).sort((a,b)=>(b==='general')-(a==='general')||WC[a].n.localeCompare(WC[b].n,'fr'));
 carteView(w,{title:'Cartes',back:quizHub,itf,note,focus:W.tape,empty:'Passer',onEmpty:()=>next(),next,
  ctrl:`<div class="toolbar"><select class="in" id="wc" aria-label="Catégorie"><option value="">Toutes les catégories</option><option value="__fav"${W.cat==='__fav'?' selected':''}>Mes favoris (${S.fav.w.length})</option><option value="__due"${W.cat==='__due'?' selected':''}>À réviser aujourd’hui (${srsDue().length})</option>${cats.map(k=>`<option value="${k}"${W.cat===k?' selected':''}>${WC[k].n}</option>`).join('')}</select><button class="ghost" id="wd2" aria-label="Changer de sens : ${itf?'italien vers français':'français vers italien'}">${itf?'IT → FR':'FR → IT'}</button></div>`,
  ok:x=>srsQuand(srsOk(x[0])),
  // Raté : à revoir aujourd’hui, et la carte revient 4 cartes plus loin.
  ko:x=>{srsKo(x[0]);W.deck.splice(W.i+4,0,x);return 'Ce mot reviendra dans quelques cartes.'}});
 $('#wc').onchange=e=>{W.cat=e.target.value||null;W.tape=false;words()};
 $('#wd2').onclick=()=>{W.dir=itf?'fr':'it';W.tape=false;words()};
}
