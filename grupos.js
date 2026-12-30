/* ===== MÁS GRUPOS PARA "EL INTRUSO" =====
   nombre | palabras del grupo (mínimo 11) | posibles intrusos */
const MAS={
es:{
kids:`Animales de granja|Vaca,Cerdo,Gallina,Oveja,Caballo,Burro,Cabra,Pato,Conejo,Gallo,Pavo|León,Delfín,Canguro,Pingüino
Animales salvajes de África|León,Elefante,Jirafa,Cebra,Hipopótamo,Rinoceronte,Guepardo,Hiena,Gorila,Leopardo,Avestruz|Canguro,Oso polar,Panda,Vaca
Insectos|Hormiga,Mosca,Mosquito,Abeja,Avispa,Mariposa,Escarabajo,Grillo,Saltamontes,Libélula,Mariquita,Cucaracha|Araña,Caracol,Lombriz,Ratón
Verduras y hortalizas|Zanahoria,Lechuga,Brócoli,Cebolla,Espinaca,Calabacín,Pepino,Berenjena,Pimiento,Coliflor,Alcachofa,Puerro|Fresa,Plátano,Sandía,Cereza
Personajes de cuento|Caperucita Roja,Cenicienta,Blancanieves,Pinocho,Peter Pan,Pulgarcito,La Sirenita,Rapunzel,El Patito Feo,Hansel y Gretel,El Gato con Botas|Pikachu,Batman,Bob Esponja,Super Mario
Navidad|Árbol,Turrón,Belén,Villancico,Papá Noel,Estrella,Regalos,Reyes Magos,Guirnalda,Renos,Polvorón|Calabaza,Sombrilla,Hoguera,Paella
Una fiesta de cumpleaños|Tarta,Velas,Globos,Regalos,Invitados,Piñata,Confeti,Canción,Chuches,Invitación,Deseo|Examen,Semáforo,Casco,Termómetro
Ropa|Camisa,Pantalón,Falda,Jersey,Calcetines,Abrigo,Vestido,Camiseta,Sudadera,Pijama,Chaqueta|Reloj,Gafas,Mochila,Paraguas
Partes del cuerpo|Rodilla,Codo,Nariz,Oreja,Mano,Pie,Hombro,Tobillo,Barbilla,Espalda,Cuello|Guante,Zapato,Sombrero,Collar
El espacio|Luna,Marte,Cohete,Astronauta,Estrella,Saturno,Cometa,Galaxia,Telescopio,Meteorito,Satélite|Submarino,Volcán,Arcoíris,Avión
Halloween|Calabaza,Bruja,Fantasma,Murciélago,Telaraña,Esqueleto,Disfraz,Caramelos,Vampiro,Momia,Zombi|Reno,Huevo de Pascua,Sirena,Muñeco de nieve
Parque de atracciones|Montaña rusa,Noria,Tiovivo,Algodón de azúcar,Coches de choque,Tren de la bruja,Cola,Entradas,Palomitas,Casa del terror,Caída libre|Biblioteca,Ascensor,Tractor,Quirófano
Juguetes|Muñeca,Peonza,Peluche,Canicas,Cometa,Yoyó,Puzle,Balón,Patinete,Marioneta,Bloques de construcción|Martillo,Despertador,Plancha,Paraguas
Cosas con ruedas|Coche,Bicicleta,Patinete,Autobús,Camión,Carrito de la compra,Monopatín,Tractor,Maleta,Silla de oficina,Moto|Barco,Trineo,Submarino,Canoa
Cosas amarillas|Limón,Plátano,Pollito,Girasol,Maíz,Sol,Queso,Miel,Piolín,Mostaza,Taxi de Nueva York|Fresa,Rana,Berenjena,Ballena`,
gen:`Nombres femeninos|Lucía,Carmen,Marta,Elena,Laura,Paula,Cristina,Sara,Ana,Raquel,Beatriz,Silvia|Javier,Sergio,Pablo,Andrés
Instrumentos de viento|Flauta,Trompeta,Saxofón,Clarinete,Trombón,Tuba,Oboe,Gaita,Armónica,Fagot,Ocarina|Violín,Tambor,Piano,Guitarra
Países de América|México,Argentina,Brasil,Chile,Perú,Colombia,Canadá,Cuba,Uruguay,Ecuador,Bolivia,Panamá|Portugal,Filipinas,Marruecos,Angola
Países de Asia|Japón,China,India,Tailandia,Vietnam,Corea del Sur,Nepal,Indonesia,Mongolia,Camboya,Malasia|Egipto,Perú,Australia,Noruega
Países de África|Marruecos,Egipto,Kenia,Senegal,Nigeria,Etiopía,Sudáfrica,Túnez,Ghana,Tanzania,Camerún|Jamaica,Brasil,India,Haití
Ciudades españolas|Sevilla,Valencia,Bilbao,Zaragoza,Málaga,Granada,Salamanca,Toledo,Cádiz,Burgos,Murcia|Lisboa,Oporto,Nápoles,Marsella
Ciudades italianas|Roma,Milán,Nápoles,Florencia,Venecia,Turín,Bolonia,Palermo,Génova,Verona,Pisa|Niza,Atenas,Lisboa,Múnich
Ríos|Nilo,Amazonas,Danubio,Ebro,Tajo,Sena,Támesis,Misisipi,Ganges,Rin,Duero|Everest,Sáhara,Mediterráneo,Etna
Monumentos|Torre Eiffel,Coliseo,Estatua de la Libertad,Big Ben,Taj Mahal,Partenón,Alhambra,Sagrada Familia,Muralla China,Machu Picchu,Pirámides de Guiza|Gran Cañón,Everest,Cataratas del Niágara,Amazonas
Islas|Mallorca,Ibiza,Sicilia,Cuba,Cerdeña,Tenerife,Islandia,Madagascar,Creta,Menorca,Córcega|Florida,Mónaco,Portugal,Gibraltar
El hospital|Médico,Enfermera,Camilla,Quirófano,Ambulancia,Jeringuilla,Radiografía,Bata,Urgencias,Termómetro,Mascarilla|Pizarra,Extintor,Andén,Batuta
El baño|Ducha,Váter,Lavabo,Toalla,Champú,Cepillo de dientes,Espejo,Papel higiénico,Bañera,Gel,Esponja|Sartén,Grapadora,Rastrillo,Mando a distancia
Herramientas|Martillo,Destornillador,Alicates,Sierra,Taladro,Llave inglesa,Lima,Nivel,Metro,Cincel,Serrucho|Tenedor,Pincel,Peine,Raqueta
El aeropuerto|Maleta,Pasaporte,Control de seguridad,Puerta de embarque,Azafata,Piloto,Duty free,Facturación,Retraso,Tarjeta de embarque,Pista|Andén,Ancla,Peaje,Tienda de campaña
El gimnasio|Mancuernas,Cinta de correr,Entrenador,Sudor,Agujetas,Toalla,Vestuario,Bicicleta estática,Espejo,Cuota,Esterilla|Sofá,Corbata,Tarta,Violín
El cine|Palomitas,Butaca,Pantalla,Tráiler,Entrada,Director,Estreno,Oscuridad,Taquilla,Gafas 3D,Créditos|Piscina,Bisturí,Semáforo,Tractor
Ir de camping|Tienda de campaña,Saco de dormir,Linterna,Mosquitos,Hoguera,Cantimplora,Esterilla,Hornillo,Mochila,Botas,Navaja|Minibar,Ascensor,Corbata,Moqueta
Géneros musicales|Rock,Jazz,Reguetón,Pop,Flamenco,Salsa,Rap,Techno,Blues,Reggae,Ópera,Heavy metal|Yoga,Acuarela,Kárate,Ajedrez
Bailes|Salsa,Tango,Vals,Bachata,Flamenco,Swing,Merengue,Breakdance,Claqué,Samba,Chachachá|Kárate,Ajedrez,Yoga,Esgrima
Razas de perro|Labrador,Caniche,Pastor alemán,Chihuahua,Bulldog,Dálmata,Husky,Galgo,Beagle,Pug,Yorkshire|Siamés,Persa,Poni,Hámster
Flores|Rosa,Margarita,Tulipán,Girasol,Clavel,Orquídea,Lirio,Amapola,Violeta,Hortensia,Geranio|Pino,Helecho,Musgo,Roble
Árboles|Pino,Roble,Olivo,Haya,Encina,Sauce,Eucalipto,Cerezo,Abeto,Ciprés,Castaño|Tulipán,Romero,Cactus,Trébol
Especias|Canela,Pimienta,Comino,Azafrán,Cúrcuma,Nuez moscada,Clavo,Jengibre,Pimentón,Curry,Cardamomo|Harina,Arroz,Miel,Vinagre
Postres|Flan,Tiramisú,Natillas,Arroz con leche,Brownie,Helado,Tarta de queso,Mousse de chocolate,Crep,Profiteroles,Macedonia|Croqueta,Hummus,Gazpacho,Empanadilla
Pescados|Salmón,Atún,Merluza,Bacalao,Dorada,Lubina,Sardina,Trucha,Rape,Lenguado,Boquerón|Gamba,Calamar,Mejillón,Pollo
Marcas de ropa|Zara,Nike,Adidas,Levi's,Gucci,Lacoste,H&M,Mango,Puma,Prada,Uniqlo|Netflix,Pepsi,Samsung,Toyota
Empresas tecnológicas|Google,Apple,Microsoft,Samsung,Amazon,Netflix,Meta,Sony,Intel,IBM,Spotify|IKEA,Nestlé,Zara,Repsol
Aplicaciones del móvil|WhatsApp,Instagram,TikTok,Spotify,Google Maps,YouTube,Telegram,Uber,Wallapop,Tinder,Duolingo|Enciclopedia,Walkman,Máquina de escribir,Fax
Escritores|Cervantes,Shakespeare,García Márquez,Agatha Christie,Stephen King,Isabel Allende,Lorca,Tolkien,Jane Austen,Julio Verne,J. K. Rowling|Beethoven,Newton,Picasso,Spielberg
Científicos|Einstein,Newton,Marie Curie,Galileo,Darwin,Stephen Hawking,Tesla,Ramón y Cajal,Pasteur,Arquímedes,Copérnico|Mozart,Napoleón,Shakespeare,Velázquez
Compositores clásicos|Mozart,Beethoven,Bach,Vivaldi,Chopin,Verdi,Wagner,Chaikovski,Puccini,Schubert,Falla|Rembrandt,Elvis Presley,Galileo,Dante
Cosas que pican|Mosquito,Avispa,Ortiga,Medusa,Guindilla,Pulga,Abeja,Jersey de lana,Escorpión,Wasabi,Tabasco|Almohada,Mantequilla,Mariposa,Seda
Cosas que huelen mal|Basura,Calcetines sucios,Pescado podrido,Mofeta,Pedo,Alcantarilla,Huevo podrido,Queso azul,Estiércol,Aliento a ajo,Cenicero|Rosa,Vainilla,Jabón,Colonia
Cosas rojas|Tomate,Fresa,Sangre,Camión de bomberos,Rubí,Cereza,Pintalabios,Ferrari,Señal de stop,Nariz de payaso,Amapola|Limón,Pitufo,Brócoli,Carbón
Cosas que hacen ruido|Despertador,Taladro,Petardo,Sirena,Trueno,Aspiradora,Tambor,Moto,Claxon,Perro,Bebé|Almohada,Nube,Pez,Libro
Cosas que llevas en el bolso|Llaves,Cartera,Pañuelos,Pintalabios,Gafas de sol,Cargador,Monedas,Chicles,Bolígrafo,Auriculares,Crema de manos|Plancha,Almohada,Sartén,Lámpara
Emociones|Alegría,Tristeza,Miedo,Rabia,Vergüenza,Envidia,Asco,Sorpresa,Nostalgia,Celos,Culpa|Hambre,Inteligencia,Altura,Memoria
El tiempo|Lluvia,Nieve,Viento,Niebla,Granizo,Tormenta,Rayo,Huracán,Tornado,Helada,Trueno|Terremoto,Marea,Eclipse,Volcán
Deportes de agua|Natación,Surf,Vela,Piragüismo,Buceo,Waterpolo,Remo,Natación artística,Windsurf,Saltos de trampolín,Esquí acuático|Patinaje,Golf,Escalada,Esgrima
Equipos de fútbol|Barça,Real Madrid,Atlético,Betis,Sevilla,Juventus,Liverpool,Bayern,Milan,Valencia,Arsenal|Lakers,Ferrari,Chicago Bulls,All Blacks
Futbolistas|Messi,Cristiano Ronaldo,Pelé,Maradona,Iniesta,Xavi,Casillas,Zidane,Ronaldinho,Mbappé,Puyol|Rafa Nadal,Pau Gasol,Fernando Alonso,Tiger Woods
Dioses griegos|Zeus,Hades,Atenea,Poseidón,Afrodita,Apolo,Ares,Hermes,Artemisa,Dioniso,Hera|Thor,Osiris,Aquiles,Júpiter
Muebles|Sofá,Mesa,Silla,Armario,Estantería,Cama,Cómoda,Mesita de noche,Escritorio,Sillón,Taburete|Cortina,Enchufe,Ventana,Cuadro`,
adult:`Un día de resaca|Ibuprofeno,Dolor de cabeza,Agua,Arrepentimiento,Sofá,Gafas de sol,Pizza,Persiana bajada,Náuseas,Bebida isotónica,Promesas|Maratón,Diploma,Traje de gala,Excursión
Cócteles|Mojito,Margarita,Negroni,Cosmopolitan,Bloody Mary,Piña colada,Daiquiri,Manhattan,Caipiriña,Martini,Aperol Spritz|Rioja,Cortado,Horchata,Sidra
Una primera cita|Nervios,Restaurante,Perfume,Beso,Silencio incómodo,La cuenta,Vino,Perfil de Tinder,Mensaje al llegar,Mariposas,Flores|Hipoteca,Casco,Análisis de sangre,Junta de vecinos
La vivienda|Hipoteca,Notario,Fianza,Reforma,Inmobiliaria,Derrama,Escrituras,Comunidad,Alquiler,Aval,Mudanza|Biberón,Sombrilla,Micrófono,Raqueta
La publicidad|Briefing,Campaña,Spot,Audiencia,Anunciante,Eslogan,Valla,Cuña de radio,Target,Banner,Presupuesto|Bisturí,Cosecha,Andamio,Ancla
Tener un bebé|Pañal,Biberón,Chupete,Cuna,Carrito,Potito,Ojeras,Nana,Babero,Guardería,Toallitas|Casino,Corbata,Casco,Cenicero
La discoteca|DJ,Copas,Portero,Guardarropa,Baile,Luces,Cola del baño,Ligar,Altavoces,Taxi de vuelta,Reservado|Almohada,Tractor,Microscopio,Pizarra
Excusas para llegar tarde|Atasco,El metro,El despertador,Cita médica,El perro,Una avería,La lluvia,El niño,Las llaves,No había aparcamiento,Una huelga|Croqueta,Violín,Girasol,Diccionario
El casino|Ruleta,Póker,Blackjack,Tragaperras,Fichas,Crupier,Apuesta,Dados,Todo al rojo,Las Vegas,La banca|Ajedrez,Parchís,Sudoku,Dardos
Grupos de rock|Queen,The Beatles,Rolling Stones,AC/DC,U2,Metallica,Nirvana,Pink Floyd,Led Zeppelin,Aerosmith,Guns N' Roses|Spice Girls,ABBA,Daft Punk,Backstreet Boys`,
cult:`Cantantes y grupos españoles|Rosalía,Raphael,Julio Iglesias,Alejandro Sanz,Rocío Jurado,Joaquín Sabina,David Bisbal,Aitana,Nino Bravo,Camilo Sesto,Estopa|Shakira,Luis Miguel,Laura Pausini,Juanes
Tapas|Patatas bravas,Croquetas,Ensaladilla rusa,Calamares,Boquerones,Aceitunas,Gambas al ajillo,Tortilla,Jamón,Chopitos,Pimientos de Padrón|Nachos,Edamame,Fondue,Lasaña
Películas españolas|Volver,Ocho apellidos vascos,El laberinto del fauno,Torrente,Mar adentro,Campeones,REC,Los otros,Todo sobre mi madre,El orfanato,Abre los ojos|Amélie,Titanic,La vida es bella,Gladiator
Series españolas|La casa de papel,Aquí no hay quien viva,Los Serrano,Cuéntame,El ministerio del tiempo,Médico de familia,7 vidas,Élite,Aída,La que se avecina,Física o química|Friends,Peaky Blinders,The Crown,Los Simpson
Marcas nacidas en España|Zara,Mercadona,El Corte Inglés,Telefónica,Repsol,Seat,Cola Cao,Iberia,Mango,Correos,Chupa Chups|IKEA,Carrefour,Lidl,Nestlé
Fiestas españolas|San Fermín,Fallas,Feria de Abril,La Tomatina,Semana Santa,Carnaval de Cádiz,El Rocío,San Isidro,Moros y Cristianos,Reyes Magos,La Mercè|Oktoberfest,Acción de Gracias,4 de julio,San Patricio
Programas de televisión|Pasapalabra,Saber y ganar,Operación Triunfo,Gran Hermano,El Hormiguero,MasterChef,First Dates,La ruleta de la suerte,El Grand Prix,Supervivientes,La isla de las tentaciones|Juego de tronos,Titanic,Friends,Los Simpson
Embutidos y curados|Chorizo,Jamón,Salchichón,Lomo,Morcilla,Sobrasada,Fuet,Mortadela,Butifarra,Cecina,Longaniza|Manchego,Boquerón,Aceituna,Anchoa`,
bcn:`Paradas de metro de Barcelona|Sagrada Família,Diagonal,Passeig de Gràcia,Fontana,Urquinaona,Jaume I,Clot,Arc de Triomf,Universitat,Lesseps,Verdaguer|Atocha,Callao,Sol,Chueca
Ciudades y pueblos de Cataluña|Girona,Sitges,Figueres,Cadaqués,Vic,Reus,Tarragona,Lleida,Manresa,Terrassa,Blanes|Benidorm,Huesca,Andorra la Vella,Peñíscola
Tradiciones catalanas|Castellers,Sardana,Sant Jordi,Caga Tió,Caganer,Correfoc,Mona de Pascua,Castanyada,Gegants,Calçotada,La Diada|Sevillanas,Mascletà,Encierro,Chupinazo
Jugadores históricos del Barça|Messi,Puyol,Xavi,Iniesta,Cruyff,Ronaldinho,Piqué,Eto'o,Guardiola,Koeman,Busquets|Casillas,Raúl,Zidane,Fernando Torres`},
it:{
kids:`Animali della fattoria|Mucca,Maiale,Gallina,Pecora,Cavallo,Asino,Capra,Anatra,Coniglio,Gallo,Tacchino|Leone,Delfino,Canguro,Pinguino
Animali selvatici africani|Leone,Elefante,Giraffa,Zebra,Ippopotamo,Rinoceronte,Ghepardo,Iena,Gorilla,Leopardo,Struzzo|Canguro,Orso polare,Panda,Mucca
Insetti|Formica,Mosca,Zanzara,Ape,Vespa,Farfalla,Scarabeo,Grillo,Cavalletta,Libellula,Coccinella|Ragno,Lumaca,Lombrico,Topo
Verdure|Carota,Lattuga,Broccoli,Cipolla,Spinaci,Zucchina,Cetriolo,Melanzana,Peperone,Cavolfiore,Carciofo|Fragola,Banana,Anguria,Ciliegia
Personaggi delle fiabe|Cappuccetto Rosso,Cenerentola,Biancaneve,Pinocchio,Peter Pan,Pollicino,La Sirenetta,Raperonzolo,Il brutto anatroccolo,Hansel e Gretel,Il gatto con gli stivali|Pikachu,Batman,SpongeBob,Super Mario
Natale|Albero,Panettone,Presepe,Tombola,Babbo Natale,Stella,Regali,Renne,Ghirlanda,Pandoro,Torrone|Zucca,Ombrellone,Falò,Costume da bagno
Vestiti|Camicia,Pantaloni,Gonna,Maglione,Calzini,Cappotto,Vestito,Maglietta,Felpa,Pigiama,Giacca|Orologio,Occhiali,Zaino,Ombrello
Parti del corpo|Ginocchio,Gomito,Naso,Orecchio,Mano,Piede,Spalla,Caviglia,Mento,Schiena,Collo|Guanto,Scarpa,Cappello,Collana
Lo spazio|Luna,Marte,Razzo,Astronauta,Stella,Saturno,Cometa,Galassia,Telescopio,Meteorite,Satellite|Sottomarino,Vulcano,Arcobaleno,Aereo
Cose con le ruote|Macchina,Bicicletta,Monopattino,Autobus,Camion,Carrello della spesa,Skateboard,Trattore,Trolley,Sedia da ufficio,Moto|Barca,Slitta,Sottomarino,Canoa`,
gen:`Nomi femminili|Giulia,Chiara,Francesca,Elena,Laura,Sara,Martina,Valentina,Silvia,Paola,Alessia|Marco,Matteo,Lorenzo,Davide
Strumenti a fiato|Flauto,Tromba,Sassofono,Clarinetto,Trombone,Tuba,Oboe,Cornamusa,Armonica,Fagotto,Ocarina|Violino,Tamburo,Pianoforte,Chitarra
Paesi d'Europa|Italia,Francia,Spagna,Portogallo,Germania,Grecia,Svezia,Norvegia,Polonia,Irlanda,Belgio|Marocco,Messico,Giappone,Argentina
Paesi d'America|Messico,Argentina,Brasile,Cile,Perù,Colombia,Canada,Cuba,Uruguay,Ecuador,Bolivia|Portogallo,Filippine,Marocco,Angola
Paesi d'Asia|Giappone,Cina,India,Thailandia,Vietnam,Corea del Sud,Nepal,Indonesia,Mongolia,Cambogia,Malesia|Egitto,Perù,Australia,Norvegia
Fiumi|Nilo,Rio delle Amazzoni,Danubio,Po,Tevere,Arno,Senna,Tamigi,Mississippi,Gange,Reno|Everest,Sahara,Mediterraneo,Etna
Monumenti|Torre Eiffel,Colosseo,Statua della Libertà,Big Ben,Taj Mahal,Partenone,Alhambra,Sagrada Familia,Grande Muraglia,Machu Picchu,Torre di Pisa|Grand Canyon,Everest,Cascate del Niagara,Vesuvio
Isole|Sicilia,Sardegna,Capri,Ischia,Elba,Maiorca,Ibiza,Cuba,Islanda,Creta,Corsica|Florida,Monaco,Portogallo,Gibilterra
L'ospedale|Medico,Infermiera,Barella,Sala operatoria,Ambulanza,Siringa,Radiografia,Camice,Pronto soccorso,Termometro,Mascherina|Lavagna,Estintore,Binario,Bacchetta
Il bagno|Doccia,Water,Lavandino,Asciugamano,Shampoo,Spazzolino,Specchio,Carta igienica,Vasca,Bidet,Spugna|Padella,Pinzatrice,Rastrello,Telecomando
La cucina|Padella,Forno,Frigorifero,Coltello,Grembiule,Frullatore,Mestolo,Lavello,Microonde,Scolapasta,Moka|Martello,Cuscino,Shampoo,Volante
Attrezzi|Martello,Cacciavite,Pinza,Sega,Trapano,Chiave inglese,Lima,Livella,Metro,Scalpello,Tenaglia|Forchetta,Pennello da trucco,Pettine,Racchetta
L'aeroporto|Valigia,Passaporto,Controllo di sicurezza,Gate,Hostess,Pilota,Duty free,Check-in,Ritardo,Carta d'imbarco,Pista|Binario,Ancora,Casello,Tenda
Supereroi|Batman,Superman,Spider-Man,Hulk,Iron Man,Thor,Wonder Woman,Aquaman,Flash,Capitan America,Wolverine|Joker,Darth Vader,Shrek,Harry Potter
Marche di auto|Fiat,Ferrari,Lamborghini,Maserati,Alfa Romeo,Lancia,Renault,Toyota,BMW,Audi,Volvo|Adidas,Nokia,IKEA,Rolex
Pittori|Leonardo,Raffaello,Caravaggio,Botticelli,Picasso,Van Gogh,Monet,Dalí,Modigliani,Giotto,Tiziano|Mozart,Dante,Verdi,Einstein
Compositori|Verdi,Puccini,Rossini,Vivaldi,Mozart,Beethoven,Bach,Chopin,Wagner,Donizetti,Bellini|Caravaggio,Elvis Presley,Galileo,Dante
Dolci|Tiramisù,Panna cotta,Cannolo,Babà,Cassata,Gelato,Torta al cioccolato,Millefoglie,Crostata,Profiteroles,Pastiera|Arancino,Hummus,Focaccia,Supplì
Pesci|Salmone,Tonno,Merluzzo,Orata,Branzino,Sardina,Trota,Sogliola,Acciuga,Pesce spada,Rombo|Gambero,Calamaro,Cozza,Pollo
Cose rosse|Pomodoro,Fragola,Sangue,Camion dei pompieri,Rubino,Ciliegia,Rossetto,Ferrari,Segnale di stop,Naso da clown,Papavero|Limone,Puffo,Broccolo,Carbone
Squadre di calcio|Juventus,Inter,Milan,Roma,Napoli,Lazio,Fiorentina,Torino,Atalanta,Bologna,Barcellona|Lakers,Ferrari,Chicago Bulls,All Blacks
Emozioni|Gioia,Tristezza,Paura,Rabbia,Vergogna,Invidia,Disgusto,Sorpresa,Nostalgia,Gelosia,Colpa|Fame,Intelligenza,Altezza,Memoria`,
adult:`Il giorno dopo la sbornia|Ibuprofene,Mal di testa,Acqua,Pentimento,Divano,Occhiali da sole,Pizza,Tapparelle abbassate,Nausea,Caffè,Promesse|Maratona,Diploma,Abito da sera,Escursione
Cocktail|Mojito,Margarita,Negroni,Cosmopolitan,Bloody Mary,Piña colada,Daiquiri,Manhattan,Caipirinha,Martini,Spritz|Chianti,Cappuccino,Limonata,Birra
Primo appuntamento|Nervosismo,Ristorante,Profumo,Bacio,Silenzio imbarazzante,Il conto,Vino,Profilo Tinder,Messaggio dopo,Farfalle nello stomaco,Fiori|Mutuo,Casco,Analisi del sangue,Riunione di condominio
Un matrimonio|Fedi,Open bar,Valzer,Torta,Bouquet,Damigelle,Suocera,Luna di miele,Invito,Riso,Abito bianco|Casco,Busta paga,Passamontagna,Radiografia
Avere un neonato|Pannolino,Biberon,Ciuccio,Culla,Passeggino,Omogeneizzato,Occhiaie,Ninna nanna,Bavaglino,Asilo nido,Salviette|Casinò,Cravatta,Casco,Posacenere
La discoteca|DJ,Drink,Buttafuori,Guardaroba,Ballo,Luci,Coda in bagno,Rimorchiare,Casse,Taxi di ritorno,Privé|Cuscino,Trattore,Microscopio,Lavagna`,
cult:`Cantanti italiani|Vasco Rossi,Laura Pausini,Mina,Lucio Dalla,Lucio Battisti,Eros Ramazzotti,Ligabue,Jovanotti,Tiziano Ferro,Raffaella Carrà,Zucchero|Shakira,Julio Iglesias,Céline Dion,Elton John
Registi e attori italiani|Fellini,Benigni,Sophia Loren,Totò,Mastroianni,Alberto Sordi,Sorrentino,Monica Bellucci,Nanni Moretti,Anna Magnani,Vittorio De Sica|Almodóvar,Tom Hanks,Brigitte Bardot,Penélope Cruz
Marche italiane|Ferrari,Gucci,Prada,Barilla,Nutella,Lavazza,Vespa,Armani,Versace,Bialetti,Campari|IKEA,Nestlé,Zara,Adidas
Specialità regionali|Arancini,Pesto,Ribollita,Cassoeula,Orecchiette,Focaccia,Polenta,Bagna cauda,Caponata,Olive ascolane,Tortellini|Paella,Sushi,Croissant,Gulasch
Regioni italiane|Lombardia,Sicilia,Toscana,Lazio,Veneto,Puglia,Piemonte,Campania,Liguria,Sardegna,Umbria|Provenza,Catalogna,Baviera,Andalusia
Aperitivo italiano|Spritz,Patatine,Olive,Prosecco,Taralli,Negroni,Pizzette,Tagliere,Stuzzicadenti,Bruschetta,Tavolino all'aperto|Cappuccino,Cuscino,Casco,Sveglia`}
};
Object.entries(MAS).forEach(([l,ks])=>Object.entries(ks).forEach(([k,txt])=>{CATS[l][k]=(CATS[l][k]?CATS[l][k]+'\n':'')+txt}));

/* ===== ORDEN DE LAS RONDAS =====
   Rondas 1 y 2: orden de la mesa y Mr. White no empieza. Desde la 3: al azar */
T.es.round='Ronda';T.it.round='Giro';
T.es.r.imp=T.es.r.imp.replace('Nunca empieza la ronda y, si lo eliminan,','No puede empezar las dos primeras rondas y, si lo eliminan,').replace('Seguid el orden de la pantalla.','Seguid el orden de la pantalla: desde la tercera ronda es al azar.');
T.it.r.imp=T.it.r.imp.replace('Non inizia mai il giro e, se viene eliminato,','Non può iniziare i primi due giri e, se viene eliminato,').replace('Seguite l\'ordine sullo schermo.','Seguite l\'ordine sullo schermo: dal terzo giro è casuale.');
function impRound(G){
  G.round=(G.round||0)+1;
  const al=G.p.filter(x=>!x.out),L=al.length;
  let ord;
  if(G.round>=3)ord=shuffle(al);
  else{
    const starts=range(0,L-1).filter(i=>al[i].role!=='whi'),s=starts[rnd(starts.length)];
    ord=range(0,L-1).map(i=>al[(s+i)%L]);
  }
  const step=now=>{
    const last=now>=L-1;
    view('vio',top_(`${t('round')} ${G.round}`,'quit','imp')+`<div class="mid" style="flex:none"><p class="tag">${t(now?'turn':'first')}</p><div class="hero" style="width:140px">${pic(ord[now].p.ch)}</div><p class="bg huge" style="font-size:48px;-webkit-text-stroke-width:8px">${esc(ord[now].p.name)}</p></div>
    <div class="panel"><p>${t('cluesT')}</p><h2>${t('order')}</h2><div class="list">${ord.map((x,i)=>`<div class="ln" style="padding:6px 12px;${i===now?'background:#ffd21f':i<now?'opacity:.5':''}"><span class="bg" style="font-size:22px">${i+1}. ${esc(x.p.name)}</span>${i<now?'<b>✓</b>':''}</div>`).join('')}</div></div><div class="fill"></div>
    <button class="cta ${last?'':'g'}" data-a="n">${last?t('debate'):t('nextp')+': '+esc(ord[now+1].p.name)}</button>${last?'':`<button class="cta w s" data-a="deb">${t('skipd')}</button>`}`,{
      n:()=>last?impVote(G):step(now+1),deb:()=>impVote(G)
    },true);
  };
  step(0);
}
