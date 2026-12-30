/* ===== TEXTOS ===== */
Object.assign(T.es,{
tableT:'Toca a quienes están en la mesa (de 3 a 12).',min4:'Este juego necesita al menos 4 personas.',later:'Charadas · ¿Quién soy? · Wavelength',
seatH:'¿Cómo estáis sentados?',seatT:'Toca a los jugadores siguiendo el orden de la mesa.',seatB:'Cambiar orden de asiento',then:'Después, por este orden',
prize:'Si acierta, gana',held:'aguanta',side:'bando',endb:'final',guessed:'acierta la palabra',ptsS:'puntos',
talk:'¡Ha hablado!',whoG:'¿Quién lo ha adivinado?',cardsLeft:'tarjetas en el mazo',phase:'Ronda',
ph:['Describe libremente','Una sola palabra','Solo mímica'],
phT:['Di lo que quieras, menos la palabra de la tarjeta o parte de ella.','Una única palabra por tarjeta. Las tarjetas son las mismas de antes.','Ni palabras ni ruidos. Las tarjetas son las mismas de antes.'],
mc:{mix:'Mezcla',act:'Acciones',film:'Películas',job:'Oficios',ani:'Animales',abs:'Situaciones absurdas'},
tc:{mix:'Mezcla',who:'Personajes',thing:'Cosas'},sc:{app:'De la app',own:'Las escribimos',both:'Las dos'},
writeT:'Escribe tus tarjetas sin que nadie mire: personajes, objetos, lugares o bromas vuestras.',card:'Tarjeta',ready:'Estoy listo',writeE:'Rellena todas las tarjetas, sin repetir ninguna.',
uSpy:'¡Eres el espía!',uSpyT:'Descubre el lugar sin delatarte.',place:'Estáis en',role:'Tu papel',places:'Lugares posibles',ask1:'Hace la primera pregunta',askT:'Elige a alguien y pregúntale algo sobre el lugar. Quien responde hace la siguiente, pero no a quien le acaba de preguntar.',
voteB:'Votar a un sospechoso',riskB:'El espía se la juega',riskQ:'El espía se va a descubrir y tendrá que decir el lugar. ¿Seguro?',riskW:'¿Qué espía se la juega?',riskP:'¿Dónde estáis?',notspy:'Esa persona no es espía.',keepAsk:'Seguir preguntando',nodeal:'No hay acuerdo',accuse:'¿Acusáis a',spyR:'Espía',innoc:'Inocente',spyC:'¡Espía pillado!',oneMore:'Todavía queda otro espía.',spyWinG:'¡El espía ha adivinado el lugar!',spyWin:'¡El espía se ha librado!',civWin:'¡Ganan los inocentes!',placeWas:'El lugar era'
});
Object.assign(T.it,{
tableT:'Tocca chi è al tavolo (da 3 a 12).',min4:'Questo gioco richiede almeno 4 persone.',later:'Sciarada · Chi sono? · Wavelength',
seatH:'Come siete seduti?',seatT:'Tocca i giocatori seguendo l\'ordine del tavolo.',seatB:'Cambia ordine dei posti',then:'Poi, in quest\'ordine',
prize:'Se indovina, vince',held:'resiste',side:'squadra',endb:'finale',guessed:'indovina la parola',ptsS:'punti',
talk:'Ha parlato!',whoG:'Chi ha indovinato?',cardsLeft:'carte nel mazzo',phase:'Round',
ph:['Descrivi liberamente','Una sola parola','Solo mimo'],
phT:['Di\' quello che vuoi, tranne la parola sulla carta o una sua parte.','Una sola parola per carta. Le carte sono le stesse di prima.','Né parole né rumori. Le carte sono le stesse di prima.'],
mc:{mix:'Misto',act:'Azioni',film:'Film',job:'Mestieri',ani:'Animali',abs:'Situazioni assurde'},
tc:{mix:'Misto',who:'Personaggi',thing:'Cose'},sc:{app:'Dell\'app',own:'Le scriviamo noi',both:'Entrambe'},
writeT:'Scrivi le tue carte senza farti vedere: personaggi, oggetti, luoghi o battute vostre.',card:'Carta',ready:'Sono pronto',writeE:'Compila tutte le carte, senza ripeterne nessuna.',
uSpy:'Sei la spia!',uSpyT:'Scopri il luogo senza tradirti.',place:'Siete in questo luogo',role:'Il tuo ruolo',places:'Luoghi possibili',ask1:'Fa la prima domanda',askT:'Scegli qualcuno e fagli una domanda sul luogo. Chi risponde fa la successiva, ma non a chi gli ha appena fatto la domanda.',
voteB:'Vota un sospetto',riskB:'La spia ci prova',riskQ:'La spia si scoprirà e dovrà dire il luogo. Sicuri?',riskW:'Quale spia ci prova?',riskP:'Dove siete?',notspy:'Questa persona non è una spia.',keepAsk:'Continua con le domande',nodeal:'Nessun accordo',accuse:'Accusate',spyR:'Spia',innoc:'Innocente',spyC:'Spia scoperta!',oneMore:'Resta ancora un\'altra spia.',spyWinG:'La spia ha indovinato il luogo!',spyWin:'La spia l\'ha fatta franca!',civWin:'Vincono gli innocenti!',placeWas:'Il luogo era'
});
Object.assign(T.es.o,{cat:'Categoría',src:'Tarjetas',cards:'Total de tarjetas',own:'Tarjetas por persona',role:'Papeles para cada jugador',spies:'Espías',mins:'Duración'});
Object.assign(T.it.o,{cat:'Categoria',src:'Carte',cards:'Totale carte',own:'Carte a testa',role:'Un ruolo per ogni giocatore',spies:'Spie',mins:'Durata'});
Object.assign(T.es.g,{mime:['Mímica','Solo gestos. Ni una palabra'],times:["Time's Up",'Las mismas tarjetas en tres rondas. Mínimo 4'],spy:['El Espía','Todos saben dónde están, menos uno']});
Object.assign(T.it.g,{mime:['Mimo','Solo gesti. Nemmeno una parola'],times:["Time's Up",'Le stesse carte in tre round. Minimo 4'],spy:['La Spia','Tutti sanno dove sono, tranne uno']});
T.es.r.mime=`<p><b>Objetivo.</b> Que adivinen lo que pone en la carta solo con gestos.</p><ol><li>Gira la carta. El reloj empieza solo.</li><li>Actúa sin hablar, sin hacer ruidos y sin señalar objetos de la habitación. Puedes decir antes la categoría.</li><li>Por equipos adivina el tuyo. En individual, adivina cualquiera.</li><li>Si hablas, se acaba tu turno.</li></ol><p><b>Puntos.</b> 1 por acierto. En individual, 1 para quien actúa y 1 para quien adivina.</p>`;
T.it.r.mime=`<p><b>Obiettivo.</b> Far indovinare quello che c'è sulla carta solo con i gesti.</p><ol><li>Gira la carta. Il tempo parte da solo.</li><li>Mima senza parlare, senza fare rumori e senza indicare oggetti nella stanza. Prima puoi dire la categoria.</li><li>A squadre indovina la tua. In individuale indovina chiunque.</li><li>Se parli, il tuo turno finisce.</li></ol><p><b>Punti.</b> 1 per risposta giusta. In individuale, 1 a chi mima e 1 a chi indovina.</p>`;
T.es.r.times=`<p><b>Objetivo.</b> Que tu equipo adivine más tarjetas que los demás en tres rondas con el mismo mazo.</p><ol><li><b>Ronda 1:</b> describe con las palabras que quieras.</li><li><b>Ronda 2:</b> una sola palabra por tarjeta.</li><li><b>Ronda 3:</b> solo mímica.</li></ol><p>Los equipos se turnan hasta agotar el mazo; entonces se baraja y empieza la ronda siguiente. Si pasas, la tarjeta vuelve al final. Presta atención a los turnos ajenos: las tarjetas se repiten.</p><p><b>Tarjetas.</b> Pueden ser de la app, escritas por vosotros o las dos cosas.</p><p><b>Puntos.</b> 1 por tarjeta adivinada.</p>`;
T.it.r.times=`<p><b>Obiettivo.</b> Far indovinare alla tua squadra più carte delle altre in tre round con lo stesso mazzo.</p><ol><li><b>Round 1:</b> descrivi con tutte le parole che vuoi.</li><li><b>Round 2:</b> una sola parola per carta.</li><li><b>Round 3:</b> solo mimo.</li></ol><p>Le squadre si alternano finché il mazzo finisce; poi si mescola e comincia il round successivo. Se passi, la carta torna in fondo. Fai attenzione anche ai turni degli altri: le carte si ripetono.</p><p><b>Carte.</b> Possono essere dell'app, scritte da voi o entrambe.</p><p><b>Punti.</b> 1 per carta indovinata.</p>`;
T.es.r.spy=`<p><b>Objetivo.</b> Los inocentes buscan al espía. El espía intenta averiguar el lugar.</p><ol><li>Cada uno mira su carta. Todos ven el mismo lugar, menos el espía.</li><li>Por turnos, alguien pregunta a otro algo sobre el lugar. Quien responde hace la siguiente pregunta.</li><li>Responde demostrando que lo conoces, pero sin regalarlo.</li><li>Cuando queráis, votad a un sospechoso. Al acabar el tiempo, hay que votar.</li><li>El espía puede jugársela en cualquier momento y decir el lugar.</li></ol><p><b>Ejemplo.</b> En un hospital, a «¿Vienes a menudo?» puedes responder «Espero que no». Decir «Solo cuando opero» lo regala.</p><p><b>Papeles.</b> Si los activas, cada uno responde como su personaje.</p><p><b>Final.</b> Si acusáis a un inocente o no hay acuerdo al acabar, gana el espía. Con dos espías, hay que pillar a los dos.</p><p><b>Puntos.</b> 2 para cada inocente si ganan; 3 para el espía que se libra; 4 si adivina el lugar.</p>`;
T.it.r.spy=`<p><b>Obiettivo.</b> Gli innocenti cercano la spia. La spia cerca di scoprire il luogo.</p><ol><li>Ognuno guarda la sua carta. Tutti vedono lo stesso luogo, tranne la spia.</li><li>A turno, qualcuno fa a un altro una domanda sul luogo. Chi risponde fa la domanda successiva.</li><li>Rispondi dimostrando che lo conosci, ma senza regalarlo.</li><li>Quando volete, votate un sospetto. Allo scadere del tempo bisogna votare.</li><li>La spia può provarci in qualsiasi momento e dire il luogo.</li></ol><p><b>Esempio.</b> In un ospedale, a «Ci vieni spesso?» puoi rispondere «Spero di no». Dire «Solo quando opero» lo regala.</p><p><b>Ruoli.</b> Se li attivi, ognuno risponde come il suo personaggio.</p><p><b>Finale.</b> Se accusate un innocente o non c'è accordo alla fine, vince la spia. Con due spie bisogna scoprirle entrambe.</p><p><b>Punti.</b> 2 a ogni innocente se vincono; 3 alla spia che la fa franca; 4 se indovina il luogo.</p>`;
{
  const es=`<p><b>Puntos.</b></p><ol><li><b>Inocente:</b> 2 si gana el grupo.</li><li><b>Intruso o infiltrado:</b> 1 por cada votación que supera (máximo 2) y 2 más si gana su bando, aunque lo hayan eliminado.</li><li><b>Mr. White:</b> 1 por cada votación que supera (máximo 2) y 3 más si llega al final. Si lo eliminan y acierta la palabra, gana 5 en la ronda 1, 4 en la 2 y 3 desde la 3.</li></ol><p>«Nadie, otra ronda» no suma puntos por aguantar, pero cuenta como ronda.</p>`;
  const it=`<p><b>Punti.</b></p><ol><li><b>Innocente:</b> 2 se vince il gruppo.</li><li><b>Intruso o infiltrato:</b> 1 per ogni votazione superata (massimo 2) e 2 in più se vince la sua parte, anche se eliminato.</li><li><b>Mr. White:</b> 1 per ogni votazione superata (massimo 2) e 3 in più se arriva alla fine. Se viene eliminato e indovina la parola, vince 5 punti nel round 1, 4 nel 2 e 3 dal 3.</li></ol><p>«Nessuno, altro giro» non dà punti per la resistenza, ma conta come round.</p>`;
  T.es.r.imp=T.es.r.imp.replace(/<p><b>Puntos\.<\/b>[\s\S]*$/,'')+es;
  T.it.r.imp=T.it.r.imp.replace(/<p><b>Punti\.<\/b>[\s\S]*$/,'')+it;
}
T.es.r.rank=`<p><b>Clasificación.</b> En Tabú, Mímica y Time's Up, los tres primeros suman 3, 2 y 1. Con dos equipos, 3 para cada ganador y 1 para cada rival. En Impostor y El Espía se suman los puntos de la partida.</p>`;
T.it.r.rank=`<p><b>Classifica.</b> In Tabù, Mimo e Time's Up, i primi tre ottengono 3, 2 e 1. Con due squadre, 3 a ogni vincitore e 1 a ogni avversario. In Impostore e La Spia si sommano i punti della partita.</p>`;
Object.assign(COL,{org:['#ff9d1c','#ffb54d'],teal:['#14b8a6','#3dd0c0']});

/* ===== MÍMICA (separadas por ;) ===== */
const MIMO={
es:{
kids:{
ani:`Canguro;Elefante;Gallina;Pingüino;Mono;Serpiente;Rana;Cangrejo;Caballo;León;Pato;Oso;Conejo;Jirafa;Tortuga;Pulpo;Gato;Mosquito;Toro;Cocodrilo;Águila;Hormiga;Caracol;Delfín;Dinosaurio`,
act:`Cepillarse los dientes;Volar una cometa;Comer espaguetis;Hacer un muñeco de nieve;Tocar la batería;Montar a caballo;Buscar un tesoro;Pescar un pez enorme;Saltar a la comba;Hinchar un globo;Lavar a un perro;Atarse los zapatos;Subir a un árbol;Jugar al escondite;Soplar las velas;Hacer pompas de jabón;Tirarse por un tobogán;Nadar;Patinar;Hacer malabares`,
job:`Bombero;Payaso;Médico;Cocinero;Mago;Pirata;Astronauta;Profesora;Policía;Futbolista;Peluquera;Granjero`,
film:`Frozen;El rey león;Buscando a Nemo;Toy Story;Harry Potter;Spider-Man;Shrek;Pinocho;Peter Pan;La Sirenita;Aladdín;Cars`,
abs:`Un robot que se queda sin pilas;Un oso bailando ballet;Una gallina que pone un huevo gigante;Un pirata con miedo al agua;Despertar a un dragón;Un pingüino en la playa;Caminar por la luna;Un mago que pierde el conejo;Un zombi cepillándose los dientes;Un superhéroe con la capa enganchada`},
gen:{
act:`Montar un mueble;Perder las llaves;Cambiar una rueda;Subir a una montaña rusa;Hacerse un selfi;Enhebrar una aguja;Dirigir una orquesta;Aparcar en un sitio pequeño;Ver una película de miedo;Planchar una camisa;Pasar el control del aeropuerto;Andar con tacones;Matar un mosquito de noche;Cortar cebolla;Hacer yoga;Buscar cobertura;Esquiar por primera vez;Abrir un bote que no se abre;Comer algo muy picante;Tender la ropa;Hacer la maleta;Ponerse lentillas;Regatear en un mercado;Hacer autostop;Doblar una sábana bajera;Fregar los platos;Jugar al billar;Tocar el violín;Ordeñar una vaca;Poner una funda nórdica;Echar gasolina;Escalar una montaña;Levantar pesas;Pasear a un perro enorme;Comer con palillos`,
film:`Titanic;Tiburón;King Kong;Matrix;Rocky;E.T.;Gladiator;Grease;Avatar;Parque Jurásico;Los cazafantasmas;El exorcista;Star Wars;Indiana Jones;Psicosis;Dirty Dancing;Forrest Gump;Drácula;Solo en casa;Regreso al futuro;El señor de los anillos;Piratas del Caribe;Misión imposible;Batman;Karate Kid;El diario de Noa;Ghost;Pretty Woman;Mary Poppins;Eduardo Manostijeras;La máscara;El padrino;Cisne negro;Náufrago;Top Gun;Terminator;Alien;El planeta de los simios;Kill Bill;Barbie`,
job:`Dentista;Taxista;Árbitro;Fotógrafo;Camarero;Electricista;Carnicero;Peluquero;Juez;Director de orquesta;Socorrista;Fontanero;Panadero;Cirujano;Torero;Pescador;Jardinero;Pintor;Espía;Detective;DJ;Cartero;Bailarina;Piloto;Albañil;Entrenador;Masajista;Surfista;Científico loco;Vendedor de pisos`,
ani:`Flamenco;Camaleón;Perezoso;Avestruz;Medusa;Gorila;Pavo real;Mantis religiosa;Topo;Erizo;Buitre;Foca`,
abs:`Quedarse atrapado en una puerta giratoria;Un mimo atrapado en una caja de verdad;Bailar con un fantasma;Un astronauta al que le pica la nariz;Un vampiro en el dentista;Llevar un piano por la escalera;Un gato que dirige una reunión;Una estatua que quiere estornudar;Ligar con un semáforo;Pasear un pez con correa;Un ninja muy torpe;Discutir con una impresora;Un camarero sobre patines;Comerse una sopa con tenedor;Un momia que se deshace;Un boxeador contra una mosca;Un cavernícola con un móvil;Conducir un coche sin suelo;Un torero contra una gallina;Peinar a un león;Un DJ en un funeral;Bucear en una bañera;Un socorrista que no sabe nadar;Un superhéroe en la cola del súper;Sacar a pasear a un dinosaurio`},
adult:{
act:`Volver de madrugada sin hacer ruido;Fingir interés en una reunión;Tener resaca;Conocer a los suegros;Pagar la cuenta y arrepentirse;Encontrarse con un ex;Hacer la declaración de la renta;Pedir un aumento;Cambiar un pañal;Descorchar un cava;Discutir con el GPS;Convencer al portero de la discoteca;Montar una cuna;Pasar un control de alcoholemia;Deslizar en Tinder;Preparar un gin-tonic`,
abs:`Una videollamada en calzoncillos;Escapar de una cita horrible;Mandar un mensaje a la persona equivocada;Despertarse en casa de un desconocido;Bailar reguetón con tu jefe;Un notario en una despedida de soltero;Esconderse de un vecino;Dormirse en una reunión;Un cura en una rave;Romper algo en casa de los suegros;Fingir que conoces a alguien;Llorar en un karaoke;Un sommelier probando agua del grifo;Hacer yoga con resaca`},
cult:{
act:`Comer las uvas;Bailar sevillanas;Pelar gambas;Dar la vuelta a una tortilla;Hacer el Camino de Santiago;Cortar jamón;Cantar un gol;Ganar la lotería;Beber en botijo;Correr un encierro;Bailar la Macarena;Tirar tomates en la Tomatina`,
film:`La casa de papel;Torrente;Ocho apellidos vascos;Volver;Campeones;El laberinto del fauno;Mar adentro;Mujeres al borde de un ataque de nervios;REC;El orfanato`},
bcn:{act:`Comer un calçot;Levantar un castell;Bailar una sardana;Regalar una rosa;Beber en porrón;Golpear el Tió;Ir en Bicing;Restregar tomate en el pan;Saltar una hoguera de Sant Joan;Hacer de caganer`}},
it:{
kids:{
ani:`Canguro;Elefante;Gallina;Pinguino;Scimmia;Serpente;Rana;Granchio;Cavallo;Leone;Anatra;Orso;Coniglio;Giraffa;Tartaruga;Polpo;Gatto;Zanzara;Toro;Coccodrillo;Aquila;Lumaca`,
act:`Lavarsi i denti;Far volare un aquilone;Mangiare gli spaghetti;Fare un pupazzo di neve;Suonare la batteria;Andare a cavallo;Cercare un tesoro;Pescare un pesce enorme;Saltare la corda;Gonfiare un palloncino;Lavare un cane;Allacciarsi le scarpe;Arrampicarsi su un albero;Giocare a nascondino;Spegnere le candeline;Fare le bolle di sapone;Nuotare;Pattinare`,
job:`Pompiere;Pagliaccio;Medico;Cuoco;Mago;Pirata;Astronauta;Maestra;Poliziotto;Calciatore;Contadino`,
film:`Frozen;Il re leone;Alla ricerca di Nemo;Toy Story;Harry Potter;Spider-Man;Shrek;Pinocchio;Peter Pan;La sirenetta;Aladdin;Cars`,
abs:`Un robot con le pile scariche;Un orso che balla la danza classica;Una gallina che fa un uovo gigante;Un pirata che ha paura dell'acqua;Svegliare un drago;Un pinguino in spiaggia;Camminare sulla luna;Un mago che perde il coniglio;Uno zombie che si lava i denti`},
gen:{
act:`Montare un mobile;Perdere le chiavi;Cambiare una gomma;Salire sulle montagne russe;Farsi un selfie;Infilare un ago;Dirigere un'orchestra;Parcheggiare in uno spazio stretto;Guardare un film horror;Stirare una camicia;Passare i controlli in aeroporto;Camminare sui tacchi;Uccidere una zanzara di notte;Tagliare la cipolla;Fare yoga;Cercare campo;Sciare per la prima volta;Aprire un barattolo che non si apre;Mangiare qualcosa di piccantissimo;Stendere i panni;Fare la valigia;Mettersi le lenti a contatto;Fare l'autostop;Lavare i piatti;Giocare a biliardo;Suonare il violino;Mungere una mucca;Fare benzina;Scalare una montagna;Sollevare pesi`,
film:`Titanic;Lo squalo;King Kong;Matrix;Rocky;E.T.;Il gladiatore;Grease;Avatar;Jurassic Park;Ghostbusters;L'esorcista;Star Wars;Indiana Jones;Psyco;Dirty Dancing;Forrest Gump;Dracula;Mamma, ho perso l'aereo;Ritorno al futuro;Il signore degli anelli;Pirati dei Caraibi;Mission: Impossible;Batman;Karate Kid;Ghost;Pretty Woman;Mary Poppins;Edward mani di forbice;Il padrino;Il cigno nero;Top Gun;Terminator;Alien;Kill Bill;Barbie`,
job:`Dentista;Tassista;Arbitro;Fotografo;Cameriere;Elettricista;Macellaio;Parrucchiere;Giudice;Direttore d'orchestra;Bagnino;Idraulico;Fornaio;Chirurgo;Pescatore;Giardiniere;Pittore;Spia;Detective;DJ;Postino;Ballerina;Pilota;Muratore;Allenatore;Scienziato pazzo`,
ani:`Fenicottero;Camaleonte;Bradipo;Struzzo;Medusa;Gorilla;Pavone;Talpa;Riccio;Avvoltoio;Foca`,
abs:`Restare chiusi in una porta girevole;Ballare con un fantasma;Un astronauta a cui prude il naso;Un vampiro dal dentista;Portare un pianoforte per le scale;Un gatto che dirige una riunione;Una statua che deve starnutire;Portare a spasso un pesce al guinzaglio;Un ninja molto goffo;Litigare con una stampante;Un cameriere sui pattini;Mangiare la zuppa con la forchetta;Una mummia che si srotola;Un pugile contro una mosca;Un cavernicolo con il cellulare;Pettinare un leone;Un DJ a un funerale;Un bagnino che non sa nuotare;Un supereroe in fila al supermercato;Portare a spasso un dinosauro`},
adult:{
act:`Tornare all'alba senza fare rumore;Fingere interesse in una riunione;Avere i postumi di una sbornia;Conoscere i suoceri;Pagare il conto e pentirsene;Incontrare un ex;Fare la dichiarazione dei redditi;Chiedere un aumento;Cambiare un pannolino;Stappare uno spumante;Litigare con il navigatore;Convincere il buttafuori;Montare una culla;Scorrere su Tinder`,
abs:`Una videochiamata in mutande;Scappare da un appuntamento terribile;Mandare un messaggio alla persona sbagliata;Svegliarsi a casa di uno sconosciuto;Ballare con il tuo capo;Nascondersi da un vicino;Addormentarsi in riunione;Un prete a un rave;Rompere qualcosa a casa dei suoceri;Piangere al karaoke;Un sommelier che assaggia l'acqua del rubinetto`},
cult:{
act:`Stendere la pizza;Fare il caffè con la moka;Guidare una Vespa nel traffico;Remare su una gondola;Esultare per un gol;Scolare la pasta;Cantare a Sanremo;Giocare a bocce;Reggere la Torre di Pisa per la foto;Litigare al semaforo;Fare la scarpetta`,
film:`La vita è bella;La dolce vita;Nuovo Cinema Paradiso;Il postino;La grande bellezza;Perfetti sconosciuti;Fantozzi;Per un pugno di dollari`},
bcn:{act:`Ballare la sardana;Regalare una rosa;Scalare un castell;Bere dal porrón;Fare la fila alla Sagrada Familia;Mangiare la paella`}}
};

/* ===== TIME'S UP: PERSONAJES Y COSAS (las cosas usan también las palabras de Tabú) ===== */
const FAMA=`Albert Einstein;Cleopatra;Leonardo da Vinci;Frida Kahlo;Michael Jackson;Sherlock Holmes;James Bond;Darth Vader;Indiana Jones;Marilyn Monroe;Freddie Mercury;Homer Simpson;Marie Curie;Beyoncé;Lionel Messi;Cristiano Ronaldo;Rafa Nadal;Shakira;Mozart;Elvis Presley;Madonna;Gandalf;Robin Hood;William Shakespeare;Lady Gaga;Vincent van Gogh;Bruce Lee;Bob Marley;John Lennon;Barack Obama;Nelson Mandela;Mahatma Gandhi;Walt Disney;Steve Jobs;Bill Gates;Usain Bolt;Michael Jordan;Muhammad Ali;Diego Maradona;Pelé;Alfred Hitchcock;Steven Spielberg;Audrey Hepburn;Charlie Chaplin;Leonardo DiCaprio;Brad Pitt;Angelina Jolie;Johnny Depp;Tom Cruise;Arnold Schwarzenegger;Sylvester Stallone;Jackie Chan;Taylor Swift;Rihanna;Adele;Eminem;David Bowie;Mick Jagger;Beethoven;Pablo Picasso;Salvador Dalí;Andy Warhol;Neil Armstrong;Charles Darwin;Isaac Newton;Sigmund Freud;Karl Marx;Agatha Christie;Stephen King;King Kong;Godzilla;Frankenstein;Batman;Superman;Wonder Woman;Hulk;Joker;Rocky Balboa;Terminator;E.T.;Zorro;Lara Croft;Mr. Bean;Borat;Yoda`;
const GENTE={
es:{
kids:`Harry Potter;Spider-Man;Elsa;Pikachu;Bob Esponja;Shrek;Mickey Mouse;Super Mario;Peppa Pig;Caperucita Roja;Pinocho;Papá Noel;Peter Pan;Cenicienta;Buzz Lightyear;Simba;Blancanieves;Ratoncito Pérez;El Grinch;Capitán Garfio;Winnie the Pooh;Dumbo;Doraemon;Pocoyó;Sonic`,
gen:FAMA+`;Napoleón;Cristóbal Colón;Julio César;Drácula;Tarzán;Don Quijote;Juana de Arco;Papa Francisco;Isabel II de Inglaterra;Lady Di;Zeus;Tutankamón`,
adult:`Tony Soprano;Walter White;Vito Corleone;Hannibal Lecter;Bridget Jones;Casanova;Doctor House;Austin Powers;Tyrion Lannister;Carrie Bradshaw;Pablo Escobar;Al Capone`,
cult:`Rosalía;Penélope Cruz;Antonio Banderas;Lola Flores;Julio Iglesias;Chiquito de la Calzada;Pedro Almodóvar;Raphael;Isabel Pantoja;Fernando Alonso;Andrés Iniesta;Mortadelo;El Cid;Isabel la Católica;Camarón de la Isla;Belén Esteban;Federico García Lorca;Miguel de Cervantes;David Bisbal;Torrente;Pau Gasol;Javier Bardem;Joaquín Sabina;Rocío Jurado;Curro Jiménez;Naranjito;Sancho Panza;Carlos Sobera;Karlos Arguiñano;Ibai Llanos`,
bcn:`Antoni Gaudí;Joan Miró;Johan Cruyff;Ferran Adrià;Joan Manuel Serrat;Montserrat Caballé;Alexia Putellas;Peret;Estopa;Pep Guardiola;Carles Puyol;El Tió de Nadal;El caganer;Sant Jordi`},
it:{
kids:`Harry Potter;Spider-Man;Elsa;Pikachu;SpongeBob;Shrek;Topolino;Super Mario;Peppa Pig;Cappuccetto Rosso;Pinocchio;Babbo Natale;Peter Pan;Cenerentola;Buzz Lightyear;Simba;Biancaneve;La Befana;Il Grinch;Capitan Uncino;Winnie the Pooh;Dumbo;Doraemon;Sonic;Geronimo Stilton`,
gen:FAMA+`;Napoleone;Cristoforo Colombo;Giulio Cesare;Dracula;Tarzan;Don Chisciotte;Giovanna d'Arco;Papa Francesco;Elisabetta II;Lady Diana;Zeus;Tutankhamon`,
adult:`Tony Soprano;Walter White;Vito Corleone;Hannibal Lecter;Bridget Jones;Casanova;Dottor House;Austin Powers;Carrie Bradshaw;Al Capone`,
cult:`Sophia Loren;Dante Alighieri;Luciano Pavarotti;Raffaella Carrà;Totò;Roberto Benigni;Federico Fellini;Valentino Rossi;Francesco Totti;Roberto Baggio;Laura Pausini;Vasco Rossi;Fantozzi;Michelangelo;Galileo Galilei;Garibaldi;Jannik Sinner;Mina;Alberto Sordi;Il commissario Montalbano;Monica Bellucci;Eros Ramazzotti;Jovanotti;Pippo Baudo;Marco Polo;Nerone;Caravaggio;Arlecchino`,
bcn:`Antoni Gaudí;Joan Miró;Johan Cruyff;Ferran Adrià;Rosalía;Alexia Putellas;Pep Guardiola;Sant Jordi`}
};
const COSAS={
es:{kids:``,gen:`Torre Eiffel;Muralla China;Pirámides de Egipto;Estatua de la Libertad;Papel higiénico;Cubo de Rubik;Trampolín;Triángulo de las Bermudas;Caja fuerte;Guillotina;Boomerang;Tirachinas;Tsunami;Agujero negro;Vuvuzela;Espantapájaros;Flotador;Trompeta;Telescopio;Katana`,adult:``,cult:``,bcn:``},
it:{
kids:`Elefante;Squalo;Drago;Sirena;Robot;Unicorno;Canguro;Ape;Pipistrello;Scivolo;Altalena;Palloncino;Orsacchiotto;Razzo;Slitta;Pupazzo di neve;Aquilone;Nascondino;Tesoro;Corona;Mummia;Zombie;Supereroe;Solletico`,
gen:`Torre Eiffel;Muraglia cinese;Piramidi d'Egitto;Statua della Libertà;Carta igienica;Cubo di Rubik;Trampolino;Triangolo delle Bermude;Cassaforte;Ghigliottina;Boomerang;Fionda;Tsunami;Buco nero;Spaventapasseri;Salvagente;Tromba;Telescopio;Katana;Ospedale;Farmacia;Supermercato;Faro;Deserto;Divano;Aspirapolvere;Specchio;Cacciavite;Doccia;Paracadute;Mongolfiera;Crociera;Passaporto;Taxi;Medaglia;Surf;Yoga;Bowling;Biliardo;Golf;Sushi;Avocado;Uovo fritto;Gomma da masticare;Miele;Grigliata;Cuffie;Videochiamata;Drone;Incubo;Russare;Starnuto;Singhiozzo;Sbadiglio;Gesso;Coriandoli`,
adult:`Luna di miele;Colloquio di lavoro;Curriculum;Stagista;Busta paga;Pensione;Affitto;Multa;Etilometro;Pannolino;Terapia;Open bar`,cult:`Bidet;Tiramisù;Mokassino;Gelateria;Presepe;Caffè corretto;Serie A;Spaghetti;Maschera di Venezia`,bcn:``}
};
COSAS.it.cult=COSAS.it.cult.replace('Mokassino;','');

/* ===== EL ESPÍA: lugar|papeles ===== */
const SITIOS={
es:{
kids:`Colegio|Profesora,Alumno,Conserje,Directora,Cocinero;Zoo|Cuidador,Visitante,Veterinaria,Taquillero,Niño perdido;Circo|Payaso,Trapecista,Mago,Domador,Espectador;Parque de atracciones|Vendedor de helados,Niño mareado,Taquillera,Técnico,Persona disfrazada;Castillo|Rey,Princesa,Caballero,Bufón,Cocinera;Granja|Granjero,Veterinaria,Visitante,Conductor de tractor,Vecino;Barco pirata|Capitán,Vigía,Cocinero,Prisionero,Grumete;Estación espacial|Astronauta,Científica,Ingeniero,Turista espacial,Médico;Piscina|Socorrista,Nadadora,Niño con flotador,Limpiador,Entrenadora;Acuario|Buzo,Guía,Visitante,Bióloga,Taquillero;Biblioteca|Bibliotecaria,Estudiante,Escritor,Persona que ronca,Informático;Campamento|Monitora,Niño nuevo,Cocinero,Enfermera,Padre preocupado`,
gen:`Hospital|Cirujana,Paciente,Enfermero,Visita,Celador;Aeropuerto|Piloto,Azafata,Turista,Agente de seguridad,Pasajero que llega tarde;Supermercado|Cajera,Cliente,Reponedor,Vigilante,Carnicero;Submarino|Capitana,Cocinero,Marinero,Mecánica,Operador de sonar;Hotel|Recepcionista,Huésped,Botones,Limpiadora,Directora;Restaurante|Cocinera,Camarero,Crítico gastronómico,Cliente,Friegaplatos;Teatro|Actriz,Director,Acomodador,Espectador,Técnica de luces;Estación de esquí|Instructora,Principiante,Socorrista,Camarero,Operario del telesilla;Tren|Revisor,Maquinista,Pasajera,Persona sin billete,Camarero;Gimnasio|Entrenador,Novata,Culturista,Recepcionista,Limpiador;Peluquería|Peluquera,Cliente,Aprendiz,Manicurista,Acompañante aburrido;Banco|Cajero,Directora,Cliente,Vigilante,Atracador;Comisaría|Inspectora,Detenido,Abogado,Testigo,Agente;Crucero|Capitán,Animadora,Turista,Cocinero,Polizón;Museo|Guía,Vigilante,Artista,Turista,Ladrón de arte;Estadio de fútbol|Árbitro,Portero,Aficionada,Entrenador,Periodista;Camping|Campista,Recepcionista,Vecino ruidoso,Excursionista,Socorrista;Universidad|Profesora,Estudiante,Conserje,Investigador,Bibliotecaria;Gasolinera|Empleada,Conductor,Motorista,Camionero,Autostopista;Plató de televisión|Presentadora,Cámara,Invitado,Maquilladora,Público;Playa|Socorrista,Turista,Vendedor ambulante,Surfista,Persona quemada por el sol;Cine|Taquillero,Espectadora,Acomodador,Persona que habla,Crítico;Iglesia en una boda|Novia,Novio,Cura,Fotógrafo,Invitado que llora;Estación polar|Científica,Cocinero,Médico,Mecánica,Fotógrafo;Obra en construcción|Albañil,Arquitecta,Gruista,Electricista,Jubilado que mira;Avión|Piloto,Azafato,Pasajera con miedo,Bebé que llora,Turista;Ascensor averiado|Vecina,Técnico,Repartidor,Persona claustrofóbica,Turista;Mercadillo|Vendedora,Regateador,Turista,Músico,Carterista`,
adult:`Casino|Crupier,Jugadora,Vigilante,Camarero,Tramposo;Discoteca|DJ,Portero,Camarera,Persona que baila fatal,Relaciones públicas;Notaría|Notaria,Comprador,Vendedora,Banquero,Administrativo;Bodega|Enóloga,Turista,Sommelier,Dueño,Persona que ya va contenta;Cárcel|Presa,Guardia,Abogado,Visita,Director;Oficina un lunes|Jefa,Becario,Informática,Contable,Persona dormida;Spa|Masajista,Clienta,Recepcionista,Persona que habla alto,Pareja;Juzgado|Jueza,Acusado,Abogada,Testigo,Periodista;Cena de empresa|Jefe,Becaria,Camarero,Persona que canta,Recién fichado;Despedida de soltero|Novio,Mejor amigo,Camarera,Cuñado,Conductor`,
cult:`Chiringuito|Camarero,Bañista,Cocinera,Turista,Músico;Feria de Abril|Bailaora,Camarero,Turista,Jinete,Guitarrista;Bar de tapas|Camarera,Jubilado,Turista,Cocinero,Hincha;San Fermín|Corredor,Turista,Médica,Periodista,Vecino;Puerta del Sol en Nochevieja|Presentadora,Turista,Policía,Vendedor de uvas,Barrendero;Área de servicio|Camionero,Camarera,Familia de vacaciones,Conductor de autobús,Limpiadora`,
bcn:`Sagrada Familia|Arquitecta,Turista,Guía,Obrero,Vigilante;Mercado de la Boqueria|Frutera,Turista,Pescadero,Cocinero,Carterista;Tibidabo|Operaria de la noria,Niño,Abuelo,Fotógrafa,Vendedor de palomitas;Calçotada|Cocinero de la brasa,Persona manchada,Turista,Abuela,Vegetariano;Plaza un día de castellers|Enxaneta,Persona de la base,Músico,Turista,Médico`},
it:{
kids:`Scuola|Maestra,Alunno,Bidello,Preside,Cuoca;Zoo|Guardiano,Visitatore,Veterinaria,Bigliettaio,Bambino smarrito;Circo|Pagliaccio,Trapezista,Mago,Domatore,Spettatore;Parco divertimenti|Gelataio,Bambino con la nausea,Bigliettaia,Tecnico,Persona in costume;Castello|Re,Principessa,Cavaliere,Giullare,Cuoca;Fattoria|Contadino,Veterinaria,Visitatore,Trattorista,Vicino;Nave pirata|Capitano,Vedetta,Cuoco,Prigioniero,Mozzo;Stazione spaziale|Astronauta,Scienziata,Ingegnere,Turista spaziale,Medico;Piscina|Bagnino,Nuotatrice,Bambino con i braccioli,Addetto alle pulizie,Allenatrice;Acquario|Sub,Guida,Visitatore,Biologa,Bigliettaio`,
gen:`Ospedale|Chirurga,Paziente,Infermiere,Visitatore,Barelliere;Aeroporto|Pilota,Hostess,Turista,Addetto alla sicurezza,Passeggero in ritardo;Supermercato|Cassiera,Cliente,Magazziniere,Guardia,Macellaio;Sottomarino|Capitana,Cuoco,Marinaio,Meccanica,Operatore sonar;Albergo|Receptionist,Ospite,Facchino,Cameriera ai piani,Direttrice;Ristorante|Cuoca,Cameriere,Critico gastronomico,Cliente,Lavapiatti;Teatro|Attrice,Regista,Maschera,Spettatore,Tecnica delle luci;Stazione sciistica|Maestra di sci,Principiante,Soccorritore,Barista,Addetto alla seggiovia;Treno|Controllore,Macchinista,Passeggera,Persona senza biglietto,Barista;Palestra|Allenatore,Principiante,Culturista,Receptionist,Addetto alle pulizie;Parrucchiere|Parrucchiera,Cliente,Apprendista,Estetista,Accompagnatore annoiato;Banca|Cassiere,Direttrice,Cliente,Guardia,Rapinatore;Commissariato|Ispettrice,Arrestato,Avvocato,Testimone,Agente;Crociera|Capitano,Animatrice,Turista,Cuoco,Clandestino;Museo|Guida,Custode,Artista,Turista,Ladro d'arte;Stadio|Arbitro,Portiere,Tifosa,Allenatore,Giornalista;Campeggio|Campeggiatore,Receptionist,Vicino rumoroso,Escursionista,Bagnino;Università|Professoressa,Studente,Custode,Ricercatore,Bibliotecaria;Studio televisivo|Presentatrice,Cameraman,Ospite,Truccatrice,Pubblico;Spiaggia|Bagnino,Turista,Venditore ambulante,Surfista,Persona scottata;Chiesa durante un matrimonio|Sposa,Sposo,Prete,Fotografo,Invitato che piange;Cantiere|Muratore,Architetta,Gruista,Elettricista,Pensionato che guarda`,
adult:`Casinò|Croupier,Giocatrice,Guardia,Barista,Baro;Discoteca|DJ,Buttafuori,Barista,Persona che balla malissimo,PR;Cantina|Enologa,Turista,Sommelier,Proprietario,Persona già allegra;Prigione|Detenuta,Guardia,Avvocato,Visitatore,Direttore;Ufficio di lunedì|Capa,Stagista,Informatica,Contabile,Persona addormentata;Tribunale|Giudice,Imputato,Avvocata,Testimone,Giornalista;Cena aziendale|Capo,Stagista,Cameriere,Persona che canta,Neoassunto`,
cult:`Festival di Sanremo|Cantante,Presentatore,Direttore d'orchestra,Giornalista,Fiorista;Autogrill|Camionista,Barista,Famiglia in vacanza,Autista di pullman,Cassiera;Pizzeria|Pizzaiolo,Cameriera,Cliente,Rider,Bambino;Gondola|Gondoliere,Turista,Sposa,Cantante,Fotografo;Colosseo|Guida,Turista,Finto gladiatore,Archeologa,Guardia`,
bcn:`Sagrada Familia|Architetta,Turista,Guida,Operaio,Guardia;Mercato della Boqueria|Fruttivendola,Turista,Pescivendolo,Cuoco,Borseggiatore;Tibidabo|Addetta alla ruota,Bambino,Nonno,Fotografa,Venditore di popcorn;Camp Nou|Calciatore,Tifosa,Arbitro,Turista,Giornalista`}
};

/* ===== SELECCIÓN DE CONTENIDO ===== */
const auds=()=>db.pub==='kids'?['kids']:[...(db.pub==='adult'?['gen','adult']:['kids','gen']),...db.packs];
const cut=s=>(s||'').split(';').map(x=>x.trim()).filter(Boolean);
// Elige n elementos {w} evitando los usados en partidas anteriores
function pick(key,list,n){
  const all=[...new Map(list.map(x=>[x.w,x])).values()],k=key+db.lang,out=[];
  let used=Array.isArray(db.used[k])?db.used[k]:[];
  while(out.length<n&&out.length<all.length){
    let free=all.filter(x=>!used.includes(x.w)&&!out.includes(x));
    if(!free.length){used=used.filter(w=>!all.some(x=>x.w===w));free=all.filter(x=>!out.includes(x))}
    const e=free[rnd(free.length)];out.push(e);used.push(e.w);
  }
  db.used[k]=used;save();return out;
}
function takeMime(cat){
  const all=auds().flatMap(a=>Object.entries(MIMO[db.lang][a]||{}).flatMap(([c,s])=>cut(s).map(w=>({c,w}))));
  const f=cat==='mix'?all:all.filter(x=>x.c===cat);
  return pick('mime',f.length?f:all,1)[0];
}
function timesCards(cat,n){
  if(n<=0)return [];
  const who=auds().flatMap(a=>cut(GENTE[db.lang][a])).map(w=>({w}));
  const thing=[...pool('tabu','mix').filter(e=>e.d<3).map(e=>({w:e.w})),...auds().flatMap(a=>cut(COSAS[db.lang][a])).map(w=>({w}))];
  const a=cat==='thing'?0:cat==='who'?n:Math.ceil(n/2);
  return [...pick('who',who,a),...pick('thing',thing,n-a)].map(x=>x.w);
}

/* ===== MESA (sin orden) Y MENÚ ===== */
function mesa(){
  view('blue',top_(t('table'),'home')+`<p class="tag">${t('tableT')}</p>
  <div class="two">${db.prof.map(p=>`<button class="ch ${db.here.includes(p.id)?'on':'off'}" style="background:${C[p.ch].c}" data-a="tg:${p.id}">${pic(p.ch)}<span class="bg">${esc(p.name)}</span></button>`).join('')}</div>
  <button class="cta w s" data-a="new">+ ${t('newp')}</button>
  <div class="panel"><h2>${t('lang')}</h2>${chips('lang',['es','it'],db.lang,v=>v==='es'?'Español':'Italiano')}
  <h2>${t('pub')}</h2>${chips('pub',['kids','all','adult'],db.pub,t)}
  ${db.pub==='kids'?'':`<h2>${t('packs')}</h2>${chips('pack',['cult','bcn'],db.packs,t)}`}</div>
  <p class="err panel" id="er" aria-live="polite" style="display:none"></p><button class="cta" data-a="go">${t('next')} (${here().length})</button>`,{
    tg:id=>{db.here=db.here.includes(id)?db.here.filter(x=>x!==id):[...db.here,id];keep(mesa)},
    new:()=>editor(null,mesa),
    lang:v=>{db.lang=v;keep(mesa)},pub:v=>{db.pub=v;keep(mesa)},
    pack:v=>{db.packs=db.packs.includes(v)?db.packs.filter(x=>x!==v):[...db.packs,v];keep(mesa)},
    go:()=>{const k=here().length;if(k<3||k>12){$('#er').style.display='block';$('#er').textContent=t('need')}else games()}
  });
}
const GINFO={tabu:['red','#ff8a7a',0,4],imp:['vio','#b9a0f0',11,3],mime:['org','#ffc15e',17,3],times:['blue','#8fdcf7',13,4],spy:['teal','#7fe0d3',23,3]};
function games(){
  view('home',top_(t('games'),'mesa')+Object.entries(GINFO).map(([g,i])=>`<button class="rw" style="grid-template-columns:96px minmax(0,1fr);background:${i[1]};border:4px solid #17121f;border-radius:16px;padding:8px 12px" data-a="g:${g}"><span style="width:92px">${pic(i[2])}</span><span><span class="bg" style="font-size:32px;display:block">${t('g')[g][0]}</span>${t('g')[g][1]}</span></button>`).join('')+
  `<div class="fill"></div><div class="panel"><h2>${t('soon')}</h2><p>${t('later')}</p></div>`,{g:conf});
}
function manual(){
  view('green',top_(t('how'),'home')+Object.keys(GINFO).map(g=>`<details class="panel" style="display:block"><summary class="bg" style="font-size:25px;cursor:pointer">${t('g')[g][0]}</summary><div class="rules" style="margin-top:10px">${t('r')[g]}</div></details>`).join('')+`<div class="panel">${t('r').rank}</div><div class="panel"><h2>${t('soon')}</h2><p>${t('later')}</p></div>`);
}

/* ===== CONFIGURACIÓN DE TODOS LOS JUEGOS ===== */
function options(g){
  const k=here().length,s=db.opt[g]||{},o={},L=[];
  const add=(key,vals,def)=>{o[key]=vals.includes(s[key])?s[key]:def;L.push([key,vals])};
  const fmt=range(2,Math.floor(k/2)),fdef=Math.max(2,Math.floor(k/3)),turns=[1,2,3,4,5,6,8,10];
  if(g==='tabu'){
    add('fmt',fmt,fdef);add('secs',[30,45,60,90],60);add('rounds',turns,3);add('dif',['easy','mix','hard'],'mix');
  }
  if(g==='mime'){
    add('fmt',[1,...fmt],k>=4?fdef:1);add('cat',['mix','act','film','job','ani','abs'],'mix');add('secs',[45,60,90,120],60);add('rounds',turns,3);
  }
  if(g==='times'){
    add('fmt',fmt,fdef);add('src',['app','own','both'],'app');
    if(o.src!=='own'){add('cat',['mix','who','thing'],'mix');add('cards',[20,30,40,50],30)}
    if(o.src!=='app')add('own',[2,3,4,5,6],3);
    add('secs',[30,40,60],40);
  }
  if(g==='spy'){
    add('spies',k>=8?[1,2]:[1],1);add('role',[1,0],0);add('mins',[4,6,8,10],k>=8?8:6);
  }
  if(g==='imp'){
    const max=Math.floor((k-1)/2);
    add('mode',['odd','similar','white'],'odd');
    if(o.mode==='odd')add('odd',range(1,Math.min(2,max)),1);
    if(o.mode==='similar')add('und',range(1,Math.min(4,max)),1);
    if(o.mode==='white'){
      add('whi',range(1,Math.min(2,max)),1);
      const top=Math.min(4,max-o.whi);
      add('und',range(0,top),Math.min(top,k>=10?3:k>=7?2:k>=5?1:0));
    }
    add('deb',[0,120,180,300],180);
    if(o.mode!=='odd')add('dif',['easy','mix','hard'],'mix');
  }
  return {o,L};
}
function conf(g){
  const k=here().length,col=GINFO[g][0];
  if(k<GINFO[g][3])return view(col,top_(t('g')[g][0],'games',g)+`<div class="mid"><p class="panel bg" style="font-size:26px">${t('min4')}</p></div><button class="cta g" data-a="mesa">${t('change')}</button>`);
  const {o,L}=options(g);
  const lab=(key,v)=>key==='fmt'?(v===1?t('solo'):`${v} ${t('teams').toLowerCase()} (${splitTeams(k,v).join('+')})`):key==='mins'?v+' min':key==='role'?t(v?'yes':'no'):key==='src'?t('sc')[v]:key==='cat'?t(g==='mime'?'mc':'tc')[v]:optLabel(key,v);
  view(col,top_(t('g')[g][0],'games',g)+`<div class="panel">${L.map(([key,v])=>`<h2>${t('o')[key]}</h2>${chips('o:'+key,v,o[key],x=>lab(key,x))}`).join('')}</div>
  ${g==='imp'&&seated()?`<button class="cta w s" data-a="seat">${t('seatB')}</button>`:''}<div class="fill"></div><button class="cta g" data-a="go">${t(o.fmt>1?'next':'start')}</button>`,{
    o:(key,v)=>{db.opt[g]=Object.assign({},db.opt[g],o,{[key]:isNaN(v)?v:+v});keep(()=>conf(g))},
    seat:()=>seats(()=>conf(g)),
    go:()=>{
      if(g==='imp')impStart(o);
      else if(g==='spy')spyStart(o);
      else if(o.fmt>1)teams(o,g);
      else cardStart('mime',o,here().map(p=>({name:p.name,mem:[p]})));
    }
  });
}

/* ===== EQUIPOS ===== */
function teams(o,g='tabu'){
  const size=splitTeams(here().length,o.fmt),col=GINFO[g][0];let G,act;
  const random=()=>{const q=shuffle(here());G=size.map(k=>q.splice(0,k));act=0};
  const empty=()=>{G=size.map(()=>[]);act=0};
  const row=(p,a)=>`<button class="rw" data-a="${a}:${p.id}">${avatar(p)}<span class="bg" style="font-size:23px">${esc(p.name)}</span></button>`;
  const draw=()=>{
    const free=here().filter(p=>!G.some(m=>m.includes(p)));
    view(col,top_(t('teams'),'bk')+`<div class="two"><button class="cta y s" data-a="rand">${t('rand')}</button><button class="cta w s" data-a="hand">${t('byhand')}</button></div><p class="tag">${t('teamsT')}</p>
    ${free.length?`<div class="panel" style="background:#ffe9a3"><h2>${t('nofree')}</h2><div class="list">${free.map(p=>row(p,'put')).join('')}</div></div>`:''}
    ${G.map((m,i)=>`<div class="panel" ${i===act&&free.length?'style="outline:5px solid #ffd21f"':''}><button class="ln" data-a="act:${i}"><span class="bg" style="font-size:23px">${t('team')} ${i+1}</span><b>${m.length}/${size[i]}</b></button><div class="list">${m.map(p=>row(p,'out')).join('')}</div></div>`).join('')}
    <p class="err panel" id="er" aria-live="polite" style="display:none"></p><button class="cta g" data-a="go">${t('start')}</button>`,{
      bk:()=>conf(g),
      rand:()=>{random();keep(draw)},hand:()=>{empty();keep(draw)},
      act:i=>{act=+i;keep(draw)},
      put:id=>{
        G[act].push(here().find(p=>p.id===id));
        if(G[act].length>=size[act]){const j=G.findIndex((m,i)=>m.length<size[i]);if(j>=0)act=j}
        keep(draw);
      },
      out:id=>{const i=G.findIndex(m=>m.some(p=>p.id===id));G[i]=G[i].filter(p=>p.id!==id);act=i;keep(draw)},
      go:()=>{
        if(free.length||G.some(m=>m.length<2)){$('#er').style.display='block';$('#er').textContent=t('team2');return}
        const list=G.map((m,i)=>({name:t('team')+' '+(i+1),mem:m}));
        if(g==='tabu')tabuStart(o,list);
        else if(g==='times'&&o.src!=='app')writeCards(o,list,0,[]);
        else cardStart(g,o,list);
      }
    });
  };
  random();draw();
}

/* ===== TIME'S UP: ESCRIBIR TARJETAS ===== */
function writeCards(o,list,i,deck){
  const ps=here();
  if(i>=ps.length)return cardStart('times',o,list,deck);
  const p=ps[i];
  view('blue',top_(t("g").times[0],'quit','times')+`<div class="mid"><p class="tag">${t('pass')}</p><div class="hero" style="width:190px">${pic(p.ch)}</div><p class="bg huge" style="font-size:52px;-webkit-text-stroke-width:8px">${esc(p.name)}</p><p class="panel">${t('writeT')}</p></div><button class="cta g" data-a="go">${t('ready')}</button>`,{
    go:()=>{
      view('blue',top_(esc(p.name),'quit','times')+`<div class="panel">${range(1,o.own).map(n=>`<label>${t('card')} ${n}<input class="wc" maxlength="40" autocomplete="off"></label>`).join('')}<p class="err" id="er" aria-live="polite"></p></div><div class="fill"></div><button class="cta g" data-a="ok">${t('next')}</button>`,{
        ok:()=>{
          const v=$$('.wc').map(x=>x.value.trim()),low=[...deck,...v].map(x=>x.toLowerCase());
          if(v.some(x=>!x)||new Set(low).size!==low.length){$('#er').textContent=t('writeE');return}
          writeCards(o,list,i+1,[...deck,...v]);
        }
      },true);
    }
  },true);
}

/* ===== MOTOR DE MÍMICA Y TIME'S UP ===== */
function cardStart(game,o,list,own=[]){
  const r={game,o,i:0,G:shuffle(list).map(x=>Object.assign(x,{pts:0,ph:[0,0,0]}))};
  if(game==='times'){
    const low=own.map(x=>x.toLowerCase());
    const extra=o.src==='own'?[]:timesCards(o.cat,o.cards-own.length).filter(x=>!low.includes(x.toLowerCase()));
    r.all=[...new Set([...own,...extra])];r.deck=shuffle(r.all);r.phase=1;
    return phaseScreen(r);
  }
  cardTurn(r);
}
const cardRows=r=>[...r.G].sort((a,b)=>b.pts-a.pts).map(g=>({p:g.mem[0],name:g.name,sub:[g.mem.length>1?g.mem.map(p=>p.name).join(', '):'',r.game==='times'?g.ph.slice(0,r.phase).join(' + '):''].filter(Boolean).join(' · '),val:g.pts}));
function phaseScreen(r){
  view('blue',top_(t('g').times[0],'quit','times')+`<div class="mid"><p class="tag">${t('phase')} ${r.phase}/3</p><p class="bg huge" style="font-size:52px;-webkit-text-stroke-width:9px">${t('ph')[r.phase-1]}</p><p class="panel">${t('phT')[r.phase-1]}<br><b>${r.deck.length} ${t('cardsLeft')}</b></p></div>${r.phase>1?bars(cardRows(r)):''}<button class="cta g" data-a="go">${t('next')}</button>`,{go:()=>cardTurn(r)},true);
}
function cardTurn(r){
  const L=r.G.length,times=r.game==='times';
  if(times&&!r.deck.length){
    if(r.phase===3)return cardEnd(r);
    r.phase++;r.deck=shuffle(r.all);return phaseScreen(r);
  }
  if(!times&&r.i>=L*r.o.rounds)return cardEnd(r);
  const g=r.G[r.i%L],who=g.mem[Math.floor(r.i/L)%g.mem.length];r.i++;
  view(GINFO[r.game][0],top_(t('g')[r.game][0],'quit',r.game)+`<div class="mid"><p class="tag">${t('turn')}</p><div class="hero" style="width:170px">${pic(who.ch)}</div><p class="bg huge" style="font-size:52px;-webkit-text-stroke-width:8px">${esc(who.name)}</p>${g.mem.length>1?`<p class="tag">${g.name}</p>`:''}${times?`<p class="panel"><b>${t('phase')} ${r.phase}: ${t('ph')[r.phase-1]}</b><br>${r.deck.length} ${t('cardsLeft')}</p>`:''}</div>
  ${bars(cardRows(r))}<button class="cta g" data-a="go">${t('start')}</button>`,{go:()=>cardPlay(r,g,who)},true);
}
function cardPlay(r,g,who){
  const times=r.game==='times',solo=!times&&r.o.fmt===1,log=[],q=times?[...r.deck]:[];
  let cur=times?q[0]:takeMime(r.o.cat),on=false;
  const btns=v=>$$('[data-a^="s:"]').forEach(b=>b.disabled=v);
  const face=()=>{const c=$('#card');c.className='card';void c.offsetWidth;c.className='card flip';c.innerHTML=`<div class="no">${times?t('ph')[r.phase-1]:t('mc')[cur.c]}</div><div class="bg wd">${esc(times?cur:cur.w)}</div>`};
  const cover=(a,b)=>{const c=$('#card');c.className='card back';c.innerHTML=`<div class="bg" style="font-size:36px">${a}</div><p>${b}</p>`};
  const end=()=>cardReview(r,g,log);
  const stop=()=>{stopClock();btns(true);setTimeout(()=>{if($('#card'))end()},1000)};
  const next=()=>{
    if(times){if(!q.length)return stop();cur=q[0]}else cur=takeMime(r.o.cat);
    face();
  };
  const pause=()=>{
    if(!on||!clk)return;
    clk.paused=!clk.paused;
    if(clk.paused)cover(t('paused'),t('resume'));else face();
    btns(clk.paused);
  };
  view(GINFO[r.game][0],`<div class="top"><button class="ic" data-a="quit" aria-label="←">←</button>${avatar(who)}<div class="bar"><i id="bar"></i></div><span class="bg clock" id="clk">${mmss(r.o.secs)}</span><button class="ic" data-a="pause" aria-label="${t('paused')}">II</button></div>
  <button class="card back" id="card" data-a="card"></button>
  ${times?`<button class="cta w" data-a="s:0" disabled>${t('skip')}</button>`:`<div class="two"><button class="cta w" data-a="s:0" disabled>${t('skip')}</button><button class="cta y" data-a="s:-1" disabled>${t('talk')}</button></div>`}<button class="cta g" data-a="s:1" disabled>${t('ok')}</button>`,{
    pause,
    card:()=>{
      if(on){if(clk&&clk.paused)pause();return}
      on=true;snd('flip');face();btns(false);startClock(r.o.secs,end,pause);
    },
    s:v=>{
      if(!on||!clk||clk.paused)return;
      v=+v;snd(v===1?'ok':v?'tabu':'paso');vib(v===1?40:v?[200,80,200]:20);zas(v===1?'¡ZAS!':v?'¡MOC!':'¡FIUU!');
      if(times){const w=q.shift();if(v===1)log.push({w,s:1});else q.push(w);return next()}
      const item={w:cur.w,s:v};log.push(item);
      if(v===-1)return stop();
      if(v===1&&solo){
        const back=freeze();
        modal(`<p class="bg" style="font-size:27px;text-align:center">${t('whoG')}</p>`,here().filter(p=>p.id!==who.id).map(p=>[esc(p.name),()=>{item.by=p.id;back();next()},'w']));
        return;
      }
      next();
    }
  },true);
  cover(t('flip'),t('flipT'));
}
function cardReview(r,g,log){
  const times=r.game==='times',sum=log.filter(x=>x.s===1).length,nx={'1':0,'0':1,'-1':1};
  view(GINFO[r.game][0],top_(t('review'),'quit',r.game)+`<p class="bg huge" style="font-size:62px;text-align:center;-webkit-text-stroke-width:9px">+${sum}</p><p class="tag">${log.length?t('fix'):t('none')}</p>
  <div class="list">${log.map((x,i)=>{const by=x.by&&db.prof.find(p=>p.id===x.by);return `<button class="ln" data-a="c:${i}"><span><b>${esc(x.w)}</b>${by&&x.s===1?`<br><small>+1 ${esc(by.name)}</small>`:''}</span><span class="bg" style="color:${x.s===1?'#15803d':x.s?'#b3121c':'#57506a'}">${t(x.s===1?'ok':x.s?'talk':'skip')}</span></button>`}).join('')}</div><div class="fill"></div><button class="cta g" data-a="go">${t('confirm')}</button>`,{
    c:i=>{log[i].s=nx[log[i].s];keep(()=>cardReview(r,g,log))},
    go:()=>{
      g.pts+=sum;
      const won=log.filter(x=>x.s===1);
      if(times){g.ph[r.phase-1]+=sum;const w=won.map(x=>x.w);r.deck=shuffle(r.deck.filter(x=>!w.includes(x)))}
      else won.forEach(x=>{const o=x.by&&r.G.find(z=>z.mem[0].id===x.by);if(o)o.pts++});
      cardTurn(r);
    }
  },true);
}
function cardEnd(r){
  const s=[...r.G].sort((a,b)=>b.pts-a.pts),prize=s.length===2?[3,1]:[3,2,1],res=[];
  const rows=cardRows(r).map((row,i)=>{
    const g=s[i],pos=s.findIndex(x=>x.pts===g.pts),pts=g.pts>0?prize[pos]||0:0;
    g.mem.forEach(p=>res.push({p,pts,win:pos===0&&g.pts>0}));
    return Object.assign(row,{val:`${g.pts}<small>+${pts}</small>`});
  });
  award(res);
  view('vio',`<h1 style="flex:none">${t('final')}</h1><div class="mid"><div class="hero">${pic(s[0].mem[0].ch)}</div></div>${bars(rows,true)}${endBtns()}`,{again:()=>conf(r.game)});
  snd(C[s[0].mem[0].ch].x);
}

/* ===== IMPOSTOR: ORDEN DE ASIENTO, RONDA EN UNA PANTALLA Y PUNTOS ===== */
function seated(){
  const s=Array.isArray(db.seat)?db.seat:[],ps=here();
  return s.length===ps.length&&ps.every(p=>s.includes(p.id))?s.map(i=>ps.find(p=>p.id===i)):null;
}
function seats(after){
  const ps=here();let ord=[];
  const draw=()=>view('vio',top_(t('seatH'),'bk')+`<p class="tag">${t('seatT')}</p><div class="two">${ps.map(p=>{const i=ord.indexOf(p.id);return `<button class="ch ${i>=0?'on':''}" style="background:${C[p.ch].c}" data-a="p:${p.id}">${pic(p.ch)}<span class="bg">${i>=0?(i+1)+'. ':''}${esc(p.name)}</span></button>`}).join('')}</div><div class="fill"></div><button class="cta g" data-a="ok" ${ord.length===ps.length?'':'disabled'}>${t('next')}</button>`,{
    bk:()=>conf('imp'),
    p:id=>{
      ord=ord.includes(id)?ord.filter(x=>x!==id):[...ord,id];
      if(ord.length===ps.length-1&&ord[ord.length-1]===id)ord.push(ps.find(p=>!ord.includes(p.id)).id);
      keep(draw);
    },
    ok:()=>{db.seat=ord;save();after()}
  });
  draw();
}
function impStart(o){
  const ps=seated();
  if(!ps)return seats(()=>impStart(o));
  const odd=o.mode==='odd';
  const bad=odd?Array(o.odd).fill('odd'):[...Array(o.mode==='white'?o.whi:0).fill('whi'),...Array(o.und).fill('und')];
  const roles=shuffle([...bad,...Array(ps.length-bad.length).fill('civ')]);
  const G={o,round:0,p:ps.map((p,i)=>({p,role:roles[i],out:false,word:'',held:0}))};
  if(odd){
    const c=takeGroup(),a=shuffle(c.a),z=shuffle(c.z);G.group=c.n;
    G.p.forEach(x=>{x.word=x.role==='odd'?z.pop():a.pop()});
  }else{
    const e=take('imp',o.dif);let a=e.w,b=e.x[0];if(rnd(2))[a,b]=[b,a];
    G.a=a;G.b=b;
    G.p.forEach(x=>{x.word=x.role==='civ'?a:x.role==='und'?b:''});
  }
  impDeal(G,0);
}
function impRound(G){
  G.round++;
  const al=G.p.filter(x=>!x.out),L=al.length;
  let ord;
  // Rondas 1 y 2: orden de la mesa y Mr. White no empieza. Desde la 3, al azar
  if(G.round>=3)ord=shuffle(al);
  else{
    const st=range(0,L-1).filter(i=>al[i].role!=='whi'),s=st[rnd(st.length)];
    ord=range(0,L-1).map(i=>al[(s+i)%L]);
  }
  view('vio',top_(`${t('round')} ${G.round}`,'quit','imp')+`<div class="mid" style="flex:none"><p class="tag">${t('first')}</p><div class="hero" style="width:170px">${pic(ord[0].p.ch)}</div><p class="bg huge" style="font-size:54px;-webkit-text-stroke-width:8px">${esc(ord[0].p.name)}</p></div>
  <div class="panel"><p>${t('cluesT')}</p><h2>${t('then')}</h2><div class="list">${ord.slice(1).map((x,i)=>`<div class="ln" style="padding:7px 12px"><span class="bg" style="font-size:22px">${i+2}. ${esc(x.p.name)}</span></div>`).join('')}</div></div><div class="fill"></div>
  <button class="cta" data-a="go">${t('debate')}</button>`,{go:()=>impVote(G)},true);
}
const whitePrize=G=>[5,4,3][Math.min(G.round,3)-1];
function impOut(G,x){
  x.out=true;
  G.p.forEach(y=>{if(!y.out&&y.role!=='civ')y.held++});
  const can=x.role==='whi',civil=x.role==='civ';
  snd(civil?'trom':'ok');vib(civil?[300,100,300]:60);
  view(civil?'red':'green',top_(t('g').imp[0],'quit','imp')+`<div class="mid"><p class="tag">${esc(x.p.name)} ${t('was')}</p><div class="hero sad">${pic(x.p.ch)}</div><p class="bg huge" style="font-size:60px;-webkit-text-stroke-width:9px">${t(x.role)}</p>${can?`<p class="panel">${t('guess')}<br><b>${t('prize')} ${whitePrize(G)} ${t('ptsS')}</b></p>`:''}</div>
  ${can?`<div class="two"><button class="cta w" data-a="go">${t('miss')}</button><button class="cta y" data-a="hit">${t('hit')}</button></div>`:`<button class="cta" data-a="go">${t('go')}</button>`}`,{
    hit:()=>impEnd(G,[x],t('winS'),'hit'),
    go:()=>{
      const al=G.p.filter(y=>!y.out),civ=al.filter(y=>y.role==='civ').length,bad=al.filter(y=>y.role!=='civ');
      if(!bad.length)impEnd(G,G.p.filter(y=>y.role==='civ'),t('winC'),'civ');
      else if(civ<=1)impEnd(G,bad,bad.length>1?t('winB'):t('winS'),'bad');
      else impRound(G);
    }
  },true);
}
function impEnd(G,win,msg,how){
  const res=G.p.map(x=>{
    if(x.role==='civ')return {p:x.p,pts:how==='civ'?2:0,win:how==='civ',why:''};
    if(how==='hit'&&x===win[0])return {p:x.p,pts:whitePrize(G),win:true,why:t('guessed')};
    const h=Math.min(2,x.held),white=x.role==='whi',ok=how==='bad'&&(!white||!x.out),b=ok?(white?3:2):0;
    return {p:x.p,pts:h+b,win:ok,why:[h?`${t('held')} ${h}`:'',b?`${t(white?'endb':'side')} ${b}`:''].filter(Boolean).join(' + ')};
  });
  award(res);
  const rows=G.p.map((x,i)=>({p:x.p,name:x.p.name,sub:[t(x.role),x.word,res[i].why].filter(Boolean).join(' · '),val:'+'+res[i].pts,o:res[i].pts})).sort((a,b)=>b.o-a.o);
  const info=G.group?`<p>${t('group')}: <b>${esc(G.group)}</b></p>`:`<p>${t('word')}: <b>${esc(G.a)}</b></p>${G.p.some(x=>x.role==='und')?`<p>${t('word2')}: <b>${esc(G.b)}</b></p>`:''}`;
  view('home',`<p class="bg huge" style="font-size:44px;text-align:center;-webkit-text-stroke-width:8px">${msg}</p><div class="mid"><div class="hero" style="width:170px">${pic(win[0].p.ch)}</div><div class="panel">${info}</div></div>${bars(rows)}${endBtns()}`,{again:()=>conf('imp')});
  snd(C[win[0].p.ch].x);
}

/* ===== EL ESPÍA ===== */
function spyStart(o){
  const all=auds().flatMap(a=>cut(SITIOS[db.lang][a])).map(x=>{const p=x.split('|');return {w:p[0],r:p[1].split(',')}});
  const site=pick('site',all,1)[0],ps=here(),bad=shuffle(range(0,ps.length-1)).slice(0,o.spies);
  let roles=[];while(roles.length<ps.length)roles=roles.concat(shuffle(site.r));
  const G={o,site:site.w,left:o.mins*60,first:ps[rnd(ps.length)],
    list:[site.w,...shuffle(all.map(x=>x.w).filter(w=>w!==site.w)).slice(0,19)].sort((a,b)=>a.localeCompare(b)),
    p:ps.map((p,i)=>({p,spy:bad.includes(i),out:false,role:roles[i]}))};
  spyDeal(G,0);
}
function spyDeal(G,i){
  if(i>=G.p.length)return spyPlay(G);
  const x=G.p[i];
  const face=x.spy?`<span class="bg">${t('uSpy')}</span><span>${t('uSpyT')}</span>`:`<span>${t('place')}</span><span class="bg wd">${esc(G.site)}</span>${G.o.role?`<span class="no">${t('role')}: ${esc(x.role)}</span>`:''}`;
  view('teal',top_(t('g').spy[0],'quit','spy')+`<div class="mid"><p class="tag">${t('pass')}</p><div class="hero" style="width:130px">${pic(x.p.ch)}</div><p class="bg huge" style="font-size:46px;-webkit-text-stroke-width:8px">${esc(x.p.name)}</p><div class="hold" id="hold"><span class="bg">${t('hold')}</span></div><p><b>${t('holdT')}</b></p></div>
  <button class="cta g" id="nx" data-a="n" disabled>${t('next')}</button>`,{n:()=>spyDeal(G,i+1)},true);
  const h=$('#hold'),back=h.innerHTML;
  h.addEventListener('pointerdown',e=>{e.preventDefault();h.classList.add('open');h.innerHTML=face;$('#nx').disabled=false});
  ['pointerup','pointercancel','pointerleave'].forEach(k=>h.addEventListener(k,()=>{h.classList.remove('open');h.innerHTML=back}));
  h.addEventListener('contextmenu',e=>e.preventDefault());
}
function spyPlay(G){
  const store=()=>{if(clk)G.left=Math.max(1,Math.ceil(clk.left/1000))};
  const pause=()=>{if(!clk)return;clk.paused=!clk.paused;$('#pz').textContent=clk.paused?t('resume'):'II'};
  view('teal',top_(t('g').spy[0],'quit','spy')+`<div class="mid" style="flex:none"><p class="bg clock" id="clk" style="font-size:84px"></p><button class="cta w s" id="pz" data-a="pz" style="width:auto;min-width:90px">II</button><p class="tag">${t('ask1')}: ${esc(G.first.name)}</p></div>
  <div class="panel"><p>${t('askT')}</p></div><details class="panel" style="display:block"><summary class="bg" style="font-size:22px">${t('places')}</summary><p style="margin-top:8px">${G.list.map(esc).join(' · ')}</p></details><div class="fill"></div>
  <button class="cta" data-a="vote">${t('voteB')}</button><button class="cta y" data-a="risk">${t('riskB')}</button>`,{
    pz:pause,
    vote:()=>{store();spyVote(G,false)},
    risk:()=>{const back=freeze();modal(`<p class="bg" style="font-size:25px;text-align:center">${t('riskQ')}</p>`,[[t('no'),back,'g'],[t('yes'),()=>{store();spyRisk(G)},'w']])}
  },true);
  startClock(G.left,()=>{G.left=0;spyVote(G,true)});
}
const spyGrid=G=>`<div class="two">${G.p.map((x,i)=>x.out?'':`<button class="ch" style="background:${C[x.p.ch].c}" data-a="v:${i}">${pic(x.p.ch)}<span class="bg">${esc(x.p.name)}</span></button>`).join('')}</div>`;
function spyVote(G,last){
  view('teal',top_(t('vote'),'quit','spy')+spyGrid(G)+`<div class="fill"></div><button class="cta w" data-a="no">${t(last?'nodeal':'keepAsk')}</button>`,{
    no:()=>last?spyEnd(G,'free'):spyPlay(G),
    v:i=>{const x=G.p[i];modal(`<p class="bg" style="font-size:28px;text-align:center">${t('accuse')} ${esc(x.p.name)}?</p>`,[[t('yes'),()=>x.spy?spyCaught(G,x):spyEnd(G,'free')],[t('no'),null,'w']])}
  },true);
}
function spyCaught(G,x){
  x.out=true;
  if(!G.p.some(y=>y.spy&&!y.out))return spyEnd(G,'civ');
  snd('ok');
  view('green',top_(t('g').spy[0],'quit','spy')+`<div class="mid"><div class="hero sad">${pic(x.p.ch)}</div><p class="bg huge" style="font-size:52px;-webkit-text-stroke-width:9px">${t('spyC')}</p><p class="tag">${esc(x.p.name)}</p><p class="panel">${t('oneMore')}</p></div><button class="cta" data-a="go">${t('go')}</button>`,{go:()=>G.left>0?spyPlay(G):spyVote(G,true)},true);
}
function spyRisk(G){
  const al=G.p.filter(x=>x.spy&&!x.out);
  const guess=x=>view('teal',top_(t('riskP'),'quit','spy')+`<p class="tag">${t('spyR')}: ${esc(x.p.name)}</p><div class="list">${G.list.map((w,i)=>`<button class="ln" data-a="w:${i}"><b>${esc(w)}</b></button>`).join('')}</div>`,{
    w:i=>G.list[i]===G.site?spyEnd(G,'guess',x):spyCaught(G,x)
  },true);
  if(al.length===1)return guess(al[0]);
  view('teal',top_(t('riskW'),'quit','spy')+`<p class="err panel" id="er" aria-live="polite" style="display:none"></p>`+spyGrid(G),{
    v:i=>{const x=G.p[i];if(x.spy)guess(x);else{$('#er').style.display='block';$('#er').textContent=t('notspy')}}
  },true);
}
function spyEnd(G,how,x){
  const res=G.p.map(y=>{
    if(!y.spy)return {p:y.p,pts:how==='civ'?2:0,win:how==='civ'};
    const pts=how==='civ'||y.out?0:y===x?4:3;
    return {p:y.p,pts,win:pts>0};
  });
  award(res);
  const star=how==='civ'?G.p.find(y=>!y.spy):x||G.p.find(y=>y.spy&&!y.out);
  const rows=G.p.map((y,i)=>({p:y.p,name:y.p.name,sub:y.spy?t('spyR'):G.o.role?y.role:t('innoc'),val:'+'+res[i].pts,o:res[i].pts})).sort((a,b)=>b.o-a.o);
  view('home',`<p class="bg huge" style="font-size:42px;text-align:center;-webkit-text-stroke-width:8px">${t(how==='civ'?'civWin':how==='guess'?'spyWinG':'spyWin')}</p><div class="mid"><div class="hero" style="width:170px">${pic(star.p.ch)}</div><div class="panel"><p>${t('placeWas')}: <b>${esc(G.site)}</b></p><p>${t('spyR')}: <b>${G.p.filter(y=>y.spy).map(y=>esc(y.p.name)).join(', ')}</b></p></div></div>${bars(rows)}${endBtns()}`,{again:()=>conf('spy')});
  snd(C[star.p.ch].x);
}
home();
