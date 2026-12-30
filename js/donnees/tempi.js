// Données : les six temps de l’onglet Grammaire (affiches et fiches illustrées, js/tempi.js).
//   k clé du paysage · t titre · sous ligne de l’affiche · phrase sous le titre · lig ce que montre la ligne du temps
//   reg : verbes modèles [infinitif, radical, terminaisons]        irr : verbes irréguliers, formes prises dans conjugaison.js (tps)
//   ex : phrases d’exemple (clé de EXS)        mots : mots qui vont souvent avec ce temps
const TEMPI=[
{k:'presente',t:'Presente',sous:'Ici et maintenant',phrase:'Ce qui se passe maintenant, et ce qu’on fait d’habitude.',lig:'Une habitude, l’instant présent ou un projet tout proche.',
 reg:{ex:'Presente|Verbes réguliers',v:[['parlare','parl','o,i,a,iamo,ate,ano'],['vendere','vend','o,i,e,iamo,ete,ono'],['dormire','dorm','o,i,e,iamo,ite,ono'],['finire','fin','isco,isci,isce,iamo,ite,iscono']]},
 irr:{t:'Irréguliers très fréquents',ex:'Presente|Irréguliers très fréquents',tps:'pres',v:['essere','avere','andare','fare','venire','volere','dire']},
 mots:['adesso','oggi','ogni giorno','di solito','stasera']},
{k:'passato',t:'Passato prossimo',sous:'C’est arrivé, c’est fini',phrase:'« Qu’est-ce qui s’est passé ? » Une action terminée.',lig:'Un point dans le passé : commencé, puis terminé.',
 reg:{aux:1,v:[['parlare','parl','ato'],['vendere','vend','uto'],['finire','fin','ito'],['andare','and','ato/a','ati/e']]},
 mots:['ieri','ieri sera','la settimana scorsa','un anno fa','nel 2019']},
{k:'imperfetto',t:'Imperfetto',sous:'Comment c’était',phrase:'« Comment c’était ? » Le décor, les habitudes, ce qui durait.',lig:'L’action durait déjà quand une autre est arrivée.',
 reg:{ex:'Imperfetto|Terminaisons',v:[['parlare','parla','vo,vi,va,vamo,vate,vano'],['vendere','vende','vo,vi,va,vamo,vate,vano'],['finire','fini','vo,vi,va,vamo,vate,vano']]},
 irr:{t:'Quelques irréguliers',ex:'Imperfetto|Quelques irréguliers',tps:'imp',v:['essere','fare','dire','bere']},
 mots:['sempre','di solito','ogni giorno','da bambino','mentre']},
{k:'futuro',t:'Futuro semplice',sous:'Ce qui arrivera',phrase:'Ce qui arrivera, ou ce qu’on suppose.',lig:'Un point devant soi.',
 reg:{ex:'Futuro semplice|Terminaisons (le -a de -are devient -e)',v:[['parlare','parler','ò,ai,à,emo,ete,anno'],['vendere','vender','ò,ai,à,emo,ete,anno'],['finire','finir','ò,ai,à,emo,ete,anno']]},
 irr:{t:'Irréguliers fréquents',ex:'Futuro semplice|Irréguliers fréquents',tps:'fut',v:['essere','avere','andare','venire','volere','fare']},
 mots:['domani','la settimana prossima','fra un mese','l’anno prossimo']},
{k:'imperativo',t:'Imperativo',sous:'Un ordre, un conseil',phrase:'Un ordre, un conseil ou une invitation.',
 reg:{ex:'Imperativo|Formation : tu et Lei',v:[['parlare','parl','a,i,are,i'],['vendere','vend','i,a,ere,a'],['dormire','dorm','i,a,ire,a'],['finire','fin','isci,isca,ire,isca']]},
 titreMots:'Les consignes des exercices',mots:['leggi','completa','ascolta','ripeti','scrivi']},
{k:'gerundio',t:'Gerundio',sous:'En train de…',phrase:'« En train de… » Une forme qui ne s’accorde jamais.',lig:'L’action se déroule en ce moment.',
 reg:{stare:1,v:[['parlare','parl','ando'],['vendere','vend','endo'],['finire','fin','endo']]},
 mots:['adesso','in questo momento','proprio ora']}];
