// Venise au crépuscule : pièce rare de la bottega pour les questions. Un autre lieu, dessiné en entier (pas une variante de couleurs).
// Mêmes règles que la place (js/place.js) : 390 × 240, prolongé de chaque côté et vers le bas, un geste par objet au toucher.
//   palais des Doges : les fenêtres s’éclairent   ·   campanile : la cloche et l’heure en italien   ·   pigeons : montent sur les merlons
//   ciel : feu d’artifice, comme à la fête du Redentore   ·   gondole : glisse et revient   ·   eau : des ronds et des reflets
// Dessiné seulement quand on l’affiche : rien au démarrage.
LIEUX.venezia=()=>{
 const {f,p,l,r,zone,n,tic,pigeon,enseigne}=TRAITS,IV='#f1e4d0',OM='#cbb09c',NO='#3b3047',ROS='#d9a28a',LOIN='#6b4a68',EAU='#304c66';
 // Ciel : bandes à plat jusqu’à l’horizon, quelques nuages, le soleil derrière San Giorgio
 const ciel=[[44,'#54405f'],[78,'#6d4a66'],[106,'#8b5a6a'],[130,'#ad6c69'],[150,'#cb866e'],[167,'#dfa27c']].map(([y,c])=>r(-1000,y,2400,185-y,c)).join('')
  +p('M150 70q22-7 48 0-24 5-48 0zM206 96q26-7 60 0-30 5-60 0zM318 62q30-8 66 0-34 6-66 0zM-120 60q40-9 90 0-44 6-90 0zM430 100q40-9 90 0-44 6-90 0z','#8b5a6a','fill-opacity=".75"')+'<circle cx="204" cy="158" r="21" fill="#f3c08d"/>';
 const feu=(x,y,R,c,d,m=26)=>`<g class="feuart" transform="translate(${x} ${y})"><path class="fusee" d="M0 ${158-y}V0" pathLength="1" stroke="#f3dcb4" stroke-width="1.200" stroke-dasharray=".22 1.200" stroke-dashoffset=".22" fill="none"/><g fill="none" stroke-linecap="round">${n(0,m).map(i=>{const a=(i+(R%2?.5:0))*2*Math.PI/m,q=R*[1,.6,.84,.6][i%4];return `<path class="rai" d="M${f(4*Math.cos(a))} ${f(4*Math.sin(a))}L${f(q*Math.cos(a))} ${f(q*Math.sin(a)+q*.07)}" pathLength="1" stroke="${i%2?d:c}" stroke-width="${i%2?1.3:1.8}" stroke-dasharray=".42 1.200" stroke-dashoffset=".42" opacity="0"/>`}).join('')}</g></g>`;
 const artifice=`<g class="obj" data-o="artifice">${feu(182,48,42,'#f2c879','#f7ead2',32)}${feu(226,80,31,'#f3b09a','#f7ead2',26)}${feu(214,26,27,'#f7ead2','#f2c879',24)}${zone(134,0,116,132)}</g>`;
 // Au loin : San Giorgio à gauche, la Salute à droite, puis des toits
 const loin=p('M150 180v-7h8v-4h10v-7l7-6 7 6v7h6v-31l3-10 3 10v31h9v6h14v5z','#8d5d6c')+p('M170 163a5 6 0 0 1 10 0z','#8d5d6c')
  +p('M318 180v-26h10v-10h6v-7a19 21 0 0 1 38 0v7h5v-3a9 10 0 0 1 18 0v13h14v-9l11-6 11 6v6h16v-12l13-7 13 7v16h20v-10h5v-24l4-12 4 12v24h12v8l14-7 14 7v7h24v-13l12-6 12 6v9h30v-6l15-7 15 7v13h40v-9l12-6 12 6v9h60v-12l14-7 14 7v12h500V180z',LOIN)+p('M350.500 117v-8a2.500 2.500 0 0 1 5 0v8zM352.300 106v-6h1.400v6zM384.800 132v-6h1.400v6z',LOIN)
  +l('M341 137q1-13 9-18M365 137q-1-13-9-18M353 137v-20M334 144h38M328 154h62','#83597a',1)+p('M338 180v-14a4 4 0 0 1 8 0v14zM360 180v-14a4 4 0 0 1 8 0v14z','#563a57');
 // Le palais des Doges : loggias gothiques, mur rose à losanges, merlons
 const G=n(-12,14).map(i=>104-(13-i)*52+0).filter(x=>x>-560),P=n(0,28).map(i=>117-i*26).filter(x=>x>-590);
 const fen=(x,e=0)=>`M${x-9-e} ${97+e/2}V78q0-9 ${9+e}-${15+e}q${9+e} ${6+e} ${9+e} ${15+e}V${97+e/2}z`,haute=x=>`M${x-9.5} 134V122q0-7 9.500-11 9.500 4 9.500 11v12z`,basse=x=>`M${x-9.800} 180V154q0-10 9.800-15 9.800 5 9.800 15v26z`;
 const palais=r(-600,50,730,58,ROS)+l(n(0,58).map(i=>`M${f(130-i*12.6)} 52l-54 54M${f(130-i*12.6-54)} 52l54 54`).join(''),'#c88e78',.7,'stroke-opacity=".55" clip-path="url(#mur)"')+'<clipPath id="mur"><rect x="-600" y="52" width="730" height="54"/></clipPath>'
  +p(n(0,68).map(i=>`M${f(127-i*10.7)} 49v-5q2.600-1.500 3-6 .4 4.500 3 6v5z`).join(''),IV)+r(-600,48,733,4,IV)+r(-600,52,731,1.500,OM)+r(-600,106,732,74,IV)+r(-600,109,731,1.300,OM)+r(-600,134,732,3,'#fbf3e4')+r(-600,137,731,1.200,OM)
  +G.map(x=>p(fen(x,2.6),IV)+p(fen(x),NO)+l(`M${x} 66v31M${x-9} 80h18`,IV,1.200)+r(x-13,98,26,2.600,IV)+r(x-13,100.6,26,1.200,'#c88e78')).join('')
  +P.map(x=>p(haute(x),NO)+p(basse(x),NO)+p(`M${x-9.800} 180V154q0-10 9.800-15l1.200.7q-7.600 5-7.600 14.300v26z`,OM)+`<circle cx="${x+13}" cy="116.500" r="3" fill="${NO}"/>`+r(x+9.800,152,6.400,2,OM)).join('')+r(124,53,6,127,'#b98a78','fill-opacity=".5"');
 const reverbere=`${l('M24 215V166M24 178h-9v-5M24 178h9v-5','#2c2638',1.800,'stroke-linejoin="round"')}${p('M19 215h10l-2-5h-6z','#2c2638')}${[[24,160],[15,168],[33,168]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="4.300" fill="#d9a7a6"/>`).join('')}`;
 const lanternes=`<g class="obj" data-o="lanternes">${G.map(x=>`<g class="lan">${p([x-13,x+13].map(q=>haute(q)+basse(q)).join(''),'#e39a4c','class="lueur" opacity="0"')}<circle class="halo" cx="${x}" cy="82" r="17" fill="#ffd9a0" opacity="0"/>${p(`M${x-7.800} 79h7v-11q-7 4.500-7 11zM${x+.800} 79h7q0-6.500-7-11zM${x-7.800} 81h7v15.500h-7zM${x+.800} 81h7v15.500h-7z`,'#ffd890','class="feu" opacity="0"')}</g>`).join('')}<g class="lan">${reverbere}<circle class="lueur" cx="24" cy="165" r="19" fill="#ffd3a8" opacity="0"/><g class="feu" fill="#ffe9c4" opacity="0"><circle cx="24" cy="160" r="4.300"/><circle cx="15" cy="168" r="4.300"/><circle cx="33" cy="168" r="4.300"/></g><circle class="halo" cx="24" cy="165" r="12" fill="#ffd3a8" opacity="0"/></g>${zone(-600,42,730,138)}</g>`;
 // Le quai, dalles d’Istrie
 const quai=r(-600,180,734,35,'#c3a793')+l('M-600 189H134M-600 201H134'+n(0,28).map(i=>`M${130-i*27} 180l${f(-6+i*-1.6)} 35`).join(''),'#ab8f80',.8)+p('M130 180L102 192H-600V180z','#5d4559','fill-opacity=".38"')+r(-600,214,736,3.400,IV)+r(-600,217.4,734,9,'#7d6474')+l(n(0,18).map(i=>`M${120-i*40} 217.400v9`).join(''),'#6a5264',.9);
 // Le campanile de Saint-Marc
 const campanile=`${r(252,174,66,8,'#c3a793')+r(250,173,70,2.600,IV)+r(252,182,66,5,'#7d6474')}<g class="obj" data-o="campanile">${r(265,66,38,108,'#b4634b')+r(265,66,8,108,'#8f4a3c')+l('M277 112v60M284 112v60M291 112v60','#d08a6e',1.200)}${p('M264 25L284 3l20 22z','#6c9a8c')+p('M264 25L284 3l-6 22z','#4f7a70')}<circle cx="284" cy="2.500" r="1.800" fill="#e2b85f"/>${r(262,24,44,5,IV)+r(265,29,38,37,'#b4634b')+r(265,29,8,37,'#8f4a3c')+r(262,63,44,4.500,IV)+r(265,67.5,38,1.600,OM)+r(263,106,42,3.600,IV)+r(265,109.600,38,1.500,OM)}
  ${p('M271 63V47a13 13 0 0 1 26 0v16z',IV)+p('M273.500 63V47a10.500 10.500 0 0 1 21 0v16z',NO)}<g class="cloche">${l('M284 38v5','#d9b46c',1.600)+p('M284 41.500c5 0 5.500 5 6 9 .3 2.500 1.500 3.500 2.500 5h-17c1-1.500 2.200-2.500 2.500-5 .5-4 1-9 6-9z','#d9b46c')}<circle cx="284" cy="57" r="1.800" fill="#94743a"/></g>
  <g class="sons" fill="none" stroke="${IV}" stroke-width="1.500" stroke-linecap="round">${['M254 42q-5 8 0 16','M314 42q5 8 0 16','M247 38q-8 12 0 24','M321 38q8 12 0 24'].map(d=>`<path d="${d}" opacity="0"/>`).join('')}</g>
  <circle cx="284" cy="87" r="15.500" fill="#e2b85f"/><circle cx="284" cy="87" r="13.600" fill="#24406a"/>${l(tic,'#e9cd8b',1)}<circle cx="284" cy="87" r="6.500" fill="none" stroke="#4b6c97" stroke-width=".8"/><g transform="translate(284 87)">${l('M0 1.500V-6.600','#f7ead2',2,'class="hh" stroke-linecap="round"')+l('M0 2V-10.200','#f7ead2',1.200,'class="mm" stroke-linecap="round"')}<circle r="1.400" fill="#e2b85f"/></g>${zone(254,0,60,174)}</g>`;
 // L’eau : reflets en traits plats
 const h=(i,k)=>Math.abs(Math.sin(i*12.9898+k*78.233)*43758.5453)%1;
 const traits=(x0,x1,y0,y1,m,c,w,cl,o=1)=>`<g class="${cl}">${l(n(0,m).map(i=>{const y=y0+(y1-y0)*i/m,L=5+h(i,1)*(x1-x0)*.5,x=x0+h(i,2)*(x1-x0-L);return `M${f(x)} ${f(y)}h${f(L)}`}).join(''),c,w,`stroke-linecap="round" stroke-opacity="${o}"`)}</g>`;
 const eau=r(-1000,180,2400,900,EAU)+r(-1000,180,2400,3.500,'#a5717a')+r(-1000,183.500,2400,4,'#6f5f77')+traits(182,226,185,236,15,'#f0b98c',2,'moire',.85)+traits(262,306,190,240,13,'#a65f50',2.400,'moire b',.7)+traits(322,392,188,214,9,'#5c4766',2,'moire',.9)+traits(-560,1100,226,300,60,'#4f6f88',1.400,'moire b',.8)+traits(136,390,188,240,26,'#55758e',1.300,'moire',.8)+traits(400,1300,188,240,40,'#55758e',1.300,'moire b',.8);
 const surface=`<g class="obj" data-o="eau"><g fill="none" stroke="#a9c3cf" stroke-width="1.100">${[[196,204],[178,222],[224,232]].map(c=>`<ellipse class="rond2" cx="${c[0]}" cy="${c[1]}" rx="9" ry="2.200" opacity="0"/>`).join('')}</g>${zone(134,186,256,54)}</g>`;
 // Pieux d’amarrage
 const pieu=(x,y,b,c)=>`<ellipse cx="${x+2}" cy="${b}" rx="8" ry="1.800" fill="#22394f"/>${r(x,y,4.600,b-y,IV)+p(n(0,Math.floor((b-y)/9)).map(i=>`M${x} ${f(y+4+i*9)}l4.600-3v4.500l-4.600 3z`).join(''),c)+r(x+3.300,y,1.300,b-y,'#3b3047','fill-opacity=".25"')}<circle cx="${x+2.300}" cy="${y-2}" r="3" fill="#e2b85f"/>`;
 // La gondole : fer de proue à six dents, sièges rouges, rame posée
 const gondole=`<g class="obj" data-o="gondole"><g class="sillage" fill="none" stroke="#a9c3cf" stroke-width="1.200" stroke-linecap="round"><path d="M236 219q24 5 60 5" opacity="0"/><path d="M226 224q34 7 84 6" opacity="0"/></g><g class="coque"><path d="M240 217q50 7 104-1-8 9-52 9t-52-8z" fill="#20354a"/>
  ${l('M322 196L372 217','#c49a6a',1.800,'stroke-linecap="round"')}${p('M362 213l12 3.500-1.500 3.500-12-4z','#c49a6a')}
  ${p('M284 205v-7q0-3 3-3h3v10zM300 205v-6q0-2 2-2h3v8z','#8e2f2b')+p('M290 201h12v4h-12z','#b4483e')+l('M285.500 197q1-1.500 3-1.500','#e2b85f',1)}
  ${p('M228 196c4 7 16 11 34 12h46c22-1 36-7 42-22 1 16-12 31-42 33h-40c-24-1-38-9-40-23z','#1c1a22')+p('M233 202c8 6 18 8 30 8.500h45c16-.5 28-4 36-12-7 10-20 14-36 14.500h-45c-14-.5-24-4-30-11z','#3a3543')}${l('M244 214q12 4 26 4h36q16-.5 28-7','#c9a765',.9)}
  ${p('M350 186c1-5 4-7 5-10-4 1-7 4-7 9z','#1c1a22')}<path d="M228 197c-3-5-3-11 0-15 1.500-2 4-2 4.500 0-3 3-3.500 8-1.500 13z" fill="#d6dade"/><path d="M226 184h-4M225.500 187h-4.500M225.500 190h-4.500M226 193h-4M227 196h-3.500M232 188h3.500" stroke="#d6dade" stroke-width="1.300" stroke-linecap="round"/></g>${zone(218,176,162,50)}</g>`;
 const pigeons=`<g class="obj" data-o="pigeons">${p('M62 212l36-1 26 1-9 2.200H70z','#5d4559','class="omp" fill-opacity=".45"')}${zone(48,190,80,28)}${[[66,210,1,34],[92,212,-1,86],[114,207,-1,112]].map(a=>pigeon(...a).replace('data-t=','data-h="42" data-t=')).join('')}</g>`;
 return `<svg class="place" viewBox="0 0 390 240" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${ciel}${artifice}${loin}${eau}${palais}${quai}${lanternes}${campanile}${surface}${pieu(146,150,206,'#2f5a80')+pieu(158,158,214,'#2f5a80')+pieu(238,146,200,'#a8462f')}${gondole}${pigeons}<g transform="translate(262 87)">${enseigne}</g></svg>`;
};

Object.assign(GESTES,{
 // Trois fusées montent l’une après l’autre et s’ouvrent en traits d’or.
 async artifice(o){
  const F=[...o.querySelectorAll('.feuart')];
  await Promise.all(F.map((g,i)=>{const d=[0,900,1750][i],m=joue(g.querySelector('.fusee'),[{strokeDashoffset:.22},{strokeDashoffset:-1}],760,{delay:d,easing:'cubic-bezier(.2,.6,.5,1)'});
   g.querySelectorAll('.rai').forEach(r=>joue(r,[{strokeDashoffset:.42,opacity:0},{strokeDashoffset:.2,opacity:1,offset:.12},{strokeDashoffset:-.5,opacity:1,offset:.6},{strokeDashoffset:-1,opacity:0}],1700,{delay:d+620,easing:'cubic-bezier(.15,.7,.4,1)'}));
   return m}));
  await reflets(2100);
 },
 // La gondole recule de quelques brasses le long du quai, puis revient s’amarrer.
 async gondole(o){
  const c=o.querySelector('.coque'),ms=7600;
  o.querySelectorAll('.sillage path').forEach((s,i)=>[0,3900].forEach(t=>joue(s,[{transform:'translate(0,0)',opacity:0},{opacity:.8,offset:.25},{transform:`translate(${t?-14:26}px,2px)`,opacity:0}],2300,{delay:t+300+i*260,easing:'ease-out'})));
  joue(c,[0,1.300,-1,.900,-1.100,.700,-.400,0].map(a=>({transform:`rotate(${a}deg)`})),ms);
  await joue(o,[{transform:'translate(0,0)'},{transform:'translate(-62px,1.500px)',offset:.46},{transform:'translate(-62px,1.500px)',offset:.54},{transform:'translate(0,0)'}],ms);
 },
 async eau(o){
  o.querySelectorAll('.rond2').forEach((e,i)=>[0,1].forEach(k=>joue(e,[{transform:'scale(.3)',opacity:.95},{transform:'scale(3)',opacity:0}],1500,{delay:i*320+k*620,easing:'ease-out'})));
  await reflets(2600);
 }
});
// Les reflets glissent un peu, dans un sens et dans l’autre.
const reflets=ms=>Promise.all([...V.querySelectorAll('.place .moire')].map((e,i)=>joue(e,[0,7,-6,5,-3,0].map(x=>({transform:`translate(${i%2?-x:x}px,0)`})),ms)));
