// La place, décor des questions : un petit geste par objet, au toucher ou au clic (déclencheur commun : js/table.js).
//   lanternes : s’allument sous les arcades, s’éteignent au toucher suivant   ·   pigeons : montent sur la corniche, puis reviennent
//   fontaine : le jet s’élève et retombe   ·   campanile : la cloche sonne et une enseigne donne l’heure en italien
//   vélo : la roue tourne, la sonnette tinte
// Le dessin tient dans 390 × 240, le bas toujours en place ; il se prolonge de chaque côté et vers le bas (il dépasse du cadre SVG).
// Les lanternes et l’horloge gardent leur état d’une question à l’autre ; rien n’est enregistré.
const PLACE={lum:null,h:null,vu:false};   // lum : lanternes (null : allumées seulement la nuit) · h : heure affichée, en minutes (null : l’heure réelle)

// SCENE : la place en journée · TRAITS : outils et morceaux de dessin réutilisés par les autres lieux (js/venezia.js)
const {SCENE,TRAITS}=(()=>{
 const C=ART.C,f=n=>+n.toFixed(2),p=(d,c,o='')=>`<path d="${d}" fill="${c}" ${o}/>`,l=(d,c,w=1,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${o}/>`,r=(x,y,w,h,c,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${o}/>`;
 const zone=(x,y,w,h)=>r(x,y,w,h,'#000','fill-opacity="0"'),n=(a,b,s=1)=>Array.from({length:Math.ceil((b-a)/s)},(_,i)=>a+i*s);
 const OMB='#75643c',SOL='#c9a765',NOIR='#22332c';
 // Au loin : deux collines et des cyprès
 const onde=(y,a,w)=>`M-1000 190V${y}q${w/2}-${a} ${w} 0${n(0,Math.ceil(2400/w)).map(()=>`t${w} 0`).join('')}V190z`;
 const cypres=(x,y,h)=>p(`M${x} ${y-h}q${f(h*.13)} ${f(h*.5)} ${f(h*.1)} ${f(h*.82)}q-${f(h*.1)} ${f(h*.2)}-${f(h*.2)} 0q-${f(h*.03)}-${f(h*.32)} ${f(h*.1)}-${f(h*.82)}z`,'#1a3027');
 const loin=p(onde(138,34,210),'#223f34')+p(onde(158,22,170),'#1d372d')+[[228,166,50],[241,168,38],[326,164,46],[338,166,58],[351,168,40],[470,166,54],[484,168,40],[590,164,46],[604,166,60],[700,166,44]].map(c=>cypres(...c)).join('');
 // À gauche : un palais sur arcades, une lanterne sous chaque arche
 const X=n(-10,14).map(i=>104-(13-i)*52),arche=(x,e=0)=>`M${x-18-e} 180V${136}a${18+e} ${18+e} 0 0 1 ${36+2*e} 0V180z`;
 const palais=r(-600,58,730,122,C.sa)+r(-600,52,734,7,C.iv)+r(-600,59,731,2.5,C.sa2)+r(-600,104,730,4,C.iv)+r(-600,108,730,1.6,C.sa2)+r(122,61,8,119,C.sa2,'fill-opacity=".55"')
  +X.map(x=>r(x-8,70,16,25,C.iv)+r(x-6,72,12,23,'#2a3a36')+r(x-17,71,9,24,C.ve)+r(x+8,71,9,24,C.ve)+l(n(0,6).map(k=>`M${x-16} ${75+k*3.6}h7M${x+9} ${75+k*3.6}h7`).join(''),'#2c3e33',.9)+r(x-11,95,22,2,C.sa2)).join('');
 const arcades=X.map(x=>p(arche(x,2.6),C.iv)+p(arche(x),NOIR)+p(`M${x-18} 180V136a18 18 0 0 1 5-12.500V180z`,'#a98d62')).join('');
 const lanternes=`<g class="obj" data-o="lanternes">${X.filter(x=>x>-560).map(x=>`<g class="lan">${p(arche(x),'#cf8a3c','class="lueur" opacity="0"')}${l(`M${x} 118v9`,C.sa2,.9)}<circle class="halo" cx="${x}" cy="134" r="15" fill="#ffe2a0" opacity="0"/>${p(`M${x-4.5} 129.500l1.500-3h6l1.500 3zM${x-3.2} 140h6.400l-1 2h-4.400z`,'#11201a')}${p(`M${x-4} 129.500h8l-1 10.500h-6z`,'#5c6a5c')}${p(`M${x-4} 129.500h8l-1 10.500h-6z`,'#fff1c4','class="feu" opacity="0"')}</g>`).join('')}${zone(-600,112,730,68)}</g>`;
 // Le sol : dalles en perspective, ombres portées vers la gauche
 const sol=r(-1000,180,2400,900,SOL)+l('M-1000 187H1400M-1000 197H1400M-1000 212H1400M-1000 234H1400'+n(-14,15).map(i=>`M${f(195+i*34)} 180L${f(195+i*150)} 260`).join(''),'#b7935a',.8)
  +p('M130 180L98 194H-600V180z',OMB,'fill-opacity=".45"')+p('M264 180h40l-62 24h-62z',OMB,'fill-opacity=".4"');
 // Le campanile : cloche, horloge
 const T=284,tic=n(0,12).map(i=>{const a=i*Math.PI/6,q=i%3?11:10;return `M${f(T+q*Math.sin(a))} ${f(87-q*Math.cos(a))}L${f(T+12.4*Math.sin(a))} ${f(87-12.4*Math.cos(a))}`}).join('');
 const campanile=`<g class="obj" data-o="campanile">${r(264,30,40,150,C.sa)+r(264,30,9,150,C.sa2,'fill-opacity=".75"')}${p('M260 28L284 3L308 28z',C.br2)+p('M260 28L284 3L277 28z',C.br)}${r(260,27,48,5,C.iv)+r(261,64,46,4,C.iv)+r(264,68,40,1.6,C.sa2)+r(261,107,46,3.6,C.iv)+r(264,110.6,40,1.6,C.sa2)}
  ${p('M273 64V47a11 11 0 0 1 22 0V64z',NOIR)}<g class="cloche">${l('M284 39v5','#c7a866',1.6)+p('M284 42c5 0 5.500 5 6 9 .3 2.500 1.500 3.500 2.500 5h-17c1-1.500 2.200-2.500 2.500-5 .5-4 1-9 6-9z','#c7a866')}<circle cx="284" cy="57.500" r="1.800" fill="#8a6d35"/></g>
  <g class="sons" fill="none" stroke="${C.iv}" stroke-width="1.500" stroke-linecap="round">${['M254 42q-5 8 0 16','M314 42q5 8 0 16','M247 38q-8 12 0 24','M321 38q8 12 0 24'].map(d=>`<path d="${d}" opacity="0"/>`).join('')}</g>
  <circle cx="${T}" cy="87" r="15" fill="${C.br}"/><circle cx="${T}" cy="87" r="13.400" fill="#fbf6ea"/>${l(tic,C.ink,.9)}<g transform="translate(${T} 87)">${l('M0 1.500V-6.600',C.ink,2,'class="hh" stroke-linecap="round"')+l('M0 2V-10.200',C.ink,1.200,'class="mm" stroke-linecap="round"')}<circle r="1.300" fill="${C.br}"/></g>
  ${p('M280 146v-14a4 4 0 0 1 8 0v14z',NOIR)}${zone(254,0,60,180)}</g>`;
 // La fontaine
 const jets=['M196 142C195 112 187 110 183 130C181 142 180 152 179 172','M196 142C197 112 205 110 209 130C211 142 212 152 213 172','M196 142C194 100 176 98 170 126C167 142 166 156 165 174','M196 142C198 100 216 98 222 126C225 142 226 156 227 174','M196 142V96'];
 const fontaine=`<g class="obj" data-o="fontaine">${p('M150 201q-34 5-46 9h62z',OMB,'fill-opacity=".4"')}${p('M149 176c1 13 8 20 20 25h54c12-5 19-12 20-25z',C.sa)+p('M149 176c1 13 8 20 20 25h12c-12-6-18-13-19-25z',C.sa2)}${r(163,199,66,5,C.iv)+r(163,204,66,1.8,C.sa2)}<ellipse cx="196" cy="176" rx="48" ry="7.600" fill="${C.iv}"/><ellipse cx="196" cy="176.600" rx="43" ry="5.800" fill="#55807f"/>
  <g fill="none" stroke="#a9c9c2" stroke-width="1">${[165,227,196].map(x=>`<ellipse class="rond2" cx="${x}" cy="177" rx="6" ry="1.500" opacity="0"/>`).join('')}</g>${p('M191 176l2-22h6l2 22q-5 2.500-10 0z',C.sa)+p('M191 176l2-22h2l-1 23z',C.sa2)}${p('M176 146c2 6 10 9 20 9s18-3 20-9z',C.sa)+p('M176 146c2 6 8 8.500 15 9-5-2.500-7-5-8-9z',C.sa2)}<ellipse cx="196" cy="146" rx="20" ry="3.400" fill="${C.iv}"/><ellipse cx="196" cy="146.300" rx="17" ry="2.300" fill="#55807f"/>${p('M194 146l1-6h2l1 6z',C.sa2)}
  ${l('M178 148c-3 6-4 14-4 26M214 148c3 6 4 14 4 26','#cfe3dd',1.4,'stroke-opacity=".75" stroke-linecap="round"')}
  <g fill="none" stroke="#e3f0ec" stroke-width="1.900" stroke-linecap="round">${jets.map(d=>`<path class="jet" d="${d}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" opacity="0"/>`).join('')}</g>${zone(146,134,100,74)}</g>`;
 // Le vélo, sur sa béquille
 const roue=(x,c)=>`<g transform="translate(${x} 208)"><circle r="14.500" fill="none" stroke="${C.ink}" stroke-width="2"/><circle r="12.600" fill="none" stroke="#e9dcc0" stroke-width=".7"/><g class="${c}">${l(n(0,6).map(i=>{const a=i*Math.PI/6;return `M${f(12.5*Math.cos(a))} ${f(12.5*Math.sin(a))}L${f(-12.5*Math.cos(a))} ${f(-12.5*Math.sin(a))}`}).join(''),C.ink,.55)}</g><circle r="1.800" fill="${C.ink}"/></g>`;
 const velo=`<g class="obj" data-o="velo">${p('M314 222h54l-20 6h-60z',OMB,'fill-opacity=".45"')}${roue(320,'av2')+roue(360,'arr')}${l('M341 209l5 14',C.ink,1.5)}${l('M325 186L320 208M326.500 191L352 189M327 193L340 208L352 188M340 208H360L351.500 190',C.br2,2.300,'stroke-linejoin="round" stroke-linecap="round"')}${l('M352 189l1-6M325 186l-1-6c-3-1-6 0-7 3',C.ink,1.800,'stroke-linecap="round"')}${p('M346 183c3-3 9-3 14-1.500 1 .5.5 2-1 2-4 .3-8 1-11 .8z',C.ink)}<circle cx="324.500" cy="178.800" r="2.300" fill="#c7a866"/>
  <g class="pedale">${l('M340 208l4.500 6.500M340 208l-4.500-6.500',C.ink,1.600)+l('M341.500 215h6M332.500 201h6',C.ink,2)}</g><circle cx="340" cy="208" r="3.600" fill="none" stroke="${C.ink}" stroke-width="1.300"/><g class="ding" fill="none" stroke="${C.iv}" stroke-width="1.200" stroke-linecap="round"><path d="M319 172q5-4 10 0" opacity="0"/><path d="M315.500 168q9-7 18 0" opacity="0"/></g>${zone(300,164,80,64)}</g>`;
 // Les pigeons. data-x, data-y : place au sol ; data-t : place sur la corniche
 const pigeon=(x,y,s,t)=>`<g class="pig" data-x="${x}" data-y="${y}" data-s="${s}" data-t="${t}" transform="translate(${x} ${y}) scale(${s} 1)"><g class="pattes">${l('M-1-1v3.500M2-1v3.500',C.br2,.9)}</g>${p('M9-13.500c2.200 0 3.400 1.500 3.300 3.200l2.200 1-2.400.6C11.500-3 6-.5 0-.8-4-1-9-1.500-15-4.500l5-1.800C-6-9.500 0-10 4-9.500 6-10.500 6-13.500 9-13.500z','#56666d')}${p('M6.300-11.500c1.600 1.800 3.600 2.400 5.600 2.300C11-6.500 8.500-5 5.500-5 4.500-7 5.500-9.500 6.300-11.500z','#4d7368')}<circle cx="9.600" cy="-11.400" r=".7" fill="${C.iv}"/>${p('M4-8.500C0-9.500-6-8-12.500-4.300-6-3 1-3 4-8.500z','#3d4b52','class="pliee"')}<g class="aile" opacity="0">${p('M4-7.500C2-15-5-20-13-20c3 4 2 8 5 12.500z','#3d4b52')}</g></g>`;
 const pigeons=`<g class="obj" data-o="pigeons">${p('M40 217l40-1 34 1-10 2.500H48z',OMB,'class="omp" fill-opacity=".35"')}${zone(28,192,100,34)}${pigeon(52,214,1,34)+pigeon(80,221,-1,86)+pigeon(106,212,-1,112)}</g>`;
 const enseigne=`<g class="ens" opacity="0" pointer-events="none"><path d="M-9-5L0 0-9 5z" fill="#fbf6ea"/><rect class="cadre" x="-150" y="-22" height="44" rx="4" fill="#fbf6ea"/><rect class="filet" x="-147" y="-19" height="38" rx="2.500" fill="none" stroke="#c9b88f" stroke-width=".8"/><text class="eit" lang="it" y="-2" text-anchor="middle" font-size="13.500" fill="${C.ink}" font-family="Gloock,Georgia,serif"></text><text class="efr" y="12.500" text-anchor="middle" font-size="10.400" fill="${C.br}" font-family="Inter,system-ui,sans-serif"></text></g>`;
 return {TRAITS:{f,p,l,r,zone,n,tic,pigeon,enseigne},SCENE:`<svg class="place" viewBox="0 0 390 240" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${loin}${palais}${arcades}${sol}${lanternes}${campanile}${fontaine}${velo}${pigeons}<g transform="translate(262 87)">${enseigne}</g></svg>`};
})();

// La même place à d’autres moments (articles de la bottega) : couleurs remplacées, puis un ciel et parfois quelque chose par-dessus.
// Couleur du ciel et du texte : css/bottega.css.
const astres=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const MOMENTS={
 tramonto:{c:{'#223f34':'#8a4538','#1d372d':'#6f3733','#1a3027':'#4c2a2c','#c9a765':'#d99a5c','#b7935a':'#c2834a','#75643c':'#7a3f35','#dcc7a0':'#edbd8c','#bfa47a':'#c98d63'},
  ciel:'<g class="obj" data-o="ciel"><circle class="soleil" cx="226" cy="124" r="36" fill="#f0b56a"/><rect x="180" y="84" width="74" height="50" fill="#000" fill-opacity="0"/></g>'},
 notte:{c:{'#223f34':'#14203a','#1d372d':'#101a30','#1a3027':'#0c1526','#c9a765':'#5b6072','#b7935a':'#4c5164','#75643c':'#262c3f','#dcc7a0':'#8b8c97','#bfa47a':'#646778','#f4ecdb':'#b9bac3','#22332c':'#151d2c','#9c5240':'#7a4a48','#7d3b2c':'#5f3a3d','#e9dcc0':'#a9a79f'},
  ciel:`<g fill="#efe6cf">${astres(26,i=>{const x=(i*83)%470-40,y=(i*47)%118-14;return Math.hypot(x-352,y-32)<26?'':`<circle cx="${x}" cy="${y}" r="${i%4?.8:1.4}"/>`})}</g><path class="filante" d="M0 0L30-11" stroke="#efe6cf" stroke-width="1.600" stroke-linecap="round" opacity="0"/><g class="obj" data-o="ciel"><path d="M347 20a14 14 0 1 0 12 21 11 11 0 0 1-12-21z" fill="#efe6cf"/><rect x="322" y="8" width="58" height="56" fill="#000" fill-opacity="0"/></g>`},
 neve:{c:{'#223f34':'#8fa3ab','#1d372d':'#c3ced1','#1a3027':'#3f5a57','#c9a765':'#e9edec','#b7935a':'#d3dbdc','#75643c':'#7f929c'},
  ciel:'<g class="obj" data-o="ciel"><rect x="314" y="96" width="76" height="68" fill="#000" fill-opacity="0"/></g>',
  dessus:`<g pointer-events="none"><path d="M-600 52h734v-5q-12-4-26-2t-30-1-34 2-36-2-40 2-60-2-80 1-90-2-120 2-218 0zM258 29q2-5 6-6L284 2l20 21q5 1 6 6-6 3-13 0t-13 1-13 0-13-1zM151 175q45-9 90 0-45 7-90 0zM178 146q18-5 36 0-18 4-36 0z" fill="#fbfcfb"/><g class="flocons" fill="#fff" fill-opacity=".85">${astres(3,k=>astres(44,i=>`<circle cx="${(i*61)%660-135}" cy="${(i*97)%240-240+k*240}" r="${f1(1+(i%3)*.55)}"/>`))}</g></g>`}
};
function f1(x){return +x.toFixed(1)}
// Autres lieux, dessinés en entier : clé de l’article → fonction qui renvoie le SVG (js/venezia.js).
const LIEUX={};
const SCENES={};
function scene(p){
 if(LIEUX[p])return SCENES[p]||(SCENES[p]=LIEUX[p]());
 const m=MOMENTS[p];if(!m)return SCENE;
 return SCENES[p]||(SCENES[p]=SCENE.replace(/#[0-9a-f]{6}/g,c=>m.c[c]||c).replace(/(<svg[^>]*>)/,'$1'+m.ciel).replace('</svg>',(m.dessus||'')+'</svg>'));
}
const allumees=()=>PLACE.lum??enPlace('p')==='notte';

// Donne au décor la place libre sous les réponses, puis remet lanternes et horloge comme elles étaient.
function placeCale(){
 const s=V.querySelector('.stage>.place');if(!s)return;
 const bas=Math.max(...[...V.querySelectorAll('.opts,.ig')].map(e=>e.getBoundingClientRect().bottom)),haut=V.getBoundingClientRect().top;
 const libre=Math.max(innerHeight,400)-(bas-haut)-14,h=Math.min(libre,240*Math.min(innerWidth,520)/390);
 s.style.height=Math.round(h)+'px';s.style.top=Math.round(Math.max(innerHeight,bas-haut+14+h)-h)+'px';s.style.visibility=h<84?'hidden':'';
}
function placePose(){
 V.querySelector('.stage').insertAdjacentHTML('beforeend',scene(enPlace('p')));placeCale();themeBar();
 if(allumees())V.querySelectorAll('.place .lueur,.place .feu,.place .halo').forEach(e=>e.setAttribute('opacity',e.matches('.feu')?1:e.matches('.halo')?.38:.42));
 aiguilles(PLACE.h??maintenant());
}
addEventListener('resize',placeCale);

// ---------- L’heure ----------
const maintenant=()=>{const d=new Date();return d.getHours()*60+Math.round(d.getMinutes()/5)*5};
function aiguilles(m){const g=V.querySelector('.place');g.querySelector('.hh').style.transform=`rotate(${m/2}deg)`;g.querySelector('.mm').style.transform=`rotate(${m*6}deg)`}
// Façons de dire l’heure m (minutes depuis minuit, multiples de 5) : [[italien, français], …], la plus courante d’abord.
// Français de Belgique, comme Guy : « moins quart », pas « moins le quart ».
const MIN={it:['','cinque','dieci','quindici','venti','venticinque','trenta','trentacinque','quaranta','quarantacinque','cinquanta','cinquantacinque'],
 fr:['','cinq','dix','quinze','vingt','vingt-cinq','trente','trente-cinq','quarante','quarante-cinq','cinquante','cinquante-cinq']};
const HIT=['dodici','una','due','tre','quattro','cinque','sei','sette','otto','nove','dieci','undici'],HFR=['','une heure','deux heures','trois heures','quatre heures','cinq heures','six heures','sept heures','huit heures','neuf heures','dix heures','onze heures'];
function heures(m){
 m=(m+1440)%1440;
 const mn=m%60,q=mn/5,h=Math.floor(m/60),s=(h+1)%24,r=[];
 const it=h=>h%12===1?'È l’una':'Sono le '+HIT[h%12],fr=h=>h%12?HFR[h%12]:h?'midi':'minuit',mezzo=h=>h%12?'':h?'mezzogiorno':'mezzanotte';
 const dis=(a,b)=>r.push([a+'.','Il est '+b+'.']);
 if(!mn){
  if(mezzo(h))dis('È '+mezzo(h),fr(h));
  dis(it(h),fr(h));dis(mezzo(h)?`È ${mezzo(h)} in punto`:it(h)+' in punto',fr(h)+' pile');
  if(!mezzo(h))dis(it(h)+(h<4?' di notte':h<12?' di mattina':h<18?' del pomeriggio':' di sera'),fr(h)+(h<12?' du matin':h<18?' de l’après-midi':' du soir'));
 }else if(mn<=30){
  const a=mn===15?'un quarto':mn===30?'mezza':MIN.it[q],b=mn===15?' et quart':mn===30?(mezzo(h)?' et demi':' et demie'):' '+MIN.fr[q];
  dis(`${it(h)} e ${a}`,fr(h)+b);
  if(mezzo(h)&&mn<30)dis(`È ${mezzo(h)} e ${a}`,fr(h)+b);
  if(mn===15||mn===30)dis(`${it(h)} e ${MIN.it[q]}`,`${fr(h)} ${MIN.fr[q]}`);
  if(mn===5)dis(mezzo(h)?`È ${h?'mezzogiorno passato':'mezzanotte passata'}`:it(h)+(h%12===1?' passata':' passate'),fr(h)+(mezzo(h)?' passé':h%12===1?' passée':' passées'));
 }else{
  const d=12-q,a=mn===45?'un quarto':MIN.it[d],b=`${fr(s)} moins ${mn===45?'quart':MIN.fr[d]}`,verso=mezzo(s)?'a '+mezzo(s):s%12===1?'all’una':'alle '+HIT[s%12];
  dis(`${it(s)} meno ${a}`,b);
  if(mezzo(s))dis(`È ${mezzo(s)} meno ${a}`,b);
  if(mn===45)dis(`Manca un quarto ${verso}`,b);
  if(mn===50||mn===55)dis(`Mancano ${a} minuti ${verso}`,b);
  if(mn===55)dis(mezzo(s)?`È quasi ${mezzo(s)}`:s%12===1?'È quasi l’una':'Sono quasi le '+HIT[s%12],'presque '+fr(s));
  dis(`${it(h)} e ${MIN.it[q]}`,`${fr(h)} ${MIN.fr[q]}`);
 }
 return r;
}
// Une autre heure au hasard : les heures justes, les quarts et les demies reviennent plus souvent, pour varier les tournures.
const auHasard=a=>a[Math.floor(Math.random()*a.length)];
const autreHeure=()=>Math.floor(Math.random()*24)*60+auHasard([0,0,0,0,5,10,15,15,20,25,30,30,35,40,45,45,50,55,55]);

// ---------- Gestes ----------
Object.assign(GESTES,{
 // Le ciel : au couchant le soleil descend puis remonte, la nuit une étoile file (toucher la lune), l’hiver il neige.
 async ciel(o){
  const p=enPlace('p'),g=V.querySelector('.place');
  if(p==='tramonto')await joue(o.querySelector('.soleil'),[{transform:'translate(0,0)'},{transform:'translate(0,46px)',offset:.42},{transform:'translate(0,46px)',offset:.56},{transform:'translate(0,0)'}],6200);
  else if(p==='notte'){const x=150+Math.random()*90;await joue(g.querySelector('.filante'),[{transform:`translate(${x}px,-6px)`,opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.6},{transform:`translate(${x-170}px,56px)`,opacity:0}],1100,{easing:'ease-out'})}
  else await joue(g.querySelector('.flocons'),[{transform:'translate(0,0)'},{transform:'translate(0,240px)'}],11000,{easing:'cubic-bezier(.3,0,.5,1)'});
 },
 async lanternes(o){
  const on=PLACE.lum=!allumees();
  // La plus proche de la fontaine d’abord, puis les autres de proche en proche.
  await Promise.all([...o.querySelectorAll('.lan')].reverse().map((g,i)=>Promise.all([['.lueur',.42],['.feu',1],['.halo',.38]].map(([s,v])=>{
   const e=g.querySelector(s);return joue(e,[{opacity:on?0:v},{opacity:on?v:0}],on?420:260,{delay:i*(on?170:70),fill:'both'}).then(()=>{e.setAttribute('opacity',on?v:0);e.getAnimations().forEach(a=>a.cancel())})}))));
 },
 async fontaine(o){
  o.querySelectorAll('.rond2').forEach((e,i)=>[0,1,2].forEach(k=>joue(e,[{transform:'translate(0,0) scale(.5)',opacity:.9},{transform:'translate(0,0) scale(2.200)',opacity:0}],1000,{delay:700+i*160+k*800,easing:'ease-out'})));
  await Promise.all([...o.querySelectorAll('.jet')].map((e,i)=>{const d=i===4?0:i<2?120:260;
   return joue(e,[{strokeDashoffset:1,opacity:1,offset:0},{strokeDashoffset:0,opacity:1,offset:.24},{strokeDashoffset:0,opacity:1,offset:.74},{strokeDashoffset:i===4?1:-1,opacity:1,offset:.99},{strokeDashoffset:i===4?1:-1,opacity:0,offset:1}],3400,{delay:d,easing:'linear'})}));
 },
 async campanile(o){
  const e=V.querySelector('.place .ens'),avant=PLACE.h??maintenant();
  // Premier toucher : l’heure qu’il est. Ensuite, une autre heure à chaque fois.
  let m=avant;if(PLACE.vu)while(m%720===avant%720)m=autreHeure();
  const l=heures(m),[it,fr]=PLACE.vu?auHasard(l):l[0];
  PLACE.vu=true;PLACE.h=m;
  joue(o.querySelector('.cloche'),[0,17,-15,13,-11,8,-5,2,0].map(a=>({transform:`rotate(${a}deg)`})),2300);
  o.querySelectorAll('.sons path').forEach((s,i)=>[0,1,2].forEach(k=>joue(s,[{opacity:0},{opacity:.8,offset:.3},{opacity:0}],620,{delay:120+k*560+(i>1?140:0)})));
  const tour=((m-avant)%720+720)%720;if(tour)await glisse(500+tour*1.7,k=>aiguilles(avant+tour*k));aiguilles(m);
  const a=e.querySelector('.eit'),b=e.querySelector('.efr');a.textContent=it;b.textContent=fr;
  const w=Math.max(a.getComputedTextLength(),b.getComputedTextLength())+26;
  e.querySelector('.cadre').setAttribute('width',w);e.querySelector('.cadre').setAttribute('x',-8-w);e.querySelector('.filet').setAttribute('width',w-6);e.querySelector('.filet').setAttribute('x',-5-w);[a,b].forEach(t=>t.setAttribute('x',-8-w/2));
  // Petit décor : l’enseigne grandit pour rester lisible ; phrase longue : elle rétrécit un peu. Elle ne sort jamais de l’écran.
  const s=o.getScreenCTM().a,k=Math.min(Math.max(1,1/s),(256+(innerWidth/s-390)/2)/(w+8));e.setAttribute('transform',`scale(${k.toFixed(3)})`);
  await joue(e,[{opacity:0},{opacity:1}],260,{fill:'forwards'});
  await new Promise(ok=>setTimeout(ok,3600));
  await joue(e,[{opacity:1},{opacity:0}],320,{fill:'forwards'});
 },
 async velo(o){
  o.querySelectorAll('.ding path').forEach((s,i)=>[0,1].forEach(k=>joue(s,[{opacity:0},{opacity:1,offset:.3},{opacity:0}],420,{delay:k*300+i*90})));
  joue(o.querySelector('.pedale'),[{transform:'rotate(0)'},{transform:'rotate(-720deg)'}],2400,{easing:'cubic-bezier(.3,.1,.3,1)'});
  await joue(o.querySelector('.arr'),[{transform:'rotate(0)'},{transform:'rotate(-1980deg)'}],3800,{easing:'cubic-bezier(.2,.2,.15,1)'});
 },
 async pigeons(o){
  // Vol en courbe, échantillonné ; l’oiseau regarde du côté où il va.
  const vol=(g,a,b,c,ms,d)=>{const t=[],n=26;for(let i=0;i<=n;i++){const k=i/n,q=1-k,x=q*q*a[0]+2*q*k*c[0]+k*k*b[0],y=q*q*a[1]+2*q*k*c[1]+k*k*b[1],s=b[0]>=c[0]?(k<.5&&c[0]<a[0]?-1:1):(k<.5&&c[0]>a[0]?1:-1);t.push({transform:`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s},1)`})}
   const ail=g.querySelector('.aile'),pli=g.querySelector('.pliee'),pat=g.querySelector('.pattes'),bat=Math.round(ms/150);
   joue(ail,[{opacity:1},{opacity:1}],ms,{delay:d});[pli,pat].forEach(e=>joue(e,[{opacity:0},{opacity:0}],ms,{delay:d}));
   joue(ail.firstElementChild,[{transform:'scaleY(1)'},{transform:'scaleY(-.55)'},{transform:'scaleY(1)'}],ms/bat,{delay:d,iterations:bat});
   return joue(g,t,ms,{delay:d,easing:'cubic-bezier(.35,.1,.45,1)',fill:'forwards'})};
  const P=[...o.querySelectorAll('.pig')],sol=g=>[+g.dataset.x,+g.dataset.y],toit=g=>[+g.dataset.t,+(g.dataset.h||51)];
  const om=o.querySelector('.omp');joue(om,[{opacity:1},{opacity:0}],700,{delay:150,fill:'forwards'});
  await Promise.all(P.map((g,i)=>vol(g,sol(g),toit(g),[sol(g)[0]+(i-.5)*46,78],1500+i*120,(2-i)*130)));
  await new Promise(ok=>setTimeout(ok,calme.matches?600:1900));
  joue(om,[{opacity:0},{opacity:1}],700,{delay:1250,fill:'forwards'});
  await Promise.all(P.map((g,i)=>vol(g,toit(g),sol(g),[toit(g)[0]+(1-i)*40+20,120],1700+i*100,i*260).then(()=>g.getAnimations().forEach(a=>a.cancel()))));
 }
});
