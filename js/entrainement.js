// Onglet S’entraîner : questions, conjugaison, rédaction.
let QM='mix';
const wr=q=>q.t||/\(.+\)/.test(q.q)||q.c==='pronomi';
let QS='q',RS={i:null,d:{}};
function quizHome(){
 const chips=(a,attr,cur,cls)=>`<div class="${cls||"chips"}">${a.map(m=>`<button class="chip" data-${attr}="${m[0]}" aria-pressed="${cur===m[0]}">${m[1]}</button>`).join("")}</div>`;
 const grp=(l,h)=>`<fieldset class="grp"><legend>${l}</legend>${h}</fieldset>`;
 let body="";
 if(QS==="q")body=`<div class="card"><h2>Questions de grammaire</h2><p class="def">Des questions à l’infini, sur le thème de ton choix.</p>${grp("Thème",chips(Object.keys(CATS).map(k=>[k,CATS[k]]),"c",cat))}${grp("Format",chips([["qcm","Choix"],["write","Écrit"],["mix","Mixte"]],"m",QM,"sc"))}<button class="go wide" id="gs">Commencer</button></div>`;
 else if(QS==="c")body=`<div class="card"><h2>Tableau de conjugaison</h2><p class="def">Un verbe, un temps : remplis les cases vides du tableau.</p>${grp("Temps",chips([["all","Tous"],["pres","Présent"],["imp","Imparfait"],["fut","Futur"],["pc","Passé composé"]],"cj",CT))}<button class="go wide" id="gc">Commencer</button></div>`;
 else if(QS==="r")body=RS.i===null?`<p class="def intro">Choisis un texte français, traduis-le en italien, puis compare.</p><div class="tiles">${RED.map((t,i)=>`<button class="tile" data-r="${i}"><strong>${t.t}</strong><span>${t.m}</span></button>`).join("")}</div>`:"";
 else if(QS==="d")body=`<div class="card" id="dw"></div>`;
 else body=`<div class="card" id="pw"></div>`;
 V.innerHTML=quizSeg()+body;wireSeg();
 if(QS==="v"){words();return}
 if(QS==="d"){dictee();return}
 if(QS==="r"){if(RS.i!==null)redac(RS.i);else V.querySelectorAll(".tile").forEach(b=>b.onclick=()=>{RS.i=+b.dataset.r;quizHome()});return}
 V.querySelectorAll(".chip[data-c]").forEach(b=>b.onclick=()=>{cat=b.dataset.c;quizHome()});V.querySelectorAll(".chip[data-m]").forEach(b=>b.onclick=()=>{QM=b.dataset.m;quizHome()});V.querySelectorAll(".chip[data-cj]").forEach(b=>b.onclick=()=>{CT=b.dataset.cj;quizHome()});
 if($("#gs"))$("#gs").onclick=startQuiz;if($("#gc"))$("#gc").onclick=conj}
function redac(i){
 const t=RED[i];
 V.innerHTML=quizSeg()+`<div class="card rd"><div class="rh"><button class="ghost icon" id="rb" aria-label="Tous les textes">${ic("left")}</button><h2>${t.t}</h2></div><p class="rtx">${t.s.map(x=>x[0]).join(" ")}</p><details class="vb"><summary>Vocabulaire utile</summary><div class="sb gl">${t.g.map(g=>`<span class="kw">${g[0]} → <b>${g[1]}</b></span>`).join("")}</div></details><textarea class="in ta" id="rt" rows="4" placeholder="Ta traduction en italien…" spellcheck="false" autocapitalize="none" autocorrect="off" aria-label="Ta traduction"></textarea><div class="row end"><button class="ghost sm" id="rx">Effacer</button><button class="go sm" id="rv">Vérifier</button></div><div id="rr"></div></div>`;
 wireSeg();$("#rb").onclick=()=>{RS.i=null;quizHome()};
 const ta=$("#rt");ta.value=RS.d[i]||"";ta.oninput=()=>{RS.d[i]=ta.value};
 $("#rx").onclick=()=>{ta.value="";RS.d[i]="";$("#rr").innerHTML=""};
 $("#rv").onclick=()=>{const nt=" "+norm(ta.value)+" ";if(!ta.value.trim()){$("#rr").innerHTML=`<p class="def note">Écris d’abord ta traduction.</p>`;return}
  $("#rr").innerHTML=`<p class="leg"><span class="kw ok">${ic("check")}trouvé</span><span class="kw ko">${ic("x")}manquant</span> Un synonyme correct est possible.</p>`+t.s.map(x=>`<div class="rs"><div class="it">${x[1]} ${spk(x[1])}</div><div>${x[2].map(k=>{const alts=k.split("|"),ok=alts.some(a=>nt.includes(norm(a)));return `<span class="kw ${ok?"ok":"ko"}">${ic(ok?"check":"x")}${alts[0]}</span>`}).join("")}</div></div>`).join("")}};
function quizSeg(){return `<div class="seg" role="tablist">${[["q","help","Questions"],["c","table","Conjugaison"],["v","layers","Cartes"],["d","headphones","Dictée"],["r","pen","Rédaction"]].map(m=>`<button role="tab" data-s="${m[0]}" aria-selected="${QS===m[0]}">${ic(m[1])}<span>${m[2]}</span></button>`).join("")}</div>`}
function wireSeg(){V.querySelectorAll(".seg button").forEach(b=>b.onclick=()=>{QS=b.dataset.s;quizHome();enter()})}
let CT='all';
function conj(){
 const ts=CT==='all'?Object.keys(CJT):[CT],t=ts[Math.floor(Math.random()*ts.length)],v=CJ[Math.floor(Math.random()*CJ.length)],f=cjForms(v,t),hid=sh([0,1,2,3,4,5]).slice(0,3+Math.floor(Math.random()*2));
 V.innerHTML=`<button class="ghost back" id="bq">${ic("left")}Retour</button><div class="card"><h2>${v.inf} ${spk(v.inf)} — ${CJT[t][0]}</h2><p class="def">${v.fr} · ${CJT[t][1]}. Remplis les cases vides.</p><div class="tw"><table><tbody>${PR.map((p,i)=>`<tr><td>${p}</td><td>${hid.includes(i)?`<input class="in" data-i="${i}" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="${p}">`:f[i].show}</td></tr>`).join("")}</tbody></table></div><div class="row"><button class="go" id="cv">Vérifier</button></div></div>`;
 $("#bq").onclick=quizHome;const ins=[...V.querySelectorAll("input[data-i]")];ins[0].focus();let done=false;
 const go=()=>{if(done){conj();return}done=true;ins.forEach(x=>{const c=f[+x.dataset.i],ok=c.ok.some(a=>norm(a)===norm(x.value));x.disabled=true;x.classList.add(ok?"ok":"ko");if(!ok)x.parentNode.insertAdjacentHTML("beforeend",`<small class="fix">${c.show}</small>`)});$("#cv").textContent="Nouveau tableau"};
 $("#cv").onclick=go;ins.forEach(x=>x.onkeydown=e=>{if(e.key==="Enter"){const k=ins.indexOf(x);if(!done&&k<ins.length-1)ins[k+1].focus();else go()}})}
function startQuiz(){
 const all=(cat==="mix"?Object.keys(Q):[cat]).flatMap(k=>Q[k].map(q=>({...q,c:k}))),pool=all.filter(q=>QM==="qcm"?!q.t:QM==="write"?wr(q):true);
 G={n:0,pool,qs:[]};more();ask()}
function more(){let b=sh(G.pool);const l=G.qs[G.qs.length-1];if(l&&b.length>1&&b[0].q===l.q)b.push(b.shift());G.qs.push(...b.map(q=>({...q,idx:sh([0,1,2]),w:!!(q.t||QM==="write"||(QM==="mix"&&wr(q)&&Math.random()<.5))})))}
function answerW(v){const q=G.qs[G.n],ans=q.ans||q.o[q.a],good=norm(v)===norm(ans);$("#wa").disabled=true;$("#wk").disabled=true;const g=$("#gp");if(g){g.textContent=good?v.trim():ans;g.className="gap "+(good?"ok":"ko")}$("#fb").innerHTML=`<div class="fb"><p><strong>${good?"Bravo !":"Pas tout à fait."}</strong> ${good?(v.trim().toLowerCase()!==ans.toLowerCase()?"Écriture exacte : <b>"+ans+"</b>. ":""):"Réponse : <b>"+ans+"</b>. "}${q.e}</p><p class="x">${q.x}</p></div><div class="row"><button class="go" id="nx">Question suivante</button></div>`;$("#nx").onclick=()=>{G.n++;if(G.n>=G.qs.length)more();ask()};$("#nx").focus()}
function ask(){
 const q=G.qs[G.n],txt=q.q.replace("___",'<span class="gap" id="gp">&nbsp;&nbsp;&nbsp;</span>');
 V.innerHTML=`<button class="ghost back" id="bq">${ic("left")}Retour</button><div class="card"><p class="q">${txt}</p>${q.w?`<div class="ig"><input class="in" id="wa" placeholder="Ta réponse" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="Ta réponse"><button class="go" id="wk">Valider</button></div>`:`<div class="opts">${q.idx.map(k=>`<button class="opt" data-k="${k}">${q.o[k]}</button>`).join("")}</div>`}<div id="fb"></div></div>`;
 V.querySelectorAll(".opt").forEach(b=>b.onclick=()=>answer(+b.dataset.k));$("#bq").onclick=quizHome;if(q.w){const wa=$("#wa"),go=()=>{if(wa.value.trim())answerW(wa.value)};wa.focus();$("#wk").onclick=go;wa.onkeydown=e=>{if(e.key==="Enter")go()}}}
function answer(k){
 const q=G.qs[G.n],good=k===q.a;
 V.querySelectorAll(".opt").forEach(b=>{b.disabled=true;const i=+b.dataset.k;if(i===q.a)b.classList.add("ok");else if(i===k)b.classList.add("ko")});
 const g=$("#gp");g.textContent=q.o[q.a];g.className="gap "+(good?"ok":"ko");
 
 $("#fb").innerHTML=`<div class="fb"><p><strong>${good?"Bravo !":"Pas tout à fait."}</strong> ${q.e}</p><p class="x">${q.x}</p></div><div class="row"><button class="go" id="nx">Question suivante</button></div>`;
 $("#nx").onclick=()=>{G.n++;if(G.n>=G.qs.length)more();ask()};$("#nx").focus()}
