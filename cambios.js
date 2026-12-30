/* ===== 12 PERSONAJES NUEVOS (se añaden al final para no mover los que ya usáis) ===== */
C.push(
{n:'Paca la Lata',f:['Siempre va apretada','Va sempre stretta'],c:'#ffb3a7',x:'lata',d:`<rect x="22" y="32" width="76" height="92" rx="8" fill="#9fb3c8" ${K}/><ellipse cx="60" cy="32" rx="38" ry="11" fill="#d9e4ee" ${K}/><circle cx="60" cy="20" r="8" fill="none" ${K}/><rect x="22" y="96" width="76" height="18" fill="#f0353f" ${K}/>`+eye(46,60,11)+eye(74,60,11)+grin(72,16)},
{n:'Tortuga Ya Voy',f:['Llega tarde, pero llega','Arriva tardi, ma arriva'],c:'#ffe08a',x:'tortu',d:`<ellipse cx="60" cy="106" rx="50" ry="28" fill="#2f7d4f" ${K}/><path d="M30 104H90M46 86L40 122M74 86L80 122" ${K}/><ellipse cx="60" cy="54" rx="32" ry="38" fill="#8fd16a" ${K}/><path d="M29 34H91V46H29Z" fill="#ff8a1f" ${K}/><path d="M90 36L112 28L106 42L114 52L90 46Z" fill="#ff8a1f" ${K}/>`+eye(47,58)+eye(73,58)+grin(70,16)},
{n:'Aguacatín',f:['Nunca está en su punto','Non è mai maturo al punto giusto'],c:'#f5d0a9',x:'agua',d:`<path d="M60 8Q82 8 86 44Q106 64 100 92Q94 122 60 122Q26 122 20 92Q14 64 34 44Q38 8 60 8Z" fill="#3f7d2c" ${K}/><path d="M60 18Q76 18 78 48Q94 66 90 90Q84 112 60 112Q36 112 30 90Q26 66 42 48Q44 18 60 18Z" fill="#d8e88a" ${K}/><circle cx="60" cy="97" r="12" fill="#8a5a2b" ${K}/>`+eye(48,50)+eye(72,50)+grin(62,14)},
{n:'Reina Pataleta',f:['Si pierde, no vale','Se perde, non vale'],c:'#d9b8ff',x:'reina',d:torso('#8a3fd1')+`<path d="M20 94Q12 28 60 28Q108 28 100 94Z" fill="#7a3b1d" ${K}/><circle cx="60" cy="68" r="31" fill="#f3c39b" ${K}/><path d="M32 38L26 8L45 22L60 4L75 22L94 8L88 38Z" fill="#ffd21f" ${K}/><path d="M35 50L54 58M85 50L66 58" ${K}/>`+eye(47,67)+eye(73,67)+`<ellipse cx="60" cy="87" rx="11" ry="8" fill="#7a1230" ${K}/>`},
{n:'Fantasma Manolo',f:['Murió de aburrimiento','È morto di noia'],c:'#a9bcff',x:'fanta',d:`<path d="M22 122V56Q22 12 60 12Q98 12 98 56V122L85 110L73 122L60 110L47 122L35 110Z" fill="#fff" ${K}/>`+eye(47,50,11)+eye(73,50,11)+`<path d="M60 72Q48 62 32 78Q48 86 60 77Q72 86 88 78Q72 62 60 72Z" fill="#3a2a20" ${K}/><ellipse cx="60" cy="94" rx="7" ry="5" fill="#17121f"/>`},
{n:'Cabra Loca',f:['No atiende a razones','Non sente ragioni'],c:'#8fe3c4',x:'cabra',d:`<path d="M40 34Q20 26 26 4Q42 10 52 28ZM80 34Q100 26 94 4Q78 10 68 28Z" fill="#c9b28a" ${K}/><path d="M30 48L6 44L28 66ZM90 48L114 44L92 66Z" fill="#e6dccb" ${K}/><path d="M48 98L60 123L72 98Z" fill="#c9b28a" ${K}/><path d="M28 46Q30 24 60 24Q90 24 92 46L83 94Q60 112 37 94Z" fill="#f7f3ea" ${K}/>`+eye(46,54,13)+eye(76,54,8)+grin(76,15)},
{n:'Volcancio',f:['Está tranquilo... de momento','È tranquillo... per ora'],c:'#9ad8ff',x:'volcan',d:`<circle cx="46" cy="18" r="10" fill="#e6e3ee" ${K}/><circle cx="76" cy="20" r="9" fill="#e6e3ee" ${K}/><circle cx="61" cy="13" r="11" fill="#e6e3ee" ${K}/><path d="M8 124L40 34H80L112 124Z" fill="#8a4b3a" ${K}/><path d="M35 46L40 31Q50 37 60 30Q70 37 80 31L85 46L77 64L69 48L60 68L51 48L43 62Z" fill="#ff5a1f" ${K}/>`+eye(45,82)+eye(75,82)+grin(94,18)},
{n:'Marciana Puri',f:['Viene en son de fiesta','Viene in festa'],c:'#ffc2ea',x:'marte',d:torso('#e0457b')+`<path d="M42 32L30 10M78 32L90 10" ${K}/><circle cx="29" cy="9" r="6" fill="#ffd21f" ${K}/><circle cx="91" cy="9" r="6" fill="#ffd21f" ${K}/><ellipse cx="60" cy="60" rx="42" ry="35" fill="#7fe08a" ${K}/>`+eye(35,56,10)+eye(60,46,11)+eye(85,56,10)+grin(68,18)},
{n:'Kiki la Rana',f:['Salta a la mínima','Salta per un nonnulla'],c:'#ffd9a0',x:'rana',d:torso('#2f9e44')+`<circle cx="35" cy="30" r="18" fill="#5fcf5f" ${K}/><circle cx="85" cy="30" r="18" fill="#5fcf5f" ${K}/><ellipse cx="60" cy="66" rx="47" ry="34" fill="#5fcf5f" ${K}/>`+eye(35,28,11)+eye(85,28,11)+`<path d="M54 54H55M65 54H66" ${K}/>`+grin(64,30)},
{n:'Profe Bombilla',f:['Tiene ideas, casi todas malas','Ha idee, quasi tutte pessime'],c:'#a5b4fc',x:'bombi',d:`<rect x="40" y="92" width="40" height="28" rx="6" fill="#9fb3c8" ${K}/><path d="M40 102H80M40 111H80" ${K}/><path d="M38 92Q16 74 16 48Q16 8 60 8Q104 8 104 48Q104 74 82 92Z" fill="#fff3a0" ${K}/><path d="M30 28L50 34M90 28L70 34" ${K}/>`+eye(43,50,13)+eye(77,50,13)+`<path d="M56 50H64" ${K}/>`+grin(68,15)},
{n:'Eva Huevo',f:['Siempre acaba estrellada','Finisce sempre strapazzata'],c:'#8ce0e6',x:'huevo',d:`<path d="M60 10Q84 2 94 24Q118 36 106 62Q116 92 88 100Q74 122 52 110Q22 116 20 88Q4 66 18 46Q22 16 60 10Z" fill="#fff" ${K}/><circle cx="60" cy="60" r="33" fill="#ffb81f" ${K}/>`+eye(47,54)+eye(73,54)+grin(68,17)},
{n:'Mapache Ratero',f:['Tu cartera está bien, tranquilo','Il tuo portafoglio sta bene, tranquillo'],c:'#c4e86b',x:'mapa',d:torso('#5b6070')+`<path d="M26 42L22 12L50 26ZM94 42L98 12L70 26Z" fill="#7d8290" ${K}/><ellipse cx="60" cy="60" rx="41" ry="37" fill="#b4b8c3" ${K}/><path d="M22 52Q42 38 60 54Q78 38 98 52Q96 74 76 71Q66 69 60 62Q54 69 44 71Q24 74 22 52Z" fill="#2d2940" ${K}/>`+eye(44,57,8)+eye(76,57,8)+`<ellipse cx="60" cy="72" rx="6" ry="4" fill="#17121f"/>`+grin(78,12)}
);
Object.assign(S,{
lata(){[1200,900,1500,1100].forEach((f,i)=>n('triangle',f,f*.7,i*.1,.12,.2))},
tortu(){[196,220,247,262].forEach((f,i)=>n('triangle',f,f,i*.24,.22,.24))},
agua(){n('sine',300,120,0,.2,.25);n('sine',500,200,.24,.2,.25);n('square',784,784,.5,.25,.08)},
reina(){n('sawtooth',700,1300,0,.35,.11,40,12);n('sawtooth',1300,600,.36,.5,.11,60,14)},
fanta(){n('sine',400,800,0,.6,.2,30,6);n('sine',800,300,.6,.7,.2,30,6)},
cabra(){n('sawtooth',430,400,0,.75,.13,60,13);n('sawtooth',460,380,.85,.45,.13,60,15)},
volcan(){n('sawtooth',50,95,0,.7,.2,16,24);n('sawtooth',120,900,.7,.25,.14);n('square',90,40,.95,.5,.14)},
marte(){for(let i=0;i<6;i++)n('sine',i%2?1500:900,i%2?900:1500,i*.12,.11,.17)},
rana(){[0,.28,.56].forEach(s=>n('sawtooth',160,240,s,.2,.17,45,38))},
bombi(){[523,659,784].forEach((f,i)=>n('triangle',f,f,i*.09,.09,.2));n('sine',1568,1568,.3,.7,.18)},
huevo(){n('square',420,900,0,.09,.09);n('square',420,900,.14,.09,.09);n('square',420,900,.28,.09,.09);n('sawtooth',600,1000,.42,.3,.11,40,25)},
mapa(){[330,311,294,277].forEach((f,i)=>n('triangle',f,f,i*.16,.1,.22));n('sine',500,1700,.72,.18,.2)}
});
// Vuelve a leer los datos guardados ahora que existen los 24 personajes
try{db=clean(JSON.parse(localStorage.getItem('sobremesa2')||'{}'))}catch(e){}

/* ===== TEXTOS NUEVOS ===== */
Object.assign(T.es,{usedby:'Lo usa',tableT:'Toca a los jugadores en el orden en que estáis sentados (de 3 a 12).',need:'Hacen falta entre 3 y 12 jugadores.',min4:'Para jugar a Tabú hacen falta al menos 4 personas.',change:'Cambiar jugadores',rand:'Al azar',byhand:'Elegir a mano',teamsT:'Toca un equipo para activarlo y luego a sus jugadores. Toca a alguien de un equipo para sacarlo.',nofree:'Sin equipo',team2:'Todos deben tener equipo, y cada equipo al menos 2 jugadores.',odd:'Intruso',oddT:'Todos tenéis palabras de un mismo grupo, menos el intruso. ¿Eres tú?',group:'El grupo era',order:'Orden de la ronda',nextp:'Siguiente',skipd:'Ir al debate',winB:'¡Ganan los intrusos!'});
Object.assign(T.it,{usedby:'Lo usa',tableT:'Tocca i giocatori nell\'ordine in cui siete seduti (da 3 a 12).',need:'Servono da 3 a 12 giocatori.',min4:'Per giocare a Tabù servono almeno 4 persone.',change:'Cambia giocatori',rand:'A caso',byhand:'Scegli a mano',teamsT:'Tocca una squadra per attivarla e poi i suoi giocatori. Tocca chi è già in squadra per toglierlo.',nofree:'Senza squadra',team2:'Tutti devono avere una squadra, e ogni squadra almeno 2 giocatori.',odd:'Intruso',oddT:'Avete tutti parole dello stesso gruppo, tranne l\'intruso. Sei tu?',group:'Il gruppo era',order:'Ordine del giro',nextp:'Avanti',skipd:'Vai alla discussione',winB:'Vincono gli intrusi!'});
Object.assign(T.es.o,{rounds:'Turnos por equipo',odd:'Intrusos'});
Object.assign(T.it.o,{rounds:'Turni per squadra',odd:'Intrusi'});
T.es.m.odd='El intruso';T.it.m.odd='L\'intruso';
T.es.g.tabu[1]='Explica sin decir lo prohibido. Mínimo 4';
T.it.g.tabu[1]='Spiega senza dire le parole vietate. Minimo 4';
T.es.r.tabu=`<p><b>Objetivo.</b> Que tu equipo adivine la palabra grande sin decirla ni usar ninguna prohibida.</p><ol><li>Gira la carta. El reloj empieza solo.</li><li>Da pistas hablando. No valen palabras de la misma familia, traducciones ni gestos.</li><li>Adivina solo tu equipo. Los rivales vigilan.</li><li>Si dices una prohibida, se acaba tu turno.</li></ol><p><b>Puntos.</b> Solo suman los aciertos: 1 cada uno. Pasar no resta.</p><p><b>Ejemplo.</b> Para «Playa» no puedes decir arena ni mar. Prueba con «donde plantas la sombrilla».</p>`;
T.it.r.tabu=`<p><b>Obiettivo.</b> Far indovinare alla tua squadra la parola grande senza dirla e senza usare quelle vietate.</p><ol><li>Gira la carta. Il tempo parte da solo.</li><li>Dai indizi a voce. Non valgono parole della stessa famiglia, traduzioni o gesti.</li><li>Indovina solo la tua squadra. Gli avversari controllano.</li><li>Se dici una parola vietata, il tuo turno finisce.</li></ol><p><b>Punti.</b> Contano solo le risposte giuste: 1 ciascuna. Passare non toglie punti.</p><p><b>Esempio.</b> Per «Spiaggia» non puoi dire sabbia né mare. Prova con «dove pianti l'ombrellone».</p>`;
T.es.r.imp=`<p><b>Objetivo.</b> Descubrir quién no encaja o, si eres tú, que no te pillen.</p><ol><li>Cada uno mira su carta en secreto.</li><li>Seguid el orden de la pantalla. Cada uno dice una sola palabra relacionada con la suya.</li><li>Debatid y eliminad a alguien. Se repite hasta que un bando gane.</li></ol><p><b>El intruso.</b> Todos tienen palabras distintas de un mismo grupo, menos el intruso. Nadie sabe cuál es el grupo. Ejemplo: todos tienen dinosaurios y uno, un cocodrilo.</p><p><b>Palabra parecida.</b> Todos tienen la misma palabra, menos el infiltrado, que tiene una parecida y no lo sabe. Ejemplo: café y té.</p><p><b>Mr. White.</b> Uno no tiene palabra y lo sabe. Puede haber también infiltrados. Nunca empieza la ronda y, si lo eliminan, gana si acierta la palabra.</p><p><b>Final.</b> Gana el grupo si elimina a todos los que no encajan. Ganan ellos si queda un solo inocente.</p><p><b>Puntos.</b> 2 para cada inocente si gana el grupo; 3 para cada intruso ganador.</p>`;
T.it.r.imp=`<p><b>Obiettivo.</b> Scoprire chi non c'entra o, se sei tu, non farti scoprire.</p><ol><li>Ognuno guarda la sua carta in segreto.</li><li>Seguite l'ordine sullo schermo. Ognuno dice una sola parola legata alla propria.</li><li>Discutete ed eliminate qualcuno. Si ripete finché una parte vince.</li></ol><p><b>L'intruso.</b> Tutti hanno parole diverse dello stesso gruppo, tranne l'intruso. Nessuno sa qual è il gruppo. Esempio: tutti hanno dinosauri e uno ha un coccodrillo.</p><p><b>Parola simile.</b> Tutti hanno la stessa parola, tranne l'infiltrato, che ne ha una simile e non lo sa. Esempio: caffè e tè.</p><p><b>Mr. White.</b> Uno non ha parola e lo sa. Possono esserci anche infiltrati. Non inizia mai il giro e, se viene eliminato, vince se indovina la parola.</p><p><b>Finale.</b> Vince il gruppo se elimina tutti quelli che non c'entrano. Vincono loro se resta un solo innocente.</p><p><b>Punti.</b> 2 a ogni innocente se vince il gruppo; 3 a ogni intruso vincitore.</p>`;

/* ===== GRUPOS BÁSICOS PARA "EL INTRUSO" (el resto está en grupos.js) =====
   Una línea por grupo: nombre | palabras del grupo (mínimo 11) | posibles intrusos */
const CATS={
es:{
kids:`Dinosaurios|Tiranosaurio,Triceratops,Velociraptor,Diplodocus,Estegosaurio,Braquiosaurio,Iguanodon,Espinosaurio,Alosaurio,Anquilosaurio,Brontosaurio|Cocodrilo,Rinoceronte,Elefante,Iguana
Animales del mar|Delfín,Tiburón,Ballena,Pulpo,Medusa,Calamar,Sardina,Atún,Caballito de mar,Estrella de mar,Langosta,Orca|Rana,Pato,Hipopótamo,Castor
Cosas que vuelan|Avión,Helicóptero,Mariposa,Águila,Cometa,Murciélago,Mosquito,Dron,Abeja,Paloma,Cohete,Globo aerostático|Avestruz,Pingüino,Submarino,Canguro
Frutas|Manzana,Pera,Plátano,Fresa,Sandía,Melón,Uva,Naranja,Piña,Cereza,Kiwi,Mango|Zanahoria,Lechuga,Patata,Cebolla
El colegio|Lápiz,Goma,Estuche,Pizarra,Mochila,Regla,Cuaderno,Recreo,Profesora,Deberes,Tiza,Pupitre|Almohada,Sartén,Sombrilla,Volante
Cosas frías|Helado,Nieve,Hielo,Nevera,Polo Norte,Iglú,Invierno,Granizado,Congelador,Muñeco de nieve,Iceberg|Sopa,Desierto,Chimenea,Volcán`,
gen:`Nombres masculinos|Antonio,Carlos,Javier,Miguel,Pablo,Sergio,David,Jorge,Luis,Álvaro,Marcos,Andrés|Lucía,Carmen,Marta,Elena
Instrumentos de cuerda|Guitarra,Violín,Arpa,Violonchelo,Contrabajo,Ukelele,Banjo,Laúd,Bandurria,Viola,Mandolina|Flauta,Trompeta,Tambor,Saxofón
Capitales de país|Madrid,París,Roma,Lisboa,Berlín,Londres,Atenas,Viena,Tokio,Buenos Aires,El Cairo,Praga|Nueva York,Sídney,Barcelona,Estambul
Deportes con pelota|Fútbol,Tenis,Baloncesto,Golf,Voleibol,Rugby,Béisbol,Balonmano,Pádel,Waterpolo,Ping-pong,Squash|Natación,Esgrima,Judo,Ciclismo
La playa|Arena,Sombrilla,Toalla,Crema solar,Chanclas,Bañador,Olas,Castillo de arena,Chiringuito,Gaviota,Socorrista,Conchas|Esquís,Paraguas,Bufanda,Ascensor
La cocina|Sartén,Horno,Nevera,Cuchillo,Delantal,Batidora,Cazo,Fregadero,Microondas,Colador,Cafetera,Tabla de cortar|Martillo,Almohada,Champú,Volante
Países de Europa|España,Francia,Italia,Portugal,Alemania,Grecia,Suecia,Noruega,Polonia,Irlanda,Bélgica,Austria|Marruecos,México,Japón,Argentina
Quesos|Manchego,Brie,Mozzarella,Parmesano,Gouda,Roquefort,Camembert,Cheddar,Feta,Emmental,Cabrales,Burrata|Chorizo,Hummus,Mantequilla,Tofu
Superhéroes|Batman,Superman,Spider-Man,Hulk,Iron Man,Thor,Wonder Woman,Aquaman,Flash,Capitán América,Lobezno,Pantera Negra|Joker,Darth Vader,Shrek,Harry Potter
Cosas redondas|Pelota,Luna,Moneda,Pizza,Rueda,Naranja,Botón,CD,Anillo,Donut,Canica|Libro,Puerta,Televisor,Dado
Marcas de coches|Seat,Renault,Toyota,BMW,Audi,Ford,Volvo,Fiat,Ferrari,Kia,Peugeot,Opel|Adidas,Nokia,IKEA,Rolex
Pintores|Picasso,Dalí,Velázquez,Goya,Van Gogh,Monet,Miró,Frida Kahlo,Rembrandt,Botticelli,El Greco,Sorolla|Mozart,Cervantes,Gaudí,Einstein`,
adult:`Bebidas con alcohol|Cerveza,Vino,Ron,Ginebra,Vodka,Whisky,Tequila,Cava,Sangría,Mojito,Vermut,Sidra|Horchata,Limonada,Té helado,Café
La oficina|Reunión,Nómina,Jefe,Excel,Impresora,Correo,Café de máquina,Becario,Grapadora,PowerPoint,Fichar|Sombrilla,Biberón,Palomitas,Trineo
Una boda|Anillos,Barra libre,Vals,Tarta,Ramo,Damas de honor,Suegra,Luna de miel,Invitación,Arroz,Vestido blanco|Casco,Nómina,Pasamontañas,Radiografía
Series de televisión|Friends,Breaking Bad,Juego de tronos,Los Soprano,Perdidos,The Office,Narcos,Stranger Things,The Crown,Peaky Blinders,Sexo en Nueva York,House|Titanic,Gladiator,Matrix,Grease`,
cult:`Platos españoles|Paella,Gazpacho,Croquetas,Cocido,Fabada,Tortilla de patatas,Salmorejo,Patatas bravas,Pisto,Migas,Callos,Pulpo a la gallega|Sushi,Lasaña,Cuscús,Tacos`,
bcn:`Barrios y distritos de Barcelona|Gràcia,El Born,El Raval,Sants,Sarrià,Poblenou,La Barceloneta,Les Corts,Horta,Sant Andreu,Poble-sec,El Guinardó|Malasaña,Triana,Sitges,Ruzafa
Comida catalana|Escudella,Calçots,Pan con tomate,Butifarra,Crema catalana,Escalivada,Fuet,Panellets,Coca de Sant Joan,Esqueixada,Mel i mató|Gazpacho,Fabada,Croissant,Pulpo a la gallega`},
it:{
kids:`Dinosauri|Tirannosauro,Triceratopo,Velociraptor,Diplodoco,Stegosauro,Brachiosauro,Iguanodonte,Spinosauro,Allosauro,Anchilosauro,Brontosauro|Coccodrillo,Rinoceronte,Elefante,Iguana
Animali del mare|Delfino,Squalo,Balena,Polpo,Medusa,Calamaro,Sardina,Tonno,Cavalluccio marino,Stella marina,Aragosta,Orca|Rana,Papera,Ippopotamo,Castoro
Cose che volano|Aereo,Elicottero,Farfalla,Aquila,Aquilone,Pipistrello,Zanzara,Drone,Ape,Piccione,Razzo,Mongolfiera|Struzzo,Pinguino,Sottomarino,Canguro
Frutta|Mela,Pera,Banana,Fragola,Anguria,Melone,Uva,Arancia,Ananas,Ciliegia,Kiwi,Mango|Carota,Lattuga,Patata,Cipolla`,
gen:`Nomi maschili|Marco,Giovanni,Francesco,Alessandro,Matteo,Lorenzo,Davide,Giuseppe,Antonio,Stefano,Paolo,Riccardo|Giulia,Chiara,Francesca,Elena
Strumenti a corda|Chitarra,Violino,Arpa,Violoncello,Contrabbasso,Ukulele,Banjo,Liuto,Viola,Mandolino,Cetra|Flauto,Tromba,Tamburo,Sassofono
Capitali|Roma,Parigi,Madrid,Lisbona,Berlino,Londra,Atene,Vienna,Tokyo,Buenos Aires,Il Cairo,Praga|New York,Sydney,Milano,Istanbul
Sport con la palla|Calcio,Tennis,Pallacanestro,Golf,Pallavolo,Rugby,Baseball,Pallamano,Padel,Pallanuoto,Ping-pong,Squash|Nuoto,Scherma,Judo,Ciclismo
La spiaggia|Sabbia,Ombrellone,Asciugamano,Crema solare,Infradito,Costume,Onde,Castello di sabbia,Lettino,Gabbiano,Bagnino,Conchiglie|Sci,Ombrello,Sciarpa,Ascensore
Tipi di pasta|Spaghetti,Penne,Fusilli,Rigatoni,Farfalle,Orecchiette,Tagliatelle,Linguine,Bucatini,Paccheri,Trofie,Maccheroni|Risotto,Polenta,Focaccia,Cuscus
Formaggi|Mozzarella,Parmigiano,Gorgonzola,Pecorino,Brie,Gouda,Feta,Provolone,Burrata,Taleggio,Emmental,Asiago|Prosciutto,Hummus,Burro,Tofu
Cose rotonde|Palla,Luna,Moneta,Pizza,Ruota,Arancia,Bottone,CD,Anello,Ciambella,Biglia|Libro,Porta,Televisore,Dado`,
adult:`Bevande alcoliche|Birra,Vino,Rum,Gin,Vodka,Whisky,Tequila,Prosecco,Sangria,Mojito,Spritz,Grappa|Orzata,Limonata,Tè freddo,Caffè
L'ufficio|Riunione,Busta paga,Capo,Excel,Stampante,Email,Macchinetta del caffè,Stagista,Pinzatrice,PowerPoint,Straordinari|Ombrellone,Biberon,Popcorn,Slitta`,
cult:`Città italiane|Milano,Napoli,Torino,Firenze,Venezia,Bologna,Palermo,Genova,Verona,Bari,Pisa,Siena|Nizza,Lugano,Barcellona,Malta`,
bcn:`Luoghi di Barcellona|Sagrada Familia,Las Ramblas,Park Güell,Camp Nou,Barceloneta,Tibidabo,Montjuïc,La Boqueria,La Pedrera,Casa Batlló,Gràcia|Colosseo,Prado,Tour Eiffel,Alhambra`}
};
function takeGroup(){
  const ks=db.pub==='kids'?['kids']:[...(db.pub==='adult'?['gen','adult']:['kids','gen']),...db.packs];
  const all=ks.flatMap(k=>(CATS[db.lang][k]||'').split('\n')).map(x=>x.trim()).filter(Boolean).map(x=>{const p=x.split('|');return {n:p[0],a:p[1].split(','),z:p[2].split(',')}});
  const key='cat'+db.lang;let used=Array.isArray(db.used[key])?db.used[key]:[];
  let free=all.filter(c=>!used.includes(c.n));
  if(!free.length){used=[];free=all}
  const c=free[rnd(free.length)];used.push(c.n);db.used[key]=used;save();
  return c;
}

/* ===== JUGADORES: 24 PERSONAJES Y SE PUEDEN REPETIR ===== */
function editor(id,back){
  const p=db.prof.find(x=>x.id===id);
  const owner=i=>db.prof.filter(x=>x!==p&&x.ch===i).map(x=>x.name).join(', ');
  const free=range(0,C.length-1).filter(i=>!owner(i));
  let ch=p?p.ch:(free.length?free[0]:0);
  view('blue',top_(p?esc(p.name):t('newp'),'bk')+`<div class="panel"><label>${t('name')}<input id="nm" maxlength="14" autocomplete="off" value="${p?esc(p.name):''}"></label><p class="err" id="er" aria-live="polite"></p></div>
  <h2>${t('pick')}</h2><div class="two">${C.map((c,i)=>`<button class="ch ${i===ch?'on':''}" style="background:${c.c}" data-a="c:${i}">${pic(i)}<span class="bg">${c.n}</span><small>${c.f[db.lang==='es'?0:1]}</small>${owner(i)?`<small class="no" style="padding:3px 10px;margin:4px 0 0">${t('usedby')} ${esc(owner(i))}</small>`:''}</button>`).join('')}</div>
  <div style="position:sticky;bottom:10px;z-index:2" class="two">${p?`<button class="cta w s" data-a="del">${t('del')}</button>`:`<button class="cta w s" data-a="bk">${t('cancel')}</button>`}<button class="cta g s" data-a="ok">${t('save')}</button></div>`,{
    bk:back,
    c:i=>{ch=+i;$$('.ch').forEach((b,j)=>b.classList.toggle('on',j===ch));snd(C[ch].x)},
    ok:()=>{
      const name=$('#nm').value.trim();
      if(!name){$('#er').textContent=t('needname');$('#nm').focus();return}
      if(p){p.name=name;p.ch=ch}
      else{const nid='p'+Date.now().toString(36)+rnd(999);db.prof.push({id:nid,name,ch,night:0,pts:0,games:0,wins:0});if(db.here.length<12)db.here.push(nid)}
      save();back();
    },
    del:()=>modal(`<p class="bg" style="font-size:25px;text-align:center">${t('delq')}</p>`,[[t('cancel'),null,'w'],[t('del'),()=>{db.prof=db.prof.filter(x=>x!==p);db.here=db.here.filter(x=>x!==id);save();back()}]])
  });
}

/* ===== MESA HASTA 12, POR ORDEN DE ASIENTO ===== */
function mesa(){
  view('blue',top_(t('table'),'home')+`<p class="tag">${t('tableT')}</p>
  <div class="two">${db.prof.map(p=>{const i=db.here.indexOf(p.id);return `<button class="ch ${i>=0?'on':'off'}" style="background:${C[p.ch].c}" data-a="tg:${p.id}">${pic(p.ch)}<span class="bg">${i>=0?(i+1)+'. ':''}${esc(p.name)}</span></button>`}).join('')}</div>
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

/* ===== CONFIGURACIÓN ===== */
const splitTeams=(k,f)=>range(0,f-1).map(i=>Math.floor(k/f)+(i<k%f?1:0));
function options(g){
  const k=here().length,s=db.opt[g]||{},o={},L=[];
  const add=(key,vals,def)=>{o[key]=vals.includes(s[key])?s[key]:def;L.push([key,vals])};
  if(g==='tabu'){
    add('fmt',range(2,Math.floor(k/2)),Math.max(2,Math.floor(k/3)));
    add('secs',[30,45,60,90],60);add('rounds',[1,2,3,4,5,6,8,10],3);add('dif',['easy','mix','hard'],'mix');
  }else{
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
  const k=here().length;
  if(g==='tabu'&&k<4)return view('red',top_(t('g').tabu[0],'games',g)+`<div class="mid"><p class="panel bg" style="font-size:26px">${t('min4')}</p></div><button class="cta g" data-a="mesa">${t('change')}</button>`);
  const {o,L}=options(g),lab=(key,v)=>key==='fmt'?`${v} ${t('teams').toLowerCase()} (${splitTeams(k,v).join('+')})`:optLabel(key,v);
  view(g==='tabu'?'red':'vio',top_(t('g')[g][0],'games',g)+`<div class="panel">${L.map(([key,v])=>`<h2>${t('o')[key]}</h2>${chips('o:'+key,v,o[key],x=>lab(key,x))}`).join('')}</div><div class="fill"></div><button class="cta g" data-a="go">${t(g==='tabu'?'next':'start')}</button>`,{
    o:(key,v)=>{db.opt[g]=Object.assign({},db.opt[g],o,{[key]:isNaN(v)?v:+v});keep(()=>conf(g))},
    go:()=>g==='imp'?impStart(o):teams(o)
  });
}

/* ===== EQUIPOS ===== */
function teams(o){
  const size=splitTeams(here().length,o.fmt);let G,act;
  const random=()=>{const q=shuffle(here());G=size.map(k=>q.splice(0,k));act=0};
  const empty=()=>{G=size.map(()=>[]);act=0};
  const row=(p,a)=>`<button class="rw" data-a="${a}:${p.id}">${avatar(p)}<span class="bg" style="font-size:23px">${esc(p.name)}</span></button>`;
  const draw=()=>{
    const free=here().filter(p=>!G.some(m=>m.includes(p)));
    view('red',top_(t('teams'),'bk')+`<div class="two"><button class="cta y s" data-a="rand">${t('rand')}</button><button class="cta w s" data-a="hand">${t('byhand')}</button></div><p class="tag">${t('teamsT')}</p>
    ${free.length?`<div class="panel" style="background:#ffe9a3"><h2>${t('nofree')}</h2><div class="list">${free.map(p=>row(p,'put')).join('')}</div></div>`:''}
    ${G.map((m,i)=>`<div class="panel" ${i===act&&free.length?'style="outline:5px solid #ffd21f"':''}><button class="ln" data-a="act:${i}"><span class="bg" style="font-size:23px">${t('team')} ${i+1}</span><b>${m.length}/${size[i]}</b></button><div class="list">${m.map(p=>row(p,'out')).join('')}</div></div>`).join('')}
    <p class="err panel" id="er" aria-live="polite" style="display:none"></p><button class="cta g" data-a="go">${t('start')}</button>`,{
      bk:()=>conf('tabu'),
      rand:()=>{random();keep(draw)},hand:()=>{empty();keep(draw)},
      act:i=>{act=+i;keep(draw)},
      put:id=>{
        G[act].push(here().find(p=>p.id===id));
        if(G[act].length>=size[act]){const j=G.findIndex((m,i)=>m.length<size[i]);if(j>=0)act=j}
        keep(draw);
      },
      out:id=>{const i=G.findIndex(m=>m.some(p=>p.id===id));G[i]=G[i].filter(p=>p.id!==id);act=i;keep(draw)},
      go:()=>{
        if(free.length||G.some(m=>m.length<2)){$('#er').style.display='block';$('#er').textContent=t('team2')}
        else tabuStart(o,G.map((m,i)=>({name:t('team')+' '+(i+1),mem:m})));
      }
    });
  };
  random();draw();
}

/* ===== TABÚ: DECIR UNA PROHIBIDA ACABA EL TURNO ===== */
function tabuPlay(r,g,who){
  const log=[];let cur=take('tabu',r.o.dif),on=false;
  const btns=v=>$$('[data-a^="s:"]').forEach(b=>b.disabled=v);
  const face=()=>{const c=$('#card');c.className='card';void c.offsetWidth;c.className='card flip';c.innerHTML=`<div class="bg wd">${esc(cur.w)}</div><div class="no">${t('forb')}</div>${cur.x.map(x=>`<p>${esc(x)}</p>`).join('')}`};
  const cover=(a,b)=>{const c=$('#card');c.className='card back';c.innerHTML=`<div class="bg" style="font-size:36px">${a}</div><p>${b}</p>`};
  const pause=()=>{
    if(!on||!clk)return;
    clk.paused=!clk.paused;
    if(clk.paused)cover(t('paused'),t('resume'));else face();
    btns(clk.paused);
  };
  view('red',`<div class="top"><button class="ic" data-a="quit" aria-label="←">←</button>${avatar(who)}<div class="bar"><i id="bar"></i></div><span class="bg clock" id="clk">${mmss(r.o.secs)}</span><button class="ic" data-a="pause" aria-label="${t('paused')}">II</button></div>
  <button class="card back" id="card" data-a="card"></button>
  <div class="two"><button class="cta w" data-a="s:0" disabled>${t('skip')}</button><button class="cta y" data-a="s:-1" disabled>${t('taboo')}</button></div><button class="cta g" data-a="s:1" disabled>${t('ok')}</button>`,{
    pause,
    card:()=>{
      if(on){if(clk&&clk.paused)pause();return}
      on=true;snd('flip');face();btns(false);
      startClock(r.o.secs,()=>tabuReview(r,g,log),pause);
    },
    s:v=>{
      if(!on||!clk||clk.paused)return;
      v=+v;log.push({w:cur.w,s:v});
      snd(v===1?'ok':v?'tabu':'paso');vib(v===1?40:v?[200,80,200]:20);
      zas(v===1?'¡ZAS!':v?'¡MOC!':'¡FIUU!');
      if(v===-1){stopClock();btns(true);setTimeout(()=>{if($('#card'))tabuReview(r,g,log)},1100);return}
      cur=take('tabu',r.o.dif);face();
    }
  },true);
  cover(t('flip'),t('flipT'));
}
function tabuReview(r,g,log){
  const sum=log.filter(x=>x.s===1).length,nx={'1':0,'0':1,'-1':1};
  view('red',top_(t('review'),'quit','tabu')+`<p class="bg huge" style="font-size:62px;text-align:center;-webkit-text-stroke-width:9px">+${sum}</p><p class="tag">${log.length?t('fix'):t('none')}</p>
  <div class="list">${log.map((x,i)=>`<button class="ln" data-a="c:${i}"><b>${esc(x.w)}</b><span class="bg" style="color:${x.s===1?'#15803d':x.s?'#b3121c':'#57506a'}">${t(x.s===1?'ok':x.s?'taboo':'skip')}</span></button>`).join('')}</div><div class="fill"></div><button class="cta g" data-a="go">${t('confirm')}</button>`,{
    c:i=>{log[i].s=nx[log[i].s];keep(()=>tabuReview(r,g,log))},
    go:()=>{g.pts+=sum;tabuTurn(r)}
  },true);
}

/* ===== IMPOSTOR (el orden de las rondas está en grupos.js) ===== */
function impStart(o){
  const ps=here(),odd=o.mode==='odd';
  const bad=odd?Array(o.odd).fill('odd'):[...Array(o.mode==='white'?o.whi:0).fill('whi'),...Array(o.und).fill('und')];
  const roles=shuffle([...bad,...Array(ps.length-bad.length).fill('civ')]);
  const G={o,p:ps.map((p,i)=>({p,role:roles[i],out:false,word:''}))};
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
function impDeal(G,i){
  if(i>=G.p.length)return impRound(G);
  const {p,role,word}=G.p[i];
  const face=role==='whi'?`<span class="bg">${t('uWhite')}</span><span>${t('uWhiteT')}</span>`:
    `<span>${t('yourw')}</span><span class="bg wd">${esc(word)}</span>${G.o.mode==='odd'?`<span>${t('oddT')}</span>`:''}`;
  view('vio',top_(t('g').imp[0],'quit','imp')+`<div class="mid"><p class="tag">${t('pass')}</p><div class="hero" style="width:130px">${pic(p.ch)}</div><p class="bg huge" style="font-size:46px;-webkit-text-stroke-width:8px">${esc(p.name)}</p><div class="hold" id="hold"><span class="bg">${t('hold')}</span></div><p><b>${t('holdT')}</b></p></div>
  <button class="cta g" id="nx" data-a="n" disabled>${t('next')}</button>`,{n:()=>impDeal(G,i+1)},true);
  const h=$('#hold'),back=h.innerHTML;
  h.addEventListener('pointerdown',e=>{e.preventDefault();h.classList.add('open');h.innerHTML=face;$('#nx').disabled=false});
  ['pointerup','pointercancel','pointerleave'].forEach(k=>h.addEventListener(k,()=>{h.classList.remove('open');h.innerHTML=back}));
  h.addEventListener('contextmenu',e=>e.preventDefault());
}
function impEnd(G,win,msg){
  const res=G.p.map(x=>({p:x.p,win:win.includes(x),pts:win.includes(x)?(x.role==='civ'?2:3):0}));award(res);
  const rows=G.p.map((x,i)=>({p:x.p,name:x.p.name,sub:t(x.role)+(x.word?' · '+x.word:''),val:'+'+res[i].pts,o:res[i].pts})).sort((a,b)=>b.o-a.o);
  const info=G.group?`<p>${t('group')}: <b>${esc(G.group)}</b></p>`:`<p>${t('word')}: <b>${esc(G.a)}</b></p>${G.p.some(x=>x.role==='und')?`<p>${t('word2')}: <b>${esc(G.b)}</b></p>`:''}`;
  view('home',`<p class="bg huge" style="font-size:44px;text-align:center;-webkit-text-stroke-width:8px">${msg}</p><div class="mid"><div class="hero" style="width:170px">${pic(win[0].p.ch)}</div><div class="panel">${info}</div></div>${bars(rows)}${endBtns()}`,{again:()=>conf('imp')});
  snd(C[win[0].p.ch].x);
}
home();
