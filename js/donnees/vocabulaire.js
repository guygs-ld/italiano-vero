// Données : vocabulaire (≈ 1 800 mots), pluriels irréguliers et mots sans pluriel.
//
// Format :
//   #clé|Nom de la catégorie|icône|adj      (adj = 1 : les pluriels sont ceux d’adjectifs, ex. rosso → rossi / rosse)
//   italien|français|exemple en italien|traduction de l’exemple
// Pour ajouter un mot : une ligne sous sa catégorie, à n’importe quelle place (l’onglet Vocabulaire trie tout seul).
// Un mot ne doit apparaître qu’une fois dans tout le fichier (le test outils/verifier.py le contrôle).
// Pluriel irrégulier → PLO ; mot sans pluriel → NP ; sinon le pluriel est calculé automatiquement (pl(), vocabulaire.js).

const PLO={"l’indicazione": "le indicazioni", "la mano": "le mani", "la foto": "le foto", "la moto": "le moto", "il braccio": "le braccia", "il dito": "le dita", "il ginocchio": "le ginocchia", "l’orecchio": "le orecchie", "l’uovo": "le uova", "l’ape": "le api", "il collega": "i colleghi", "lo zio": "gli zii", "l’estate": "le estati", "l’escursione": "le escursioni", "l’applicazione": "le applicazioni", "stanco/a": "stanchi / stanche", "il problema": "i problemi", "il turista": "i turisti", "il pigiama": "i pigiami", "il clima": "i climi", "il cinema": "i cinema", "il fine settimana": "i fine settimana", "sabato": "i sabati", "domenica": "le domeniche", "l’uomo": "gli uomini", "l’osso": "le ossa", "il labbro": "le labbra", "il ciglio": "le ciglia", "il sopracciglio": "le sopracciglia", "il lenzuolo": "le lenzuola", "il paio": "le paia", "il centinaio": "le centinaia", "il migliaio": "le migliaia", "lo stomaco": "gli stomaci", "l’università": "le università", "il file": "i file", "il video": "i video", "vecchio": "vecchi / vecchie", "il giornalista": "i giornalisti", "il dentista": "i dentisti", "l’autista": "gli autisti", "il cacciavite": "i cacciavite", "il conto corrente": "i conti correnti", "la camera singola": "le camere singole", "la camera doppia": "le camere doppie", "il garage": "i garage", "il mouse": "i mouse", "la serie": "le serie", "l’assunzione": "le assunzioni", "il fuso orario": "i fusi orari", "il condominio": "i condomini", "lo smartphone": "gli smartphone", "il responsabile": "i responsabili", "l’interrogazione": "le interrogazioni", "l’emozione": "le emozioni", "l’assicurazione": "le assicurazioni", "l’alluvione": "le alluvioni", "il puzzle": "i puzzle", "il software": "i software", "il capolinea": "i capolinea", "l’allergia": "le allergie", "la lavastoviglie": "le lavastoviglie", "la guida turistica": "le guide turistiche", "la visita guidata": "le visite guidate", "l’ufficio turistico": "gli uffici turistici", "la macchina fotografica": "le macchine fotografiche", "lo stabilimento balneare": "gli stabilimenti balneari", "la crema solare": "le creme solari", "il centro commerciale": "i centri commerciali", "la zona pedonale": "le zone pedonali", "il figlio unico": "i figli unici", "lo stagista": "gli stagisti", "il dito del piede": "le dita dei piedi", "il cruciverba": "i cruciverba", "il diploma": "i diplomi", "entusiasta": "entusiasti / entusiaste", "il dio": "gli dei", "il bue": "i buoi", "l’eco": "gli echi", "il tempio": "i templi", "il miglio": "le miglia", "il grido": "le grida", "l’urlo": "le urla", "il corno": "le corna", "l’ala": "le ali", "l’arma": "le armi", "il belga": "i belgi", "lo psicologo": "gli psicologi", "il tema": "i temi", "il programma": "i programmi", "il pianeta": "i pianeti", "il poeta": "i poeti", "la crisi": "le crisi", "l’analisi": "le analisi", "la radio": "le radio", "il re": "i re", "il secondo piatto": "i secondi piatti", "lo studio medico": "gli studi medici", "antico": "antichi / antiche", "il farmacista": "i farmacisti", "l’elettricista": "gli elettricisti", "il commercialista": "i commercialisti", "il barista": "i baristi", "il pilota": "i piloti", "il musicista": "i musicisti", "il fico": "i fichi", "l’asparago": "gli asparagi", "l’atleta": "gli atleti / le atlete", "l’ufficio postale": "gli uffici postali", "il codice fiscale": "i codici fiscali", "la camera matrimoniale": "le camere matrimoniali", "la cassaforte": "le casseforti", "l’uovo di Pasqua": "le uova di Pasqua", "il giorno festivo": "i giorni festivi", "la chiave inglese": "le chiavi inglesi", "il nastro adesivo": "i nastri adesivi", "beige": "beige (invariable)", "bordeaux": "bordeaux (invariable)", "lilla": "lilla (invariable)", "fucsia": "fucsia (invariable)", "avorio": "avorio (invariable)", "ocra": "ocra (invariable)", "nocciola": "nocciola (invariable)", "a righe": "a righe (invariable)", "a quadri": "a quadri (invariable)", "a pois": "a pois (invariable)"};
const NP=["il sale","il riscaldamento","il freddo", "il caldo", "la frutta", "la carne", "il riso", "il latte", "la benzina", "il calcio", "la pensione completa", "il Natale", "la Pasqua", "il Capodanno", "il miele", "la farina", "il sangue", "la lana", "il cotone", "la seta", "la matematica", "l’altro ieri", "la fiducia", "la rabbia", "il traffico", "la salute", "il vicinato", "lì", "così", "la vergogna", "sì", "il burro", "il pepe", "guarire", "il tennis", "il nuoto", "il ciclismo", "il wifi", "la gente", "l’andata e ritorno", "l’estero", "il pieno", "lo zucchero", "l’aglio", "la panna", "il parmigiano", "il basilico", "la carne macinata", "la polizia", "la disoccupazione", "la merce", "il sudore", "la moda", "l’umidità", "l’afa", "il fango", "il fresco", "il calore", "il giardinaggio", "il tempo libero", "la mezzanotte", "il mezzogiorno", "l’inglese", "la biologia", "la chimica", "la fisica", "la felicità", "la nostalgia", "l’ansia", "la calma", "piangere", "la natura", "l’acqua frizzante", "l’acqua naturale", "il nord", "il sud", "l’est", "l’ovest", "il pronto soccorso", "il riposo", "ammalarsi", "la pallavolo", "la pallacanestro", "l’atletica", "la vela", "l’equitazione", "lo yoga", "la mezza pensione", "l’aria condizionata", "il servizio in camera", "la Vigilia di Natale", "l’Epifania", "il Carnevale", "la carta vetrata"];

const WC={},IC={},TR={};
`#general|Général|book|0
abbastanza|assez|Sono abbastanza stanco.|Je suis assez fatigué.
almeno|au moins|Almeno chiama !|Appelle au moins !
altrimenti|sinon|Sbrigati, altrimenti perdi il treno.|Dépêche-toi, sinon tu rates le train.
anche|aussi|Vengo anche io.|Je viens aussi.
ancora|encore|Vuoi ancora un po’ di pane ?|Tu veux encore un peu de pain ?
anzi|au contraire, et même|Non è caro, anzi !|Ce n’est pas cher, au contraire !
arrivederci|au revoir|Arrivederci !|Au revoir !
Ascolta ! (tu)|Écoute !|Ascolta bene.|Écoute bien.
Aspetti ! (Lei)|Attendez !|Aspetti un momento, per favore.|Attendez un instant, s’il vous plaît.
bene|bien|Sto bene.|Je vais bien.
il biglietto|le billet|Ho comprato due biglietti.|J’ai acheté deux billets.
buonasera|bonsoir|Buonasera, signora.|Bonsoir, madame.
buongiorno|bonjour|Buongiorno, signora.|Bonjour, madame.
che cosa|qu’est-ce que, quoi|Che cosa fai ?|Qu’est-ce que tu fais ?
chi|qui|Chi è ?|Qui est-ce ?
la chiave|la clé|Dove hai messo la chiave ?|Où as-tu mis la clé ?
ciao|salut|Ciao, come stai ?|Salut, comment vas-tu ?
circa|environ|Costa circa dieci euro.|Ça coûte environ dix euros.
la colazione|le petit-déjeuner|A colazione bevo un caffè.|Au petit-déjeuner, je bois un café.
come|comment, comme|Come stai ?|Comment vas-tu ?
il compleanno|l’anniversaire|Domani è il mio compleanno.|Demain, c’est mon anniversaire.
comunque|de toute façon, quand même|Comunque, grazie.|Quoi qu’il en soit, merci.
con|avec|Vengo con te.|Je viens avec toi.
la cosa|la chose|Ho tante cose da fare.|J’ai beaucoup de choses à faire.
così|ainsi, comme ça|Si fa così.|On fait comme ça.
davvero|vraiment|È davvero buono.|C’est vraiment bon.
dimenticare|oublier|Ho dimenticato le chiavi.|J’ai oublié les clés.
Dimmi !|Dis-moi !|Dimmi la verità.|Dis-moi la vérité.
dove|où|Dove abiti ?|Où habites-tu ?
forse|peut-être|Forse domani.|Peut-être demain.
la gente|les gens|C’è tanta gente.|Il y a beaucoup de monde.
già|déjà|Ho già mangiato.|J’ai déjà mangé.
grazie|merci|Grazie mille !|Merci beaucoup !
l’idea|l’idée|Che bella idea !|Quelle bonne idée !
lì|là|Il libro è lì.|Le livre est là.
ma|mais|Vorrei venire, ma non posso.|Je voudrais venir, mais je ne peux pas.
mai|jamais|Non vado mai al mare.|Je ne vais jamais à la mer.
male|mal|Mi sento male.|Je me sens mal.
mentre|pendant que|Mentre mangio, leggo.|Pendant que je mange, je lis.
Mi dica (Lei)|Dites-moi|Mi dica, signora.|Dites-moi, madame.
molto|beaucoup, très|Mi piace molto.|J’aime beaucoup.
imparare|apprendre|Voglio imparare l’italiano.|Je veux apprendre l’italien.
nessuno|personne, aucun|Non c’è nessuno.|Il n’y a personne.
infatti|en effet|Infatti, hai ragione.|En effet, tu as raison.
niente|rien|Non ho niente.|Je n’ai rien.
no|non|No, grazie.|Non, merci.
insieme|ensemble|Andiamo insieme.|Allons ensemble.
invece|au contraire, en revanche|Io invece preferisco il tè.|Moi, en revanche, je préfère le thé.
o|ou|Tè o caffè ?|Thé ou café ?
ognuno|chacun|Ognuno paga per sé.|Chacun paie pour soi.
ormai|désormais, à présent|Ormai è troppo tardi.|À présent, il est trop tard.
la parola|le mot|Non conosco questa parola.|Je ne connais pas ce mot.
per favore|s’il vous plaît|Un caffè, per favore.|Un café, s’il vous plaît.
perché|pourquoi, parce que|Perché sei qui ?|Pourquoi es-tu ici ?
però|pourtant, mais|È caro, però è bello.|C’est cher, mais c’est beau.
la persona|la personne|È una persona gentile.|C’est une personne gentille.
piacere|enchanté|Piacere di conoscerla.|Enchanté de vous connaître.
poco|peu|Ho poco tempo.|J’ai peu de temps.
prego|je vous en prie|Prego, si accomodi.|Je vous en prie, installez-vous.
presto|tôt, vite|Mi alzo presto.|Je me lève tôt.
probabilmente|probablement|Probabilmente domani piove.|Demain, il pleuvra probablement.
il problema|le problème|Nessun problema.|Aucun problème.
qualcosa|quelque chose|Vuoi qualcosa ?|Tu veux quelque chose ?
qualcuno|quelqu’un|C’è qualcuno ?|Il y a quelqu’un ?
quale|quel, lequel|Quale preferisci ?|Lequel préfères-tu ?
quando|quand|Quando parti ?|Quand pars-tu ?
quanto|combien|Quanto tempo hai ?|Combien de temps as-tu ?
quasi|presque|Ho quasi finito.|J’ai presque fini.
qui|ici|Abito qui.|J’habite ici.
quindi|donc|Piove, quindi resto.|Il pleut, donc je reste.
scusi|excusez-moi|Scusi, dov’è la stazione ?|Excusez-moi, où est la gare ?
se|si|Se piove, resto a casa.|S’il pleut, je reste à la maison.
sempre|toujours|Mangio sempre qui.|Je mange toujours ici.
senza|sans|Caffè senza zucchero.|Café sans sucre.
la settimana|la semaine|Ci vediamo la settimana prossima.|On se voit la semaine prochaine.
sì|oui|Sì, grazie.|Oui, merci.
solo|seulement|Ho solo un euro.|Je n’ai qu’un euro.
soprattutto|surtout|Mi piace soprattutto la pizza.|J’aime surtout la pizza.
spesso|souvent|Vado spesso al cinema.|Je vais souvent au cinéma.
stanco/a|fatigué(e)|Sono stanca dopo il lavoro.|Je suis fatiguée après le travail.
tardi|tard|Siamo arrivati tardi.|Nous sommes arrivés tard.
troppo|trop|È troppo tardi.|Il est trop tard.
tutto|tout|Ho capito tutto.|J’ai tout compris.
volentieri|volontiers|Vengo volentieri !|Je viens volontiers !
#casa|Maison|home|0
l’affitto|le loyer, la location|L’affitto è alto.|Le loyer est élevé.
l’armadio|l’armoire|I vestiti sono nell’armadio.|Les vêtements sont dans l’armoire.
il bagno|la salle de bain|Il bagno è a destra.|La salle de bain est à droite.
il balcone|le balcon|Bevo il caffè sul balcone.|Je bois le café sur le balcon.
il bicchiere|le verre|Un bicchiere d’acqua fresca.|Un verre d’eau fraîche.
la camera|la chambre|La camera è grande.|La chambre est grande.
il camino|la cheminée|Accendo il camino.|J’allume la cheminée.
il campanello|la sonnette|Suona il campanello.|La sonnette sonne.
il cancello|le portail|Chiudi il cancello.|Ferme le portail.
la cantina|la cave|Il vino è in cantina.|Le vin est à la cave.
la casa|la maison|La mia casa è piccola.|Ma maison est petite.
il cassetto|le tiroir|Le forbici sono nel cassetto.|Les ciseaux sont dans le tiroir.
il cestino|la poubelle, la corbeille|Butta la carta nel cestino.|Jette le papier dans la poubelle.
il coltello|le couteau|Il coltello è affilato.|Le couteau est tranchant.
il condominio|l’immeuble (copropriété)|Abito in un condominio.|J’habite dans un immeuble.
la coperta|la couverture|Ho freddo, mi serve una coperta.|J’ai froid, il me faut une couverture.
il corridoio|le couloir|Il bagno è in fondo al corridoio.|La salle de bain est au bout du couloir.
il cortile|la cour|I bambini giocano in cortile.|Les enfants jouent dans la cour.
il cucchiaio|la cuillère|Prendo un cucchiaio.|Je prends une cuillère.
la cucina|la cuisine|Cucino in cucina.|Je cuisine dans la cuisine.
il cuscino|le coussin|Un cuscino sul divano.|Un coussin sur le canapé.
il divano|le canapé|Mi siedo sul divano.|Je m’assois sur le canapé.
la doccia|la douche|Faccio la doccia.|Je prends une douche.
la finestra|la fenêtre|Apri la finestra !|Ouvre la fenêtre !
la forchetta|la fourchette|Dov’è la forchetta ?|Où est la fourchette ?
il forno|le four|Il forno è caldo.|Le four est chaud.
il frigorifero|le réfrigérateur|Il latte è nel frigorifero.|Le lait est dans le réfrigérateur.
il garage|le garage|La macchina è nel garage.|La voiture est dans le garage.
il giardino|le jardin|Giochiamo in giardino.|Nous jouons dans le jardin.
l’ingresso|l’entrée|Lascia le scarpe all’ingresso.|Laisse tes chaussures dans l’entrée.
la lampada|la lampe|Accendi la lampada.|Allume la lampe.
il lavandino|l’évier|Lavo i piatti nel lavandino.|Je lave la vaisselle dans l’évier.
la lavastoviglie|le lave-vaisselle|Metto i piatti nella lavastoviglie.|Je mets les assiettes dans le lave-vaisselle.
la lavatrice|la machine à laver|La lavatrice è rotta.|La machine à laver est en panne.
il letto|le lit|Il letto è comodo.|Le lit est confortable.
la luce|la lumière|Spegni la luce, per favore.|Éteins la lumière, s’il te plaît.
il materasso|le matelas|Il materasso è duro.|Le matelas est dur.
la mensola|l’étagère|Il vaso è sulla mensola.|Le vase est sur l’étagère.
la padella|la poêle|Scaldo l’olio in padella.|Je fais chauffer l’huile dans la poêle.
la parete|le mur|La parete è bianca.|Le mur est blanc.
il pavimento|le sol|Il pavimento è pulito.|Le sol est propre.
la pentola|la casserole|L’acqua bolle nella pentola.|L’eau bout dans la casserole.
il piatto|l’assiette, le plat|Il piatto è pulito.|L’assiette est propre.
la poltrona|le fauteuil|Leggo in poltrona.|Je lis dans le fauteuil.
la porta|la porte|Chiudi la porta.|Ferme la porte.
pulire|nettoyer|Pulisco la casa il sabato.|Je nettoie la maison le samedi.
il riscaldamento|le chauffage|Accendo il riscaldamento.|J’allume le chauffage.
il rubinetto|le robinet|Chiudi il rubinetto.|Ferme le robinet.
la sala da pranzo|la salle à manger|Mangiamo nella sala da pranzo.|Nous mangeons dans la salle à manger.
il salotto|le salon|Guardiamo la TV in salotto.|Nous regardons la télé au salon.
le scale|l’escalier|Salgo le scale.|Je monte l’escalier.
la scopa|le balai|Prendo la scopa.|Je prends le balai.
la scrivania|le bureau (meuble)|Lavoro alla scrivania.|Je travaille à mon bureau.
la sedia|la chaise|Siediti sulla sedia.|Assieds-toi sur la chaise.
la soffitta|le grenier|Salgo in soffitta.|Je monte au grenier.
il soffitto|le plafond|Il soffitto è alto.|Le plafond est haut.
lo specchio|le miroir|Mi guardo allo specchio.|Je me regarde dans le miroir.
il tappeto|le tapis|Il tappeto è morbido.|Le tapis est doux.
il tavolo|la table|Il tavolo è in cucina.|La table est dans la cuisine.
la tazza|la tasse|Una tazza di tè.|Une tasse de thé.
la tenda|le rideau, la tente|Chiudo la tenda.|Je ferme le rideau.
il tetto|le toit|Il tetto è rosso.|Le toit est rouge.
il vicinato|le voisinage|Il vicinato è tranquillo.|Le voisinage est tranquille.
#viaggio|Voyage|plane|0
l’aeroporto|l’aéroport|Siamo all’aeroporto.|Nous sommes à l’aéroport.
l’albergo|l’hôtel|L’albergo è vicino al mare.|L’hôtel est près de la mer.
l’andata e ritorno|l’aller-retour|Un biglietto di andata e ritorno.|Un billet aller-retour.
l’arrivo|l’arrivée|L’arrivo è previsto alle dieci.|L’arrivée est prévue à dix heures.
il bagaglio|le bagage|Il bagaglio è pesante.|Le bagage est lourd.
la bussola|la boussole|La bussola indica il nord.|La boussole indique le nord.
il campeggio|le camping|Andiamo in campeggio.|Nous allons faire du camping.
la carta d’imbarco|la carte d’embarquement|Ecco la carta d’imbarco.|Voici la carte d’embarquement.
la cartina|le plan, la carte|Guardo la cartina della città.|Je regarde le plan de la ville.
la cartolina|la carte postale|Scrivo una cartolina.|J’écris une carte postale.
il check-in|l’enregistrement|Il check-in apre alle otto.|L’enregistrement ouvre à huit heures.
la coincidenza|la correspondance|Perdo la coincidenza.|Je rate la correspondance.
il confine|la frontière|Passiamo il confine.|Nous passons la frontière.
la crema solare|la crème solaire|Metti la crema solare !|Mets de la crème solaire !
la crociera|la croisière|Facciamo una crociera.|Nous faisons une croisière.
la dogana|la douane|Passiamo la dogana.|Nous passons la douane.
l’estero|l’étranger|Lavoro all’estero.|Je travaille à l’étranger.
fare le valigie|faire ses valises|Stasera faccio le valigie.|Ce soir, je fais mes valises.
il finestrino|la vitre, le hublot|Mi siedo al finestrino.|Je m’assois côté fenêtre.
il fuso orario|le fuseau horaire|Qui c’è un fuso orario diverso.|Ici, le fuseau horaire est différent.
la guida|le guide|La guida parla italiano.|Le guide parle italien.
la guida turistica|le guide touristique (livre)|Ho comprato una guida turistica.|J’ai acheté un guide touristique.
l’itinerario|l’itinéraire|L’itinerario è lungo.|L’itinéraire est long.
la macchina fotografica|l’appareil photo|Non dimenticare la macchina fotografica !|N’oublie pas l’appareil photo !
la mappa|la carte, le plan|Hai una mappa ?|Tu as une carte ?
la meta|la destination|La meta è Venezia.|La destination est Venise.
il museo|le musée|Visitiamo il museo.|Nous visitons le musée.
noleggiare|louer (un véhicule)|Noleggiamo una bici.|Nous louons un vélo.
il noleggio|la location (véhicule)|Il noleggio della macchina costa poco.|La location de la voiture coûte peu.
l’ostello|l’auberge de jeunesse|Dormiamo in un ostello.|Nous dormons dans une auberge de jeunesse.
il paese|le pays, le village|Visito un paese piccolo.|Je visite un petit village.
la partenza|le départ|La partenza è alle sei.|Le départ est à six heures.
partire|partir|Partiamo domani.|Nous partons demain.
il passaporto|le passeport|Ho dimenticato il passaporto.|J’ai oublié le passeport.
il passeggero|le passager|I passeggeri salgono a bordo.|Les passagers montent à bord.
il porto|le port|Il porto è grande.|Le port est grand.
il posto|la place, l’endroit|Questo posto è libero ?|Cette place est libre ?
prenotare|réserver|Vorrei prenotare un tavolo.|Je voudrais réserver une table.
la prenotazione|la réservation|Ho una prenotazione.|J’ai une réservation.
il ricordo|le souvenir|Compro un ricordo.|J’achète un souvenir.
il sacco a pelo|le sac de couchage|Porto il sacco a pelo.|J’apporte le sac de couchage.
il soggiorno|le séjour|Buon soggiorno !|Bon séjour !
la spiaggia|la plage|Andiamo in spiaggia.|Allons à la plage.
lo stabilimento balneare|la plage privée|Andiamo allo stabilimento balneare.|Nous allons à la plage privée.
la stanza|la pièce, la chambre|La stanza è pulita.|La chambre est propre.
tornare|revenir, rentrer|Torniamo domenica.|Nous rentrons dimanche.
il turista|le touriste|Un turista chiede la strada.|Un touriste demande son chemin.
l’ufficio turistico|l’office de tourisme|L’ufficio turistico è in piazza.|L’office de tourisme est sur la place.
la vacanza|les vacances|Sono in vacanza.|Je suis en vacances.
la valigia|la valise|Ho preparato la valigia.|J’ai préparé la valise.
viaggiare|voyager|Mi piace viaggiare.|J’aime voyager.
il viaggio|le voyage|Buon viaggio !|Bon voyage !
la visita guidata|la visite guidée|Facciamo una visita guidata.|Nous faisons une visite guidée.
visitare|visiter|Voglio visitare Firenze.|Je veux visiter Florence.
il visto|le visa|Serve il visto ?|Faut-il un visa ?
il volo|le vol|Il volo è in ritardo.|Le vol est en retard.
#trasporti|Transport|train|0
l’abbonamento|l’abonnement|Ho l’abbonamento mensile.|J’ai l’abonnement mensuel.
l’aereo|l’avion|L’aereo è in ritardo.|L’avion est en retard.
l’autobus|le bus|Prendo l’autobus.|Je prends le bus.
l’autostrada|l’autoroute|L’autostrada è libera.|L’autoroute est dégagée.
la barca|le bateau, la barque|Una barca a vela.|Un bateau à voile.
la benzina|l’essence|Manca la benzina.|Il manque de l’essence.
la bicicletta|le vélo|Vado in bicicletta.|J’y vais à vélo.
la biglietteria|le guichet (billets)|Compro il biglietto in biglietteria.|J’achète le billet au guichet.
il binario|le quai|Il treno parte dal binario tre.|Le train part du quai trois.
il camion|le camion|Il camion è fermo.|Le camion est à l’arrêt.
il capolinea|le terminus|Il capolinea è qui.|Le terminus est ici.
il casco|le casque|Metti il casco !|Mets le casque !
la cintura di sicurezza|la ceinture de sécurité|Allaccia la cintura di sicurezza.|Attache ta ceinture de sécurité.
il controllore|le contrôleur|Il controllore controlla i biglietti.|Le contrôleur vérifie les billets.
la corsa|le trajet, la course|La corsa dura un’ora.|Le trajet dure une heure.
la fermata|l’arrêt|La fermata è qui.|L’arrêt est ici.
frenare|freiner|Frena, c’è il rosso !|Freine, le feu est rouge !
il freno|le frein|Premi il freno !|Appuie sur le frein !
la galleria|le tunnel|Il treno entra in galleria.|Le train entre dans le tunnel.
guidare|conduire|Guido ogni giorno.|Je conduis tous les jours.
l’incidente|l’accident|C’è stato un incidente.|Il y a eu un accident.
l’ingorgo|l’embouteillage|C’è un ingorgo.|Il y a un embouteillage.
la macchina|la voiture|Vado in macchina.|J’y vais en voiture.
la moto|la moto|Vado in moto.|J’y vais à moto.
il motore|le moteur|Il motore fa rumore.|Le moteur fait du bruit.
la multa|l’amende, la contravention|Ho preso una multa.|J’ai eu une amende.
la nave|le bateau, le navire|La nave parte stasera.|Le bateau part ce soir.
l’orario|l’horaire|Qual è l’orario ?|Quel est l’horaire ?
parcheggiare|se garer|Non riesco a parcheggiare.|Je n’arrive pas à me garer.
la patente|le permis de conduire|Ho la patente.|J’ai le permis de conduire.
il pedaggio|le péage|Pago il pedaggio.|Je paie le péage.
il pieno|le plein (d’essence)|Faccio il pieno.|Je fais le plein.
il pullman|l’autocar|Il pullman parte dalla piazza.|L’autocar part de la place.
il ritardo|le retard|Il treno ha venti minuti di ritardo.|Le train a vingt minutes de retard.
la rotonda|le rond-point|Alla rotonda, gira a destra.|Au rond-point, tourne à droite.
la ruota|la roue|Cambio la ruota della macchina.|Je change la roue de la voiture.
scendere|descendre|Scendo alla prossima fermata.|Je descends au prochain arrêt.
lo scooter|le scooter|Uso lo scooter.|J’utilise le scooter.
il semaforo|le feu|Gira al semaforo.|Tourne au feu.
la stazione|la gare|Dov’è la stazione ?|Où est la gare ?
le strisce pedonali|le passage piéton|Attraversa sulle strisce pedonali.|Traverse sur le passage piéton.
il taxi|le taxi|Chiamo un taxi.|J’appelle un taxi.
il traghetto|le ferry|Prendiamo il traghetto.|Nous prenons le ferry.
il tram|le tram|Prendo il tram per il centro.|Je prends le tram pour aller au centre.
il treno|le train|Il treno parte alle otto.|Le train part à huit heures.
l’uscita|la sortie|Prendi la prossima uscita.|Prends la prochaine sortie.
il vagone|le wagon|Il nostro vagone è il numero cinque.|Notre wagon est le numéro cinq.
il volante|le volant|Tieni il volante con due mani.|Tiens le volant à deux mains.
#cibo|Nourriture|utensils|0
l’aceto|le vinaigre|Un po’ di aceto.|Un peu de vinaigre.
l’acqua|l’eau|Un bicchiere d’acqua.|Un verre d’eau.
l’aglio|l’ail|Un po’ d’aglio nella salsa.|Un peu d’ail dans la sauce.
il basilico|le basilic|Basilico fresco.|Du basilic frais.
la birra|la bière|Una birra fredda.|Une bière fraîche.
il biscotto|le biscuit|Un biscotto al cioccolato.|Un biscuit au chocolat.
la bistecca|le steak|Una bistecca al sangue.|Un steak saignant.
il brodo|le bouillon|Un brodo caldo.|Un bouillon chaud.
la bruschetta|la bruschetta|Una bruschetta al pomodoro.|Une bruschetta à la tomate.
il burro|le beurre|Burro e marmellata.|Du beurre et de la confiture.
il caffè|le café|Un caffè, per favore.|Un café, s’il vous plaît.
il cappuccino|le cappuccino|Un cappuccino, per favore.|Un cappuccino, s’il vous plaît.
la carne|la viande|Non mangio carne.|Je ne mange pas de viande.
la carne macinata|la viande hachée|Compro la carne macinata.|J’achète de la viande hachée.
la cena|le dîner|La cena è pronta.|Le dîner est prêt.
il cioccolato|le chocolat|Mi piace il cioccolato.|J’aime le chocolat.
la cipolla|l’oignon|Taglio la cipolla.|Je coupe l’oignon.
il conto|l’addition|Il conto, per favore.|L’addition, s’il vous plaît.
il cornetto|le croissant|Cappuccino e cornetto.|Un cappuccino et un croissant.
il dolce|le dessert|Prendo un dolce.|Je prends un dessert.
la farina|la farine|Duecento grammi di farina.|Deux cents grammes de farine.
la focaccia|la focaccia|La focaccia è ancora calda.|La focaccia est encore chaude.
il formaggio|le fromage|Mi piace il formaggio.|J’aime le fromage.
la frutta|les fruits|Mangio molta frutta.|Je mange beaucoup de fruits.
i frutti di mare|les fruits de mer|Spaghetti ai frutti di mare.|Des spaghettis aux fruits de mer.
il gelato|la glace|Un gelato al limone.|Une glace au citron.
l’insalata|la salade|Mangio un’insalata.|Je mange une salade.
la lasagna|la lasagne|Le lasagne della nonna.|Les lasagnes de grand-mère.
il latte|le lait|Bevo il latte.|Je bois du lait.
la marmellata|la confiture|Pane e marmellata.|Du pain et de la confiture.
la mela|la pomme|Mangio una mela.|Je mange une pomme.
la merenda|le goûter|Pane e cioccolato per merenda.|Du pain et du chocolat pour le goûter.
il miele|le miel|Miele nel tè.|Du miel dans le thé.
la mozzarella|la mozzarella|Pizza con mozzarella.|Pizza à la mozzarella.
l’olio|l’huile|Olio d’oliva.|De l’huile d’olive.
l’oliva|l’olive|Olive verdi e nere.|Des olives vertes et noires.
il pane|le pain|Vorrei del pane.|Je voudrais du pain.
il panino|le sandwich, le petit pain|Mangio un panino.|Je mange un sandwich.
la panna|la crème|Fragole con panna.|Des fraises à la crème.
il parmigiano|le parmesan|Un po’ di parmigiano sulla pasta.|Un peu de parmesan sur les pâtes.
la pasta|les pâtes, la pâte|La pasta è pronta.|Les pâtes sont prêtes.
la patata|la pomme de terre|Patate al forno.|Des pommes de terre au four.
il pepe|le poivre|Sale e pepe.|Du sel et du poivre.
il pesce|le poisson|Il pesce è fresco.|Le poisson est frais.
la pizza|la pizza|La pizza è calda.|La pizza est chaude.
il pollo|le poulet|Pollo arrosto.|Du poulet rôti.
il pomodoro|la tomate|Compro un pomodoro.|J’achète une tomate.
il pranzo|le déjeuner|Il pranzo è all’una.|Le déjeuner est à une heure.
il prosciutto|le jambon|Un panino con prosciutto.|Un sandwich au jambon.
il riso|le riz|Mangio il riso.|Je mange du riz.
il risotto|le risotto|Un risotto ai funghi.|Un risotto aux champignons.
il salame|le saucisson|Un panino col salame.|Un sandwich au saucisson.
il sale|le sel|Passami il sale.|Passe-moi le sel.
la salsa|la sauce|La salsa è piccante.|La sauce est piquante.
la salsiccia|la saucisse|Salsiccia alla griglia.|Saucisse grillée.
la spremuta|le jus pressé|Una spremuta d’arancia.|Un jus d’orange pressé.
il succo|le jus|Un succo d’arancia.|Un jus d’orange.
il sugo|la sauce (tomate)|Il sugo cuoce piano.|La sauce mijote doucement.
il tè|le thé|Bevo un tè caldo.|Je bois un thé chaud.
il tonno|le thon|Insalata con tonno.|Salade au thon.
la torta|le gâteau, la tarte|La torta è deliziosa.|Le gâteau est délicieux.
l’uovo|l’œuf|Un uovo sodo.|Un œuf dur.
la verdura|les légumes|Mangio la verdura.|Je mange des légumes.
il vino|le vin|Un bicchiere di vino.|Un verre de vin.
lo yogurt|le yaourt|Uno yogurt alla fragola.|Un yaourt à la fraise.
lo zucchero|le sucre|Prendo il caffè senza zucchero.|Je prends le café sans sucre.
la zuppa|la soupe|La zuppa è calda.|La soupe est chaude.
#citta|Ville|building|0
a destra|à droite|Gira a destra.|Tourne à droite.
l’abitante|l’habitant|La città ha un milione di abitanti.|La ville compte un million d’habitants.
l’angolo|le coin|Il bar è all’angolo.|Le café est au coin de la rue.
attraversare|traverser|Attraversa la strada con attenzione.|Traverse la rue prudemment.
la banca|la banque|La banca è chiusa.|La banque est fermée.
il bar|le bar, le café|Prendiamo un caffè al bar.|Prenons un café au bar.
la biblioteca|la bibliothèque|La biblioteca è silenziosa.|La bibliothèque est silencieuse.
il cartello|le panneau|Leggi il cartello.|Lis le panneau.
il castello|le château|Visitiamo il castello.|Nous visitons le château.
il centro|le centre|Il centro è bello.|Le centre est beau.
il centro commerciale|le centre commercial|Il centro commerciale apre alle nove.|Le centre commercial ouvre à neuf heures.
la chiesa|l’église|La chiesa è antica.|L’église est ancienne.
il cimitero|le cimetière|Il cimitero è fuori città.|Le cimetière est en dehors de la ville.
la città|la ville|Roma è una città bellissima.|Rome est une très belle ville.
il comune|la commune, la mairie|Vado in comune per un documento.|Je vais à la mairie pour un document.
il distributore|la station-service|Il distributore è aperto.|La station-service est ouverte.
dritto|tout droit|Vai dritto.|Va tout droit.
il duomo|la cathédrale|Il duomo di Milano.|La cathédrale de Milan.
l’edicola|le kiosque à journaux|Compro il giornale all’edicola.|J’achète le journal au kiosque.
la fontana|la fontaine|La fontana è antica.|La fontaine est ancienne.
la gelateria|le glacier|Andiamo in gelateria.|Allons chez le glacier.
il grattacielo|le gratte-ciel|Un grattacielo altissimo.|Un très haut gratte-ciel.
l’incrocio|le carrefour|Gira all’incrocio.|Tourne au carrefour.
il lampione|le réverbère|Il lampione è spento.|Le réverbère est éteint.
la lavanderia|la laverie, le pressing|La lavanderia è qui vicino.|La laverie est tout près.
la libreria|la librairie|La libreria è chiusa.|La librairie est fermée.
la macelleria|la boucherie|Compro la carne in macelleria.|J’achète la viande à la boucherie.
il marciapiede|le trottoir|Cammino sul marciapiede.|Je marche sur le trottoir.
il mercato|le marché|Vado al mercato.|Je vais au marché.
la metropolitana|le métro|Prendo la metropolitana.|Je prends le métro.
il monumento|le monument|Il monumento è antichissimo.|Le monument est très ancien.
il municipio|la mairie|Il municipio è in piazza.|La mairie est sur la place.
il negozio|le magasin|Il negozio è chiuso.|Le magasin est fermé.
l’ospedale|l’hôpital|L’ospedale è vicino.|L’hôpital est proche.
il palazzo|l’immeuble, le palais|Un palazzo storico.|Un bâtiment historique.
la panchina|le banc|Mi siedo su una panchina.|Je m’assois sur un banc.
la panetteria|la boulangerie|La panetteria apre alle sette.|La boulangerie ouvre à sept heures.
il parcheggio|le parking|Il parcheggio è pieno.|Le parking est plein.
il parco|le parc|Corro nel parco.|Je cours dans le parc.
la pasticceria|la pâtisserie|Compro una torta in pasticceria.|J’achète un gâteau à la pâtisserie.
la periferia|la banlieue|Abito in periferia.|J’habite en banlieue.
la piazza|la place|Ci vediamo in piazza.|On se retrouve sur la place.
la polizia|la police|Chiama la polizia !|Appelle la police !
il ponte|le pont|Attraversa il ponte.|Traverse le pont.
la posta|la poste|Vado alla posta.|Je vais à la poste.
il quartiere|le quartier|Il quartiere è tranquillo.|Le quartier est tranquille.
il ristorante|le restaurant|Il ristorante è pieno.|Le restaurant est plein.
il rumore|le bruit|In città c’è troppo rumore.|En ville, il y a trop de bruit.
la scuola|l’école|La scuola inizia alle otto.|L’école commence à huit heures.
lo stadio|le stade|Lo stadio è pieno.|Le stade est plein.
la strada|la rue|La strada è lunga.|La rue est longue.
il tabaccaio|le bureau de tabac|Compro i francobolli dal tabaccaio.|J’achète des timbres au bureau de tabac.
la torre|la tour|La torre è alta cento metri.|La tour fait cent mètres de haut.
il traffico|la circulation|C’è molto traffico.|Il y a beaucoup de circulation.
il viale|l’avenue, le boulevard|Passeggiamo lungo il viale.|Nous nous promenons le long de l’avenue.
il vicolo|la ruelle|Un vicolo stretto.|Une ruelle étroite.
la zona pedonale|la zone piétonne|Il centro è zona pedonale.|Le centre est une zone piétonne.
#famiglia|Famille|users|0
l’adolescente|l’adolescent|Mio figlio è un adolescente.|Mon fils est un adolescent.
l’amico|l’ami|Un amico mi aspetta.|Un ami m’attend.
l’anziano|la personne âgée|Aiuto un anziano ad attraversare la strada.|J’aide une personne âgée à traverser la rue.
assomigliare|ressembler|Assomigli a tua madre.|Tu ressembles à ta mère.
il bambino|l’enfant, le petit garçon|I bambini giocano.|Les enfants jouent.
il bisnonno|l’arrière-grand-père|Il mio bisnonno era contadino.|Mon arrière-grand-père était paysan.
la cognata|la belle-sœur|Mia cognata è simpatica.|Ma belle-sœur est sympathique.
il cognato|le beau-frère|Mio cognato è medico.|Mon beau-frère est médecin.
la compagna|la compagne|La sua compagna è medico.|Sa compagne est médecin.
il compagno|le compagnon|Il mio compagno cucina bene.|Mon compagnon cuisine bien.
crescere|grandir|I bambini crescono in fretta.|Les enfants grandissent vite.
la cugina|la cousine|Mia cugina studia a Roma.|Ma cousine étudie à Rome.
il cugino|le cousin|Mio cugino ha dieci anni.|Mon cousin a dix ans.
il divorzio|le divorce|Hanno chiesto il divorzio.|Ils ont demandé le divorce.
la famiglia|la famille|La mia famiglia è grande.|Ma famille est grande.
la fidanzata|la petite amie, la fiancée|La mia fidanzata lavora a Milano.|Ma petite amie travaille à Milan.
il fidanzato|le petit ami, le fiancé|Il mio fidanzato è francese.|Mon petit ami est français.
la figlia|la fille (enfant)|Mia figlia ha tre anni.|Ma fille a trois ans.
il figlio|le fils|Suo figlio ha sei anni.|Son fils a six ans.
il figlio unico|le fils unique|Sono figlio unico.|Je suis fils unique.
il fratello|le frère|Ho un fratello.|J’ai un frère.
il gemello|le jumeau|Ha un fratello gemello.|Il a un frère jumeau.
il genero|le gendre|Il genero è gentile.|Le gendre est gentil.
il genitore|le parent (le père ou la mère)|I miei genitori sono a casa.|Mes parents sont à la maison.
la madre|la mère|Mia madre cucina bene.|Ma mère cuisine bien.
la mamma|la maman|La mamma prepara la cena.|Maman prépare le dîner.
il marito|le mari|Mio marito è italiano.|Mon mari est italien.
la moglie|l’épouse, la femme|Mia moglie lavora qui.|Ma femme travaille ici.
la nascita|la naissance|La nascita di mio figlio è stata una gioia.|La naissance de mon fils a été une joie.
il neonato|le nouveau-né|Il neonato dorme.|Le nouveau-né dort.
il nipote|le neveu, le petit-fils|Mio nipote studia.|Mon neveu étudie.
la nipote|la nièce, la petite-fille|Mia nipote abita a Napoli.|Ma nièce habite à Naples.
la nonna|la grand-mère|La nonna fa la pasta.|La grand-mère fait les pâtes.
il nonno|le grand-père|Il nonno racconta storie.|Le grand-père raconte des histoires.
la nuora|la belle-fille|La nuora vive con noi.|La belle-fille vit avec nous.
il padre|le père|Mio padre lavora molto.|Mon père travaille beaucoup.
il papà|le papa|Il papà legge il giornale.|Papa lit le journal.
il parente|le parent (famille)|Un parente viene a trovarci.|Un parent vient nous voir.
la ragazza|la fille|La ragazza sorride.|La fille sourit.
il ragazzo|le garçon|Il ragazzo corre.|Le garçon court.
la sorella|la sœur|Mia sorella è simpatica.|Ma sœur est sympathique.
sposarsi|se marier|Si sposano a maggio.|Ils se marient en mai.
la suocera|la belle-mère|Mia suocera abita vicino a noi.|Ma belle-mère habite près de chez nous.
il suocero|le beau-père|Mio suocero è pensionato.|Mon beau-père est retraité.
la vedova|la veuve|La vedova vive da sola.|La veuve vit seule.
il vicino|le voisin|Il vicino è gentile.|Le voisin est gentil.
la zia|la tante|Mia zia abita a Torino.|Ma tante habite à Turin.
lo zio|l’oncle|Lo zio abita a Milano.|L’oncle habite à Milan.
#lavoro|Travail|briefcase|0
l’agenda|l’agenda|Segno nell’agenda.|Je note dans l’agenda.
assumere|embaucher|Vogliono assumere due persone.|Ils veulent embaucher deux personnes.
l’assunzione|l’embauche|L’assunzione è a settembre.|L’embauche est en septembre.
l’azienda|l’entreprise|L’azienda assume.|L’entreprise recrute.
il cantiere|le chantier|Il cantiere è aperto.|Le chantier est ouvert.
il capo|le chef|Il capo è in viaggio.|Le chef est en voyage.
la carriera|la carrière|Ha una bella carriera.|Il a une belle carrière.
il cliente|le client|Il cliente è arrivato.|Le client est arrivé.
il collega|le collègue|Il mio collega è gentile.|Mon collègue est gentil.
il colloquio|l’entretien|Ho un colloquio domani.|J’ai un entretien demain.
il computer|l’ordinateur|Il computer è lento.|L’ordinateur est lent.
il contratto|le contrat|Firmo il contratto.|Je signe le contrat.
il curriculum|le CV|Invio il curriculum.|J’envoie mon CV.
il datore di lavoro|l’employeur|Il datore di lavoro paga lo stipendio.|L’employeur verse le salaire.
dimettersi|démissionner|Ho deciso di dimettermi.|J’ai décidé de démissionner.
il dipendente|l’employé (salarié)|Il dipendente è puntuale.|L’employé est ponctuel.
il direttore|le directeur|Il direttore è in riunione.|Le directeur est en réunion.
il disoccupato|le chômeur|Mio cugino è disoccupato.|Mon cousin est au chômage.
la disoccupazione|le chômage|La disoccupazione è alta.|Le chômage est élevé.
la ditta|la société|La ditta è piccola.|La société est petite.
l’esperienza|l’expérience|Ho molta esperienza.|J’ai beaucoup d’expérience.
la fabbrica|l’usine|La fabbrica chiude.|L’usine ferme.
la fattura|la facture|Invio la fattura.|J’envoie la facture.
le ferie|les congés|Sono in ferie.|Je suis en congé.
il fornitore|le fournisseur|Il fornitore consegna domani.|Le fournisseur livre demain.
guadagnare|gagner de l’argent|Guadagno abbastanza.|Je gagne assez.
il guadagno|le gain, le bénéfice|Il guadagno è buono.|Le bénéfice est bon.
l’impiegato|l’employé|L’impiegato risponde.|L’employé répond.
il lavoro|le travail|Il lavoro è interessante.|Le travail est intéressant.
il lavoro a tempo pieno|le travail à temps plein|Cerco un lavoro a tempo pieno.|Je cherche un travail à temps plein.
il licenziamento|le licenciement|Un licenziamento improvviso.|Un licenciement soudain.
licenziare|licencier|L’azienda vuole licenziare dieci persone.|L’entreprise veut licencier dix personnes.
il magazzino|l’entrepôt|La merce è in magazzino.|La marchandise est à l’entrepôt.
la mansione|la tâche, la fonction|Ho molte mansioni.|J’ai beaucoup de tâches.
la merce|la marchandise|La merce arriva domani.|La marchandise arrive demain.
l’obiettivo|l’objectif|Abbiamo raggiunto l’obiettivo.|Nous avons atteint l’objectif.
l’orario di lavoro|les horaires de travail|L’orario di lavoro è flessibile.|Les horaires de travail sont flexibles.
la pausa|la pause|Facciamo una pausa.|Faisons une pause.
la pensione|la retraite, la pension|Vado in pensione.|Je pars à la retraite.
la presentazione|la présentation|Preparo una presentazione.|Je prépare une présentation.
il preventivo|le devis|Mi manda un preventivo ?|Vous m’envoyez un devis ?
il progetto|le projet|Il progetto è pronto.|Le projet est prêt.
la promozione|la promotion|Ho avuto una promozione.|J’ai eu une promotion.
il responsabile|le responsable|Parlo con il responsabile.|Je parle avec le responsable.
la riunione|la réunion|La riunione inizia alle nove.|La réunion commence à neuf heures.
la scadenza|l’échéance|La scadenza è venerdì.|L’échéance est vendredi.
lo sciopero|la grève|C’è uno sciopero.|Il y a une grève.
la sede|le siège|La sede è a Milano.|Le siège est à Milan.
il sindacato|le syndicat|Il sindacato organizza uno sciopero.|Le syndicat organise une grève.
il socio|l’associé|Il mio socio è in ferie.|Mon associé est en congé.
lo stagista|le stagiaire|Lo stagista impara in fretta.|Le stagiaire apprend vite.
lo stipendio|le salaire|Lo stipendio arriva domani.|Le salaire arrive demain.
lo straordinario|les heures supplémentaires|Faccio gli straordinari.|Je fais des heures supplémentaires.
il successo|le succès|Il progetto è un successo.|Le projet est un succès.
la telefonata|l’appel téléphonique|Devo fare una telefonata.|Je dois passer un coup de fil.
il tirocinio|le stage|Faccio un tirocinio.|Je fais un stage.
la trasferta|le déplacement professionnel|Sono in trasferta a Roma.|Je suis en déplacement à Rome.
il turno|le tour de service|Ho il turno di notte.|Je suis de service de nuit.
l’ufficio|le bureau|Sono in ufficio.|Je suis au bureau.
lavorare|travailler|Lavoro da casa.|Je travaille de chez moi.
#corpo|Corps et santé|heart|0
l’anca|la hanche|Ho male all’anca.|J’ai mal à la hanche.
i baffi|la moustache|Mio nonno ha i baffi.|Mon grand-père a une moustache.
la barba|la barbe|Ha la barba lunga.|Il a la barbe longue.
il battito|le battement|Il battito del cuore è regolare.|Le battement du cœur est régulier.
la bocca|la bouche|Apri la bocca.|Ouvre la bouche.
il braccio|le bras|Mi fa male il braccio.|Mon bras me fait mal.
il capello|le cheveu|Ha i capelli lunghi.|Il a les cheveux longs.
la caviglia|la cheville|Mi sono slogato la caviglia.|Je me suis foulé la cheville.
il cervello|le cerveau|Il cervello lavora sempre.|Le cerveau travaille toujours.
la cicatrice|la cicatrice|Ha una cicatrice sul mento.|Il a une cicatrice au menton.
il ciglio|le cil|Ha le ciglia lunghe.|Elle a les cils longs.
il collo|le cou|Ho il collo rigido.|J’ai le cou raide.
il corpo|le corps|Il corpo umano è complesso.|Le corps humain est complexe.
la coscia|la cuisse|Ho un livido sulla coscia.|J’ai un bleu sur la cuisse.
il cuore|le cœur|Il cuore batte forte.|Le cœur bat fort.
il dente|la dent|Mi fa male un dente.|J’ai mal à une dent.
il dito|le doigt|Ho un dito rotto.|J’ai un doigt cassé.
il dito del piede|l’orteil|Ho sbattuto il dito del piede.|Je me suis cogné l’orteil.
la faccia|le visage, la figure|Lavati la faccia.|Lave-toi le visage.
la farmacia|la pharmacie|La farmacia è aperta.|La pharmacie est ouverte.
la febbre|la fièvre|Ho la febbre.|J’ai de la fièvre.
il fegato|le foie|Il fegato è un organo importante.|Le foie est un organe important.
la ferita|la blessure|La ferita guarisce.|La blessure guérit.
il fianco|le flanc, le côté|Dormo su un fianco.|Je dors sur le côté.
la fronte|le front|Ho la fronte calda.|J’ai le front chaud.
la gamba|la jambe|Mi fa male la gamba.|J’ai mal à la jambe.
il ginocchio|le genou|Ho male al ginocchio.|J’ai mal au genou.
la gola|la gorge|Ho mal di gola.|J’ai mal à la gorge.
il gomito|le coude|Mi fa male il gomito.|J’ai mal au coude.
la guancia|la joue|Ha le guance rosse.|Il a les joues rouges.
l’intestino|l’intestin|L’intestino digerisce il cibo.|L’intestin digère les aliments.
il labbro|la lèvre|Ho le labbra secche.|J’ai les lèvres sèches.
la lacrima|la larme|Una lacrima di gioia.|Une larme de joie.
la lingua|la langue|Mi sono morso la lingua.|Je me suis mordu la langue.
il livido|le bleu, l’hématome|Ho un livido sul braccio.|J’ai un bleu sur le bras.
la mano|la main|Lavati le mani !|Lave-toi les mains !
il medico|le médecin|Chiamo il medico.|J’appelle le médecin.
il mento|le menton|Ha il mento appuntito.|Il a le menton pointu.
il muscolo|le muscle|Ho un muscolo contratto.|J’ai un muscle contracté.
il naso|le nez|Ho il naso chiuso.|J’ai le nez bouché.
la nuca|la nuque|Ho un dolore alla nuca.|J’ai une douleur à la nuque.
l’occhio|l’œil|Mi fa male l’occhio.|J’ai mal à l’œil.
l’orecchio|l’oreille|Mi fa male l’orecchio.|J’ai mal à l’oreille.
l’osso|l’os|Mi sono rotto un osso.|Je me suis cassé un os.
il palmo|la paume|Il palmo della mano.|La paume de la main.
la pancia|le ventre|Ho mal di pancia.|J’ai mal au ventre.
la pelle|la peau|Ho la pelle secca.|J’ai la peau sèche.
il petto|la poitrine|Ho un dolore al petto.|J’ai une douleur à la poitrine.
il piede|le pied|Ho male al piede.|J’ai mal au pied.
il pollice|le pouce|Alzo il pollice.|Je lève le pouce.
il polmone|le poumon|Respiro con i polmoni.|Je respire avec les poumons.
il polso|le poignet|Ho il polso gonfio.|J’ai le poignet gonflé.
il pugno|le poing|Chiudo il pugno.|Je serre le poing.
il rene|le rein|Ho male ai reni.|J’ai mal aux reins.
respirare|respirer|Respira profondamente.|Respire profondément.
la ruga|la ride|Ho una ruga sulla fronte.|J’ai une ride sur le front.
il sangue|le sang|Vedo del sangue.|Je vois du sang.
lo scheletro|le squelette|Lo scheletro ha più di duecento ossa.|Le squelette compte plus de deux cents os.
la schiena|le dos|Mi fa male la schiena.|J’ai mal au dos.
il sopracciglio|le sourcil|Ha un sopracciglio alzato.|Il a un sourcil levé.
il sorriso|le sourire|Ha un bel sorriso.|Il a un beau sourire.
la spalla|l’épaule|Mi fa male la spalla.|J’ai mal à l’épaule.
lo stomaco|l’estomac|Ho mal di stomaco.|J’ai mal à l’estomac.
il sudore|la sueur|Sono pieno di sudore.|Je suis en sueur.
il tallone|le talon|Mi fa male il tallone.|J’ai mal au talon.
la testa|la tête|Ho mal di testa.|J’ai mal à la tête.
l’unghia|l’ongle|Mi taglio le unghie.|Je me coupe les ongles.
la vena|la veine|Una vena blu.|Une veine bleue.
il viso|le visage|Lavo il viso.|Je me lave le visage.
la voce|la voix|Ha una bella voce.|Il a une belle voix.
#vestiti|Vêtements|shirt|0
l’anello|la bague|Un anello d’oro.|Une bague en or.
il berretto|le bonnet|Metti il berretto, fa freddo.|Mets ton bonnet, il fait froid.
la borsetta|le sac à main|La borsetta è di pelle.|Le sac à main est en cuir.
il bottone|le bouton|Manca un bottone.|Il manque un bouton.
il braccialetto|le bracelet|Un braccialetto d’argento.|Un bracelet en argent.
il calzino|la chaussette|Cerco i calzini.|Je cherche mes chaussettes.
il camerino|la cabine d’essayage|Posso provarlo nel camerino ?|Je peux l’essayer en cabine ?
la camicia|la chemise|Porto una camicia bianca.|Je porte une chemise blanche.
la canottiera|le débardeur|Porto una canottiera bianca.|Je porte un débardeur blanc.
il cappello|le chapeau|Un cappello di paglia.|Un chapeau de paille.
il cappotto|le manteau|Fa freddo : metti il cappotto.|Il fait froid : mets ton manteau.
il cappuccio|la capuche|Una felpa con il cappuccio.|Un sweat à capuche.
la cerniera|la fermeture éclair|La cerniera è rotta.|La fermeture éclair est cassée.
la ciabatta|la pantoufle, la tong|In casa porto le ciabatte.|À la maison, je porte des pantoufles.
la cintura|la ceinture|La cintura è nera.|La ceinture est noire.
la collana|le collier|Una collana di perle.|Un collier de perles.
il colletto|le col|Il colletto della camicia.|Le col de la chemise.
il costume da bagno|le maillot de bain|Ho il costume da bagno.|J’ai mon maillot de bain.
il cotone|le coton|Una maglietta di cotone.|Un t-shirt en coton.
la cravatta|la cravate|Una cravatta blu.|Une cravate bleue.
la divisa|l’uniforme|L’infermiere porta la divisa.|L’infirmier porte l’uniforme.
la felpa|le sweat|Metto la felpa.|Je mets le sweat.
la giacca|la veste|Prendo la giacca.|Je prends la veste.
il gilet|le gilet|Un gilet di lana.|Un gilet en laine.
il giubbotto|le blouson|Il giubbotto è pesante.|Le blouson est lourd.
la gonna|la jupe|Questa gonna è bella.|Cette jupe est belle.
il guanto|le gant|Non trovo i guanti.|Je ne trouve pas mes gants.
l’impermeabile|l’imperméable|Prendi l’impermeabile.|Prends l’imperméable.
i jeans|le jean|Metto i jeans.|Je mets mon jean.
la lana|la laine|Un maglione di lana.|Un pull en laine.
la maglietta|le t-shirt|Porto una maglietta blu.|Je porte un t-shirt bleu.
il maglione|le pull|Il maglione è caldo.|Le pull est chaud.
la manica|la manche|Una manica lunga.|Une manche longue.
la moda|la mode|Mi piace la moda italiana.|J’aime la mode italienne.
le mutande|le slip, la culotte|Metto le mutande nel cassetto.|Je range les sous-vêtements dans le tiroir.
gli occhiali|les lunettes|Cerco gli occhiali.|Je cherche mes lunettes.
l’ombrello|le parapluie|Prendi l’ombrello !|Prends le parapluie !
l’orecchino|la boucle d’oreille|Porta gli orecchini d’oro.|Elle porte des boucles d’oreilles en or.
l’orologio|la montre|Guardo l’orologio.|Je regarde la montre.
i pantaloni|le pantalon|I pantaloni sono nuovi.|Le pantalon est neuf.
il pigiama|le pyjama|Metto il pigiama.|Je mets mon pyjama.
il reggiseno|le soutien-gorge|Compro un reggiseno.|J’achète un soutien-gorge.
il sandalo|la sandale|Porto i sandali.|Je porte des sandales.
la scarpa|la chaussure|Le scarpe sono comode.|Les chaussures sont confortables.
la scarpa da ginnastica|la basket (chaussure de sport)|Corro con le scarpe da ginnastica.|Je cours avec mes baskets.
la sciarpa|l’écharpe|Metti la sciarpa.|Mets ton écharpe.
la seta|la soie|Una sciarpa di seta.|Une écharpe en soie.
spogliarsi|se déshabiller|Mi spoglio e vado a letto.|Je me déshabille et je vais au lit.
stirare|repasser|Stiro la camicia.|Je repasse la chemise.
lo stivale|la botte|Stivali di pelle.|Des bottes en cuir.
il tacco|le talon (chaussure)|Scarpe con il tacco alto.|Des chaussures à talon haut.
la tasca|la poche|Ho le chiavi in tasca.|J’ai les clés dans la poche.
il tessuto|le tissu|Un tessuto morbido.|Un tissu doux.
la tuta|le survêtement|Corro in tuta.|Je cours en survêtement.
vestirsi|s’habiller|Mi vesto in fretta.|Je m’habille vite.
il vestito|la robe|Un vestito rosso.|Une robe rouge.
#meteo|Météo|cloud|0
l’afa|la chaleur étouffante|Oggi c’è un’afa terribile.|Aujourd’hui, il fait une chaleur étouffante.
l’alba|l’aube|L’alba è bellissima.|L’aube est magnifique.
l’alluvione|l’inondation|L’alluvione ha distrutto il ponte.|L’inondation a détruit le pont.
l’arcobaleno|l’arc-en-ciel|Guarda l’arcobaleno !|Regarde l’arc-en-ciel !
il bollettino meteo|le bulletin météo|Ascolto il bollettino meteo.|J’écoute le bulletin météo.
la brezza|la brise|Una brezza leggera.|Une brise légère.
il caldo|la chaleur|Fa caldo in estate.|Il fait chaud en été.
il calore|la chaleur|Il calore del sole.|La chaleur du soleil.
il cielo|le ciel|Il cielo è sereno.|Le ciel est dégagé.
il clima|le climat|Il clima è mite.|Le climat est doux.
il fango|la boue|Le scarpe sono piene di fango.|Les chaussures sont pleines de boue.
la foschia|la brume|C’è foschia al mattino.|Il y a de la brume le matin.
il freddo|le froid|Ho freddo.|J’ai froid.
il fresco|la fraîcheur|La sera c’è un po’ di fresco.|Le soir, il fait un peu frais.
il fulmine|l’éclair|Un fulmine illumina il cielo.|Un éclair illumine le ciel.
il gelo|le gel|Il gelo è arrivato.|Le gel est arrivé.
il ghiaccio|la glace|Il ghiaccio si scioglie.|La glace fond.
la goccia|la goutte|Cade qualche goccia.|Il tombe quelques gouttes.
il grado|le degré|Oggi ci sono trenta gradi.|Aujourd’hui, il fait trente degrés.
la grandine|la grêle|Cade la grandine.|La grêle tombe.
il mare|la mer|Il mare è calmo.|La mer est calme.
la nebbia|le brouillard|C’è molta nebbia.|Il y a beaucoup de brouillard.
la neve|la neige|In montagna c’è la neve.|Il y a de la neige à la montagne.
nevicare|neiger|Nevica da ieri.|Il neige depuis hier.
la nuvola|le nuage|Una nuvola nera.|Un nuage noir.
l’ombra|l’ombre|Mi siedo all’ombra.|Je m’assois à l’ombre.
la pioggia|la pluie|La pioggia non smette.|La pluie ne s’arrête pas.
piovere|pleuvoir|Piove tutto il giorno.|Il pleut toute la journée.
la pozzanghera|la flaque|Salto nella pozzanghera.|Je saute dans la flaque.
la previsione|la prévision|Guardo le previsioni.|Je regarde les prévisions.
la raffica di vento|la rafale de vent|Una raffica di vento forte.|Une forte rafale de vent.
rinfrescare|se rafraîchir|Stasera rinfresca.|Ce soir, ça se rafraîchit.
sciogliersi|fondre|La neve si scioglie.|La neige fond.
la siccità|la sécheresse|La siccità dura da mesi.|La sécheresse dure depuis des mois.
il sole|le soleil|C’è il sole.|Il y a du soleil.
la stagione|la saison|La stagione calda.|La saison chaude.
la temperatura|la température|La temperatura sale.|La température monte.
la tempesta|la tempête|C’è una tempesta.|Il y a une tempête.
il temporale|l’orage|Arriva un temporale.|Un orage arrive.
il termometro|le thermomètre|Il termometro segna zero gradi.|Le thermomètre indique zéro degré.
il terremoto|le tremblement de terre|C’è stato un terremoto.|Il y a eu un tremblement de terre.
il tramonto|le coucher de soleil|Il tramonto è rosso.|Le coucher de soleil est rouge.
il tuono|le tonnerre|Sento il tuono.|J’entends le tonnerre.
l’umidità|l’humidité|C’è molta umidità.|Il y a beaucoup d’humidité.
l’uragano|l’ouragan|Un uragano si avvicina.|Un ouragan approche.
la valanga|l’avalanche|Pericolo di valanghe.|Risque d’avalanches.
il vento|le vent|Oggi c’è molto vento.|Aujourd’hui, il y a beaucoup de vent.
#svago|Loisirs|palette|0
ballare|danser|Mi piace ballare.|J’aime danser.
la barzelletta|la blague|Racconto una barzelletta.|Je raconte une blague.
il calcio|le football|Giochiamo a calcio.|Nous jouons au football.
cantare|chanter|Canto sotto la doccia.|Je chante sous la douche.
la canzone|la chanson|Una canzone italiana.|Une chanson italienne.
la carta da gioco|la carte à jouer|Giochiamo a carte.|Nous jouons aux cartes.
la chitarra|la guitare|Suono la chitarra.|Je joue de la guitare.
il cinema|le cinéma|Andiamo al cinema.|Nous allons au cinéma.
il circo|le cirque|I bambini amano il circo.|Les enfants adorent le cirque.
il concerto|le concert|Il concerto è stasera.|Le concert est ce soir.
correre|courir|Corro ogni mattina.|Je cours chaque matin.
il cruciverba|les mots croisés|Faccio il cruciverba.|Je fais les mots croisés.
cucinare|cuisiner|Amo cucinare.|J’adore cuisiner.
dipingere|peindre|Mi piace dipingere.|J’aime peindre.
la discoteca|la discothèque|Sabato andiamo in discoteca.|Samedi, nous allons en boîte.
disegnare|dessiner|Disegno ogni sera.|Je dessine chaque soir.
il disegnatore|le dessinateur|Il disegnatore è bravo.|Le dessinateur est doué.
il disegno|le dessin|Un disegno bellissimo.|Un très beau dessin.
divertirsi|s’amuser|Ci divertiamo molto.|Nous nous amusons beaucoup.
la festa|la fête|Ci vediamo alla festa.|On se voit à la fête.
il film|le film|Guardiamo un film.|Nous regardons un film.
la foto|la photo|Scatto una foto.|Je prends une photo.
la fotografia|la photographie|La fotografia è la mia passione.|La photographie est ma passion.
il fumetto|la bande dessinée, la BD|Disegno un fumetto.|Je dessine une BD.
il giardinaggio|le jardinage|Il giardinaggio mi rilassa.|Le jardinage me détend.
giocare|jouer|I bambini giocano.|Les enfants jouent.
il gioco|le jeu|Un gioco di carte.|Un jeu de cartes.
il gioco da tavolo|le jeu de société|Giochiamo a un gioco da tavolo.|Nous jouons à un jeu de société.
la gita|l’excursion|Facciamo una gita.|Nous faisons une excursion.
la gomma|la gomme|Mi serve una gomma.|Il me faut une gomme.
l’hobby|le passe-temps|Il mio hobby è il disegno.|Mon passe-temps, c’est le dessin.
l’inchiostro|l’encre|L’inchiostro è nero.|L’encre est noire.
la lettura|la lecture|La lettura mi rilassa.|La lecture me détend.
il libro|le livre|Leggo un libro.|Je lis un livre.
la mostra|l’exposition|Visito una mostra.|Je visite une exposition.
la musica|la musique|Ascolto musica.|J’écoute de la musique.
nuotare|nager|Mi piace nuotare.|J’aime nager.
il parco divertimenti|le parc d’attractions|Andiamo al parco divertimenti.|Nous allons au parc d’attractions.
la partita|le match, la partie|La partita è domani.|Le match est demain.
la passeggiata|la promenade|Facciamo una passeggiata.|Faisons une promenade.
il personaggio|le personnage|Il personaggio è simpatico.|Le personnage est sympathique.
pescare|pêcher|Il nonno va a pescare.|Grand-père va pêcher.
il pianoforte|le piano|Mio fratello suona il pianoforte.|Mon frère joue du piano.
il picnic|le pique-nique|Facciamo un picnic al lago.|Nous faisons un pique-nique au lac.
la pittura|la peinture|Mi piace la pittura.|J’aime la peinture.
il puzzle|le puzzle|Un puzzle di mille pezzi.|Un puzzle de mille pièces.
il quadro|le tableau|Un quadro antico.|Un tableau ancien.
rilassarsi|se détendre|La domenica mi rilasso.|Le dimanche, je me détends.
il romanzo|le roman|Leggo un romanzo.|Je lis un roman.
gli scacchi|les échecs|Gioco a scacchi.|Je joue aux échecs.
la sceneggiatura|le scénario|Scrivo la sceneggiatura.|J’écris le scénario.
lo schizzo|l’esquisse|Faccio uno schizzo.|Je fais une esquisse.
sciare|skier|Mi piace sciare.|J’aime skier.
la serie|la série|Guardo una serie.|Je regarde une série.
lo spettacolo|le spectacle|Lo spettacolo inizia alle nove.|Le spectacle commence à neuf heures.
lo sport|le sport|Faccio sport.|Je fais du sport.
suonare|jouer (d’un instrument)|Suono il violino.|Je joue du violon.
la tavola|la planche (de BD), la table|Finisco la tavola.|Je termine la planche.
il teatro|le théâtre|Andiamo a teatro.|Nous allons au théâtre.
la tela|la toile|Dipingo su tela.|Je peins sur toile.
il tempo libero|le temps libre|Nel tempo libero leggo.|Pendant mon temps libre, je lis.
il videogioco|le jeu vidéo|Mio figlio gioca ai videogiochi.|Mon fils joue aux jeux vidéo.
la vignetta|la case (de BD), le dessin humoristique|Una vignetta divertente.|Une case amusante.
il violino|le violon|Il violino è difficile.|Le violon est difficile.
#tempo|Temps|clock|0
a volte|parfois|A volte vado a piedi.|Parfois, je vais à pied.
adesso|maintenant|Adesso parlo italiano.|Maintenant, je parle italien.
agosto|août|Ad agosto molti negozi sono chiusi.|En août, beaucoup de magasins sont fermés.
l’altro ieri|avant-hier|L’altro ieri ho lavorato.|Avant-hier, j’ai travaillé.
l’anno|l’année|Quest’anno imparo l’italiano.|Cette année, j’apprends l’italien.
aprile|avril|Il mio compleanno è ad aprile.|Mon anniversaire est en avril.
l’autunno|l’automne|In autunno piove.|En automne, il pleut.
il calendario|le calendrier|Guardo il calendario.|Je regarde le calendrier.
da tempo|depuis longtemps|Ti aspetto da tempo.|Je t’attends depuis longtemps.
la data|la date|Qual è la data di oggi ?|Quelle est la date d’aujourd’hui ?
il decennio|la décennie|Nell’ultimo decennio tutto è cambiato.|Au cours de la dernière décennie, tout a changé.
di recente|récemment|Ho cambiato lavoro di recente.|J’ai changé de travail récemment.
di solito|d’habitude|Di solito mi alzo alle sette.|D’habitude, je me lève à sept heures.
dicembre|décembre|Dicembre è il mese di Natale.|Décembre est le mois de Noël.
domani|demain|Domani lavoro.|Demain, je travaille.
domenica|dimanche|Domenica riposo.|Dimanche, je me repose.
dopo|après|Ci vediamo dopo.|On se voit après.
dopodomani|après-demain|Parto dopodomani.|Je pars après-demain.
ieri|hier|Ieri ero stanco.|Hier, j’étais fatigué.
l’estate|l’été|L’estate è calda.|L’été est chaud.
febbraio|février|Febbraio è corto.|Février est court.
finalmente|enfin|Finalmente è arrivato !|Enfin, il est arrivé !
il fine settimana|le week-end|Buon fine settimana !|Bon week-end !
il futuro|le futur, l’avenir|Penso al futuro.|Je pense à l’avenir.
gennaio|janvier|A gennaio fa freddo.|En janvier, il fait froid.
il giorno|le jour|Che giorno è oggi ?|Quel jour sommes-nous ?
giovedì|jeudi|Giovedì cucino.|Jeudi, je cuisine.
giugno|juin|La scuola finisce a giugno.|L’école se termine en juin.
l’inverno|l’hiver|L’inverno è freddo.|L’hiver est froid.
luglio|juillet|A luglio andiamo al mare.|En juillet, nous allons à la mer.
lunedì|lundi|Lunedì ho una riunione.|Lundi, j’ai une réunion.
maggio|mai|A maggio ci sono molti fiori.|En mai, il y a beaucoup de fleurs.
martedì|mardi|Martedì ho lezione.|Mardi, j’ai cours.
marzo|mars|A marzo arriva la primavera.|En mars, le printemps arrive.
la mattina|le matin|La mattina bevo il caffè.|Le matin, je bois du café.
mercoledì|mercredi|Mercoledì vado al mercato.|Mercredi, je vais au marché.
il mese|le mois|Il mese prossimo parto.|Le mois prochain, je pars.
la mezzanotte|minuit|Arrivo a mezzanotte.|J’arrive à minuit.
il mezzogiorno|midi|Pranziamo a mezzogiorno.|Nous déjeunons à midi.
la mezz’ora|la demi-heure|Il film inizia tra mezz’ora.|Le film commence dans une demi-heure.
il minuto|la minute|Un minuto, per favore.|Une minute, s’il vous plaît.
il momento|le moment|Un momento, per favore.|Un moment, s’il vous plaît.
in anticipo|en avance|Sono arrivato in anticipo.|Je suis arrivé en avance.
in ritardo|en retard|Scusa, sono in ritardo.|Désolé, je suis en retard.
la notte|la nuit|Di notte dormo.|La nuit, je dors.
novembre|novembre|A novembre cadono le foglie.|En novembre, les feuilles tombent.
oggi|aujourd’hui|Oggi studio italiano.|Aujourd’hui, j’étudie l’italien.
ogni giorno|chaque jour|Studio ogni giorno.|J’étudie chaque jour.
ogni tanto|de temps en temps|Ogni tanto vado al cinema.|De temps en temps, je vais au cinéma.
l’ora|l’heure|Che ora è ?|Quelle heure est-il ?
ottobre|octobre|Ottobre è piovoso.|Octobre est pluvieux.
il passato|le passé|Il passato è passato.|Le passé est le passé.
per sempre|pour toujours|Resterò qui per sempre.|Je resterai ici pour toujours.
poco fa|il y a peu, tout à l’heure|Ho chiamato poco fa.|J’ai appelé il y a peu.
il pomeriggio|l’après-midi|Nel pomeriggio studio.|L’après-midi, j’étudie.
prima|avant, d’abord|Prima mangio, poi studio.|D’abord je mange, ensuite j’étudie.
la primavera|le printemps|La primavera è bella.|Le printemps est beau.
il quarto d’ora|le quart d’heure|Aspetto da un quarto d’ora.|J’attends depuis un quart d’heure.
sabato|samedi|Sabato dormo fino a tardi.|Samedi, je dors tard.
il secolo|le siècle|Un secolo fa.|Il y a un siècle.
il secondo|la seconde|Aspetta un secondo.|Attends une seconde.
la sera|le soir|La sera leggo.|Le soir, je lis.
settembre|septembre|A settembre ricomincia la scuola.|En septembre, l’école reprend.
stamattina|ce matin|Stamattina piove.|Ce matin, il pleut.
stanotte|cette nuit|Stanotte ho dormito male.|Cette nuit, j’ai mal dormi.
stasera|ce soir|Stasera esco.|Ce soir, je sors.
subito|tout de suite|Vengo subito.|Je viens tout de suite.
tra poco|bientôt, dans peu de temps|Arrivo tra poco.|J’arrive bientôt.
venerdì|vendredi|Venerdì parto.|Vendredi, je pars.
la volta|la fois, le tour|Una volta alla settimana.|Une fois par semaine.
#spesa|Courses|cart|0
la banconota|le billet de banque|Una banconota da dieci euro.|Un billet de dix euros.
il barattolo|le pot, la boîte|Un barattolo di marmellata.|Un pot de confiture.
la borsa|le sac|Ho dimenticato la borsa.|J’ai oublié le sac.
la bottiglia|la bouteille|Una bottiglia d’acqua.|Une bouteille d’eau.
il carrello|le chariot|Prendo un carrello.|Je prends un chariot.
la carta di credito|la carte de crédit|Pago con la carta di credito.|Je paie par carte de crédit.
la cassa|la caisse|Pago alla cassa.|Je paie à la caisse.
la cassiera|la caissière|La cassiera è gentile.|La caissière est gentille.
il chilo|le kilo|Un chilo di mele, per favore.|Un kilo de pommes, s’il vous plaît.
il commesso|le vendeur|Chiedo al commesso.|Je demande au vendeur.
comprare|acheter|Voglio comprare un libro.|Je veux acheter un livre.
la confezione|l’emballage|La confezione è rovinata.|L’emballage est abîmé.
i contanti|l’argent liquide|Pago in contanti.|Je paie en espèces.
costare|coûter|Quanto costa ?|Combien ça coûte ?
l’etto|cent grammes|Due etti di prosciutto.|Deux cents grammes de jambon.
il fruttivendolo|le marchand de fruits et légumes|Compro le arance dal fruttivendolo.|J’achète les oranges chez le marchand de fruits et légumes.
la garanzia|la garantie|Il prodotto ha due anni di garanzia.|Le produit a deux ans de garantie.
gratis|gratuit, gratuitement|L’ingresso è gratis.|L’entrée est gratuite.
la lista|la liste|Ho la lista della spesa.|J’ai la liste de courses.
il litro|le litre|Un litro di latte.|Un litre de lait.
la marca|la marque|Che marca preferisci ?|Quelle marque préfères-tu ?
la moneta|la pièce de monnaie|Ho una moneta da due euro.|J’ai une pièce de deux euros.
l’offerta|l’offre, la promotion|C’è un’offerta speciale.|Il y a une offre spéciale.
il pacco|le paquet, le colis|Un pacco di pasta.|Un paquet de pâtes.
pagare|payer|Posso pagare qui ?|Je peux payer ici ?
il portafoglio|le portefeuille|Ho perso il portafoglio.|J’ai perdu mon portefeuille.
il prezzo|le prix|Qual è il prezzo ?|Quel est le prix ?
il prodotto|le produit|Un prodotto italiano.|Un produit italien.
la qualità|la qualité|La qualità è ottima.|La qualité est excellente.
il reparto|le rayon (secteur)|Il reparto frutta è a destra.|Le rayon fruits est à droite.
il resto|la monnaie|Tenga il resto.|Gardez la monnaie.
la ricevuta|le reçu|Vorrei la ricevuta.|Je voudrais le reçu.
il rimborso|le remboursement|Vorrei un rimborso.|Je voudrais un remboursement.
risparmiare|économiser|Voglio risparmiare.|Je veux économiser.
il sacchetto|le sachet, le sac|Serve un sacchetto ?|Il vous faut un sac ?
i saldi|les soldes|Sono iniziati i saldi.|Les soldes ont commencé.
lo scaffale|le rayon, l’étagère|Il latte è sullo scaffale in fondo.|Le lait est sur le rayon du fond.
la scatola|la boîte|Una scatola di biscotti.|Une boîte de biscuits.
scegliere|choisir|Non so cosa scegliere.|Je ne sais pas quoi choisir.
lo sconto|la réduction|C’è uno sconto.|Il y a une réduction.
lo scontrino|le ticket de caisse|Ecco lo scontrino.|Voici le ticket de caisse.
i soldi|l’argent|Non ho soldi.|Je n’ai pas d’argent.
spendere|dépenser|Spendo troppo.|Je dépense trop.
la spesa|les courses|Faccio la spesa il sabato.|Je fais les courses le samedi.
il supermercato|le supermarché|Vado al supermercato.|Je vais au supermarché.
la taglia|la taille|Che taglia porta ?|Quelle taille faites-vous ?
troppo caro|trop cher|È troppo caro.|C’est trop cher.
la vetrina|la vitrine|Guardo la vetrina.|Je regarde la vitrine.
#animali|Animaux|paw|0
l’agnello|l’agneau|L’agnello è piccolo.|L’agneau est petit.
l’anatra|le canard|L’anatra nuota.|Le canard nage.
l’ape|l’abeille|L’ape fa il miele.|L’abeille fait du miel.
l’aquila|l’aigle|L’aquila vola alto.|L’aigle vole haut.
l’asino|l’âne|L’asino è testardo.|L’âne est têtu.
la balena|la baleine|La balena è enorme.|La baleine est énorme.
il cammello|le chameau|Il cammello vive nel deserto.|Le chameau vit dans le désert.
il cane|le chien|Il cane abbaia.|Le chien aboie.
il canguro|le kangourou|Il canguro salta.|Le kangourou saute.
la capra|la chèvre|La capra mangia l’erba.|La chèvre mange l’herbe.
il cavallo|le cheval|Un cavallo bianco.|Un cheval blanc.
il cervo|le cerf|Un cervo nel bosco.|Un cerf dans la forêt.
il coccodrillo|le crocodile|Il coccodrillo è pericoloso.|Le crocodile est dangereux.
il coniglio|le lapin|Il coniglio è piccolo.|Le lapin est petit.
il criceto|le hamster|Il mio criceto dorme di giorno.|Mon hamster dort le jour.
il cucciolo|le chiot, le petit (animal)|Il cucciolo gioca con la palla.|Le chiot joue avec la balle.
il delfino|le dauphin|Il delfino nuota.|Le dauphin nage.
l’elefante|l’éléphant|L’elefante è enorme.|L’éléphant est énorme.
la farfalla|le papillon|Una farfalla gialla.|Un papillon jaune.
la formica|la fourmi|Le formiche lavorano insieme.|Les fourmis travaillent ensemble.
il gabbiano|la mouette|Un gabbiano vola sul porto.|Une mouette vole au-dessus du port.
la gallina|la poule|La gallina fa le uova.|La poule pond des œufs.
il gallo|le coq|Il gallo canta all’alba.|Le coq chante à l’aube.
il gatto|le chat|Il gatto dorme.|Le chat dort.
la giraffa|la girafe|La giraffa ha il collo lungo.|La girafe a un long cou.
il granchio|le crabe|Un granchio sulla spiaggia.|Un crabe sur la plage.
il gufo|le hibou|Il gufo esce di notte.|Le hibou sort la nuit.
il leone|le lion|Il leone è forte.|Le lion est fort.
la lucertola|le lézard|Una lucertola sul muro.|Un lézard sur le mur.
la lumaca|l’escargot|La lumaca è lenta.|L’escargot est lent.
il lupo|le loup|Il lupo vive nel bosco.|Le loup vit dans la forêt.
il maiale|le cochon|Il maiale è nella fattoria.|Le cochon est dans la ferme.
la medusa|la méduse|Attenzione alle meduse !|Attention aux méduses !
la mosca|la mouche|Una mosca nella stanza.|Une mouche dans la pièce.
la mucca|la vache|La mucca mangia l’erba.|La vache mange l’herbe.
l’orso|l’ours|L’orso dorme in inverno.|L’ours dort en hiver.
il pappagallo|le perroquet|Il pappagallo parla.|Le perroquet parle.
la pecora|le mouton|Una pecora nel prato.|Un mouton dans le pré.
il piccione|le pigeon|I piccioni in piazza.|Les pigeons sur la place.
il pinguino|le manchot|Il pinguino vive al Polo Sud.|Le manchot vit au pôle Sud.
il polpo|le poulpe|Il polpo ha otto tentacoli.|Le poulpe a huit tentacules.
il pulcino|le poussin|Un pulcino giallo.|Un poussin jaune.
il ragno|l’araignée|Un ragno sul muro.|Une araignée sur le mur.
la rana|la grenouille|La rana salta.|La grenouille saute.
il riccio|le hérisson|Un riccio in giardino.|Un hérisson dans le jardin.
la scimmia|le singe|La scimmia salta.|Le singe saute.
lo scoiattolo|l’écureuil|Lo scoiattolo salta.|L’écureuil saute.
il serpente|le serpent|Il serpente è lungo.|Le serpent est long.
lo squalo|le requin|Lo squalo è veloce.|Le requin est rapide.
la tartaruga|la tortue|La tartaruga è lenta.|La tortue est lente.
la tigre|le tigre|La tigre è feroce.|Le tigre est féroce.
il topo|la souris|Un topo in cucina.|Une souris dans la cuisine.
il toro|le taureau|Il toro è forte.|Le taureau est fort.
l’uccello|l’oiseau|L’uccello canta.|L’oiseau chante.
il verme|le ver|Un verme nella mela.|Un ver dans la pomme.
la vespa|la guêpe|Una vespa mi ha punto.|Une guêpe m’a piqué.
la volpe|le renard|La volpe è astuta.|Le renard est rusé.
la zanzara|le moustique|Una zanzara mi punge.|Un moustique me pique.
la zebra|le zèbre|La zebra ha le strisce.|Le zèbre a des rayures.
#numeri|Nombres|hash|0
cento|cent|Ci sono cento persone.|Il y a cent personnes.
centomila|cent mille|Centomila persone.|Cent mille personnes.
cinquanta|cinquante|Costa cinquanta euro.|Ça coûte cinquante euros.
cinque|cinq|Sono le cinque.|Il est cinq heures.
cinquecento|cinq cents|Cinquecento grammi.|Cinq cents grammes.
decimo|dixième|Il decimo anniversario.|Le dixième anniversaire.
undici|onze|Ho undici anni.|J’ai onze ans.
diciannove|dix-neuf|Diciannove giorni.|Dix-neuf jours.
diciassette|dix-sept|Diciassette euro.|Dix-sept euros.
diciotto|dix-huit|Diciotto anni.|Dix-huit ans.
dieci|dix|Dieci minuti.|Dix minutes.
diecimila|dix mille|Diecimila euro.|Dix mille euros.
dodici|douze|Sono le dodici.|Il est midi.
il doppio|le double|Costa il doppio.|Ça coûte le double.
la dozzina|la douzaine|Una dozzina di uova.|Une douzaine d’œufs.
due|deux|Ho due fratelli.|J’ai deux frères.
duecento|deux cents|Duecento grammi.|Deux cents grammes.
duemila|deux mille|Duemila abitanti.|Deux mille habitants.
la metà|la moitié|Mangio la metà.|Je mange la moitié.
il miliardo|le milliard|Un miliardo di persone.|Un milliard de personnes.
il milione|le million|Un milione di euro.|Un million d’euros.
mille|mille|Mille volte.|Mille fois.
nono|neuvième|Il nono mese.|Le neuvième mois.
novanta|quatre-vingt-dix|Novanta per cento.|Quatre-vingt-dix pour cent.
nove|neuf|Ho nove anni.|J’ai neuf ans.
novecento|neuf cents|Novecento persone.|Neuf cents personnes.
uno|un, une|Ho un fratello.|J’ai un frère.
ottanta|quatre-vingts|Ottanta persone.|Quatre-vingts personnes.
ottavo|huitième|L’ottavo posto.|La huitième place.
otto|huit|Siamo in otto.|Nous sommes huit.
ottocento|huit cents|Ottocento metri.|Huit cents mètres.
primo|premier|Il primo giorno.|Le premier jour.
quaranta|quarante|Ho quaranta anni.|J’ai quarante ans.
quarto|quatrième, quart|Un quarto d’ora.|Un quart d’heure.
quattordici|quatorze|Quattordici giorni.|Quatorze jours.
quattro|quatre|Ho quattro gatti.|J’ai quatre chats.
quattrocento|quatre cents|Quattrocento pagine.|Quatre cents pages.
quindici|quinze|Quindici minuti.|Quinze minutes.
quinto|cinquième|Il quinto capitolo.|Le cinquième chapitre.
secondo|deuxième, second|Il secondo piano.|Le deuxième étage.
sedici|seize|Ho sedici anni.|J’ai seize ans.
sei|six|Sono le sei.|Il est six heures.
seicento|six cents|Seicento grammi di pasta.|Six cents grammes de pâtes.
sessanta|soixante|Sessanta secondi.|Soixante secondes.
sesto|sixième|Il sesto piano.|Le sixième étage.
settanta|soixante-dix|Mia nonna ha settanta anni.|Ma grand-mère a soixante-dix ans.
sette|sept|Sette giorni.|Sept jours.
settecento|sept cents|Settecento euro al mese.|Sept cents euros par mois.
settimo|septième|Il settimo giorno.|Le septième jour.
terzo|troisième|Il terzo bicchiere.|Le troisième verre.
tre|trois|Siamo in tre.|Nous sommes trois.
trecento|trois cents|Trecento chilometri.|Trois cents kilomètres.
tredici|treize|Tredici persone.|Treize personnes.
trenta|trente|Costa trenta euro.|Ça coûte trente euros.
trentatré|trente-trois|Ho trentatré anni.|J’ai trente-trois ans.
trentuno|trente et un|Gennaio ha trentuno giorni.|Janvier a trente et un jours.
ultimo|dernier|L’ultimo giorno.|Le dernier jour.
venti|vingt|Ho venti anni.|J’ai vingt ans.
ventidue|vingt-deux|Ventidue gradi.|Vingt-deux degrés.
ventotto|vingt-huit|Febbraio ha ventotto giorni.|Février a vingt-huit jours.
ventuno|vingt et un|Ventuno candeline.|Vingt et une bougies.
zero|zéro|Ho zero euro.|J’ai zéro euro.
#colori|Couleurs|droplet|1
a pois|à pois|Una gonna a pois.|Une jupe à pois.
a quadri|à carreaux|Una camicia a quadri.|Une chemise à carreaux.
a righe|à rayures|Una maglietta a righe.|Un t-shirt à rayures.
arancione|orange|Un’arancia arancione.|Une orange orange.
argentato|argenté|Una macchina argentata.|Une voiture argentée.
avorio|ivoire|Un vestito avorio.|Une robe ivoire.
azzurro|bleu clair, azur|Il cielo è azzurro.|Le ciel est bleu.
beige|beige|Un cappotto beige.|Un manteau beige.
bianco|blanc|La neve è bianca.|La neige est blanche.
biondo|blond|Una ragazza bionda.|Une fille blonde.
blu|bleu|Il mare è blu.|La mer est bleue.
bordeaux|bordeaux|Una borsa bordeaux.|Un sac bordeaux.
castano|châtain|Ha i capelli castani.|Il a les cheveux châtains.
celeste|bleu ciel|Il cielo celeste.|Le ciel bleu clair.
chiaro|clair|Una camicia chiara.|Une chemise claire.
colorato|coloré|Una sciarpa colorata.|Une écharpe colorée.
il colore|la couleur|Qual è il tuo colore preferito ?|Quelle est ta couleur préférée ?
dorato|doré|Un anello dorato.|Une bague dorée.
fucsia|fuchsia|Un vestito fucsia.|Une robe fuchsia.
giallo|jaune|Un fiore giallo.|Une fleur jaune.
grigio|gris|Il cielo è grigio.|Le ciel est gris.
lilla|lilas|Fiori lilla.|Des fleurs lilas.
marrone|marron|Scarpe marroni.|Des chaussures marron.
nero|noir|Un gatto nero.|Un chat noir.
nocciola|noisette|Ha gli occhi nocciola.|Il a les yeux noisette.
ocra|ocre|Una parete ocra.|Un mur ocre.
pallido|pâle|Un azzurro pallido.|Un bleu pâle.
rosa|rose|Una camicia rosa.|Une chemise rose.
rosso|rouge|Una macchina rossa.|Une voiture rouge.
scuro|foncé, sombre|Un blu scuro.|Un bleu foncé.
la sfumatura|la nuance|Una sfumatura di verde.|Une nuance de vert.
la tinta|la teinte|Scelgo una tinta chiara.|Je choisis une teinte claire.
turchese|turquoise|Il mare è turchese.|La mer est turquoise.
verde|vert|L’erba è verde.|L’herbe est verte.
viola|violet|Una gonna viola.|Une jupe violette.
vivace|vif|Un rosso vivace.|Un rouge vif.
#scuola|École|cap|0
l’alunno|l’élève|L’alunno alza la mano.|L’élève lève la main.
l’argomento|le sujet|L’argomento è interessante.|Le sujet est intéressant.
l’astuccio|la trousse|Le penne sono nell’astuccio.|Les stylos sont dans la trousse.
l’aula|la salle de classe|L’aula è al primo piano.|La salle de classe est au premier étage.
la biologia|la biologie|La biologia è affascinante.|La biologie est fascinante.
bocciare|recaler|Il professore non boccia nessuno.|Le professeur ne recale personne.
la borsa di studio|la bourse d’études|Ho vinto una borsa di studio.|J’ai obtenu une bourse d’études.
la calcolatrice|la calculatrice|Posso usare la calcolatrice ?|Je peux utiliser la calculatrice ?
la chimica|la chimie|Il laboratorio di chimica.|Le laboratoire de chimie.
la classe|la classe|La classe è grande.|La classe est grande.
il compito|le devoir|Faccio i compiti.|Je fais mes devoirs.
il corso|le cours (formation)|Il corso inizia domani.|Le cours commence demain.
il diploma|le diplôme|Ho preso il diploma.|J’ai obtenu mon diplôme.
il dizionario|le dictionnaire|Cerco nel dizionario.|Je cherche dans le dictionnaire.
la domanda|la question|Ho una domanda.|J’ai une question.
l’errore|l’erreur|Ho fatto un errore.|J’ai fait une erreur.
l’esame|l’examen|Domani ho un esame.|Demain, j’ai un examen.
l’esercizio|l’exercice|Faccio un esercizio.|Je fais un exercice.
la fisica|la physique|La fisica è difficile.|La physique est difficile.
le forbici|les ciseaux|Taglio la carta con le forbici.|Je coupe le papier avec les ciseaux.
la frase|la phrase|Scrivo una frase.|J’écris une phrase.
la geografia|la géographie|La geografia è interessante.|La géographie est intéressante.
la grammatica|la grammaire|La grammatica è difficile.|La grammaire est difficile.
l’inglese|l’anglais|Studio l’inglese.|J’étudie l’anglais.
l’interrogazione|l’interrogation orale|Domani ho un’interrogazione.|Demain, j’ai une interrogation orale.
la laurea|le diplôme universitaire|Ho la laurea in lettere.|J’ai un diplôme de lettres.
la lavagna|le tableau noir|Scrivi alla lavagna.|Écris au tableau.
la lettera|la lettre|Scrivo una lettera.|J’écris une lettre.
la lezione|la leçon|La lezione inizia ora.|Le cours commence maintenant.
la maestra|l’institutrice|La maestra legge una storia.|L’institutrice lit une histoire.
la matematica|les mathématiques|Mi piace la matematica.|J’aime les maths.
la materia|la matière|La mia materia preferita è la storia.|Ma matière préférée est l’histoire.
la matita|le crayon|Disegno con la matita.|Je dessine au crayon.
la pagella|le bulletin scolaire|Ho una bella pagella.|J’ai un bon bulletin.
la pagina|la page|Apri la pagina dieci.|Ouvre la page dix.
la penna|le stylo|Hai una penna ?|Tu as un stylo ?
il professore|le professeur|Il professore spiega.|Le professeur explique.
la pronuncia|la prononciation|La pronuncia è difficile.|La prononciation est difficile.
il quaderno|le cahier|Scrivo sul quaderno.|J’écris sur le cahier.
il riassunto|le résumé|Scrivo un riassunto.|J’écris un résumé.
la ricreazione|la récréation|Giochiamo durante la ricreazione.|Nous jouons pendant la récréation.
il righello|la règle (outil)|Uso il righello.|J’utilise la règle.
la risposta|la réponse|La risposta è giusta.|La réponse est juste.
la scienza|la science|La scienza avanza.|La science avance.
la storia|l’histoire|Studio la storia.|J’étudie l’histoire.
lo studente|l’étudiant|Lo studente ascolta.|L’étudiant écoute.
studiare|étudier|Studio italiano.|J’étudie l’italien.
superare|réussir (un examen)|Ho superato l’esame !|J’ai réussi l’examen !
il testo|le texte|Leggo il testo.|Je lis le texte.
l’università|l’université|Studio all’università.|J’étudie à l’université.
il verbo|le verbe|Il verbo è irregolare.|Le verbe est irrégulier.
il voto|la note|Ho preso un buon voto.|J’ai eu une bonne note.
lo zaino|le sac à dos|Il mio zaino è pesante.|Mon sac à dos est lourd.
#emozioni|Émotions|smile|1
allegro/a|joyeux, joyeuse|Sono molto allegra.|Je suis très joyeuse.
l’amicizia|l’amitié|L’amicizia è importante.|L’amitié est importante.
l’amore|l’amour|L’amore è bello.|L’amour est beau.
annoiato/a|ennuyé(e)|Mi sento annoiata.|Je m’ennuie.
l’ansia|l’anxiété|Ho un po’ d’ansia.|J’ai un peu d’anxiété.
arrabbiato/a|en colère|È arrabbiato con me.|Il est en colère contre moi.
la calma|le calme|Mantieni la calma.|Garde ton calme.
calmo/a|calme|Resta calmo.|Reste calme.
commosso/a|ému(e)|Sono molto commossa.|Je suis très émue.
confuso/a|perdu(e), confus(e)|Sono un po’ confuso.|Je suis un peu perdu.
contento/a|content(e)|Sono contenta del regalo.|Je suis contente du cadeau.
curioso/a|curieux, curieuse|Sono curioso.|Je suis curieux.
deluso/a|déçu(e)|Sono delusa.|Je suis déçue.
disperato/a|désespéré(e)|È disperato.|Il est désespéré.
il dubbio|le doute|Ho un dubbio.|J’ai un doute.
emozionato/a|ému(e), excité(e)|Sono emozionata per il viaggio.|Je suis tout excitée par le voyage.
l’emozione|l’émotion|Un’emozione forte.|Une émotion forte.
entusiasta|enthousiaste|Sono entusiasta del progetto.|Le projet m’enthousiasme.
felice|heureux, heureuse|Sono felice.|Je suis heureux.
la felicità|le bonheur|La felicità è nelle piccole cose.|Le bonheur est dans les petites choses.
la fiducia|la confiance|Ho fiducia in te.|J’ai confiance en toi.
geloso/a|jaloux, jalouse|Non essere geloso.|Ne sois pas jaloux.
la gioia|la joie|Che gioia !|Quelle joie !
grato/a|reconnaissant(e)|Ti sono grato.|Je te suis reconnaissant.
l’imbarazzo|la gêne|Provo imbarazzo.|Je ressens de la gêne.
imbarazzato/a|gêné(e)|Mi sento imbarazzato.|Je me sens gêné.
impaziente|impatient(e)|Sono impaziente.|Je suis impatient.
nervoso/a|nerveux, nerveuse|Sono nervosa prima dell’esame.|Je suis nerveuse avant l’examen.
innamorato/a|amoureux, amoureuse|È innamorata di lui.|Elle est amoureuse de lui.
la nostalgia|la nostalgie|Ho nostalgia di casa.|J’ai le mal du pays.
nostalgico/a|nostalgique|Divento nostalgico.|Je deviens nostalgique.
offeso/a|vexé(e)|È offesa con me.|Elle est vexée contre moi.
orgoglioso/a|fier, fière|Sono orgoglioso di te.|Je suis fier de toi.
la paura|la peur|Ho paura.|J’ai peur.
piangere|pleurer|Il film mi fa piangere.|Le film me fait pleurer.
preoccupato/a|inquiet, inquiète|Sono preoccupato.|Je suis inquiet.
la rabbia|la colère|Ho tanta rabbia.|J’ai beaucoup de colère.
il sentimento|le sentiment|Un sentimento sincero.|Un sentiment sincère.
sereno/a|serein(e)|Oggi sono sereno.|Aujourd’hui, je suis serein.
sicuro/a|sûr(e)|Sono sicuro.|J’en suis sûr.
soddisfatto/a|satisfait(e)|Sono soddisfatto.|Je suis satisfait.
sollevato/a|soulagé(e)|Sono sollevata.|Je suis soulagée.
solo/a|seul(e)|Sono solo a casa.|Je suis seul à la maison.
la sorpresa|la surprise|Che bella sorpresa !|Quelle belle surprise !
sorpreso/a|surpris(e)|Sono sorpreso !|Je suis surpris !
spaventato/a|effrayé(e)|Sono spaventata.|Je suis effrayée.
la speranza|l’espoir|Ho molta speranza.|J’ai beaucoup d’espoir.
stressato/a|stressé(e)|Sono stressato.|Je suis stressé.
timido/a|timide|È molto timida.|Elle est très timide.
tranquillo/a|tranquille|Sono tranquillo.|Je suis tranquille.
triste|triste|Oggi sono triste.|Aujourd’hui, je suis triste.
la tristezza|la tristesse|Provo tristezza.|Je ressens de la tristesse.
la vergogna|la honte|Che vergogna !|Quelle honte !
#verbi|Verbes courants|activity|0
abitare|habiter|Abito a Parigi.|J’habite à Paris.
aiutare|aider|Posso aiutarti ?|Je peux t’aider ?
amare|aimer|Amo la musica.|J’aime la musique.
andare|aller|Vado a casa.|Je vais à la maison.
aprire|ouvrir|Apro la porta.|J’ouvre la porte.
ascoltare|écouter|Ascolto la radio.|J’écoute la radio.
aspettare|attendre|Aspetto l’autobus.|J’attends le bus.
bere|boire|Bevo acqua.|Je bois de l’eau.
cambiare|changer|Voglio cambiare casa.|Je veux changer de maison.
camminare|marcher|Cammino ogni giorno.|Je marche tous les jours.
capire|comprendre|Non capisco.|Je ne comprends pas.
cercare|chercher|Cerco il bagno.|Je cherche les toilettes.
chiedere|demander|Chiedo un favore.|Je demande un service.
chiudere|fermer|Chiudo la finestra.|Je ferme la fenêtre.
compilare|remplir (un formulaire)|Compilo il modulo.|Je remplis le formulaire.
completare|compléter|Completa la frase.|Complète la phrase.
conoscere|connaître|Conosco Marco.|Je connais Marco.
controllare|vérifier, contrôler|Controllo la mail.|Je vérifie mes courriels.
credere|croire|Non ci credo !|Je n’y crois pas !
dare|donner|Dammi la mano.|Donne-moi la main.
decidere|décider|Devo decidere presto.|Je dois décider vite.
dormire|dormir|Dormo otto ore.|Je dors huit heures.
dovere|devoir|Devo andare.|Je dois partir.
entrare|entrer|Entro in casa.|J’entre dans la maison.
fare|faire|Faccio colazione.|Je prends le petit-déjeuner.
finire|finir|Finisco il lavoro alle sei.|Je finis le travail à six heures.
firmare|signer|Firmo qui.|Je signe ici.
leggere|lire|Leggo un libro.|Je lis un livre.
guardare|regarder|Guardo la TV.|Je regarde la télé.
mangiare|manger|Mangio una pizza.|Je mange une pizza.
mettere|mettre|Metto il libro sul tavolo.|Je mets le livre sur la table.
immaginare|imaginer|Immagino che sia stanco.|J’imagine qu’il est fatigué.
mostrare|montrer|Mi mostri la foto ?|Tu me montres la photo ?
incontrare|rencontrer, croiser|Incontro un amico in centro.|Je croise un ami en ville.
iniziare|commencer|La lezione inizia ora.|Le cours commence maintenant.
inserire|insérer|Inserisco la password.|J’insère le mot de passe.
parlare|parler|Parlo un po’ d’italiano.|Je parle un peu italien.
pensare|penser|Penso a te.|Je pense à toi.
perdere|perdre, rater|Ho perso il treno.|J’ai raté le train.
portare|porter, apporter|Porto il vino.|J’apporte le vin.
potere|pouvoir|Posso entrare ?|Je peux entrer ?
preferire|préférer|Preferisco il tè al caffè.|Je préfère le thé au café.
prendere|prendre|Prendo un caffè.|Je prends un café.
provare|essayer|Provo questa giacca.|J’essaie cette veste.
restare|rester|Resto a casa stasera.|Je reste à la maison ce soir.
ricevere|recevoir|Ricevo molte mail.|Je reçois beaucoup de courriels.
ricordare|se souvenir de, rappeler|Ricordo il suo nome.|Je me souviens de son nom.
ridere|rire|Ridiamo insieme.|Nous rions ensemble.
ripetere|répéter|Ripeti, per favore.|Répète, s’il te plaît.
rispondere|répondre|Rispondo al telefono.|Je réponds au téléphone.
salire|monter|Salgo sul treno.|Je monte dans le train.
sapere|savoir|Non so la risposta.|Je ne sais pas la réponse.
lasciare|laisser, quitter|Lascio le chiavi sul tavolo.|Je laisse les clés sur la table.
scrivere|écrire|Scrivo una mail.|J’écris un courriel.
seguire|suivre|Seguo il corso di italiano.|Je suis le cours d’italien.
sembrare|sembler, avoir l’air|Sembra facile.|Ça a l’air facile.
sentire|entendre, sentir|Non sento niente.|Je n’entends rien.
smettere|arrêter|Smetto di fumare.|J’arrête de fumer.
spedire|envoyer, expédier|Spedisco una lettera.|J’envoie une lettre.
sperare|espérer|Spero di vederti presto.|J’espère te voir bientôt.
spiegare|expliquer|Il professore spiega la regola.|Le professeur explique la règle.
svegliarsi|se réveiller|Mi sveglio alle sette.|Je me réveille à sept heures.
telefonare|téléphoner|Telefono a mia madre.|Je téléphone à ma mère.
tenere|tenir, garder|Tengo la porta aperta.|Je tiens la porte ouverte.
trovare|trouver|Non trovo le chiavi.|Je ne trouve pas les clés.
usare|utiliser|Uso il telefono ogni giorno.|J’utilise le téléphone tous les jours.
uscire|sortir|Esco con gli amici.|Je sors avec des amis.
lavarsi|se laver|Mi lavo le mani.|Je me lave les mains.
vedere|voir|Vedo il mare.|Je vois la mer.
vendere|vendre|Vendo la mia bici.|Je vends mon vélo.
venire|venir|Vieni con me ?|Tu viens avec moi ?
volere|vouloir|Voglio un caffè.|Je veux un café.
#natura|Nature|tree|0
l’albero|l’arbre|Un albero alto.|Un arbre haut.
l’ambiente|l’environnement|Proteggiamo l’ambiente.|Protégeons l’environnement.
il bosco|la forêt|Passeggiamo nel bosco.|Nous nous promenons dans la forêt.
la cascata|la cascade|La cascata è alta.|La cascade est haute.
il cespuglio|le buisson|Un cespuglio di rose.|Un buisson de roses.
la cima|le sommet|Arriviamo in cima.|Nous arrivons au sommet.
la collina|la colline|Una casa sulla collina.|Une maison sur la colline.
la costa|la côte|La costa è rocciosa.|La côte est rocheuse.
il deserto|le désert|Il deserto è secco.|Le désert est sec.
l’erba|l’herbe|L’erba è bagnata.|L’herbe est mouillée.
il fiore|la fleur|Un fiore rosso.|Une fleur rouge.
il fiume|le fleuve, la rivière|Il fiume è largo.|Le fleuve est large.
la foglia|la feuille|Una foglia verde.|Une feuille verte.
la foresta|la forêt (grande)|La foresta è fitta.|La forêt est dense.
il fuoco|le feu|Accendo il fuoco.|J’allume le feu.
il ghiacciaio|le glacier (montagne)|Il ghiacciaio si sta sciogliendo.|Le glacier est en train de fondre.
il girasole|le tournesol|Un campo di girasoli.|Un champ de tournesols.
il golfo|le golfe|Il golfo di Napoli.|Le golfe de Naples.
la grotta|la grotte|Visitiamo una grotta.|Nous visitons une grotte.
l’isola|l’île|Un’isola piccola.|Une petite île.
il lago|le lac|Il lago è tranquillo.|Le lac est calme.
la luna|la lune|La luna è piena.|La lune est pleine.
il mondo|le monde|Viaggio per il mondo.|Je voyage à travers le monde.
la montagna|la montagne|Andiamo in montagna.|Allons à la montagne.
la natura|la nature|Amo la natura.|J’aime la nature.
l’oceano|l’océan|L’oceano è immenso.|L’océan est immense.
l’onda|la vague|Le onde sono alte.|Les vagues sont hautes.
il paesaggio|le paysage|Che paesaggio stupendo !|Quel paysage magnifique !
la palude|le marais|Una palude piena di zanzare.|Un marais plein de moustiques.
la pianta|la plante|La pianta ha bisogno d’acqua.|La plante a besoin d’eau.
la pietra|la pierre|Una casa di pietra.|Une maison en pierre.
il pino|le pin|Un pino sulla collina.|Un pin sur la colline.
il prato|le pré|Un prato verde.|Un pré vert.
la quercia|le chêne|Una vecchia quercia.|Un vieux chêne.
la radice|la racine|Le radici dell’albero.|Les racines de l’arbre.
il ramo|la branche|Un ramo secco.|Une branche sèche.
la riva|la rive|Ci sediamo sulla riva del lago.|Nous nous asseyons sur la rive du lac.
la roccia|le rocher|Una roccia alta.|Un rocher élevé.
la rosa|la rose|Una rosa rossa.|Une rose rouge.
il ruscello|le ruisseau|Un ruscello nel bosco.|Un ruisseau dans la forêt.
la sabbia|le sable|La sabbia è calda.|Le sable est chaud.
il sasso|le caillou|Un sasso nel fiume.|Un caillou dans le fleuve.
il seme|la graine|Pianto un seme.|Je plante une graine.
il sentiero|le sentier|Seguiamo il sentiero.|Nous suivons le sentier.
la stella|l’étoile|Una stella cadente.|Une étoile filante.
la terra|la terre|La terra è rotonda.|La terre est ronde.
il tronco|le tronc|Un tronco enorme.|Un tronc énorme.
la valle|la vallée|La valle è verde.|La vallée est verte.
il vulcano|le volcan|Il vulcano è attivo.|Le volcan est actif.
#tecno|Technologie|laptop|0
accendere|allumer|Accendo la TV.|J’allume la télé.
l’aggiornamento|la mise à jour|C’è un nuovo aggiornamento.|Il y a une nouvelle mise à jour.
l’allegato|la pièce jointe|Ti mando l’allegato.|Je t’envoie la pièce jointe.
l’applicazione|l’application|Scarico un’applicazione.|Je télécharge une application.
l’auricolare|l’écouteur|Metto gli auricolari.|Je mets mes écouteurs.
la batteria|la batterie|La batteria è scarica.|La batterie est vide.
cancellare|effacer, supprimer|Ho cancellato la foto per sbaglio.|J’ai supprimé la photo par erreur.
caricare|charger|Carico il telefono.|Je charge le téléphone.
il caricatore|le chargeur|Dov’è il caricatore ?|Où est le chargeur ?
la cartella|le dossier|Apri la cartella dei documenti.|Ouvre le dossier des documents.
il cavo|le câble|Un cavo lungo.|Un câble long.
la chiamata|l’appel|Ricevo una chiamata.|Je reçois un appel.
la chiavetta USB|la clé USB|Salvo i file sulla chiavetta USB.|J’enregistre les fichiers sur la clé USB.
cliccare|cliquer|Clicca qui.|Clique ici.
collegarsi|se connecter|Mi collego a internet.|Je me connecte à internet.
la connessione|la connexion|La connessione è lenta.|La connexion est lente.
le cuffie|le casque (audio)|Metto le cuffie per ascoltare la musica.|Je mets mon casque pour écouter de la musique.
il file|le fichier|Scarico il file.|Je télécharge le fichier.
la fotocamera|l’appareil photo (du téléphone)|La fotocamera del telefono è ottima.|L’appareil photo du téléphone est excellent.
il link|le lien|Clicca sul link.|Clique sur le lien.
la mail|le courriel|Invio una mail.|J’envoie un courriel.
il messaggio|le message|Ricevo un messaggio.|Je reçois un message.
il microfono|le micro|Accendi il microfono.|Allume ton micro.
il motore di ricerca|le moteur de recherche|Uso un motore di ricerca.|J’utilise un moteur de recherche.
il mouse|la souris (ordinateur)|Il mouse non funziona.|La souris ne marche pas.
installare|installer|Installo l’applicazione.|J’installe l’application.
internet|internet|Non c’è internet.|Il n’y a pas de connexion internet.
la password|le mot de passe|Ho dimenticato la password.|J’ai oublié le mot de passe.
il portatile|l’ordinateur portable|Il portatile è nuovo.|L’ordinateur portable est neuf.
il profilo|le profil|Aggiorno il mio profilo.|Je mets à jour mon profil.
la rete|le réseau|La rete non funziona.|Le réseau ne marche pas.
salvare|enregistrer, sauver|Salvo il file.|J’enregistre le fichier.
scaricare|télécharger|Scarico un’app.|Je télécharge une appli.
lo schermo|l’écran|Lo schermo è rotto.|L’écran est cassé.
il segnale|le signal, le réseau|Non c’è segnale.|Il n’y a pas de réseau.
il sito|le site|Visito il sito.|Je visite le site.
lo smartphone|le smartphone|Lo smartphone è nuovo.|Le smartphone est neuf.
i social|les réseaux sociaux|Passo troppo tempo sui social.|Je passe trop de temps sur les réseaux sociaux.
il software|le logiciel|Installo un software.|J’installe un logiciel.
spegnere|éteindre|Spengo la luce.|J’éteins la lumière.
la stampante|l’imprimante|La stampante non funziona.|L’imprimante ne marche pas.
stampare|imprimer|Devo stampare il biglietto.|Je dois imprimer le billet.
il tablet|la tablette|Leggo sul tablet.|Je lis sur la tablette.
la tastiera|le clavier|La tastiera è nuova.|Le clavier est neuf.
il telefono|le téléphone|Il telefono squilla.|Le téléphone sonne.
l’utente|l’utilisateur|L’utente inserisce la password.|L’utilisateur saisit le mot de passe.
il video|la vidéo|Guardo un video.|Je regarde une vidéo.
la videochiamata|l’appel vidéo|Facciamo una videochiamata.|Faisons un appel vidéo.
#espressioni|Expressions|msg|0
A dopo !|À tout à l’heure !|Devo uscire, a dopo !|Je dois sortir, à tout à l’heure !
Accidenti !|Zut !, Mince !|Accidenti, ho perso il treno !|Mince, j’ai raté le train !
Allora|Alors|Allora, andiamo ?|Alors, on y va ?
Auguri !|Félicitations !, meilleurs vœux !|Buon compleanno, auguri !|Joyeux anniversaire, meilleurs vœux !
Basta !|Ça suffit !|Basta, è tardi !|Ça suffit, il est tard !
Ben fatto !|Bien joué !|Hai finito ? Ben fatto !|Tu as fini ? Bien joué !
Benissimo !|Très bien !|Come stai ? Benissimo !|Comment vas-tu ? Très bien !
Benvenuto !|Bienvenue !|Benvenuto a casa nostra !|Bienvenue chez nous !
Boh !|Aucune idée !|Dov’è Marco ? Boh !|Où est Marco ? Aucune idée !
Buon appetito !|Bon appétit !|Buon appetito a tutti !|Bon appétit à tous !
Buona fortuna !|Bonne chance !|Buona fortuna per il colloquio !|Bonne chance pour l’entretien !
Buona giornata !|Bonne journée !|Grazie, buona giornata !|Merci, bonne journée !
Buona notte !|Bonne nuit !|Buona notte, a domani.|Bonne nuit, à demain.
Certo !|Bien sûr !|Mi aiuti ? Certo !|Tu m’aides ? Bien sûr !
Che bella sorpresa !|Quelle belle surprise !|Che bella sorpresa, grazie !|Quelle belle surprise, merci !
Che bello !|Que c’est beau !, Super !|Che bello questo posto !|Que cet endroit est beau !
Che cosa significa ?|Qu’est-ce que ça veut dire ?|Che cosa significa questa parola ?|Que veut dire ce mot ?
Che fortuna !|Quelle chance !|Hai vinto ? Che fortuna !|Tu as gagné ? Quelle chance !
Che ne dici ?|Qu’en dis-tu ?|Andiamo al cinema, che ne dici ?|On va au cinéma, qu’en dis-tu ?
Che noia !|Quel ennui !|Che noia questo film !|Que ce film est ennuyeux !
Che ore sono ?|Quelle heure est-il ?|Scusi, che ore sono ?|Excusez-moi, quelle heure est-il ?
Che peccato !|Quel dommage !|Non puoi venire ? Che peccato !|Tu ne peux pas venir ? Quel dommage !
Che schifo !|Beurk !, C’est dégoûtant !|Che schifo questo caffè !|Ce café est dégoûtant !
Che sollievo !|Quel soulagement !|È finito ? Che sollievo !|C’est fini ? Quel soulagement !
Che tempo fa ?|Quel temps fait-il ?|Che tempo fa oggi ?|Quel temps fait-il aujourd’hui ?
Ci mancherebbe !|Bien sûr !, C’est la moindre des choses !|Ti aiuto io, ci mancherebbe !|Je t’aide, c’est la moindre des choses !
Ci penso io|Je m’en occupe|Non preoccuparti, ci penso io.|Ne t’inquiète pas, je m’en occupe.
Ci sentiamo !|On s’appelle !|Ci sentiamo domani !|On s’appelle demain !
Ci vediamo !|À bientôt !|Ci vediamo domani !|À demain !
Cin cin !|Santé !|Cin cin ! Alla nostra !|Santé ! À la nôtre !
Come si dice ?|Comment dit-on ?|Come si dice « merci » in italiano ?|Comment dit-on « merci » en italien ?
Come ti chiami ?|Comment t’appelles-tu ?|Ciao, come ti chiami ?|Salut, comment t’appelles-tu ?
Come va ?|Comment ça va ?|Ciao, come va ?|Salut, comment ça va ?
Dai !|Allez !|Dai, andiamo !|Allez, on y va !
Davvero ?|Vraiment ?|Davvero ? Non lo sapevo.|Vraiment ? Je ne le savais pas.
Dipende|Ça dépend|Dipende dal tempo.|Ça dépend du temps.
Dov’è il bagno ?|Où sont les toilettes ?|Scusi, dov’è il bagno ?|Excusez-moi, où sont les toilettes ?
Fa freddo|Il fait froid|Oggi fa molto freddo.|Aujourd’hui, il fait très froid.
Fa niente|Ce n’est rien|Sei in ritardo ? Fa niente.|Tu es en retard ? Ce n’est rien.
Fammi sapere|Tiens-moi au courant|Fammi sapere domani.|Tiens-moi au courant demain.
Figurati !|De rien !, Je t’en prie !|Grazie mille ! – Figurati !|Merci beaucoup ! – De rien !
Hai ragione|Tu as raison|Hai ragione tu.|Tu as raison.
Ho capito|J’ai compris|Ah, ho capito !|Ah, j’ai compris !
Ho fame|J’ai faim|Ho fame : mangiamo ?|J’ai faim : on mange ?
Ho fretta|Je suis pressé(e)|Ho fretta : sono in ritardo.|Je suis pressé : je suis en retard.
Ho sete|J’ai soif|Ho sete, vorrei dell’acqua.|J’ai soif, je voudrais de l’eau.
Ho sonno|J’ai sommeil|Ho sonno, vado a letto.|J’ai sommeil, je vais au lit.
Magari !|Si seulement !|Vieni in vacanza ? Magari !|Tu viens en vacances ? Si seulement !
Meno male !|Heureusement !|Meno male che sei arrivato !|Heureusement que tu es arrivé !
Mi chiamo Marco|Je m’appelle Marco|Piacere, mi chiamo Marco.|Enchanté, je m’appelle Marco.
Mi dispiace|Je suis désolé(e)|Mi dispiace, sono in ritardo.|Je suis désolé, je suis en retard.
Mi manchi|Tu me manques|Mi manchi molto.|Tu me manques beaucoup.
Mi piace|J’aime, ça me plaît|Mi piace molto questa città.|J’aime beaucoup cette ville.
Mi raccomando|Surtout !, Je compte sur toi|Mi raccomando, non tardare.|Surtout, ne sois pas en retard.
In bocca al lupo !|Bonne chance !|Domani l’esame ? In bocca al lupo !|L’examen est demain ? Bonne chance !
In ogni caso|De toute façon|In ogni caso, ti chiamo.|De toute façon, je t’appelle.
Ne vale la pena|Ça vaut le coup|Il viaggio è lungo, ma ne vale la pena.|Le voyage est long, mais ça vaut le coup.
Non capisco|Je ne comprends pas|Non capisco, puoi ripetere ?|Je ne comprends pas, tu peux répéter ?
Non c’è di che|Il n’y a pas de quoi|Grazie ! – Non c’è di che.|Merci ! – Il n’y a pas de quoi.
Non c’è problema|Pas de problème|Vieni alle otto ? Non c’è problema.|Tu viens à huit heures ? Pas de problème.
Non importa|Ça n’a pas d’importance|Non importa, è lo stesso.|Peu importe, c’est pareil.
Non lo so|Je ne sais pas|Non lo so, mi dispiace.|Je ne sais pas, désolé.
Non mi piace|Je n’aime pas|Non mi piace il caffè freddo.|Je n’aime pas le café froid.
Non vedo l’ora|J’ai hâte|Non vedo l’ora di partire.|J’ai hâte de partir.
Pazienza !|Tant pis !|Non c’è più pane. Pazienza !|Il n’y a plus de pain. Tant pis !
Per fortuna|Heureusement|Per fortuna non piove.|Heureusement qu’il ne pleut pas.
Permesso ?|Puis-je entrer ?, Pardon|Permesso ? Posso entrare ?|Puis-je entrer ?
Piano piano|Petit à petit|Piano piano, impari l’italiano.|Petit à petit, tu apprends l’italien.
più lentamente|plus lentement|Parli più lentamente, per favore.|Parlez plus lentement, s’il vous plaît.
Può darsi|Peut-être, il se peut|Può darsi che piova.|Il se peut qu’il pleuve.
Può ripetere ?|Pouvez-vous répéter ?|Scusi, può ripetere ?|Excusez-moi, pouvez-vous répéter ?
Purtroppo|Malheureusement|Purtroppo non posso venire.|Malheureusement, je ne peux pas venir.
Quanto costa ?|Combien ça coûte ?|Quanto costa questo libro ?|Combien coûte ce livre ?
Salute !|À tes souhaits !|Starnuti ? Salute !|Tu éternues ? À tes souhaits !
Lascia perdere|Laisse tomber|Lascia perdere, non importa.|Laisse tomber, ça n’a pas d’importance.
Secondo me|À mon avis|Secondo me è una buona idea.|À mon avis, c’est une bonne idée.
Stammi bene !|Prends soin de toi !|Ciao, stammi bene !|Salut, prends soin de toi !
Sul serio ?|Sérieusement ?|Sul serio ? Non ci credo !|Sérieusement ? Je n’y crois pas !
Tieni duro !|Tiens bon !|Tieni duro, ce la fai !|Tiens bon, tu y arrives !
Tutto bene ?|Tout va bien ?|Sì, tutto bene !|Oui, tout va bien !
Va bene|D’accord|Va bene, ci vediamo alle otto.|D’accord, on se voit à huit heures.
Vorrei…|Je voudrais…|Vorrei un caffè, per favore.|Je voudrais un café, s’il vous plaît.
#plurali|Pluriels irréguliers|repeat|0
l’ala|l’aile|L’uccello apre le ali.|L’oiseau ouvre ses ailes.
l’analisi|l’analyse|Faccio le analisi del sangue.|Je fais une prise de sang.
l’arma|l’arme|Il soldato ha un’arma.|Le soldat a une arme.
il belga|le Belge|Il mio vicino è belga.|Mon voisin est belge.
il bue|le bœuf|Il bue tira il carro.|Le bœuf tire la charrette.
il centinaio|la centaine|Un centinaio di persone.|Une centaine de personnes.
il corno|la corne|Il toro ha le corna.|Le taureau a des cornes.
la crisi|la crise|La crisi è finita.|La crise est terminée.
il dio|le dieu|Gli dei dell’Olimpo.|Les dieux de l’Olympe.
l’eco|l’écho|Sento l’eco della mia voce.|J’entends l’écho de ma voix.
il grido|le cri|Ho sentito un grido.|J’ai entendu un cri.
il lenzuolo|le drap|Cambio le lenzuola.|Je change les draps.
il migliaio|le millier|Un migliaio di euro.|Un millier d’euros.
il miglio|le mille (distance)|Abbiamo camminato per tre miglia.|Nous avons marché trois milles.
il paio|la paire|Un paio di scarpe.|Une paire de chaussures.
il pianeta|la planète|La Terra è un pianeta.|La Terre est une planète.
il poeta|le poète|Dante è un grande poeta.|Dante est un grand poète.
il programma|le programme|Il programma è interessante.|Le programme est intéressant.
lo psicologo|le psychologue|Lo psicologo ascolta.|Le psychologue écoute.
la radio|la radio|Accendo la radio.|J’allume la radio.
il re|le roi|Il re e la regina.|Le roi et la reine.
il tema|le thème, la rédaction|Scrivo un tema.|J’écris une rédaction.
il tempio|le temple|Un tempio greco.|Un temple grec.
l’uomo|l’homme|L’uomo parla al telefono.|L’homme parle au téléphone.
l’urlo|le hurlement|Un urlo nella notte.|Un hurlement dans la nuit.
#ristorante|Restaurant|utensils|0
l’acqua frizzante|l’eau gazeuse|Una bottiglia d’acqua frizzante.|Une bouteille d’eau gazeuse.
l’acqua naturale|l’eau plate|Preferisco l’acqua naturale.|Je préfère l’eau plate.
l’antipasto|l’entrée|Come antipasto prendo la bruschetta.|En entrée, je prends la bruschetta.
l’aperitivo|l’apéritif|Facciamo un aperitivo alle sette.|On prend l’apéritif à sept heures.
apparecchiare|mettre la table|Apparecchio la tavola.|Je mets la table.
assaggiare|goûter|Vuoi assaggiare ?|Tu veux goûter ?
il cameriere|le serveur|Il cameriere è gentile.|Le serveur est gentil.
la carta dei vini|la carte des vins|Posso vedere la carta dei vini ?|Je peux voir la carte des vins ?
il contorno|l’accompagnement|Come contorno, patate.|En accompagnement, des pommes de terre.
il coperto|le couvert (frais)|Il coperto costa due euro.|Le couvert coûte deux euros.
il cucchiaino|la petite cuillère|Mi serve un cucchiaino.|Il me faut une petite cuillère.
il digestivo|le digestif|Prendiamo un digestivo ?|On prend un digestif ?
la mancia|le pourboire|Lascio la mancia.|Je laisse un pourboire.
il menù|le menu|Posso vedere il menù ?|Je peux voir le menu ?
ordinare|commander|Vorrei ordinare.|Je voudrais commander.
il piatto del giorno|le plat du jour|Qual è il piatto del giorno ?|Quel est le plat du jour ?
la pizzeria|la pizzeria|Andiamo in pizzeria ?|On va à la pizzeria ?
la porzione|la portion|Una porzione abbondante.|Une portion généreuse.
il primo|le premier plat (pâtes, riz)|Come primo prendo gli spaghetti.|En premier plat, je prends des spaghettis.
il secondo piatto|le plat principal|Come secondo piatto, pesce.|Comme plat principal, du poisson.
il servizio|le service|Il servizio è incluso.|Le service est compris.
la specialità|la spécialité|Qual è la specialità della casa ?|Quelle est la spécialité de la maison ?
la tovaglia|la nappe|Una tovaglia bianca.|Une nappe blanche.
il tovagliolo|la serviette de table|Mi porta un tovagliolo ?|Vous m’apportez une serviette ?
la trattoria|la trattoria, le petit restaurant|Mangiamo in una trattoria.|Nous mangeons dans une trattoria.
il vegetariano|le végétarien|C’è un piatto per vegetariani ?|Y a-t-il un plat pour végétariens ?
il vino della casa|le vin de la maison|Un quarto di vino della casa.|Un quart de vin de la maison.
#direzioni|Lieux et directions|compass|0
a piedi|à pied|Ci vado a piedi.|J’y vais à pied.
a sinistra|à gauche|Gira a sinistra.|Tourne à gauche.
accanto a|à côté de|La banca è accanto alla posta.|La banque est à côté de la poste.
il chilometro|le kilomètre|Il paese è a due chilometri.|Le village est à deux kilomètres.
davanti|devant|Il bar è davanti alla stazione.|Le bar est devant la gare.
dentro|dedans, à l’intérieur|Aspetto dentro.|J’attends à l’intérieur.
di fronte a|en face de|La farmacia è di fronte alla scuola.|La pharmacie est en face de l’école.
dietro|derrière|Il giardino è dietro la casa.|Le jardin est derrière la maison.
la direzione|la direction|Vado nella direzione giusta ?|Je vais dans la bonne direction ?
l’est|l’est|Il sole sorge a est.|Le soleil se lève à l’est.
fino a|jusqu’à|Vai fino al semaforo.|Va jusqu’au feu.
fuori|dehors|Aspetto fuori.|J’attends dehors.
girare|tourner|Giri a destra dopo il ponte.|Tournez à droite après le pont.
l’indicazione|l’indication (pour trouver le chemin)|Mi può dare indicazioni ?|Pouvez-vous m’indiquer le chemin ?
il metro|le mètre|La fermata è a cento metri.|L’arrêt est à cent mètres.
in alto|en haut|Il quadro è in alto.|Le tableau est en haut.
in basso|en bas|Guarda in basso.|Regarde en bas.
in fondo a|au bout de|In fondo alla strada.|Au bout de la rue.
il nord|le nord|Milano è al nord.|Milan est dans le nord.
lontano|loin|Il mare è lontano.|La mer est loin.
intorno a|autour de|Intorno alla piazza ci sono molti bar.|Autour de la place, il y a beaucoup de cafés.
oltre|au-delà de|Oltre il ponte c’è il parco.|Au-delà du pont, il y a le parc.
l’ovest|l’ouest|Il sole tramonta a ovest.|Le soleil se couche à l’ouest.
perdersi|se perdre|Mi sono perso in centro.|Je me suis perdu dans le centre.
proseguire|continuer (tout droit)|Prosegua dritto per cento metri.|Continuez tout droit sur cent mètres.
qui vicino|tout près d’ici|C’è una farmacia qui vicino ?|Y a-t-il une pharmacie près d’ici ?
sopra|sur, au-dessus|Il libro è sopra il tavolo.|Le livre est sur la table.
sotto|sous, en dessous|Il gatto è sotto il letto.|Le chat est sous le lit.
il sud|le sud|Napoli è al sud.|Naples est dans le sud.
tra|entre|La banca è tra il bar e la farmacia.|La banque est entre le café et la pharmacie.
verso|vers|Cammino verso il centro.|Je marche vers le centre.
vicino|près|Abito vicino al centro.|J’habite près du centre.
#salute|Santé|plus|1
l’allergia|l’allergie|Ho un’allergia.|J’ai une allergie.
l’ambulanza|l’ambulance|Chiama l’ambulanza !|Appelle l’ambulance !
ammalarsi|tomber malade|Mi sono ammalato in vacanza.|Je suis tombé malade en vacances.
l’assicurazione|l’assurance|Ho l’assicurazione sanitaria.|J’ai une assurance maladie.
il cerotto|le pansement|Mi serve un cerotto.|Il me faut un pansement.
il dolore|la douleur|Ho un dolore forte.|J’ai une forte douleur.
il dottore|le docteur|Vado dal dottore.|Je vais chez le docteur.
ferito/a|blessé(e)|È ferito alla gamba.|Il est blessé à la jambe.
gonfio/a|gonflé(e), enflé(e)|Ho la caviglia gonfia.|J’ai la cheville enflée.
la guarigione|la guérison|Ti auguro una pronta guarigione.|Je te souhaite un prompt rétablissement.
guarire|guérir|Spero di guarire presto.|J’espère guérir vite.
l’infermiera|l’infirmière|L’infermiera mi misura la febbre.|L’infirmière prend ma température.
l’influenza|la grippe|Ho l’influenza.|J’ai la grippe.
il mal di testa|le mal de tête|Ho un forte mal di testa.|J’ai un fort mal de tête.
malato/a|malade|Sono malato.|Je suis malade.
la medicina|le médicament|Prendo una medicina.|Je prends un médicament.
il paziente|le patient|Il paziente aspetta il medico.|Le patient attend le médecin.
la pillola|le comprimé|Prendo una pillola al giorno.|Je prends un comprimé par jour.
la pomata|la pommade|Metto la pomata sul braccio.|Je mets la pommade sur le bras.
la pressione|la tension (artérielle)|Il medico misura la pressione.|Le médecin prend la tension.
il pronto soccorso|les urgences|Andiamo al pronto soccorso.|Allons aux urgences.
la radiografia|la radiographie|Il medico chiede una radiografia.|Le médecin demande une radiographie.
il raffreddore|le rhume|Ho il raffreddore.|J’ai un rhume.
la ricetta|l’ordonnance, la recette|Il medico scrive la ricetta.|Le médecin écrit l’ordonnance.
il riposo|le repos|Il medico consiglia riposo.|Le médecin conseille du repos.
la salute|la santé|La salute è importante.|La santé est importante.
sano/a|en bonne santé, sain(e)|Il bambino è sano.|L’enfant est en bonne santé.
lo sciroppo|le sirop|Uno sciroppo per la tosse.|Un sirop contre la toux.
il sintomo|le symptôme|Ho un sintomo strano.|J’ai un symptôme étrange.
lo studio medico|le cabinet médical|Lo studio medico apre alle nove.|Le cabinet médical ouvre à neuf heures.
la tosse|la toux|Ho la tosse.|J’ai de la toux.
il vaccino|le vaccin|Faccio il vaccino.|Je me fais vacciner.
la visita|la consultation, la visite|Ho una visita domani.|J’ai une consultation demain.
#aggettivi|Adjectifs|ruler|1
alto|haut, grand|Un uomo alto.|Un homme grand.
amaro|amer|Il caffè è amaro.|Le café est amer.
antico|ancien, antique|Una chiesa antica.|Une église ancienne.
aperto|ouvert|Il negozio è aperto.|Le magasin est ouvert.
basso|bas, petit (taille)|Un tavolo basso.|Une table basse.
bello|beau|Che bella giornata !|Quelle belle journée !
brutto|laid, mauvais|Fa brutto tempo.|Il fait mauvais temps.
buono|bon|Il caffè è buono.|Le café est bon.
caldo|chaud|Il tè è caldo.|Le thé est chaud.
caro|cher|Il vino è caro.|Le vin est cher.
cattivo|méchant, mauvais|Il cane non è cattivo.|Le chien n’est pas méchant.
chiuso|fermé|La banca è chiusa.|La banque est fermée.
corto|court|Una gonna corta.|Une jupe courte.
difficile|difficile|Il test è difficile.|Le test est difficile.
dolce|doux, sucré|La torta è dolce.|Le gâteau est sucré.
economico|bon marché|Un hotel economico.|Un hôtel bon marché.
facile|facile|L’esercizio è facile.|L’exercice est facile.
famoso|célèbre|Un attore famoso.|Un acteur célèbre.
forte|fort|Un vento forte.|Un vent fort.
freddo|froid|L’acqua è fredda.|L’eau est froide.
gentile|gentil|Il cameriere è gentile.|Le serveur est gentil.
leggero|léger|Una giacca leggera.|Une veste légère.
giovane|jeune|Mia sorella è giovane.|Ma sœur est jeune.
grande|grand|Una casa grande.|Une grande maison.
grasso|gras, gros|Un formaggio grasso.|Un fromage gras.
lungo|long|Una strada lunga.|Une longue route.
magro|mince, maigre|Un gatto magro.|Un chat maigre.
moderno|moderne|Un palazzo moderno.|Un immeuble moderne.
importante|important|Una riunione importante.|Une réunion importante.
intelligente|intelligent|Una ragazza intelligente.|Une fille intelligente.
lento|lent|Il computer è lento.|L’ordinateur est lent.
nuovo|nouveau, neuf|Una macchina nuova.|Une voiture neuve.
pesante|lourd|Una valigia pesante.|Une valise lourde.
piccolo|petit|Un gatto piccolo.|Un petit chat.
pieno|plein|Il bicchiere è pieno.|Le verre est plein.
pigro|paresseux|Sono un po’ pigro.|Je suis un peu paresseux.
povero|pauvre|Un paese povero.|Un pays pauvre.
pulito|propre|La cucina è pulita.|La cuisine est propre.
largo|large|Un fiume largo.|Un fleuve large.
ricco|riche|Una famiglia ricca.|Une famille riche.
rumoroso|bruyant|Un vicino rumoroso.|Un voisin bruyant.
simpatico|sympathique|Il vicino è simpatico.|Le voisin est sympathique.
sporco|sale|Le scarpe sono sporche.|Les chaussures sont sales.
stretto|étroit|Una strada stretta.|Une rue étroite.
stupido|bête|Una domanda stupida.|Une question bête.
vecchio|vieux, ancien|Un libro vecchio.|Un vieux livre.
veloce|rapide|Un treno veloce.|Un train rapide.
vuoto|vide|La stanza è vuota.|La pièce est vide.
#professioni|Métiers|user|0
l’architetto|l’architecte|L’architetto disegna una casa.|L’architecte dessine une maison.
l’attore|l’acteur|L’attore recita a teatro.|L’acteur joue au théâtre.
l’autista|le chauffeur|L’autista guida piano.|Le chauffeur conduit doucement.
l’avvocato|l’avocat|L’avvocato ha ragione.|L’avocat a raison.
il barista|le barman|Il barista prepara un caffè.|Le barman prépare un café.
il cantante|le chanteur|Il cantante è famoso.|Le chanteur est célèbre.
la casalinga|la femme au foyer|Mia nonna era casalinga.|Ma grand-mère était femme au foyer.
il commercialista|l’expert-comptable|Il commercialista controlla i conti.|L’expert-comptable vérifie les comptes.
il commerciante|le commerçant|Il commerciante apre il negozio.|Le commerçant ouvre le magasin.
il contadino|le paysan|Il contadino lavora nei campi.|Le paysan travaille aux champs.
il cuoco|le cuisinier|Il cuoco prepara la pasta.|Le cuisinier prépare les pâtes.
il dentista|le dentiste|Il dentista è bravo.|Le dentiste est compétent.
l’elettricista|l’électricien|Chiamo l’elettricista.|J’appelle l’électricien.
il falegname|le menuisier|Il falegname lavora il legno.|Le menuisier travaille le bois.
il farmacista|le pharmacien|Il farmacista mi consiglia uno sciroppo.|Le pharmacien me conseille un sirop.
il fotografo|le photographe|Il fotografo scatta una foto.|Le photographe prend une photo.
il giardiniere|le jardinier|Il giardiniere taglia l’erba.|Le jardinier coupe l’herbe.
il giornalista|le journaliste|Il giornalista scrive un articolo.|Le journaliste écrit un article.
l’idraulico|le plombier|L’idraulico ripara il rubinetto.|Le plombier répare le robinet.
l’infermiere|l’infirmier|L’infermiere è gentile.|L’infirmier est gentil.
l’ingegnere|l’ingénieur|Mio padre è ingegnere.|Mon père est ingénieur.
l’insegnante|l’enseignant, le professeur|L’insegnante spiega.|L’enseignant explique.
il macellaio|le boucher|Il macellaio taglia la carne.|Le boucher coupe la viande.
il meccanico|le mécanicien|Il meccanico ripara la macchina.|Le mécanicien répare la voiture.
il muratore|le maçon|Il muratore costruisce un muro.|Le maçon construit un mur.
il musicista|le musicien|Il musicista suona la chitarra.|Le musicien joue de la guitare.
l’operaio|l’ouvrier|L’operaio è in fabbrica.|L’ouvrier est à l’usine.
il panettiere|le boulanger|Il panettiere apre alle sei.|Le boulanger ouvre à six heures.
il parrucchiere|le coiffeur|Vado dal parrucchiere.|Je vais chez le coiffeur.
il pilota|le pilote|Il pilota parla ai passeggeri.|Le pilote parle aux passagers.
il pittore|le peintre|Il pittore dipinge un quadro.|Le peintre peint un tableau.
il poliziotto|le policier|Il poliziotto ferma la macchina.|Le policier arrête la voiture.
il pompiere|le pompier|Il pompiere spegne il fuoco.|Le pompier éteint le feu.
il postino|le facteur|Il postino porta le lettere.|Le facteur apporte les lettres.
il programmatore|le programmeur|Il programmatore scrive codice.|Le programmeur écrit du code.
il sarto|le tailleur|Il sarto accorcia i pantaloni.|Le tailleur raccourcit le pantalon.
lo scrittore|l’écrivain|Lo scrittore presenta il suo libro.|L’écrivain présente son livre.
il soldato|le soldat|Il soldato è in servizio.|Le soldat est en service.
il traduttore|le traducteur|Il traduttore parla tre lingue.|Le traducteur parle trois langues.
il veterinario|le vétérinaire|Porto il cane dal veterinario.|J’emmène le chien chez le vétérinaire.
#fruttaverdura|Fruits et légumes|apple|0
l’albicocca|l’abricot|L’albicocca è dolce.|L’abricot est sucré.
l’ananas|l’ananas|L’ananas è maturo.|L’ananas est mûr.
l’anguria|la pastèque|L’anguria è fresca.|La pastèque est fraîche.
l’arancia|l’orange|Un’arancia succosa.|Une orange juteuse.
l’asparago|l’asperge|Asparagi con il burro.|Des asperges au beurre.
la banana|la banane|Mangio una banana.|Je mange une banane.
il broccolo|le brocoli|Pasta con i broccoli.|Des pâtes aux brocolis.
il carciofo|l’artichaut|Carciofi alla romana.|Des artichauts à la romaine.
la carota|la carotte|Una carota cruda.|Une carotte crue.
il cavolfiore|le chou-fleur|Il cavolfiore al forno.|Du chou-fleur au four.
il cavolo|le chou|Una zuppa di cavolo.|Une soupe au chou.
il cece|le pois chiche|Pasta e ceci.|Des pâtes aux pois chiches.
il cetriolo|le concombre|Un cetriolo fresco.|Un concombre frais.
la ciliegia|la cerise|Mi piacciono le ciliegie.|J’aime les cerises.
il fagiolo|le haricot|Fagioli e riso.|Des haricots et du riz.
il fico|la figue|Un fico maturo.|Une figue mûre.
la fragola|la fraise|Le fragole sono dolci.|Les fraises sont sucrées.
il fungo|le champignon|Pasta ai funghi.|Des pâtes aux champignons.
il kiwi|le kiwi|Il kiwi è ricco di vitamine.|Le kiwi est riche en vitamines.
il lampone|la framboise|Un dolce ai lamponi.|Un dessert aux framboises.
la lattuga|la laitue|Una foglia di lattuga.|Une feuille de laitue.
la lenticchia|la lentille|Una zuppa di lenticchie.|Une soupe de lentilles.
il limone|le citron|Succo di limone.|Du jus de citron.
il mandarino|la mandarine|Un mandarino dolce.|Une mandarine sucrée.
la melanzana|l’aubergine|Melanzane al forno.|Des aubergines au four.
il melone|le melon|Il melone è fresco.|Le melon est frais.
il mirtillo|la myrtille|Uno yogurt ai mirtilli.|Un yaourt aux myrtilles.
il peperone|le poivron|Un peperone rosso.|Un poivron rouge.
la pera|la poire|Una pera matura.|Une poire mûre.
la pesca|la pêche|La pesca è succosa.|La pêche est juteuse.
il pisello|le petit pois|Piselli freschi.|Des petits pois frais.
il pompelmo|le pamplemousse|Un succo di pompelmo.|Un jus de pamplemousse.
il porro|le poireau|Porri e patate.|Des poireaux et des pommes de terre.
la prugna|la prune|Marmellata di prugne.|De la confiture de prunes.
il ravanello|le radis|Ravanelli croccanti.|Des radis croquants.
il sedano|le céleri|Un gambo di sedano.|Une branche de céleri.
lo spinacio|l’épinard|Mangio gli spinaci.|Je mange des épinards.
l’uva|le raisin|Un grappolo d’uva.|Une grappe de raisin.
la zucca|la courge, le potiron|Una zuppa di zucca.|Une soupe de potiron.
la zucchina|la courgette|Zucchine alla griglia.|Des courgettes grillées.
#sport|Sport|ball|0
l’allenamento|l’entraînement|L’allenamento è alle sei.|L’entraînement est à six heures.
allenarsi|s’entraîner|Mi alleno ogni giorno.|Je m’entraîne chaque jour.
l’allenatore|l’entraîneur|L’allenatore parla alla squadra.|L’entraîneur parle à l’équipe.
l’arbitro|l’arbitre|L’arbitro fischia.|L’arbitre siffle.
l’atleta|l’athlète|L’atleta si allena molto.|L’athlète s’entraîne beaucoup.
l’atletica|l’athlétisme|Faccio atletica.|Je fais de l’athlétisme.
il campionato|le championnat|La squadra vince il campionato.|L’équipe gagne le championnat.
il campo|le terrain, le champ|Il campo è verde.|Le terrain est vert.
il ciclismo|le cyclisme|Il ciclismo è faticoso.|Le cyclisme est fatigant.
l’equitazione|l’équitation|L’equitazione è costosa.|L’équitation coûte cher.
la gara|la compétition, la course|La gara è domenica.|La compétition est dimanche.
il giocatore|le joueur|Il giocatore corre.|Le joueur court.
il gol|le but|Che bel gol !|Quel beau but !
la maratona|le marathon|Corre la maratona di Roma.|Il court le marathon de Rome.
la medaglia|la médaille|Una medaglia d’oro.|Une médaille d’or.
il nuoto|la natation|Il nuoto è il mio sport.|La natation est mon sport.
la palestra|la salle de sport|Vado in palestra.|Je vais à la salle de sport.
la palla|le ballon, la balle|Passa la palla !|Passe le ballon !
la pallacanestro|le basket|La pallacanestro è veloce.|Le basket est rapide.
la pallavolo|le volley-ball|Gioco a pallavolo.|Je joue au volley.
il pallone|le ballon (de foot)|Calcio il pallone.|Je tape dans le ballon.
il pareggio|le match nul|La partita finisce con un pareggio.|Le match se termine sur un nul.
la piscina|la piscine|Vado in piscina.|Je vais à la piscine.
il portiere|le gardien de but|Il portiere para il rigore.|Le gardien arrête le penalty.
il punteggio|le score|Il punteggio è due a uno.|Le score est de deux à un.
il record|le record|Ha battuto il record.|Il a battu le record.
il rigore|le penalty|L’arbitro fischia un rigore.|L’arbitre siffle un penalty.
lo sci|le ski|Lo sci è il mio sport preferito.|Le ski est mon sport préféré.
la sconfitta|la défaite|Una sconfitta difficile.|Une défaite difficile.
segnare|marquer (un but)|Segna un gol !|Il marque un but !
la squadra|l’équipe|La mia squadra vince.|Mon équipe gagne.
il tennis|le tennis|Gioco a tennis.|Je joue au tennis.
il tifoso|le supporter|I tifosi cantano.|Les supporters chantent.
la vela|la voile|Faccio un corso di vela.|Je fais un cours de voile.
vincere|gagner|Vogliamo vincere.|Nous voulons gagner.
la vittoria|la victoire|Che bella vittoria !|Quelle belle victoire !
lo yoga|le yoga|Faccio yoga ogni mattina.|Je fais du yoga tous les matins.
#banca|Banque et administration|bank|0
l’appuntamento|le rendez-vous|Ho un appuntamento alle tre.|J’ai un rendez-vous à trois heures.
aprire un conto|ouvrir un compte|Vorrei aprire un conto.|Je voudrais ouvrir un compte.
il bancomat|le distributeur de billets|Prelevo al bancomat.|Je retire de l’argent au distributeur.
la bolletta|la facture (gaz, électricité)|Pago la bolletta della luce.|Je paie la facture d’électricité.
il bonifico|le virement|Faccio un bonifico.|Je fais un virement.
il cambio|le change, le taux de change|Il cambio è favorevole.|Le taux de change est favorable.
la carta d’identità|la carte d’identité|Ecco la carta d’identità.|Voici la carte d’identité.
il certificato|le certificat|Mi serve un certificato.|J’ai besoin d’un certificat.
la coda|la file d’attente, la queue|C’è una lunga coda.|Il y a une longue file d’attente.
il codice|le code|Digito il codice.|Je tape le code.
il codice fiscale|le numéro fiscal|Mi dà il suo codice fiscale ?|Vous me donnez votre numéro fiscal ?
la commissione|les frais (bancaires)|La commissione è di un euro.|Les frais sont d’un euro.
il conto corrente|le compte courant|Apro un conto corrente.|J’ouvre un compte courant.
la dichiarazione dei redditi|la déclaration d’impôts|Preparo la dichiarazione dei redditi.|Je prépare ma déclaration d’impôts.
il documento|le document|Ho dimenticato il documento.|J’ai oublié le document.
l’estratto conto|le relevé de compte|Ricevo l’estratto conto ogni mese.|Je reçois le relevé de compte chaque mois.
la firma|la signature|Serve la firma.|La signature est nécessaire.
la fotocopia|la photocopie|Faccio una fotocopia del documento.|Je fais une photocopie du document.
il francobollo|le timbre|Mi serve un francobollo.|Il me faut un timbre.
l’indirizzo|l’adresse|Qual è il tuo indirizzo ?|Quelle est ton adresse ?
l’interesse|l’intérêt|Il tasso d’interesse è basso.|Le taux d’intérêt est bas.
il modulo|le formulaire|Compilo il modulo.|Je remplis le formulaire.
il mutuo|le prêt immobilier|Abbiamo un mutuo per la casa.|Nous avons un prêt pour la maison.
la pratica|le dossier (administratif)|La pratica è in corso.|Le dossier est en cours.
prelevare|retirer (de l’argent)|Devo prelevare.|Je dois retirer de l’argent.
il prestito|le prêt|Chiedo un prestito.|Je demande un prêt.
la raccomandata|la lettre recommandée|Spedisco una raccomandata.|J’envoie une lettre recommandée.
rinnovare|renouveler|Devo rinnovare il passaporto.|Je dois renouveler mon passeport.
il risparmio|l’épargne|Il risparmio cresce.|L’épargne augmente.
il saldo|le solde (du compte)|Controllo il saldo del conto.|Je vérifie le solde du compte.
lo sportello|le guichet|Vado allo sportello.|Je vais au guichet.
la tassa|la taxe, l’impôt|La tassa è alta.|La taxe est élevée.
il timbro|le tampon|Serve il timbro dell’ufficio.|Il faut le tampon du bureau.
l’ufficio postale|le bureau de poste|L’ufficio postale chiude alle due.|Le bureau de poste ferme à deux heures.
la valuta|la devise|Cambio la valuta all’aeroporto.|Je change des devises à l’aéroport.
versare|verser, déposer|Verso i soldi sul conto.|Je dépose l’argent sur le compte.
#hotel|Hôtel|bed|0
l’accappatoio|le peignoir|Un accappatoio bianco.|Un peignoir blanc.
l’agriturismo|le gîte à la ferme|Passiamo una settimana in agriturismo.|Nous passons une semaine dans un gîte à la ferme.
al completo|complet|L’albergo è al completo.|L’hôtel est complet.
l’aria condizionata|la climatisation|L’aria condizionata non funziona.|La climatisation ne marche pas.
l’ascensore|l’ascenseur|L’ascensore è rotto.|L’ascenseur est en panne.
l’asciugamano|la serviette de toilette|Mi serve un asciugamano.|Il me faut une serviette.
il bed and breakfast|la chambre d’hôtes|Dormiamo in un bed and breakfast.|Nous dormons dans une chambre d’hôtes.
la camera doppia|la chambre double|Una camera doppia, per favore.|Une chambre double, s’il vous plaît.
la camera matrimoniale|la chambre avec lit double|Vorrei una camera matrimoniale.|Je voudrais une chambre avec un grand lit.
la camera singola|la chambre simple|Vorrei una camera singola.|Je voudrais une chambre simple.
la caparra|l’acompte, les arrhes|Lascio una caparra.|Je verse un acompte.
la cassaforte|le coffre-fort|Metto il passaporto nella cassaforte.|Je mets le passeport dans le coffre-fort.
il check-out|le départ (de l’hôtel)|Il check-out è entro le undici.|Il faut libérer la chambre avant onze heures.
la conferma|la confirmation|Ho ricevuto la conferma della prenotazione.|J’ai reçu la confirmation de la réservation.
la culla|le lit pour bébé|Avete una culla per il bambino ?|Avez-vous un lit pour bébé ?
il deposito bagagli|la consigne à bagages|Lascio le valigie al deposito bagagli.|Je laisse les valises à la consigne.
il facchino|le bagagiste|Il facchino porta le valigie.|Le bagagiste porte les valises.
la mezza pensione|la demi-pension|Prendiamo la mezza pensione.|Nous prenons la demi-pension.
il minibar|le minibar|Il minibar è vuoto.|Le minibar est vide.
la pensione completa|la pension complète|Vorrei la pensione completa.|Je voudrais la pension complète.
il phon|le sèche-cheveux|Il phon è nel bagno.|Le sèche-cheveux est dans la salle de bain.
il piano|l’étage, le plan|Siamo al terzo piano.|Nous sommes au troisième étage.
la pulizia|le ménage|La pulizia della camera è alle dieci.|Le ménage de la chambre est fait à dix heures.
la reception|la réception|Chiedo alla reception.|Je demande à la réception.
il sapone|le savon|Il sapone è nel bagno.|Le savon est dans la salle de bain.
lasciare la camera|quitter la chambre|Lasciamo la camera alle dieci.|Nous quittons la chambre à dix heures.
il servizio in camera|le service en chambre|Ordino il servizio in camera.|Je commande le service en chambre.
la sveglia|le réveil|Vorrei la sveglia alle sette.|Je voudrais être réveillé à sept heures.
la tariffa|le tarif|La tariffa è bassa.|Le tarif est bas.
la tassa di soggiorno|la taxe de séjour|La tassa di soggiorno è di due euro.|La taxe de séjour est de deux euros.
la terrazza|la terrasse|La colazione è servita in terrazza.|Le petit-déjeuner est servi sur la terrasse.
la vista|la vue|Una camera con vista mare.|Une chambre avec vue sur la mer.
il wifi|le wifi|C’è il wifi gratuito ?|Y a-t-il du wifi gratuit ?
#feste|Fêtes et traditions|gift|0
l’albero di Natale|le sapin de Noël|Decoriamo l’albero di Natale.|Nous décorons le sapin de Noël.
l’anniversario|l’anniversaire (de mariage)|Oggi è il nostro anniversario di matrimonio.|Aujourd’hui, c’est notre anniversaire de mariage.
il ballo|le bal, la danse|Il ballo inizia alle nove.|Le bal commence à neuf heures.
il battesimo|le baptême|Il battesimo è domenica.|Le baptême est dimanche.
il brindisi|le toast|Facciamo un brindisi !|Portons un toast !
la candela|la bougie|Una candela accesa.|Une bougie allumée.
il Capodanno|le Nouvel An|Festeggiamo il Capodanno.|Nous fêtons le Nouvel An.
il Carnevale|le carnaval|Il Carnevale di Venezia è famoso.|Le carnaval de Venise est célèbre.
decorare|décorer|Decoriamo la casa.|Nous décorons la maison.
l’Epifania|l’Épiphanie|La Befana arriva all’Epifania.|La Befana arrive à l’Épiphanie.
Ferragosto|le 15 août|A Ferragosto tutti vanno al mare.|Le 15 août, tout le monde va à la mer.
festeggiare|fêter|Festeggiamo insieme.|Nous fêtons ensemble.
il fuoco d’artificio|le feu d’artifice|I fuochi d’artificio sono belli.|Le feu d’artifice est beau.
il giorno festivo|le jour férié|Il primo maggio è un giorno festivo.|Le premier mai est un jour férié.
l’invito|l’invitation|Ho ricevuto un invito.|J’ai reçu une invitation.
la maschera|le masque|Una maschera veneziana.|Un masque vénitien.
il matrimonio|le mariage|Il matrimonio è a giugno.|Le mariage est en juin.
il Natale|Noël|Il Natale è il venticinque dicembre.|Noël est le vingt-cinq décembre.
invitare|inviter|Ti invito alla mia festa.|Je t’invite à ma fête.
l’onomastico|la fête (du prénom)|Oggi è il mio onomastico.|Aujourd’hui, c’est ma fête.
l’ospite|l’invité, l’hôte|L’ospite arriva alle otto.|L’invité arrive à huit heures.
il panettone|le panettone|A Natale mangiamo il panettone.|À Noël, nous mangeons du panettone.
la Pasqua|Pâques|A Pasqua mangiamo l’agnello.|À Pâques, nous mangeons de l’agneau.
il presepe|la crèche|Facciamo il presepe.|Nous faisons la crèche.
la processione|la procession|La processione passa in piazza.|La procession passe sur la place.
il regalo|le cadeau|Un regalo per te.|Un cadeau pour toi.
la sagra|la fête de village|Andiamo alla sagra del paese.|Nous allons à la fête du village.
la sfilata|le défilé|La sfilata di Carnevale.|Le défilé du carnaval.
la sposa|la mariée|La sposa è bellissima.|La mariée est très belle.
lo sposo|le marié|Lo sposo è emozionato.|Le marié est ému.
la tradizione|la tradition|È una tradizione antica.|C’est une tradition ancienne.
l’uovo di Pasqua|l’œuf de Pâques|Un uovo di Pasqua di cioccolato.|Un œuf de Pâques en chocolat.
la Vigilia di Natale|la veille de Noël|La Vigilia di Natale ceniamo in famiglia.|La veille de Noël, nous dînons en famille.
#bricolage|Bricolage et outils|wrench|0
l’attrezzo|l’outil|Un attrezzo utile.|Un outil utile.
avvitare|visser|Avvito la vite.|Je visse la vis.
il buco|le trou|C’è un buco nel muro.|Il y a un trou dans le mur.
il bullone|le boulon|Stringo il bullone.|Je serre le boulon.
il cacciavite|le tournevis|Il cacciavite è sul tavolo.|Le tournevis est sur la table.
la carta vetrata|le papier de verre|Uso la carta vetrata.|J’utilise du papier de verre.
la cassetta degli attrezzi|la boîte à outils|Dov’è la cassetta degli attrezzi ?|Où est la boîte à outils ?
la chiave inglese|la clé à molette|Mi passi la chiave inglese ?|Tu me passes la clé à molette ?
il chiodo|le clou|Un chiodo nel muro.|Un clou dans le mur.
la colla|la colle|Serve la colla.|Il faut de la colle.
la corda|la corde|Una corda lunga.|Une longue corde.
costruire|construire|Costruiamo una casa.|Nous construisons une maison.
il ferro|le fer|Una porta di ferro.|Une porte en fer.
il filo|le fil|Un filo di ferro.|Un fil de fer.
la lampadina|l’ampoule|Cambio la lampadina.|Je change l’ampoule.
il legno|le bois|Un tavolo di legno.|Une table en bois.
il martello|le marteau|Prendo il martello.|Je prends le marteau.
il metallo|le métal|Un tubo di metallo.|Un tube en métal.
il mobile|le meuble|Un mobile di legno.|Un meuble en bois.
montare|monter, assembler|Monto un mobile.|Je monte un meuble.
il muro|le mur (extérieur)|Il muro è alto.|Le mur est haut.
il nastro adesivo|le ruban adhésif|Chiudo la scatola con il nastro adesivo.|Je ferme la boîte avec du ruban adhésif.
incollare|coller|Incollo i due pezzi.|Je colle les deux morceaux.
il pennello|le pinceau|Il pennello è sporco.|Le pinceau est sale.
la pinza|la pince|Prendo la pinza.|Je prends la pince.
la presa|la prise (électrique)|La presa non funziona.|La prise ne marche pas.
riparare|réparer|Devo riparare la bici.|Je dois réparer le vélo.
la scala|l’échelle, l’escalier|Salgo sulla scala.|Je monte sur l’échelle.
la sega|la scie|La sega taglia il legno.|La scie coupe le bois.
tagliare|couper|Taglio il legno.|Je coupe le bois.
il trapano|la perceuse|Uso il trapano per fare un buco.|J’utilise la perceuse pour faire un trou.
il tubo|le tuyau, le tube|Il tubo perde acqua.|Le tuyau fuit.
la vernice|la peinture, le vernis|Compro la vernice.|J’achète de la peinture.
verniciare|peindre, vernir|Vernicio la porta.|Je peins la porte.
la vite|la vis|Stringo la vite.|Je serre la vis.`
.split('\n').forEach(function(l){
 if(!l)return;
 const p=l.split('|');
 if(l[0]==='#'){const k=p[0].slice(1);WC[k]={n:p[1],w:[]};if(p[3]==='1')WC[k].adj=1;IC[k]=p[2];this.k=k;return}
 WC[this.k].w.push([p[0],p[1],p[2]]);TR[p[0]]=p[3];
},{});
