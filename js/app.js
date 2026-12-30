// Cœur de l’appli : état sauvegardé, thème, audio, favoris, onglets, mises à jour.

// ---------- Progression enregistrée dans le navigateur ----------
// fav.w : mots favoris
// srs   : révision espacée, { mot : { s : étape, d : prochaine date AAAA-MM-JJ } } (voir revision.js)
// wotd  : mot du jour en cours, { d : date, w : mot, g : essais } (voir motdujour.js)
// bar   : grains de café, achats et décors choisis (voir bottega.js)
// bk    : date de la dernière sauvegarde téléchargée (voir sauvegarde.js)
const STORE="parliamo";
function normState(o){
 o=o&&typeof o==="object"?o:{};
 const b=o.bar&&typeof o.bar==="object"?o.bar:{g:40},n=x=>Math.max(0,Math.floor(+x)||0);   // 40 grains de bienvenue
 const m=c=>c==='mosaico'?'spiaggia':c;   // la mosaïque est devenue la plage (30/12) : l’achat suit
 return {bar:{...b,t:m(b.t),g:n(b.g),s:n(b.s),a:Array.isArray(b.a)?b.a.map(m):[]},fav:{w:Array.isArray(o.fav&&o.fav.w)?o.fav.w:[]},srs:o.srs&&typeof o.srs==="object"?o.srs:{},
  wotd:o.wotd||null,bk:o.bk||null,wrong:o.wrong||{}};
}
let S={};
try{const j=localStorage.getItem(STORE);if(j)S=JSON.parse(j)}catch(e){}
S=normState(S);
const save=()=>{try{localStorage.setItem(STORE,JSON.stringify(S))}catch(e){}};
// Demande au navigateur de ne pas effacer ces données quand il manque de place.
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}catch(e){}

const $=s=>document.querySelector(s),V=$("#view");

// ---------- Thème clair / sombre ----------
// Couleur de la barre du navigateur : celle du décor pendant un exercice.
function themeBar(){const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=document.body.dataset.x?getComputedStyle(document.body).getPropertyValue("--top").trim():document.documentElement.getAttribute("data-theme")==="dark"?"#1d1e21":"#f5f3ee"}
const thB=$("#th"),setTheme=d=>{document.documentElement.setAttribute("data-theme",d);thB.innerHTML=ic(d==="dark"?"sun":"moon");thB.setAttribute("aria-label",d==="dark"?"Passer en mode clair":"Passer en mode sombre");themeBar()};
setTheme(document.documentElement.getAttribute("data-theme")||"light");
thB.onclick=()=>{const d=document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark";try{localStorage.setItem("theme",d)}catch(e){}setTheme(d)};
if(window.matchMedia){const mq=matchMedia("(prefers-color-scheme: dark)");const f=e=>{let p=null;try{p=localStorage.getItem("theme")}catch(x){}if(!p)setTheme(e.matches?"dark":"light")};if(mq.addEventListener)mq.addEventListener("change",f)}

// ---------- Bouton Sauvegarde (en haut à gauche) ----------
const bkB=$("#bk");bkB.innerHTML=ic("save");bkB.onclick=()=>{showBackup();scrollTo(0,0)};

// ---------- Audio (synthèse vocale italienne) ----------
const canSay=typeof speechSynthesis!=="undefined"&&typeof SpeechSynthesisUtterance!=="undefined";
// fin : appelé quand la lecture se termine (facultatif).
function say(t,rate,fin){if(!canSay)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="it-IT";u.rate=rate||.9;const v=(speechSynthesis.getVoices()||[]).find(v=>/^it/i.test(v.lang));if(v)u.voice=v;if(fin)u.onend=u.onerror=fin;speechSynthesis.speak(u)}catch(e){}}
const spk=(t,i)=>canSay?`<button class="spk" data-t="${encodeURIComponent(t)}" aria-label="${i?"Écouter la phrase":"Écouter en italien"}">${ic(i||"volume")}</button>`:"";

// ---------- Favoris ----------
const star=k=>{const f=S.fav.w.includes(k);return `<button class="star" data-k="${encodeURIComponent(k)}" aria-pressed="${f}" aria-label="Favori">${ic("star")}</button>`};
document.addEventListener("click",e=>{const el=e.target&&e.target.closest?e.target:null;if(!el)return;const sp=el.closest(".spk");if(sp){e.preventDefault();e.stopPropagation();say(decodeURIComponent(sp.dataset.t));return}
const st=el.closest(".star");if(st){e.preventDefault();e.stopPropagation();const a=S.fav.w,k=decodeURIComponent(st.dataset.k),i=a.indexOf(k);if(i<0)a.push(k);else a.splice(i,1);save();st.setAttribute("aria-pressed",i<0)}});

// ---------- Onglets ----------
let tab="quiz",cat="mix",G=null,W={i:0,flip:false,deck:null};
const enter=()=>{V.classList.remove("enter");void V.offsetWidth;V.classList.add("enter");clearTimeout(enter.t);enter.t=setTimeout(()=>V.classList.remove("enter"),400)};
const selectTab=t=>{tab=t;G=null;W.cat=null;QS=null;MM.cur=null;document.querySelectorAll("#tabs button").forEach(x=>x.setAttribute("aria-selected",x.dataset.t===t));render();enter();scrollTo(0,0)};
document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>selectTab(b.dataset.t));
// Mode jeu (mot du jour) : la barre d’onglets est masquée pour laisser la place au clavier.
const jeu=on=>{exo(null);document.body.classList.toggle('jeu',!!on)};

// ---------- Bouton retour du téléphone ----------
// Il fait la même chose que la flèche en haut à gauche, au lieu de fermer l’appli. Chaque écran annonce sa profondeur :
//   palier(0) onglet · palier(1) menu, cartes, fiche d’un temps, mot du jour… · palier(2) exercice ouvert depuis un menu
// L’historique du navigateur suit cette profondeur. Les étapes s’ajoutent pendant le toucher : Chrome saute celles ajoutées sans geste.
let ecran=0,enRoute=0;
const etape=()=>(history.state&&history.state.n)||0;
function palier(n){ecran=n;if(!palier.prevu){palier.prevu=true;queueMicrotask(()=>{palier.prevu=false;accorde()})}}
function accorde(){
 if(enRoute)return;
 try{
  const p=etape();
  for(let i=p+1;i<=ecran;i++)history.pushState({n:i},'');
  if(ecran<p){enRoute=setTimeout(()=>{enRoute=0},800);history.go(ecran-p)}   // flèche à l’écran ou onglet : on retire les étapes en trop
 }catch(e){}
}
function retour(){
 const d=document.querySelector('dialog[open]'),b=V.querySelector('.xb,#wb,#bb');
 if(d){d.close();palier(ecran-1)}else if(b)b.click();else palier(0);
}
try{history.scrollRestoration='manual'}catch(e){}
addEventListener('popstate',()=>{
 if(enRoute){clearTimeout(enRoute);enRoute=0;accorde();return}
 for(let i=0;i<3&&ecran>etape();i++)retour();
 accorde();
});

// ---------- Retour haptique ----------
// Android : vibration. iPhone (iOS 18 ou plus) : le clic sur un interrupteur natif caché fait vibrer.
const HAP=(()=>{try{const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');i.id='hapsw';i.tabIndex=-1;i.setAttribute('aria-hidden','true');
 const l=document.createElement('label');l.htmlFor='hapsw';l.setAttribute('aria-hidden','true');
 [i,l].forEach(x=>x.style.cssText='position:fixed;left:-200px;top:0;width:1px;height:1px;opacity:0;pointer-events:none');document.body.append(i,l);return l}catch(e){return null}})();
const coarse=matchMedia('(pointer:coarse)').matches;
function haptic(p){
 if(!coarse)return;
 try{if(navigator.vibrate&&navigator.vibrate(p))return}catch(e){}
 if(HAP){const n=Array.isArray(p)?Math.ceil(p.length/2):1;for(let i=0;i<n;i++)setTimeout(()=>HAP.click(),i*90)}
}

function render(){jeu(false);({quiz:quizHome,gram:grammar,vocab:vocab,bottega:bottega})[tab]()}

// ---------- Mises à jour ----------
const UPD_RE=/APP_BUILD\s*=\s*"([^"]+)"/;
function showUpdate(){if($("#upd"))return;const d=document.createElement("div");d.id="upd";d.setAttribute("role","status");d.innerHTML='<span>Une mise à jour est disponible.</span><button id="updb">Mettre à jour</button>';document.body.appendChild(d);$("#updb").onclick=()=>{$("#updb").disabled=true;$("#updb").textContent="Mise à jour…";location.reload()}}
async function checkUpdate(){if(!location.protocol.startsWith("http")||navigator.onLine===false)return;try{const r=await fetch("index.html",{cache:"no-store"});if(!r.ok)return;const m=(await r.text()).match(UPD_RE);if(m&&m[1]!==APP_BUILD)showUpdate()}catch(e){}}
setTimeout(checkUpdate,2500);document.addEventListener("visibilitychange",()=>{if(!document.hidden)checkUpdate()});setInterval(checkUpdate,15*60*1000);
