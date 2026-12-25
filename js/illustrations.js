// Illustrations des exercices (affiches de l’onglet S’entraîner et d’Aujourd’hui), dessinées en SVG.
// Couleurs communes à toute la série : crème, encre, tomate, citron, basilic, mer, rose.
const ART=(()=>{
 const C={cr:'#fff3d9',ink:'#22304a',to:'#cf472b',li:'#f6c629',ba:'#1f6b4a',ba2:'#5fa777',me:'#1668a0',me2:'#7fb9d6',ro:'#e58aa0',te:'#b9582f',oc:'#f0b267',mel:'#6b2d5c',bo:'#8a4a2a'};
 const svg=(w,h,s,c='')=>`<svg class="art ${c}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${s}</svg>`;
 const citron=(x,y,r=0,k=1)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${k})"><path d="M-17 0C-15-9-8-12 0-12S13-9 15-3c2 0 5 1 5 3s-3 3-5 3C13 9 8 12 0 12S-15 9-17 0z" fill="${C.li}"/><path d="M-9-5c3-3 7-4 11-3" stroke="#fff" stroke-opacity=".65" stroke-width="2.5" stroke-linecap="round" fill="none"/></g>`;
 const feuille=(x,y,r,k=1)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${k})" d="M0 0C4-10 16-13 28-8 22 3 10 7 0 0z" fill="${C.ba2}"/>`;
 const tomate=(x,y,r=8)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${C.to}"/><path d="M${x-4} ${y-r+1}l4 3 4-3-2 5h-4z" fill="${C.ba2}"/>`;
 const cypres=(x,y,h,f=C.ba)=>`<path d="M${x} ${y-h}c${h*.16} ${h*.35} ${h*.17} ${h*.8} 0 ${h}c-${h*.17}-${h*.2}-${h*.16}-${h*.65} 0-${h}z" fill="${f}"/>`;

 // Marché : l’étal des Questions
 const n=10,tw=19,x0=150;let toile='',feston='';
 for(let i=0;i<n;i++){const f=i%2?C.cr:C.to;toile+=`<path d="M${x0+12+i*(tw-2.4)} 26h${tw-2.4}L${x0+(i+1)*tw} 62h-${tw}z" fill="${f}"/>`;feston+=`<path d="M${x0+i*tw} 62h${tw}v6a${tw/2} ${tw/2} 0 0 1-${tw} 0z" fill="${i%2?'#efe0bd':'#b33a21'}"/>`}
 const cagette=(x,c)=>`${c}<path d="M${x} 122h52l-4 20h-44z" fill="${C.oc}"/><path d="M${x+2} 129h48M${x+4} 136h44" stroke="${C.bo}" stroke-opacity=".45" stroke-width="2"/>`;
 const marche=svg(360,186,`<path d="M163 62v120M327 62v120" stroke="${C.cr}" stroke-width="5"/>
  ${cagette(166,citron(180,118,-14,.72)+citron(204,117,12,.72)+citron(192,107,4,.72))}
  ${cagette(219,tomate(231,117)+tomate(247,116)+tomate(261,118)+tomate(239,105)+tomate(254,104))}
  ${cagette(272,`<g fill="${C.mel}"><ellipse cx="288" cy="115" rx="14" ry="8" transform="rotate(-18 288 115)"/><ellipse cx="309" cy="115" rx="14" ry="8" transform="rotate(14 309 115)"/><ellipse cx="299" cy="105" rx="14" ry="8" transform="rotate(-6 299 105)"/></g>`+feuille(311,103,-30,.4))}
  <path d="M152 140h186v46H152z" fill="${C.te}"/><path d="M152 140h186v6H152z" fill="#8f3f1f"/><path d="M152 163h186" stroke="#8f3f1f" stroke-opacity=".5" stroke-width="2"/>
  <g class="tag"><path d="M245 140v8" stroke="${C.cr}" stroke-width="2"/><rect x="226" y="148" width="38" height="28" rx="4" fill="${C.cr}"/><text x="245" y="169" text-anchor="middle" font-size="20" fill="${C.ba}">?</text></g>
  ${feston}${toile}
  <path d="M24 22h100a12 12 0 0 1 12 12v22a12 12 0 0 1-12 12H112l3 15-20-15H24a12 12 0 0 1-12-12V34a12 12 0 0 1 12-12z" fill="${C.cr}"/><text x="74" y="51" text-anchor="middle" font-size="14.5" fill="${C.ink}">Quanto costa ?</text>`,'a-m');

 // Palazzo : les six personnes de la Conjugaison
 let fen='';[0,1].forEach(c=>[0,1,2].forEach(r=>{const x=54+c*46,y=50+r*38,ouv=(c+r)%2===0;
  fen+=`<path d="M${x} ${y+26}v-17a10 10 0 0 1 20 0v17z" fill="${ouv?C.li:C.ink}"/><path d="M${x-9} ${y+2}h8v24h-8zM${x+21} ${y+2}h8v24h-8z" fill="${C.ba}"/><path d="M${x-9} ${y+8}h8m-8 6h8m-8 6h8M${x+21} ${y+8}h8m-8 6h8m-8 6h8" stroke="${C.ba2}" stroke-width="1.5"/><path d="M${x-10} ${y+26}h40v3.5h-40z" fill="${C.cr}"/>`;
  if(ouv)fen+=`<g fill="${C.to}"><circle cx="${x+4}" cy="${y+22}" r="3"/><circle cx="${x+10}" cy="${y+21}" r="3.4"/><circle cx="${x+16}" cy="${y+22}" r="3"/></g><path d="M${x} ${y+23}h20v4H${x}z" fill="${C.bo}"/>`}));
 let tuiles='';for(let i=0;i<9;i++)tuiles+=`<path d="M${36+i*12} 30h12v4a6 6 0 0 1-12 0z" fill="${i%2?'#8f2f1b':'#7a2614'}"/>`;
 const palazzo=svg(180,172,`<path d="M42 36h96v136H42z" fill="${C.oc}"/><path d="M42 36h96v8H42z" fill="#d9944a"/>${fen}<path d="M80 172v-8a10 8 0 0 1 20 0v8z" fill="${C.bo}"/><path d="M42 18h96l8 13H34z" fill="#8f2f1b"/>${tuiles}
  <path d="M8 60q17 9 34 2M138 62q17 8 34-4" stroke="${C.cr}" stroke-width="1.5" fill="none"/><path d="M12 62h12l-1 16H13zM150 65l12-2 1 17-12 1z" fill="${C.cr}"/><path d="M28 64l9 0-1 11h-7z" fill="${C.li}"/>`);

 // Cartes à jouer
 const carte=(r,x,y,f,in_)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-34" y="-50" width="68" height="100" rx="8" fill="${f}"/>${in_}</g>`;
 const cartes=svg(180,172,`${carte(-20,52,98,C.to,`<rect x="-28" y="-44" width="56" height="88" rx="5" fill="none" stroke="${C.cr}" stroke-width="2"/><path d="M0-22l12 22L0 22-12 0z" fill="${C.cr}"/>`)}
  ${carte(18,130,98,C.me,`<rect x="-28" y="-44" width="56" height="88" rx="5" fill="none" stroke="${C.cr}" stroke-width="2"/><circle r="14" fill="${C.cr}"/><circle r="7" fill="${C.me}"/>`)}
  ${carte(-2,91,86,C.cr,`<rect x="-34" y="-50" width="68" height="100" rx="8" fill="none" stroke="${C.ink}" stroke-opacity=".12" stroke-width="1.5"/>${feuille(2,-22,-24,.8)}${feuille(-2,-22,196,.7)}${citron(0,-6,-62,1.25)}<text y="36" text-anchor="middle" font-size="12.5" fill="${C.ink}">il limone</text>`)}`);

 // Radio de la Dictée
 const radio=svg(180,172,`<g class="ondes" fill="none" stroke="${C.li}" stroke-width="4" stroke-linecap="round"><path d="M146 46a16 16 0 0 1 0 22"/><path d="M155 37a29 29 0 0 1 0 40"/><path d="M164 28a42 42 0 0 1 0 58"/></g>
  <path d="M118 66L136 26" stroke="${C.cr}" stroke-width="3.5" stroke-linecap="round"/><circle cx="137" cy="24" r="4.5" fill="${C.to}"/>
  <path d="M44 66c0-14 8-20 18-20h40c10 0 18 6 18 20" fill="none" stroke="${C.bo}" stroke-width="6"/>
  <rect x="16" y="64" width="132" height="86" rx="14" fill="${C.cr}"/><rect x="16" y="130" width="132" height="20" rx="10" fill="#ead9b0"/>
  <circle cx="54" cy="104" r="27" fill="${C.to}"/><g stroke="${C.cr}" stroke-width="3" stroke-linecap="round"><path d="M38 95h32M34 104h40M38 113h32"/></g>
  <rect x="92" y="78" width="44" height="20" rx="4" fill="${C.ink}"/><path d="M98 91h32M101 91v-5M108 91v-5M115 91v-5M122 91v-5" stroke="${C.cr}" stroke-width="1.8"/><path d="M118 80v16" stroke="${C.li}" stroke-width="2.5"/>
  <circle cx="101" cy="115" r="8" fill="${C.me}"/><path d="M101 115v-6" stroke="${C.cr}" stroke-width="2.4" stroke-linecap="round"/><circle cx="126" cy="115" r="8" fill="${C.me}"/><path d="M126 115l4-4" stroke="${C.cr}" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M30 150h14v8H30zM120 150h14v8h-14z" fill="${C.bo}"/>
  <path d="M0 166q11-10 22.500 0t22.500 0 22.500 0 22.500 0 22.500 0 22.500 0 22.500 0 22.500 0V172H0z" fill="${C.me2}"/>`);

 // Carte postale de la Rédaction
 const postale=svg(180,172,`<g transform="rotate(-7 90 92)"><rect x="12" y="40" width="150" height="102" rx="5" fill="${C.cr}"/><rect x="19" y="47" width="136" height="88" rx="2" fill="${C.me2}"/><circle cx="122" cy="73" r="15" fill="${C.li}"/><path d="M19 104h136v31H19z" fill="${C.me}"/><path d="M96 114h24M108 122h30M70 126h20" stroke="${C.cr}" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>
  <path d="M19 88c20-8 44-2 58 16v0c4 8 4 20-2 31H19z" fill="${C.ba2}"/><path d="M27 84h14v18H27z" fill="${C.oc}"/><path d="M41 78h13v24H41z" fill="${C.ro}"/><path d="M54 88h13v14H54z" fill="${C.cr}"/><path d="M25 84l9-6 9 6zM39 78l8.500-6 8.500 6zM52 88l8.500-5 8.500 5z" fill="${C.to}"/><path d="M32 90h4v5h-4zM45 84h4v5h-4zM58 93h4v5h-4z" fill="${C.ink}"/>${cypres(74,104,24)}
  <path d="M112 104l14 0-3 6h-8z" fill="${C.cr}"/><path d="M119 86v18l-9 0z" fill="${C.cr}"/><path d="M121 90v14h7z" fill="${C.to}"/></g>
  <g transform="translate(126 128) rotate(38)"><path d="M-7-56H7V6L0 22-7 6z" fill="${C.li}"/><path d="M-7-56H7v-8a4 4 0 0 0-4-4h-6a4 4 0 0 0-4 4z" fill="${C.to}"/><path d="M-7 6H7L0 22z" fill="${C.oc}"/><path d="M-2.600 16h5.200L0 22z" fill="${C.ink}"/><path d="M-2-56V6" stroke="#fff" stroke-opacity=".5" stroke-width="2"/></g>`);

 // Collines au soleil levant : la Session du jour
 let rais='';for(let i=0;i<13;i++){const a=Math.PI+i*Math.PI/12,b=.07;rais+=`<path d="M252 96L${252+440*Math.cos(a-b)} ${96+440*Math.sin(a-b)}L${252+440*Math.cos(a+b)} ${96+440*Math.sin(a+b)}z"/>`}
 const colline=svg(360,170,`<g class="rais" fill="#fff3d9" fill-opacity=".22">${rais}</g><circle cx="252" cy="96" r="36" fill="${C.li}"/>
  <path d="M0 128c60-34 120-30 180-8s120 14 180-10v60H0z" fill="${C.ba2}"/><path d="M0 146c50-18 110-18 170-2s130 12 190-8v34H0z" fill="${C.ba}"/>
  <path d="M150 172c-6-14 18-18 10-28s-22-12-18-26" stroke="${C.cr}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M116 88h40v30h-40z" fill="${C.cr}"/><path d="M156 96h22v22h-22z" fill="${C.oc}"/><path d="M111 89l25-15 25 15zM154 97l13-8 14 8z" fill="${C.to}"/><path d="M123 98h7v8h-7zM141 98h7v8h-7zM132 107h8v11h-8zM163 103h6v7h-6z" fill="${C.ink}"/>
  ${cypres(102,122,46,'#174f37')}${cypres(90,124,36,'#174f37')}${cypres(188,124,40,'#174f37')}${cypres(300,128,34,'#174f37')}${cypres(312,127,44,'#174f37')}${cypres(325,125,32,'#174f37')}
  <g stroke="#2f8a5f" stroke-width="3" stroke-linecap="round" fill="none"><path d="M16 160q30-8 60-5M100 162q30-3 56 2M212 162q36 0 66-7M300 158q28-4 48-11"/></g>`,'a-s').replace('xMidYMax meet','xMidYMax slice');

 // Lettres : le Mot du jour
 const L=[['G','#5a9a4f',-7,4],['I','#8a8d93',4,-3],['O','#c9a227',-3,3],['C','#8a8d93',6,-2],['O','#5a9a4f',-5,5]];
 const lettres=svg(360,92,L.map((l,i)=>`<g transform="translate(${64+i*58} ${48+l[3]}) rotate(${l[2]})"><rect x="-25" y="-22" width="50" height="50" rx="8" fill="#000" fill-opacity=".25"/><rect x="-25" y="-26" width="50" height="50" rx="8" fill="${l[1]}"/><text y="11" text-anchor="middle" font-size="32" fill="#fff">${l[0]}</text></g>`).join(''),'a-l');

 // Décors qui remplissent le bas de l’écran (cartes et dictée) : le haut du dessin reste toujours visible.
 const fond=(w,h,s,c)=>svg(w,h,s,c).replace('xMidYMax meet','xMidYMin slice');
 const fleur=(x,y)=>`<g transform="translate(${x} ${y})"><g fill="#fffaf0"><circle cx="0" cy="-9" r="7"/><circle cx="8.500" cy="-3" r="7"/><circle cx="5.300" cy="7" r="7"/><circle cx="-5.300" cy="7" r="7"/><circle cx="-8.500" cy="-3" r="7"/></g><circle r="4.500" fill="${C.te}"/></g>`;
 // Sur grand écran, le dessin garde sa taille et se prolonge de chaque côté (il dépasse du cadre SVG).
 const branche=`<path d="M-12 44C60 8 140 58 226 34S350 8 404 30" stroke="${C.bo}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M74 28v44M204 40v44M326 18v40" stroke="${C.bo}" stroke-width="4" stroke-linecap="round"/>
  ${feuille(74,46,24,2.3)}${feuille(74,40,150,2.1)}${feuille(204,56,8,2.5)}${feuille(204,60,168,2.2)}${feuille(326,36,20,2)}${feuille(326,34,160,2.1)}${feuille(140,38,-50,1.6)}${feuille(268,24,-64,1.6)}${feuille(8,34,-60,1.7)}
  ${(citron(74,116,84,2.5)+citron(204,134,95,2.8)+citron(326,96,98,2.3)).replaceAll(C.li,'#ffe25c')}${fleur(146,56)}${fleur(272,46)}`;
 const citrons=fond(390,230,[-1,1,0].map(i=>`<g transform="translate(${i*416} ${-i*14})">${branche}</g>`).join(''),'fond');
 const vague=(y,a,f)=>{let d=`M-920 ${y}`;for(let x=-920;x<1300;x+=60)d+=`q15-${a} 30 0t30 0`;return `<path d="${d}V460H-920z" fill="${f}"/>`};
 const mer=fond(390,150,`<circle cx="256" cy="40" r="24" fill="${C.li}"/>${vague(66,12,'#2f86bd')}<g transform="translate(22 0)"><g class="barque"><path d="M96 74h64l-12 18h-40z" fill="${C.to}"/><path d="M126 70V18l-26 52z" fill="${C.cr}"/><path d="M131 70V26l24 44z" fill="#f3e2b8"/><path d="M128.500 14v62" stroke="${C.bo}" stroke-width="3"/></g></g>${vague(88,12,'#1f75ab')}${vague(112,12,'#0f5487')}`,'fond');
 return {marche,palazzo,cartes,radio,postale,colline,lettres,citrons,mer,C};
})();
