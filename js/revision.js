// Révision espacée des mots de vocabulaire.
// Un mot réussi revient après 1, 3, 7, 21, 60 puis 120 jours ; un mot raté revient le jour même.
// Un mot nouveau trouvé du premier coup revient dans 3 jours.

const SRS_INT=[0,1,3,7,21,60,120];

// Liste de tous les mots : [italien, français, exemple, catégorie]
let ALLW=null,WIDX=null;
const allWords=()=>ALLW||(ALLW=Object.keys(WC).flatMap(k=>WC[k].w.map(x=>[...x,k])));
const wordByKey=k=>{if(!WIDX){WIDX={};allWords().forEach(x=>WIDX[x[0]]=x)}return WIDX[k]};

// Mots dont la date de révision est arrivée, les plus en retard d’abord.
function srsDue(){
 const t=today();
 return Object.keys(S.srs).filter(k=>S.srs[k].d<=t&&wordByKey(k))
  .sort((a,b)=>S.srs[a].d.localeCompare(S.srs[b].d)||S.srs[a].s-S.srs[b].s);
}
const srsDueOn=d=>Object.keys(S.srs).filter(k=>S.srs[k].d<=d&&wordByKey(k)).length;
// Mots jamais vus en révision, au hasard.
const srsNew=n=>sh(allWords().filter(x=>!S.srs[x[0]]&&x[2])).slice(0,n);

// Réponse juste : le mot passe à l’étape suivante. Renvoie le nombre de jours avant la prochaine révision.
function srsOk(k){
 const e=S.srs[k],s=e?Math.min(e.s+1,SRS_INT.length-1):2;
 S.srs[k]={s,d:addDays(today(),SRS_INT[s])};save();return SRS_INT[s];
}
// Réponse fausse : retour à l’étape 0, à revoir aujourd’hui.
function srsKo(k){S.srs[k]={s:0,d:today()};save()}
// Mot découvert (session du jour) : il revient demain.
function srsLearn(k){if(!S.srs[k]){S.srs[k]={s:1,d:addDays(today(),1)};save()}}
const srsQuand=j=>j<=0?"À revoir aujourd’hui.":j===1?"Prochaine révision demain.":`Prochaine révision dans ${j} jours.`;

// Ancienne liste « mots à revoir » : ses mots passent dans la révision, à revoir aujourd’hui.
function srsMigrate(){const w=S.wrong||{},t=today();Object.keys(w).forEach(k=>{if(!S.srs[k])S.srs[k]={s:0,d:t}});delete S.wrong;save()}
srsMigrate();
