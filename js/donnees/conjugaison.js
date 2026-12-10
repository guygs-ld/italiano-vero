// Données : conjugaisons (fiches de verbes et tableaux à compléter).
const CJT={pres:['presente','présent'],imp:['imperfetto','imparfait'],fut:['futuro','futur'],pc:['passato prossimo','passé composé']};
const PR=['io (je)','tu (tu)','lui / lei (il / elle)','noi (nous)','voi (vous)','loro (ils / elles)'];
const CJ=`essere|être|e|stato|sono,sei,è,siamo,siete,sono|ero,eri,era,eravamo,eravate,erano|sarò,sarai,sarà,saremo,sarete,saranno
avere|avoir|a|avuto|ho,hai,ha,abbiamo,avete,hanno|avevo,avevi,aveva,avevamo,avevate,avevano|avrò,avrai,avrà,avremo,avrete,avranno
andare|aller|e|andato|vado,vai,va,andiamo,andate,vanno|andavo,andavi,andava,andavamo,andavate,andavano|andrò,andrai,andrà,andremo,andrete,andranno
fare|faire|a|fatto|faccio,fai,fa,facciamo,fate,fanno|facevo,facevi,faceva,facevamo,facevate,facevano|farò,farai,farà,faremo,farete,faranno
venire|venir|e|venuto|vengo,vieni,viene,veniamo,venite,vengono|venivo,venivi,veniva,venivamo,venivate,venivano|verrò,verrai,verrà,verremo,verrete,verranno
uscire|sortir|e|uscito|esco,esci,esce,usciamo,uscite,escono|uscivo,uscivi,usciva,uscivamo,uscivate,uscivano|uscirò,uscirai,uscirà,usciremo,uscirete,usciranno
dire|dire|a|detto|dico,dici,dice,diciamo,dite,dicono|dicevo,dicevi,diceva,dicevamo,dicevate,dicevano|dirò,dirai,dirà,diremo,direte,diranno
volere|vouloir|a|voluto|voglio,vuoi,vuole,vogliamo,volete,vogliono|volevo,volevi,voleva,volevamo,volevate,volevano|vorrò,vorrai,vorrà,vorremo,vorrete,vorranno
potere|pouvoir|a|potuto|posso,puoi,può,possiamo,potete,possono|potevo,potevi,poteva,potevamo,potevate,potevano|potrò,potrai,potrà,potremo,potrete,potranno
parlare|parler|a|parlato|parlo,parli,parla,parliamo,parlate,parlano|parlavo,parlavi,parlava,parlavamo,parlavate,parlavano|parlerò,parlerai,parlerà,parleremo,parlerete,parleranno
prendere|prendre|a|preso|prendo,prendi,prende,prendiamo,prendete,prendono|prendevo,prendevi,prendeva,prendevamo,prendevate,prendevano|prenderò,prenderai,prenderà,prenderemo,prenderete,prenderanno
dormire|dormir|a|dormito|dormo,dormi,dorme,dormiamo,dormite,dormono|dormivo,dormivi,dormiva,dormivamo,dormivate,dormivano|dormirò,dormirai,dormirà,dormiremo,dormirete,dormiranno
finire|finir|a|finito|finisco,finisci,finisce,finiamo,finite,finiscono|finivo,finivi,finiva,finivamo,finivate,finivano|finirò,finirai,finirà,finiremo,finirete,finiranno
bere|boire|a|bevuto|bevo,bevi,beve,beviamo,bevete,bevono|bevevo,bevevi,beveva,bevevamo,bevevate,bevevano|berrò,berrai,berrà,berremo,berrete,berranno
sapere|savoir|a|saputo|so,sai,sa,sappiamo,sapete,sanno|sapevo,sapevi,sapeva,sapevamo,sapevate,sapevano|saprò,saprai,saprà,sapremo,saprete,sapranno
dovere|devoir|a|dovuto|devo,devi,deve,dobbiamo,dovete,devono|dovevo,dovevi,doveva,dovevamo,dovevate,dovevano|dovrò,dovrai,dovrà,dovremo,dovrete,dovranno
vedere|voir|a|visto|vedo,vedi,vede,vediamo,vedete,vedono|vedevo,vedevi,vedeva,vedevamo,vedevate,vedevano|vedrò,vedrai,vedrà,vedremo,vedrete,vedranno
dare|donner|a|dato|do,dai,dà,diamo,date,danno|davo,davi,dava,davamo,davate,davano|darò,darai,darà,daremo,darete,daranno
stare|être, rester|e|stato|sto,stai,sta,stiamo,state,stanno|stavo,stavi,stava,stavamo,stavate,stavano|starò,starai,starà,staremo,starete,staranno
mangiare|manger|a|mangiato|mangio,mangi,mangia,mangiamo,mangiate,mangiano|mangiavo,mangiavi,mangiava,mangiavamo,mangiavate,mangiavano|mangerò,mangerai,mangerà,mangeremo,mangerete,mangeranno
leggere|lire|a|letto|leggo,leggi,legge,leggiamo,leggete,leggono|leggevo,leggevi,leggeva,leggevamo,leggevate,leggevano|leggerò,leggerai,leggerà,leggeremo,leggerete,leggeranno
scrivere|écrire|a|scritto|scrivo,scrivi,scrive,scriviamo,scrivete,scrivono|scrivevo,scrivevi,scriveva,scrivevamo,scrivevate,scrivevano|scriverò,scriverai,scriverà,scriveremo,scriverete,scriveranno
capire|comprendre|a|capito|capisco,capisci,capisce,capiamo,capite,capiscono|capivo,capivi,capiva,capivamo,capivate,capivano|capirò,capirai,capirà,capiremo,capirete,capiranno
partire|partir|e|partito|parto,parti,parte,partiamo,partite,partono|partivo,partivi,partiva,partivamo,partivate,partivano|partirò,partirai,partirà,partiremo,partirete,partiranno
arrivare|arriver|e|arrivato|arrivo,arrivi,arriva,arriviamo,arrivate,arrivano|arrivavo,arrivavi,arrivava,arrivavamo,arrivavate,arrivavano|arriverò,arriverai,arriverà,arriveremo,arriverete,arriveranno
tornare|revenir, rentrer|e|tornato|torno,torni,torna,torniamo,tornate,tornano|tornavo,tornavi,tornava,tornavamo,tornavate,tornavano|tornerò,tornerai,tornerà,torneremo,tornerete,torneranno
abitare|habiter|a|abitato|abito,abiti,abita,abitiamo,abitate,abitano|abitavo,abitavi,abitava,abitavamo,abitavate,abitavano|abiterò,abiterai,abiterà,abiteremo,abiterete,abiteranno
lavorare|travailler|a|lavorato|lavoro,lavori,lavora,lavoriamo,lavorate,lavorano|lavoravo,lavoravi,lavorava,lavoravamo,lavoravate,lavoravano|lavorerò,lavorerai,lavorerà,lavoreremo,lavorerete,lavoreranno
aprire|ouvrir|a|aperto|apro,apri,apre,apriamo,aprite,aprono|aprivo,aprivi,apriva,aprivamo,aprivate,aprivano|aprirò,aprirai,aprirà,apriremo,aprirete,apriranno
chiudere|fermer|a|chiuso|chiudo,chiudi,chiude,chiudiamo,chiudete,chiudono|chiudevo,chiudevi,chiudeva,chiudevamo,chiudevate,chiudevano|chiuderò,chiuderai,chiuderà,chiuderemo,chiuderete,chiuderanno
mettere|mettre|a|messo|metto,metti,mette,mettiamo,mettete,mettono|mettevo,mettevi,metteva,mettevamo,mettevate,mettevano|metterò,metterai,metterà,metteremo,metterete,metteranno
scegliere|choisir|a|scelto|scelgo,scegli,sceglie,scegliamo,scegliete,scelgono|sceglievo,sceglievi,sceglieva,sceglievamo,sceglievate,sceglievano|sceglierò,sceglierai,sceglierà,sceglieremo,sceglierete,sceglieranno
vivere|vivre|a|vissuto|vivo,vivi,vive,viviamo,vivete,vivono|vivevo,vivevi,viveva,vivevamo,vivevate,vivevano|vivrò,vivrai,vivrà,vivremo,vivrete,vivranno
rimanere|rester|e|rimasto|rimango,rimani,rimane,rimaniamo,rimanete,rimangono|rimanevo,rimanevi,rimaneva,rimanevamo,rimanevate,rimanevano|rimarrò,rimarrai,rimarrà,rimarremo,rimarrete,rimarranno
salire|monter|e|salito|salgo,sali,sale,saliamo,salite,salgono|salivo,salivi,saliva,salivamo,salivate,salivano|salirò,salirai,salirà,saliremo,salirete,saliranno
alzarsi|se lever|e|alzato|mi alzo,ti alzi,si alza,ci alziamo,vi alzate,si alzano|mi alzavo,ti alzavi,si alzava,ci alzavamo,vi alzavate,si alzavano|mi alzerò,ti alzerai,si alzerà,ci alzeremo,vi alzerete,si alzeranno
chiamarsi|s’appeler|e|chiamato|mi chiamo,ti chiami,si chiama,ci chiamiamo,vi chiamate,si chiamano|mi chiamavo,ti chiamavi,si chiamava,ci chiamavamo,vi chiamavate,si chiamavano|mi chiamerò,ti chiamerai,si chiamerà,ci chiameremo,vi chiamerete,si chiameranno
lavarsi|se laver|e|lavato|mi lavo,ti lavi,si lava,ci laviamo,vi lavate,si lavano|mi lavavo,ti lavavi,si lavava,ci lavavamo,vi lavavate,si lavavano|mi laverò,ti laverai,si laverà,ci laveremo,vi laverete,si laveranno
svegliarsi|se réveiller|e|svegliato|mi sveglio,ti svegli,si sveglia,ci svegliamo,vi svegliate,si svegliano|mi svegliavo,ti svegliavi,si svegliava,ci svegliavamo,vi svegliavate,si svegliavano|mi sveglierò,ti sveglierai,si sveglierà,ci sveglieremo,vi sveglierete,si sveglieranno
vestirsi|s’habiller|e|vestito|mi vesto,ti vesti,si veste,ci vestiamo,vi vestite,si vestono|mi vestivo,ti vestivi,si vestiva,ci vestivamo,vi vestivate,si vestivano|mi vestirò,ti vestirai,si vestirà,ci vestiremo,vi vestirete,si vestiranno
sedersi|s’asseoir|e|seduto|mi siedo,ti siedi,si siede,ci sediamo,vi sedete,si siedono|mi sedevo,ti sedevi,si sedeva,ci sedevamo,vi sedevate,si sedevano|mi siederò,ti siederai,si siederà,ci siederemo,vi siederete,si siederanno
divertirsi|s’amuser|e|divertito|mi diverto,ti diverti,si diverte,ci divertiamo,vi divertite,si divertono|mi divertivo,ti divertivi,si divertiva,ci divertivamo,vi divertivate,si divertivano|mi divertirò,ti divertirai,si divertirà,ci divertiremo,vi divertirete,si divertiranno
sentirsi|se sentir|e|sentito|mi sento,ti senti,si sente,ci sentiamo,vi sentite,si sentono|mi sentivo,ti sentivi,si sentiva,ci sentivamo,vi sentivate,si sentivano|mi sentirò,ti sentirai,si sentirà,ci sentiremo,vi sentirete,si sentiranno
fermarsi|s’arrêter|e|fermato|mi fermo,ti fermi,si ferma,ci fermiamo,vi fermate,si fermano|mi fermavo,ti fermavi,si fermava,ci fermavamo,vi fermavate,si fermavano|mi fermerò,ti fermerai,si fermerà,ci fermeremo,vi fermerete,si fermeranno
incontrarsi|se rencontrer|e|incontrato|mi incontro,ti incontri,si incontra,ci incontriamo,vi incontrate,si incontrano|mi incontravo,ti incontravi,si incontrava,ci incontravamo,vi incontravate,si incontravano|mi incontrerò,ti incontrerai,si incontrerà,ci incontreremo,vi incontrerete,si incontreranno
riposarsi|se reposer|e|riposato|mi riposo,ti riposi,si riposa,ci riposiamo,vi riposate,si riposano|mi riposavo,ti riposavi,si riposava,ci riposavamo,vi riposavate,si riposavano|mi riposerò,ti riposerai,si riposerà,ci riposeremo,vi riposerete,si riposeranno`.split('\n').map(l=>{const [inf,fr,aux,pp,a,b,c]=l.split('|');return {inf,fr,aux,pp,pres:a.split(','),imp:b.split(','),fut:c.split(',')}});
function cjForms(v,t){const r=cjF0(v,t);if(t!=='pc'||!/si$/.test(v.inf))return r;const P=['mi','ti','si','ci','vi','si'];return r.map((c,i)=>({show:P[i]+' '+c.show,ok:c.ok.map(a=>P[i]+' '+a)}))}
function cjF0(v,t){if(t!=='pc')return v[t].map(f=>({show:f,ok:[f]}));const e=v.aux==='e',A=e?['sono','sei','è','siamo','siete','sono']:['ho','hai','ha','abbiamo','avete','hanno'],s=v.pp.slice(0,-1);return A.map((a,i)=>{if(!e)return {show:`${a} ${v.pp}`,ok:[`${a} ${v.pp}`]};return i<3?{show:`${a} ${v.pp}/a`,ok:[`${a} ${v.pp}`,`${a} ${s}a`]}:{show:`${a} ${s}i/e`,ok:[`${a} ${s}i`,`${a} ${s}e`]}})}
