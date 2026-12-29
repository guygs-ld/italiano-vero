// La plage (pièce rare de la bottega) : la mer au bord du sable, et les objets posés dessus. Le large est dans css/bottega.css. Un petit geste par objet, au toucher :
//   glace : une boule par bonne réponse, elle fond à la première erreur ; la cuillère y goûte   ·   ballon : rebondit et change de place
//   carte postale : se retourne sur un proverbe, puis revient avec une autre image   ·   sable : on y écrit au doigt, un simple toucher et une vague efface
// Ce qu’on écrit, la place du ballon et l’image de la carte restent d’une carte de vocabulaire à l’autre ; rien n’est enregistré.
const PLAGE={traits:[],ciao:true,ecrit:false,balle:0,vue:0};
const BALLE=[[205,13],[244,152],[150,150]];          // places du ballon, à tour de rôle ; à la première, il flotte

(()=>{
 const f=x=>+x.toFixed(1),p=(d,c,o='')=>`<path d="${d}" fill="${c}" ${o}/>`,l=(d,c,w=1,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${o}/>`,r=(x,y,w,h,c,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" ${o}/>`,o=(x,y,R,c,a='')=>`<circle cx="${x}" cy="${y}" r="${R}" fill="${c}" ${a}/>`;
 const zone=(x,y,w,h)=>r(x,y,w,h,'#000','fill-opacity="0"'),n=k=>Array.from({length:k},(_,i)=>i),hasard=(i,k)=>Math.abs(Math.sin(i*12.9898+k*78.233)*43758.5453)%1;
 const OMB='#0b1526',IV='#f6efe0',BR='#b5503c',OC='#dba94a',NU='#2f4f74';

 // ---------- La mer et le sable ----------
 // bord : limite du sable sec. Au-dessus, le sable mouillé, puis l’eau qui avance et se retire (.houle, css/bottega.css) ; le large est le fond de page.
 const bord='M-700 6C-420-10-200 20-60 10 10 4 62 2 104 18 144 32 160 64 204 64 248 64 262 28 300 14 340 2 400 14 470 8 640-2 900 22 1200 8',plage=bord+'V900H-700z',haut=y=>`transform="translate(0 ${y})"`;
 // Rubans parallèles au rivage, du sable mouillé vers le large ; les derniers laissent voir les reflets.
 const ECUME='#fbf7ea',ruban=(y,c,e,a=1,o='')=>l(bord,c,e,`${haut(y)} stroke-opacity="${a}" ${o}`);
 const mare=`${ruban(-12,'#c7a26a',50)}<g class="houle b">${ruban(-17,'#a9d6cb',14,.55)}</g><g class="houle">${ruban(-66,'#5fa9a9',60,.3)}${ruban(-50,'#5fa9a9',50,.45)}${ruban(-36,'#5fa9a9',36)}${ruban(-25,'#83c0b8',16)}${ruban(-17,ECUME,3.600)}${ruban(-29,ECUME,1.300,.6,'stroke-dasharray="46 24 7 33" stroke-linecap="round"')}${ruban(-46,ECUME,1.200,.4,'stroke-dasharray="22 38" stroke-linecap="round"')}</g>`;
 const crete=n(24).map(()=>'q20 13 40 0t40 0').join('');
 const sable=`<clipPath id="riva"><path d="${plage}"/></clipPath><clipPath id="riva2"><path d="${plage}" ${haut(-30)}/></clipPath>${mare}<g class="obj" data-o="sable">${p(plage,'#e2c795')}${l(bord,'#f1dfb8',2.600,haut(1.500))}
  <g clip-path="url(#riva)">${l('M-300 92q80-10 160 0t160 0 160 0 160 0 160 0 160 0 160 0M-280 146q80-9 160 0t160 0 160 0 160 0 160 0 160 0 160 0M-300 184q80-10 160 0t160 0 160 0 160 0 160 0 160 0 160 0M-260 212q80-9 160 0t160 0 160 0 160 0 160 0 160 0 160 0M-320 242q80-10 160 0t160 0 160 0 160 0 160 0 160 0 160 0M-280 276q80-10 160 0t160 0 160 0 160 0 160 0 160 0 160 0','#d6b881',1.400)}
  <g>${n(120).map(i=>o(f(hasard(i,1)*800-200),f(28+hasard(i,2)*280),f(.6+hasard(i,3)*.7),'#c5a269')).join('')}</g><g>${n(66).map(i=>o(f(hasard(i,4)*800-200),f(28+hasard(i,5)*280),.8,'#f6e9c8')).join('')}</g></g>
  <g transform="translate(30 164) rotate(-18)">${p('M0 10C-12 8-14-6-8-11-5-14-3-12 0-14 3-12 5-14 8-11 14-6 12 8 0 10z','#a98655','transform="translate(1.500 2.500)" fill-opacity=".6"')}${p('M0 10C-12 8-14-6-8-11-5-14-3-12 0-14 3-12 5-14 8-11 14-6 12 8 0 10z','#efd3c0')}${l('M0 9V-12M-1 9L-7-9M1 9L7-9M-2 9L-11-3M2 9L11-3','#cf9f8c',1)}</g>
  ${p(plage,'#a67c47','class="mouille" opacity="0"')}<g clip-path="url(#riva)"><g class="sillons" fill="none" stroke-linecap="round" stroke-linejoin="round"></g></g>${p(plage,'#000','fill-opacity="0"')}${zone(-700,80,1900,820)}
  <g clip-path="url(#riva2)" pointer-events="none"><g class="vague" opacity="0">${p(`M-720 0${crete}V-900H-720z`,'#a9d6cb')}${p(`M-720-9${crete}V-900H-720z`,'#83c0b8')}${p(`M-720-26${crete}V-900H-720z`,'#5fa9a9')}${l('M-720 0'+crete,ECUME,5,'stroke-linecap="round"')}${l('M-700-11'+crete,ECUME,1.600,'stroke-opacity=".8" stroke-dasharray="26 14"')}</g></g></g>`;

 // ---------- La glace : un pot en papier rayé, cinq boules ----------
 const boule=(x,y,R,c,clair,fonce,grains,i,k)=>`<g transform="translate(${x} ${y})"><g class="boule"${i<k?'':' style="transform:scale(0)"'}>${n(11).map(j=>{const a=j*2*Math.PI/11;return o(f(R*.86*Math.cos(a)),f(R*.86*Math.sin(a)),f(R*(.24+.07*(j%3))),fonce)}).join('')}${o(0,0,f(R*.98),c)}${p(`M${f(-R*.72)} ${f(R*.05)}C${f(-R*.66)} ${f(-R*.62)} ${f(-R*.05)} ${f(-R*.86)} ${f(R*.44)} ${f(-R*.6)}C${f(R*.02)} ${f(-R*.58)} ${f(-R*.42)} ${f(-R*.36)} ${f(-R*.72)} ${f(R*.05)}z`,clair)}${l(`M${f(R*.72)} ${f(-R*.1)}Q${f(R*.76)} ${f(R*.42)} ${f(R*.26)} ${f(R*.7)}M${f(R*.44)} ${f(R*.02)}Q${f(R*.42)} ${f(R*.3)} ${f(R*.14)} ${f(R*.42)}`,fonce,1.300,'stroke-linecap="round"')}${grains}</g></g>`;
 const puces=(c,L)=>L.map(([x,y,a])=>r(x-2.200,y-.8,4.400,1.700,c,`rx=".7" transform="rotate(${a} ${x} ${y})"`)).join('');
 const glace=k=>`<g class="obj" data-o="gelato" transform="translate(76 86)">${o(6,9,57,OMB,'fill-opacity=".36"')}${o(0,0,57,IV)}${n(14).map(i=>{const a=i*2*Math.PI/14,b=a+Math.PI/14,q=(R,t)=>`${f(R*Math.cos(t))} ${f(R*Math.sin(t))}`;return p(`M${q(47,a)}L${q(57,a)}A57 57 0 0 1 ${q(57,b)}L${q(47,b)}z`,BR)}).join('')}${o(0,0,48.500,'#fffaf0')}${o(0,0,46.500,'#e4d6b8')}${o(3,4,36,'#d3c19c')}${o(1,2,35,'#dccca9')}${l('M-24 14A28 28 0 0 0 4 30','#ece0c4',2.400,'stroke-linecap="round"')}
  ${boule(-19,-16,22,'#a9b877','#c3cf96','#8c9c5b',puces('#6d7d42',[[2,8,20],[10,-2,70],[-8,6,-30]]),0,k)}${boule(20,-17,21,'#d98d87','#ecb1a9','#bf6d69',puces('#b3524f',[[4,8,10],[-6,4,60],[12,0,-20]]),1,k)}${boule(-17,20,21,'#eed9a0','#f9ecc4','#d6ba75','',2,k)}${boule(20,18,22,'#6f4835','#8d6049','#553424','',3,k)}${boule(1,0,20,'#f6efe0','#fffdf6','#ddd0b4',puces('#5b3a2a',[[-6,6,15],[5,8,-40],[9,-3,75],[-1,-1,-10],[-10,-2,50]]),4,k)}
  <g class="pala"><g transform="translate(44 34) rotate(38)">${r(-6,-2.500,52,8,OMB,'rx="4" fill-opacity=".28"')}${p('M-20-7Q-6-9-4-3.500H40a3.500 3.500 0 0 1 0 7H-4Q-6 9-20 7-26 0-20-7z','#6fa3a5')}${p('M-19-4.500Q-9-6-7-2-9 1-19 1.500-22-1-19-4.500z','#93bfbf')}</g></g>${zone(-60,-60,122,126)}</g>`;

 // ---------- Le ballon ----------
 const quartiers=[BR,IV,NU,IV,OC,IV].map((c,i)=>{const a=i*Math.PI/3-.3,b=a+Math.PI/3,x=t=>f(25*Math.cos(t)),y=t=>f(25*Math.sin(t)),m=(t,s)=>`${f(13*Math.cos(t)-5+s*3*Math.sin(t))} ${f(13*Math.sin(t)-6-s*3*Math.cos(t))}`;return p(`M-6-7Q${m(a,1)} ${x(a)} ${y(a)}A25 25 0 0 1 ${x(b)} ${y(b)}Q${m(b,1)} -6-7z`,c)}).join('');
 const ballon=()=>`<g class="traces" fill="none" stroke="#b9925a" stroke-width="1.800"></g><g class="obj" data-o="ballon"><g class="lieu${PLAGE.balle?'':' flotte'}" transform="translate(${BALLE[PLAGE.balle]})"><g class="sillage">${l('M-29 5A29.500 29.500 0 0 0 28 9M-35 4A35 35 0 0 0-17 30.500M19 29.500A35 35 0 0 0 35 3','#fbf7ea',1.500,'stroke-opacity=".6" stroke-linecap="round"')}</g><g class="bal2"><ellipse class="omb" cx="0" cy="0" rx="25" ry="24" fill="${OMB}" fill-opacity=".36" transform="translate(5 8)"/><g class="bal"><g class="tour">${quartiers}${o(-6,-7,4.200,IV)}${o(-6,-7,1.300,'#c9b993')}</g>${p('M18-17A25 25 0 0 1-17 18 25 25 0 0 0 18-17z','#0b1526','fill-opacity=".16"')}<ellipse cx="-11" cy="-13" rx="5.500" ry="3" fill="#fff" fill-opacity=".6" transform="rotate(-38 -11 -13)"/></g></g>${zone(-30,-30,60,62)}</g></g>`;

 // ---------- La carte postale : trois images, un proverbe au dos ----------
 const titre=(t,y,c,s=13)=>`<text x="0" y="${y}" text-anchor="middle" font-size="${s}" fill="${c}" font-family="Gloock,Georgia,serif" lang="it">${t}</text>`;
 const parasol=(x,y,c)=>l(`M${x} ${y}v24`,'#6d4a34',1.500)+p(`M${x-14} ${y+2}Q${x} ${y-16} ${x+14} ${y+2}z`,IV)+p(`M${x-14} ${y+2}Q${x-10} ${y-8} ${x} ${y-7}Q${x-6} ${y-4} ${x-5} ${y+2}zM${x+14} ${y+2}Q${x+10} ${y-8} ${x} ${y-7}Q${x+6} ${y-4} ${x+5} ${y+2}z`,c);
 const cypres=(x,y,h)=>p(`M${x} ${y-h}q${f(h*.16)} ${f(h*.5)} ${f(h*.11)} ${h}h${f(-h*.22)}q${f(-h*.05)} ${f(-h*.5)} ${f(h*.11)} ${-h}z`,'#3b5233');
 const VUES=[
  r(-61,-40,122,80,'#a9cbc6')+o(40,-8,6.500,'#f0c876')+p('M-61-2H61V22H-61z','#3f7f8c')+l('M-50 5h16M-20 9h20M12 4h18M36 11h14','#7fb0b5',1.300,'stroke-linecap="round"')+p('M-61 18Q-20 10 20 17T61 15V40H-61z','#e2c795')+parasol(-38,8,BR)+parasol(-4,5,NU)+parasol(30,9,OC)+titre('Saluti dal mare',-22,'#234a55'),
  r(-61,-40,122,80,'#e9a873')+r(-61,-16,122,30,'#dc8e63')+p('M-61 16Q-30 10-14-8-9-14-4-12 0-9 4-12 9-14 13-7 28 10 61 14V20H-61z','#6a4f6b')+p('M-61 14H61V40H-61z','#2f5872')+l('M-48 20h18M-16 24h22M14 19h16M34 26h18','#6d93a5',1.300,'stroke-linecap="round"')+p('M-61 26h10v-8h9v5h8v-9h10v7h8v-5h9v24h-54z','#f0dcb8')+p('M-51 18h9v4h-9zM-34 14h10v3h-10z',BR)+n(6).map(i=>r(-57+i*8.500,27+i%2*4,3,4,'#8a5a4c')).join('')+titre('Saluti da Napoli',-24,'#5a2f33'),
  r(-61,-40,122,80,'#f3dfa9')+o(-34,-6,8,'#eeb55e')+p('M-61 10Q-30-8 4 4T61-4V40H-61z','#a9b06a')+p('M-61 22Q-24 4 14 15T61 8V40H-61z','#879a52')+p('M-61 34Q-14 16 22 26T61 22V40H-61z','#667f42')+r(20,4,17,11,'#efd9b4')+p('M18 4.500l10.500-7L39 4.500z',BR)+r(27,9,4,6,'#7a4a3a')+cypres(8,14,20)+cypres(45,10,17)+cypres(51,11,13)+cypres(-22,22,18)+titre('Saluti dalla Toscana',-23,'#47592f',11.600)
 ];
 const recto=i=>`${r(-66,-45,132,90,'#fbf6ea','rx="1.500"')}${VUES[i]}${l('M-61-40h122v80h-122z','#fff',1,'stroke-opacity=".5"')}`;
 const verso=`${r(-66,-45,132,90,'#fbf6ea','rx="1.500"')}${l('M23-37V37','#cbb993',.9)}${l('M30 4h29M30 14h29M30 24h29M30 34h20','#b9a67e',.9)}<g transform="translate(47 -25)">${r(-10,-13,20,26,'#fff')}${r(-8,-11,16,22,BR)}${o(0,-3,4.500,'#f0c876')}${p('M-8 3q4-3 8 0t8 0V11H-8z','#2f5872')}</g><g fill="none" stroke="#3a4f6d" stroke-width=".8" stroke-opacity=".75"><circle cx="31" cy="-21" r="8.500"/><circle cx="31" cy="-21" r="5.500"/><path d="M39-26q4-2 8 0t8 0M39-21q4-2 8 0t8 0M39-16q4-2 8 0t8 0"/></g><g class="page" text-anchor="middle" fill="#2b2f33"></g>`;
 const REPOS={x:314,y:76,a:7,s:1},LU={x:208,y:98,a:-3,s:1.500};
 const pose=(q,e=1)=>`translate(${f(q.x)} ${f(q.y)}) rotate(${f(q.a)}) scale(${(q.s*e).toFixed(3)} ${q.s.toFixed(3)})`;
 const carte=()=>`<g class="obj" data-o="cartolina"><g class="ombc" transform="${pose({...REPOS,x:REPOS.x+4,y:REPOS.y+6})}">${r(-66,-45,132,90,OMB,'rx="2" fill-opacity=".36"')}</g><g class="cp" transform="${pose(REPOS)}"><g class="recto">${recto(PLAGE.vue)}</g><g class="verso" display="none">${verso}</g>${zone(-68,-47,136,94)}</g></g>`;

 ART.COUVERTS.spiaggia=k=>`${sable}${glace(k)}${ballon()}${carte()}`;

 // ---------- Écrire dans le sable ----------
 const sillon=(d,e=1)=>`<path d="${d}" stroke="#f5e6c2" stroke-width="${7/e}" transform="translate(${.7/e} ${1.500/e})"/><path d="${d}" stroke="#bd9760" stroke-width="${5.600/e}"/><path d="${d}" stroke="#a37d48" stroke-width="${2.800/e}" transform="translate(${-.5/e} ${-.9/e})"/>`;
 const courbe=q=>q.length<2?`M${q[0]}l.1.1`:`M${q[0]}`+q.slice(1,-1).map((c,i)=>`Q${c} ${f((c[0]+q[i+2][0])/2)} ${f((c[1]+q[i+2][1])/2)}`).join('')+`L${q[q.length-1]}`;
 const CIAO=ART.MOT.match(/ d="([^"]+)"/)[1];
 window.sableEcrit=()=>{const g=V.querySelector('.stage .sillons');if(g)g.innerHTML=(PLAGE.ciao?`<g transform="translate(182 208) scale(1.700)">${sillon(CIAO,2.200)}</g>`:'')+PLAGE.traits.map(d=>`<g>${sillon(d)}</g>`).join('')};
 let trait=null;
 const point=e=>{const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(V.querySelector('.stage>.fond').getScreenCTM().inverse());return [f(q.x),f(q.y)]};
 document.addEventListener('pointerdown',e=>{
  const g=e.target.closest&&e.target.closest('.stage [data-o=sable]');PLAGE.ecrit=false;if(!g||!e.isPrimary||g.dataset.bouge)return;
  trait={q:[point(e)],L:0,id:e.pointerId};
 });
 document.addEventListener('pointermove',e=>{
  if(!trait||e.pointerId!==trait.id)return;
  (e.getCoalescedEvents?e.getCoalescedEvents():[e]).forEach(v=>{const c=point(v),a=trait.q[trait.q.length-1],d=Math.hypot(c[0]-a[0],c[1]-a[1]);if(d>1.500){trait.q.push(c);trait.L+=d}});
  if(trait.L<5)return;
  if(!trait.g){PLAGE.ecrit=true;if(PLAGE.ciao){PLAGE.ciao=false;sableEcrit()}trait.g=document.createElementNS('http://www.w3.org/2000/svg','g');V.querySelector('.stage .sillons').appendChild(trait.g);haptic(6)}
  trait.g.innerHTML=sillon(courbe(trait.q));
 });
 const fini=e=>{if(!trait||e.pointerId!==trait.id)return;if(trait.g){PLAGE.traits.push(courbe(trait.q));if(PLAGE.traits.length>80)PLAGE.traits.shift()}trait=null};
 document.addEventListener('pointerup',fini);document.addEventListener('pointercancel',fini);

 // ---------- Gestes ----------
 // Appelle f(0 → 1) à vitesse constante.
 const temps=(ms,g)=>new Promise(ok=>{const t0=performance.now(),d=calme.matches?1:ms,pas=t=>{const k=Math.min(1,Math.max(0,(t-t0)/d));g(k);k<1?requestAnimationFrame(pas):ok()};requestAnimationFrame(pas)});
 const doux=k=>k<.5?2*k*k:1-2*(1-k)*(1-k);
 Object.assign(GESTES,{
  // Un simple toucher (sans tracer) : une vague arrive du large, efface tout et se retire.
  async sable(g){
   if(PLAGE.ecrit){PLAGE.ecrit=false;return}
   const v=g.querySelector('.vague'),s=g.querySelector('.sillons');
   v.setAttribute('opacity',1);setTimeout(()=>{PLAGE.traits=[];PLAGE.ciao=false;s.innerHTML='';joue(g.querySelector('.mouille'),[{opacity:.42},{opacity:.42,offset:.25},{opacity:0}],4200)},calme.matches?0:1420);
   const m=V.querySelector('.stage>.fond').getScreenCTM(),bas=Math.min(340,(innerHeight-m.f)/m.d+16);   // jusqu’au bas de l’écran
   await joue(v,[{transform:'translate(0,-44px)'},{transform:`translate(-14px,${bas}px)`,offset:.44,easing:'ease-in-out'},{transform:`translate(-18px,${bas}px)`,offset:.52},{transform:'translate(-34px,-44px)'}],3000,{easing:'cubic-bezier(.3,.1,.4,1)'});
   v.setAttribute('opacity',0);
  },
  // La petite cuillère plonge dans la glace et revient ; les boules cèdent un peu.
  async gelato(g){
   g.querySelectorAll('.boule').forEach((b,i)=>{if(!/scale\(0\)/.test(b.style.transform))joue(b,[0,-4,3.500,-2,1,0].map(a=>({transform:`rotate(${a}deg)`})),900,{delay:420+i*50})});
   await joue(g.querySelector('.pala'),[{transform:'translate(0,0) rotate(0deg)'},{transform:'translate(-10px,-26px) rotate(-14deg)',offset:.26},{transform:'translate(-26px,-22px) rotate(-22deg)',offset:.44},{transform:'translate(-20px,-32px) rotate(-10deg)',offset:.62},{transform:'translate(0,0) rotate(0deg)'}],1700);
  },
  // Quatre rebonds de plus en plus bas, vus de dessus : le ballon grossit en montant, son ombre s’écarte.
  async ballon(g){
   if(!V.querySelector('.stage [data-o=cartolina][data-on="1"]'))g.parentNode.appendChild(g);   // il passe au-dessus du reste
   const a=BALLE[PLAGE.balle],i=PLAGE.balle=(PLAGE.balle+1)%BALLE.length,b=BALLE[i],lieu=g.querySelector('.lieu'),bal=g.querySelector('.bal'),tour=g.querySelector('.tour'),omb=g.querySelector('.omb'),R=[[0,.4,1],[.4,.68,.5],[.68,.87,.24],[.87,1,.09]];let der=-1;
   lieu.classList.remove('flotte');
   await temps(2300,k=>{
    const m=R.findIndex(q=>k<=q[1]),q=R[m],u=(k-q[0])/(q[1]-q[0]),h=q[2]*4*u*(1-u),e=1-(1-k)**1.700,x=a[0]+(b[0]-a[0])*e,y=a[1]+(b[1]-a[1])*e;
    lieu.setAttribute('transform',`translate(${f(x)} ${f(y)})`);bal.setAttribute('transform',`translate(0 ${f(-14*h)}) scale(${(1+.55*h).toFixed(3)})`);tour.setAttribute('transform',`rotate(${f(e*300)})`);
    omb.setAttribute('transform',`translate(${f(5+22*h)} ${f(8+30*h)}) scale(${(1-.12*h).toFixed(3)})`);omb.setAttribute('fill-opacity',(.36-.18*h).toFixed(3));
    // Une marque dans le sable là où il retombe.
    if(m>der){if(m>0){haptic(6);const c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',x);c.setAttribute('cy',y+3);c.setAttribute('r',15);if(y<58)c.setAttribute('stroke','#fbf7ea');   // sur l’eau, un rond ; dans le sable, une marque
     V.querySelector('.stage .traces').appendChild(c);joue(c,[{opacity:.9},{opacity:0}],2400).then(()=>c.remove())}der=m}
   });
   tour.setAttribute('transform','');lieu.classList.toggle('flotte',!i);
  },
  // La carte postale vient plus près en se retournant ; au toucher suivant elle repart avec une autre image.
  async cartolina(g){
   g.parentNode.appendChild(g);
   const q=s=>g.querySelector(s),ouvre=!g.dataset.on,A=ouvre?REPOS:LU,B=ouvre?LU:REPOS;let face=false;
   if(ouvre){if(!PROV.length)PROV=sh(PROVERBES);ecritProverbe(q('.page'),PROV.pop(),{x:-21,c:0,it:9.400,li:12,fr:7.400,lf:9.300})}
   g.dataset.on=ouvre?1:'';
   await temps(820,t=>{
    const k=doux(t),z={x:A.x+(B.x-A.x)*k,y:A.y+(B.y-A.y)*k-16*Math.sin(Math.PI*k),a:A.a+(B.a-A.a)*k,s:A.s+(B.s-A.s)*k},e=Math.max(.02,Math.abs(Math.cos(Math.PI*k)));
    if(k>=.5&&!face){face=true;if(!ouvre){PLAGE.vue=(PLAGE.vue+1)%VUES.length;q('.recto').innerHTML=recto(PLAGE.vue)}q('.recto').setAttribute('display',ouvre?'none':'');q('.verso').setAttribute('display',ouvre?'':'none')}
    q('.cp').setAttribute('transform',pose(z,e));const h=4+10*Math.sin(Math.PI*k)+3*(z.s-1);q('.ombc').setAttribute('transform',pose({...z,x:z.x+h,y:z.y+h*1.500},e));
   });
  }
 });
})();
