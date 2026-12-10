// Données : vocabulaire par catégorie (WC), pluriels irréguliers (PLO), mots sans pluriel (NP),
// traductions des phrases d’exemple (TR). Pour ajouter des mots, ajouter un bloc « #catégorie » à la fin.
const WORDS=[
["il biglietto","le billet","Ho comprato due biglietti."],["la colazione","le petit-déjeuner","A colazione bevo un caffè."],["imparare","apprendre","Voglio imparare l’italiano."],["dimenticare","oublier","Ho dimenticato le chiavi."],["la settimana","la semaine","Ci vediamo la settimana prossima."],["volentieri","volontiers","Vengo volentieri !"],["stanco/a","fatigué(e)","Sono stanca dopo il lavoro."],["il compleanno","l’anniversaire","Domani è il mio compleanno."],["la chiave","la clé","Dove hai messo la chiave ?"],["presto","tôt, vite","Mi alzo presto."],["tardi","tard","Siamo arrivati tardi."],["ancora","encore","Vuoi ancora un po’ di pane ?"],['Ascolta ! (tu)','Écoute !','Ascolta bene.'],['Aspetti ! (Lei)','Attendez !','Aspetti un momento, per favore.'],['Dimmi !','Dis-moi !','Dimmi la verità.'],['Mi dica (Lei)','Dites-moi','Mi dica, signora.']];
const WC={general:{n:'Général',w:WORDS},
casa:{n:'Maison',w:[['la casa','la maison','La mia casa è piccola.'],['la cucina','la cuisine','Cucino in cucina.'],['la camera','la chambre','La camera è grande.'],['il bagno','la salle de bain','Il bagno è a destra.'],['la finestra','la fenêtre','Apri la finestra !'],['la porta','la porte','Chiudi la porta.'],['il tavolo','la table','Il tavolo è in cucina.'],['il letto','le lit','Il letto è comodo.']]},
viaggio:{n:'Voyage',w:[['la valigia','la valise','Ho preparato la valigia.'],['il passaporto','le passeport','Ho dimenticato il passaporto.'],['la prenotazione','la réservation','Ho una prenotazione.'],['l’albergo','l’hôtel','L’albergo è vicino al mare.'],['la spiaggia','la plage','Andiamo in spiaggia.'],['la mappa','la carte, le plan','Hai una mappa ?'],['partire','partir','Partiamo domani.'],['la vacanza','les vacances','Sono in vacanza.']]},
trasporti:{n:'Transport',w:[['il treno','le train','Il treno parte alle otto.'],['l’autobus','le bus','Prendo l’autobus.'],['la macchina','la voiture','Vado in macchina.'],['la bicicletta','le vélo','Vado in bicicletta.'],['l’aereo','l’avion','L’aereo è in ritardo.'],['la stazione','la gare','Dov’è la stazione ?'],['la fermata','l’arrêt','La fermata è qui.'],['il ritardo','le retard','Il treno ha venti minuti di ritardo.']]},
cibo:{n:'Nourriture',w:[['il pane','le pain','Vorrei del pane.'],['l’acqua','l’eau','Un bicchiere d’acqua.'],['il formaggio','le fromage','Mi piace il formaggio.'],['la carne','la viande','Non mangio carne.'],['il pesce','le poisson','Il pesce è fresco.'],['la frutta','les fruits','Mangio molta frutta.'],['il conto','l’addition','Il conto, per favore.'],['la cena','le dîner','La cena è pronta.']]},
citta:{n:'Ville',w:[['la strada','la rue','La strada è lunga.'],['la piazza','la place','Ci vediamo in piazza.'],['il negozio','le magasin','Il negozio è chiuso.'],['la chiesa','l’église','La chiesa è antica.'],['il ponte','le pont','Attraversa il ponte.'],['il mercato','le marché','Vado al mercato.'],['a destra','à droite','Gira a destra.'],['dritto','tout droit','Vai dritto.']]},
famiglia:{n:'Famille',w:[['la madre','la mère','Mia madre cucina bene.'],['il padre','le père','Mio padre lavora molto.'],['il fratello','le frère','Ho un fratello.'],['la sorella','la sœur','Mia sorella è simpatica.'],['il nonno','le grand-père','Il nonno racconta storie.'],['la nonna','la grand-mère','La nonna fa la pasta.'],['il figlio','le fils','Suo figlio ha sei anni.'],['lo zio','l’oncle','Lo zio abita a Milano.']]},
lavoro:{n:'Travail',w:[['il lavoro','le travail','Il lavoro è interessante.'],['l’ufficio','le bureau','Sono in ufficio.'],['il collega','le collègue','Il mio collega è gentile.'],['la riunione','la réunion','La riunione inizia alle nove.'],['il capo','le chef','Il capo è in viaggio.'],['lo stipendio','le salaire','Lo stipendio arriva domani.'],['la scadenza','l’échéance','La scadenza è venerdì.'],['lavorare','travailler','Lavoro da casa.']]},
corpo:{n:'Corps et santé',w:[['la testa','la tête','Ho mal di testa.'],['la mano','la main','Lavati le mani !'],['il piede','le pied','Ho male al piede.'],['il braccio','le bras','Mi fa male il braccio.'],['gli occhi','les yeux','Ha gli occhi azzurri.'],['la schiena','le dos','Mi fa male la schiena.'],['il medico','le médecin','Chiamo il medico.'],['la farmacia','la pharmacie','La farmacia è aperta.']]},
vestiti:{n:'Vêtements',w:[['la camicia','la chemise','Porto una camicia bianca.'],['i pantaloni','le pantalon','I pantaloni sono nuovi.'],['la giacca','la veste','Prendo la giacca.'],['le scarpe','les chaussures','Le scarpe sono comode.'],['il cappotto','le manteau','Fa freddo : metti il cappotto.'],['la gonna','la jupe','Questa gonna è bella.'],['il vestito','la robe','Un vestito rosso.'],['i calzini','les chaussettes','Cerco i calzini.']]},
meteo:{n:'Météo',w:[['il sole','le soleil','C’è il sole.'],['la pioggia','la pluie','La pioggia non smette.'],['la neve','la neige','In montagna c’è la neve.'],['il vento','le vent','Oggi c’è molto vento.'],['la nuvola','le nuage','Una nuvola nera.'],['il freddo','le froid','Ho freddo.'],['il caldo','la chaleur','Fa caldo in estate.'],['il mare','la mer','Il mare è calmo.']]},
svago:{n:'Loisirs',w:[['il libro','le livre','Leggo un libro.'],['il film','le film','Guardiamo un film.'],['la musica','la musique','Ascolto musica.'],['il calcio','le football','Giochiamo a calcio.'],['nuotare','nager','Mi piace nuotare.'],['correre','courir','Corro ogni mattina.'],['cucinare','cuisiner','Amo cucinare.'],['la passeggiata','la promenade','Facciamo una passeggiata.']]},
tempo:{n:'Temps',w:[['oggi','aujourd’hui','Oggi studio italiano.'],['domani','demain','Domani lavoro.'],['ieri','hier','Ieri ero stanco.'],['la mattina','le matin','La mattina bevo il caffè.'],['la sera','le soir','La sera leggo.'],['lunedì','lundi','Lunedì ho una riunione.'],['il mese','le mois','Il mese prossimo parto.'],['l’anno','l’année','Quest’anno imparo l’italiano.']]},
spesa:{n:'Courses',w:[['il supermercato','le supermarché','Vado al supermercato.'],['il prezzo','le prix','Qual è il prezzo ?'],['i soldi','l’argent','Non ho soldi.'],['costare','coûter','Quanto costa ?'],['troppo caro','trop cher','È troppo caro.'],['lo sconto','la réduction','C’è uno sconto.'],['la borsa','le sac','Ho dimenticato la borsa.'],['comprare','acheter','Voglio comprare un libro.']]},
animali:{n:'Animaux',w:[['il cane','le chien','Il cane abbaia.'],['il gatto','le chat','Il gatto dorme.'],['l’uccello','l’oiseau','L’uccello canta.'],['il cavallo','le cheval','Un cavallo bianco.'],['la mucca','la vache','La mucca mangia l’erba.'],['il coniglio','le lapin','Il coniglio è piccolo.'],['la pecora','le mouton','Una pecora nel prato.'],['il leone','le lion','Il leone è forte.']]},
numeri:{n:'Nombres',w:[['zero','zéro','Ho zero euro.'],['uno','un, une','Ho un fratello.'],['due','deux','Ho due fratelli.'],['tre','trois','Siamo in tre.'],['cinque','cinq','Sono le cinque.'],['dieci','dix','Dieci minuti.'],['venti','vingt','Ho venti anni.'],['cinquanta','cinquante','Costa cinquanta euro.'],['cento','cent','Cento grazie !'],['mille','mille','Mille volte.']]}};
const MORE={
general:[['grazie','merci','Grazie mille !'],['per favore','s’il vous plaît','Un caffè, per favore.'],['scusi','excusez-moi','Scusi, dov’è la stazione ?'],['sempre','toujours','Mangio sempre qui.'],['mai','jamais','Non vado mai al mare.'],['spesso','souvent','Vado spesso al cinema.'],['bene','bien','Sto bene.'],['male','mal','Mi sento male.'],['forse','peut-être','Forse domani.'],['già','déjà','Ho già mangiato.']],
casa:[['il divano','le canapé','Mi siedo sul divano.'],['la lampada','la lampe','Accendi la lampada.'],['l’armadio','l’armoire','I vestiti sono nell’armadio.'],['il frigorifero','le réfrigérateur','Il latte è nel frigorifero.'],['il giardino','le jardin','Giochiamo in giardino.'],['il balcone','le balcon','Bevo il caffè sul balcone.'],['le scale','l’escalier','Salgo le scale.'],['lo specchio','le miroir','Mi guardo allo specchio.']],
viaggio:[['l’aeroporto','l’aéroport','Siamo all’aeroporto.'],['il bagaglio','le bagage','Il bagaglio è pesante.'],['la dogana','la douane','Passiamo la dogana.'],['il museo','le musée','Visitiamo il museo.'],['la guida','le guide','La guida parla italiano.'],['prenotare','réserver','Vorrei prenotare un tavolo.'],['tornare','revenir, rentrer','Torniamo domenica.'],['il viaggio','le voyage','Buon viaggio !']],
trasporti:[['il taxi','le taxi','Chiamo un taxi.'],['il binario','le quai','Il treno parte dal binario tre.'],['l’orario','l’horaire','Qual è l’orario ?'],['il traghetto','le ferry','Prendiamo il traghetto.'],['la patente','le permis de conduire','Ho la patente.'],['la benzina','l’essence','Manca la benzina.'],['il semaforo','le feu','Gira al semaforo.'],['guidare','conduire','Guido ogni giorno.']],
cibo:[['il latte','le lait','Bevo il latte.'],['il caffè','le café','Un caffè, per favore.'],['il vino','le vin','Un bicchiere di vino.'],['il riso','le riz','Mangio il riso.'],['l’uovo','l’œuf','Un uovo sodo.'],['la verdura','les légumes','Mangio la verdura.'],['il dolce','le dessert','Prendo un dolce.'],['il pranzo','le déjeuner','Il pranzo è all’una.']],
citta:[['il ristorante','le restaurant','Il ristorante è pieno.'],['la banca','la banque','La banca è chiusa.'],['l’ospedale','l’hôpital','L’ospedale è vicino.'],['la scuola','l’école','La scuola inizia alle otto.'],['il parco','le parc','Corro nel parco.'],['l’incrocio','le carrefour','Gira all’incrocio.'],['il quartiere','le quartier','Il quartiere è tranquillo.'],['la posta','la poste','Vado alla posta.']],
famiglia:[['il marito','le mari','Mio marito è italiano.'],['la moglie','l’épouse, la femme','Mia moglie lavora qui.'],['la zia','la tante','Mia zia abita a Torino.'],['il cugino','le cousin','Mio cugino ha dieci anni.'],['i genitori','les parents','I miei genitori sono a casa.'],['i bambini','les enfants','I bambini giocano.'],['il nipote','le neveu, le petit-fils','Mio nipote studia.'],['l’amico','l’ami','Un amico mi aspetta.']],
lavoro:[['il contratto','le contrat','Firmo il contratto.'],['il cliente','le client','Il cliente è arrivato.'],['il progetto','le projet','Il progetto è pronto.'],['il direttore','le directeur','Il direttore è in riunione.'],['le ferie','les congés','Sono in ferie.'],['il colloquio','l’entretien','Ho un colloquio domani.'],['il computer','l’ordinateur','Il computer è lento.'],['guadagnare','gagner de l’argent','Guadagno abbastanza.']],
corpo:[['il naso','le nez','Ho il naso chiuso.'],['la bocca','la bouche','Apri la bocca.'],['il cuore','le cœur','Il cuore batte forte.'],['la gamba','la jambe','Mi fa male la gamba.'],['il dito','le doigt','Ho un dito rotto.'],['la pancia','le ventre','Ho mal di pancia.'],['la gola','la gorge','Ho mal di gola.'],['la febbre','la fièvre','Ho la febbre.']],
vestiti:[['la maglietta','le t-shirt','Porto una maglietta blu.'],['il maglione','le pull','Il maglione è caldo.'],['i jeans','le jean','Metto i jeans.'],['il cappello','le chapeau','Un cappello di paglia.'],['la cintura','la ceinture','La cintura è nera.'],['gli occhiali','les lunettes','Cerco gli occhiali.'],['la sciarpa','l’écharpe','Metti la sciarpa.'],['i guanti','les gants','Non trovo i guanti.']],
meteo:[['la temperatura','la température','La temperatura sale.'],['la tempesta','la tempête','C’è una tempesta.'],['il temporale','l’orage','Arriva un temporale.'],['la nebbia','le brouillard','C’è molta nebbia.'],['l’arcobaleno','l’arc-en-ciel','Guarda l’arcobaleno !'],['il cielo','le ciel','Il cielo è sereno.'],['la stagione','la saison','La stagione calda.'],['piovere','pleuvoir','Piove tutto il giorno.']],
svago:[['il teatro','le théâtre','Andiamo a teatro.'],['il concerto','le concert','Il concerto è stasera.'],['la festa','la fête','Ci vediamo alla festa.'],['ballare','danser','Mi piace ballare.'],['cantare','chanter','Canto sotto la doccia.'],['disegnare','dessiner','Disegno ogni sera.'],['giocare','jouer','I bambini giocano.'],['la foto','la photo','Scatto una foto.']],
tempo:[['il giorno','le jour','Che giorno è oggi ?'],['la notte','la nuit','Di notte dormo.'],['il pomeriggio','l’après-midi','Nel pomeriggio studio.'],['adesso','maintenant','Adesso parlo italiano.'],['l’estate','l’été','L’estate è calda.'],['l’inverno','l’hiver','L’inverno è freddo.'],['la primavera','le printemps','La primavera è bella.'],['l’autunno','l’automne','In autunno piove.']],
spesa:[['il carrello','le chariot','Prendo un carrello.'],['la cassa','la caisse','Pago alla cassa.'],['il resto','la monnaie','Tenga il resto.'],['la carta di credito','la carte de crédit','Pago con la carta di credito.'],['i contanti','l’argent liquide','Pago in contanti.'],['lo scontrino','le ticket de caisse','Ecco lo scontrino.'],['i saldi','les soldes','Sono iniziati i saldi.'],['pagare','payer','Posso pagare qui ?']],
animali:[['l’orso','l’ours','L’orso dorme in inverno.'],['il lupo','le loup','Il lupo vive nel bosco.'],['la volpe','le renard','La volpe è astuta.'],['la tartaruga','la tortue','La tartaruga è lenta.'],['il topo','la souris','Un topo in cucina.'],['la farfalla','le papillon','Una farfalla gialla.'],['l’ape','l’abeille','L’ape fa il miele.'],['il maiale','le cochon','Il maiale è nella fattoria.']],
numeri:[['quattro','quatre','Ho quattro gatti.'],['sei','six','Sono le sei.'],['sette','sept','Sette giorni.'],['otto','huit','Siamo in otto.'],['nove','neuf','Ho nove anni.'],['quindici','quinze','Quindici minuti.'],['trenta','trente','Costa trenta euro.'],['quaranta','quarante','Ho quaranta anni.'],['sessanta','soixante','Sessanta secondi.'],['settanta','soixante-dix','Mia nonna ha settanta anni.'],['ottanta','quatre-vingts','Ottanta persone.'],['novanta','quatre-vingt-dix','Novanta per cento.']]};
Object.keys(MORE).forEach(k=>WC[k].w.push(...MORE[k]));
const MORE2={
general:[['sì','oui','Sì, grazie.'],['no','non','No, grazie.'],['prego','je vous en prie','Prego, si accomodi.'],['piacere','enchanté','Piacere di conoscerla.'],['ciao','salut','Ciao, come stai ?'],['buongiorno','bonjour','Buongiorno, signora.'],['arrivederci','au revoir','Arrivederci !'],['la parola','le mot','Non conosco questa parola.'],['il problema','le problème','Nessun problema.']],
casa:[['la parete','le mur','La parete è bianca.'],['il soffitto','le plafond','Il soffitto è alto.'],['il tetto','le toit','Il tetto è rosso.'],['la scrivania','le bureau (meuble)','Lavoro alla scrivania.'],['il tappeto','le tapis','Il tappeto è morbido.'],['la doccia','la douche','Faccio la doccia.'],['il cuscino','le coussin','Un cuscino sul divano.']],
viaggio:[['la stanza','la pièce, la chambre','La stanza è pulita.'],['la cartolina','la carte postale','Scrivo una cartolina.'],['il ricordo','le souvenir','Compro un ricordo.'],['la meta','la destination','La meta è Venezia.'],['il turista','le touriste','Un turista chiede la strada.'],['il soggiorno','le séjour','Buon soggiorno !'],['il campeggio','le camping','Andiamo in campeggio.']],
trasporti:[['l’autostrada','l’autoroute','L’autostrada è libera.'],['il pedaggio','le péage','Pago il pedaggio.'],['la moto','la moto','Vado in moto.'],['lo scooter','le scooter','Uso lo scooter.'],['la nave','le bateau, le navire','La nave parte stasera.'],['la barca','le bateau, la barque','Una barca a vela.'],['il camion','le camion','Il camion è fermo.']],
cibo:[['il burro','le beurre','Burro e marmellata.'],['l’olio','l’huile','Olio d’oliva.'],['il sale','le sel','Passami il sale.'],['la zuppa','la soupe','La zuppa è calda.'],['l’insalata','la salade','Mangio un’insalata.'],['la birra','la bière','Una birra fredda.'],['il succo','le jus','Un succo d’arancia.'],['la mela','la pomme','Mangio una mela.']],
citta:[['la biblioteca','la bibliothèque','La biblioteca è silenziosa.'],['la fontana','la fontaine','La fontana è antica.'],['il castello','le château','Visitiamo il castello.'],['il palazzo','l’immeuble, le palais','Un palazzo storico.'],['il marciapiede','le trottoir','Cammino sul marciapiede.'],['il centro','le centre','Il centro è bello.'],['la periferia','la banlieue','Abito in periferia.']],
famiglia:[['la famiglia','la famille','La mia famiglia è grande.'],['il ragazzo','le garçon','Il ragazzo corre.'],['la ragazza','la fille','La ragazza sorride.'],['il parente','le parent (famille)','Un parente viene a trovarci.'],['il vicino','le voisin','Il vicino è gentile.'],['il gemello','le jumeau','Ha un fratello gemello.'],['il cognato','le beau-frère','Mio cognato è medico.']],
lavoro:[['l’azienda','l’entreprise','L’azienda assume.'],['la ditta','la société','La ditta è piccola.'],['il turno','le tour de service','Ho il turno di notte.'],['la fattura','la facture','Invio la fattura.'],['la telefonata','l’appel téléphonique','Ho una telefonata.'],['la pausa','la pause','Facciamo una pausa.'],['lo sciopero','la grève','C’è uno sciopero.'],['assumere','embaucher','Vogliono assumere due persone.']],
corpo:[['la spalla','l’épaule','Mi fa male la spalla.'],['il ginocchio','le genou','Ho male al ginocchio.'],['il collo','le cou','Ho il collo rigido.'],['il dente','la dent','Mi fa male un dente.'],['l’orecchio','l’oreille','Mi fa male l’orecchio.'],['il viso','le visage','Lavo il viso.'],['i capelli','les cheveux','Ha i capelli lunghi.'],['la lingua','la langue','Mi sono morso la lingua.']],
vestiti:[['il pigiama','le pyjama','Metto il pigiama.'],['la cravatta','la cravate','Una cravatta blu.'],['l’ombrello','le parapluie','Prendi l’ombrello !'],['la tuta','le survêtement','Corro in tuta.'],['lo stivale','la botte','Stivali di pelle.'],['il sandalo','la sandale','Porto i sandali.'],['il costume da bagno','le maillot de bain','Ho il costume da bagno.']],
meteo:[['il fulmine','l’éclair','Un fulmine illumina il cielo.'],['il tuono','le tonnerre','Sento il tuono.'],['la brezza','la brise','Una brezza leggera.'],['il ghiaccio','la glace','Il ghiaccio si scioglie.'],['la grandine','la grêle','Cade la grandine.'],['il clima','le climat','Il clima è mite.'],['la previsione','la prévision','Guardo le previsioni.']],
svago:[['la pittura','la peinture','Mi piace la pittura.'],['il cinema','le cinéma','Andiamo al cinema.'],['la mostra','l’exposition','Visito una mostra.'],['il gioco','le jeu','Un gioco di carte.'],['lo sport','le sport','Faccio sport.'],['la gita','l’excursion','Facciamo una gita.'],['sciare','skier','Mi piace sciare.']],
tempo:[['l’ora','l’heure','Che ora è ?'],['il minuto','la minute','Un minuto, per favore.'],['il secondo','la seconde','Aspetta un secondo.'],['martedì','mardi','Martedì ho lezione.'],['mercoledì','mercredi','Mercoledì vado al mercato.'],['giovedì','jeudi','Giovedì cucino.'],['venerdì','vendredi','Venerdì parto.'],['sabato','samedi','Sabato dormo fino a tardi.'],['domenica','dimanche','Domenica riposo.'],['il fine settimana','le week-end','Buon fine settimana !']],
spesa:[['il portafoglio','le portefeuille','Ho perso il portafoglio.'],['la moneta','la pièce de monnaie','Ho una moneta da due euro.'],['la banconota','le billet de banque','Una banconota da dieci euro.'],['la taglia','la taille','Che taglia porta ?'],['il commesso','le vendeur','Chiedo al commesso.'],['la vetrina','la vitrine','Guardo la vetrina.'],['la lista','la liste','Ho la lista della spesa.']],
animali:[['l’elefante','l’éléphant','L’elefante è enorme.'],['la scimmia','le singe','La scimmia salta.'],['il serpente','le serpent','Il serpente è lungo.'],['la rana','la grenouille','La rana salta.'],['il delfino','le dauphin','Il delfino nuota.'],['l’aquila','l’aigle','L’aquila vola alto.'],['la gallina','la poule','La gallina fa le uova.']],
numeri:[['undici','onze','Ho undici anni.'],['dodici','douze','Sono le dodici.'],['tredici','treize','Tredici persone.'],['quattordici','quatorze','Quattordici giorni.'],['sedici','seize','Ho sedici anni.'],['diciassette','dix-sept','Diciassette euro.'],['diciotto','dix-huit','Diciotto anni.'],['diciannove','dix-neuf','Diciannove giorni.'],['ventuno','vingt et un','Ventuno candeline.'],['duecento','deux cents','Duecento grammi.']]};
Object.keys(MORE2).forEach(k=>WC[k].w.push(...MORE2[k]));
Object.assign(WC,{
colori:{n:'Couleurs',adj:1,w:[['rosso','rouge','Una macchina rossa.'],['blu','bleu','Il mare è blu.'],['verde','vert','L’erba è verde.'],['giallo','jaune','Un fiore giallo.'],['nero','noir','Un gatto nero.'],['bianco','blanc','La neve è bianca.'],['grigio','gris','Il cielo è grigio.'],['arancione','orange','Un’arancia arancione.'],['rosa','rose','Una camicia rosa.'],['marrone','marron','Scarpe marroni.'],['il colore','la couleur','Qual è il tuo colore preferito ?']]},
scuola:{n:'École',w:[['la lezione','la leçon','La lezione inizia ora.'],['il professore','le professeur','Il professore spiega.'],['lo studente','l’étudiant','Lo studente ascolta.'],['il quaderno','le cahier','Scrivo sul quaderno.'],['la penna','le stylo','Hai una penna ?'],['la matita','le crayon','Disegno con la matita.'],['l’esame','l’examen','Domani ho un esame.'],['il compito','le devoir','Faccio i compiti.'],['la domanda','la question','Ho una domanda.'],['la risposta','la réponse','La risposta è giusta.'],['studiare','étudier','Studio italiano.'],['la lavagna','le tableau noir','Scrivi alla lavagna.']]},
emozioni:{n:'Émotions',adj:1,w:[['felice','heureux, heureuse','Sono felice.'],['triste','triste','Oggi sono triste.'],['arrabbiato/a','en colère','È arrabbiato con me.'],['contento/a','content(e)','Sono contenta del regalo.'],['preoccupato/a','inquiet, inquiète','Sono preoccupato.'],['annoiato/a','ennuyé(e)','Mi sento annoiata.'],['sorpreso/a','surpris(e)','Sono sorpreso !'],['nervoso/a','nerveux, nerveuse','Sono nervosa prima dell’esame.'],['calmo/a','calme','Resta calmo.'],['innamorato/a','amoureux, amoureuse','È innamorata di lui.'],['la paura','la peur','Ho paura.'],['la gioia','la joie','Che gioia !']]},
verbi:{n:'Verbes courants',w:[['mangiare','manger','Mangio una pizza.'],['bere','boire','Bevo acqua.'],['dormire','dormir','Dormo otto ore.'],['leggere','lire','Leggo un libro.'],['scrivere','écrire','Scrivo una mail.'],['capire','comprendre','Non capisco.'],['sapere','savoir','Non so la risposta.'],['potere','pouvoir','Posso entrare ?'],['dovere','devoir','Devo andare.'],['vedere','voir','Vedo il mare.'],['sentire','entendre, sentir','Non sento niente.'],['aprire','ouvrir','Apro la porta.'],['chiudere','fermer','Chiudo la finestra.'],['aspettare','attendre','Aspetto l’autobus.'],['abitare','habiter','Abito a Parigi.'],['amare','aimer','Amo la musica.']]},
natura:{n:'Nature',w:[['l’albero','l’arbre','Un albero alto.'],['il fiore','la fleur','Un fiore rosso.'],['la montagna','la montagne','Andiamo in montagna.'],['il fiume','le fleuve, la rivière','Il fiume è largo.'],['il lago','le lac','Il lago è tranquillo.'],['il bosco','la forêt','Passeggiamo nel bosco.'],['la collina','la colline','Una casa sulla collina.'],['la foglia','la feuille','Una foglia verde.'],['la luna','la lune','La luna è piena.'],['la stella','l’étoile','Una stella cadente.'],['il mondo','le monde','Viaggio nel mondo.'],['l’isola','l’île','Un’isola piccola.']]},
tecno:{n:'Technologie',w:[['il telefono','le téléphone','Il telefono squilla.'],['lo schermo','l’écran','Lo schermo è rotto.'],['la tastiera','le clavier','La tastiera è nuova.'],['il sito','le site','Visito il sito.'],['la rete','le réseau','La rete non funziona.'],['il messaggio','le message','Ricevo un messaggio.'],['l’applicazione','l’application','Scarico un’applicazione.'],['la batteria','la batterie','La batteria è scarica.'],['il caricatore','le chargeur','Dov’è il caricatore ?'],['il cavo','le câble','Un cavo lungo.'],['la mail','le courriel','Invio una mail.']]}});
WC.espressioni={n:'Expressions',w:[['Come va ?','Comment ça va ?','Ciao, come va ?'],['Tutto bene ?','Tout va bien ?','Sì, tutto bene !'],['Va bene','D’accord','Va bene, ci vediamo alle otto.'],['Certo !','Bien sûr !','Mi aiuti ? Certo !'],['Benissimo !','Très bien !','Come stai ? Benissimo !'],['Ci vediamo !','À bientôt !','Ci vediamo domani !'],['A dopo !','À tout à l’heure !','Devo uscire, a dopo !'],['Buona giornata !','Bonne journée !','Grazie, buona giornata !'],['Buona notte !','Bonne nuit !','Buona notte, a domani.'],['Buon appetito !','Bon appétit !','Buon appetito a tutti !'],['Cin cin !','Santé !','Cin cin ! Alla nostra !'],['Auguri !','Félicitations !, meilleurs vœux !','Buon compleanno, auguri !'],['In bocca al lupo !','Bonne chance !','Domani l’esame ? In bocca al lupo !'],['Che peccato !','Quel dommage !','Non puoi venire ? Che peccato !'],['Che bello !','Que c’est beau !, Super !','Che bello questo posto !'],['Mi dispiace','Je suis désolé(e)','Mi dispiace, sono in ritardo.'],['Non lo so','Je ne sais pas','Non lo so, mi dispiace.'],['Non capisco','Je ne comprends pas','Non capisco, puoi ripetere ?'],['Può ripetere ?','Pouvez-vous répéter ?','Scusi, può ripetere ?'],['più lentamente','plus lentement','Parli più lentamente, per favore.'],['Come si dice ?','Comment dit-on ?','Come si dice « merci » in italiano ?'],['Che cosa significa ?','Qu’est-ce que ça veut dire ?','Che cosa significa questa parola ?'],['Dov’è il bagno ?','Où sont les toilettes ?','Scusi, dov’è il bagno ?'],['Vorrei…','Je voudrais…','Vorrei un caffè, per favore.'],['Mi piace','J’aime, ça me plaît','Mi piace molto questa città.'],['Non mi piace','Je n’aime pas','Non mi piace il caffè freddo.'],['Ho fame','J’ai faim','Ho fame : mangiamo ?'],['Ho sete','J’ai soif','Ho sete, vorrei dell’acqua.'],['Ho sonno','J’ai sommeil','Ho sonno, vado a letto.'],['Ho fretta','Je suis pressé(e)','Ho fretta : sono in ritardo.'],['Che tempo fa ?','Quel temps fait-il ?','Che tempo fa oggi ?'],['Fa freddo','Il fait froid','Oggi fa molto freddo.'],['Magari !','Si seulement !','Vieni in vacanza ? Magari !'],['Allora','Alors','Allora, andiamo ?'],['Per fortuna','Heureusement','Per fortuna non piove.'],['Purtroppo','Malheureusement','Purtroppo non posso venire.'],['Secondo me','À mon avis','Secondo me è una buona idea.'],['Non vedo l’ora','J’ai hâte','Non vedo l’ora di partire.']]};
WC.verbi.w.push(['seguire','suivre','Seguo il corso di italiano.'],['completare','compléter','Completa la frase.'],['spedire','envoyer, expédier','Spedisco una lettera.'],['ripetere','répéter','Ripeti, per favore.'],['guardare','regarder','Guardo la TV.'],['ascoltare','écouter','Ascolto la radio.'],['firmare','signer','Firmo qui.'],['compilare','remplir (un formulaire)','Compilo il modulo.'],['controllare','vérifier, contrôler','Controllo la mail.'],['inserire','insérer','Inserisco la password.']);
WC.corpo.w.push(['l’osso','l’os','Mi sono rotto un osso.'],['il gomito','le coude','Mi fa male il gomito.'],['il polso','le poignet','Ho il polso gonfio.'],['la caviglia','la cheville','Mi sono storto la caviglia.'],['l’unghia','l’ongle','Mi taglio le unghie.'],['la guancia','la joue','Ha le guance rosse.'],['la fronte','le front','Ho la fronte calda.'],['il mento','le menton','Ha il mento forte.'],['il labbro','la lèvre','Ho le labbra secche.'],['il polmone','le poumon','I polmoni respirano.'],['lo stomaco','l’estomac','Ho mal di stomaco.'],['il cervello','le cerveau','Il cervello lavora sempre.'],['il fianco','le flanc, le côté','Dormo su un fianco.'],['l’anca','la hanche','Ho male all’anca.'],['il sopracciglio','le sourcil','Ha un sopracciglio alzato.'],['il ciglio','le cil','Ha le ciglia lunghe.']);
WC.plurali={n:'Pluriels irréguliers',w:[['l’uomo','l’homme','L’uomo parla al telefono.'],['il lenzuolo','le drap','Cambio il lenzuolo.'],['il paio','la paire','Un paio di scarpe.'],['il centinaio','la centaine','Un centinaio di persone.'],['il migliaio','le millier','Un migliaio di euro.']]};
Object.entries({
general:[['ma','mais','Vorrei venire, ma non posso.'],['perché','pourquoi, parce que','Perché sei qui ?'],['quando','quand','Quando parti ?'],['dove','où','Dove abiti ?'],['molto','beaucoup, très','Mi piace molto.'],['poco','peu','Ho poco tempo.']],
casa:[['il forno','le four','Il forno è caldo.'],['il lavandino','l’évier','Lavo i piatti nel lavandino.'],['la sedia','la chaise','Siediti sulla sedia.'],['la lavatrice','la machine à laver','La lavatrice è rotta.'],['il piatto','l’assiette, le plat','Il piatto è pulito.'],['il cucchiaio','la cuillère','Prendo un cucchiaio.'],['la forchetta','la fourchette','Dov’è la forchetta ?'],['il coltello','le couteau','Il coltello è affilato.']],
viaggio:[['il visto','le visa','Serve il visto ?'],['la carta d’imbarco','la carte d’embarquement','Ecco la carta d’imbarco.'],['l’itinerario','l’itinéraire','L’itinerario è lungo.'],['il volo','le vol','Il volo è in ritardo.'],['la crociera','la croisière','Facciamo una crociera.']],
trasporti:[['la corsa','le trajet, la course','La corsa dura un’ora.'],['il capolinea','le terminus','Il capolinea è qui.'],['la rotonda','le rond-point','Alla rotonda, gira a destra.'],['il casco','le casque','Metti il casco !'],['l’ingorgo','l’embouteillage','C’è un ingorgo.']],
cibo:[['il pomodoro','la tomate','Compro un pomodoro.'],['la patata','la pomme de terre','Patate al forno.'],['la cipolla','l’oignon','Taglio la cipolla.'],['il pollo','le poulet','Pollo arrosto.'],['il prosciutto','le jambon','Un panino con prosciutto.'],['la torta','le gâteau, la tarte','La torta è deliziosa.'],['il gelato','la glace','Un gelato al limone.']],
citta:[['il bar','le bar, le café','Prendiamo un caffè al bar.'],['il parcheggio','le parking','Il parcheggio è pieno.'],['il municipio','la mairie','Il municipio è in piazza.'],['il monumento','le monument','Il monumento è antichissimo.']],
famiglia:[['la suocera','la belle-mère','Mia suocera abita vicino a noi.'],['il suocero','le beau-père','Mio suocero è pensionato.'],['la cugina','la cousine','Mia cugina studia a Roma.'],['il fidanzato','le petit ami, le fiancé','Il mio fidanzato è francese.'],['la fidanzata','la petite amie, la fiancée','La mia fidanzata lavora a Milano.']],
lavoro:[['l’impiegato','l’employé','L’impiegato risponde.'],['la carriera','la carrière','Ha una bella carriera.'],['il curriculum','le CV','Invio il curriculum.'],['la sede','le siège','La sede è a Milano.'],['il fornitore','le fournisseur','Il fornitore consegna domani.']],
vestiti:[['la felpa','le sweat','Metto la felpa.'],['il giubbotto','le blouson','Il giubbotto è pesante.'],['l’impermeabile','l’imperméable','Prendi l’impermeabile.'],['l’anello','la bague','Un anello d’oro.'],['l’orologio','la montre','Guardo l’orologio.']],
meteo:[['l’alba','l’aube','L’alba è bellissima.'],['il tramonto','le coucher de soleil','Il tramonto è rosso.'],['il gelo','le gel','Il gelo è arrivato.'],['la foschia','la brume','C’è foschia al mattino.']],
svago:[['la chitarra','la guitare','Suono la chitarra.'],['il pianoforte','le piano','Mio fratello suona il pianoforte.'],['la partita','le match, la partie','La partita è domani.'],['la lettura','la lecture','La lettura mi rilassa.']],
tempo:[['ogni giorno','chaque jour','Studio ogni giorno.'],['a volte','parfois','A volte vado a piedi.'],['di solito','d’habitude','Di solito mi alzo alle sette.'],['finalmente','enfin','Finalmente è arrivato !'],['subito','tout de suite','Vengo subito.'],['dopo','après','Ci vediamo dopo.']],
spesa:[['l’offerta','l’offre, la promotion','C’è un’offerta speciale.'],['il sacchetto','le sachet, le sac','Serve un sacchetto ?'],['la ricevuta','le reçu','Vorrei la ricevuta.'],['gratis','gratuit, gratuitement','L’ingresso è gratis.'],['la confezione','l’emballage','La confezione è rovinata.']],
animali:[['l’anatra','le canard','L’anatra nuota.'],['la tigre','le tigre','La tigre è feroce.'],['il coccodrillo','le crocodile','Il coccodrillo è pericoloso.'],['il pinguino','le manchot','Il pinguino vive al Polo Sud.'],['il criceto','le hamster','Il mio criceto dorme di giorno.']],
colori:[['viola','violet','Una gonna viola.'],['celeste','bleu ciel','Il cielo celeste.'],['dorato','doré','Un anello dorato.'],['chiaro','clair','Una camicia chiara.'],['scuro','foncé, sombre','Un blu scuro.']],
scuola:[['lo zaino','le sac à dos','Il mio zaino è pesante.'],['la classe','la classe','La classe è grande.'],['il voto','la note','Ho preso un buon voto.'],['l’università','l’université','Studio all’università.'],['il dizionario','le dictionnaire','Cerco nel dizionario.'],['il corso','le cours (formation)','Il corso inizia domani.']],
emozioni:[['stressato/a','stressé(e)','Sono stressato.'],['orgoglioso/a','fier, fière','Sono orgoglioso di te.'],['deluso/a','déçu(e)','Sono delusa.'],['timido/a','timide','È molto timida.'],['curioso/a','curieux, curieuse','Sono curioso.']],
verbi:[['volere','vouloir','Voglio un caffè.'],['andare','aller','Vado a casa.'],['venire','venir','Vieni con me ?'],['fare','faire','Faccio colazione.'],['dare','donner','Dammi la mano.'],['trovare','trouver','Non trovo le chiavi.'],['perdere','perdre, rater','Ho perso il treno.'],['cercare','chercher','Cerco il bagno.'],['provare','essayer','Provo questa giacca.'],['portare','porter, apporter','Porto il vino.'],['iniziare','commencer','La lezione inizia ora.'],['chiedere','demander','Chiedo un favore.'],['rispondere','répondre','Rispondo al telefono.'],['conoscere','connaître','Conosco Marco.']],
natura:[['il deserto','le désert','Il deserto è secco.'],['la pianta','la plante','La pianta ha bisogno d’acqua.'],['il prato','le pré','Un prato verde.'],['la roccia','le rocher','Una roccia alta.'],['il vulcano','le volcan','Il vulcano è attivo.'],['la valle','la vallée','La valle è verde.'],['l’erba','l’herbe','L’erba è bagnata.']],
tecno:[['la password','le mot de passe','Ho dimenticato la password.'],['il file','le fichier','Scarico il file.'],['il video','la vidéo','Guardo un video.'],['il link','le lien','Clicca sul link.'],['il portatile','l’ordinateur portable','Il portatile è nuovo.'],['la stampante','l’imprimante','La stampante non funziona.']],
espressioni:[['Salute !','À tes souhaits !','Starnuti ? Salute !'],['Mi manchi','Tu me manques','Mi manchi molto.'],['Come ti chiami ?','Comment t’appelles-tu ?','Ciao, come ti chiami ?'],['Mi chiamo Marco','Je m’appelle Marco','Piacere, mi chiamo Marco.'],['Che ne dici ?','Qu’en dis-tu ?','Andiamo al cinema, che ne dici ?'],['Dipende','Ça dépend','Dipende dal tempo.'],['Pazienza !','Tant pis !','Non c’è più pane. Pazienza !'],['Basta !','Ça suffit !','Basta, è tardi !']]
}).forEach(([k,a])=>WC[k].w.push(...a));
Object.assign(WC,{
ristorante:{n:'Restaurant',w:[['il menù','le menu','Posso vedere il menù ?'],['il cameriere','le serveur','Il cameriere è gentile.'],['l’antipasto','l’entrée','Come antipasto prendo la bruschetta.'],['il contorno','l’accompagnement','Come contorno, patate.'],['la mancia','le pourboire','Lascio la mancia.'],['ordinare','commander','Vorrei ordinare.'],['il piatto del giorno','le plat du jour','Qual è il piatto del giorno ?']]},
direzioni:{n:'Lieux et directions',w:[['a sinistra','à gauche','Gira a sinistra.'],['davanti','devant','Il bar è davanti alla stazione.'],['dietro','derrière','La chiesa è dietro l’angolo.'],['vicino','près','Abito vicino al centro.'],['lontano','loin','Il mare è lontano.'],['sopra','sur, au-dessus','Il libro è sopra il tavolo.'],['sotto','sous, en dessous','Il gatto è sotto il letto.'],['accanto a','à côté de','La banca è accanto alla posta.'],['di fronte a','en face de','La farmacia è di fronte alla scuola.'],['in fondo a','au bout de','In fondo alla strada.'],['dentro','dedans, à l’intérieur','Entra dentro.'],['fuori','dehors','Aspetto fuori.']]},
salute:{n:'Santé',adj:1,w:[['il dolore','la douleur','Ho un dolore forte.'],['il raffreddore','le rhume','Ho il raffreddore.'],['la tosse','la toux','Ho la tosse.'],['la medicina','le médicament','Prendo una medicina.'],['la ricetta','l’ordonnance, la recette','Il medico scrive la ricetta.'],['la visita','la consultation, la visite','Ho una visita domani.'],['l’ambulanza','l’ambulance','Chiama l’ambulanza !'],['il dottore','le docteur','Vado dal dottore.'],['malato/a','malade','Sono malato.'],['l’allergia','l’allergie','Ho un’allergia.']]}});
const PLO={'la mano':'le mani','la foto':'le foto','la moto':'le moto','il braccio':'le braccia','il dito':'le dita','il ginocchio':'le ginocchia','l’orecchio':'le orecchie','l’uovo':'le uova','l’ape':'le api','il collega':'i colleghi','lo zio':'gli zii','l’estate':'le estati','l’escursione':'le escursioni','l’applicazione':'le applicazioni','stanco/a':'stanchi / stanche','il problema':'i problemi','il turista':'i turisti','il pigiama':'i pigiami','il clima':'i climi','il cinema':'i cinema','il fine settimana':'i fine settimana','sabato':'i sabati','domenica':'le domeniche'};
Object.assign(PLO,{'l’uomo':'gli uomini','l’osso':'le ossa','il labbro':'le labbra','il ciglio':'le ciglia','il sopracciglio':'le sopracciglia','il lenzuolo':'le lenzuola','il paio':'le paia','il centinaio':'le centinaia','il migliaio':'le migliaia','lo stomaco':'gli stomaci','l’università':'le università','il file':'i file','il video':'i video'});
const NP=['il freddo','il caldo','la frutta','la carne','il riso','il latte','la benzina','il calcio'];
const IC={"general": "book", "casa": "home", "viaggio": "plane", "trasporti": "train", "cibo": "utensils", "citta": "building", "famiglia": "users", "lavoro": "briefcase", "corpo": "heart", "vestiti": "shirt", "meteo": "cloud", "svago": "palette", "tempo": "clock", "spesa": "cart", "animali": "paw", "numeri": "hash", "colori": "droplet", "scuola": "cap", "emozioni": "smile", "verbi": "activity", "natura": "tree", "tecno": "laptop", "espressioni": "msg", "plurali": "repeat", "ristorante": "utensils", "direzioni": "compass", "salute": "plus", "aggettivi": "ruler", "professioni": "user", "fruttaverdura": "apple", "sport": "ball", "banca": "bank", "hotel": "bed", "feste": "gift", "bricolage": "wrench"};
const TR={};`il biglietto|J’ai acheté deux billets.
la colazione|Au petit-déjeuner, je bois un café.
imparare|Je veux apprendre l’italien.
dimenticare|J’ai oublié les clés.
la settimana|On se voit la semaine prochaine.
volentieri|Je viens volontiers !
stanco/a|Je suis fatiguée après le travail.
il compleanno|Demain, c’est mon anniversaire.
la chiave|Où as-tu mis la clé ?
presto|Je me lève tôt.
tardi|Nous sommes arrivés en retard.
ancora|Tu veux encore un peu de pain ?
Ascolta ! (tu)|Écoute bien.
Aspetti ! (Lei)|Attendez un instant, s’il vous plaît.
Dimmi !|Dis-moi la vérité.
Mi dica (Lei)|Dites-moi, madame.
grazie|Merci beaucoup !
per favore|Un café, s’il vous plaît.
scusi|Excusez-moi, où est la gare ?
sempre|Je mange toujours ici.
mai|Je ne vais jamais à la mer.
spesso|Je vais souvent au cinéma.
bene|Je vais bien.
male|Je me sens mal.
forse|Peut-être demain.
già|J’ai déjà mangé.
sì|Oui, merci.
no|Non, merci.
prego|Je vous en prie, installez-vous.
piacere|Enchanté de vous connaître.
ciao|Salut, comment vas-tu ?
buongiorno|Bonjour, madame.
arrivederci|Au revoir !
la parola|Je ne connais pas ce mot.
il problema|Aucun problème.
la casa|Ma maison est petite.
la cucina|Je cuisine dans la cuisine.
la camera|La chambre est grande.
il bagno|La salle de bain est à droite.
la finestra|Ouvre la fenêtre !
la porta|Ferme la porte.
il tavolo|La table est dans la cuisine.
il letto|Le lit est confortable.
il divano|Je m’assois sur le canapé.
la lampada|Allume la lampe.
l’armadio|Les vêtements sont dans l’armoire.
il frigorifero|Le lait est dans le réfrigérateur.
il giardino|Nous jouons dans le jardin.
il balcone|Je bois le café sur le balcon.
le scale|Je monte l’escalier.
lo specchio|Je me regarde dans le miroir.
la parete|Le mur est blanc.
il soffitto|Le plafond est haut.
il tetto|Le toit est rouge.
la scrivania|Je travaille au bureau.
il tappeto|Le tapis est doux.
la doccia|Je prends une douche.
il cuscino|Un coussin sur le canapé.
la valigia|J’ai préparé la valise.
il passaporto|J’ai oublié le passeport.
la prenotazione|J’ai une réservation.
l’albergo|L’hôtel est près de la mer.
la spiaggia|Allons à la plage.
la mappa|Tu as une carte ?
partire|Nous partons demain.
la vacanza|Je suis en vacances.
l’aeroporto|Nous sommes à l’aéroport.
il bagaglio|Le bagage est lourd.
la dogana|Nous passons la douane.
il museo|Nous visitons le musée.
la guida|Le guide parle italien.
prenotare|Je voudrais réserver une table.
tornare|Nous rentrons dimanche.
il viaggio|Bon voyage !
la stanza|La chambre est propre.
la cartolina|J’écris une carte postale.
il ricordo|J’achète un souvenir.
la meta|La destination est Venise.
il turista|Un touriste demande son chemin.
il soggiorno|Bon séjour !
il campeggio|Nous allons faire du camping.
il treno|Le train part à huit heures.
l’autobus|Je prends le bus.
la macchina|J’y vais en voiture.
la bicicletta|J’y vais à vélo.
l’aereo|L’avion est en retard.
la stazione|Où est la gare ?
la fermata|L’arrêt est ici.
il ritardo|Le train a vingt minutes de retard.
il taxi|J’appelle un taxi.
il binario|Le train part du quai trois.
l’orario|Quel est l’horaire ?
il traghetto|Nous prenons le ferry.
la patente|J’ai le permis de conduire.
la benzina|Il manque de l’essence.
il semaforo|Tourne au feu.
guidare|Je conduis tous les jours.
l’autostrada|L’autoroute est dégagée.
il pedaggio|Je paie le péage.
la moto|J’y vais à moto.
lo scooter|J’utilise le scooter.
la nave|Le bateau part ce soir.
la barca|Un bateau à voile.
il camion|Le camion est à l’arrêt.
il pane|Je voudrais du pain.
l’acqua|Un verre d’eau.
il formaggio|J’aime le fromage.
la carne|Je ne mange pas de viande.
il pesce|Le poisson est frais.
la frutta|Je mange beaucoup de fruits.
il conto|L’addition, s’il vous plaît.
la cena|Le dîner est prêt.
il latte|Je bois du lait.
il caffè|Un café, s’il vous plaît.
il vino|Un verre de vin.
il riso|Je mange du riz.
l’uovo|Un œuf dur.
la verdura|Je mange des légumes.
il dolce|Je prends un dessert.
il pranzo|Le déjeuner est à une heure.
il burro|Du beurre et de la confiture.
l’olio|De l’huile d’olive.
il sale|Passe-moi le sel.
la zuppa|La soupe est chaude.
l’insalata|Je mange une salade.
la birra|Une bière fraîche.
il succo|Un jus d’orange.
la mela|Je mange une pomme.
la strada|La rue est longue.
la piazza|On se retrouve sur la place.
il negozio|Le magasin est fermé.
la chiesa|L’église est ancienne.
il ponte|Traverse le pont.
il mercato|Je vais au marché.
a destra|Tourne à droite.
dritto|Va tout droit.
il ristorante|Le restaurant est plein.
la banca|La banque est fermée.
l’ospedale|L’hôpital est proche.
la scuola|L’école commence à huit heures.
il parco|Je cours dans le parc.
l’incrocio|Tourne au carrefour.
il quartiere|Le quartier est tranquille.
la posta|Je vais à la poste.
la biblioteca|La bibliothèque est silencieuse.
la fontana|La fontaine est ancienne.
il castello|Nous visitons le château.
il palazzo|Un bâtiment historique.
il marciapiede|Je marche sur le trottoir.
il centro|Le centre est beau.
la periferia|J’habite en banlieue.
la madre|Ma mère cuisine bien.
il padre|Mon père travaille beaucoup.
il fratello|J’ai un frère.
la sorella|Ma sœur est sympathique.
il nonno|Le grand-père raconte des histoires.
la nonna|La grand-mère fait les pâtes.
il figlio|Son fils a six ans.
lo zio|L’oncle habite à Milan.
il marito|Mon mari est italien.
la moglie|Ma femme travaille ici.
la zia|Ma tante habite à Turin.
il cugino|Mon cousin a dix ans.
i genitori|Mes parents sont à la maison.
i bambini|Les enfants jouent.
il nipote|Mon neveu étudie.
l’amico|Un ami m’attend.
la famiglia|Ma famille est grande.
il ragazzo|Le garçon court.
la ragazza|La fille sourit.
il parente|Un parent vient nous voir.
il vicino|Le voisin est gentil.
il gemello|Il a un frère jumeau.
il cognato|Mon beau-frère est médecin.
il lavoro|Le travail est intéressant.
l’ufficio|Je suis au bureau.
il collega|Mon collègue est gentil.
la riunione|La réunion commence à neuf heures.
il capo|Le chef est en voyage.
lo stipendio|Le salaire arrive demain.
la scadenza|L’échéance est vendredi.
lavorare|Je travaille de chez moi.
il contratto|Je signe le contrat.
il cliente|Le client est arrivé.
il progetto|Le projet est prêt.
il direttore|Le directeur est en réunion.
le ferie|Je suis en congé.
il colloquio|J’ai un entretien demain.
il computer|L’ordinateur est lent.
guadagnare|Je gagne assez.
l’azienda|L’entreprise recrute.
la ditta|La société est petite.
il turno|Je suis de service de nuit.
la fattura|J’envoie la facture.
la telefonata|J’ai un appel.
la pausa|Faisons une pause.
lo sciopero|Il y a une grève.
assumere|Ils veulent embaucher deux personnes.
la testa|J’ai mal à la tête.
la mano|Lave-toi les mains !
il piede|J’ai mal au pied.
il braccio|Mon bras me fait mal.
gli occhi|Il a les yeux bleus.
la schiena|J’ai mal au dos.
il medico|J’appelle le médecin.
la farmacia|La pharmacie est ouverte.
il naso|J’ai le nez bouché.
la bocca|Ouvre la bouche.
il cuore|Le cœur bat fort.
la gamba|J’ai mal à la jambe.
il dito|J’ai un doigt cassé.
la pancia|J’ai mal au ventre.
la gola|J’ai mal à la gorge.
la febbre|J’ai de la fièvre.
la spalla|J’ai mal à l’épaule.
il ginocchio|J’ai mal au genou.
il collo|J’ai le cou raide.
il dente|J’ai mal à une dent.
l’orecchio|J’ai mal à l’oreille.
il viso|Je me lave le visage.
i capelli|Il a les cheveux longs.
la lingua|Je me suis mordu la langue.
la camicia|Je porte une chemise blanche.
i pantaloni|Le pantalon est neuf.
la giacca|Je prends la veste.
le scarpe|Les chaussures sont confortables.
il cappotto|Il fait froid : mets ton manteau.
la gonna|Cette jupe est belle.
il vestito|Une robe rouge.
i calzini|Je cherche mes chaussettes.
la maglietta|Je porte un t-shirt bleu.
il maglione|Le pull est chaud.
i jeans|Je mets mon jean.
il cappello|Un chapeau de paille.
la cintura|La ceinture est noire.
gli occhiali|Je cherche mes lunettes.
la sciarpa|Mets ton écharpe.
i guanti|Je ne trouve pas mes gants.
il pigiama|Je mets mon pyjama.
la cravatta|Une cravate bleue.
l’ombrello|Prends le parapluie !
la tuta|Je cours en survêtement.
lo stivale|Des bottes en cuir.
il sandalo|Je porte des sandales.
il costume da bagno|J’ai mon maillot de bain.
il sole|Il y a du soleil.
la pioggia|La pluie ne s’arrête pas.
la neve|Il y a de la neige à la montagne.
il vento|Aujourd’hui, il y a beaucoup de vent.
la nuvola|Un nuage noir.
il freddo|J’ai froid.
il caldo|Il fait chaud en été.
il mare|La mer est calme.
la temperatura|La température monte.
la tempesta|Il y a une tempête.
il temporale|Un orage arrive.
la nebbia|Il y a beaucoup de brouillard.
l’arcobaleno|Regarde l’arc-en-ciel !
il cielo|Le ciel est dégagé.
la stagione|La saison chaude.
piovere|Il pleut toute la journée.
il fulmine|Un éclair illumine le ciel.
il tuono|J’entends le tonnerre.
la brezza|Une brise légère.
il ghiaccio|La glace fond.
la grandine|La grêle tombe.
il clima|Le climat est doux.
la previsione|Je regarde les prévisions.
il libro|Je lis un livre.
il film|Nous regardons un film.
la musica|J’écoute de la musique.
il calcio|Nous jouons au football.
nuotare|J’aime nager.
correre|Je cours chaque matin.
cucinare|J’adore cuisiner.
la passeggiata|Faisons une promenade.
il teatro|Nous allons au théâtre.
il concerto|Le concert est ce soir.
la festa|On se voit à la fête.
ballare|J’aime danser.
cantare|Je chante sous la douche.
disegnare|Je dessine chaque soir.
giocare|Les enfants jouent.
la foto|Je prends une photo.
la pittura|J’aime la peinture.
il cinema|Nous allons au cinéma.
la mostra|Je visite une exposition.
il gioco|Un jeu de cartes.
lo sport|Je fais du sport.
la gita|Nous faisons une excursion.
sciare|J’aime skier.
oggi|Aujourd’hui, j’étudie l’italien.
domani|Demain, je travaille.
ieri|Hier, j’étais fatigué.
la mattina|Le matin, je bois du café.
la sera|Le soir, je lis.
lunedì|Lundi, j’ai une réunion.
il mese|Le mois prochain, je pars.
l’anno|Cette année, j’apprends l’italien.
il giorno|Quel jour sommes-nous ?
la notte|La nuit, je dors.
il pomeriggio|L’après-midi, j’étudie.
adesso|Maintenant, je parle italien.
l’estate|L’été est chaud.
l’inverno|L’hiver est froid.
la primavera|Le printemps est beau.
l’autunno|En automne, il pleut.
l’ora|Quelle heure est-il ?
il minuto|Une minute, s’il vous plaît.
il secondo|Attends une seconde.
martedì|Mardi, j’ai cours.
mercoledì|Mercredi, je vais au marché.
giovedì|Jeudi, je cuisine.
venerdì|Vendredi, je pars.
sabato|Samedi, je dors tard.
domenica|Dimanche, je me repose.
il fine settimana|Bon week-end !
il supermercato|Je vais au supermarché.
il prezzo|Quel est le prix ?
i soldi|Je n’ai pas d’argent.
costare|Combien ça coûte ?
troppo caro|C’est trop cher.
lo sconto|Il y a une réduction.
la borsa|J’ai oublié le sac.
comprare|Je veux acheter un livre.
il carrello|Je prends un chariot.
la cassa|Je paie à la caisse.
il resto|Gardez la monnaie.
la carta di credito|Je paie par carte de crédit.
i contanti|Je paie en espèces.
lo scontrino|Voici le ticket de caisse.
i saldi|Les soldes ont commencé.
pagare|Je peux payer ici ?
il portafoglio|J’ai perdu mon portefeuille.
la moneta|J’ai une pièce de deux euros.
la banconota|Un billet de dix euros.
la taglia|Quelle taille faites-vous ?
il commesso|Je demande au vendeur.
la vetrina|Je regarde la vitrine.
la lista|J’ai la liste de courses.
il cane|Le chien aboie.
il gatto|Le chat dort.
l’uccello|L’oiseau chante.
il cavallo|Un cheval blanc.
la mucca|La vache mange l’herbe.
il coniglio|Le lapin est petit.
la pecora|Un mouton dans le pré.
il leone|Le lion est fort.
l’orso|L’ours dort en hiver.
il lupo|Le loup vit dans la forêt.
la volpe|Le renard est rusé.
la tartaruga|La tortue est lente.
il topo|Une souris dans la cuisine.
la farfalla|Un papillon jaune.
l’ape|L’abeille fait du miel.
il maiale|Le cochon est dans la ferme.
l’elefante|L’éléphant est énorme.
la scimmia|Le singe saute.
il serpente|Le serpent est long.
la rana|La grenouille saute.
il delfino|Le dauphin nage.
l’aquila|L’aigle vole haut.
la gallina|La poule pond des œufs.
zero|J’ai zéro euro.
uno|J’ai un frère.
due|J’ai deux frères.
tre|Nous sommes trois.
cinque|Il est cinq heures.
dieci|Dix minutes.
venti|J’ai vingt ans.
cinquanta|Ça coûte cinquante euros.
cento|Cent mercis !
mille|Mille fois.
quattro|J’ai quatre chats.
sei|Il est six heures.
sette|Sept jours.
otto|Nous sommes huit.
nove|J’ai neuf ans.
quindici|Quinze minutes.
trenta|Ça coûte trente euros.
quaranta|J’ai quarante ans.
sessanta|Soixante secondes.
settanta|Ma grand-mère a soixante-dix ans.
ottanta|Quatre-vingts personnes.
novanta|Quatre-vingt-dix pour cent.
undici|J’ai onze ans.
dodici|Il est douze heures.
tredici|Treize personnes.
quattordici|Quatorze jours.
sedici|J’ai seize ans.
diciassette|Dix-sept euros.
diciotto|Dix-huit ans.
diciannove|Dix-neuf jours.
ventuno|Vingt et une bougies.
duecento|Deux cents grammes.
rosso|Une voiture rouge.
blu|La mer est bleue.
verde|L’herbe est verte.
giallo|Une fleur jaune.
nero|Un chat noir.
bianco|La neige est blanche.
grigio|Le ciel est gris.
arancione|Une orange orange.
rosa|Une chemise rose.
marrone|Des chaussures marron.
il colore|Quelle est ta couleur préférée ?
la lezione|Le cours commence maintenant.
il professore|Le professeur explique.
lo studente|L’étudiant écoute.
il quaderno|J’écris sur le cahier.
la penna|Tu as un stylo ?
la matita|Je dessine au crayon.
l’esame|Demain, j’ai un examen.
il compito|Je fais mes devoirs.
la domanda|J’ai une question.
la risposta|La réponse est juste.
studiare|J’étudie l’italien.
la lavagna|Écris au tableau.
felice|Je suis heureux.
triste|Aujourd’hui, je suis triste.
arrabbiato/a|Il est en colère contre moi.
contento/a|Je suis contente du cadeau.
preoccupato/a|Je suis inquiet.
annoiato/a|Je m’ennuie.
sorpreso/a|Je suis surpris !
nervoso/a|Je suis nerveuse avant l’examen.
calmo/a|Reste calme.
innamorato/a|Elle est amoureuse de lui.
la paura|J’ai peur.
la gioia|Quelle joie !
mangiare|Je mange une pizza.
bere|Je bois de l’eau.
dormire|Je dors huit heures.
leggere|Je lis un livre.
scrivere|J’écris un courriel.
capire|Je ne comprends pas.
sapere|Je ne sais pas la réponse.
potere|Je peux entrer ?
dovere|Je dois partir.
vedere|Je vois la mer.
sentire|Je n’entends rien.
aprire|J’ouvre la porte.
chiudere|Je ferme la fenêtre.
aspettare|J’attends le bus.
abitare|J’habite à Paris.
amare|J’aime la musique.
l’albero|Un arbre haut.
il fiore|Une fleur rouge.
la montagna|Allons à la montagne.
il fiume|Le fleuve est large.
il lago|Le lac est calme.
il bosco|Nous nous promenons dans la forêt.
la collina|Une maison sur la colline.
la foglia|Une feuille verte.
la luna|La lune est pleine.
la stella|Une étoile filante.
il mondo|Je voyage dans le monde.
l’isola|Une petite île.
il telefono|Le téléphone sonne.
lo schermo|L’écran est cassé.
la tastiera|Le clavier est neuf.
il sito|Je visite le site.
la rete|Le réseau ne marche pas.
il messaggio|Je reçois un message.
l’applicazione|Je télécharge une application.
la batteria|La batterie est vide.
il caricatore|Où est le chargeur ?
il cavo|Un câble long.
la mail|J’envoie un courriel.`.split('\n').forEach(l=>{const i=l.indexOf('|');TR[l.slice(0,i)]=l.slice(i+1)});
`Come va ?|Salut, comment ça va ?
Tutto bene ?|Oui, tout va bien !
Va bene|D’accord, on se voit à huit heures.
Certo !|Tu m’aides ? Bien sûr !
Benissimo !|Comment vas-tu ? Très bien !
Ci vediamo !|À demain !
A dopo !|Je dois sortir, à tout à l’heure !
Buona giornata !|Merci, bonne journée !
Buona notte !|Bonne nuit, à demain.
Buon appetito !|Bon appétit à tous !
Cin cin !|Santé ! À la nôtre !
Auguri !|Joyeux anniversaire, meilleurs vœux !
In bocca al lupo !|L’examen est demain ? Bonne chance !
Che peccato !|Tu ne peux pas venir ? Quel dommage !
Che bello !|Que cet endroit est beau !
Mi dispiace|Je suis désolé, je suis en retard.
Non lo so|Je ne sais pas, désolé.
Non capisco|Je ne comprends pas, tu peux répéter ?
Può ripetere ?|Excusez-moi, pouvez-vous répéter ?
più lentamente|Parlez plus lentement, s’il vous plaît.
Come si dice ?|Comment dit-on « merci » en italien ?
Che cosa significa ?|Que veut dire ce mot ?
Dov’è il bagno ?|Excusez-moi, où sont les toilettes ?
Vorrei…|Je voudrais un café, s’il vous plaît.
Mi piace|J’aime beaucoup cette ville.
Non mi piace|Je n’aime pas le café froid.
Ho fame|J’ai faim : on mange ?
Ho sete|J’ai soif, je voudrais de l’eau.
Ho sonno|J’ai sommeil, je vais au lit.
Ho fretta|Je suis pressé : je suis en retard.
Che tempo fa ?|Quel temps fait-il aujourd’hui ?
Fa freddo|Aujourd’hui, il fait très froid.
Magari !|Tu viens en vacances ? Si seulement !
Allora|Alors, on y va ?
Per fortuna|Heureusement qu’il ne pleut pas.
Purtroppo|Malheureusement, je ne peux pas venir.
Secondo me|À mon avis, c’est une bonne idée.
Non vedo l’ora|J’ai hâte de partir.
seguire|Je suis le cours d’italien.
completare|Complète la phrase.
spedire|J’envoie une lettre.
ripetere|Répète, s’il te plaît.
guardare|Je regarde la télé.
ascoltare|J’écoute la radio.
firmare|Je signe ici.
compilare|Je remplis le formulaire.
controllare|Je vérifie mes courriels.
inserire|J’insère le mot de passe.
l’osso|Je me suis cassé un os.
il gomito|J’ai mal au coude.
il polso|J’ai le poignet gonflé.
la caviglia|Je me suis foulé la cheville.
l’unghia|Je me coupe les ongles.
la guancia|Il a les joues rouges.
la fronte|J’ai le front chaud.
il mento|Il a le menton fort.
il labbro|J’ai les lèvres sèches.
il polmone|Les poumons respirent.
lo stomaco|J’ai mal à l’estomac.
il cervello|Le cerveau travaille toujours.
il fianco|Je dors sur le côté.
l’anca|J’ai mal à la hanche.
il sopracciglio|Il a un sourcil levé.
il ciglio|Elle a les cils longs.
l’uomo|L’homme parle au téléphone.
il lenzuolo|Je change le drap.
il paio|Une paire de chaussures.
il centinaio|Une centaine de personnes.
il migliaio|Un millier d’euros.
ma|Je voudrais venir, mais je ne peux pas.
perché|Pourquoi es-tu ici ?
quando|Quand pars-tu ?
dove|Où habites-tu ?
molto|J’aime beaucoup.
poco|J’ai peu de temps.
il forno|Le four est chaud.
il lavandino|Je lave la vaisselle dans l’évier.
la sedia|Assieds-toi sur la chaise.
la lavatrice|La machine à laver est en panne.
il piatto|L’assiette est propre.
il cucchiaio|Je prends une cuillère.
la forchetta|Où est la fourchette ?
il coltello|Le couteau est tranchant.
il visto|Faut-il un visa ?
la carta d’imbarco|Voici la carte d’embarquement.
l’itinerario|L’itinéraire est long.
il volo|Le vol est en retard.
la crociera|Nous faisons une croisière.
la corsa|Le trajet dure une heure.
il capolinea|Le terminus est ici.
la rotonda|Au rond-point, tourne à droite.
il casco|Mets le casque !
l’ingorgo|Il y a un embouteillage.
il pomodoro|J’achète une tomate.
la patata|Des pommes de terre au four.
la cipolla|Je coupe l’oignon.
il pollo|Du poulet rôti.
il prosciutto|Un sandwich au jambon.
la torta|Le gâteau est délicieux.
il gelato|Une glace au citron.
il bar|Prenons un café au bar.
il parcheggio|Le parking est plein.
il municipio|La mairie est sur la place.
il monumento|Le monument est très ancien.
la suocera|Ma belle-mère habite près de chez nous.
il suocero|Mon beau-père est retraité.
la cugina|Ma cousine étudie à Rome.
il fidanzato|Mon petit ami est français.
la fidanzata|Ma petite amie travaille à Milan.
l’impiegato|L’employé répond.
la carriera|Il a une belle carrière.
il curriculum|J’envoie mon CV.
la sede|Le siège est à Milan.
il fornitore|Le fournisseur livre demain.
la felpa|Je mets le sweat.
il giubbotto|Le blouson est lourd.
l’impermeabile|Prends l’imperméable.
l’anello|Une bague en or.
l’orologio|Je regarde la montre.
l’alba|L’aube est magnifique.
il tramonto|Le coucher de soleil est rouge.
il gelo|Le gel est arrivé.
la foschia|Il y a de la brume le matin.
la chitarra|Je joue de la guitare.
il pianoforte|Mon frère joue du piano.
la partita|Le match est demain.
la lettura|La lecture me détend.
ogni giorno|J’étudie chaque jour.
a volte|Parfois, je vais à pied.
di solito|D’habitude, je me lève à sept heures.
finalmente|Enfin, il est arrivé !
subito|Je viens tout de suite.
dopo|On se voit après.
l’offerta|Il y a une offre spéciale.
il sacchetto|Il vous faut un sac ?
la ricevuta|Je voudrais le reçu.
gratis|L’entrée est gratuite.
la confezione|L’emballage est abîmé.
l’anatra|Le canard nage.
la tigre|Le tigre est féroce.
il coccodrillo|Le crocodile est dangereux.
il pinguino|Le manchot vit au pôle Sud.
il criceto|Mon hamster dort le jour.
viola|Une jupe violette.
celeste|Le ciel bleu clair.
dorato|Une bague dorée.
chiaro|Une chemise claire.
scuro|Un bleu foncé.
lo zaino|Mon sac à dos est lourd.
la classe|La classe est grande.
il voto|J’ai eu une bonne note.
l’università|J’étudie à l’université.
il dizionario|Je cherche dans le dictionnaire.
il corso|Le cours commence demain.
stressato/a|Je suis stressé.
orgoglioso/a|Je suis fier de toi.
deluso/a|Je suis déçue.
timido/a|Elle est très timide.
curioso/a|Je suis curieux.
volere|Je veux un café.
andare|Je vais à la maison.
venire|Tu viens avec moi ?
fare|Je prends le petit-déjeuner.
dare|Donne-moi la main.
trovare|Je ne trouve pas les clés.
perdere|J’ai raté le train.
cercare|Je cherche les toilettes.
provare|J’essaie cette veste.
portare|J’apporte le vin.
iniziare|Le cours commence maintenant.
chiedere|Je demande un service.
rispondere|Je réponds au téléphone.
conoscere|Je connais Marco.
il deserto|Le désert est sec.
la pianta|La plante a besoin d’eau.
il prato|Un pré vert.
la roccia|Un rocher élevé.
il vulcano|Le volcan est actif.
la valle|La vallée est verte.
l’erba|L’herbe est mouillée.
la password|J’ai oublié le mot de passe.
il file|Je télécharge le fichier.
il video|Je regarde une vidéo.
il link|Clique sur le lien.
il portatile|L’ordinateur portable est neuf.
la stampante|L’imprimante ne marche pas.
Salute !|Tu éternues ? À tes souhaits !
Mi manchi|Tu me manques beaucoup.
Come ti chiami ?|Salut, comment t’appelles-tu ?
Mi chiamo Marco|Enchanté, je m’appelle Marco.
Che ne dici ?|On va au cinéma, qu’en dis-tu ?
Dipende|Ça dépend du temps.
Pazienza !|Il n’y a plus de pain. Tant pis !
Basta !|Ça suffit, il est tard !
il menù|Je peux voir le menu ?
il cameriere|Le serveur est gentil.
l’antipasto|En entrée, je prends la bruschetta.
il contorno|En accompagnement, des pommes de terre.
la mancia|Je laisse un pourboire.
ordinare|Je voudrais commander.
il piatto del giorno|Quel est le plat du jour ?
a sinistra|Tourne à gauche.
davanti|Le bar est devant la gare.
dietro|L’église est au coin de la rue.
vicino|J’habite près du centre.
lontano|La mer est loin.
sopra|Le livre est sur la table.
sotto|Le chat est sous le lit.
accanto a|La banque est à côté de la poste.
di fronte a|La pharmacie est en face de l’école.
in fondo a|Au bout de la rue.
dentro|Entre à l’intérieur.
fuori|J’attends dehors.
il dolore|J’ai une forte douleur.
il raffreddore|J’ai un rhume.
la tosse|J’ai de la toux.
la medicina|Je prends un médicament.
la ricetta|Le médecin écrit l’ordonnance.
la visita|J’ai une consultation demain.
l’ambulanza|Appelle l’ambulance !
il dottore|Je vais chez le docteur.
malato/a|Je suis malade.
l’allergia|J’ai une allergie.`.split('\n').forEach(l=>{const i=l.indexOf('|');TR[l.slice(0,i)]=l.slice(i+1)});
(()=>{
const NEW={aggettivi:['Adjectifs',1],professioni:['Métiers'],fruttaverdura:['Fruits et légumes'],sport:['Sport'],banca:['Banque et administration'],hotel:['Hôtel'],feste:['Fêtes et traditions'],bricolage:['Bricolage et outils']};
Object.keys(NEW).forEach(k=>{WC[k]={n:NEW[k][0],adj:NEW[k][1],w:[]};});
let c;
`#aggettivi
grande|grand|Una casa grande.|Une grande maison.
piccolo|petit|Un gatto piccolo.|Un petit chat.
nuovo|nouveau, neuf|Una macchina nuova.|Une voiture neuve.
vecchio|vieux, ancien|Un libro vecchio.|Un vieux livre.
bello|beau|Che bella giornata !|Quelle belle journée !
brutto|laid, mauvais|Fa brutto tempo.|Il fait mauvais temps.
buono|bon|Il caffè è buono.|Le café est bon.
cattivo|méchant, mauvais|Il cane non è cattivo.|Le chien n’est pas méchant.
alto|haut, grand|Un uomo alto.|Un homme grand.
basso|bas, petit (taille)|Un tavolo basso.|Une table basse.
lungo|long|Una strada lunga.|Une longue route.
corto|court|Una gonna corta.|Une jupe courte.
facile|facile|L’esercizio è facile.|L’exercice est facile.
difficile|difficile|Il test è difficile.|Le test est difficile.
veloce|rapide|Un treno veloce.|Un train rapide.
lento|lent|Il computer è lento.|L’ordinateur est lent.
caro|cher|Il vino è caro.|Le vin est cher.
economico|bon marché|Un hotel economico.|Un hôtel bon marché.
pieno|plein|Il bicchiere è pieno.|Le verre est plein.
vuoto|vide|La stanza è vuota.|La pièce est vide.
aperto|ouvert|Il negozio è aperto.|Le magasin est ouvert.
chiuso|fermé|La banca è chiusa.|La banque est fermée.
giovane|jeune|Mia sorella è giovane.|Ma sœur est jeune.
ricco|riche|Una famiglia ricca.|Une famille riche.
povero|pauvre|Un paese povero.|Un pays pauvre.
forte|fort|Un vento forte.|Un vent fort.
simpatico|sympathique|Il vicino è simpatico.|Le voisin est sympathique.
pigro|paresseux|Sono un po’ pigro.|Je suis un peu paresseux.
#professioni
l’insegnante|l’enseignant, le professeur|L’insegnante spiega.|L’enseignant explique.
l’avvocato|l’avocat|L’avvocato ha ragione.|L’avocat a raison.
l’ingegnere|l’ingénieur|Mio padre è ingegnere.|Mon père est ingénieur.
l’infermiere|l’infirmier|L’infermiere è gentile.|L’infirmier est gentil.
il cuoco|le cuisinier|Il cuoco prepara la pasta.|Le cuisinier prépare les pâtes.
il panettiere|le boulanger|Il panettiere apre alle sei.|Le boulanger ouvre à six heures.
il giornalista|le journaliste|Il giornalista scrive un articolo.|Le journaliste écrit un article.
il dentista|le dentiste|Il dentista è bravo.|Le dentiste est bon.
il pittore|le peintre|Il pittore dipinge un quadro.|Le peintre peint un tableau.
l’autista|le chauffeur|L’autista guida piano.|Le chauffeur conduit doucement.
il poliziotto|le policier|Il poliziotto ferma la macchina.|Le policier arrête la voiture.
il pompiere|le pompier|Il pompiere spegne il fuoco.|Le pompier éteint le feu.
il contadino|le paysan|Il contadino lavora nei campi.|Le paysan travaille aux champs.
l’operaio|l’ouvrier|L’operaio è in fabbrica.|L’ouvrier est à l’usine.
l’architetto|l’architecte|L’architetto disegna una casa.|L’architecte dessine une maison.
il commerciante|le commerçant|Il commerciante apre il negozio.|Le commerçant ouvre le magasin.
l’attore|l’acteur|L’attore recita a teatro.|L’acteur joue au théâtre.
il cantante|le chanteur|Il cantante è famoso.|Le chanteur est célèbre.
il parrucchiere|le coiffeur|Vado dal parrucchiere.|Je vais chez le coiffeur.
il meccanico|le mécanicien|Il meccanico ripara la macchina.|Le mécanicien répare la voiture.
#fruttaverdura
la banana|la banane|Mangio una banana.|Je mange une banane.
la fragola|la fraise|Le fragole sono dolci.|Les fraises sont sucrées.
l’uva|le raisin|Un grappolo d’uva.|Une grappe de raisin.
il limone|le citron|Succo di limone.|Du jus de citron.
la pera|la poire|Una pera matura.|Une poire mûre.
la pesca|la pêche|La pesca è succosa.|La pêche est juteuse.
la ciliegia|la cerise|Mi piacciono le ciliegie.|J’aime les cerises.
l’albicocca|l’abricot|L’albicocca è dolce.|L’abricot est sucré.
il melone|le melon|Il melone è fresco.|Le melon est frais.
l’anguria|la pastèque|L’anguria è fresca.|La pastèque est fraîche.
la carota|la carotte|Una carota cruda.|Une carotte crue.
la zucchina|la courgette|Zucchine alla griglia.|Des courgettes grillées.
la melanzana|l’aubergine|Melanzane al forno.|Des aubergines au four.
il peperone|le poivron|Un peperone rosso.|Un poivron rouge.
la lattuga|la laitue|Una foglia di lattuga.|Une feuille de laitue.
lo spinacio|l’épinard|Mangio gli spinaci.|Je mange des épinards.
il fungo|le champignon|Pasta ai funghi.|Des pâtes aux champignons.
il cetriolo|le concombre|Un cetriolo fresco.|Un concombre frais.
il fagiolo|le haricot|Fagioli e riso.|Des haricots et du riz.
il pisello|le petit pois|Piselli freschi.|Des petits pois frais.
#sport
la palla|le ballon, la balle|Passa la palla !|Passe le ballon !
la squadra|l’équipe|La mia squadra vince.|Mon équipe gagne.
il giocatore|le joueur|Il giocatore corre.|Le joueur court.
l’allenatore|l’entraîneur|L’allenatore parla alla squadra.|L’entraîneur parle à l’équipe.
la gara|la compétition, la course|La gara è domenica.|La compétition est dimanche.
vincere|gagner|Vogliamo vincere.|Nous voulons gagner.
il tennis|le tennis|Gioco a tennis.|Je joue au tennis.
il nuoto|la natation|Il nuoto è il mio sport.|La natation est mon sport.
il ciclismo|le cyclisme|Il ciclismo è faticoso.|Le cyclisme est fatigant.
la palestra|la salle de sport|Vado in palestra.|Je vais à la salle de sport.
il campo|le terrain, le champ|Il campo è verde.|Le terrain est vert.
il pallone|le ballon (de foot)|Calcio il pallone.|Je tape dans le ballon.
il tifoso|le supporter|I tifosi cantano.|Les supporters chantent.
l’arbitro|l’arbitre|L’arbitro fischia.|L’arbitre siffle.
il gol|le but|Che bel gol !|Quel beau but !
il punteggio|le score|Il punteggio è due a uno.|Le score est de deux à un.
allenarsi|s’entraîner|Mi alleno ogni giorno.|Je m’entraîne chaque jour.
#banca
il conto corrente|le compte courant|Apro un conto corrente.|J’ouvre un compte courant.
il bancomat|le distributeur de billets|Prelevo al bancomat.|Je retire au distributeur.
il prestito|le prêt|Chiedo un prestito.|Je demande un prêt.
il modulo|le formulaire|Compilo il modulo.|Je remplis le formulaire.
la firma|la signature|Serve la firma.|La signature est nécessaire.
il documento|le document|Ho dimenticato il documento.|J’ai oublié le document.
la carta d’identità|la carte d’identité|Ecco la carta d’identità.|Voici la carte d’identité.
l’indirizzo|l’adresse|Qual è il tuo indirizzo ?|Quelle est ton adresse ?
il codice|le code|Digito il codice.|Je tape le code.
la tassa|la taxe, l’impôt|La tassa è alta.|La taxe est élevée.
l’appuntamento|le rendez-vous|Ho un appuntamento alle tre.|J’ai un rendez-vous à trois heures.
la coda|la file d’attente, la queue|C’è una lunga coda.|Il y a une longue file d’attente.
lo sportello|le guichet|Vado allo sportello.|Je vais au guichet.
il risparmio|l’épargne|Il risparmio cresce.|L’épargne augmente.
prelevare|retirer (de l’argent)|Devo prelevare.|Je dois retirer de l’argent.
versare|verser, déposer|Verso i soldi.|Je dépose l’argent.
#hotel
la reception|la réception|Chiedo alla reception.|Je demande à la réception.
la camera singola|la chambre simple|Vorrei una camera singola.|Je voudrais une chambre simple.
la camera doppia|la chambre double|Una camera doppia, per favore.|Une chambre double, s’il vous plaît.
la pensione completa|la pension complète|Vorrei la pensione completa.|Je voudrais la pension complète.
l’ascensore|l’ascenseur|L’ascensore è rotto.|L’ascenseur est en panne.
il piano|l’étage, le plan|Siamo al terzo piano.|Nous sommes au troisième étage.
la vista|la vue|Una camera con vista mare.|Une chambre avec vue sur la mer.
l’asciugamano|la serviette de toilette|Mi serve un asciugamano.|Il me faut une serviette.
il sapone|le savon|Il sapone è nel bagno.|Le savon est dans la salle de bain.
lasciare la camera|quitter la chambre|Lasciamo la camera alle dieci.|Nous quittons la chambre à dix heures.
il wifi|le wifi|C’è il wifi gratuito ?|Y a-t-il le wifi gratuit ?
la tariffa|le tarif|La tariffa è bassa.|Le tarif est bas.
il deposito bagagli|la consigne à bagages|Lascio le valigie al deposito bagagli.|Je laisse les valises à la consigne.
#feste
il Natale|Noël|Il Natale è il venticinque dicembre.|Noël est le vingt-cinq décembre.
la Pasqua|Pâques|A Pasqua mangiamo l’agnello.|À Pâques, nous mangeons de l’agneau.
il Capodanno|le Nouvel An|Festeggiamo il Capodanno.|Nous fêtons le Nouvel An.
il regalo|le cadeau|Un regalo per te.|Un cadeau pour toi.
l’invito|l’invitation|Ho ricevuto un invito.|J’ai reçu une invitation.
il matrimonio|le mariage|Il matrimonio è in giugno.|Le mariage est en juin.
la candela|la bougie|Una candela accesa.|Une bougie allumée.
il brindisi|le toast|Facciamo un brindisi !|Portons un toast !
i fuochi d’artificio|le feu d’artifice|I fuochi d’artificio sono belli.|Le feu d’artifice est beau.
la tradizione|la tradition|È una tradizione antica.|C’est une tradition ancienne.
il ballo|le bal, la danse|Il ballo inizia alle nove.|Le bal commence à neuf heures.
l’ospite|l’invité, l’hôte|L’ospite arriva alle otto.|L’invité arrive à huit heures.
festeggiare|fêter|Festeggiamo insieme.|Nous fêtons ensemble.
#bricolage
il martello|le marteau|Prendo il martello.|Je prends le marteau.
il chiodo|le clou|Un chiodo nel muro.|Un clou dans le mur.
la vite|la vis|Stringo la vite.|Je serre la vis.
il cacciavite|le tournevis|Il cacciavite è sul tavolo.|Le tournevis est sur la table.
la sega|la scie|La sega taglia il legno.|La scie coupe le bois.
il legno|le bois|Un tavolo di legno.|Une table en bois.
la vernice|la peinture, le vernis|Compro la vernice.|J’achète de la peinture.
il pennello|le pinceau|Il pennello è sporco.|Le pinceau est sale.
la scala|l’échelle, l’escalier|Salgo sulla scala.|Je monte sur l’échelle.
la corda|la corde|Una corda lunga.|Une longue corde.
la colla|la colle|Serve la colla.|Il faut de la colle.
il filo|le fil|Un filo di ferro.|Un fil de fer.
il muro|le mur (extérieur)|Il muro è alto.|Le mur est haut.
riparare|réparer|Devo riparare la bici.|Je dois réparer le vélo.
costruire|construire|Costruiamo una casa.|Nous construisons une maison.
#casa
il camino|la cheminée|Accendo il camino.|J’allume la cheminée.
la tenda|le rideau, la tente|Chiudo la tenda.|Je ferme le rideau.
il garage|le garage|La macchina è nel garage.|La voiture est dans le garage.
la cantina|la cave|Il vino è in cantina.|Le vin est à la cave.
la soffitta|le grenier|Salgo in soffitta.|Je monte au grenier.
la scopa|le balai|Prendo la scopa.|Je prends le balai.
il rubinetto|le robinet|Chiudi il rubinetto.|Ferme le robinet.
il materasso|le matelas|Il materasso è duro.|Le matelas est dur.
la coperta|la couverture|Ho freddo : una coperta.|J’ai froid : une couverture.
#cibo
il miele|le miel|Miele nel tè.|Du miel dans le thé.
la marmellata|la confiture|Pane e marmellata.|Du pain et de la confiture.
il biscotto|le biscuit|Un biscotto al cioccolato.|Un biscuit au chocolat.
la farina|la farine|Duecento grammi di farina.|Deux cents grammes de farine.
la mozzarella|la mozzarella|Pizza con mozzarella.|Pizza à la mozzarella.
la salsa|la sauce|La salsa è piccante.|La sauce est piquante.
l’aceto|le vinaigre|Un po’ di aceto.|Un peu de vinaigre.
il pepe|le poivre|Sale e pepe.|Du sel et du poivre.
il panino|le sandwich, le petit pain|Mangio un panino.|Je mange un sandwich.
la pizza|la pizza|La pizza è calda.|La pizza est chaude.
la pasta|les pâtes, la pâte|La pasta è pronta.|Les pâtes sont prêtes.
il brodo|le bouillon|Un brodo caldo.|Un bouillon chaud.
la bistecca|le steak|Una bistecca al sangue.|Un steak saignant.
la salsiccia|la saucisse|Salsiccia alla griglia.|Saucisse grillée.
il tonno|le thon|Insalata con tonno.|Salade au thon.
il cioccolato|le chocolat|Mi piace il cioccolato.|J’aime le chocolat.
#citta
la gelateria|le glacier|Andiamo in gelateria.|Allons chez le glacier.
la panetteria|la boulangerie|La panetteria apre alle sette.|La boulangerie ouvre à sept heures.
la macelleria|la boucherie|Compro la carne in macelleria.|J’achète la viande à la boucherie.
la libreria|la librairie|La libreria è chiusa.|La librairie est fermée.
l’edicola|le kiosque à journaux|Compro il giornale all’edicola.|J’achète le journal au kiosque.
la lavanderia|la laverie, le pressing|La lavanderia è qui vicino.|La laverie est tout près.
il distributore|la station-service|Il distributore è aperto.|La station-service est ouverte.
#corpo
la pelle|la peau|Ho la pelle secca.|J’ai la peau sèche.
il petto|la poitrine|Ho dolore al petto.|J’ai mal à la poitrine.
il pollice|le pouce|Alzo il pollice.|Je lève le pouce.
il muscolo|le muscle|Ho un muscolo contratto.|J’ai un muscle contracté.
la barba|la barbe|Ha la barba lunga.|Il a la barbe longue.
la voce|la voix|Ha una bella voce.|Il a une belle voix.
il sorriso|le sourire|Ha un bel sorriso.|Il a un beau sourire.
la lacrima|la larme|Una lacrima di gioia.|Une larme de joie.
il sangue|le sang|Vedo del sangue.|Je vois du sang.
il tallone|le talon|Mi fa male il tallone.|J’ai mal au talon.
la vena|la veine|Una vena blu.|Une veine bleue.
#vestiti
la tasca|la poche|Ho le chiavi in tasca.|J’ai les clés dans la poche.
il bottone|le bouton|Manca un bottone.|Il manque un bouton.
la manica|la manche|Una manica lunga.|Une manche longue.
la cerniera|la fermeture éclair|La cerniera è rotta.|La fermeture éclair est cassée.
il tessuto|le tissu|Un tessuto morbido.|Un tissu doux.
la lana|la laine|Un maglione di lana.|Un pull en laine.
il cotone|le coton|Una maglietta di cotone.|Un t-shirt en coton.
la seta|la soie|Una sciarpa di seta.|Une écharpe en soie.
#tempo
il secolo|le siècle|Un secolo fa.|Il y a un siècle.
il passato|le passé|Il passato è passato.|Le passé est le passé.
il futuro|le futur, l’avenir|Penso al futuro.|Je pense à l’avenir.
la data|la date|Qual è la data di oggi ?|Quelle est la date d’aujourd’hui ?
il calendario|le calendrier|Guardo il calendario.|Je regarde le calendrier.
il momento|le moment|Un momento, per favore.|Un moment, s’il vous plaît.
la volta|la fois, le tour|Una volta alla settimana.|Une fois par semaine.
tra poco|bientôt, dans peu de temps|Arrivo tra poco.|J’arrive bientôt.
poco fa|il y a peu, tout à l’heure|Ho chiamato poco fa.|J’ai appelé il y a peu.
l’altro ieri|avant-hier|L’altro ieri ho lavorato.|Avant-hier, j’ai travaillé.
dopodomani|après-demain|Parto dopodomani.|Je pars après-demain.
stamattina|ce matin|Stamattina piove.|Ce matin, il pleut.
stasera|ce soir|Stasera esco.|Ce soir, je sors.
stanotte|cette nuit|Stanotte ho dormito male.|Cette nuit, j’ai mal dormi.
#natura
la terra|la terre|La terra è rotonda.|La terre est ronde.
il sasso|le caillou|Un sasso nel fiume.|Un caillou dans le fleuve.
la sabbia|le sable|La sabbia è calda.|Le sable est chaud.
la cascata|la cascade|La cascata è alta.|La cascade est haute.
il sentiero|le sentier|Seguiamo il sentiero.|Nous suivons le sentier.
la foresta|la forêt (grande)|La foresta è fitta.|La forêt est dense.
l’oceano|l’océan|L’oceano è immenso.|L’océan est immense.
il ramo|la branche|Un ramo secco.|Une branche sèche.
il fuoco|le feu|Accendo il fuoco.|J’allume le feu.
il tronco|le tronc|Un tronco enorme.|Un tronc énorme.
#tecno
il mouse|la souris (ordinateur)|Il mouse non funziona.|La souris ne marche pas.
la chiamata|l’appel|Ricevo una chiamata.|Je reçois un appel.
la videochiamata|l’appel vidéo|Facciamo una videochiamata.|Faisons un appel vidéo.
la connessione|la connexion|La connessione è lenta.|La connexion est lente.
il segnale|le signal, le réseau|Non c’è segnale.|Il n’y a pas de réseau.
cliccare|cliquer|Clicca qui.|Clique ici.
scaricare|télécharger|Scarico un’app.|Je télécharge une appli.
salvare|enregistrer, sauver|Salvo il file.|J’enregistre le fichier.
spegnere|éteindre|Spengo la luce.|J’éteins la lumière.
accendere|allumer|Accendo la TV.|J’allume la télé.
#svago
il romanzo|le roman|Leggo un romanzo.|Je lis un roman.
il fumetto|la bande dessinée, la BD|Disegno un fumetto.|Je dessine une BD.
la vignetta|la case (de BD), le dessin humoristique|Una vignetta divertente.|Une case amusante.
la tavola|la planche (de BD), la table|Finisco la tavola.|Je termine la planche.
il personaggio|le personnage|Il personaggio è simpatico.|Le personnage est sympathique.
lo schizzo|l’esquisse|Faccio uno schizzo.|Je fais une esquisse.
l’inchiostro|l’encre|L’inchiostro è nero.|L’encre est noire.
la gomma|la gomme|Mi serve una gomma.|Il me faut une gomme.
la sceneggiatura|le scénario|Scrivo la sceneggiatura.|J’écris le scénario.
il disegnatore|le dessinateur|Il disegnatore è bravo.|Le dessinateur est bon.
il disegno|le dessin|Un disegno bellissimo.|Un très beau dessin.
il quadro|le tableau|Un quadro antico.|Un tableau ancien.
la tela|la toile|Dipingo su tela.|Je peins sur toile.
la serie|la série|Guardo una serie.|Je regarde une série.
il gioco da tavolo|le jeu de société|Giochiamo a un gioco da tavolo.|Nous jouons à un jeu de société.
gli scacchi|les échecs|Gioco a scacchi.|Je joue aux échecs.
la barzelletta|la blague|Racconto una barzelletta.|Je raconte une blague.
#lavoro
il dipendente|l’employé (salarié)|Il dipendente è puntuale.|L’employé est ponctuel.
il tirocinio|le stage|Faccio un tirocinio.|Je fais un stage.
la fabbrica|l’usine|La fabbrica chiude.|L’usine ferme.
il cantiere|le chantier|Il cantiere è aperto.|Le chantier est ouvert.
la pensione|la retraite, la pension|Vado in pensione.|Je pars à la retraite.
l’agenda|l’agenda|Segno nell’agenda.|Je note dans l’agenda.
il licenziamento|le licenciement|Un licenziamento improvviso.|Un licenciement soudain.
l’assunzione|l’embauche|L’assunzione è a settembre.|L’embauche est en septembre.
#viaggio
il sacco a pelo|le sac de couchage|Porto il sacco a pelo.|J’apporte le sac de couchage.
la bussola|la boussole|La bussola indica il nord.|La boussole indique le nord.
il porto|le port|Il porto è grande.|Le port est grand.
il confine|la frontière|Passiamo il confine.|Nous passons la frontière.
il fuso orario|le fuseau horaire|Cambio fuso orario.|Je change de fuseau horaire.
la coincidenza|la correspondance|Perdo la coincidenza.|Je rate la correspondance.
il posto|la place, l’endroit|Questo posto è libero ?|Cette place est libre ?
il finestrino|la vitre, le hublot|Mi siedo al finestrino.|Je m’assois côté fenêtre.
#animali
l’agnello|l’agneau|L’agnello è piccolo.|L’agneau est petit.
il toro|le taureau|Il toro è forte.|Le taureau est fort.
la capra|la chèvre|La capra mangia l’erba.|La chèvre mange l’herbe.
l’asino|l’âne|L’asino è testardo.|L’âne est têtu.
il cervo|le cerf|Un cervo nel bosco.|Un cerf dans la forêt.
lo scoiattolo|l’écureuil|Lo scoiattolo salta.|L’écureuil saute.
il ragno|l’araignée|Un ragno sul muro.|Une araignée sur le mur.
la zanzara|le moustique|Una zanzara mi punge.|Un moustique me pique.
la mosca|la mouche|Una mosca nella stanza.|Une mouche dans la pièce.
la balena|la baleine|La balena è enorme.|La baleine est énorme.
lo squalo|le requin|Lo squalo è veloce.|Le requin est rapide.
#emozioni
allegro/a|joyeux, joyeuse|Sono molto allegra.|Je suis très joyeuse.
sicuro/a|sûr(e)|Sono sicuro.|J’en suis sûr.
soddisfatto/a|satisfait(e)|Sono soddisfatto.|Je suis satisfait.
spaventato/a|effrayé(e)|Sono spaventata.|Je suis effrayée.
solo/a|seul(e)|Sono solo a casa.|Je suis seul à la maison.
geloso/a|jaloux, jalouse|Non essere geloso.|Ne sois pas jaloux.
impaziente|impatient(e)|Sono impaziente.|Je suis impatient.
l’amore|l’amour|L’amore è bello.|L’amour est beau.
la speranza|l’espoir|Ho molta speranza.|J’ai beaucoup d’espoir.
l’amicizia|l’amitié|L’amicizia è importante.|L’amitié est importante.
la tristezza|la tristesse|Provo tristezza.|Je ressens de la tristesse.
la sorpresa|la surprise|Che bella sorpresa !|Quelle belle surprise !
#scuola
la matematica|les mathématiques|Mi piace la matematica.|J’aime les maths.
la storia|l’histoire|Studio la storia.|J’étudie l’histoire.
la geografia|la géographie|La geografia è interessante.|La géographie est intéressante.
la scienza|la science|La scienza avanza.|La science avance.
il testo|le texte|Leggo il testo.|Je lis le texte.
la frase|la phrase|Scrivo una frase.|J’écris une phrase.
il verbo|le verbe|Il verbo è irregolare.|Le verbe est irrégulier.
la grammatica|la grammaire|La grammatica è difficile.|La grammaire est difficile.
l’esercizio|l’exercice|Faccio un esercizio.|Je fais un exercice.
il riassunto|le résumé|Scrivo un riassunto.|J’écris un résumé.
la pagina|la page|Apri la pagina dieci.|Ouvre la page dix.
la lettera|la lettre|Scrivo una lettera.|J’écris une lettre.
#espressioni
Quanto costa ?|Combien ça coûte ?|Quanto costa questo libro ?|Combien coûte ce livre ?
Permesso ?|Puis-je entrer ?, Pardon|Permesso ? Posso entrare ?|Puis-je entrer ?
Davvero ?|Vraiment ?|Davvero ? Non lo sapevo.|Vraiment ? Je ne le savais pas.
Hai ragione|Tu as raison|Hai ragione tu.|Tu as raison.
Ci penso io|Je m’en occupe|Non preoccuparti, ci penso io.|Ne t’inquiète pas, je m’en occupe.
Meno male !|Heureusement !|Meno male che sei arrivato !|Heureusement que tu es arrivé !
Può darsi|Peut-être, il se peut|Può darsi che piova.|Il se peut qu’il pleuve.
In ogni caso|De toute façon|In ogni caso, ti chiamo.|De toute façon, je t’appelle.
Che bella sorpresa !|Quelle belle surprise !|Che bella sorpresa, grazie !|Quelle belle surprise, merci !
Ne vale la pena|Ça vaut le coup|Ne vale la pena.|Ça vaut le coup.
#general
anche|aussi|Vengo anche io.|Je viens aussi.
solo|seulement|Ho solo un euro.|Je n’ai qu’un euro.
però|pourtant, mais|È caro, però è bello.|C’est cher, mais c’est beau.
quindi|donc|Piove, quindi resto.|Il pleut, donc je reste.
invece|au contraire, en revanche|Io invece preferisco il tè.|Moi, en revanche, je préfère le thé.
insieme|ensemble|Andiamo insieme.|Allons ensemble.
senza|sans|Caffè senza zucchero.|Café sans sucre.
con|avec|Vengo con te.|Je viens avec toi.
circa|environ|Costa circa dieci euro.|Ça coûte environ dix euros.
abbastanza|assez|Sono abbastanza stanco.|Je suis assez fatigué.
troppo|trop|È troppo tardi.|Il est trop tard.
qualcosa|quelque chose|Vuoi qualcosa ?|Tu veux quelque chose ?
qualcuno|quelqu’un|C’è qualcuno ?|Il y a quelqu’un ?
niente|rien|Non ho niente.|Je n’ai rien.
nessuno|personne, aucun|Non c’è nessuno.|Il n’y a personne.
#numeri
primo|premier|Il primo giorno.|Le premier jour.
secondo|deuxième, second|Il secondo piano.|Le deuxième étage.
terzo|troisième|Il terzo bicchiere.|Le troisième verre.
quarto|quatrième, quart|Un quarto d’ora.|Un quart d’heure.
quinto|cinquième|Il quinto capitolo.|Le cinquième chapitre.
ultimo|dernier|L’ultimo giorno.|Le dernier jour.
la metà|la moitié|Mangio la metà.|Je mange la moitié.
il doppio|le double|Costa il doppio.|Ça coûte le double.
cinquecento|cinq cents|Cinquecento grammi.|Cinq cents grammes.
il milione|le million|Un milione di euro.|Un million d’euros.`.split('\n').forEach(l=>{if(l[0]==='#'){c=l.slice(1);return}const p=l.split('|');if(!p[2]||!WC[c])return;WC[c].w.push([p[0],p[1],p[2]]);TR[p[0]]=p[3]});
Object.assign(PLO,{'vecchio':'vecchi / vecchie','il giornalista':'i giornalisti','il dentista':'i dentisti','l’autista':'gli autisti','il cacciavite':'i cacciavite','il conto corrente':'i conti correnti','la camera singola':'le camere singole','la camera doppia':'le camere doppie','il garage':'i garage','il mouse':'i mouse','la serie':'le serie','l’assunzione':'le assunzioni','il fuso orario':'i fusi orari'});
NP.push('la pensione completa','il Natale','la Pasqua','il Capodanno','il miele','la farina','il sangue','la lana','il cotone','la seta','la matematica','l’altro ieri');
})();
(()=>{
let c;
`#verbi
decidere|décider|Devo decidere presto.|Je dois décider vite.
ricordare|se souvenir de, rappeler|Ricordo il suo nome.|Je me souviens de son nom.
spiegare|expliquer|Il professore spiega la regola.|Le professeur explique la règle.
usare|utiliser|Uso il telefono ogni giorno.|J’utilise le téléphone tous les jours.
aiutare|aider|Posso aiutarti ?|Je peux t’aider ?
incontrare|rencontrer, croiser|Incontro un amico in centro.|Je croise un ami en ville.
cambiare|changer|Voglio cambiare casa.|Je veux changer de maison.
mostrare|montrer|Mi mostri la foto ?|Tu me montres la photo ?
immaginare|imaginer|Immagino che sia stanco.|J’imagine qu’il est fatigué.
sembrare|sembler, avoir l’air|Sembra facile.|Ça a l’air facile.
preferire|préférer|Preferisco il tè al caffè.|Je préfère le thé au café.
smettere|arrêter|Smetto di fumare.|J’arrête de fumer.
#lavoro
l’esperienza|l’expérience|Ho molta esperienza.|J’ai beaucoup d’expérience.
il responsabile|le responsable|Parlo con il responsabile.|Je parle avec le responsable.
il guadagno|le gain, le bénéfice|Il guadagno è buono.|Le bénéfice est bon.
#general
soprattutto|surtout|Mi piace soprattutto la pizza.|J’aime surtout la pizza.
almeno|au moins|Almeno chiama !|Appelle au moins !
ormai|désormais, à présent|Ormai è troppo tardi.|À présent, il est trop tard.
infatti|en effet|Infatti, hai ragione.|En effet, tu as raison.
comunque|de toute façon, quand même|Comunque, grazie.|Quoi qu’il en soit, merci.
probabilmente|probablement|Probabilmente domani piove.|Demain, il pleuvra probablement.
altrimenti|sinon|Sbrigati, altrimenti perdi il treno.|Dépêche-toi, sinon tu rates le train.
mentre|pendant que|Mentre mangio, leggo.|Pendant que je mange, je lis.
#emozioni
la fiducia|la confiance|Ho fiducia in te.|J’ai confiance en toi.
il dubbio|le doute|Ho un dubbio.|J’ai un doute.
l’imbarazzo|la gêne|Provo imbarazzo.|Je ressens de la gêne.
la rabbia|la colère|Ho tanta rabbia.|J’ai beaucoup de colère.
#tempo
ogni tanto|de temps en temps|Ogni tanto vado al cinema.|De temps en temps, je vais au cinéma.
di recente|récemment|Ho cambiato lavoro di recente.|J’ai changé de travail récemment.
da tempo|depuis longtemps|Ti aspetto da tempo.|Je t’attends depuis longtemps.
per sempre|pour toujours|Resterò qui per sempre.|Je resterai ici pour toujours.
#espressioni
Che fortuna !|Quelle chance !|Hai vinto ? Che fortuna !|Tu as gagné ? Quelle chance !
Non importa|Ça n’a pas d’importance|Non importa, è lo stesso.|Peu importe, c’est pareil.
Fammi sapere|Fais-moi savoir|Fammi sapere domani.|Fais-moi savoir demain.
Tieni duro !|Tiens bon !|Tieni duro, ce la fai !|Tiens bon, tu y arrives !
Che sollievo !|Quel soulagement !|È finito ? Che sollievo !|C’est fini ? Quel soulagement !
Mi raccomando|Surtout, je te recommande|Mi raccomando, non tardare.|Surtout, ne sois pas en retard.
#casa
il vicinato|le voisinage|Il vicinato è tranquillo.|Le voisinage est tranquille.
l’affitto|le loyer, la location|L’affitto è alto.|Le loyer est élevé.
il condominio|l’immeuble (copropriété)|Abito in un condominio.|J’habite dans un immeuble.
#citta
il traffico|la circulation|C’è molto traffico.|Il y a beaucoup de circulation.
la metropolitana|le métro|Prendo la metropolitana.|Je prends le métro.
il cartello|le panneau|Leggi il cartello.|Lis le panneau.
#salute
la salute|la santé|La salute è importante.|La santé est importante.
il sintomo|le symptôme|Ho un sintomo strano.|J’ai un symptôme étrange.
guarire|guérir|Spero di guarire presto.|J’espère guérir vite.
#scuola
l’argomento|le sujet|L’argomento è interessante.|Le sujet est intéressant.
l’errore|l’erreur|Ho fatto un errore.|J’ai fait une erreur.
la pronuncia|la prononciation|La pronuncia è difficile.|La prononciation est difficile.
#tecno
lo smartphone|le smartphone|Lo smartphone è nuovo.|Le smartphone est neuf.`.split('\n').forEach(l=>{if(l[0]==='#'){c=l.slice(1);return}const p=l.split('|');if(!p[2]||!WC[c])return;WC[c].w.push([p[0],p[1],p[2]]);TR[p[0]]=p[3]});
Object.assign(PLO,{'il condominio':'i condomini','lo smartphone':'gli smartphone','il responsabile':'i responsabili'});
NP.push('la fiducia','la rabbia','il traffico','la salute','il vicinato');
})();
(()=>{
// Vocabulaire ajouté le 10/12 : 20 mots par catégorie.
let c;
`#general
buonasera|bonsoir|Buonasera, signora.|Bonsoir, madame.
come|comment, comme|Come stai ?|Comment vas-tu ?
chi|qui|Chi è ?|Qui est-ce ?
che cosa|qu’est-ce que, quoi|Che cosa fai ?|Qu’est-ce que tu fais ?
quanto|combien|Quanto tempo hai ?|Combien de temps as-tu ?
quale|quel, lequel|Quale preferisci ?|Lequel préfères-tu ?
o|ou|Tè o caffè ?|Thé ou café ?
se|si|Se piove, resto a casa.|S’il pleut, je reste à la maison.
anzi|au contraire, et même|Non è caro, anzi !|Ce n’est pas cher, au contraire !
tutto|tout|Ho capito tutto.|J’ai tout compris.
ognuno|chacun|Ognuno paga per sé.|Chacun paie pour soi.
qui|ici|Abito qui.|J’habite ici.
lì|là|Il libro è lì.|Le livre est là.
così|ainsi, comme ça|Si fa così.|On fait comme ça.
l’idea|l’idée|Che bella idea !|Quelle bonne idée !
la cosa|la chose|Ho tante cose da fare.|J’ai beaucoup de choses à faire.
la persona|la personne|È una persona gentile.|C’est une personne gentille.
la gente|les gens|C’è tanta gente.|Il y a beaucoup de monde.
davvero|vraiment|È davvero buono.|C’est vraiment bon.
quasi|presque|Ho quasi finito.|J’ai presque fini.
#casa
il pavimento|le sol|Il pavimento è pulito.|Le sol est propre.
la mensola|l’étagère|Il vaso è sulla mensola.|Le vase est sur l’étagère.
il cassetto|le tiroir|Le forbici sono nel cassetto.|Les ciseaux sont dans le tiroir.
la poltrona|le fauteuil|Leggo in poltrona.|Je lis dans le fauteuil.
il cortile|la cour|I bambini giocano in cortile.|Les enfants jouent dans la cour.
il corridoio|le couloir|Il bagno è in fondo al corridoio.|La salle de bain est au bout du couloir.
il salotto|le salon|Guardiamo la TV in salotto.|Nous regardons la télé au salon.
la sala da pranzo|la salle à manger|Mangiamo nella sala da pranzo.|Nous mangeons dans la salle à manger.
l’ingresso|l’entrée|Lascia le scarpe all’ingresso.|Laisse tes chaussures dans l’entrée.
il cancello|le portail|Chiudi il cancello.|Ferme le portail.
il campanello|la sonnette|Suona il campanello.|La sonnette sonne.
la lavastoviglie|le lave-vaisselle|Metto i piatti nella lavastoviglie.|Je mets les assiettes dans le lave-vaisselle.
il bicchiere|le verre|Un bicchiere d’acqua fresca.|Un verre d’eau fraîche.
la tazza|la tasse|Una tazza di tè.|Une tasse de thé.
la pentola|la casserole|L’acqua bolle nella pentola.|L’eau bout dans la casserole.
la padella|la poêle|Scaldo l’olio in padella.|Je fais chauffer l’huile dans la poêle.
il cestino|la poubelle, la corbeille|Butta la carta nel cestino.|Jette le papier dans la poubelle.
il riscaldamento|le chauffage|Accendo il riscaldamento.|J’allume le chauffage.
la luce|la lumière|Spegni la luce, per favore.|Éteins la lumière, s’il te plaît.
pulire|nettoyer|Pulisco la casa il sabato.|Je nettoie la maison le samedi.
#viaggio
la partenza|le départ|La partenza è alle sei.|Le départ est à six heures.
l’arrivo|l’arrivée|L’arrivo è previsto alle dieci.|L’arrivée est prévue à dix heures.
l’ostello|l’auberge de jeunesse|Dormiamo in un ostello.|Nous dormons dans une auberge de jeunesse.
la guida turistica|le guide touristique (livre)|Ho comprato una guida turistica.|J’ai acheté un guide touristique.
la visita guidata|la visite guidée|Facciamo una visita guidata.|Nous faisons une visite guidée.
l’ufficio turistico|l’office de tourisme|L’ufficio turistico è in piazza.|L’office de tourisme est sur la place.
la cartina|le plan, la carte|Guardo la cartina della città.|Je regarde le plan de la ville.
la macchina fotografica|l’appareil photo|Non dimenticare la macchina fotografica !|N’oublie pas l’appareil photo !
il noleggio|la location (véhicule)|Il noleggio della macchina costa poco.|La location de la voiture coûte peu.
noleggiare|louer (un véhicule)|Noleggiamo una bici.|Nous louons un vélo.
visitare|visiter|Voglio visitare Firenze.|Je veux visiter Florence.
viaggiare|voyager|Mi piace viaggiare.|J’aime voyager.
fare le valigie|faire ses valises|Stasera faccio le valigie.|Ce soir, je fais mes valises.
l’andata e ritorno|l’aller-retour|Un biglietto di andata e ritorno.|Un billet aller-retour.
il check-in|l’enregistrement|Il check-in apre alle otto.|L’enregistrement ouvre à huit heures.
il passeggero|le passager|I passeggeri salgono a bordo.|Les passagers montent à bord.
l’estero|l’étranger|Lavoro all’estero.|Je travaille à l’étranger.
il paese|le pays, le village|Visito un paese piccolo.|Je visite un petit village.
lo stabilimento balneare|la plage privée|Andiamo allo stabilimento balneare.|Nous allons à la plage privée.
la crema solare|la crème solaire|Metti la crema solare !|Mets de la crème solaire !
#trasporti
il tram|le tram|Prendo il tram per il centro.|Je prends le tram pour aller au centre.
il pullman|l’autocar|Il pullman parte dalla piazza.|L’autocar part de la place.
il controllore|le contrôleur|Il controllore controlla i biglietti.|Le contrôleur vérifie les billets.
l’abbonamento|l’abonnement|Ho l’abbonamento mensile.|J’ai l’abonnement mensuel.
la ruota|la roue|Cambio la ruota della macchina.|Je change la roue de la voiture.
il volante|le volant|Tieni il volante con due mani.|Tiens le volant à deux mains.
il freno|le frein|Premi il freno !|Appuie sur le frein !
il motore|le moteur|Il motore fa rumore.|Le moteur fait du bruit.
la cintura di sicurezza|la ceinture de sécurité|Allaccia la cintura di sicurezza.|Attache ta ceinture de sécurité.
l’incidente|l’accident|C’è stato un incidente.|Il y a eu un accident.
le strisce pedonali|le passage piéton|Attraversa sulle strisce pedonali.|Traverse sur le passage piéton.
parcheggiare|se garer|Non riesco a parcheggiare.|Je n’arrive pas à me garer.
frenare|freiner|Frena, c’è il rosso !|Freine, le feu est rouge !
la multa|l’amende, la contravention|Ho preso una multa.|J’ai eu une amende.
l’uscita|la sortie|Prendi la prossima uscita.|Prends la prochaine sortie.
la galleria|le tunnel|Il treno entra in galleria.|Le train entre dans le tunnel.
la biglietteria|le guichet (billets)|Compro il biglietto in biglietteria.|J’achète le billet au guichet.
il vagone|le wagon|Il nostro vagone è il numero cinque.|Notre wagon est le numéro cinq.
il pieno|le plein (d’essence)|Faccio il pieno.|Je fais le plein.
scendere|descendre|Scendo alla prossima fermata.|Je descends au prochain arrêt.
#cibo
lo zucchero|le sucre|Prendo il caffè senza zucchero.|Je prends le café sans sucre.
l’aglio|l’ail|Un po’ d’aglio nella salsa.|Un peu d’ail dans la sauce.
la panna|la crème|Fragole con panna.|Des fraises à la crème.
lo yogurt|le yaourt|Uno yogurt alla fragola.|Un yaourt à la fraise.
il salame|le saucisson|Un panino col salame.|Un sandwich au saucisson.
il tè|le thé|Bevo un tè caldo.|Je bois un thé chaud.
la spremuta|le jus pressé|Una spremuta d’arancia.|Un jus d’orange pressé.
il cornetto|le croissant|Cappuccino e cornetto.|Un cappuccino et un croissant.
il cappuccino|le cappuccino|Un cappuccino, per favore.|Un cappuccino, s’il vous plaît.
la focaccia|la focaccia|La focaccia è ancora calda.|La focaccia est encore chaude.
il risotto|le risotto|Un risotto ai funghi.|Un risotto aux champignons.
le lasagne|les lasagnes|Le lasagne della nonna.|Les lasagnes de grand-mère.
la bruschetta|la bruschetta|Una bruschetta al pomodoro.|Une bruschetta à la tomate.
il parmigiano|le parmesan|Un po’ di parmigiano sulla pasta.|Un peu de parmesan sur les pâtes.
il basilico|le basilic|Basilico fresco.|Du basilic frais.
la carne macinata|la viande hachée|Compro la carne macinata.|J’achète de la viande hachée.
i frutti di mare|les fruits de mer|Spaghetti ai frutti di mare.|Des spaghettis aux fruits de mer.
la merenda|le goûter|Pane e cioccolato per merenda.|Du pain et du chocolat pour le goûter.
il sugo|la sauce (tomate)|Il sugo cuoce piano.|La sauce mijote doucement.
l’oliva|l’olive|Olive verdi e nere.|Des olives vertes et noires.
#citta
la città|la ville|Roma è una città bellissima.|Rome est une très belle ville.
il vicolo|la ruelle|Un vicolo stretto.|Une ruelle étroite.
il viale|l’avenue, le boulevard|Passeggiamo lungo il viale.|Nous nous promenons le long de l’avenue.
lo stadio|le stade|Lo stadio è pieno.|Le stade est plein.
il centro commerciale|le centre commercial|Il centro commerciale apre alle nove.|Le centre commercial ouvre à neuf heures.
il grattacielo|le gratte-ciel|Un grattacielo altissimo.|Un très haut gratte-ciel.
la torre|la tour|La torre è alta cento metri.|La tour fait cent mètres de haut.
il duomo|la cathédrale|Il duomo di Milano.|La cathédrale de Milan.
il comune|la commune, la mairie|Vado in comune per un documento.|Je vais à la mairie pour un document.
l’abitante|l’habitant|La città ha un milione di abitanti.|La ville compte un million d’habitants.
la zona pedonale|la zone piétonne|Il centro è zona pedonale.|Le centre est une zone piétonne.
il lampione|le réverbère|Il lampione è spento.|Le réverbère est éteint.
la panchina|le banc|Mi siedo su una panchina.|Je m’assois sur un banc.
il rumore|le bruit|In città c’è troppo rumore.|En ville, il y a trop de bruit.
il tabaccaio|le bureau de tabac|Compro i francobolli dal tabaccaio.|J’achète des timbres au bureau de tabac.
la polizia|la police|Chiama la polizia !|Appelle la police !
l’angolo|le coin|Il bar è all’angolo.|Le café est au coin de la rue.
attraversare|traverser|Attraversa la strada con attenzione.|Traverse la rue prudemment.
la pasticceria|la pâtisserie|Compro una torta in pasticceria.|J’achète un gâteau à la pâtisserie.
il cimitero|le cimetière|Il cimitero è fuori città.|Le cimetière est en dehors de la ville.
#famiglia
la figlia|la fille (enfant)|Mia figlia ha tre anni.|Ma fille a trois ans.
la nipote|la nièce, la petite-fille|Mia nipote abita a Napoli.|Ma nièce habite à Naples.
la mamma|la maman|La mamma prepara la cena.|Maman prépare le dîner.
il papà|le papa|Il papà legge il giornale.|Papa lit le journal.
la cognata|la belle-sœur|Mia cognata è simpatica.|Ma belle-sœur est sympathique.
il genero|le gendre|Il genero è gentile.|Le gendre est gentil.
la nuora|la belle-fille|La nuora vive con noi.|La belle-fille vit avec nous.
il bisnonno|l’arrière-grand-père|Il mio bisnonno era contadino.|Mon arrière-grand-père était paysan.
il neonato|le nouveau-né|Il neonato dorme.|Le nouveau-né dort.
il figlio unico|le fils unique|Sono figlio unico.|Je suis fils unique.
sposarsi|se marier|Si sposano a maggio.|Ils se marient en mai.
il divorzio|le divorce|Hanno chiesto il divorzio.|Ils ont demandé le divorce.
l’adolescente|l’adolescent|Mio figlio è un adolescente.|Mon fils est un adolescent.
la vedova|la veuve|La vedova vive da sola.|La veuve vit seule.
il compagno|le compagnon|Il mio compagno cucina bene.|Mon compagnon cuisine bien.
la compagna|la compagne|La sua compagna è medico.|Sa compagne est médecin.
l’anziano|la personne âgée|Aiuto un anziano ad attraversare la strada.|J’aide une personne âgée à traverser la rue.
la nascita|la naissance|La nascita di mio figlio è stata una gioia.|La naissance de mon fils a été une joie.
crescere|grandir|I bambini crescono in fretta.|Les enfants grandissent vite.
assomigliare|ressembler|Assomigli a tua madre.|Tu ressembles à ta mère.
#lavoro
il datore di lavoro|l’employeur|Il datore di lavoro paga lo stipendio.|L’employeur verse le salaire.
lo straordinario|les heures supplémentaires|Faccio gli straordinari.|Je fais des heures supplémentaires.
la promozione|la promotion|Ho avuto una promozione.|J’ai eu une promotion.
lo stagista|le stagiaire|Lo stagista impara in fretta.|Le stagiaire apprend vite.
il socio|l’associé|Il mio socio è in ferie.|Mon associé est en congé.
l’orario di lavoro|les horaires de travail|L’orario di lavoro è flessibile.|Les horaires de travail sont flexibles.
la mansione|la tâche, la fonction|Ho molte mansioni.|J’ai beaucoup de tâches.
la presentazione|la présentation|Preparo una presentazione.|Je prépare une présentation.
la trasferta|le déplacement professionnel|Sono in trasferta a Roma.|Je suis en déplacement à Rome.
licenziare|licencier|L’azienda vuole licenziare dieci persone.|L’entreprise veut licencier dix personnes.
dimettersi|démissionner|Ho deciso di dimettermi.|J’ai décidé de démissionner.
il disoccupato|le chômeur|Mio cugino è disoccupato.|Mon cousin est au chômage.
la disoccupazione|le chômage|La disoccupazione è alta.|Le chômage est élevé.
il sindacato|le syndicat|Il sindacato organizza uno sciopero.|Le syndicat organise une grève.
il magazzino|l’entrepôt|La merce è in magazzino.|La marchandise est à l’entrepôt.
la merce|la marchandise|La merce arriva domani.|La marchandise arrive demain.
il preventivo|le devis|Mi manda un preventivo ?|Vous m’envoyez un devis ?
l’obiettivo|l’objectif|Abbiamo raggiunto l’obiettivo.|Nous avons atteint l’objectif.
il successo|le succès|Il progetto è un successo.|Le projet est un succès.
il lavoro a tempo pieno|le travail à temps plein|Cerco un lavoro a tempo pieno.|Je cherche un travail à temps plein.
#corpo
la faccia|le visage, la figure|Lavati la faccia.|Lave-toi le visage.
l’occhio|l’œil|Mi fa male l’occhio.|J’ai mal à l’œil.
il dito del piede|l’orteil|Ho sbattuto il dito del piede.|Je me suis cogné l’orteil.
il fegato|le foie|Il fegato è un organo importante.|Le foie est un organe important.
il rene|le rein|Ho male ai reni.|J’ai mal aux reins.
lo scheletro|le squelette|Lo scheletro ha più di duecento ossa.|Le squelette compte plus de deux cents os.
la coscia|la cuisse|Ho un livido sulla coscia.|J’ai un bleu sur la cuisse.
il livido|le bleu, l’hématome|Ho un livido sul braccio.|J’ai un bleu sur le bras.
la ferita|la blessure|La ferita guarisce.|La blessure guérit.
il sudore|la sueur|Sono pieno di sudore.|Je suis en sueur.
respirare|respirer|Respira profondamente.|Respire profondément.
il battito|le battement|Il battito del cuore è regolare.|Le battement du cœur est régulier.
la nuca|la nuque|Ho un dolore alla nuca.|J’ai une douleur à la nuque.
il palmo|la paume|Il palmo della mano.|La paume de la main.
il pugno|le poing|Chiudo il pugno.|Je serre le poing.
i baffi|la moustache|Mio nonno ha i baffi.|Mon grand-père a une moustache.
la ruga|la ride|Ho una ruga sulla fronte.|J’ai une ride sur le front.
la cicatrice|la cicatrice|Ha una cicatrice sul mento.|Il a une cicatrice au menton.
l’intestino|l’intestin|L’intestino digerisce il cibo.|L’intestin digère les aliments.
il corpo|le corps|Il corpo umano è complesso.|Le corps humain est complexe.
#vestiti
la borsetta|le sac à main|La borsetta è di pelle.|Le sac à main est en cuir.
il reggiseno|le soutien-gorge|Compro un reggiseno.|J’achète un soutien-gorge.
le mutande|le slip, la culotte|Metto le mutande nel cassetto.|Je range les sous-vêtements dans le tiroir.
la canottiera|le débardeur|Porto una canottiera bianca.|Je porte un débardeur blanc.
il gilet|le gilet|Un gilet di lana.|Un gilet en laine.
le ciabatte|les pantoufles, les tongs|In casa porto le ciabatte.|À la maison, je porte des pantoufles.
le scarpe da ginnastica|les baskets|Corro con le scarpe da ginnastica.|Je cours avec mes baskets.
il tacco|le talon (chaussure)|Scarpe con il tacco alto.|Des chaussures à talon haut.
la collana|le collier|Una collana di perle.|Un collier de perles.
gli orecchini|les boucles d’oreilles|Porta gli orecchini d’oro.|Elle porte des boucles d’oreilles en or.
il braccialetto|le bracelet|Un braccialetto d’argento.|Un bracelet en argent.
il camerino|la cabine d’essayage|Posso provarlo nel camerino ?|Je peux l’essayer en cabine ?
la moda|la mode|Mi piace la moda italiana.|J’aime la mode italienne.
la divisa|l’uniforme|L’infermiere porta la divisa.|L’infirmier porte l’uniforme.
il berretto|le bonnet|Metti il berretto, fa freddo.|Mets ton bonnet, il fait froid.
il cappuccio|la capuche|Una felpa con il cappuccio.|Un sweat à capuche.
il colletto|le col|Il colletto della camicia.|Le col de la chemise.
vestirsi|s’habiller|Mi vesto in fretta.|Je m’habille vite.
spogliarsi|se déshabiller|Mi spoglio e vado a letto.|Je me déshabille et je vais au lit.
stirare|repasser|Stiro la camicia.|Je repasse la chemise.
#meteo
nevicare|neiger|Nevica da ieri.|Il neige depuis hier.
il grado|le degré|Oggi ci sono trenta gradi.|Aujourd’hui, il fait trente degrés.
l’umidità|l’humidité|C’è molta umidità.|Il y a beaucoup d’humidité.
l’ombra|l’ombre|Mi siedo all’ombra.|Je m’assois à l’ombre.
la siccità|la sécheresse|La siccità dura da mesi.|La sécheresse dure depuis des mois.
l’alluvione|l’inondation|L’alluvione ha distrutto il ponte.|L’inondation a détruit le pont.
l’uragano|l’ouragan|Un uragano si avvicina.|Un ouragan approche.
il terremoto|le tremblement de terre|C’è stato un terremoto.|Il y a eu un tremblement de terre.
l’afa|la chaleur étouffante|Oggi c’è un’afa terribile.|Aujourd’hui, il fait une chaleur étouffante.
la goccia|la goutte|Cade qualche goccia.|Il tombe quelques gouttes.
il fango|la boue|Le scarpe sono piene di fango.|Les chaussures sont pleines de boue.
la pozzanghera|la flaque|Salto nella pozzanghera.|Je saute dans la flaque.
il bollettino meteo|le bulletin météo|Ascolto il bollettino meteo.|J’écoute le bulletin météo.
il fresco|la fraîcheur|La sera c’è un po’ di fresco.|Le soir, il fait un peu frais.
il calore|la chaleur|Il calore del sole.|La chaleur du soleil.
la raffica di vento|la rafale de vent|Una raffica di vento forte.|Une forte rafale de vent.
la valanga|l’avalanche|Pericolo di valanghe.|Risque d’avalanches.
il termometro|le thermomètre|Il termometro segna zero gradi.|Le thermomètre indique zéro degré.
sciogliersi|fondre|La neve si scioglie.|La neige fond.
rinfrescare|se rafraîchir|Stasera rinfresca.|Ce soir, ça se rafraîchit.
#svago
la fotografia|la photographie|La fotografia è la mia passione.|La photographie est ma passion.
l’hobby|le passe-temps|Il mio hobby è il disegno.|Mon passe-temps, c’est le dessin.
la canzone|la chanson|Una canzone italiana.|Une chanson italienne.
suonare|jouer (d’un instrument)|Suono il violino.|Je joue du violon.
il violino|le violon|Il violino è difficile.|Le violon est difficile.
il giardinaggio|le jardinage|Il giardinaggio mi rilassa.|Le jardinage me détend.
pescare|pêcher|Il nonno va a pescare.|Grand-père va pêcher.
il cruciverba|les mots croisés|Faccio il cruciverba.|Je fais les mots croisés.
il puzzle|le puzzle|Un puzzle di mille pezzi.|Un puzzle de mille pièces.
le carte|les cartes (à jouer)|Giochiamo a carte.|Nous jouons aux cartes.
il videogioco|le jeu vidéo|Mio figlio gioca ai videogiochi.|Mon fils joue aux jeux vidéo.
lo spettacolo|le spectacle|Lo spettacolo inizia alle nove.|Le spectacle commence à neuf heures.
la discoteca|la discothèque|Sabato andiamo in discoteca.|Samedi, nous allons en boîte.
il circo|le cirque|I bambini amano il circo.|Les enfants adorent le cirque.
il parco divertimenti|le parc d’attractions|Andiamo al parco divertimenti.|Nous allons au parc d’attractions.
il picnic|le pique-nique|Facciamo un picnic al lago.|Nous faisons un pique-nique au lac.
rilassarsi|se détendre|La domenica mi rilasso.|Le dimanche, je me détends.
divertirsi|s’amuser|Ci divertiamo molto.|Nous nous amusons beaucoup.
il tempo libero|le temps libre|Nel tempo libero leggo.|Pendant mon temps libre, je lis.
dipingere|peindre|Mi piace dipingere.|J’aime peindre.
#tempo
gennaio|janvier|A gennaio fa freddo.|En janvier, il fait froid.
febbraio|février|Febbraio è corto.|Février est court.
marzo|mars|A marzo arriva la primavera.|En mars, le printemps arrive.
aprile|avril|Il mio compleanno è ad aprile.|Mon anniversaire est en avril.
maggio|mai|A maggio ci sono molti fiori.|En mai, il y a beaucoup de fleurs.
giugno|juin|La scuola finisce a giugno.|L’école se termine en juin.
luglio|juillet|A luglio andiamo al mare.|En juillet, nous allons à la mer.
agosto|août|Ad agosto molti negozi sono chiusi.|En août, beaucoup de magasins sont fermés.
settembre|septembre|A settembre ricomincia la scuola.|En septembre, l’école reprend.
ottobre|octobre|Ottobre è piovoso.|Octobre est pluvieux.
novembre|novembre|A novembre cadono le foglie.|En novembre, les feuilles tombent.
dicembre|décembre|Dicembre è il mese di Natale.|Décembre est le mois de Noël.
la mezzanotte|minuit|Arrivo a mezzanotte.|J’arrive à minuit.
il mezzogiorno|midi|Pranziamo a mezzogiorno.|Nous déjeunons à midi.
il quarto d’ora|le quart d’heure|Aspetto da un quarto d’ora.|J’attends depuis un quart d’heure.
la mezz’ora|la demi-heure|Il film inizia tra mezz’ora.|Le film commence dans une demi-heure.
il decennio|la décennie|Nell’ultimo decennio tutto è cambiato.|Au cours de la dernière décennie, tout a changé.
in anticipo|en avance|Sono arrivato in anticipo.|Je suis arrivé en avance.
in ritardo|en retard|Scusa, sono in ritardo.|Désolé, je suis en retard.
prima|avant, d’abord|Prima mangio, poi studio.|D’abord je mange, ensuite j’étudie.
#spesa
lo scaffale|le rayon, l’étagère|Il latte è sullo scaffale in fondo.|Le lait est sur le rayon du fond.
il reparto|le rayon (secteur)|Il reparto frutta è a destra.|Le rayon fruits est à droite.
il chilo|le kilo|Un chilo di mele, per favore.|Un kilo de pommes, s’il vous plaît.
l’etto|cent grammes|Due etti di prosciutto.|Deux cents grammes de jambon.
il litro|le litre|Un litro di latte.|Un litre de lait.
la bottiglia|la bouteille|Una bottiglia d’acqua.|Une bouteille d’eau.
il barattolo|le pot, la boîte|Un barattolo di marmellata.|Un pot de confiture.
la scatola|la boîte|Una scatola di biscotti.|Une boîte de biscuits.
il pacco|le paquet, le colis|Un pacco di pasta.|Un paquet de pâtes.
il rimborso|le remboursement|Vorrei un rimborso.|Je voudrais un remboursement.
la cassiera|la caissière|La cassiera è gentile.|La caissière est gentille.
il fruttivendolo|le marchand de fruits et légumes|Compro le arance dal fruttivendolo.|J’achète les oranges chez le marchand de fruits et légumes.
la spesa|les courses|Faccio la spesa il sabato.|Je fais les courses le samedi.
la qualità|la qualité|La qualità è ottima.|La qualité est excellente.
la marca|la marque|Che marca preferisci ?|Quelle marque préfères-tu ?
la garanzia|la garantie|Il prodotto ha due anni di garanzia.|Le produit a deux ans de garantie.
il prodotto|le produit|Un prodotto italiano.|Un produit italien.
spendere|dépenser|Spendo troppo.|Je dépense trop.
risparmiare|économiser|Voglio risparmiare.|Je veux économiser.
scegliere|choisir|Non so cosa scegliere.|Je ne sais pas quoi choisir.
#animali
il gallo|le coq|Il gallo canta all’alba.|Le coq chante à l’aube.
il pulcino|le poussin|Un pulcino giallo.|Un poussin jaune.
la lucertola|le lézard|Una lucertola sul muro.|Un lézard sur le mur.
la formica|la fourmi|Le formiche lavorano insieme.|Les fourmis travaillent ensemble.
la lumaca|l’escargot|La lumaca è lenta.|L’escargot est lent.
il gufo|le hibou|Il gufo esce di notte.|Le hibou sort la nuit.
il piccione|le pigeon|I piccioni in piazza.|Les pigeons sur la place.
il gabbiano|la mouette|Un gabbiano vola sul porto.|Une mouette vole au-dessus du port.
la giraffa|la girafe|La giraffa ha il collo lungo.|La girafe a un long cou.
la zebra|le zèbre|La zebra ha le strisce.|Le zèbre a des rayures.
il cammello|le chameau|Il cammello vive nel deserto.|Le chameau vit dans le désert.
il canguro|le kangourou|Il canguro salta.|Le kangourou saute.
il riccio|le hérisson|Un riccio in giardino.|Un hérisson dans le jardin.
il pappagallo|le perroquet|Il pappagallo parla.|Le perroquet parle.
il polpo|le poulpe|Il polpo ha otto tentacoli.|Le poulpe a huit tentacules.
il granchio|le crabe|Un granchio sulla spiaggia.|Un crabe sur la plage.
la medusa|la méduse|Attenzione alle meduse !|Attention aux méduses !
la vespa|la guêpe|Una vespa mi ha punto.|Une guêpe m’a piqué.
il verme|le ver|Un verme nella mela.|Un ver dans la pomme.
il cucciolo|le chiot, le petit (animal)|Il cucciolo gioca con la palla.|Le chiot joue avec la balle.
#numeri
ventidue|vingt-deux|Ventidue gradi.|Vingt-deux degrés.
ventotto|vingt-huit|Febbraio ha ventotto giorni.|Février a vingt-huit jours.
trentuno|trente et un|Gennaio ha trentuno giorni.|Janvier a trente et un jours.
trentatré|trente-trois|Ho trentatré anni.|J’ai trente-trois ans.
trecento|trois cents|Trecento chilometri.|Trois cents kilomètres.
quattrocento|quatre cents|Quattrocento pagine.|Quatre cents pages.
seicento|six cents|Seicento grammi di pasta.|Six cents grammes de pâtes.
settecento|sept cents|Settecento euro al mese.|Sept cents euros par mois.
ottocento|huit cents|Ottocento metri.|Huit cents mètres.
novecento|neuf cents|Novecento persone.|Neuf cents personnes.
duemila|deux mille|Duemila abitanti.|Deux mille habitants.
diecimila|dix mille|Diecimila euro.|Dix mille euros.
centomila|cent mille|Centomila persone.|Cent mille personnes.
il miliardo|le milliard|Un miliardo di persone.|Un milliard de personnes.
sesto|sixième|Il sesto piano.|Le sixième étage.
settimo|septième|Il settimo giorno.|Le septième jour.
ottavo|huitième|L’ottavo posto.|La huitième place.
nono|neuvième|Il nono mese.|Le neuvième mois.
decimo|dixième|Il decimo anniversario.|Le dixième anniversaire.
la dozzina|la douzaine|Una dozzina di uova.|Une douzaine d’œufs.
#colori
azzurro|bleu clair, azur|Il cielo è azzurro.|Le ciel est bleu.
turchese|turquoise|Il mare è turchese.|La mer est turquoise.
beige|beige|Un cappotto beige.|Un manteau beige.
bordeaux|bordeaux|Una borsa bordeaux.|Un sac bordeaux.
lilla|lilas|Fiori lilla.|Des fleurs lilas.
fucsia|fuchsia|Un vestito fucsia.|Une robe fuchsia.
argentato|argenté|Una macchina argentata.|Une voiture argentée.
castano|châtain|Ha i capelli castani.|Il a les cheveux châtains.
biondo|blond|Una ragazza bionda.|Une fille blonde.
avorio|ivoire|Un vestito avorio.|Une robe ivoire.
ocra|ocre|Una parete ocra.|Un mur ocre.
nocciola|noisette|Ha gli occhi nocciola.|Il a les yeux noisette.
colorato|coloré|Una sciarpa colorata.|Une écharpe colorée.
vivace|vif|Un rosso vivace.|Un rouge vif.
pallido|pâle|Un azzurro pallido.|Un bleu pâle.
a righe|à rayures|Una maglietta a righe.|Un t-shirt à rayures.
a quadri|à carreaux|Una camicia a quadri.|Une chemise à carreaux.
a pois|à pois|Una gonna a pois.|Une jupe à pois.
la sfumatura|la nuance|Una sfumatura di verde.|Une nuance de vert.
la tinta|la teinte|Scelgo una tinta chiara.|Je choisis une teinte claire.
#scuola
l’alunno|l’élève|L’alunno alza la mano.|L’élève lève la main.
la maestra|l’institutrice|La maestra legge una storia.|L’institutrice lit une histoire.
l’aula|la salle de classe|L’aula è al primo piano.|La salle de classe est au premier étage.
la ricreazione|la récréation|Giochiamo durante la ricreazione.|Nous jouons pendant la récréation.
l’astuccio|la trousse|Le penne sono nell’astuccio.|Les stylos sont dans la trousse.
il righello|la règle (outil)|Uso il righello.|J’utilise la règle.
le forbici|les ciseaux|Taglio la carta con le forbici.|Je coupe le papier avec les ciseaux.
la calcolatrice|la calculatrice|Posso usare la calcolatrice ?|Je peux utiliser la calculatrice ?
la pagella|le bulletin scolaire|Ho una bella pagella.|J’ai un bon bulletin.
la laurea|le diplôme universitaire|Ho la laurea in lettere.|J’ai un diplôme de lettres.
il diploma|le diplôme|Ho preso il diploma.|J’ai obtenu mon diplôme.
la borsa di studio|la bourse d’études|Ho vinto una borsa di studio.|J’ai obtenu une bourse d’études.
la materia|la matière|La mia materia preferita è la storia.|Ma matière préférée est l’histoire.
l’inglese|l’anglais|Studio l’inglese.|J’étudie l’anglais.
la biologia|la biologie|La biologia è affascinante.|La biologie est fascinante.
la chimica|la chimie|Il laboratorio di chimica.|Le laboratoire de chimie.
la fisica|la physique|La fisica è difficile.|La physique est difficile.
l’interrogazione|l’interrogation orale|Domani ho un’interrogazione.|Demain, j’ai une interrogation orale.
bocciare|recaler|Il professore non boccia nessuno.|Le professeur ne recale personne.
superare|réussir (un examen)|Ho superato l’esame !|J’ai réussi l’examen !
#emozioni
tranquillo/a|tranquille|Sono tranquillo.|Je suis tranquille.
commosso/a|ému(e)|Sono molto commossa.|Je suis très émue.
disperato/a|désespéré(e)|È disperato.|Il est désespéré.
entusiasta|enthousiaste|Sono entusiasta del progetto.|Le projet m’enthousiasme.
offeso/a|vexé(e)|È offesa con me.|Elle est vexée contre moi.
imbarazzato/a|gêné(e)|Mi sento imbarazzato.|Je me sens gêné.
grato/a|reconnaissant(e)|Ti sono grato.|Je te suis reconnaissant.
sereno/a|serein(e)|Oggi sono sereno.|Aujourd’hui, je suis serein.
nostalgico/a|nostalgique|Divento nostalgico.|Je deviens nostalgique.
sollevato/a|soulagé(e)|Sono sollevata.|Je suis soulagée.
confuso/a|perdu(e), confus(e)|Sono un po’ confuso.|Je suis un peu perdu.
emozionato/a|ému(e), excité(e)|Sono emozionata per il viaggio.|Je suis tout excitée par le voyage.
la felicità|le bonheur|La felicità è nelle piccole cose.|Le bonheur est dans les petites choses.
la nostalgia|la nostalgie|Ho nostalgia di casa.|J’ai le mal du pays.
la vergogna|la honte|Che vergogna !|Quelle honte !
l’ansia|l’anxiété|Ho un po’ d’ansia.|J’ai un peu d’anxiété.
la calma|le calme|Mantieni la calma.|Garde ton calme.
l’emozione|l’émotion|Un’emozione forte.|Une émotion forte.
il sentimento|le sentiment|Un sentimento sincero.|Un sentiment sincère.
piangere|pleurer|Il film mi fa piangere.|Le film me fait pleurer.
#verbi
parlare|parler|Parlo un po’ d’italiano.|Je parle un peu italien.
pensare|penser|Penso a te.|Je pense à toi.
credere|croire|Non ci credo !|Je n’y crois pas !
sperare|espérer|Spero di vederti presto.|J’espère te voir bientôt.
entrare|entrer|Entro in casa.|J’entre dans la maison.
uscire|sortir|Esco con gli amici.|Je sors avec des amis.
salire|monter|Salgo sul treno.|Je monte dans le train.
restare|rester|Resto a casa stasera.|Je reste à la maison ce soir.
mettere|mettre|Metto il libro sul tavolo.|Je mets le livre sur la table.
prendere|prendre|Prendo un caffè.|Je prends un café.
tenere|tenir, garder|Tengo la porta aperta.|Je tiens la porte ouverte.
finire|finir|Finisco il lavoro alle sei.|Je finis le travail à six heures.
vendere|vendre|Vendo la mia bici.|Je vends mon vélo.
ricevere|recevoir|Ricevo molte mail.|Je reçois beaucoup de courriels.
ridere|rire|Ridiamo insieme.|Nous rions ensemble.
camminare|marcher|Cammino ogni giorno.|Je marche tous les jours.
svegliarsi|se réveiller|Mi sveglio alle sette.|Je me réveille à sept heures.
lavarsi|se laver|Mi lavo le mani.|Je me lave les mains.
telefonare|téléphoner|Telefono a mia madre.|Je téléphone à ma mère.
lasciare|laisser, quitter|Lascio le chiavi sul tavolo.|Je laisse les clés sur la table.
#natura
la grotta|la grotte|Visitiamo una grotta.|Nous visitons une grotte.
la costa|la côte|La costa è rocciosa.|La côte est rocheuse.
il golfo|le golfe|Il golfo di Napoli.|Le golfe de Naples.
la cima|le sommet|Arriviamo in cima.|Nous arrivons au sommet.
il ghiacciaio|le glacier (montagne)|Il ghiacciaio si sta sciogliendo.|Le glacier est en train de fondre.
la palude|le marais|Una palude piena di zanzare.|Un marais plein de moustiques.
il ruscello|le ruisseau|Un ruscello nel bosco.|Un ruisseau dans la forêt.
la radice|la racine|Le radici dell’albero.|Les racines de l’arbre.
il seme|la graine|Pianto un seme.|Je plante une graine.
il cespuglio|le buisson|Un cespuglio di rose.|Un buisson de roses.
la quercia|le chêne|Una vecchia quercia.|Un vieux chêne.
il pino|le pin|Un pino sulla collina.|Un pin sur la colline.
la rosa|la rose|Una rosa rossa.|Une rose rouge.
il girasole|le tournesol|Un campo di girasoli.|Un champ de tournesols.
l’ambiente|l’environnement|Proteggiamo l’ambiente.|Protégeons l’environnement.
la natura|la nature|Amo la natura.|J’aime la nature.
il paesaggio|le paysage|Che paesaggio stupendo !|Quel paysage magnifique !
la pietra|la pierre|Una casa di pietra.|Une maison en pierre.
l’onda|la vague|Le onde sono alte.|Les vagues sont hautes.
la riva|la rive|Ci sediamo sulla riva del lago.|Nous nous asseyons sur la rive du lac.
#tecno
il tablet|la tablette|Leggo sul tablet.|Je lis sur la tablette.
gli auricolari|les écouteurs|Metto gli auricolari.|Je mets mes écouteurs.
i social|les réseaux sociaux|Passo troppo tempo sui social.|Je passe trop de temps sur les réseaux sociaux.
il profilo|le profil|Aggiorno il mio profilo.|Je mets à jour mon profil.
l’utente|l’utilisateur|L’utente inserisce la password.|L’utilisateur saisit le mot de passe.
l’aggiornamento|la mise à jour|C’è un nuovo aggiornamento.|Il y a une nouvelle mise à jour.
il software|le logiciel|Installo un software.|J’installe un logiciel.
la chiavetta USB|la clé USB|Salvo i file sulla chiavetta USB.|J’enregistre les fichiers sur la clé USB.
la cartella|le dossier|Apri la cartella dei documenti.|Ouvre le dossier des documents.
il motore di ricerca|le moteur de recherche|Uso un motore di ricerca.|J’utilise un moteur de recherche.
l’allegato|la pièce jointe|Ti mando l’allegato.|Je t’envoie la pièce jointe.
la fotocamera|l’appareil photo (du téléphone)|La fotocamera del telefono è ottima.|L’appareil photo du téléphone est excellent.
il microfono|le micro|Accendi il microfono.|Allume ton micro.
le cuffie|le casque (audio)|Metto le cuffie per ascoltare la musica.|Je mets mon casque pour écouter de la musique.
installare|installer|Installo l’applicazione.|J’installe l’application.
stampare|imprimer|Devo stampare il biglietto.|Je dois imprimer le billet.
caricare|charger|Carico il telefono.|Je charge le téléphone.
cancellare|effacer, supprimer|Ho cancellato la foto per sbaglio.|J’ai supprimé la photo par erreur.
collegarsi|se connecter|Mi collego a internet.|Je me connecte à internet.
internet|internet|Non c’è internet.|Il n’y a pas internet.
#espressioni
Benvenuto !|Bienvenue !|Benvenuto a casa nostra !|Bienvenue chez nous !
Che schifo !|Beurk !, C’est dégoûtant !|Che schifo questo caffè !|Ce café est dégoûtant !
Dai !|Allez !|Dai, andiamo !|Allez, on y va !
Boh !|Aucune idée !|Dov’è Marco ? Boh !|Où est Marco ? Aucune idée !
Figurati !|De rien !, Je t’en prie !|Grazie mille ! – Figurati !|Merci beaucoup ! – De rien !
Non c’è di che|Il n’y a pas de quoi|Grazie ! – Non c’è di che.|Merci ! – Il n’y a pas de quoi.
Che ore sono ?|Quelle heure est-il ?|Scusi, che ore sono ?|Excusez-moi, quelle heure est-il ?
Ci mancherebbe !|Bien sûr !, C’est la moindre des choses !|Ti aiuto io, ci mancherebbe !|Je t’aide, c’est la moindre des choses !
Sul serio ?|Sérieusement ?|Sul serio ? Non ci credo !|Sérieusement ? Je n’y crois pas !
Fa niente|Ce n’est rien|Sei in ritardo ? Fa niente.|Tu es en retard ? Ce n’est rien.
Stammi bene !|Prends soin de toi !|Ciao, stammi bene !|Salut, prends soin de toi !
Buona fortuna !|Bonne chance !|Buona fortuna per il colloquio !|Bonne chance pour l’entretien !
Ben fatto !|Bien joué !|Hai finito ? Ben fatto !|Tu as fini ? Bien joué !
Accidenti !|Zut !, Mince !|Accidenti, ho perso il treno !|Mince, j’ai raté le train !
Che noia !|Quel ennui !|Che noia questo film !|Que ce film est ennuyeux !
Ci sentiamo !|On s’appelle !|Ci sentiamo domani !|On s’appelle demain !
Lascia perdere|Laisse tomber|Lascia perdere, non importa.|Laisse tomber, ça n’a pas d’importance.
Ho capito|J’ai compris|Ah, ho capito !|Ah, j’ai compris !
Non c’è problema|Pas de problème|Vieni alle otto ? Non c’è problema.|Tu viens à huit heures ? Pas de problème.
Piano piano|Petit à petit|Piano piano, impari l’italiano.|Petit à petit, tu apprends l’italien.
#plurali
il dio|le dieu|Gli dei dell’Olimpo.|Les dieux de l’Olympe.
il bue|le bœuf|Il bue tira il carro.|Le bœuf tire la charrette.
l’eco|l’écho|Sento l’eco della mia voce.|J’entends l’écho de ma voix.
il tempio|le temple|Un tempio greco.|Un temple grec.
il miglio|le mille (distance)|Abbiamo camminato per tre miglia.|Nous avons marché trois milles.
il grido|le cri|Ho sentito un grido.|J’ai entendu un cri.
l’urlo|le hurlement|Un urlo nella notte.|Un hurlement dans la nuit.
il corno|la corne|Il toro ha le corna.|Le taureau a des cornes.
l’ala|l’aile|L’uccello apre le ali.|L’oiseau ouvre ses ailes.
l’arma|l’arme|Il soldato ha un’arma.|Le soldat a une arme.
il belga|le Belge|Il mio vicino è belga.|Mon voisin est belge.
lo psicologo|le psychologue|Lo psicologo ascolta.|Le psychologue écoute.
il tema|le thème, la rédaction|Scrivo un tema.|J’écris une rédaction.
il programma|le programme|Il programma è interessante.|Le programme est intéressant.
il pianeta|la planète|La Terra è un pianeta.|La Terre est une planète.
il poeta|le poète|Dante è un grande poeta.|Dante est un grand poète.
la crisi|la crise|La crisi è finita.|La crise est terminée.
l’analisi|l’analyse|Faccio le analisi del sangue.|Je fais une prise de sang.
la radio|la radio|Accendo la radio.|J’allume la radio.
il re|le roi|Il re e la regina.|Le roi et la reine.
#ristorante
il primo|le premier plat (pâtes, riz)|Come primo prendo gli spaghetti.|En premier plat, je prends des spaghettis.
il secondo piatto|le plat principal|Come secondo piatto, pesce.|Comme plat principal, du poisson.
il coperto|le couvert (frais)|Il coperto costa due euro.|Le couvert coûte deux euros.
la carta dei vini|la carte des vins|Posso vedere la carta dei vini ?|Je peux voir la carte des vins ?
il tovagliolo|la serviette de table|Mi porta un tovagliolo ?|Vous m’apportez une serviette ?
la tovaglia|la nappe|Una tovaglia bianca.|Une nappe blanche.
la trattoria|la trattoria, le petit restaurant|Mangiamo in una trattoria.|Nous mangeons dans une trattoria.
la pizzeria|la pizzeria|Andiamo in pizzeria ?|On va à la pizzeria ?
la porzione|la portion|Una porzione abbondante.|Une portion généreuse.
il vino della casa|le vin de la maison|Un quarto di vino della casa.|Un quart de vin de la maison.
l’acqua frizzante|l’eau gazeuse|Una bottiglia d’acqua frizzante.|Une bouteille d’eau gazeuse.
l’acqua naturale|l’eau plate|Preferisco l’acqua naturale.|Je préfère l’eau plate.
la specialità|la spécialité|Qual è la specialità della casa ?|Quelle est la spécialité de la maison ?
il digestivo|le digestif|Prendiamo un digestivo ?|On prend un digestif ?
l’aperitivo|l’apéritif|Facciamo un aperitivo alle sette.|On prend l’apéritif à sept heures.
il vegetariano|le végétarien|C’è un piatto per vegetariani ?|Y a-t-il un plat pour végétariens ?
il servizio|le service|Il servizio è incluso.|Le service est compris.
assaggiare|goûter|Vuoi assaggiare ?|Tu veux goûter ?
apparecchiare|mettre la table|Apparecchio la tavola.|Je mets la table.
il cucchiaino|la petite cuillère|Mi serve un cucchiaino.|Il me faut une petite cuillère.
#direzioni
girare|tourner|Giri a destra dopo il ponte.|Tournez à droite après le pont.
le indicazioni|les indications|Mi può dare indicazioni ?|Pouvez-vous m’indiquer le chemin ?
il nord|le nord|Milano è al nord.|Milan est dans le nord.
il sud|le sud|Napoli è al sud.|Naples est dans le sud.
l’est|l’est|Il sole sorge a est.|Le soleil se lève à l’est.
l’ovest|l’ouest|Il sole tramonta a ovest.|Le soleil se couche à l’ouest.
in alto|en haut|Il quadro è in alto.|Le tableau est en haut.
in basso|en bas|Guarda in basso.|Regarde en bas.
tra|entre|La banca è tra il bar e la farmacia.|La banque est entre le café et la pharmacie.
oltre|au-delà de|Oltre il ponte c’è il parco.|Au-delà du pont, il y a le parc.
verso|vers|Cammino verso il centro.|Je marche vers le centre.
fino a|jusqu’à|Vai fino al semaforo.|Va jusqu’au feu.
intorno a|autour de|Intorno alla piazza ci sono molti bar.|Autour de la place, il y a beaucoup de cafés.
qui vicino|tout près d’ici|C’è una farmacia qui vicino ?|Y a-t-il une pharmacie près d’ici ?
a piedi|à pied|Ci vado a piedi.|J’y vais à pied.
la direzione|la direction|Vado nella direzione giusta ?|Je vais dans la bonne direction ?
perdersi|se perdre|Mi sono perso in centro.|Je me suis perdu dans le centre.
il chilometro|le kilomètre|Il paese è a due chilometri.|Le village est à deux kilomètres.
il metro|le mètre|La fermata è a cento metri.|L’arrêt est à cent mètres.
proseguire|continuer (tout droit)|Prosegua dritto per cento metri.|Continuez tout droit sur cent mètres.
#salute
il mal di testa|le mal de tête|Ho un forte mal di testa.|J’ai un fort mal de tête.
l’influenza|la grippe|Ho l’influenza.|J’ai la grippe.
il pronto soccorso|les urgences|Andiamo al pronto soccorso.|Allons aux urgences.
la pillola|le comprimé|Prendo una pillola al giorno.|Je prends un comprimé par jour.
lo sciroppo|le sirop|Uno sciroppo per la tosse.|Un sirop contre la toux.
la pomata|la pommade|Metto la pomata sul braccio.|Je mets la pommade sur le bras.
il cerotto|le pansement|Mi serve un cerotto.|Il me faut un pansement.
l’infermiera|l’infirmière|L’infermiera mi misura la febbre.|L’infirmière prend ma température.
il paziente|le patient|Il paziente aspetta il medico.|Le patient attend le médecin.
l’assicurazione|l’assurance|Ho l’assicurazione sanitaria.|J’ai une assurance maladie.
il vaccino|le vaccin|Faccio il vaccino.|Je me fais vacciner.
la radiografia|la radiographie|Il medico chiede una radiografia.|Le médecin demande une radiographie.
il riposo|le repos|Il medico consiglia riposo.|Le médecin conseille du repos.
la pressione|la tension (artérielle)|Il medico misura la pressione.|Le médecin prend la tension.
lo studio medico|le cabinet médical|Lo studio medico apre alle nove.|Le cabinet médical ouvre à neuf heures.
ammalarsi|tomber malade|Mi sono ammalato in vacanza.|Je suis tombé malade en vacances.
ferito/a|blessé(e)|È ferito alla gamba.|Il est blessé à la jambe.
sano/a|en bonne santé, sain(e)|Il bambino è sano.|L’enfant est en bonne santé.
gonfio/a|gonflé(e), enflé(e)|Ho la caviglia gonfia.|J’ai la cheville enflée.
la guarigione|la guérison|Ti auguro una pronta guarigione.|Je te souhaite un prompt rétablissement.
#aggettivi
stretto|étroit|Una strada stretta.|Une rue étroite.
largo|large|Un fiume largo.|Un fleuve large.
pesante|lourd|Una valigia pesante.|Une valise lourde.
leggero|léger|Una giacca leggera.|Une veste légère.
caldo|chaud|Il tè è caldo.|Le thé est chaud.
freddo|froid|L’acqua è fredda.|L’eau est froide.
pulito|propre|La cucina è pulita.|La cuisine est propre.
sporco|sale|Le scarpe sono sporche.|Les chaussures sont sales.
gentile|gentil|Il cameriere è gentile.|Le serveur est gentil.
intelligente|intelligent|Una ragazza intelligente.|Une fille intelligente.
stupido|bête|Una domanda stupida.|Une question bête.
famoso|célèbre|Un attore famoso.|Un acteur célèbre.
importante|important|Una riunione importante.|Une réunion importante.
rumoroso|bruyant|Un vicino rumoroso.|Un voisin bruyant.
moderno|moderne|Un palazzo moderno.|Un immeuble moderne.
antico|ancien, antique|Una chiesa antica.|Une église ancienne.
dolce|doux, sucré|La torta è dolce.|Le gâteau est sucré.
amaro|amer|Il caffè è amaro.|Le café est amer.
magro|mince, maigre|Un gatto magro.|Un chat maigre.
grasso|gras, gros|Un formaggio grasso.|Un fromage gras.
#professioni
il farmacista|le pharmacien|Il farmacista mi consiglia uno sciroppo.|Le pharmacien me conseille un sirop.
il veterinario|le vétérinaire|Porto il cane dal veterinario.|J’emmène le chien chez le vétérinaire.
il postino|le facteur|Il postino porta le lettere.|Le facteur apporte les lettres.
l’idraulico|le plombier|L’idraulico ripara il rubinetto.|Le plombier répare le robinet.
l’elettricista|l’électricien|Chiamo l’elettricista.|J’appelle l’électricien.
il muratore|le maçon|Il muratore costruisce un muro.|Le maçon construit un mur.
il falegname|le menuisier|Il falegname lavora il legno.|Le menuisier travaille le bois.
il programmatore|le programmeur|Il programmatore scrive codice.|Le programmeur écrit du code.
il traduttore|le traducteur|Il traduttore parla tre lingue.|Le traducteur parle trois langues.
il commercialista|l’expert-comptable|Il commercialista controlla i conti.|L’expert-comptable vérifie les comptes.
il macellaio|le boucher|Il macellaio taglia la carne.|Le boucher coupe la viande.
il barista|le barman|Il barista prepara un caffè.|Le barman prépare un café.
il giardiniere|le jardinier|Il giardiniere taglia l’erba.|Le jardinier coupe l’herbe.
il pilota|le pilote|Il pilota parla ai passeggeri.|Le pilote parle aux passagers.
il soldato|le soldat|Il soldato è in servizio.|Le soldat est en service.
il fotografo|le photographe|Il fotografo scatta una foto.|Le photographe prend une photo.
lo scrittore|l’écrivain|Lo scrittore presenta il suo libro.|L’écrivain présente son livre.
il musicista|le musicien|Il musicista suona la chitarra.|Le musicien joue de la guitare.
il sarto|le tailleur|Il sarto accorcia i pantaloni.|Le tailleur raccourcit le pantalon.
la casalinga|la femme au foyer|Mia nonna era casalinga.|Ma grand-mère était femme au foyer.
#fruttaverdura
l’arancia|l’orange|Un’arancia succosa.|Une orange juteuse.
il mandarino|la mandarine|Un mandarino dolce.|Une mandarine sucrée.
l’ananas|l’ananas|L’ananas è maturo.|L’ananas est mûr.
il kiwi|le kiwi|Il kiwi è ricco di vitamine.|Le kiwi est riche en vitamines.
il fico|la figue|Un fico maturo.|Une figue mûre.
la prugna|la prune|Marmellata di prugne.|De la confiture de prunes.
il lampone|la framboise|Un dolce ai lamponi.|Un dessert aux framboises.
il mirtillo|la myrtille|Uno yogurt ai mirtilli.|Un yaourt aux myrtilles.
il pompelmo|le pamplemousse|Un succo di pompelmo.|Un jus de pamplemousse.
il cavolfiore|le chou-fleur|Il cavolfiore al forno.|Du chou-fleur au four.
il cavolo|le chou|Una zuppa di cavolo.|Une soupe au chou.
i broccoli|les brocolis|Pasta con i broccoli.|Des pâtes aux brocolis.
il carciofo|l’artichaut|Carciofi alla romana.|Des artichauts à la romaine.
l’asparago|l’asperge|Asparagi con il burro.|Des asperges au beurre.
il sedano|le céleri|Un gambo di sedano.|Une branche de céleri.
la zucca|la courge, le potiron|Una zuppa di zucca.|Une soupe de potiron.
il porro|le poireau|Porri e patate.|Des poireaux et des pommes de terre.
il ravanello|le radis|Ravanelli croccanti.|Des radis croquants.
la lenticchia|la lentille|Una zuppa di lenticchie.|Une soupe de lentilles.
il cece|le pois chiche|Pasta e ceci.|Des pâtes aux pois chiches.
#sport
la pallavolo|le volley-ball|Gioco a pallavolo.|Je joue au volley.
la pallacanestro|le basket|La pallacanestro è veloce.|Le basket est rapide.
l’atletica|l’athlétisme|Faccio atletica.|Je fais de l’athlétisme.
lo sci|le ski|Lo sci è il mio sport preferito.|Le ski est mon sport préféré.
la vela|la voile|Faccio un corso di vela.|Je fais un cours de voile.
l’equitazione|l’équitation|L’equitazione è costosa.|L’équitation coûte cher.
lo yoga|le yoga|Faccio yoga ogni mattina.|Je fais du yoga tous les matins.
la piscina|la piscine|Vado in piscina.|Je vais à la piscine.
il campionato|le championnat|La squadra vince il campionato.|L’équipe gagne le championnat.
la medaglia|la médaille|Una medaglia d’oro.|Une médaille d’or.
la vittoria|la victoire|Che bella vittoria !|Quelle belle victoire !
la sconfitta|la défaite|Una sconfitta difficile.|Une défaite difficile.
il pareggio|le match nul|La partita finisce con un pareggio.|Le match se termine sur un match nul.
l’atleta|l’athlète|L’atleta si allena molto.|L’athlète s’entraîne beaucoup.
il portiere|le gardien de but|Il portiere para il rigore.|Le gardien arrête le penalty.
il rigore|le penalty|L’arbitro fischia un rigore.|L’arbitre siffle un penalty.
segnare|marquer (un but)|Segna un gol !|Il marque un but !
l’allenamento|l’entraînement|L’allenamento è alle sei.|L’entraînement est à six heures.
la maratona|le marathon|Corre la maratona di Roma.|Il court le marathon de Rome.
il record|le record|Ha battuto il record.|Il a battu le record.
#banca
il bonifico|le virement|Faccio un bonifico.|Je fais un virement.
il saldo|le solde (du compte)|Controllo il saldo del conto.|Je vérifie le solde du compte.
l’estratto conto|le relevé de compte|Ricevo l’estratto conto ogni mese.|Je reçois le relevé de compte chaque mois.
il mutuo|le prêt immobilier|Abbiamo un mutuo per la casa.|Nous avons un prêt pour la maison.
l’interesse|l’intérêt|Il tasso d’interesse è basso.|Le taux d’intérêt est bas.
la commissione|les frais (bancaires)|La commissione è di un euro.|Les frais sont d’un euro.
l’ufficio postale|le bureau de poste|L’ufficio postale chiude alle due.|Le bureau de poste ferme à deux heures.
il francobollo|le timbre|Mi serve un francobollo.|Il me faut un timbre.
la raccomandata|la lettre recommandée|Spedisco una raccomandata.|J’envoie une lettre recommandée.
il codice fiscale|le numéro fiscal|Mi dà il suo codice fiscale ?|Vous me donnez votre numéro fiscal ?
il certificato|le certificat|Mi serve un certificato.|J’ai besoin d’un certificat.
la pratica|le dossier (administratif)|La pratica è in corso.|Le dossier est en cours.
il timbro|le tampon|Serve il timbro dell’ufficio.|Il faut le tampon du bureau.
la fotocopia|la photocopie|Faccio una fotocopia del documento.|Je fais une photocopie du document.
rinnovare|renouveler|Devo rinnovare il passaporto.|Je dois renouveler mon passeport.
aprire un conto|ouvrir un compte|Vorrei aprire un conto.|Je voudrais ouvrir un compte.
il cambio|le change, le taux de change|Il cambio è favorevole.|Le taux de change est favorable.
la valuta|la devise|Cambio la valuta all’aeroporto.|Je change des devises à l’aéroport.
la bolletta|la facture (gaz, électricité)|Pago la bolletta della luce.|Je paie la facture d’électricité.
la dichiarazione dei redditi|la déclaration d’impôts|Preparo la dichiarazione dei redditi.|Je prépare ma déclaration d’impôts.
#hotel
la mezza pensione|la demi-pension|Prendiamo la mezza pensione.|Nous prenons la demi-pension.
la camera matrimoniale|la chambre avec lit double|Vorrei una camera matrimoniale.|Je voudrais une chambre avec un grand lit.
la culla|le lit pour bébé|Avete una culla per il bambino ?|Avez-vous un lit pour bébé ?
l’aria condizionata|la climatisation|L’aria condizionata non funziona.|La climatisation ne marche pas.
il facchino|le bagagiste|Il facchino porta le valigie.|Le bagagiste porte les valises.
la cassaforte|le coffre-fort|Metto il passaporto nella cassaforte.|Je mets le passeport dans le coffre-fort.
il minibar|le minibar|Il minibar è vuoto.|Le minibar est vide.
il servizio in camera|le service en chambre|Ordino il servizio in camera.|Je commande le service en chambre.
la sveglia|le réveil|Vorrei la sveglia alle sette.|Je voudrais être réveillé à sept heures.
il bed and breakfast|la chambre d’hôtes|Dormiamo in un bed and breakfast.|Nous dormons dans une chambre d’hôtes.
l’agriturismo|le gîte à la ferme|Passiamo una settimana in agriturismo.|Nous passons une semaine dans un gîte à la ferme.
al completo|complet|L’albergo è al completo.|L’hôtel est complet.
la conferma|la confirmation|Ho ricevuto la conferma della prenotazione.|J’ai reçu la confirmation de la réservation.
la caparra|l’acompte, les arrhes|Lascio una caparra.|Je verse un acompte.
la tassa di soggiorno|la taxe de séjour|La tassa di soggiorno è di due euro.|La taxe de séjour est de deux euros.
il phon|le sèche-cheveux|Il phon è nel bagno.|Le sèche-cheveux est dans la salle de bain.
l’accappatoio|le peignoir|Un accappatoio bianco.|Un peignoir blanc.
la pulizia|le ménage|La pulizia della camera è alle dieci.|Le ménage de la chambre est fait à dix heures.
il check-out|le départ (de l’hôtel)|Il check-out è entro le undici.|Il faut libérer la chambre avant onze heures.
la terrazza|la terrasse|La colazione è servita in terrazza.|Le petit-déjeuner est servi sur la terrasse.
#feste
la Vigilia di Natale|la veille de Noël|La Vigilia di Natale ceniamo in famiglia.|La veille de Noël, nous dînons en famille.
l’Epifania|l’Épiphanie|La Befana arriva all’Epifania.|La Befana arrive à l’Épiphanie.
il Carnevale|le carnaval|Il Carnevale di Venezia è famoso.|Le carnaval de Venise est célèbre.
Ferragosto|le 15 août|A Ferragosto tutti vanno al mare.|Le 15 août, tout le monde va à la mer.
l’onomastico|la fête (du prénom)|Oggi è il mio onomastico.|Aujourd’hui, c’est ma fête.
l’anniversario|l’anniversaire (de mariage)|Oggi è il nostro anniversario di matrimonio.|Aujourd’hui, c’est notre anniversaire de mariage.
il panettone|le panettone|A Natale mangiamo il panettone.|À Noël, nous mangeons du panettone.
il presepe|la crèche|Facciamo il presepe.|Nous faisons la crèche.
l’albero di Natale|le sapin de Noël|Decoriamo l’albero di Natale.|Nous décorons le sapin de Noël.
la sfilata|le défilé|La sfilata di Carnevale.|Le défilé du carnaval.
la maschera|le masque|Una maschera veneziana.|Un masque vénitien.
la sposa|la mariée|La sposa è bellissima.|La mariée est très belle.
lo sposo|le marié|Lo sposo è emozionato.|Le marié est ému.
il battesimo|le baptême|Il battesimo è domenica.|Le baptême est dimanche.
la sagra|la fête de village|Andiamo alla sagra del paese.|Nous allons à la fête du village.
la processione|la procession|La processione passa in piazza.|La procession passe sur la place.
l’uovo di Pasqua|l’œuf de Pâques|Un uovo di Pasqua di cioccolato.|Un œuf de Pâques en chocolat.
il giorno festivo|le jour férié|Il primo maggio è un giorno festivo.|Le premier mai est un jour férié.
decorare|décorer|Decoriamo la casa.|Nous décorons la maison.
invitare|inviter|Ti invito alla mia festa.|Je t’invite à ma fête.
#bricolage
il trapano|la perceuse|Uso il trapano per fare un buco.|J’utilise la perceuse pour faire un trou.
il buco|le trou|C’è un buco nel muro.|Il y a un trou dans le mur.
la pinza|la pince|Prendo la pinza.|Je prends la pince.
la chiave inglese|la clé à molette|Mi passi la chiave inglese ?|Tu me passes la clé à molette ?
il nastro adesivo|le ruban adhésif|Chiudo la scatola con il nastro adesivo.|Je ferme la boîte avec du ruban adhésif.
la cassetta degli attrezzi|la boîte à outils|Dov’è la cassetta degli attrezzi ?|Où est la boîte à outils ?
l’attrezzo|l’outil|Un attrezzo utile.|Un outil utile.
il bullone|le boulon|Stringo il bullone.|Je serre le boulon.
la lampadina|l’ampoule|Cambio la lampadina.|Je change l’ampoule.
la presa|la prise (électrique)|La presa non funziona.|La prise ne marche pas.
il ferro|le fer|Una porta di ferro.|Une porte en fer.
il metallo|le métal|Un tubo di metallo.|Un tube en métal.
il tubo|le tuyau, le tube|Il tubo perde acqua.|Le tuyau fuit.
la carta vetrata|le papier de verre|Uso la carta vetrata.|J’utilise du papier de verre.
montare|monter, assembler|Monto un mobile.|Je monte un meuble.
il mobile|le meuble|Un mobile di legno.|Un meuble en bois.
verniciare|peindre, vernir|Vernicio la porta.|Je peins la porte.
tagliare|couper|Taglio il legno.|Je coupe le bois.
avvitare|visser|Avvito la vite.|Je visse la vis.
incollare|coller|Incollo i due pezzi.|Je colle les deux morceaux.`.split('\n').forEach(l=>{if(l[0]==='#'){c=l.slice(1);return}const p=l.split('|');if(!p[2]||!WC[c])return;WC[c].w.push([p[0],p[1],p[2]]);TR[p[0]]=p[3]});
Object.assign(PLO,{'l’interrogazione':'le interrogazioni','l’emozione':'le emozioni','l’assicurazione':'le assicurazioni','l’alluvione':'le alluvioni','il puzzle':'i puzzle','il software':'i software','il capolinea':'i capolinea','l’allergia':'le allergie','la lavastoviglie':'le lavastoviglie','la guida turistica':'le guide turistiche','la visita guidata':'le visite guidate','l’ufficio turistico':'gli uffici turistici','la macchina fotografica':'le macchine fotografiche','lo stabilimento balneare':'gli stabilimenti balneari','la crema solare':'le creme solari','il centro commerciale':'i centri commerciali','la zona pedonale':'le zone pedonali','il figlio unico':'i figli unici','lo stagista':'gli stagisti','il dito del piede':'le dita dei piedi','il cruciverba':'i cruciverba','il diploma':'i diplomi','entusiasta':'entusiasti / entusiaste','il dio':'gli dei','il bue':'i buoi','l’eco':'gli echi','il tempio':'i templi','il miglio':'le miglia','il grido':'le grida','l’urlo':'le urla','il corno':'le corna','l’ala':'le ali','l’arma':'le armi','il belga':'i belgi','lo psicologo':'gli psicologi','il tema':'i temi','il programma':'i programmi','il pianeta':'i pianeti','il poeta':'i poeti','la crisi':'le crisi','l’analisi':'le analisi','la radio':'le radio','il re':'i re','il secondo piatto':'i secondi piatti','lo studio medico':'gli studi medici','antico':'antichi / antiche','il farmacista':'i farmacisti','l’elettricista':'gli elettricisti','il commercialista':'i commercialisti','il barista':'i baristi','il pilota':'i piloti','il musicista':'i musicisti','il fico':'i fichi','l’asparago':'gli asparagi','l’atleta':'gli atleti / le atlete','l’ufficio postale':'gli uffici postali','il codice fiscale':'i codici fiscali','la camera matrimoniale':'le camere matrimoniali','la cassaforte':'le casseforti','l’uovo di Pasqua':'le uova di Pasqua','il giorno festivo':'i giorni festivi','la chiave inglese':'le chiavi inglesi','il nastro adesivo':'i nastri adesivi','beige':'beige (invariable)','bordeaux':'bordeaux (invariable)','lilla':'lilla (invariable)','fucsia':'fucsia (invariable)','avorio':'avorio (invariable)','ocra':'ocra (invariable)','nocciola':'nocciola (invariable)','a righe':'a righe (invariable)','a quadri':'a quadri (invariable)','a pois':'a pois (invariable)'});
NP.push('lì','così','la vergogna','sì','il burro','il pepe','guarire','il tennis','il nuoto','il ciclismo','il wifi','la gente','l’andata e ritorno','l’estero','il pieno','lo zucchero','l’aglio','la panna','il parmigiano','il basilico','la carne macinata','la polizia','la disoccupazione','la merce','il sudore','la moda','l’umidità','l’afa','il fango','il fresco','il calore','il giardinaggio','il tempo libero','la mezzanotte','il mezzogiorno','l’inglese','la biologia','la chimica','la fisica','la felicità','la nostalgia','l’ansia','la calma','piangere','la natura','l’acqua frizzante','l’acqua naturale','il nord','il sud','l’est','l’ovest','il pronto soccorso','il riposo','ammalarsi','la pallavolo','la pallacanestro','l’atletica','la vela','l’equitazione','lo yoga','la mezza pensione','l’aria condizionata','il servizio in camera','la Vigilia di Natale','l’Epifania','il Carnevale','la carta vetrata');
})();
// Doublons : un mot n’apparaît que dans une seule catégorie (la première où il est défini).
(()=>{const seen=new Set();Object.keys(WC).forEach(k=>{WC[k].w=WC[k].w.filter(w=>!seen.has(w[0])&&seen.add(w[0]))})})();
