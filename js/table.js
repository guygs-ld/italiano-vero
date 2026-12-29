// Table de café des cartes : un petit geste par objet, au toucher ou au clic. Dessin : ART.table (illustrations.js).
// Autres boissons (moka, spritz) : js/bottega.js. Le café monte dans la tasse avec la série de bonnes réponses.
//   café : la cuillère remue, la crème tourne, un peu de vapeur   ·   biscuit : trempé, croqué, puis fini
//   stylo : écrit « ciao » sur l’étiquette du carnet              ·   carnet : s’ouvre sur un proverbe, se referme au clic suivant
// Mouvements calmes, sans rebond. Un objet déjà en mouvement ignore le clic. Ces gestes n’enregistrent rien.

// [proverbe, son équivalent en français (ou son sens, s’il n’y en a pas)], une barre par ligne : 3 lignes au plus de chaque côté
const PROVERBES=[
 ['Chi va piano|va sano|e va lontano.','Qui va lentement|va sûrement.'],
 ['Chi dorme|non piglia|pesci.','Qui dort n’attrape|pas de poisson.'],
 ['Il mattino|ha l’oro|in bocca.','L’avenir appartient|à ceux qui|se lèvent tôt.'],
 ['Tutte le strade|portano|a Roma.','Tous les chemins|mènent à Rome.'],
 ['Meglio tardi|che mai.','Mieux vaut tard|que jamais.'],
 ['L’appetito vien|mangiando.','L’appétit vient|en mangeant.'],
 ['Non c’è rosa|senza spine.','Il n’y a pas de rose|sans épines.'],
 ['Can che abbaia|non morde.','Chien qui aboie|ne mord pas.'],
 ['Chi trova un|amico trova|un tesoro.','Qui trouve un ami|trouve un trésor.'],
 ['Sbagliando|s’impara.','C’est en se trompant|qu’on apprend.'],
 ['L’abito|non fa|il monaco.','L’habit ne fait pas|le moine.'],
 ['Chi tace|acconsente.','Qui ne dit mot|consent.'],
 ['Non è tutto oro|quel che|luccica.','Tout ce qui brille|n’est pas or.'],
 ['Chi semina|vento raccoglie|tempesta.','Qui sème le vent|récolte la tempête.'],
 ['A caval donato|non si guarda|in bocca.','À cheval donné,|on ne regarde pas|les dents.'],
 ['Lontano dagli|occhi, lontano|dal cuore.','Loin des yeux,|loin du cœur.'],
 ['Ride bene|chi ride|ultimo.','Rira bien|qui rira le dernier.'],
 ['Una rondine|non fa|primavera.','Une hirondelle|ne fait pas|le printemps.'],
 ['Chi non risica|non rosica.','Qui ne risque rien|n’a rien.'],
 ['L’unione|fa la forza.','L’union|fait la force.'],
 ['Volere|è potere.','Quand on veut,|on peut.'],
 ['Tra il dire e|il fare c’è di|mezzo il mare.','Entre le dire|et le faire,|il y a un monde.']];
let PROV=[];

const calme=matchMedia('(prefers-reduced-motion:reduce)');
// Joue des étapes sur un élément ; renvoie une promesse. Animations réduites : on passe tout de suite à la fin.
const joue=(e,k,ms,o={})=>e.animate(k,{duration:calme.matches?1:ms,easing:'ease-in-out',...o,delay:calme.matches?0:o.delay||0}).finished.catch(()=>{});
const pos=(x,y,a,s=1)=>`translate(${x}px,${y}px) rotate(${a}deg) scale(${s})`;
// Appelle f(0 → 1) à chaque image, départ et arrivée en douceur.
const glisse=(ms,f)=>new Promise(ok=>{const t0=performance.now(),d=calme.matches?1:ms,pas=t=>{const k=Math.min(1,Math.max(0,(t-t0)/d));f(k<.5?2*k*k:1-2*(1-k)*(1-k));k<1?requestAnimationFrame(pas):ok()};requestAnimationFrame(pas)});

const onde=c=>[0,350].forEach(d=>joue(c.querySelector('.onde'),[{r:'8px',opacity:.8},{r:'40px',opacity:0}],900,{delay:d,easing:'ease-out',composite:'replace'}));

// Vrai s’il y a quelque chose à boire.
const rempli=()=>{const n=V.querySelector('.niveau');return !!n&&!/scale\(0?\.001\)/.test(n.style.transform)};

const GESTES={
 async cafe(o){
  // Le creux de la cuillère va au centre de la tasse, fait deux tours, puis la cuillère revient sur la soucoupe.
  const t=[{transform:'translate(0,0)',offset:0}],n=24;
  for(let i=0;i<=n;i++){const a=Math.PI*(1+4*i/n);t.push({transform:`translate(${(85+16*Math.cos(a)).toFixed(1)}px,${(-6+16*Math.sin(a)).toFixed(1)}px)`,offset:.2+.58*i/n,easing:i<n?'linear':'ease-in-out'})}
  t.push({transform:'translate(0,0)',offset:1});
  joue(o.querySelector('.bol'),[{opacity:1,offset:0},{opacity:1,offset:.16},{opacity:.5,offset:.22},{opacity:.5,offset:.76},{opacity:1,offset:.82},{opacity:1,offset:1}],2600);
  joue(o.querySelector('.creme'),[{transform:'rotate(0)'},{transform:'rotate(720deg)'}],3200,{delay:450,easing:'cubic-bezier(.3,.1,.2,1)'});
  if(rempli())fume(o,900);
  await joue(o.querySelector('.cuil'),t,2600);
 },
 async biscuit(o){
  const {x,y,a}=o.dataset,ici=pos(x,y,a),g=o.querySelector('.gateau'),n=+(o.dataset.n||0);
  const miettes=()=>{const m=o.querySelector('.miettes');joue(m,[{opacity:1},{opacity:1,offset:.7},{opacity:0}],1900);[...m.children].forEach((c,i)=>joue(c,[{transform:'translate(0,0)'},{transform:`translate(${-5-i*2}px,${(i-2)*3}px)`}],320,{easing:'ease-out',fill:'forwards'}))};
  const cafe=V.querySelector('[data-o=cafe]'),trempe=cafe&&rempli()&&o.dataset.g!=='cannolo';
  if(!n&&!trempe){
   // Pas de café où le tremper : on croque directement.
   await joue(o,[{transform:ici},{transform:pos(x,y-7,a-5,1.05)},{transform:pos(x,y-7,a-5,1.05)}],420);
   o.querySelector('.trempe').setAttribute('opacity',o.dataset.g==='cannolo'?1:0);
   g.setAttribute('clip-path','url(#mordu)');miettes();o.dataset.n=1;haptic(8);await joue(o,[{transform:pos(x,y-7,a-5,1.05)},{transform:ici}],420);
  }else if(!n){
   setTimeout(()=>{if(o.isConnected)onde(cafe)},calme.matches?0:760);
   joue(o.querySelector('.omb'),[{transform:'translate(3px,5px)'},{transform:'translate(9px,15px)',offset:.25},{transform:'translate(9px,15px)',offset:.75},{transform:'translate(3px,5px)'}],1900);
   joue(o.querySelector('.trempe'),[{opacity:0},{opacity:0,offset:.4},{opacity:.72,offset:.5},{opacity:.72}],1900,{fill:'forwards'});
   await joue(o,[{transform:ici},{transform:pos(133,72,-26,1.08),offset:.32},{transform:pos(121,83,-30,1.02),offset:.44},{transform:pos(121,83,-30,1.02),offset:.58},{transform:pos(133,72,-26,1.08),offset:.7},{transform:ici}],1900);
   await joue(o,[{transform:ici},{transform:ici}],160);
   g.setAttribute('clip-path','url(#mordu)');miettes();o.dataset.n=1;haptic(8);
  }else{
   miettes();await joue(g,[{opacity:1},{opacity:0}],260,{fill:'forwards'});
   await joue(o,[{transform:ici},{transform:ici}],1500);   // l’assiette se remplit à nouveau
   g.removeAttribute('clip-path');if(o.dataset.g)o.querySelector('.trempe').setAttribute('opacity',0);g.getAnimations({subtree:true}).forEach(z=>z.cancel());o.dataset.n=0;
   await joue(o,[{transform:pos(x,y-14,a),opacity:0},{transform:ici,opacity:1}],500);
  }
 },
 async stylo(o){
  const c=V.querySelector('[data-o=carnet]'),m=c&&c.querySelector('.mot');if(!m)return;
  if(c.dataset.on){c.dataset.on='';await livre(c,false)}
  if(!o.isConnected)return;   // carte suivante entre-temps
  const {x,y,a}=o.dataset,ici=pos(x,y,a),L=m.getTotalLength(),M=o.parentNode.getScreenCTM().inverse().multiply(m.getScreenCTM()),n=70,r=236,co=Math.cos(r*Math.PI/180),si=Math.sin(r*Math.PI/180);
  // Position du stylo pour que sa pointe (70, −1) soit sur le trait.
  const sur=(k,h=0)=>{const p=m.getPointAtLength(L*k).matrixTransform(M);return pos((p.x-70*co-si+h).toFixed(1),(p.y-70*si+co+h).toFixed(1),r)};
  if(+getComputedStyle(m).opacity)await joue(m,[{opacity:1},{opacity:0}],250);
  m.style.opacity=1;m.style.strokeDasharray=`${L} ${L}`;m.style.strokeDashoffset=L;
  const t=[{transform:ici,offset:0},{transform:sur(0,5),offset:.2}];for(let i=0;i<=n;i++)t.push({transform:sur(i/n),offset:.24+.54*i/n,easing:'linear'});
  t.push({transform:sur(1,6),offset:.82,easing:'ease-in-out'},{transform:ici,offset:1});
  joue(m,[{strokeDashoffset:L,offset:0},{strokeDashoffset:L,offset:.24,easing:'linear'},{strokeDashoffset:0,offset:.78},{strokeDashoffset:0,offset:1}],2900,{easing:'linear'}).then(()=>{m.style.strokeDashoffset=0});
  await joue(o,t,2900,{easing:'linear'});
 },
 async carnet(o){
  const ouvre=!o.dataset.on;
  if(ouvre){
   if(!PROV.length)PROV=sh(PROVERBES);
   ecritProverbe(o.querySelector('.page'),PROV.pop());
  }
  o.dataset.on=ouvre?1:'';
  if(ouvre)o.scrollIntoView({block:'nearest',behavior:calme.matches?'auto':'smooth'});   // petit écran : le proverbe doit être visible
  await livre(o,ouvre);
 }
};
// Écrit un proverbe sur la page, en un bloc centré. x, c : centre · it, fr : tailles · li, lf : interlignes (par défaut, ceux du carnet)
function ecritProverbe(page,p,{x=4,c=2.5,it:ti=13.5,li=17,fr:tf=10.3,lf=13}={}){
 const [it,fr]=p.map(s=>s.split('|')),h=it.length*li,y=c-(h+li*.35+fr.length*lf)/2;
 page.innerHTML=it.map((l,i)=>`<text lang="it" x="${x}" y="${(y+li*.765+i*li).toFixed(2)}" font-size="${ti}" font-family="Gloock,Georgia,serif">${l}</text>`).join('')+fr.map((l,i)=>`<text x="${x}" y="${(y+h+li*.35+lf*.73+i*lf).toFixed(2)}" font-size="${tf}" fill="#7d3b2c" font-family="Inter,system-ui,sans-serif">${l}</text>`).join('');
}
// Ouvre ou referme le carnet : l’élastique, la couverture, puis un premier feuillet qui la suit.
async function livre(o,ouvre){
 const q=s=>o.querySelector(s),plat=q('.plat'),feuillet=q('.feuillet'),titre=q('.titre'),elas=q('.elas'),FIN=1.76;
 const angle=t=>{
  const u=Math.max(0,t-.35)*FIN/(FIN-.35)*.94,c=Math.cos(t);
  plat.setAttribute('d',ART.plat(t));plat.setAttribute('fill',c>0?'#4a6353':'#cdbd98');plat.setAttribute('stroke',c>0?'#4a6353':'#3b5044');plat.setAttribute('stroke-width',c>0?4:2.5);
  feuillet.setAttribute('d',ART.plat(u,108));
  titre.setAttribute('transform',`translate(-58 0) scale(${Math.max(.001,c).toFixed(3)} 1) translate(58 0)`);titre.style.display=c>.02?'':'none';
  q('.voile').setAttribute('fill-opacity',(.3*(1-t/FIN)).toFixed(3));
 };
 if(ouvre){await joue(elas,[{transform:'translate(0,0)',opacity:1},{transform:'translate(22px,0)',opacity:0}],260,{fill:'forwards'});await glisse(950,k=>angle(FIN*k))}
 else{await glisse(700,k=>angle(FIN*(1-k)));q('.voile').setAttribute('fill-opacity',0);await joue(elas,[{transform:'translate(22px,0)',opacity:0},{transform:'translate(0,0)',opacity:1}],240,{fill:'forwards'})}
}
// Toucher le décor pendant qu’on écrit : le champ garde le curseur, le clavier reste ouvert.
// Clavier déjà refermé : le champ perd le curseur avant le toucher, sinon le téléphone rouvrirait le clavier.
const decor=e=>e.target.closest&&e.target.closest('.obj'),ecrit=()=>{const a=document.activeElement;return a&&a.matches('input,textarea')?a:null};
document.addEventListener('pointerdown',e=>{const a=ecrit();if(coarse&&a&&decor(e)&&!clavier())a.blur()});
document.addEventListener('mousedown',e=>{if(decor(e)&&(!coarse||clavier()))e.preventDefault()});
document.addEventListener('click',e=>{
 const o=e.target.closest&&e.target.closest('.obj');if(!o||o.dataset.bouge)return;
 o.dataset.bouge=1;haptic(8);GESTES[o.dataset.o](o).finally(()=>{delete o.dataset.bouge});
});
