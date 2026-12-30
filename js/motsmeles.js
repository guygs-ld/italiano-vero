// Mots mêlés : une grille par catégorie de vocabulaire (thème Animaux → rien que des animaux). Décor : une page de jeux achetée à l’edicola.
// On glisse le doigt de la première à la dernière lettre (ou on touche la première, puis la dernière). Pas de chrono, pas d’erreur comptée.
// Une grille commencée reste là tant que l’appli est ouverte : on la reprend depuis le menu. Styles : css/motsmeles.css.
// Un seul niveau, le difficile (voulu par Guy, 30/12) : 11 mots dans les huit sens, même à l’envers. Grille plus haute que large, pour de grandes lettres.
const MMW=10,MMH=12,MMNB=11;                     // colonnes, lignes, mots
const MM={lg:'it',cur:null,p:{}};                // langue de la liste, thème ouvert, grilles commencées (par thème)
const MM8=[[1,0],[0,1],[1,1],[1,-1],[-1,0],[0,-1],[-1,-1],[-1,1]],MM_COUL=['#dba94a','#7fa892','#cf8a78','#86a3bd','#b49bb8'];

// ---------- Mots d’une catégorie ----------
// Sans article ni accent, un seul mot, 3 à 11 lettres ; « stanco/a » → stanco.
const mmLettres=s=>{const m=s.replace(/^(il|lo|la|i|gli|le) /,'').replace(/^l’/,'').split('/')[0].normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();return /^[a-z]{3,11}$/.test(m)?m:null};
const MMC={};
function mmMots(k){
 if(!MMC[k]){const vu=new Set();MMC[k]=WC[k].w.map(w=>({it:w[0],fr:w[1],m:mmLettres(w[0])})).filter(w=>w.m&&!vu.has(w.m)&&vu.add(w.m))}
 return MMC[k];
}
// Dans la liste, le premier sens suffit (« le chiot, le petit (animal) » → le chiot) ; la traduction entière s’affiche au toucher.
const mmCourt=s=>s.replace(/\s*\([^)]*\)/g,'').split(',')[0].trim();
const mmThemes=()=>Object.keys(WC).filter(k=>mmMots(k).length>=15).sort((a,b)=>WC[a].n.localeCompare(WC[b].n,'fr'));

// ---------- Fabriquer une grille ----------
// Places d’un mot dans la grille, dans les huit sens (« début-fin », la plus petite case d’abord : un palindrome ne compte qu’une fois).
function mmPlaces(g,m){
 const r=new Set();
 for(let i=0;i<g.length;i++)if(g[i]===m[0])for(const [dx,dy] of MM8){
  const x=i%MMW,y=i/MMW|0,X=x+dx*(m.length-1),Y=y+dy*(m.length-1);if(X<0||Y<0||X>=MMW||Y>=MMH)continue;
  let k=1;while(k<m.length&&g[i+k*(dx+dy*MMW)]===m[k])k++;
  if(k===m.length){const j=Y*MMW+X;r.add(Math.min(i,j)+'-'+Math.max(i,j))}
 }
 return r;
}
const MM_NON=['culo','figa','cazzo','merda','troia','negro','pute','bite','nazi'];   // à ne pas former par hasard en remplissant
function mmGrille(cat){
 const tous=mmMots(cat),ALEA='eeeeeaaaaaiiiioooonnnlllrrrtttsssccddppuummvvgghfbqz';
 for(let essai=0;essai<200;essai++){
  // Choix : pas de mot contenu dans un autre, un seul mot de trois lettres.
  const pris=[];for(const w of sh(tous)){if(pris.length===MMNB)break;if(w.m.length===3&&pris.some(p=>p.m.length===3)||pris.some(p=>p.m.includes(w.m)||w.m.includes(p.m)))continue;pris.push(w)}
  const g=Array(MMW*MMH).fill(''),mots=[];let ordre=[];
  for(const w of [...pris].sort((a,b)=>b.m.length-a.m.length)){
   if(!ordre.length)ordre=sh(MM8);
   let mieux=null;
   for(const [dx,dy] of [ordre[0],...sh(MM8)]){
    for(let t=0;t<90;t++){
     const x=Math.floor(Math.random()*MMW),y=Math.floor(Math.random()*MMH),L=w.m.length-1,X=x+dx*L,Y=y+dy*L;if(X<0||Y<0||X>=MMW||Y>=MMH)continue;
     let croise=0,ok=true;for(let k=0;k<=L&&ok;k++){const c=g[(y+dy*k)*MMW+x+dx*k];if(c){if(c===w.m[k])croise++;else ok=false}}
     if(ok&&croise<2&&(!mieux||croise>mieux.croise))mieux={x,y,dx,dy,croise};
    }
    if(mieux)break;
   }
   if(!mieux)break;
   ordre.shift();const {x,y,dx,dy}=mieux,c=[...w.m].map((l,k)=>{const i=(y+dy*k)*MMW+x+dx*k;g[i]=l;return i});
   mots.push({...w,a:c[0],b:c[c.length-1],ok:-1});
  }
  if(mots.length<MMNB||mots.some(w=>mmPlaces(g,w.m).size!==1))continue;
  const avant=tous.map(w=>mmPlaces(g,w.m).size);
  for(let t=0;t<40;t++){
   const p=g.map(c=>c||ALEA[Math.floor(Math.random()*ALEA.length)]);
   // Le remplissage n’ajoute aucun mot du thème : chaque mot de la liste n’est qu’à un endroit.
   if(tous.every((w,i)=>mmPlaces(p,w.m).size===avant[i])&&MM_NON.every(m=>!mmPlaces(p,m).size))return {cat,g:p,mots:sh(mots),n:0};
  }
 }
 return null;
}

// ---------- Choix du thème ----------
function mmMenu(){
 if(MM.cur){mmJeu();return}
 const reste=k=>{const p=MM.p[k];return p&&p.n?`<i>${p.n} sur ${p.mots.length}</i>`:''};
 exoPage('e',{title:'Mots mêlés',back:quizHub,stage:`<div class="intro"><p class="big">Quel thème&nbsp;?</p>${ART.edicola}</div>`,
  body:`<p class="mm-aide">${MMNB} mots cachés dans tous les sens, même à l’envers.</p>
  <div class="sc" role="group" aria-label="Langue de la liste">${[['it','Liste en italien'],['fr','Liste en français']].map(l=>`<button class="chip" data-l="${l[0]}" aria-pressed="${MM.lg===l[0]}">${l[1]}</button>`).join('')}</div>
  <div class="themes mm-th"><button class="th mix" data-k=""><strong>Au hasard</strong><span>Un thème tiré au sort</span></button>${mmThemes().map(k=>`<button class="th" data-k="${k}">${ic(IC[k])}<strong>${WC[k].n}</strong>${reste(k)}</button>`).join('')}</div>`});
 V.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{haptic(6);MM.lg=b.dataset.l;V.querySelectorAll('[data-l]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
 V.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{haptic(8);mmOuvre(b.dataset.k||sh(mmThemes())[0])});
}
// Reprend la grille commencée, sinon en fabrique une.
function mmOuvre(k,neuve){
 if(neuve||!MM.p[k])MM.p[k]=mmGrille(k);
 MM.cur=k;mmJeu();
}

// ---------- La grille ----------
function mmJeu(){
 const p=MM.p[MM.cur],{g,mots}=p,N=MMW,fr=MM.lg==='fr';
 const trait=(a,b,c,k='')=>`<line x1="${a%N+.5}" y1="${(a/N|0)+.5}" x2="${b%N+.501}" y2="${(b/N|0)+.5}" stroke="${c}" class="${k}"/>`;
 exoPage('e',{title:WC[p.cat].n,right:`<span class="mm-k" id="mk"></span><button class="chip mm-ind" id="mi">${ic('help')}Indice</button>`,back:()=>{MM.cur=null;quizHome()},
  stage:`<div class="feuille"><div class="mm-g" id="mg" style="--n:${MMW};--h:${MMH}"><svg viewBox="0 0 ${MMW} ${MMH}" aria-hidden="true"><g id="mt">${mots.filter(w=>w.ok>=0).map(w=>trait(w.a,w.b,MM_COUL[w.ok])).join('')}</g><g id="ms"></g></svg>${g.map((c,i)=>`<button data-i="${i}">${c.toUpperCase()}</button>`).join('')}</div>
   <p class="mm-c" id="mc" role="status">Glisse le doigt sur les lettres d’un mot.</p>
   <div class="mm-l" id="ml">${mots.map((w,i)=>`<button data-w="${i}"${fr?'':' lang="it"'}><span>${fr?nb(mmCourt(w.fr)):barre(w.it)}</span></button>`).join('')}</div></div>${ART.matita}`});
 const G=$('#mg'),dire=h=>{$('#mc').innerHTML=h},montre=(a,b)=>{$('#ms').innerHTML=a==null?'':trait(a,b,'currentColor')};
 const phrase=w=>`<b lang="it">${barre(w.it)}</b> ${spk(w.it)} <span>${nb(w.fr)}</span>`;
 const maj=()=>{$('#mk').textContent=`${p.n} sur ${mots.length}`;mots.forEach((w,i)=>{const b=V.querySelector(`[data-w="${i}"]`);if(w.ok>=0){b.classList.add('ok');b.style.setProperty('--m',MM_COUL[w.ok])}})};
 maj();mmTaille();

 // Du départ vers la case visée : la direction la plus proche parmi les huit, sans sortir de la grille.
 const vise=(a,x,y)=>{const ax=a%N,ay=a/N|0,vx=x-ax-.5,vy=y-ay-.5;if(Math.hypot(vx,vy)<.6)return a;
  const t=Math.round(Math.atan2(vy,vx)/(Math.PI/4)),dx=Math.round(Math.cos(t*Math.PI/4)),dy=Math.round(Math.sin(t*Math.PI/4));
  let k=Math.round((vx*dx+vy*dy)/(dx*dx+dy*dy));while(k>0&&(ax+dx*k<0||ax+dx*k>=MMW||ay+dy*k<0||ay+dy*k>=MMH))k--;return (ay+dy*k)*N+ax+dx*k};
 const lire=(a,b)=>{const ax=a%N,ay=a/N|0,bx=b%N,by=b/N|0,L=Math.max(Math.abs(bx-ax),Math.abs(by-ay)),dx=Math.sign(bx-ax),dy=Math.sign(by-ay);
  if(!(ax===bx||ay===by||Math.abs(bx-ax)===Math.abs(by-ay)))return '';let s='';for(let k=0;k<=L;k++)s+=g[(ay+dy*k)*N+ax+dx*k];return s};
 function essaie(a,b){
  const s=lire(a,b),r=[...s].reverse().join(''),w=mots.find(w=>w.ok<0&&(w.m===s||w.m===r));montre();
  if(w){
   w.ok=p.n%MM_COUL.length;p.n++;$('#mt').insertAdjacentHTML('beforeend',trait(w.a,w.b,MM_COUL[w.ok],'neuf'));dire(phrase(w));maj();
   if(p.n===mots.length){haptic([14,60,14]);const moi=p;delete MM.p[p.cat];setTimeout(()=>{if(MM.cur===moi.cat&&G.isConnected)mmFin(moi,phrase)},900)}else haptic(14);
   return;
  }
  // Un mot du thème caché dans un autre mot : juste, mais pas demandé.
  const autre=s.length>2&&mmMots(p.cat).find(w=>w.m===s||w.m===r);
  if(autre)dire(mots.some(w=>w.m===autre.m)?'Celui-là, tu l’as déjà.':`${phrase(autre)} <i>(pas dans la liste)</i>`);else dire('');
 }
 let d=null,un=null;     // glissement en cours ; première lettre touchée
 const ou=e=>{const r=G.getBoundingClientRect();return [(e.clientX-r.left)/r.width*MMW,(e.clientY-r.top)/r.height*MMH]};
 G.onpointerdown=e=>{if(!e.isPrimary||p.n===mots.length)return;const [x,y]=ou(e);d={a:Math.min(MMH-1,Math.max(0,y|0))*MMW+Math.min(MMW-1,Math.max(0,x|0)),b:null,id:e.pointerId};try{G.setPointerCapture(e.pointerId)}catch(_){}if(un===null){montre(d.a,d.a);haptic(5)}};
 G.onpointermove=e=>{if(!d||e.pointerId!==d.id)return;const b=vise(d.a,...ou(e));if(b===d.b||b===d.a&&d.b===null)return;d.b=b;un=null;montre(d.a,b);dire(`<b class="mm-s">${lire(d.a,b).toUpperCase()}</b>`)};
 G.onpointerup=e=>{if(!d||e.pointerId!==d.id)return;const {a,b}=d;d=null;if(b===null)touche(a);else if(b===a){montre();dire('')}else essaie(a,b)};
 G.onpointercancel=()=>{d=null;montre()};
 // Toucher (ou clavier) : première lettre, puis dernière.
 function touche(i){
  if(p.n===mots.length)return;
  if(un!==null&&un!==i&&lire(un,i)){const a=un;un=null;essaie(a,i)}else if(un===i){un=null;montre();dire('')}else{un=i;montre(i,i);dire('Touche maintenant la dernière lettre du mot.')}
 }
 G.onclick=e=>{const b=e.target.closest('[data-i]');if(b&&!e.detail)touche(+b.dataset.i)};   // clavier seulement : au doigt, tout passe par pointerup
 // Toucher un mot de la liste : sa traduction (liste en italien) ou son nombre de lettres (liste en français).
 let choix=null;
 V.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{haptic(5);const w=mots[b.dataset.w];choix=w;dire(w.ok>=0||!fr?phrase(w):`<span>${nb(w.fr)}</span> <i>${w.m.length} lettres</i>`)});
 // Indice : la première lettre du mot choisi dans la liste, sinon d’un mot qui reste.
 $('#mi').onclick=()=>{
  const w=choix&&choix.ok<0?choix:sh(mots.filter(w=>w.ok<0))[0];if(!w)return;haptic(8);
  const c=G.querySelector(`[data-i="${w.a}"]`);c.classList.remove('ici');void c.offsetWidth;c.classList.add('ici');
  dire(`${fr?`<span>${nb(w.fr)}</span>`:`<b lang="it">${barre(w.it)}</b>`} <i>commence ici.</i>`);
 };
}
// Les cases prennent toute la largeur, ou toute la hauteur que laissent la barre du haut et la liste (28 px au moins).
function mmTaille(){
 const G=$('#mg'),F=V.querySelector('.feuille');if(!G||!$('#ml'))return;
 const E=document.documentElement,L=Math.min(E.clientWidth,560),autre=F.getBoundingClientRect().bottom+scrollY-G.offsetHeight;
 G.style.setProperty('--c',Math.max(28,Math.min((L-18)/MMW,(E.clientHeight-autre-8)/MMH)).toFixed(2)+'px');
}
addEventListener('resize',mmTaille);
// Grille finie : la liste devient un petit lexique, avec les traductions et l’écoute.
function mmFin(p,phrase){
 $('#mi').remove();$('#mc').remove();
 $('#ml').outerHTML=`<div id="mf">${verdict(true,`<p>${p.mots.length} mots trouvés.</p>`,false,gagne(GAINS.meles))}<ul class="mm-f">${p.mots.map(w=>`<li style="--m:${MM_COUL[w.ok]}">${phrase(w)}</li>`).join('')}</ul></div>`;
 V.querySelector('.stage .mm-m').outerHTML=`<div class="act mm-a"><button class="ghost" id="my">Autre thème</button><button class="go big" id="mz">Autre grille</button></div>`;
 $('#mz').onclick=()=>mmOuvre(p.cat,true);$('#my').onclick=()=>{MM.cur=null;quizHome()};
 $('#mf').scrollIntoView({block:'nearest',behavior:calme.matches?'auto':'smooth'});
}

// ---------- Dessins ----------
(()=>{
 const f=x=>+x.toFixed(1),r=(x,y,w,h,c,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${o}/>`,p=(d,c,o='')=>`<path d="${d}" fill="${c}" ${o}/>`,l=(d,c,w=1,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${o}/>`,n=k=>Array.from({length:k},(_,i)=>i);
 const IV='#f4ecdb',VE='#3f5546',VE2='#2d4035',BR='#9c4a38',OC='#d9ad4b',NU='#3a566d';
 const persienne=(x,y)=>r(x-3,y-4,32,42,IV)+r(x,y,26,34,'#4a3a38')+r(x,y,12.5,34,VE)+r(x+13.5,y,12.5,34,VE)+n(8).map(i=>l(`M${x+2} ${y+4+i*3.8}h8.500M${x+15.500} ${y+4+i*3.8}h8.500`,VE2,.9)).join('')+r(x-5,y+38,36,4,'#c7936b');
 // Journal accroché : titre, colonnes, une image.
 const journal=(x,y,c)=>r(x,y,17,23,'#fbf6e8')+r(x+2,y+2.500,13,3,'#4a4440')+r(x+2,y+7.500,6,6,c)+l(`M${x+10} ${y+8.500}h5M${x+10} ${y+11}h5M${x+10} ${y+13.500}h5M${x+2} ${y+16.500}h13M${x+2} ${y+19}h13`,'#a79c88',.9);
 const store=n(12).map(i=>{const x=100+i*11.5;return p(`M${x} 50h11.500l${i<6?-1:1} 13a5.750 5 0 0 1-11.500 0z`,i%2?BR:IV)}).join('');
 const lettres=['M','A','R','E','C','S','O','L','I','T','E','A','E','N','I','O'];
 ART.edicola=`<svg class="art" viewBox="0 0 360 132" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${r(-900,-60,2160,170,'#dba67c')}${r(-900,86,2160,24,'#c78f67')}${p('M-900 110H1260V200H-900z','#e6cba0')}${l('M-900 110H1260','#b17c58',1.500)}${p('M100 110H236L300 132H150z','#8c6a58','opacity=".35"')}
  ${n(27).map(i=>-804+i*69).filter(x=>x<90||x>290).map(x=>persienne(x,12)).join('')}${l('M66 110V34M58 34h16','#3b3a3c',2.500)}${p('M59 34h14l-2.500-13h-9z','#f3dc9c')}${p('M58 21h16L66 13z','#3b3a3c')}
  ${r(106,48,126,62,VE)}${p('M98 40Q169 8 240 40L236 50H102z',VE2)}${p('M165 25l4-10 4 10z',VE2)}<text x="169" y="42" text-anchor="middle" font-size="12" letter-spacing="1.500" fill="${IV}">GIORNALI</text>
  ${r(114,58,110,26,'#f1d493')}${r(114,58,110,7,'#b98f4c','opacity=".5"')}${[118,139,182,203].map((x,i)=>journal(x,60,[BR,NU,OC,VE][i])).join('')}${store}
  ${r(110,84,118,4,'#5c7364')}${n(9).map(i=>r(113+i*12.700,90,10.500,15,[NU,OC,IV,BR,'#7d8f6a',IV,OC,NU,BR][i])+r(115+i*12.700,92.500,6.500,2,[IV,BR,NU,IV,IV,BR,VE,OC,IV][i])).join('')}${r(104,106,130,4,VE2)}
  <g transform="translate(252 56) rotate(3 24 30)">${p('M4 58L0 64M44 58L48 64','#5a3b2a')+l('M5 52L1 62M43 52L47 62','#5a3b2a',3)}${r(0,0,48,54,'#5a3b2a')}${r(3,3,42,48,'#fbf6e8')}${l('M10.500 14L37.500 41',OC,8.500,'stroke-opacity=".75"')}${lettres.map((c,i)=>`<text x="${10.500+i%4*9}" y="${17+(i>>2)*9}" text-anchor="middle" font-size="8" font-weight="600" font-family="Inter,system-ui,sans-serif" fill="#2b2f33">${c}</text>`).join('')}</g>
  ${p('M20 110l-3-16h22l-3 16z','#a85a3c')}${n(9).map(i=>`<circle cx="${f(28+13*Math.cos(i*.7+3))}" cy="${f(84+9*Math.sin(i*1.900))}" r="6.500" fill="${i%2?'#5f7350':'#4d6242'}"/>`).join('')}${[[20,80],[31,76],[37,86],[25,89]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.200" fill="#e0b0a0"/>`).join('')}</svg>`;
 // Sous la feuille : un crayon et des lunettes posés sur la table.
 ART.matita=`<div class="mm-m"><svg class="art" viewBox="0 0 360 110" preserveAspectRatio="xMidYMid meet" aria-hidden="true"><g transform="translate(34 66) rotate(-9)">${r(3,6,150,9,'#000','opacity=".22" rx="2"')}${r(0,0,9,9,'#c98273','rx="2.500"')}${r(8,0,9,9,'#b9b2a4')}${l('M11 0v9M14 0v9','#8f897c',.8)}${r(17,0,112,3,'#e3b957')}${r(17,3,112,3.200,OC)}${r(17,6.200,112,2.800,'#b98a34')}${p('M129 0L151 4.500 129 9z','#ecd3a8')}${p('M143.500 2.950L151 4.500 143.500 6.050z','#2b2f33')}</g>
  <g transform="translate(262 52) rotate(8)" fill="none" stroke-linecap="round"><g stroke="#000" stroke-opacity=".22" stroke-width="4" transform="translate(3 5)"><circle cx="-24" cy="6" r="17"/><circle cx="24" cy="6" r="17"/><path d="M-7 3q7-6 14 0"/></g><path d="M-39-1Q-30-26 8-30M39-1Q34-20 12-24" stroke="#6b4030" stroke-width="3"/><g fill="#f4ecdb" fill-opacity=".14" stroke="#8a5a3d" stroke-width="4"><circle cx="-24" cy="6" r="17"/><circle cx="24" cy="6" r="17"/></g><path d="M-7 3q7-6 14 0" stroke="#8a5a3d" stroke-width="4"/><path d="M-32-1q3-6 9-6M16-1q3-6 9-6" stroke="#f4ecdb" stroke-opacity=".55" stroke-width="2"/></g></svg></div>`;
})();
