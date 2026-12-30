/* ===== TEXTOS ===== */
Object.assign(T.es,{readH:'Lectura inicial',readT:'Que alguien lea cada tarjeta en voz alta para todos.',readSkip:'Saltar la lectura',sayT:'Di en voz alta dónde crees que estáis. El grupo decide si has acertado.'});
Object.assign(T.it,{readH:'Lettura iniziale',readT:'Qualcuno legga ogni carta ad alta voce per tutti.',readSkip:'Salta la lettura',sayT:'Di\' ad alta voce dove pensi che siate. Il gruppo decide se hai indovinato.'});
Object.assign(T.es.o,{read:'Leer antes todas las tarjetas',list:'Mostrar lista de lugares posibles'});
Object.assign(T.it.o,{read:'Leggere prima tutte le carte',list:'Mostrare la lista dei luoghi possibili'});
T.es.r.times+=`<p><b>Lectura inicial.</b> Si la activáis, se leen todas las tarjetas en voz alta antes de la ronda 1. Si no, se empieza sin saber qué hay en el mazo.</p>`;
T.it.r.times+=`<p><b>Lettura iniziale.</b> Se la attivate, tutte le carte vengono lette ad alta voce prima del round 1. Altrimenti si comincia senza sapere cosa c'è nel mazzo.</p>`;

/* ===== MÁS LUGARES PARA EL ESPÍA: lugar|papeles ===== */
const LUGARES={
es:{
kids:`Selva|Explorador,Guía,Fotógrafa,Mono curioso,Científica;Juguetería|Dependienta,Niño caprichoso,Abuela,Cajero,Inventor de juguetes;Heladería|Heladero,Cliente indeciso,Niña,Repartidor,Persona con frío;Fiesta de cumpleaños|Cumpleañero,Mago,Madre,Invitado,Vecino molesto;Casa encantada|Fantasma,Visitante,Vampiro,Mayordomo,Cazafantasmas;Parque infantil|Niño,Abuelo,Madre,Heladero,Perro suelto;Fábrica de chocolate|Chocolatera,Probador,Visitante,Operario,Repartidora;Comedor del colegio|Cocinera,Alumno,Monitora,Niño que no come verdura,Director;Barco de vela|Capitana,Marinero,Turista mareado,Cocinero,Pescador;Museo de dinosaurios|Paleontóloga,Guía,Niño experto,Vigilante,Vendedor de recuerdos;Isla desierta|Náufrago,Pirata,Exploradora,Piloto accidentado,Pescador;Autobús escolar|Conductora,Alumno dormido,Monitor,Niña mareada,Niño que llega tarde;Bosque|Guardabosques,Excursionista,Leñador,Persona que busca setas,Ciclista`,
gen:`Farmacia|Farmacéutica,Cliente,Repartidor,Persona resfriada,Becario;Panadería|Panadero,Clienta,Repartidora,Pastelero,Persona golosa;Floristería|Florista,Enamorado,Repartidor,Clienta,Persona alérgica;Lavandería|Cliente,Encargada,Persona que perdió un calcetín,Técnico,Estudiante;Zapatería|Dependiente,Clienta indecisa,Marido aburrido,Encargada,Zapatero;Clínica veterinaria|Veterinario,Dueña de un gato,Recepcionista,Persona con una iguana,Auxiliar;Clínica dental|Dentista,Paciente asustado,Higienista,Recepcionista,Niño;Parada de autobús|Conductor,Jubilada,Estudiante,Turista perdido,Persona con prisa;Metro en hora punta|Maquinista,Músico,Persona aplastada,Turista,Vigilante;Taxi|Taxista,Pasajera,Turista,Persona que da conversación,Pasajero dormido;Puerto|Pescador,Estibador,Turista,Capitana,Agente de aduanas;Faro|Farero,Turista,Marinero,Pintora,Historiador;Concierto de rock|Cantante,Guitarrista,Fan,Técnico de sonido,Vigilante;Ópera|Soprano,Tenor,Espectador dormido,Directora de orquesta,Acomodador;Estudio de grabación|Cantante,Productora,Técnico,Batería,Representante;Redacción de un periódico|Directora,Periodista,Fotógrafo,Becaria,Columnista;Tienda de campaña|Campista,Persona que ronca,Excursionista,Guía,Persona con miedo a los bichos;Desierto|Beduino,Turista,Guía,Arqueóloga,Piloto de rally;Cueva|Espeleóloga,Guía,Turista,Geólogo,Persona claustrofóbica;Cima de una montaña|Alpinista,Guía,Fotógrafa,Rescatista,Principiante;Lago|Pescador,Bañista,Piragüista,Fotógrafo,Socorrista;Safari|Guía,Fotógrafa,Turista,Conductor,Guardaparques;Campo de golf|Golfista,Caddie,Jardinero,Principiante,Camarero;Pista de tenis|Tenista,Juez de silla,Recogepelotas,Entrenadora,Espectador;Pista de patinaje|Patinadora,Principiante,Profesor,Encargado,Niño;Bolera|Jugador,Encargada,Novato,Camarero,Persona con zapatos prestados;Circuito de carreras|Piloto,Mecánica,Comentarista,Aficionado,Comisario de pista;Cementerio|Sepulturero,Familiar,Cura,Florista,Escritora de terror;Parque de bomberos|Bombera,Jefe,Novato,Mecánico,Niño de visita;Correos|Cartero,Clienta,Funcionaria,Persona sin número,Coleccionista de sellos;Ayuntamiento|Alcaldesa,Concejal,Funcionario,Ciudadano enfadado,Periodista;Laboratorio|Científica,Becario,Técnico,Inspectora,Voluntario;Estación de tren|Taquillera,Viajero,Turista,Jefe de estación,Persona que se despide;Autocaravana|Conductor,Copiloto,Niño,Perro,Autostopista;Azotea|Vecina,Persona tomando el sol,Técnico de antenas,Paloma,Fotógrafo;Garaje|Mecánico,Conductora,Vigilante,Vecino,Persona que no encuentra su coche;Trastero|Dueña,Vecino,Coleccionista,Persona que busca los adornos,Cerrajero;Sala de escape|Jugadora,Game master,Persona que agobia,Persona que no ayuda,Actor;Convención de cómics|Dibujante,Persona disfrazada,Coleccionista,Editora,Padre perdido;Pescadería|Pescadera,Cliente,Cocinero,Repartidor,Gato`,
adult:`Karaoke|Cantante desafinado,Camarera,Amigo que graba,Fan,Encargado;Coctelería|Barman,Clienta,Persona en su primera cita,Portero,Influencer;Banquete de boda|Novia,Camarero,DJ,Tío borracho,Niño;Junta de vecinos|Presidenta,Administrador,Vecino que protesta,Vecina nueva,Persona que quiere irse;Entrevista de trabajo|Candidata,Reclutador,Jefa,Recepcionista,Otro candidato;Terapia de pareja|Psicóloga,Novio,Novia,Recepcionista,Persona que mira el móvil;Agencia de publicidad|Creativa,Cliente,Directora de cuentas,Becario,Planificador de medios;Hacienda|Funcionaria,Autónomo,Gestora,Vigilante,Persona sin cita;Autoescuela|Profesor,Alumna,Examinador,Secretaria,Persona que ha suspendido cinco veces;Piso compartido|Persona que no friega,Casero,Estudiante,Novio que nunca se va,Persona ordenada;Festival de música|Artista,Asistente,Vigilante,Vendedora de bocadillos,Persona que perdió a sus amigos;Reunión de antiguos alumnos|Organizadora,Exnovio,Profesor jubilado,Persona que presume,Persona que nadie recuerda;Tienda de muebles|Dependiente,Pareja discutiendo,Persona que prueba camas,Transportista,Decoradora;Control de alcoholemia|Agente,Conductora,Copiloto,Taxista,Persona nerviosa`,
cult:`Lotería de Navidad en el Teatro Real|Niño de San Ildefonso,Persona disfrazada,Presentador,Ganadora,Notario;Tablao flamenco|Bailaora,Guitarrista,Turista,Camarero,Cantaor;Camino de Santiago|Peregrino,Hospitalera,Persona con ampollas,Turista,Cura;Fallas de Valencia|Fallera,Pirotécnico,Bombero,Turista,Artista fallero;La Tomatina|Turista,Vecino,Conductor de camión,Limpiadora,Fotógrafo;Verbena de pueblo|Cantante de orquesta,Alcalde,Abuela,Churrero,Persona que baila pasodobles;Churrería de madrugada|Churrera,Persona que vuelve de fiesta,Barrendero,Taxista,Panadero;Cabalgata de Reyes|Melchor,Paje,Niña,Policía,Persona con paraguas para caramelos`,
bcn:`Park Güell|Turista,Guía,Vendedor ambulante,Músico,Jardinera;Playa de la Barceloneta|Turista,Vendedor de bebidas,Socorrista,Jugadora de vóley,Vecino;Las Ramblas el día de Sant Jordi|Librera,Vendedor de rosas,Escritora,Pareja,Turista;Camp Nou|Futbolista,Aficionada,Árbitro,Periodista,Turista;Monasterio de Montserrat|Monje,Escolano,Excursionista,Turista,Conductora del cremallera;Teleférico de Montjuïc|Operaria,Turista,Persona con vértigo,Pareja,Fotógrafo`},
it:{
kids:`Giungla|Esploratore,Guida,Fotografa,Scimmia curiosa,Scienziata;Negozio di giocattoli|Commessa,Bambino capriccioso,Nonna,Cassiere,Inventore di giochi;Gelateria|Gelataio,Cliente indeciso,Bambina,Fattorino,Persona infreddolita;Festa di compleanno|Festeggiato,Mago,Mamma,Invitato,Vicino infastidito;Casa stregata|Fantasma,Visitatore,Vampiro,Maggiordomo,Acchiappafantasmi;Parco giochi|Bambino,Nonno,Mamma,Gelataio,Cane;Fabbrica di cioccolato|Cioccolatiera,Assaggiatore,Visitatore,Operaio,Fattorina;Museo dei dinosauri|Paleontologa,Guida,Bambino esperto,Custode,Venditore di souvenir;Isola deserta|Naufrago,Pirata,Esploratrice,Pilota precipitato,Pescatore;Bosco|Guardia forestale,Escursionista,Boscaiolo,Cercatore di funghi,Ciclista`,
gen:`Farmacia|Farmacista,Cliente,Fattorino,Persona raffreddata,Tirocinante;Panetteria|Panettiere,Cliente,Fattorina,Pasticcere,Persona golosa;Fioraio|Fiorista,Innamorato,Fattorino,Cliente,Persona allergica;Lavanderia|Cliente,Responsabile,Persona che ha perso un calzino,Tecnico,Studente;Clinica veterinaria|Veterinario,Padrona di un gatto,Receptionist,Persona con un'iguana,Assistente;Studio dentistico|Dentista,Paziente spaventato,Igienista,Receptionist,Bambino;Fermata dell'autobus|Autista,Pensionata,Studente,Turista smarrito,Persona di fretta;Metropolitana nell'ora di punta|Macchinista,Musicista,Persona schiacciata,Turista,Guardia;Taxi|Tassista,Passeggera,Turista,Persona chiacchierona,Passeggero addormentato;Porto|Pescatore,Scaricatore,Turista,Capitana,Doganiere;Faro|Guardiano del faro,Turista,Marinaio,Pittrice,Storico;Concerto rock|Cantante,Chitarrista,Fan,Tecnico del suono,Guardia;Opera|Soprano,Tenore,Spettatore addormentato,Direttrice d'orchestra,Maschera;Redazione di un giornale|Direttrice,Giornalista,Fotografo,Stagista,Editorialista;Deserto|Beduino,Turista,Guida,Archeologa,Pilota di rally;Grotta|Speleologa,Guida,Turista,Geologo,Persona claustrofobica;Cima di una montagna|Alpinista,Guida,Fotografa,Soccorritore,Principiante;Safari|Guida,Fotografa,Turista,Autista,Guardaparco;Campo da golf|Golfista,Caddie,Giardiniere,Principiante,Barista;Campo da tennis|Tennista,Giudice di sedia,Raccattapalle,Allenatrice,Spettatore;Pista di pattinaggio|Pattinatrice,Principiante,Istruttore,Responsabile,Bambino;Bowling|Giocatore,Responsabile,Principiante,Barista,Persona con scarpe a noleggio;Circuito di gara|Pilota,Meccanica,Telecronista,Tifoso,Commissario di pista;Cimitero|Becchino,Parente,Prete,Fiorista,Scrittrice horror;Caserma dei pompieri|Pompiera,Capo,Recluta,Meccanico,Bambino in visita;Ufficio postale|Postino,Cliente,Impiegata,Persona senza numero,Collezionista di francobolli;Municipio|Sindaca,Assessore,Impiegato,Cittadino arrabbiato,Giornalista;Laboratorio|Scienziata,Stagista,Tecnico,Ispettrice,Volontario;Stazione dei treni|Bigliettaia,Viaggiatore,Turista,Capostazione,Persona che saluta;Aereo|Pilota,Assistente di volo,Passeggera spaventata,Neonato che piange,Turista;Cinema|Bigliettaio,Spettatrice,Maschera,Persona che parla,Critico;Benzinaio|Addetta,Automobilista,Motociclista,Camionista,Autostoppista;Escape room|Giocatrice,Game master,Persona ansiosa,Persona che non aiuta,Attore`,
adult:`Karaoke|Cantante stonato,Barista,Amico che filma,Fan,Gestore;Cocktail bar|Barman,Cliente,Persona al primo appuntamento,Buttafuori,Influencer;Banchetto di nozze|Sposa,Cameriere,DJ,Zio ubriaco,Bambino;Riunione di condominio|Amministratore,Vicino che protesta,Vicina nuova,Persona che vuole andarsene,Portiere;Colloquio di lavoro|Candidata,Selezionatore,Capa,Receptionist,Altro candidato;Terapia di coppia|Psicologa,Fidanzato,Fidanzata,Receptionist,Persona che guarda il telefono;Agenzia pubblicitaria|Creativa,Cliente,Account,Stagista,Media planner;Scuola guida|Istruttore,Allieva,Esaminatore,Segretaria,Persona bocciata cinque volte;Appartamento condiviso|Persona che non lava i piatti,Proprietario,Studente,Fidanzato sempre presente,Persona ordinata;Festival musicale|Artista,Spettatore,Guardia,Venditrice di panini,Persona che ha perso gli amici;Spa|Massaggiatrice,Cliente,Receptionist,Persona che parla forte,Coppia;Addio al celibato|Sposo,Migliore amico,Barista,Cognato,Autista`,
cult:`Stabilimento balneare|Bagnino,Signora con le parole crociate,Barista,Bambino,Venditore di cocco;Carnevale di Venezia|Persona in maschera,Gondoliere,Turista,Fotografo,Sarta;Palio di Siena|Fantino,Contradaiola,Turista,Veterinario,Giornalista;Torre di Pisa|Turista in posa,Guida,Custode,Venditore di souvenir,Ingegnere;Vaticano|Guardia svizzera,Papa,Turista,Suora,Guida;Sagra di paese|Sindaco,Cuoca,Musicista,Nonno che balla,Turista;Bar dello sport|Barista,Tifoso,Pensionato che gioca a carte,Postino,Persona che commenta tutto`,
bcn:`Park Güell|Turista,Guida,Venditore ambulante,Musicista,Giardiniera;Spiaggia della Barceloneta|Turista,Venditore di bibite,Bagnino,Giocatrice di beach volley,Residente`}
};
Object.entries(LUGARES).forEach(([l,ks])=>Object.entries(ks).forEach(([k,s])=>{SITIOS[l][k]=[SITIOS[l][k],s].filter(Boolean).join(';')}));

/* ===== OPCIONES NUEVAS ===== */
const optionsBase=options;
options=function(g){
  const r=optionsBase(g),s=db.opt[g]||{};
  const add=key=>{r.o[key]=s[key]===1?1:0;r.L.push([key,[0,1]])};
  if(g==='times')add('read');
  if(g==='spy')add('list');
  return r;
};
function conf(g){
  const k=here().length,col=GINFO[g][0];
  if(k<GINFO[g][3])return view(col,top_(t('g')[g][0],'games',g)+`<div class="mid"><p class="panel bg" style="font-size:26px">${t('min4')}</p></div><button class="cta g" data-a="mesa">${t('change')}</button>`);
  const {o,L}=options(g);
  const lab=(key,v)=>key==='fmt'?(v===1?t('solo'):`${v} ${t('teams').toLowerCase()} (${splitTeams(k,v).join('+')})`):key==='mins'?v+' min':['role','read','list'].includes(key)?t(v?'yes':'no'):key==='src'?t('sc')[v]:key==='cat'?t(g==='mime'?'mc':'tc')[v]:optLabel(key,v);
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

/* ===== TIME'S UP: LECTURA INICIAL ===== */
const phaseBase=phaseScreen;
phaseScreen=function(r){
  if(r.phase===1&&r.o.read&&!r.seen){r.seen=true;return readAll(r)}
  phaseBase(r);
};
function readAll(r){
  const list=shuffle(r.all);
  const step=i=>{
    const last=i>=list.length-1;
    view('blue',top_(t('readH'),'quit','times')+`<p class="tag">${t('readT')}</p><div class="card flip"><div class="no">${i+1} / ${list.length}</div><div class="bg wd">${esc(list[i])}</div></div>
    <button class="cta g" data-a="n">${t(last?'start':'next')}</button>${last?'':`<button class="cta w s" data-a="skip">${t('readSkip')}</button>`}`,{
      n:()=>{snd('flip');last?phaseBase(r):step(i+1)},skip:()=>phaseBase(r)
    },true);
  };
  step(0);
}

/* ===== EL ESPÍA: SIN LISTA DE LUGARES ===== */
const spyPlayBase=spyPlay;
spyPlay=function(G){
  spyPlayBase(G);
  if(!G.o.list){const d=$('details');if(d)d.remove()}
};
const spyRiskBase=spyRisk;
spyRisk=function(G){
  if(G.o.list)return spyRiskBase(G);
  const al=G.p.filter(x=>x.spy&&!x.out);
  const say=x=>view('teal',top_(t('riskP'),'quit','spy')+`<div class="mid"><div class="hero" style="width:190px">${pic(x.p.ch)}</div><p class="bg huge" style="font-size:52px;-webkit-text-stroke-width:8px">${esc(x.p.name)}</p><p class="panel">${t('sayT')}</p></div><div class="two"><button class="cta w" data-a="no">${t('miss')}</button><button class="cta y" data-a="yes">${t('hit')}</button></div>`,{
    no:()=>spyCaught(G,x),yes:()=>spyEnd(G,'guess',x)
  },true);
  if(al.length===1)return say(al[0]);
  view('teal',top_(t('riskW'),'quit','spy')+`<p class="err panel" id="er" aria-live="polite" style="display:none"></p>`+spyGrid(G),{
    v:i=>{const x=G.p[i];if(x.spy)say(x);else{$('#er').style.display='block';$('#er').textContent=t('notspy')}}
  },true);
};
home();
