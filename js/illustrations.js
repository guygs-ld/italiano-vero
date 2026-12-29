// Illustrations des exercices (affiches de l’onglet S’entraîner), dessinées en SVG.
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

 // Mot du jour : trois essais, le dernier est le bon (g gris, j jaune, v vert).
 const lettres=svg(180,124,[['TEMPO','ggjgv'],['SONNO','gvvgv'],['MONDO','vvvvv']].map((l,y)=>[...l[0]].map((c,x)=>`<g transform="translate(${f(9+x*33)} ${f(14+y*33)})"><rect width="30" height="30" rx="3" fill="${{g:'#454e5b',j:'#a9803a',v:'#4f7f56'}[l[1][x]]}"/><text x="15" y="21.500" text-anchor="middle" font-size="18" fill="${C.iv}">${c}</text></g>`).join('')).join(''),'xMidYMid meet');

 // Décors qui remplissent le bas de l’écran (cartes et dictée) : le haut du dessin reste toujours visible,
 // et sur grand écran il se prolonge de chaque côté (il dépasse du cadre SVG).
 // Table de café vue de dessus : espresso, carnet, cantuccini et stylo (le bois est dans css/exercices.css).
 // Les objets (.obj, data-o) s’animent au toucher : voir js/table.js. Ils tiennent dans les 210 premières unités, visibles sur téléphone.
 const ombre='fill="#24150d" fill-opacity=".34"',rr=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${c[0]==='#'?`fill="${c}"`:c}/>`,rond=(r,c,x=0,y=0)=>`<circle cx="${x}" cy="${y}" r="${r}" ${c[0]==='#'?`fill="${c}"`:c}/>`;
 const zone=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill-opacity="0"/>`;
 const biscuit=(x,y,a)=>{const d='M-26 8C-28-6-10-12 6-11C22-10 32-4 30 8C28 14-24 15-26 8z';return `<g class="obj" data-o="biscuit" data-x="${x}" data-y="${y}" data-a="${a}" transform="translate(${x} ${y}) rotate(${a})"><g class="gateau"><path class="omb" d="${d}" ${ombre} transform="translate(3 5)"/><path d="${d}" fill="#b98149"/><path d="M-22 6C-22-4-8-8 6-7.500C19-7 27-2 26 6C22 10-20 11-22 6z" fill="#dcb37e"/><path d="M-13-1q4-3 7 0-3 4-7 0zM-1 4q4-3 8 0-4 3-8 0zM9-2q4-3 8 0-4 3-8 0zM16 4q3-3 7 0-3 3-7 0z" fill="#8a5a3d"/><path class="trempe" d="M-26 8C-27-2-19-7-10-9.500-7-4-11 2-8 12.500-18 12.500-25 11.500-26 8z" fill="#4a2c1a" opacity="0"/></g><g class="miettes" fill="#cfa069" opacity="0">${[[-17,-3,1.500],[-21,5,1.100],[-15,8,1.700],[-24,0,.9],[-19,11,1]].map(m=>rond(m[2],'data-m="1"',m[0],m[1])).join('')}</g>${zone(-32,-18,68,40)}</g>`};
 // Couverture du carnet, ouverte d’un angle t (radians) autour de sa tranche : le bord libre se rapproche de l’œil.
 const plat=(t,l=111)=>{const x=f(-58+l*Math.cos(t)),h=93*(1+.13*Math.sin(t));return `M-58-92L${x} ${f(1-h)}L${x} ${f(1+h)}L-58 94z`};
 // Boissons (S.bar.b) : un groupe « niveau » monte à chaque bonne réponse, cinq crans du fond (0) au bord (5). Voir js/bottega.js.
 const CRANS=[.001,.42,.6,.75,.88,1],haut=k=>`style="transform:scale(${CRANS[k]})"`;
 const vapeurs=`<g fill="none" stroke="#fbf6ea" stroke-width="3.400" stroke-linecap="round">${['M-14 16c-9-9 9-15 0-25s8-15 0-24','M2 12c-9-10 9-17 0-28s8-17 0-27','M18 16c-9-9 9-15 0-25s8-15 0-24'].map(d=>`<path class="vapeur" d="${d}" opacity="0"/>`).join('')}</g>`;
 const ondeur=c=>rond(12,`class="onde" fill="none" stroke="${c}" stroke-width="1.600" opacity="0"`);
 const oct=r=>Array.from({length:8},(_,i)=>{const a=(i+.5)*Math.PI/4;return [f(r*Math.cos(a)),f(r*Math.sin(a))]}),trace=q=>'M'+q.map(c=>c.join(' ')).join('L')+'z';
 const BOIRE={
  espresso:k=>`<g class="obj" data-o="cafe" transform="translate(87 104) scale(.87)">${rond(87,ombre,7,11)}${rond(86,'#efe6d4')}${rond(78,'fill="none" stroke="#7d3b2c" stroke-width="2"')}${rond(60,'#e0d2b6')}
   <g transform="rotate(-32)">${rr(42,-8,42,24,11,'fill="#24150d" fill-opacity=".16"')}${rr(40,-12,42,24,11,'#f8f2e5')}${rr(50,-5.500,23,11,5.500,'#d6c7a8')}</g>${rond(52,'fill="#24150d" fill-opacity=".2"',3,5)}${rond(51,'#f8f2e5')}${rond(44.500,'#d9ccb1')}${rond(19,'fill="none" stroke="#a98a62" stroke-width="1.400" stroke-opacity=".55"',2,3)}${rond(6,'fill="#8a6238" fill-opacity=".45"',3,4)}
   <g class="niveau" ${haut(k)}>${rond(42,'#4a2c1a')}<g class="creme"><path d="M-41 0A41 41 0 0 1 28-30C10-22-6-24-18-10C-28 2-24 16-32 24A41 41 0 0 1-41 0z" fill="#a8733f"/><path d="M-34-2A34 34 0 0 1 6-33C-4-24-16-22-24-10C-28-4-30 2-34-2z" fill="#c89a62"/></g>${rond(12,'class="onde" fill="none" stroke="#c89a62" stroke-width="1.600" opacity="0"')}</g>
   <g class="cuil"><g transform="translate(10 2) rotate(38)"><path d="M-86 66C-86 58-72 56-64 61L10 65.500C13 66 13 69 10 69.500L-64 72C-72 77-86 74-86 66z" fill="#24150d" fill-opacity=".22"/><path d="M-66 58.500L10 61.500C13 62 13 65 10 65.500L-66 66.500z" fill="#aaa393"/><g class="bol"><path d="M-86 62C-86 54-72 52-64 57.500V67.500C-72 73-86 70-86 62z" fill="#aaa393"/><path d="M-83 62C-82 56-72 55-67 59C-71 63-79 64-83 62z" fill="#dcd6c8"/></g></g></g>
   <g fill="none" stroke="#fbf6ea" stroke-width="3.400" stroke-linecap="round">${['M-14 16c-9-9 9-15 0-25s8-15 0-24','M2 12c-9-10 9-17 0-28s8-17 0-27','M18 16c-9-9 9-15 0-25s8-15 0-24'].map(d=>`<path class="vapeur" d="${d}" opacity="0"/>`).join('')}</g>${zone(-90,-90,180,180)}</g>`,
  // Moka vue de dessus, couvercle ouvert : le café monte par la cheminée.
  moka:k=>`<g class="obj" data-o="moka" transform="translate(87 104) scale(.87)">${rond(80,ombre,6,10)}${rond(79,'#efe6d4')}${rond(72,'fill="none" stroke="#2f5a80" stroke-width="2"')}${rond(63,'#ddd0b4')}
   <g transform="rotate(-54)">${rr(48,-8,66,24,11,'fill="#24150d" fill-opacity=".22"')}${rr(50,-11,62,22,10,'#2b2623')}${rr(58,-7,46,3.500,1.700,'#544b45')}<path d="M-46-15L-74 0-46 15z" fill="#a9a59b"/><path d="M-44-8L-65 0-44 8z" fill="#77736b"/></g>
   <path d="${trace(oct(58))}" fill="#24150d" fill-opacity=".25" transform="translate(4 6)"/>${oct(57).map((c,i,o)=>{const e=oct(47),n=(i+1)%8;return `<path d="${trace([c,o[n],e[n],e[i]])}" fill="${['#8f8b82','#807c74','#8f8b82','#a9a59b','#c4c0b6','#dedad0','#dedad0','#b5b1a7'][i]}"/>`}).join('')}<path d="${trace(oct(47))}" fill="#6d6962"/><path d="${trace(oct(43))}" fill="#7f7b73"/>
   <g class="niveau" ${haut(k)}><path d="${trace(oct(45))}" fill="#3f2415"/><g class="creme"><path d="M-38 0A38 38 0 0 1 26-28C10-20-6-22-17-9C-26 2-22 15-30 22A38 38 0 0 1-38 0z" fill="#8a5a2f"/><path d="M-31-2A31 31 0 0 1 6-30C-4-22-15-20-22-9C-26-4-27 2-31-2z" fill="#b98249"/></g>${ondeur('#c89a62')}</g>
   ${rond(12,'#8f8b82')}${rond(9,'#dedad0',-1,-1)}<path d="M-6 1.500L3.500-3.500" fill="none" stroke="#3f2415" stroke-width="3" stroke-linecap="round"/><g class="gouttes" fill="#8a5a2f">${[[14,-4,2],[-13,7,1.700],[5,15,1.900],[-9,-14,1.500],[17,9,1.400]].map(m=>rond(m[2],'opacity="0"',m[0],m[1])).join('')}</g>
   <g class="couvercle" transform="rotate(-54)">${rr(47,-37,15,74,6,'#77736b')}${rr(50,-37,12,74,5,'#c4c0b6')}${rr(52,-32,3,64,1.500,'#dedad0')}${rond(7.500,'#2b2623',67)}${rond(2.500,'#544b45',65,-2)}</g>${vapeurs}${zone(-84,-92,176,176)}</g>`,
  // Spritz : verre vu de dessus, glaçons, olive et paille en papier.
  spritz:k=>`<g class="obj" data-o="spritz" transform="translate(87 104) scale(.87)"><g transform="rotate(9)">${rr(-62,-56,132,132,7,ombre)}${rr(-68,-66,132,132,7,C.nu)}${rr(-62,-60,120,120,4,'fill="none" stroke="#c9a765" stroke-width="1.200"')}</g>${rond(58,'fill="#0d1520" fill-opacity=".35"',4,7)}
   ${rond(57,'#d3dadb')}${rond(53,'#b9c4c6')}${rond(50,'#a3b0b4')}<g class="niveau" ${haut(k)}>${rond(51,'#cf5d28')}<path d="M-46 8A47 47 0 0 1 18-43C4-30-14-30-26-14C-36-2-32 10-46 8z" fill="#e98745"/><path d="M44 18A48 48 0 0 1-8 47C10 42 26 36 32 22C35 14 40 12 44 18z" fill="#b84c20"/>${ondeur('#f3b27d')}</g>
   <g class="bulles" fill="none" stroke="#fbe3c8" stroke-width="1.300">${[[-24,14,3],[10,24,2.400],[-6,-24,2.600],[28,2,2],[-34,-6,2],[2,4,2.200]].map(m=>`<circle cx="${m[0]}" cy="${m[1]}" r="${m[2]}" opacity="0"/>`).join('')}</g>
   ${[[-17,-15,14],[17,-6,-22],[-6,20,38]].map(([x,y,a],i)=>`<g class="glacon" data-x="${x}" data-y="${y}" data-a="${a}" transform="translate(${x} ${y}) rotate(${a})">${rr(-12.500,-12.500,25,25,5,'fill="#fff" fill-opacity=".3" stroke="#fff" stroke-opacity=".6" stroke-width="1.200"')}<path d="M-7-6.500h8M-7-2.500h3" stroke="#fff" stroke-opacity=".8" stroke-width="1.800" stroke-linecap="round"/></g>`).join('')}
   <g transform="rotate(24)"><path d="M-40 30L34 26" stroke="#c9a765" stroke-width="2" stroke-linecap="round"/><ellipse cx="10" cy="27" rx="10" ry="8" fill="#75813a"/><ellipse cx="8" cy="25" rx="6" ry="4" fill="#93a04e"/>${rond(2.600,'#b5402e',18,27)}</g>
   <g class="paille" transform="rotate(-50)">${rr(4,-3,98,9,4,'fill="#0d1520" fill-opacity=".25"')}${rr(2,-6,98,9,4,'#f4ecdb')}<path d="${Array.from({length:9},(_,i)=>`M${10+i*10}-6l5 0-4 9-5 0z`).join('')}" fill="#a8462f"/></g><path d="M-52-14A54 54 0 0 1-14-52" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"/>${zone(-72,-84,156,160)}</g>`
 };
 // Cappuccino : la tasse d’espresso, liseré bleu, mousse et cœur de lait.
 BOIRE.cappuccino=k=>BOIRE.espresso(k).replace('#7d3b2c','#2f5a80').replace(/(<g class="creme">).*?<\/g>/,`$1${rond(39.500,'#b07a45')}${rond(36.500,'#d9b27c')}<path d="M1 26C-9 17-24 8-24-6-24-16-11-21 0-9 11-21 26-16 26-5 26 8 11 17 1 26z" fill="#f6ead6"/><path d="M1 16C-5 10-15 4-15-4-15-10-7-12 0-4 8-12 17-10 17-4 17 4 7 10 1 16z" fill="none" stroke="#d9b27c" stroke-width="2"/></g>`);
 // Cannolo : coque frite, ricotta aux deux bouts, pistache d’un côté et chocolat de l’autre.
 const cannolo=(x0,y,a,x=x0+4)=>`<g class="obj" data-o="biscuit" data-g="cannolo" data-x="${x}" data-y="${y}" data-a="${a}" transform="translate(${x} ${y}) rotate(${a})"><g class="gateau">${rr(-31,-7,66,24,11,ombre)}<ellipse cx="-29" cy="0" rx="8" ry="10.500" fill="#f8f1e2"/><ellipse cx="30" cy="0" rx="8" ry="10.500" fill="#f8f1e2"/><g fill="#7f9150">${[[-34,-4,1.700],[-35.500,1,1.500],[-33,5,1.700],[-30.500,-7.500,1.400],[-30.500,8.500,1.300]].map(m=>rond(m[2],'data-m="1"',m[0],m[1])).join('')}</g><g fill="#4a2c1a">${[[34.500,-4,1.700],[36,1.500,1.500],[33,5.500,1.600],[32,-8,1.300]].map(m=>rond(m[2],'data-m="1"',m[0],m[1])).join('')}</g>
   <path d="M-27-11.500Q0-14.500 28-11.500Q31.500 0 28 11.500Q0 14.500-27 11.500Q-30.500 0-27-11.500z" fill="#b9743c"/><path d="M-25-9.500Q0-12.500 26-9.500Q28.500-3 27 3Q0 0-26 4Q-28-3-25-9.500z" fill="#d69a58"/><path d="M-9-12.700Q8-4 5 12.900L9 12.800Q13-5-3-13z" fill="#9a5c2c"/><g fill="#9a5c2c" fill-opacity=".6">${[[-20,-3,1.600],[-16,5,1.300],[17,-6,1.500],[21,4,1.700],[14,2,1.100],[-14,-8,1.100]].map(m=>rond(m[2],'data-m="1"',m[0],m[1])).join('')}</g><g fill="#fff" fill-opacity=".85">${[[-22,-8,.9],[-12,-4,.8],[-18,1,.7],[2,-9,.9],[13,-9,.8],[22,-3,.9],[18,8,.7],[-6,6,.8],[12,6,.7]].map(m=>rond(m[2],'data-m="1"',m[0],m[1])).join('')}</g><path class="trempe" d="M-14-9.500q4 9.500 0 19-5-9 0-19z" fill="#f8f1e2" opacity="0"/></g><g class="miettes" fill="#d69a58" opacity="0">${[[-17,-3,1.500],[-21,5,1.100],[-15,8,1.700],[-24,0,.9],[-19,11,1]].map(m=>rond(m[2],'data-m="1"',m[0],m[1])).join('')}</g>${zone(-38,-19,76,38)}</g>`;
 const MANGER={cantuccini:biscuit,cannoli:cannolo};
 const MOT=`<path class="mot" transform="translate(-13.500 -8) scale(.88)" d="M-6-50.500c-3-3.500-9.500-1.500-10 4-.4 5.500 5.500 7 10 3 3-2.700 5-5.500 6-8.500-1.500 4-2.500 8.500.5 9.500 3.500 1 7-3 8.500-6 1.800-3.300 7-3.500 8.500 0-3-3.300-8.500-1-8.700 3.500-.2 5 6.200 5.300 8.700-3.500-1 4-1.200 8.500 1.800 9 3 .4 5-3.500 6.200-6 1.500-3.300 6.500-4 8-.5 1.300 3.300-1 7-4.200 7-4 0-5.300-4-3.800-6.500 2 1.700 6.500 1.300 9.500-1M2-57.500l.4.4" fill="none" stroke="${C.nu}" stroke-width="1.900" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>`;
 const CARNET=`<g class="obj" data-o="carnet" transform="translate(319 112) rotate(-17) scale(.86)">${rr(-52,-84,122,190,5,ombre)}${rr(-60,-94,122,190,5,'#36493c')}${rr(-56,-89,115,181,2,'#d9ccb1')}${rr(-56,-89,112,181,2,'#f6efe0')}${ligne('M-38-60h84M-38 65h84','#b98a5e',.9)}<g class="page" text-anchor="middle" fill="${C.ink}"></g>${rr(-56,-89,112,181,2,'class="voile" fill="#24150d" fill-opacity="0"')}
   <path class="feuillet" d="${plat(0,108)}" fill="#efe6d4" stroke="#d9ccb1" stroke-width=".8"/><path class="plat" d="${plat(0)}" fill="#4a6353" stroke="#4a6353" stroke-width="4" stroke-linejoin="round"/>
   <g class="titre">${rr(-34,-67,68,40,2,'#efe6d4')}${ligne('M-26-34.500h52','#b98a5e',.9)}${MOT}</g>
   ${rr(-60,-94,11,190,4,'#36493c')}${rr(38,-94,6,190,0,`class="elas" fill="${C.br}"`)}${zone(-62,-96,126,194)}</g>`;
 const STYLO=`<g class="obj" data-o="stylo" data-x="226" data-y="170" data-a="204" transform="translate(226 170) rotate(204)">${rr(-73,-9,136,8,4,ombre)}${rr(-70,-6,118,10,5,C.nu)}${rr(-68,.8,112,2,1,'fill="#fff" fill-opacity=".14"')}${rr(-8,-6,4,10,0,C.oc)}${rr(-62,3.500,34,3,1.500,C.oc)}<path d="M48-6L70-1L48 4z" fill="${C.oc}"/>${zone(-74,-22,150,42)}</g>`;
 // Tables qui ont leurs propres objets (data-table) : ils remplacent boisson, douceurs, carnet et stylo. Gestes : js/bottega.js.
 const gemmes=n=>Array.from({length:n},(_,i)=>{const a=(i+.5)*2*Math.PI/n,x=f(51.500*Math.cos(a)),y=f(51.500*Math.sin(a));return i%2?`<g class="gemme">${rond(2.500,'#f4ecdb',x,y)}</g>`:`<g class="gemme">${rond(4.600,'#8a6424',x,y)}${rond(3.700,['#a8323a','#2f6b52','#2f5a9a'][i/2%3],x,y)}${rond(1.200,'fill="#fff" fill-opacity=".7"',f(x-1.200),f(y-1.200))}</g>`}).join('');
 const etincelle=(x,y)=>`<path class="eclat" transform="translate(${x} ${y})" d="M0-8Q.8-.8 8 0 .8.8 0 8-.8.8-8 0-.8-.8 0-8z" fill="#fff6dc" opacity="0"/>`;
 const GRAPPE=[[-20,-12],[-4,-16],[12,-15],[27,-8],[-26,3],[-11,0],[5,0],[20,4],[-17,16],[-2,16],[13,18],[-9,30],[6,32],[-3,45]];
 const COUVERTS={
  mosaico:{
   // Calice byzantin vu de dessus : or et pierres, posé sur un disque de porphyre. Le vin monte.
   boire:k=>`<g class="obj" data-o="calice" transform="translate(87 104) scale(.87)">${rond(82,ombre,6,10)}${rond(81,'#5e2430')}<g fill="#a8656b" fill-opacity=".75">${Array.from({length:34},(_,i)=>{const a=i*2.400,q=61+(i*7)%18;return rond(i%3?.9:1.500,'data-m="1"',f(q*Math.cos(a)),f(q*Math.sin(a)))}).join('')}</g>${rond(77.500,'fill="none" stroke="#d8a848" stroke-width="1.600"')}
    <g transform="rotate(-24)" fill="none" stroke-linecap="round"><path d="M50-15C74-24 86-10 78 2 73 11 62 13 52 12M-50-15C-74-24-86-10-78 2-73 11-62 13-52 12" stroke="#24150d" stroke-opacity=".3" stroke-width="9" transform="translate(3 6)"/><path d="M50-15C74-24 86-10 78 2 73 11 62 13 52 12M-50-15C-74-24-86-10-78 2-73 11-62 13-52 12" stroke="#a9792c" stroke-width="9"/><path d="M51-16C72-23 83-11 76 0M-51-16C-72-23-83-11-76 0" stroke="#e7c26c" stroke-width="3"/></g>
    ${rond(59,'fill="#24150d" fill-opacity=".3"',3,6)}${rond(58,'#a9792c')}${rond(56.500,'#d8a848')}${rond(46.500,'#a9792c')}${rond(45,'#c7963a')}${rond(38,'#d8b059',-2,-2)}${rond(15,'fill="none" stroke="#a9792c" stroke-width="1.400"')}${rond(5,'#a9792c')}
    <g class="niveau" ${haut(k)}>${rond(45,'#5b1526')}${rond(45,'fill="none" stroke="#3f0d1a" stroke-width="2"')}<g class="creme"><path d="M-40 2A40 40 0 0 1 20-34C6-27-10-26-20-14-29-4-27 10-40 2z" fill="#8d2a40"/><path d="M-34-4A33 33 0 0 1 2-33C-8-27-18-23-25-13-29-7-32 0-34-4z" fill="#b3506a"/></g>${ondeur('#d78a9b')}</g>
    ${gemmes(18)}<path d="M-47-30A56 56 0 0 1-18-52" fill="none" stroke="#fff1c4" stroke-width="2.400" stroke-linecap="round"/>${etincelle(-44,-28)}${etincelle(26,-45)}${etincelle(49,17)}${etincelle(-20,48)}${zone(-88,-84,176,168)}</g>`,
   // Grappe de raisin blanc : chaque grain disparaît au toucher.
   manger:`<g class="obj" data-o="uva" transform="translate(203 45) rotate(12)"><g class="ombres" ${ombre} transform="translate(4 7)">${GRAPPE.map(m=>rond(9.200,'data-m="1"',m[0],m[1])).join('')}</g>${ligne('M3-20C4-8 1 4 0 16-1 26-1 32-3 40M3-13L-16-10M3-13L20-12M3-6L-20 3M2-2L16 5M1 6L-13 15M1 8L10 17M-1 22L-7 29M-1 24L5 31','#8a6a3e',1.900,'stroke-linecap="round"')}<path d="M3-20C2-30 6-36 14-40" fill="none" stroke="#7a5a34" stroke-width="3.400" stroke-linecap="round"/><path d="M4-22C-4-30-16-28-20-36-12-36-12-42-4-40-4-48 6-48 8-41 14-46 22-42 20-35 27-35 28-27 21-25 15-23 10-26 4-22z" fill="#54713f"/><path d="M4-22C6-29 8-34 8-41M6-29C0-33-8-34-14-35M7-31C12-32 16-32 20-31" fill="none" stroke="#7f9a5a" stroke-width="1.200"/>${GRAPPE.map((m,i)=>`<g class="raisin" data-x="${m[0]}" data-y="${m[1]}" transform="translate(${m[0]} ${m[1]})">${rond(9.200,['#a3ad4f','#b4bc60','#939e45'][i%3])}${rond(7,['#b9c169','#c8cd7a','#a8b256'][i%3],-1,-1.400)}<ellipse cx="-3" cy="-3.600" rx="2.300" ry="1.600" fill="#eef0c4" transform="rotate(-30 -3 -3.600)"/></g>`).join('')}${zone(-38,-48,78,106)}</g>`,
   // Codex à couverture pourpre, plaque d’or et rosace : s’ouvre comme le carnet (mêmes classes, couleurs dans data-c).
   livre:`<g class="obj" data-o="carnet" data-c="#5f2646 #cdb27a #7a3a5a" transform="translate(319 112) rotate(-17) scale(.86)">${rr(-52,-84,122,190,3,ombre)}${rr(-60,-94,122,190,3,'#401730')}${rr(-56,-89,115,181,1,'#c7963a')}${rr(-56,-89,112,181,1,'#f3e8d0')}${ligne('M-44-66h96M-44 71h96','#b98d3c',1.800)}${ligne('M-44-62.500h96M-44 67.500h96','#7a2f4f',.8)}${[[-44,-66],[52,-66],[-44,71],[52,71]].map(q=>rond(2.400,'#a8323a',...q)).join('')}<path d="M4-83l3 6-3 6-3-6zM4 76l3 6-3 6-3-6z" fill="#b98d3c"/><g class="page" text-anchor="middle" fill="${C.ink}"></g>${rr(-56,-89,112,181,1,'class="voile" fill="#24150d" fill-opacity="0"')}
    <path class="feuillet" d="${plat(0,108)}" fill="#ecdfc2" stroke="#c7a866" stroke-width=".8"/><path class="plat" d="${plat(0)}" fill="#5f2646" stroke="#5f2646" stroke-width="4" stroke-linejoin="round"/>
    <g class="titre">${ligne('M-44-85h88v172h-88z','#d8a848',2.600)}${ligne('M-39.500-80.500h79v163h-79z','#b98d3c',.9)}${[[-44,-85],[44,-85],[-44,87],[44,87]].map((q,i)=>rond(6.500,'#d8a848',...q)+rond(3.600,i%3?'#2f6b52':'#a8323a',...q)).join('')}${rr(-34,-67,68,40,1,'#d8a848')}${rr(-32,-65,64,36,1,'#e9cd8b')}${MOT}
     <g transform="translate(0 32)">${rond(33,'fill="none" stroke="#d8a848" stroke-width="1.800"')}${Array.from({length:8},(_,i)=>`<path d="M0-8Q6-18 0-29-6-18 0-8z" fill="${i%2?'#b98d3c':'#d8a848'}" transform="rotate(${i*45})"/>`).join('')}${Array.from({length:8},(_,i)=>rond(1.900,'#f4ecdb',f(24*Math.cos((i+.5)*Math.PI/4)),f(24*Math.sin((i+.5)*Math.PI/4)))).join('')}${rond(8.500,'#d8a848')}${rond(6,'#2f5a9a')}${rond(1.800,'fill="#fff" fill-opacity=".7"',-2,-2)}</g></g>
    ${rr(-60,-94,11,190,3,'#401730')}${ligne('M-54.500-70v8M-54.500-24v8M-54.500 20v8M-54.500 64v8','#d8a848',5)}<g class="elas">${rr(34,-48,29,9,2,'#a9792c')}${rr(34,-49,28,8,2,'#d8a848')}${rr(34,42,29,9,2,'#a9792c')}${rr(34,41,28,8,2,'#d8a848')}${rond(2.200,'#a8323a',41,-45)}${rond(2.200,'#a8323a',41,45)}</g>${zone(-62,-96,126,194)}</g>`,
   // Plume d’oie : même pointe que le stylo (70, −1).
   plume:`<g class="obj" data-o="stylo" data-x="226" data-y="172" data-a="204" transform="translate(226 172) rotate(204)"><path d="M-80 8C-62-10-28-10 12 3L66 5 12 8C-20 20-60 24-80 8z" ${ombre}/><path d="M-84 3C-70-14-34-17-6-9L18-3.500 18 .5-30 1z" fill="#f8f1e2"/><path d="M-84 3C-74 14-50 17-38 14L-34 10-28 13C-10 11 6 6 18 .5L-30 1z" fill="#d9c8a4"/><path d="M-70-4l14 5M-56-9l14 9M-40-11.500l14 11M-22-10.500l12 9.500M-64 10l12-8M-48 13.500l12-11M-20 10l10-9" fill="none" stroke="#c2ad82" stroke-width=".9"/><path d="M-80 3Q-30 1 58-1.200" fill="none" stroke="#b98d3c" stroke-width="2.200" stroke-linecap="round"/><path d="M48-3.500L70-1 48 2z" fill="#2b2323"/>${zone(-88,-24,162,48)}</g>`
  }
 };
 // b : boisson · d : douceur · k : niveau de la boisson (0 à 5) · t : table, si elle a ses propres objets
 const table=(b='espresso',d='cantuccini',k=5,t='',m=COUVERTS[t])=>svg(390,330,`<clipPath id="mordu"><path d="M-15-30V-14a5.500 5.500 0 0 1 4 8.500 5.500 5.500 0 0 1 1.500 9 5.500 5.500 0 0 1-2.500 8.500V30H60V-30z"/></clipPath>
  ${m?m.boire(k):BOIRE[b](k)}
  ${m?m.livre:CARNET}
  ${m?m.manger:MANGER[d](205,48,14)+MANGER[d](194,76,-24)}
  ${m?m.plume:STYLO}`,'xMidYMin slice','fond');
 // Mer calme : des lignes fines, comme une onde sonore qui s’apaise.
 const mer=svg(390,150,Array.from({length:9},(_,i)=>{const y=30+i*(9+i*1.300),a=7-i*.55;let d=`M-920 ${y+i*7}`;for(let x=-920;x<1300;x+=90)d+=`q22-${f(a)} 45 0t45 0`;return ligne(d,C.iv,1.300,`stroke-opacity="${f(.42-i*.032)}"`)}).join(''),'xMidYMin slice','fond');
 return {portique,facade,cartes,radio,lettre,lettres,table,plat,mer,CRANS,COUVERTS,C};
})();
