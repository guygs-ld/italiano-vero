// Illustrations des exercices (affiches de l’onglet S’entraîner et d’Aujourd’hui), dessinées en SVG.
// Registre : affiche de voyage et planche botanique. Couleurs sourdes, peu de détails, pas de personnages ni de traits « dessin animé ».
const ART=(()=>{
 const C={iv:'#f4ecdb',sa:'#dcc7a0',sa2:'#bfa47a',ink:'#2b2f33',br:'#7d3b2c',br2:'#9c5240',oc:'#d9ad4b',ve:'#3f5546',ve2:'#5f7350',nu:'#24394b',nu2:'#3a566d',no:'#6f452e',no2:'#8a5a3d'};
 const svg=(w,h,s,mode='xMidYMax meet',c='')=>`<svg class="art ${c}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="${mode}" aria-hidden="true">${s}</svg>`;
 const f=n=>+n.toFixed(2),poly=(pts,fill,o='')=>`<path d="M${pts.map(p=>f(p[0])+' '+f(p[1])).join('L')}z" fill="${fill}"${o}/>`;
 const ligne=(d,c,l=1,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${l}" ${o}/>`;

 // Questions : un portique en perspective, avec son ombre portée au sol.
 const portique=(()=>{
  const VX=64,VY=112,A=300,B=62,HT=1.95,HA=1.2,K=1.5,M=.28;          // point de fuite, écartement du mur, œil, hauteurs, soleil
  const mur=(z,h,e=1)=>[VX+A*e/z,VY-B*(h-1)*1.15/z+0],sol=(X,z)=>[VX+A*X/z,VY+B*1.15/z];
  const arc=(z1,z2,g)=>{const p=[g(z1,0)],m=(z1+z2)/2,r=(z2-z1)/2;for(let i=0;i<=18;i++){const a=Math.PI*i/18;p.push(g(m-r*Math.cos(a),HA*.78+Math.sin(a)*.5))}p.push(g(z2,0));return p};
  const ombre=(z,h)=>sol(1-h*K*.42,z+h*M);
  const Z=[];for(let z=1.02;z<9;z+=.62)Z.push([z,z+.46]);
  let s=poly([[0,VY],[360,VY],[360,186],[0,186]],'#c9a765');
  s+=poly([[0,VY-9],[34,VY-15],[70,VY-8],[70,VY],[0,VY]],'#1d352b');
  s+=poly([ombre(.9,0),ombre(.9,HT),ombre(40,HT),ombre(40,0)],'#75643c');
  Z.forEach(([a,b])=>{s+=poly(arc(a,b,ombre),'#c9a765')});
  s+=poly([mur(.9,0),mur(.9,HT),mur(60,HT),mur(60,0)],C.sa);
  s+=poly([mur(.9,HT),mur(.9,HT+.13),mur(60,HT+.13),mur(60,HT)],C.iv);
  s+=poly([mur(.9,1.62),mur(.9,1.66),mur(60,1.66),mur(60,1.62)],C.sa2);
  Z.forEach(([a,b],i)=>{const id='ar'+i;s+=`<clipPath id="${id}">${poly(arc(a,b,(z,h)=>mur(z,h)),'#000')}</clipPath><g clip-path="url(#${id})">${poly(arc(a,b,(z,h)=>mur(z,h)),'#22332c')}${poly([mur(b,0),mur(b,1.7),mur(b,1.7,1.16),mur(b,0,1.16)],'#a98d62')}</g>`});
  const t=sol(-.12,3.1);s+=`<path d="M${f(t[0])} ${f(t[1])}l-30 3.500 29-5z" fill="#75643c"/><path d="M${f(t[0]-2.2)} ${f(t[1])}l.6-14q1.600-2 3.200 0l.6 14z" fill="${C.ink}"/><circle cx="${f(t[0])}" cy="${f(t[1]-17)}" r="2.1" fill="${C.ink}"/>`;
  return svg(360,186,s,'xMidYMid slice');
 })();

 // Conjugaison : détail d’une façade, volets et lumière rasante.
 const facade=(()=>{
  let s=`<path d="M0 0h180v172H0z" fill="${C.sa}"/><path d="M0 0h180v13H0z" fill="${C.iv}"/><path d="M0 13h180v4H0z" fill="${C.sa2}"/><path d="M0 95h180v5H0z" fill="${C.iv}"/><path d="M0 100h180v2.500H0z" fill="${C.sa2}"/>`;
  [32,112].forEach(y=>[-2,60,122].forEach((x,i)=>{const ferme=(x+y)%4===2&&y>40||i===0&&y<40;
   s+=`<path d="M${x+12} ${y+48}V${y+4}h36v44z" fill="${C.iv}"/><path d="M${x+16} ${y+48}V${y+8}h28v40z" fill="#2a3a36"/>`;
   s+=ferme?`<path d="M${x+16} ${y+8}h13.500v40H${x+16}zM${x+30.500} ${y+8}H${x+44}v40H${x+30.500}z" fill="${C.ve}"/>`:`<path d="M${x+1} ${y+8}h11v40h-11zM${x+48} ${y+8}h11v40h-11z" fill="${C.ve}"/><path d="M${x+30} ${y+8}v40M${x+16} ${y+24}h28" stroke="${C.iv}" stroke-width="1.6"/>`;
   const v=ferme?[x+18,x+32]:[x+2.500,x+49.500];v.forEach(a=>{for(let k=0;k<9;k++)s+=`<path d="M${a} ${y+12+k*4}h${ferme?10:8}" stroke="#2c3e33" stroke-width="1"/>`});
   s+=`<path d="M${x+9} ${y+48}h42v3.500H${x+9}z" fill="${C.iv}"/><path d="M${x+9} ${y+51.500}h42v2H${x+9}z" fill="${C.sa2}"/>`}));
  s+=`<path d="M0 0h74L0 128zM180 60v112H116z" fill="#4a2a1e" fill-opacity=".2"/>`;
  return svg(180,172,s,'xMidYMid slice');
 })();

 // Cartes : deux cartes à jouer, dont « il caffè ».
 const tasse=`${ligne('M-8-23c-4-5 4-8 0-14M0-22c-4-5.500 4-9 0-16M8-23c-4-5 4-8 0-14','#b39a72',1.700,'stroke-linecap="round"')}<ellipse cx="1" cy="21" rx="27" ry="4.800" fill="#5e2a1f"/><ellipse cx="1" cy="19.500" rx="27" ry="4.600" fill="${C.br2}"/><ellipse cx="0" cy="18.500" rx="13" ry="2.200" fill="#5e2a1f" fill-opacity=".55"/>
  ${ligne('M17-8h4.500a6.200 6.200 0 0 1 0 12.400H15',C.br,3.200)}<path d="M-20-13h40v4C20 5 12 18 0 18S-20 5-20-9z" fill="${C.br2}"/><path d="M9-13h11v4C20 5 12 18 0 18 7 12 10 0 9-13z" fill="${C.br}"/>${ligne('M-18.800-2.500q18.800 5.500 37.600 0',C.iv,1.300)}<ellipse cx="0" cy="-13" rx="20" ry="4.300" fill="${C.iv}"/><ellipse cx="0" cy="-12.600" rx="17" ry="3.200" fill="#3a2519"/><path d="M-17-12.600a17 3.200 0 0 1 20-3.150c-5 1-9 1.600-11 3.600-1 1-4 2-6 2.200a17 3.200 0 0 1-3-2.650z" fill="#a8733f"/>`;
 let tr='';for(let i=-5;i<=5;i++)tr+=`M${i*9-50}-55l100 110M${i*9+50}-55l-100 110`;
 const cartes=svg(180,172,`<g transform="translate(108 92) rotate(9)"><rect x="-37" y="-55" width="74" height="110" rx="5" fill="${C.iv}"/><clipPath id="dos"><rect x="-32" y="-50" width="64" height="100" rx="2"/></clipPath><rect x="-32" y="-50" width="64" height="100" rx="2" fill="${C.ve}"/><g clip-path="url(#dos)">${ligne(tr,'#8d9c85',.8)}</g></g>
  <g transform="translate(78 88) rotate(-4)"><rect x="-37" y="-55" width="74" height="110" rx="5" fill="#000" fill-opacity=".18" transform="translate(2.500 3)"/><rect x="-37" y="-55" width="74" height="110" rx="5" fill="#fbf6ea"/><rect x="-32" y="-50" width="64" height="100" rx="2" fill="none" stroke="#c9b88f" stroke-width=".8"/>${tasse}<text y="44" text-anchor="middle" font-size="9.500" fill="${C.ink}">il caffè</text></g>`);

 // Dictée : un poste de radio en noyer.
 const radio=(()=>{let g='',t='';for(let x=22;x<84;x+=3)g+=`M${x} 62v62`;for(let i=0;i<15;i++)t+=`M${97+i*4} 82v${i%5?4:8}`;
  return svg(180,172,`<path d="M-300 144h780v60h-780z" fill="#1b2c3a"/><rect x="8" y="48" width="164" height="94" rx="7" fill="${C.no}"/><rect x="8" y="48" width="164" height="7" rx="3.500" fill="${C.no2}"/>${ligne('M12 134c40-4 90 3 156-2M12 59c50 3 100-3 156 0','#5c3825',.8)}
  <rect x="18" y="62" width="68" height="66" rx="3" fill="#c9b48a"/>${ligne(g.replaceAll('v62','v66'),'#a78f64',1)}
  <rect x="94" y="62" width="70" height="32" rx="3" fill="#efe0b9"/>${ligne(t,'#6b5a3a',.9)}<path d="M99 72h16M121 72h12M139 72h18" stroke="#6b5a3a" stroke-width="1.500"/><path d="M128 64v28" stroke="${C.br2}" stroke-width="1.600"/>
  <circle cx="109" cy="112" r="10" fill="#3a2519"/><circle cx="109" cy="112" r="7" fill="#c7a866"/><circle cx="149" cy="112" r="10" fill="#3a2519"/><circle cx="149" cy="112" r="7" fill="#c7a866"/><path d="M109 112v-6M149 112l4.500-4" stroke="#3a2519" stroke-width="1.500"/><path d="M24 142h12v4H24zM144 142h12v4h-12z" fill="#2c1b12"/>`)})();

 // Rédaction : une enveloppe par avion et un stylo-plume.
 const lettre=(()=>{let b='';for(let i=0;i<13;i++)b+=`<path d="M${14+i*12} 138l4-6h6l-4 6zM${14+i*12} 46l4-6h6l-4 6z" fill="${i%2?C.nu2:C.br2}"/>`;
  return svg(180,172,`<g transform="rotate(-5 90 90)"><path d="M12 42h156v100H12z" fill="#000" fill-opacity=".14"/><path d="M12 38h156v100H12z" fill="#fbf6ea"/>${b}
  <path d="M130 50h28v34h-28z" fill="${C.iv}" stroke="#cbbd9c" stroke-width=".8" stroke-dasharray="2 1.500"/><path d="M133 53h22v28h-22z" fill="${C.ve}"/><path d="M133 81V68q5.500-7 11 0v13zM144 81V68q5.500-7 11 0v13z" fill="${C.sa}"/>
  <g fill="none" stroke="${C.ink}" stroke-opacity=".5" stroke-width="1"><circle cx="112" cy="66" r="13"/><circle cx="112" cy="66" r="8.500"/><path d="M125 60q6-3 12 0t12 0M125 66q6-3 12 0t12 0M125 72q6-3 12 0t12 0"/></g>
  ${ligne('M56 100c6-8 8 4 13-1s6-6 10 0 9-5 13 0 10-3 24-1M56 113c5-6 9 3 14 0s8-4 13 0 8-2 15-1',C.ink,1.300,'stroke-opacity=".75" stroke-linecap="round"')}</g>
  <g transform="translate(118 118) rotate(-52)"><path d="M0 0l13-4.500v9z" fill="#c7a866"/><path d="M0 0h9" stroke="#6b5a3a" stroke-width=".8"/><path d="M13-5h44v10H13z" fill="${C.ink}"/><path d="M36-5.500h3v11h-3z" fill="#c7a866"/><path d="M57-5h6q4 0 4 5t-4 5h-6z" fill="${C.ink}"/><path d="M15-3h40" stroke="#fff" stroke-opacity=".25" stroke-width="1"/></g>`)})();

 // Session du jour : collines du soir, en plans superposés.
 const cypres=(x,y,h,c)=>`<path d="M${x} ${y-h}c${f(h*.1)} ${f(h*.3)} ${f(h*.12)} ${f(h*.75)} ${f(h*.03)} ${h}h-${f(h*.06)}c-${f(h*.09)}-${f(h*.25)}-${f(h*.07)}-${f(h*.7)} ${f(h*.03)}-${h}z" fill="${c}"/>`;
 const colline=svg(360,170,`<circle cx="262" cy="74" r="26" fill="#f6e3b6"/><path d="M0 104c50-20 96-26 150-12s120 8 210-14v92H0z" fill="#b98d62"/><path d="M0 122c70-26 130-14 190-4s110 0 170-16v68H0z" fill="#8a7a4e"/>
  <path d="M150 96h15v11h-15zM165 99h9v8h-9z" fill="#ecdcb8"/><path d="M148 96l9.500-6 9.500 6zM164 99l5-4 7 4z" fill="${C.br}"/>${cypres(143,108,24,'#3b4a36')}${cypres(181,109,20,'#3b4a36')}${cypres(187,110,26,'#3b4a36')}
  <path d="M0 140c60-20 130-12 196-2s112 2 164-12v44H0z" fill="#5a6544"/>${[0,1,2,3,4,5,6].map(i=>cypres(214+i*17,143-i*2.300,36-i*1.500,'#2d3b2e')).join('')}<path d="M0 158c70-14 150-8 220-3s100-2 140-9v24H0z" fill="#39493a"/>
  ${ligne('M18 150c40-8 70-8 110-3M40 156c30-5 50-5 84-1M244 152c30 1 60-2 92-7','#77805a',1)}`,'xMidYMax slice');

 // Mot du jour : cinq cases.
 const lettres=svg(360,92,[['G','#4f7f56'],['I',''],['O','#b98d3a'],['C',''],['O','#4f7f56']].map((l,i)=>`<g transform="translate(${38+i*58} 18)"><rect width="50" height="50" rx="4" fill="${l[1]||'none'}" stroke="${l[1]||'#7c8491'}" stroke-width="1.200"/><text x="25" y="36" text-anchor="middle" font-size="30" fill="${C.iv}">${l[0]}</text></g>`).join(''));

 // Décors qui remplissent le bas de l’écran (cartes et dictée) : le haut du dessin reste toujours visible,
 // et sur grand écran il se prolonge de chaque côté (il dépasse du cadre SVG).
 // Table de café vue de dessus : espresso, carnet, cantuccini et stylo (le bois est dans css/exercices.css).
 // Les objets (.obj, data-o) s’animent au toucher : voir js/table.js. Ils tiennent dans les 210 premières unités, visibles sur téléphone.
 const ombre='fill="#24150d" fill-opacity=".34"',rr=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${c[0]==='#'?`fill="${c}"`:c}/>`,rond=(r,c,x=0,y=0)=>`<circle cx="${x}" cy="${y}" r="${r}" ${c[0]==='#'?`fill="${c}"`:c}/>`;
 const zone=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill-opacity="0"/>`;
 const biscuit=(x,y,a)=>{const d='M-26 8C-28-6-10-12 6-11C22-10 32-4 30 8C28 14-24 15-26 8z';return `<g class="obj" data-o="biscuit" data-x="${x}" data-y="${y}" data-a="${a}" transform="translate(${x} ${y}) rotate(${a})"><g class="gateau"><path class="omb" d="${d}" ${ombre} transform="translate(3 5)"/><path d="${d}" fill="#b98149"/><path d="M-22 6C-22-4-8-8 6-7.500C19-7 27-2 26 6C22 10-20 11-22 6z" fill="#dcb37e"/><path d="M-13-1q4-3 7 0-3 4-7 0zM-1 4q4-3 8 0-4 3-8 0zM9-2q4-3 8 0-4 3-8 0zM16 4q3-3 7 0-3 3-7 0z" fill="#8a5a3d"/><path class="trempe" d="M-26 8C-27-2-19-7-10-9.500-7-4-11 2-8 12.500-18 12.500-25 11.500-26 8z" fill="#4a2c1a" opacity="0"/></g><g class="miettes" fill="#cfa069" opacity="0">${[[-17,-3,1.500],[-21,5,1.100],[-15,8,1.700],[-24,0,.9],[-19,11,1]].map(m=>rond(m[2],'data-m="1"',m[0],m[1])).join('')}</g>${zone(-32,-18,68,40)}</g>`};
 // Couverture du carnet, ouverte d’un angle t (radians) autour de sa tranche : le bord libre se rapproche de l’œil.
 const plat=(t,l=111)=>{const x=f(-58+l*Math.cos(t)),h=93*(1+.13*Math.sin(t));return `M-58-92L${x} ${f(1-h)}L${x} ${f(1+h)}L-58 94z`};
 const table=svg(390,330,`<clipPath id="mordu"><path d="M-15-30V-14a5.500 5.500 0 0 1 4 8.500 5.500 5.500 0 0 1 1.500 9 5.500 5.500 0 0 1-2.500 8.500V30H60V-30z"/></clipPath>
  <g class="obj" data-o="cafe" transform="translate(87 104) scale(.87)">${rond(87,ombre,7,11)}${rond(86,'#efe6d4')}${rond(78,'fill="none" stroke="#7d3b2c" stroke-width="2"')}${rond(60,'#e0d2b6')}
   <g transform="rotate(-32)">${rr(42,-8,42,24,11,'fill="#24150d" fill-opacity=".16"')}${rr(40,-12,42,24,11,'#f8f2e5')}${rr(50,-5.500,23,11,5.500,'#d6c7a8')}</g>${rond(52,'fill="#24150d" fill-opacity=".2"',3,5)}${rond(51,'#f8f2e5')}${rond(44.500,'#d9ccb1')}${rond(42,'#4a2c1a')}
   <g class="creme"><path d="M-41 0A41 41 0 0 1 28-30C10-22-6-24-18-10C-28 2-24 16-32 24A41 41 0 0 1-41 0z" fill="#a8733f"/><path d="M-34-2A34 34 0 0 1 6-33C-4-24-16-22-24-10C-28-4-30 2-34-2z" fill="#c89a62"/></g>${rond(12,'class="onde" fill="none" stroke="#c89a62" stroke-width="1.600" opacity="0"')}
   <g class="cuil"><g transform="translate(10 2) rotate(38)"><path d="M-86 66C-86 58-72 56-64 61L10 65.500C13 66 13 69 10 69.500L-64 72C-72 77-86 74-86 66z" fill="#24150d" fill-opacity=".22"/><path d="M-66 58.500L10 61.500C13 62 13 65 10 65.500L-66 66.500z" fill="#aaa393"/><g class="bol"><path d="M-86 62C-86 54-72 52-64 57.500V67.500C-72 73-86 70-86 62z" fill="#aaa393"/><path d="M-83 62C-82 56-72 55-67 59C-71 63-79 64-83 62z" fill="#dcd6c8"/></g></g></g>
   <g fill="none" stroke="#fbf6ea" stroke-width="3.400" stroke-linecap="round">${['M-14 16c-9-9 9-15 0-25s8-15 0-24','M2 12c-9-10 9-17 0-28s8-17 0-27','M18 16c-9-9 9-15 0-25s8-15 0-24'].map(d=>`<path class="vapeur" d="${d}" opacity="0"/>`).join('')}</g>${zone(-90,-90,180,180)}</g>
  <g class="obj" data-o="carnet" transform="translate(319 112) rotate(-17) scale(.86)">${rr(-52,-84,122,190,5,ombre)}${rr(-60,-94,122,190,5,'#36493c')}${rr(-56,-89,115,181,2,'#d9ccb1')}${rr(-56,-89,112,181,2,'#f6efe0')}${ligne('M-38-60h84M-38 65h84','#b98a5e',.9)}<g class="page" text-anchor="middle" fill="${C.ink}"></g>${rr(-56,-89,112,181,2,'class="voile" fill="#24150d" fill-opacity="0"')}
   <path class="feuillet" d="${plat(0,108)}" fill="#efe6d4" stroke="#d9ccb1" stroke-width=".8"/><path class="plat" d="${plat(0)}" fill="#4a6353" stroke="#4a6353" stroke-width="4" stroke-linejoin="round"/>
   <g class="titre">${rr(-34,-67,68,40,2,'#efe6d4')}${ligne('M-26-34.500h52','#b98a5e',.9)}<path class="mot" transform="translate(-13.500 -8) scale(.88)" d="M-6-50.500c-3-3.500-9.500-1.500-10 4-.4 5.500 5.500 7 10 3 3-2.700 5-5.500 6-8.500-1.500 4-2.500 8.500.5 9.500 3.500 1 7-3 8.500-6 1.800-3.300 7-3.500 8.500 0-3-3.300-8.500-1-8.700 3.500-.2 5 6.200 5.300 8.700-3.500-1 4-1.200 8.500 1.800 9 3 .4 5-3.500 6.200-6 1.500-3.300 6.500-4 8-.5 1.300 3.300-1 7-4.200 7-4 0-5.300-4-3.800-6.500 2 1.700 6.500 1.300 9.500-1M2-57.500l.4.4" fill="none" stroke="${C.nu}" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" opacity="0"/></g>
   ${rr(-60,-94,11,190,4,'#36493c')}${rr(38,-94,6,190,0,`class="elas" fill="${C.br}"`)}${zone(-62,-96,126,194)}</g>
  ${biscuit(205,48,14)}${biscuit(194,76,-24)}
  <g class="obj" data-o="stylo" data-x="226" data-y="170" data-a="204" transform="translate(226 170) rotate(204)">${rr(-73,-9,136,8,4,ombre)}${rr(-70,-6,118,10,5,C.nu)}${rr(-68,.8,112,2,1,'fill="#fff" fill-opacity=".14"')}${rr(-8,-6,4,10,0,C.oc)}${rr(-62,3.500,34,3,1.500,C.oc)}<path d="M48-6L70-1L48 4z" fill="${C.oc}"/>${zone(-74,-22,150,42)}</g>`,'xMidYMin slice','fond');
 // Mer calme : des lignes fines, comme une onde sonore qui s’apaise.
 const mer=svg(390,150,Array.from({length:9},(_,i)=>{const y=30+i*(9+i*1.300),a=7-i*.55;let d=`M-920 ${y+i*7}`;for(let x=-920;x<1300;x+=90)d+=`q22-${f(a)} 45 0t45 0`;return ligne(d,C.iv,1.300,`stroke-opacity="${f(.42-i*.032)}"`)}).join(''),'xMidYMin slice','fond');
 return {portique,facade,cartes,radio,lettre,colline,lettres,table,plat,mer,C};
})();
