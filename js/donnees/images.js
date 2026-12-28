// Mots illustrés sur les cartes : « dessin: mot; mot ». Une ligne par dessin (js/donnees/dessins.js).
// « #couleur: mot » : un coup de pinceau de cette couleur. Un mot absent d’ici n’a pas de dessin (secondario, perché…).
const IMAGES=`key: la chiave
ticket: il biglietto; la biglietteria; la carta d’imbarco
hot-beverage: il caffè; la pausa; il barista; la colazione
birthday-cake: il compleanno; Auguri!
light-bulb: l’idea; la luce; la lampadina; accendere
bathtub: il bagno
bed: la camera; il letto; dormire; il lenzuolo; il riposo; Ho sonno; la camera doppia; la camera matrimoniale; la camera singola
bell: il campanello
house: la casa; abitare; il bed and breakfast
houses: il quartiere; la periferia; il vicinato
house-with-garden: il giardino; l’agriturismo
wastebasket: il cestino
kitchen-knife: il coltello
spoon: il cucchiaio; il cucchiaino
couch-and-lamp: il divano; il salotto
shower: la doccia
window: la finestra
cooking: la padella; il cuoco; cucinare
fork-and-knife-with-plate: il piatto; la cena; Buon appetito!; la trattoria; il piatto del giorno; apparecchiare
fork-and-knife: il ristorante; mangiare
door: la porta; l’ingresso; uscire; aprire
broom: la scopa; pulire
chair: la sedia
mirror: lo specchio
airplane-departure: l’aeroporto; la partenza
airplane-arrival: l’arrivo
airplane: l’aereo; il volo; il pilota
hotel: l’albergo
luggage: il bagaglio; la valigia; il deposito bagagli; il facchino; viaggiare; fare le valigie
compass: la bussola; il nord; il sud; l’est; l’ovest; la direzione
camping: il campeggio
world-map: la cartina; la mappa; l’itinerario
lotion-bottle: la crema solare
passenger-ship: la crociera
globe-showing-europe-africa: il mondo; la terra; il viaggio; la geografia; il fuso orario
camera: la macchina fotografica; il fotografo
camera-with-flash: la foto; la fotocamera
classical-building: il museo; il municipio; il comune; il tempio
anchor: il porto
beach-with-umbrella: la spiaggia
umbrella-on-ground: lo stabilimento balneare
palm-tree: la vacanza; le ferie
bus: l’autobus; l’autista
oncoming-bus: il pullman
motorway: l’autostrada; la strada
fuel-pump: la benzina; il distributore; il pieno
bicycle: la bicicletta; il ciclismo
railway-track: il binario
articulated-lorry: il camion
bus-stop: la fermata
automobile: la macchina
motorcycle: la moto
ship: la nave
identification-card: la patente; la carta d’identità
wheel: la ruota
motor-scooter: lo scooter
vertical-traffic-light: il semaforo; il traffico
station: la stazione
taxi: il taxi
ferry: il traghetto
tram-car: il tram
high-speed-train: il treno
railway-car: il vagone
metro: la metropolitana
mantelpiece-clock: l’orario; l’ora; Che ore sono?
hourglass-not-done: il ritardo; la scadenza; aspettare
garlic: l’aglio
herb: il basilico; la natura
beer-mug: la birra
cookie: il biscotto
cut-of-meat: la bistecca; la macelleria; il macellaio; il secondo piatto
butter: il burro
meat-on-bone: la carne
chocolate-bar: il cioccolato
onion: la cipolla
receipt: il conto; la ricevuta; lo scontrino; la fattura; la bolletta
croissant: il cornetto
shortcake: il dolce
cheese-wedge: il formaggio; il parmigiano
shrimp: i frutti di mare
soft-ice-cream: il gelato
ice-cream: la gelateria
green-salad: l’insalata; il contorno
glass-of-milk: il latte
red-apple: la mela; la frutta
cupcake: la merenda; la pasticceria
honey-pot: il miele
olive: l’oliva; l’antipasto
bread: il pane
baguette-bread: la panetteria; il panettiere
sandwich: il panino; il picnic
spaghetti: la pasta; il pranzo; il primo; Ho fame
fish: il pesce
pizza: la pizza; la pizzeria
poultry-leg: il pollo
tomato: il pomodoro
bacon: il prosciutto
cooked-rice: il riso
shallow-pan-of-food: il risotto
salt: il sale
beverage-box: il succo
canned-food: il tonno
teapot: il tè
pie: la torta
egg: l’uovo
leafy-green: la verdura; la lattuga; lo spinacio; il vegetariano; il cavolo
wine-glass: il vino; la carta dei vini; il vino della casa
bowl-with-spoon: la zuppa; il brodo
bank: la banca; il conto corrente
cocktail-glass: il bar; l’aperitivo
books: la biblioteca; la libreria; studiare
castle: il castello
department-store: il centro commerciale
church: la chiesa
headstone: il cimitero
cityscape: la città
newspaper: l’edicola; il giornalista
fountain: la fontana; la piazza
office-building: il grattacielo; l’azienda
convenience-store: il negozio; il supermercato
hospital: l’ospedale
national-park: il parco; il lago; il paesaggio; la valle
police-car: la polizia; il poliziotto
postbox: la posta; l’ufficio postale; il postino; spedire
school: la scuola
stadium: lo stadio; il campo
cigarette: il tabaccaio
deciduous-tree: l’albero; il viale; la quercia
baby-bottle: il neonato; la nascita
notebook-with-decorative-cover: l’agenda
building-construction: il cantiere; costruire
desktop-computer: il computer
page-with-curl: il contratto; il documento
page-facing-up: il curriculum; la pagina; il file
factory: la fabbrica
briefcase: il lavoro; la trasferta
package: il magazzino; la merce; il pacco; la scatola; la confezione
bullseye: l’obiettivo
bar-chart: la presentazione
megaphone: lo sciopero
money-bag: lo stipendio; i soldi
trophy: il successo; il campionato; la vittoria; il record; vincere
telephone-receiver: la telefonata; la chiamata
telephone: il telefono; telefonare
chart-increasing: il guadagno
mouth: la bocca; il labbro
flexed-biceps: il braccio; il muscolo
brain: il cervello
anatomical-heart: il cuore
tooth: il dente; il dentista
thermometer: la febbre; la temperatura; il termometro; l’influenza
leg: la gamba
droplet: la goccia; la lacrima
tongue: la lingua
hand-with-fingers-splayed: la mano; il palmo
stethoscope: il medico; il dottore; lo studio medico; la visita
nose: il naso
eye: l’occhio; guardare
ear: l’orecchio
bone: l’osso
foot: il piede
thumbs-up: il pollice
lungs: il polmone
raised-fist: il pugno
drop-of-blood: il sangue
sweat-droplets: il sudore
nail-polish: l’unghia
ring: l’anello; il matrimonio
handbag: la borsetta
socks: il calzino; il paio
running-shirt: la canottiera; la squadra
top-hat: il cappello
coat: il cappotto
thong-sandal: la ciabatta
one-piece-swimsuit: il costume da bagno
necktie: la cravatta
gloves: il guanto
jeans: i jeans
yarn: la lana
t-shirt: la maglietta
briefs: le mutande
glasses: gli occhiali; vedere
umbrella: l’ombrello
watch: l’orologio
bikini: il reggiseno
womans-sandal: il sandalo
mans-shoe: la scarpa
running-shoe: la scarpa da ginnastica; la maratona; l’atletica; correre
scarf: la sciarpa; il tifoso
womans-boot: lo stivale
high-heeled-shoe: il tacco; il ballo
dress: il vestito; la moda
sunrise: l’alba
water-wave: l’onda; il mare; l’oceano; l’alluvione
rainbow: l’arcobaleno
leaf-fluttering-in-wind: il vento; la brezza
sun: il sole; il caldo; l’estate
fire: il fuoco
fog: la nebbia; la foschia
snowflake: il freddo; la neve; Fa freddo; l’inverno; nevicare
high-voltage: il fulmine
ice: il ghiaccio; il gelo
cloud: la nuvola
sun-behind-cloud: il cielo; Che tempo fa?
sun-behind-rain-cloud: il bollettino meteo; la previsione
cloud-with-rain: la pioggia; piovere
cloud-with-lightning-and-rain: il temporale; la tempesta
cloud-with-lightning: il tuono
desert: il deserto; la siccità
sunset: il tramonto; la sera
tornado: l’uragano
soccer-ball: il calcio; il pallone
musical-notes: la musica; la canzone
guitar: la chitarra
film-projector: il cinema
circus-tent: il circo
saxophone: il concerto
mirror-ball: la discoteca
pencil: il disegno; la matita; lo schizzo; il disegnatore; disegnare
party-popper: la festa; festeggiare
clapper-board: il film
framed-picture: il quadro; la mostra; la fotografia
potted-plant: il giardinaggio; la pianta; il giardiniere
game-die: il gioco; giocare
chess-pawn: gli scacchi; il gioco da tavolo
open-book: la lettura; leggere
orange-book: il libro
closed-book: il romanzo
blue-book: il dizionario; la guida turistica; il traduttore
ferris-wheel: il parco divertimenti
hiking-boot: la passeggiata; il sentiero; a piedi; camminare
artist-palette: la pittura; il pittore; il colore
puzzle-piece: il puzzle
performing-arts: il teatro; lo spettacolo; l’attore
scroll: la sceneggiatura; il diploma
video-game: il videogioco
violin: il violino; il musicista; suonare
television: la serie; la televisione
maple-leaf: l’autunno
fallen-leaf: la foglia
spiral-calendar: il calendario; il mese; la settimana
tear-off-calendar: la data; il giorno; l’appuntamento
sunrise-over-mountains: la mattina; la vista
night-with-stars: la notte
crescent-moon: la luna; Buona notte!; la mezzanotte
tulip: la primavera
stopwatch: il minuto; il secondo
euro-banknote: la banconota; i contanti; la valuta; il cambio
jar: il barattolo; la marmellata
shopping-bags: la borsa; comprare
shopping-cart: il carrello; la spesa
credit-card: la carta di credito; il bancomat; prelevare
coin: la moneta; il resto; la mancia; pagare
label: il prezzo; lo sconto; i saldi; l’offerta; Quanto costa?
memo: la lista; l’esercizio; l’esame; il tema
ewe: l’agnello; la pecora
duck: l’anatra
honeybee: l’ape; la vespa
eagle: l’aquila
donkey: l’asino
whale: la balena
two-hump-camel: il cammello
dog: il cane
kangaroo: il canguro
goat: la capra
horse: il cavallo
deer: il cervo
crocodile: il coccodrillo
rabbit: il coniglio
hamster: il criceto
poodle: il cucciolo
dolphin: il delfino
elephant: l’elefante
butterfly: la farfalla
ant: la formica
dove: il gabbiano; il piccione; il battesimo
chicken: la gallina
rooster: il gallo
cat: il gatto
giraffe: la giraffa
crab: il granchio
owl: il gufo
lion: il leone
lizard: la lucertola
snail: la lumaca; lento
wolf: il lupo; In bocca al lupo!
pig: il maiale
jellyfish: la medusa
fly: la mosca
cow: la mucca
bear: l’orso
parrot: il pappagallo
penguin: il pinguino
octopus: il polpo
baby-chick: il pulcino
spider: il ragno
frog: la rana
hedgehog: il riccio
monkey: la scimmia
chipmunk: lo scoiattolo
snake: il serpente
shark: lo squalo
turtle: la tartaruga
tiger: la tigre
mouse: il topo
ox: il toro; il bue
bird: l’uccello
worm: il verme
fox: la volpe
mosquito: la zanzara
zebra: la zebra
dna: la biologia
test-tube: la chimica
notebook: il compito
scissors: le forbici; il parrucchiere; tagliare
graduation-cap: la laurea; l’università; lo studente
envelope: la lettera; la raccomandata
triangular-ruler: la matematica; l’architetto
pen: la penna
spiral-notepad: il quaderno
straight-ruler: il righello; il metro
microscope: la scienza
backpack: lo zaino; l’alunno
amphora: la storia; antico
red-heart: l’amore; amare
handshake: l’amicizia
wrapped-gift: il regalo; la sorpresa
headphone: le cuffie; ascoltare
fountain-pen: scrivere; la firma; firmare; lo scrittore
magnifying-glass-tilted-left: cercare; il motore di ricerca
alarm-clock: la sveglia; svegliarsi
soap: il sapone; lavarsi
speech-balloon: parlare; il messaggio
locked: chiudere; chiuso; la password
unlocked: aperto
evergreen-tree: il pino; il bosco; la foresta
mount-fuji: la cima
snow-capped-mountain: la montagna; la valanga; il ghiacciaio
sunflower: il girasole
desert-island: l’isola
hibiscus: il fiore
rock: la pietra; la roccia; il sasso
rose: la rosa
star: la stella
wood: il legno; il tronco
volcano: il vulcano
seedling: il seme
paperclip: l’allegato
mobile-phone: lo smartphone; l’applicazione
battery: la batteria
electric-plug: il caricatore; il cavo; l’elettricista
file-folder: la cartella; la pratica
link: il link
e-mail: la mail
studio-microphone: il microfono; il cantante; cantare
computer-mouse: il mouse
laptop: il portatile; il programmatore
globe-with-meridians: la rete; il sito
printer: la stampante; stampare; la fotocopia
keyboard: la tastiera
video-camera: il video
tumbler-glass: il digestivo
wing: l’ala
ringed-planet: il pianeta
radio: la radio
crown: il re
feather: il poeta; leggero
crossed-swords: l’arma
ambulance: l’ambulanza; il pronto soccorso
adhesive-bandage: il cerotto; la ferita
syringe: il vaccino; l’infermiera; l’infermiere
pill: la medicina; la pillola; il farmacista
x-ray: la radiografia
roll-of-paper: Dov’è il bagno?
pineapple: l’ananas
watermelon: l’anguria
tangerine: l’arancia; il mandarino
banana: la banana
broccoli: il broccolo
carrot: la carota
cucumber: il cetriolo
cherries: la ciliegia
beans: il fagiolo
strawberry: la fragola
brown-mushroom: il fungo
kiwi-fruit: il kiwi
lemon: il limone
eggplant: la melanzana
melon: il melone
blueberries: il mirtillo
bell-pepper: il peperone
pear: la pera
peach: la pesca
pea-pod: il pisello
grapes: l’uva
horse-racing: l’equitazione
chequered-flag: la gara
goal-net: il gol; la partita; il portiere; il rigore; segnare
sports-medal: la medaglia
goggles: il nuoto; la piscina; nuotare
basketball: la pallacanestro
volleyball: la pallavolo
skis: lo sci; sciare
tennis: il tennis
sailboat: la vela
round-pushpin: l’indirizzo; il posto
clipboard: il modulo
elevator: l’ascensore
bucket: la pulizia
bellhop-bell: la reception; il servizio in camera
wireless: il wifi; la connessione
christmas-tree: l’albero di Natale; il Natale; la Vigilia di Natale
clinking-glasses: il brindisi; Cin cin!; Salute!
candle: la candela
bottle-with-popping-cork: il Capodanno
fireworks: il fuoco d’artificio
love-letter: l’invito
bouquet: la sposa
hammer-and-wrench: l’attrezzo
nut-and-bolt: il bullone
screwdriver: il cacciavite
toolbox: la cassetta degli attrezzi
wrench: la chiave inglese; l’idraulico; il meccanico; riparare
thread: il filo; il sarto
gear: il metallo; il motore; l’ingegnere
brick: il muro; il muratore
hammer: il martello
paintbrush: il pennello
ladder: la scala
carpentry-saw: la sega; il falegname
hole: il buco
rescue-workers-helmet: l’operaio
fire-engine: il pompiere
tractor: il contadino
balance-scale: l’avvocato
military-helmet: il soldato
paw-prints: il veterinario
four-leaf-clover: Buona fortuna!
abacus: il commercialista
skull: lo scheletro
index-pointing-up: il dito
fishing-pole: pescare
armadio: l’armadio; il mobile
balcone: il balcone; la terrazza
bicchiere: il bicchiere; l’acqua; l’acqua naturale; bere; Ho sete
camino: il camino
cancello: il cancello
cassettiera: il cassetto
palazzo: il condominio; il palazzo
coperta: la coperta
cuscino: il cuscino
forchetta: la forchetta
forno: il forno; la cucina
frigorifero: il frigorifero; il minibar
lampada: la lampada
lavandino: il lavandino
lavatrice: la lavatrice; la lavanderia
materasso: il materasso
mensola: la mensola; lo scaffale
pentola: la pentola
poltrona: la poltrona
radiatore: il riscaldamento
rubinetto: il rubinetto
scale: le scale; salire
scrivania: la scrivania; l’ufficio
tappeto: il tappeto
tavolo: il tavolo; la sala da pranzo
tazza: la tazza
tenda: la tenda
tetto: il tetto
garage: il garage
cartolina: la cartolina
passaporto: il passaporto
barca: la barca
casco: il casco
galleria: la galleria
strisce: le strisce pedonali
rotonda: la rotonda
volante: il volante; guidare
olio: l’olio
aceto: l’aceto
bruschetta: la bruschetta
cappuccino: il cappuccino
farina: la farina
lasagna: la lasagna
mozzarella: la mozzarella
pepe: il pepe
salame: il salame
salsiccia: la salsiccia
spremuta: la spremuta
yogurt: lo yogurt
zucchero: lo zucchero
focaccia: la focaccia
patata: la patata
duomo: il duomo
lampione: il lampione
bancarella: il mercato; il fruttivendolo
panchina: la panchina
parcheggio: il parcheggio; parcheggiare
ponte: il ponte
torre: la torre
farmacia: la farmacia
baffi: i baffi
berretto: il berretto
bottone: il bottone
camicia: la camicia
cerniera: la cerniera
cintura: la cintura
collana: la collana
cotone: il cotone
felpa: la felpa
giacca: la giacca
gilet: il gilet
gonna: la gonna
maglione: il maglione
orecchino: l’orecchino
pantaloni: i pantaloni
cruciverba: il cruciverba
fumetto: il fumetto; la vignetta
inchiostro: l’inchiostro
pianoforte: il pianoforte
tela: la tela; dipingere
cartagioco: la carta da gioco
bottiglia: la bottiglia; l’acqua frizzante
cassa: la cassa; la cassiera
portafoglio: il portafoglio
sacchetto: il sacchetto
astuccio: l’astuccio
calcolatrice: la calcolatrice
lavagna: la lavagna; l’aula; l’insegnante; la lezione; il professore; la maestra
cascata: la cascata
collina: la collina
ramo: il ramo
cespuglio: il cespuglio
fiume: il fiume; il ruscello
prato: il prato; l’erba
auricolari: l’auricolare
usb: la chiavetta USB
schermo: lo schermo
tablet: il tablet
menu: il menù; ordinare
tovaglia: la tovaglia
tovagliolo: il tovagliolo
segnavia: l’indicazione; il cartello
pomata: la pomata
sciroppo: lo sciroppo
albicocca: l’albicocca
asparago: l’asparago
carciofo: il carciofo
cavolfiore: il cavolfiore
fico: il fico
lampone: il lampone
pompelmo: il pompelmo
porro: il porro
prugna: la prugna
ravanello: il ravanello
zucca: la zucca
zucchina: la zucchina
sedano: il sedano
manubrio: la palestra; l’allenamento; allenarsi; pesante
fischietto: l’arbitro; l’allenatore
francobollo: il francobollo
salvadanaio: il risparmio; risparmiare
timbro: il timbro
asciugamano: l’asciugamano
cassaforte: la cassaforte
culla: la culla
phon: il phon
condizionatore: l’aria condizionata
maschera: la maschera; il Carnevale
panettone: il panettone
uovopasqua: l’uovo di Pasqua; la Pasqua
chiodo: il chiodo
colla: la colla; incollare
nastro: il nastro adesivo
pinza: la pinza
presa: la presa
trapano: il trapano
vernice: la vernice; verniciare
vite: la vite
palla: la palla
sfumatura: la sfumatura
pois: a pois
quadri: a quadri
righe: a righe
#de7f2f: arancione
#b9bcbe: argentato
#f3ead0: avorio
#3f8fc9: azzurro
#dcc7a0: beige
#fffdf8: bianco
#27418f: blu
#6d1f33: bordeaux
#9cc9e4: celeste
#c79a35: dorato
#c93a86: fucsia
#e6bf33: giallo
#8f8f8c: grigio
#b9a0cf: lilla
#6f4a2f: marrone
#262422: nero
#9c7347: nocciola
#c08a35: ocra
#e3a3ae: rosa
#b5332c: rosso
#35a9a4: turchese
#4f8a4b: verde
#6e4690: viola
corda: la corda
gomma: la gomma
impermeabile: l’impermeabile
#a9523a: la tinta`;
