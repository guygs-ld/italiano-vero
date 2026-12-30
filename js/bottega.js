// La bottega : grains de café gagnés dans les exercices, série des cartes, et décors qu’on s’offre avec les grains.
// Aucune notion de jours, rien ne se perd (voulu par Guy) : une erreur vide la tasse, jamais les grains ni les achats.
// État (S.bar) : g grains · a achats · t table · p place · b boisson · d douceur · s bonnes réponses de suite aux cartes

const GAINS={juste:1,serie:5,forme:1,dictee:3,redaction:5,mot:5,meles:5};
const SERIE=5;                       // bonnes réponses pour remplir la tasse

// Rayons. Le premier article de chacun est offert. [clé, nom italien, nom français, prix, précision]
const RAYONS=[
 {k:'t',nom:'Tables des cartes',a:[['legno','Legno','Table en bois',0],['marmo','Marmo','Table en marbre',40],['tovaglia','Tovaglia','Nappe à carreaux',40],['maiolica','Maiolica','Carreaux de faïence',60],['spiaggia','La spiaggia','La plage et la mer',600,'L’eau bouge doucement. Avec ses propres objets : une glace, un ballon, une carte postale et du sable où écrire au doigt.']]},
 {k:'p',nom:'Places des questions',a:[['giorno','Di giorno','La place en journée',0],['tramonto','Al tramonto','Au coucher du soleil',50],['notte','Di notte','La nuit',70],['neve','Sotto la neve','Sous la neige',70],['venezia','Venezia','Venise au crépuscule',1000]]},
 {k:'b',nom:'Boissons',a:[['espresso','Espresso','Une tasse de café',0],['cappuccino','Cappuccino','Café et mousse de lait',40],['moka','Moka','La cafetière italienne',60],['spritz','Spritz','L’apéritif vénitien',80]]},
 {k:'d',nom:'Douceurs',a:[['cantuccini','Cantuccini','Biscuits aux amandes',0],['cannoli','Cannoli','Rouleaux à la ricotta',50],['sfogliatelle','Sfogliatelle','Feuilletés napolitains',80]]}];
const article=c=>{for(const r of RAYONS)for(const a of r.a)if(a[0]===c)return {r:r.k,c,it:a[1],fr:a[2],prix:a[3],plus:a[4]||''}};
// Pièces rares : très chères, montrées en grand, avec le chemin parcouru.
const rare=x=>x.prix>=500;
const aMoi=c=>!article(c).prix||S.bar.a.includes(c);
// Article en place dans un rayon ; à défaut (sauvegarde abîmée), celui qui est offert.
const enPlace=k=>{const c=S.bar[k],x=c&&article(c);return x&&x.r===k&&aMoi(c)?c:RAYONS.find(r=>r.k===k).a[0][0]};
// Table et place choisies : attributs sur <body>, couleurs et fonds dans css/bottega.css.
function habille(){document.body.dataset.table=enPlace('t');document.body.dataset.place=enPlace('p')}
habille();

// ---------- Grains et série ----------
const GRAIN='<svg class="grain" viewBox="-9 -12 18 24" aria-hidden="true"><g transform="rotate(18)"><ellipse rx="7.200" ry="10.400"/><path d="M1.500-9.800c-4 6 2.500 11.500-1.500 19.300"/></g></svg>';
const grains=n=>`${n} grain${n>1?'s':''}`;
// Ajoute des grains et renvoie l’étiquette à poser dans le résultat ('' si rien n’est gagné).
function gagne(n,serie=0){
 if(!n)return '';
 S.bar.g+=n;save();
 return `<span class="gain">${serie>1?`<b lang="it">${serie} di fila</b>`:''}<span aria-label="${grains(n)} de plus">+${n}${GRAIN}</span></span>`;
}
// Niveau de la boisson avant de répondre : elle est resservie vide une fois pleine.
const niveau=()=>S.bar.s%SERIE;
// Réponse à une carte : renvoie {gain, plein} et fait monter (ou vide) la boisson.
function carteJouee(ok){
 const avant=niveau();S.bar.s=ok?S.bar.s+1:0;
 const plein=ok&&S.bar.s%SERIE===0,gain=ok?gagne(GAINS.juste+(plein?GAINS.serie:0),S.bar.s):'';
 save();verse(avant,plein?SERIE:niveau());
 if(plein&&enPlace('t')==='spiaggia')scintille();
 return {gain,plein};
}
// La plage : des éclats de soleil s’allument çà et là sur l’eau.
function scintille(){
 const s=V.querySelector('.stage');if(!s)return;
 // Là où l’eau se voit : sur téléphone, le haut, les bords et l’anse du ballon.
 const h=(a,b)=>a+Math.random()*(b-a),large=innerWidth>600;
 for(let i=0;i<27;i++){const [x,y]=large?[h(0,98),h(0,62)]:[[h(0,96),h(0,8)],[i%2?h(-1,2):h(95,97),h(8,60)],[h(40,60),h(64,71)]][i%3],e=document.createElement('i');e.className='luce';e.style.cssText=`left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;animation-delay:${Math.round(i*60+Math.random()*200)}ms`;e.onanimationend=()=>e.remove();s.append(e)}
}
const PLEIN={espresso:'Tasse pleine',cappuccino:'Tasse pleine',moka:'Moka pleine',spritz:'Verre plein',gelato:'Coupe pleine'};
// La plage a ses propres objets : la boisson choisie attend les autres tables.
const couvert=()=>!!ART.COUVERTS[enPlace('t')],boisson=()=>couvert()?'gelato':enPlace('b');
function verse(a,b){
 const B=V.querySelectorAll('.stage .boule');
 // La glace : une boule de plus à chaque bonne réponse ; elles fondent l’une après l’autre à la première erreur.
 if(B.length){B.forEach((e,i)=>{const on=i<b,av=i<a;e.style.transform=on?'':'scale(0)';if(on!==av)joue(e,on?[{transform:'translate(0,-16px) scale(.6)',opacity:0},{transform:'translate(0,0) scale(1.080)',opacity:1,offset:.7},{transform:'scale(1)',opacity:1}]:[{transform:'scale(1)',opacity:1},{transform:'scale(1.120,.9)',opacity:.9,offset:.4},{transform:'scale(0)',opacity:0}],on?620:900,{delay:on?120:(B.length-1-i)*90,fill:'backwards'})});return}
 const n=V.querySelector('.niveau');if(!n||a===b)return;
 const L=ART.CRANS,t=k=>`scale(${L[k]})`;
 n.style.transform=t(b);
 joue(n,[{transform:t(a)},{transform:t(b)}],b>a?1100:700,{easing:b>a?'cubic-bezier(.3,.1,.2,1)':'ease-in'});
 if(b===SERIE){const o=n.closest('.obj');(o.dataset.o==='spritz'?petille:fume)(o,900)}
}
const fume=(o,d=0)=>o.querySelectorAll('.vapeur').forEach((v,i)=>joue(v,[{transform:'translate(0,8px)',opacity:0},{opacity:.5,offset:.35},{transform:'translate(0,-34px)',opacity:0}],2100,{delay:d+i*260,easing:'ease-out'}));
const petille=(o,d=0)=>o.querySelectorAll('.bulles circle').forEach((c,i)=>[0,1].forEach(k=>joue(c,[{transform:'scale(.3)',opacity:0},{transform:'scale(1)',opacity:.95,offset:.55},{transform:'scale(1.500)',opacity:0}],900,{delay:d+i*110+k*700,easing:'ease-out'})));


// ---------- Gestes des nouveaux objets (déclencheur commun : js/table.js) ----------
Object.assign(GESTES,{
 // La moka : le café sort de la cheminée, le couvercle frémit, un peu de vapeur.
 async moka(o){
  fume(o,300);if(niveau()||V.querySelector('.vd'))onde(o);
  o.querySelectorAll('.gouttes circle').forEach((c,i)=>[0,1].forEach(k=>joue(c,[{transform:'translate(0,0) scale(.4)',opacity:0,transformOrigin:'0 0'},{opacity:1,offset:.25},{transform:`translate(${[9,-10,3,-7,11][i]}px,${[-6,5,11,-10,7][i]}px) scale(1)`,opacity:0}],620,{delay:i*120+k*760,easing:'ease-out'})));
  await joue(o.querySelector('.couvercle'),[0,1.200,-1,1.200,-.8,.8,-.5,0].map(x=>({transform:`rotate(-54deg) translate(${x}px,0)`})),1900);
 },
 // Le spritz : la paille tourne, les glaçons suivent, ça pétille.
 async spritz(o){
  petille(o,200);
  o.querySelectorAll('.glacon').forEach(g=>{const {x,y,a}=g.dataset,n=16,t=[];for(let i=0;i<=n;i++){const q=2*Math.PI*i/n,c=Math.cos(q),s=Math.sin(q);t.push({transform:`translate(${(x*c-y*s).toFixed(1)}px,${(x*s+ +y*c).toFixed(1)}px) rotate(${(+a+q*57.3*.6).toFixed(1)}deg)`})}
   t[n].transform=t[0].transform;joue(g,t,2600,{easing:'cubic-bezier(.4,.05,.3,1)'})});
  await joue(o.querySelector('.paille'),Array.from({length:17},(_,i)=>{const q=4*Math.PI*i/16;return {transform:`translate(${(7*Math.sin(q)).toFixed(1)}px,${(7-7*Math.cos(q)).toFixed(1)}px) rotate(-50deg)`}}),2600);
 }
});

// ---------- La boutique ----------
// Vignette d’un article : les vrais dessins, en petit. grand : pour l’aperçu avant l’achat.
function vignette(x,grand){
 const b=enPlace('b'),d=enPlace('d'),cadre=(s,v)=>s.replace('viewBox="0 0 390 330"',`viewBox="${v}"`).replace('xMidYMin slice','xMidYMid slice');
 if(x.r==='p')return `<span class="vig" data-place="${x.c}">${scene(x.c)}</span>`;
 return `<span class="vig" data-table="${x.r==='t'?x.c:couvert()?'legno':enPlace('t')}">${x.r==='t'?cadre(ART.table(b,d,SERIE,x.c),x.c==='spiaggia'?'0 -72 390 230':grand?'0 0 390 224':'0 0 390 230'):x.r==='b'?cadre(ART.table(x.c,d,SERIE),grand?'-45 6 270 192':'-34 10 240 184'):cadre(ART.table(b,x.c,SERIE),grand?'108 -10 184 144':'116 -6 168 136')}</span>`;
}
const etat=x=>enPlace(x.r)===x.c?`<span class="ett la">${ic('check')}En place</span>`:aMoi(x.c)?'<span class="ett">À toi</span>':`<span class="ett">${x.prix}${GRAIN}</span>`;
// Pièce rare pas encore achetée : filet qui montre où en sont les grains.
const chemin=x=>`<span class="chemin" role="img" aria-label="${S.bar.g} sur ${grains(x.prix)}"><i style="width:${Math.min(100,S.bar.g/x.prix*100).toFixed(1)}%"></i></span>`;
function bottega(){
 V.innerHTML=`<div class="bot"><div class="caisse"><h2 lang="it">La bottega</h2><span class="solde" aria-label="${grains(S.bar.g)}">${S.bar.g}${GRAIN}</span></div>
  <p class="def">Une bonne réponse, un grain de café. Échange-les contre de nouveaux décors.</p>
  ${RAYONS.map(r=>`<h3>${r.nom}</h3>${r.k==='b'&&couvert()?'<p class="def note-r">La plage a ses propres objets : tes boissons et douceurs reviennent avec les autres tables.</p>':''}<div class="rayon">${r.a.map(a=>{const x=article(a[0]);return `<button class="art-b${rare(x)?' rare':''}" data-c="${x.c}">${vignette(x)}<span class="lib">${rare(x)?'<em>Pièce rare</em>':''}<strong lang="it">${x.it}</strong><span>${x.fr}</span>${etat(x)}${rare(x)&&!aMoi(x.c)?chemin(x):''}</span></button>`}).join('')}</div>`).join('')}
  <details class="card compte"><summary>Comment gagner des grains&nbsp;?</summary><ul>
   <li><span>Carte ou question juste</span><b>${GAINS.juste}</b></li><li><span>${SERIE} cartes justes de suite</span><b>+ ${GAINS.serie}</b></li><li><span>Forme conjuguée juste</span><b>${GAINS.forme}</b></li><li><span>Dictée sans faute</span><b>${GAINS.dictee}</b></li><li><span>Rédaction réussie</span><b>${GAINS.redaction}</b></li><li><span>Grille de mots mêlés finie</span><b>${GAINS.meles}</b></li><li><span>Mot du jour trouvé</span><b>${GAINS.mot}</b></li></ul>
   <p class="def">Une erreur vide la tasse, mais ne retire jamais de grains.</p></details></div>`;
 V.querySelectorAll('.art-b').forEach(b=>b.onclick=()=>{haptic(8);fiche(article(b.dataset.c))});
}
// Met un article en place et rafraîchit la boutique sans changer de position.
function installe(x){S.bar[x.r]=x.c;if(x.r==='p')PLACE.lum=null;save();habille();const y=scrollY;bottega();scrollTo(0,y)}
// Fiche d’un article, en bas de l’écran : aperçu, puis acheter ou mettre en place.
function fiche(x){
 const d=document.createElement('dialog'),mien=aMoi(x.c),la=enPlace(x.r)===x.c,manque=x.prix-S.bar.g;d.className='fiche';d.setAttribute('aria-label',x.fr);
 d.innerHTML=`${vignette(x,true)}<div class="fi"><strong lang="it">${x.it}</strong><p>${x.fr}</p>${x.plus?`<p class="def">${x.plus}</p>`:''}${mien?'':`<p class="def">${manque>0?`Il te manque ${grains(manque)}.`:`Tu as ${grains(S.bar.g)}, il t’en restera ${-manque}.`}</p>`}
  <button class="go big" id="fa"${la||(!mien&&manque>0)?' disabled':''}>${la?'En place':mien?'Mettre en place':`Acheter pour ${grains(x.prix)}`}</button><button class="ghost" id="fx">Fermer</button></div>`;
 document.body.appendChild(d);d.onclose=()=>{d.remove();palier(0)};d.onclick=e=>{if(e.target===d)d.close()};
 d.querySelector('#fx').onclick=()=>d.close();
 d.querySelector('#fa').onclick=()=>{if(!aMoi(x.c)){if(S.bar.g<x.prix)return;S.bar.g-=x.prix;S.bar.a.push(x.c);haptic([14,60,14])}else haptic(12);d.close();installe(x)};
 d.showModal();palier(1);
}
