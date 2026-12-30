// Les temps de la grammaire : une affiche par temps, puis sa fiche. Textes et verbes : js/donnees/tempi.js · couleurs (data-te) : css/tempi.css.
// Le même village au bord de la mer, à six moments ; chaque image rappelle le sens du temps (voulu par Guy, 30/12) :
//   presente plein midi · passato le soleil se couche · imperfetto vieille photo sépia et cerf-volant · futuro l’aube et une route
//   imperativo un phare la nuit · gerundio un train en marche
const paysage=(()=>{
 const f=x=>+x.toFixed(1),p=(d,c,o='')=>`<path d="${d}" fill="${c}" ${o}/>`,l=(d,c,w=1,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${o}/>`,o=(x,y,r,c,a='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${a}/>`,r=(x,y,w,h,c,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${a}/>`;
 // ciel, deux bandes d’horizon, montagne, mer, reflets, colline, premier plan (= --top dans css/tempi.css), murs, toits, cyprès, fenêtres
 const C={
  presente:['#a9cbc6','#bcd6cf','#cfe0d6','#7fa5a3','#3f7f8c','#7fb0b5','#8a9b52','#506b36','#f0dcb8','#dcc096','#b5503c','#38502f','#7a5a44'],
  passato:['#cf7a55','#dc9362','#ecb878','#7a4a5c','#4a4a6b','#e9a873','#6b4a4d','#43323f','#e8b98c','#c98f6c','#8d3a34','#33272f','#5a3038'],
  imperfetto:['#dcc9a2','#e4d4b2','#ebdfc4','#bda57c','#a99470','#cdb98f','#94805a','#6d5b40','#efe3c8','#d3c19b','#a5805a','#5b4d36','#7d6947'],
  futuro:['#8fa9b5','#c3b9b4','#eecbb0','#7d8b9c','#6f93a3','#f0d5c0','#6f8579','#3f5a57','#ecd9c6','#c9b3a4','#a8604f','#2f4543','#6d5b58'],
  imperativo:['#1f2f4a','#24395a','#2d4668','#17243a','#1a3350','#c9a24f','#1b2b3c','#121d2c','#4f5f73','#3b4a5e','#6e3a35','#0f1926','#f0c876'],
  gerundio:['#d9b45f','#e3c67f','#ecd9a2','#a3a27a','#5c9293','#a9c9bf','#b3703f','#82432f','#f3e4c3','#d9c199','#a8433a','#5a3324','#7a5a44']};
 const cypres=(x,y,h,c)=>p(`M${x} ${y-h}q${f(h*.17)} ${f(h*.5)} ${f(h*.11)} ${h}h${f(-h*.22)}q${f(-h*.06)} ${f(-h*.5)} ${f(h*.11)} ${-h}z`,c);
 const etoiles=(q,a)=>q.map(([x,y,s])=>o(x,y,s,'#fff',`opacity="${a}"`)).join('');
 // Dans le ciel, derrière la montagne.
 const CIEL={
  presente:()=>o(302,52,21,'#f3d489'),
  passato:()=>o(296,146,46,'#f0c07a','opacity=".45"')+o(296,146,30,'#f7d79a'),
  imperfetto:()=>'',
  futuro:()=>etoiles([[120,38,1.4],[200,26,1.2],[60,28,1.1],[352,30,1.2]],.7)+o(306,118,27,'#fbe3b8','opacity=".3"')+o(306,118,17,'#fbe3b8'),
  imperativo:()=>p('M306 86L60 34V88L306 92z','#f0c876','opacity=".28"')+p('M306 86L430 50V118L306 92z','#f0c876','opacity=".2"')+etoiles([[40,24,1.1],[120,18,1.1],[182,40,1.1],[232,16,1.1],[330,30,1.1],[366,52,1.1],[8,-8,1.1],[270,-14,1.1]],.7),
  gerundio:()=>o(300,58,20,'#f8e6b4')};
 // Sur la mer, derrière la colline.
 const MER={
  presente:()=>p('M286 190l0-40 24 36zM282 188V158L264 186z','#fbf4e2')+p('M262 192h52q-5 11-14 11h-25q-9 0-13-11z','#b5503c'),
  imperativo:()=>p('M286 150q18-14 40 0z','#0f1926')+p('M299 150l3-54h10l3 54z','#e7dcc6')+p('M300.500 126h13l.7 9h-14.300zM302 104h10l.6 9h-11.200z','#a8433a')+r(301,86,12,10,'#f7dd9a')+p('M299 86L307 78 315 86z','#a8433a')+r(299,96,16,2,'#3b4a5e'),
  gerundio:()=>{let s='';for(let i=0;i<7;i++)s+=p(`M${196+i*36} 158h36v52h-8v-22a10 10 0 0 0-20 0v22h-8z`,i%2?'#cfae7e':'#d9bb8c');
   const wagon=x=>r(x,137,36,14,'#f3e4c3','rx="2"')+r(x,145,36,3,'#a8433a')+[5,15,25].map(d=>r(x+d,139.5,6,4.5,'#4b6f74')).join('')+[9,28].map(d=>o(x+d,152,2.2,'#3b2f28')).join('');
   return s+r(190,152,260,8,'#e6cd9f')+r(214,136,30,15,'#a8433a','rx="3"')+r(218,139,8,6,'#f0d9a8')+[219,238].map(x=>o(x,152,2.6,'#3b2f28')).join('')+[247,286,325].map(wagon).join('')+l('M224 132q8-14 24-10t30-8 34 4','#fbf4e2',7,'stroke-opacity=".75"')}};
 // Sur la colline.
 const COLLINE={
  imperfetto:()=>l('M185 176Q222 140 262 78','#5b4a30',1.2)+p('M262 78L278 44 300 60 292 88z','#b98a5e')+p('M262 78L300 60 278 44z','#d8b184')+l('M262 78L300 60M278 44L292 88','#7d6947')+l('M292 88q10 8 4 17t6 16','#7d6947',1.1)+p('M291 101l10-3-1 9zM299 114l-9-3 1 9z','#b98a5e')+o(182,171,3.1,'#4d4029')+p('M179 175h6l2 13h-10z','#4d4029'),
  futuro:()=>p('M150 260Q196 226 176 206T222 176 214 158L217 158Q232 172 206 188T214 212 236 260z','#e9d6bd')+l('M190 250Q206 224 194 207T214 178','#a98f78',1.4,'stroke-dasharray="7 7"')};
 // vue : cadre (viewBox) ; la fiche montre un peu plus de ciel que l’affiche.
 return (k,vue='0 0 390 260')=>{
  const [ciel,b1,b2,mont,mer,refl,col,av,mur,mur2,toit,cyp,fen]=C[k],q=d=>d[k]?d[k]():'';
  const maison=(x,y,w,h)=>r(x,y,w,h,mur)+r(x+w*.62,y,f(w*.38),h,mur2)+p(`M${x-2} ${y}L${x+w/2} ${y-7}L${x+w+2} ${y}z`,toit)+r(f(x+w*.2),f(y+h*.28),3.4,5,fen)+(w>17?r(f(x+w*.72),f(y+h*.28),3.4,5,fen):'');
  return `<svg class="pays" viewBox="${vue}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${r(-60,-120,510,280,ciel)}${r(-60,84,510,70,b1)}${r(-60,116,510,40,b2)}${q(CIEL)}
  ${p('M196 152Q236 112 268 128T340 116 450 126V152z',mont)}${r(-60,150,510,120,mer)}${k==='passato'?l('M262 158h64M274 168h44M258 180h62M282 192h34',refl,3):l('M252 162h34M312 170h30M262 214h26M330 204h24M290 226h32',refl,1.8,'stroke-opacity=".7"')}${q(MER)}
  ${p('M-60 92Q46 62 112 98T214 160Q244 178 262 260H-60z',col)}${[[26,72,22,24],[50,66,18,28]].map(m=>maison(...m)).join('')}${r(72,34,12,54,mur)+r(79,34,5,54,mur2)+p('M70 34L78 21 86 34z',toit)+p('M75 44a3 3 0 0 1 6 0v6h-6z',fen)}${[[88,74,20,24],[110,84,18,24],[40,90,22,20],[66,88,20,22],[96,98,19,20]].map(m=>maison(...m)).join('')}
  ${[[8,94,34],[18,92,24],[140,126,30],[151,132,22],[174,150,24]].map(c=>cypres(...c,cyp)).join('')}${q(COLLINE)}${p(k==='futuro'?'M-60 204Q60 186 140 224L150 262H-60zM236 262Q300 226 450 236V262z':'M-60 200Q80 172 196 214T450 226V262H-60z',av)}${cypres(22,222,40,cyp)}${cypres(38,226,28,cyp)}</svg>`};
})();

// ---------- Ce que le temps veut dire, en un dessin : passé à gauche, futur à droite ----------
const ligneTemps=(()=>{
 const axe=(x,futur)=>`<path class="ax" d="M6 46H${futur?x:326}"/>${futur?`<path class="ax" d="M${x} 46H322" stroke-dasharray="5 7"/>`:''}<path class="ax" d="M320 40l8 6-8 6"/>`,
  ici=(x,plein)=>`<circle cx="${x}" cy="46" r="${plein?7:5}" class="${plein?'pt':'ici'}"/><text x="${x}" y="72" text-anchor="middle">adesso</text>`,
  dit=(x,y,t,c='a',m='middle')=>`<text x="${x}" y="${y}" text-anchor="${m}" class="${c}">${t}</text>`,onde=(x,n)=>`<path class="on" d="M${x} 46q8-13 16 0${'t16 0'.repeat(n-1)}"/>`;
 const D={
  presente:()=>axe(170,1)+[36,62,88,114,140].map(x=>`<circle cx="${x}" cy="46" r="4" class="pt a"/>`).join('')+ici(170,1)+`<circle cx="284" cy="46" r="5" class="ici a"/>`+dit(74,24,'ogni giorno')+dit(170,24,'leggo','b')+dit(284,24,'domani parto'),
  passato:()=>axe()+`<circle cx="128" cy="46" r="7.500" class="pt a"/>`+dit(128,24,'ho mangiato una pizza')+dit(128,72,'ieri','')+ici(272),
  imperfetto:()=>axe()+onde(26,10)+`<path class="qd" d="M142 20V58"/><circle cx="142" cy="46" r="6.500" class="pt"/>`+dit(26,24,'mangiavo…','a','start')+dit(150,20,'è arrivato Luca','b','start')+ici(272),
  futuro:()=>axe(66,1)+ici(66)+`<circle cx="222" cy="46" r="7.500" class="pt a"/>`+dit(222,24,'andrò a Roma')+dit(222,72,'domani',''),
  gerundio:()=>axe()+onde(106,8)+ici(170,1)+dit(170,24,'sto cucinando')};
 return t=>D[t.k]?`<svg class="lt" viewBox="0 0 340 78" aria-hidden="true">${D[t.k]()}</svg><p class="te-lg">${nb(t.lig)}</p>`
  :'<div class="te-duo"><div><strong lang="it">tu</strong><span>amis, famille, collègues proches</span></div><div><strong lang="it">Lei</strong><span>politesse, une seule personne</span></div></div>';
})();

// ---------- Conjugaisons : un verbe à la fois, la terminaison en couleur ----------
const QUI=['io','tu','lui / lei','noi','voi','loro'];
// Formes d’un verbe modèle : [personne, forme avec <em>, texte à lire].
function formes(t,[inf,rad,fin,plur]){
 const E=fin.split(','),e=x=>`<em>${x}</em>`;let F;
 if(t.k==='imperativo')return [['tu',rad+e(E[0])],['Lei',rad+e(E[1])],['tu, négation','non '+rad+e(E[2])],['Lei, négation','non '+rad+e(E[3])]];
 if(t.reg.aux)F=(plur?'sono,sei,è,siamo,siete,sono':'ho,hai,ha,abbiamo,avete,hanno').split(',').map((a,i)=>`${e(a)} ${rad}${e(plur&&i>2?plur:fin)}`);
 else if(t.reg.stare)F='sto,stai,sta,stiamo,state,stanno'.split(',').map(a=>`${e(a)} ${rad}${e(fin)}`);
 else F=E.map(x=>rad+e(x));
 return F.map((x,i)=>[QUI[i],x]);
}
const formesIrr=(t,inf)=>cjForms(CJ.find(v=>v.inf===inf),t.irr.tps).map((c,i)=>[QUI[i],c.show]);
const grille=F=>`<div class="te-cj" style="--n:${F.length/2}">${F.map(([q,x])=>`<button data-dire="${x.replace(/<[^>]+>/g,'').replace(/\/\w+/,'')}"><small>${q}</small><span lang="it">${x}</span></button>`).join('')}</div>`;
const conjug=(n,L)=>`<div class="te-v" data-v="${n}"><div class="te-ch">${L.map((v,i)=>`<button aria-pressed="${!i}" lang="it">${v}</button>`).join('')}</div><div class="te-gr"></div></div>`;
const exemples=c=>(c&&EXS[c]||[]).map(e=>`<div class="ex"><span class="it">${e[0]} ${spk(e[0])}</span><span class="fr">${nb(e[1])}</span></div>`).join('');

// ---------- Affiche et fiche ----------
const affiche=(t,petite)=>`<button class="te-aff" data-te="${t.k}" data-t="${t.t}">${paysage(t.k,petite?'0 8 390 232':undefined)}<span><strong lang="it">${t.t}</strong>${petite?'':`<small>${nb(t.sous)}</small>`}</span></button>`;
let yTempi=0;   // position dans la liste, retrouvée au retour
const relie=()=>V.querySelectorAll('.te-aff').forEach(b=>b.onclick=()=>{haptic(8);if(!document.body.dataset.te)yTempi=scrollY;ficheTemps(TEMPI.find(t=>t.t===b.dataset.t))});
// Un tiret de terminaison (-are) ne se sépare pas de ses lettres en fin de ligne ; le signe + de Gloock est trop fin.
const tirets=h=>h.replace(/([\s(>])-(?=[a-zà-ú])/g,'$1\u2011').replace(/(<h3>[^<]*) \+ /g,'$1 <span class="te-pl">+</span> ');
function ficheTemps(t){
 const n=TEMPI.indexOf(t),autre=d=>TEMPI[(n+d+TEMPI.length)%TEMPI.length];
 document.body.dataset.te=t.k;exo('g');palier(1);
 V.innerHTML=`<div class="stage"><div class="te-bar"><button class="xb" id="bq" aria-label="Retour">${ic('left')}</button></div>${paysage(t.k,'-30 -38 450 280')}<div class="te-tit"><h2 lang="it">${t.t}</h2><p>${nb(t.phrase)}</p></div></div>
 <div class="te-c">${ligneTemps(t)}${conjug('reg',t.reg.v.map(v=>v[0]))}${canSay?'<p class="te-aide">Touche une forme pour l’écouter.</p>':''}${exemples(t.reg.ex)}
 <h3>${t.titreMots||'Les mots qui vont avec'}</h3><p class="te-mots" lang="it">${t.mots.map(m=>`<button data-dire="${m}">${m}</button>`).join('')}</p>
 ${tirets(nb(GX[t.t]))}${t.irr?`<h3>${t.irr.t}</h3>${conjug('irr',t.irr.v)}${exemples(t.irr.ex)}`:''}${tirets(GRAM.tempi[t.t])}
 <div class="te-nav">${affiche(autre(-1),1)}${affiche(autre(1),1)}</div></div>`;
 V.querySelectorAll('.te-v').forEach(d=>{
  const irr=d.dataset.v==='irr',B=[...d.querySelectorAll('.te-ch button')],voir=i=>{B.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));d.querySelector('.te-gr').innerHTML=grille(irr?formesIrr(t,t.irr.v[i]):formes(t,t.reg.v[i]))};
  B.forEach((b,i)=>b.onclick=()=>{haptic(6);voir(i)});voir(0);
 });
 $('#bq').onclick=()=>{render();scrollTo(0,yTempi)};
 relie();scrollTo(0,0);
}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#view [data-dire]');if(b){haptic(6);say(b.dataset.dire)}});
