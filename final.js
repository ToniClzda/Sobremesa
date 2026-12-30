/* ===== ESTILOS ===== */
{
  const st=document.createElement('style');
  st.textContent=`
.stage{position:fixed;left:0;top:0;width:100vw;height:100vh;height:100dvh;z-index:4;overflow:hidden;background:var(--y)}
@media(orientation:portrait){.stage{width:100vh;width:100dvh;height:100vw;left:100vw;transform-origin:0 0;transform:rotate(90deg)}}
.stage.yes{background:#35c46a!important}.stage.nope{background:#ff7a6b!important}
.sw{position:absolute;left:5%;right:5%;top:5%;bottom:25%;display:flex;align-items:center;justify-content:center;text-align:center}
.sw span{display:block;max-width:100%;line-height:1;color:var(--k);-webkit-text-stroke:12px #fff;paint-order:stroke fill;animation:pop .3s both}
.sb{position:absolute;left:16%;right:16%;bottom:4%;display:flex;gap:14px;align-items:center}
.sb .cta{font-size:22px;padding:9px;box-shadow:none}.sb .clock{font-size:40px;min-width:84px}
.sq{position:absolute;left:10px;bottom:10px}
.poles{display:flex;justify-content:space-between;gap:16px;width:100%;font-size:25px}
.poles span:last-child{text-align:right}
.dial{width:100%}.dial svg,.hold svg{width:100%;display:block}
input[type=range]{height:52px;padding:0;border:0;background:none;accent-color:var(--r);touch-action:none}`;
  document.head.append(st);
}

/* ===== TEXTOS ===== */
Object.assign(T.es,{
hc:{mix:'Mezcla',thing:'Cosas',who:'Personajes',act:'Acciones',film:'Películas',job:'Oficios',ani:'Animales'},
hw:{free:'Como queráis',talk:'Solo hablando',mime:'Solo con mímica'},
toHead:'¡Móvil a la frente!',tiltT:'Pantalla al suelo: acierto. Al techo: paso.',btnT:'Que otra persona marque con los botones.',
coop:'Cooperativo',everyone:'Todos juntos',poleT:'Mira la diana y da una pista que encaje justo en ese punto. No digas números ni los extremos.',swap:'Cambiar extremos',clueOk:'Ya he dado la pista',moveT:'Moved la aguja hasta donde creáis que apunta la pista.',lockB:'¡Ahí!',rivT:'¿A qué lado de la aguja está el centro de la diana?',left:'Izquierda',right:'Derecha',avg:'Media por turno',
coopM:['Cada uno en su planeta','¡Buena sintonía!','¡Telepatía total!']});
Object.assign(T.it,{
hc:{mix:'Misto',thing:'Cose',who:'Personaggi',act:'Azioni',film:'Film',job:'Mestieri',ani:'Animali'},
hw:{free:'Come volete',talk:'Solo parlando',mime:'Solo con il mimo'},
toHead:'Telefono sulla fronte!',tiltT:'Schermo verso il pavimento: indovinata. Verso il soffitto: passo.',btnT:'Un\'altra persona segni con i pulsanti.',
coop:'Cooperativo',everyone:'Tutti insieme',poleT:'Guarda il bersaglio e dai un indizio adatto proprio a quel punto. Non dire numeri né gli estremi.',swap:'Cambia estremi',clueOk:'Ho dato l\'indizio',moveT:'Spostate l\'ago dove pensate che punti l\'indizio.',lockB:'Lì!',rivT:'Da che lato dell\'ago si trova il centro del bersaglio?',left:'Sinistra',right:'Destra',avg:'Media per turno',
coopM:['Ognuno sul suo pianeta','Buona sintonia!','Telepatia totale!']});
Object.assign(T.es.o,{rounds:'Turnos por equipo o jugador',how:'Cómo se dan las pistas',tilt:'Marcar inclinando el móvil',riv:'El rival puede puntuar',tim:'Tiempo para decidir'});
Object.assign(T.it.o,{rounds:'Turni per squadra o giocatore',how:'Come si danno gli indizi',tilt:'Segnare inclinando il telefono',riv:'I rivali possono fare punti',tim:'Tempo per decidere'});
Object.assign(T.es.g,{heads:['Charadas','Móvil en la frente y contrarreloj. Mínimo 4'],wave:['Wavelength','¿Estáis en la misma frecuencia?']});
Object.assign(T.it.g,{heads:['Sciarada','Telefono sulla fronte, contro il tempo. Minimo 4'],wave:['Wavelength','Siete sulla stessa lunghezza d\'onda?']});
T.es.r.heads=`<p><b>Objetivo.</b> Que tu equipo te haga adivinar todas las palabras posibles antes de que acabe el tiempo.</p><ol><li>Ponte el móvil en la frente, en horizontal y con la pantalla hacia los demás.</li><li>Tu equipo te da pistas sin decir la palabra. Los rivales vigilan.</li><li>Inclina la pantalla hacia el suelo si aciertas o hacia el techo para pasar, y vuelve a ponerla recta.</li><li>Sin inclinación, otra persona marca con los botones.</li></ol><p><b>Puntos.</b> 1 por acierto para el equipo.</p>`;
T.it.r.heads=`<p><b>Obiettivo.</b> La tua squadra ti fa indovinare più parole possibili prima che scada il tempo.</p><ol><li>Metti il telefono sulla fronte, in orizzontale e con lo schermo verso gli altri.</li><li>La tua squadra ti dà indizi senza dire la parola. Gli avversari controllano.</li><li>Inclina lo schermo verso il pavimento se indovini o verso il soffitto per passare, poi rimettilo dritto.</li><li>Senza inclinazione, un'altra persona segna con i pulsanti.</li></ol><p><b>Punti.</b> 1 per risposta giusta alla squadra.</p>`;
T.es.r.wave=`<p><b>Objetivo.</b> Poner la aguja lo más cerca posible del centro de una diana oculta.</p><ol><li>Una persona ve la diana entre dos extremos, por ejemplo «Frío» y «Caliente».</li><li>Da una pista que encaje en ese punto. Cerca de «Caliente», podría decir «sopa».</li><li>Su equipo debate y mueve la aguja. Quien da la pista no habla ni hace gestos.</li><li>Si está activado, el equipo rival dice a qué lado queda el centro.</li></ol><p><b>Puntos.</b> 4 en el centro, 3 y 2 en las franjas siguientes. El rival suma 1 si acierta el lado, salvo que el equipo haya dado en el centro.</p><p><b>Cooperativo.</b> Jugáis todos juntos. Con una media de 3 o más, cada uno suma 2 en la clasificación; con 2 o más, 1.</p>`;
T.it.r.wave=`<p><b>Obiettivo.</b> Mettere l'ago il più vicino possibile al centro di un bersaglio nascosto.</p><ol><li>Una persona vede il bersaglio tra due estremi, per esempio «Freddo» e «Caldo».</li><li>Dà un indizio adatto a quel punto. Vicino a «Caldo» potrebbe dire «zuppa».</li><li>La sua squadra discute e sposta l'ago. Chi dà l'indizio non parla e non fa gesti.</li><li>Se è attivato, la squadra rivale dice da che lato si trova il centro.</li></ol><p><b>Punti.</b> 4 al centro, 3 e 2 nelle fasce successive. I rivali ottengono 1 se indovinano il lato, a meno che la squadra non abbia fatto centro.</p><p><b>Cooperativo.</b> Giocate tutti insieme. Con una media di almeno 3, ognuno ottiene 2 in classifica; con almeno 2, 1.</p>`;
T.es.r.rank=`<p><b>Clasificación.</b> En los juegos por turnos, los tres primeros suman 3, 2 y 1. Con dos equipos, 3 para cada ganador y 1 para cada rival. En Impostor y El Espía se suman los puntos de la partida.</p>`;
T.it.r.rank=`<p><b>Classifica.</b> Nei giochi a turni, i primi tre ottengono 3, 2 e 1. Con due squadre, 3 a ogni vincitore e 1 a ogni avversario. In Impostore e La Spia si sommano i punti della partita.</p>`;

/* ===== PALABRAS NUEVAS (Charadas y Time's Up) ===== */
const NUEVAS={
es:{
kids:`Pelota;Tambor;Cuna;Avión de papel;Cocodrilo;Plastilina;Rompecabezas;Patinete;Bañera;Cepillo de dientes;Pijama;Zanahoria;Sandía;Espagueti;Tarta;Galleta;Chocolate;Piruleta;Luna;Estrella;Nube;Rayo;Charco;Barro;Castillo de arena;Tren;Camión de bomberos;Ambulancia;Tractor;Cohete;Hada;Ogro;Gigante;Varita mágica;Capa;Disfraz;Máscara;Araña;Oruga;Ballena;Erizo;Hámster;Loro;Cebra;Panda;Koala;Hipopótamo;Dragón;Marioneta;Trampolín`,
gen:`Paraguas;Tijeras;Martillo;Taladro;Sierra;Linterna;Pila;Bombilla;Vela;Cerilla;Mechero;Candado;Llave;Timbre;Buzón;Felpudo;Cortina;Alfombra;Cojín;Manta;Percha;Calcetín;Corbata;Bufanda;Guantes;Sombrero;Gafas de sol;Reloj;Collar;Pintalabios;Peine;Secador;Maquinilla de afeitar;Desodorante;Colonia;Esponja;Tirita;Termómetro;Jeringuilla;Muletas;Silla de ruedas;Tostadora;Batidora;Sartén;Olla a presión;Cuchillo;Tenedor;Cuchara;Palillos;Sacacorchos;Abrelatas;Servilleta;Cubito de hielo;Pajita;Café;Limón;Cebolla;Ajo;Tomate;Maíz;Champiñón;Queso;Bocadillo;Perrito caliente;Tortitas;Algodón de azúcar;Cactus;Rosa;Girasol;Palmera;Trébol;Telaraña;Nido;Pluma;Huella;Hueso;Esqueleto;Cerebro;Corazón;Bigote;Ombligo;Codo;Rodilla;Sombra;Espejo retrovisor;Volante;Freno de mano;Casco;Rueda;Matrícula;Semáforo;Paso de cebra;Rotonda;Túnel;Puente;Grúa;Ancla;Chaleco salvavidas;Remo;Ola;Aleta;Snorkel;Caña de pescar;Red;Balón;Portería;Raqueta;Trofeo;Silbato;Cronómetro;Pesas;Comba;Monopatín;Paracaídas;Arco y flechas;Diana;Dado;Baraja;Dominó;Ficha de dominó;Yoyó;Guitarra eléctrica;Piano;Gaita;Maracas;Micrófono;Altavoz;Tocadiscos;Cinta de casete;Radio;Televisión;Cámara de fotos;Trípode;Ratón de ordenador;Teclado;Impresora;Memoria USB;Cargador;Robot aspirador;Calculadora;Grapadora;Clip;Celo;Rotulador;Sello;Sobre;Periódico;Diccionario;Pizarra;Diploma;Billete;Hucha;Carrito de la compra;Código de barras;Puerta giratoria;Escalera mecánica;Tirolina;Laberinto;Pirámide;Iglú;Rascacielos;Molino;Fuente;Estatua;Globo terráqueo;Telescopio;Imán;Lupa;Microscopio;Terremoto;Huracán;Avalancha;Arenas movedizas`,
adult:`Cenicero;Petaca;Copa de balón;Barril de cerveza;Lista de bodas;Anillo de compromiso;Test de embarazo;Carrito de bebé;Factura de la luz;Contrato;Tarjeta de crédito;Cajero automático;Tragaperras;Bola de discoteca;Pastillero;Faja;Peluquín;Bótox;Crema antiarrugas;Gimnasio en enero;Horas extra;Máquina de café;Silla ergonómica;Videollamada sin sonido`,
cult:`Abanico;Castañuelas;Bota de vino;Peineta;Mantilla;Alpargatas;Futbolín;Orujo;Pan tumaca;Queso manchego;Pulpo a la gallega;Fabada;Torrijas;Mantecado;Zambomba;Villancico;Cabezudos;Tuna;Porrón;Boina`,
bcn:`Barretina;Porrón;Rosa de Sant Jordi;Teleférico;Golondrinas del puerto;Fuente mágica de Montjuïc;Drac del Park Güell;Panellets;Butifarra;Coca de Sant Joan`},
it:{
kids:`Palla;Tamburo;Culla;Aereo di carta;Plastilina;Puzzle;Monopattino;Vasca da bagno;Spazzolino;Pigiama;Carota;Anguria;Torta;Biscotto;Cioccolato;Lecca-lecca;Luna;Stella;Nuvola;Fulmine;Pozzanghera;Fango;Castello di sabbia;Treno;Camion dei pompieri;Ambulanza;Trattore;Fata;Orco;Gigante;Bacchetta magica;Mantello;Maschera;Ragno;Bruco;Balena;Riccio;Criceto;Pappagallo;Zebra;Panda;Koala;Ippopotamo;Marionetta`,
gen:`Forbici;Martello;Trapano;Sega;Torcia;Pila;Lampadina;Candela;Fiammifero;Accendino;Lucchetto;Chiave;Campanello;Cassetta delle lettere;Zerbino;Tenda;Tappeto;Cuscino;Coperta;Gruccia;Calzino;Cravatta;Sciarpa;Guanti;Cappello;Occhiali da sole;Orologio;Collana;Rossetto;Pettine;Asciugacapelli;Rasoio;Deodorante;Profumo;Spugna;Cerotto;Termometro;Siringa;Stampelle;Sedia a rotelle;Tostapane;Frullatore;Padella;Pentola a pressione;Coltello;Forchetta;Cucchiaio;Bacchette;Cavatappi;Apriscatole;Tovagliolo;Cubetto di ghiaccio;Cannuccia;Limone;Cipolla;Aglio;Pomodoro;Mais;Fungo;Formaggio;Panino;Hot dog;Zucchero filato;Cactus;Rosa;Girasole;Palma;Quadrifoglio;Ragnatela;Nido;Piuma;Impronta;Osso;Scheletro;Cervello;Cuore;Baffi;Ombelico;Gomito;Ginocchio;Specchietto retrovisore;Volante;Freno a mano;Casco;Ruota;Targa;Strisce pedonali;Rotonda;Galleria;Ponte;Gru;Ancora;Giubbotto di salvataggio;Remo;Onda;Pinne;Canna da pesca;Rete;Porta da calcio;Racchetta;Trofeo;Fischietto;Cronometro;Skateboard;Arco e frecce;Bersaglio;Dado;Carte da gioco;Domino;Yo-yo;Chitarra elettrica;Pianoforte;Cornamusa;Microfono;Altoparlante;Giradischi;Musicassetta;Radio;Televisione;Macchina fotografica;Mouse;Tastiera;Stampante;Chiavetta USB;Caricabatterie;Calcolatrice;Pinzatrice;Graffetta;Nastro adesivo;Pennarello;Francobollo;Busta;Giornale;Dizionario;Lavagna;Diploma;Banconota;Salvadanaio;Carrello della spesa;Codice a barre;Porta girevole;Scala mobile;Labirinto;Igloo;Grattacielo;Mulino;Fontana;Statua;Mappamondo;Calamita;Lente d'ingrandimento;Microscopio;Terremoto;Uragano;Valanga;Sabbie mobili`,
adult:`Posacenere;Fiaschetta;Fusto di birra;Lista nozze;Anello di fidanzamento;Test di gravidanza;Passeggino;Bolletta della luce;Contratto;Carta di credito;Bancomat;Slot machine;Parrucchino;Botox;Crema antirughe;Macchinetta del caffè`,
cult:`Moka;Caffettiera;Mattarello;Scolapasta;Mandolino;Grattugia;Arancino;Cannolo;Mozzarella;Limoncello;Grappa;Calcio balilla;Coppola;Tricolore;Calzone;Colomba pasquale`,
bcn:`Porrón;Paella;Sangria;Tapas;Funivia;Mosaico;Crema catalana`}
};
const timesBase=timesCards;
timesCards=function(cat,n){
  if(n<=0)return [];
  if(cat==='who')return timesBase('who',n);
  const nw=cat==='mix'?Math.ceil(n/2):0;
  const list=[...pool('tabu','mix').filter(e=>e.d<3).map(e=>e.w),...auds().flatMap(a=>[...cut(COSAS[db.lang][a]),...cut(NUEVAS[db.lang][a])])].map(w=>({w}));
  return [...(nw?timesBase('who',nw):[]),...pick('thing',list,n-nw).map(x=>x.w)];
};

/* ===== WAVELENGTH: extremo/extremo ===== */
const ONDAS={
es:{
kids:`Frío/Caliente;Pequeño/Enorme;Lento/Rápido;Da risa/Da miedo;Suave/Áspero;Dulce/Salado;Fácil/Difícil;Silencioso/Ruidoso;Animal tranquilo/Animal peligroso;Huele mal/Huele bien;Aburrido/Divertido;Ligero/Pesado;Blando/Duro;Seco/Mojado;Viejo/Nuevo;De día/De noche;Feo/Bonito;Limpio/Sucio;Juguete malo/Juguete genial;Se come con las manos/Se come con cubiertos;Villano/Héroe`,
gen:`Barato/Caro;Infravalorado/Sobrevalorado;Inútil/Imprescindible;Pasado de moda/De moda;Mal regalo/Regalo perfecto;Comida mala/Comida deliciosa;Normal/Raro;Película mala/Obra maestra;Relajante/Estresante;De invierno/De verano;Peor superpoder/Mejor superpoder;Poco sano/Muy sano;Se hace solo/Se hace en grupo;Olvidable/Inolvidable;Dura poco/Dura para siempre;Fácil de escribir/Difícil de escribir;Desconocido/Famosísimo;Poco práctico/Muy práctico;Afición tranquila/Afición extrema;Trabajo aburrido/Trabajo apasionante;Mala idea/Gran idea;Lugar horrible para vivir/Lugar ideal para vivir;Natural/Artificial;De perros/De gatos;Se aprende rápido/Se tarda años;Necesidad/Capricho;Canción triste/Canción alegre;Informal/Formal;Poco elegante/Muy elegante;Casi nunca/Todos los días;Da pereza/Da ganas;Flexible/Rígido;Ciencia/Magia;Frágil/Indestructible;Mal compañero de viaje/Compañero ideal;Desayuno/Cena;Está cerca/Está lejísimos;De introvertidos/De extrovertidos;Miedo tonto/Miedo razonable;Mal nombre para un perro/Buen nombre para un perro;Tecnología vieja/Tecnología del futuro;Deporte fácil/Deporte dificilísimo;Tiene arreglo/No tiene arreglo;Pica poco/Pica muchísimo;Basura/Arte;Mala suerte/Buena suerte`,
adult:`Primera cita desastrosa/Primera cita perfecta;Red flag/Green flag;Mal pagado/Bien pagado;Perdonable/Imperdonable;Bebida de jóvenes/Bebida de mayores;Poco profesional/Muy profesional;Excusa mala/Excusa perfecta;De solteros/De casados;Gasto absurdo/Buena inversión;Se dice en público/Solo en privado;Mal jefe/Jefe ideal;Resaca leve/Resaca mortal;No es infidelidad/Es infidelidad;Mal motivo para dejarlo/Buen motivo para dejarlo;Reunión útil/Podía ser un correo;De veinteañeros/De cuarentones;Se cuenta a los suegros/Jamás a los suegros;Mal tatuaje/Buen tatuaje;Plan tranquilo/Se nos fue de las manos`,
cult:`Tapa mala/Tapa perfecta;Canción para llorar/Canción de verbena;Poco español/Muy español;Plan de lunes/Plan de sábado;Cosa de abuela/Cosa de cuñado;De pueblo/De gran ciudad;Programa malo/Programa mítico;Le pega a una paella/Es un crimen en una paella;Vacaciones cutres/Vacaciones de lujo`,
bcn:`De guiris/De barceloneses;Barrio tranquilo/Barrio con ambiente;Plan de playa/Plan de montaña;Poco catalán/Muy catalán;Barcelona de antes/Barcelona de ahora`},
it:{
kids:`Freddo/Caldo;Piccolo/Enorme;Lento/Veloce;Fa ridere/Fa paura;Morbido/Ruvido;Dolce/Salato;Facile/Difficile;Silenzioso/Rumoroso;Animale tranquillo/Animale pericoloso;Puzza/Profuma;Noioso/Divertente;Leggero/Pesante;Molle/Duro;Asciutto/Bagnato;Vecchio/Nuovo;Di giorno/Di notte;Brutto/Bello;Pulito/Sporco;Cattivo/Eroe`,
gen:`Economico/Costoso;Sottovalutato/Sopravvalutato;Inutile/Indispensabile;Fuori moda/Di moda;Brutto regalo/Regalo perfetto;Cibo pessimo/Cibo delizioso;Normale/Strano;Brutto film/Capolavoro;Rilassante/Stressante;Invernale/Estivo;Superpotere peggiore/Superpotere migliore;Poco sano/Molto sano;Si fa da soli/Si fa in gruppo;Dimenticabile/Indimenticabile;Dura poco/Dura per sempre;Sconosciuto/Famosissimo;Poco pratico/Molto pratico;Hobby tranquillo/Hobby estremo;Lavoro noioso/Lavoro appassionante;Pessima idea/Grande idea;Naturale/Artificiale;Da cani/Da gatti;Si impara subito/Ci vogliono anni;Necessità/Capriccio;Canzone triste/Canzone allegra;Informale/Formale;Poco elegante/Molto elegante;Quasi mai/Tutti i giorni;Fragile/Indistruttibile;Colazione/Cena;Vicino/Lontanissimo;Da introversi/Da estroversi;Paura sciocca/Paura ragionevole;Brutto nome per un cane/Bel nome per un cane;Sport facile/Sport difficilissimo;Poco piccante/Piccantissimo;Spazzatura/Arte;Sfortuna/Fortuna`,
adult:`Primo appuntamento disastroso/Primo appuntamento perfetto;Red flag/Green flag;Mal pagato/Ben pagato;Perdonabile/Imperdonabile;Bevanda da giovani/Bevanda da anziani;Poco professionale/Molto professionale;Pessima scusa/Scusa perfetta;Da single/Da sposati;Spesa assurda/Buon investimento;Si dice in pubblico/Solo in privato;Pessimo capo/Capo ideale;Non è tradimento/È tradimento;Riunione utile/Bastava una mail;Brutto tatuaggio/Bel tatuaggio;Serata tranquilla/Serata fuori controllo`,
cult:`Poco italiano/Molto italiano;Canzone da piangere/Tormentone estivo;Tradizione della nonna/Crimine culinario;Da lunedì/Da sabato sera;Da paesino/Da grande città;Sta bene sulla pizza/È un crimine sulla pizza;Vacanza squallida/Vacanza di lusso`,
bcn:`Da turisti/Da gente del posto;Giornata al mare/Giornata in montagna;Poco spagnolo/Molto spagnolo`}
};

/* ===== MENÚ, INSTRUCCIONES Y CONFIGURACIÓN ===== */
Object.assign(GINFO,{heads:['org','#ffd98a',21,4],wave:['vio','#d3bcff',19,3]});
function games(){
  view('home',top_(t('games'),'mesa')+Object.entries(GINFO).map(([g,i])=>`<button class="rw" style="grid-template-columns:96px minmax(0,1fr);background:${i[1]};border:4px solid #17121f;border-radius:16px;padding:8px 12px" data-a="g:${g}"><span style="width:92px">${pic(i[2])}</span><span><span class="bg" style="font-size:32px;display:block">${t('g')[g][0]}</span>${t('g')[g][1]}</span></button>`).join(''),{g:conf});
}
function manual(){
  view('green',top_(t('how'),'home')+Object.keys(GINFO).map(g=>`<details class="panel" style="display:block"><summary class="bg" style="font-size:25px;cursor:pointer">${t('g')[g][0]}</summary><div class="rules" style="margin-top:10px">${t('r')[g]}</div></details>`).join('')+`<div class="panel">${t('r').rank}</div>`);
}
const optionsPrev=options;
options=function(g){
  if(g!=='heads'&&g!=='wave')return optionsPrev(g);
  const k=here().length,s=db.opt[g]||{},o={},L=[];
  const add=(key,vals,def)=>{o[key]=vals.includes(s[key])?s[key]:def;L.push([key,vals])};
  const fmt=range(2,Math.floor(k/2)),fdef=Math.max(2,Math.floor(k/3));
  if(g==='heads'){
    add('fmt',fmt,fdef);add('cat',['mix','thing','who','act','film','job','ani'],'mix');add('how',['free','talk','mime'],'free');
    add('secs',[45,60,90,120],60);add('rounds',[1,2,3,4,5,6,8,10],2);add('tilt',[1,0],1);
  }else{
    add('fmt',[1,...fmt],k>=4?fdef:1);
    if(o.fmt>1)add('riv',[1,0],1);
    add('tim',[0,60,90,120],0);add('rounds',[1,2,3,4,5,6],2);
  }
  return {o,L};
};
function conf(g){
  const k=here().length,col=GINFO[g][0];
  if(k<GINFO[g][3])return view(col,top_(t('g')[g][0],'games',g)+`<div class="mid"><p class="panel bg" style="font-size:26px">${t('min4')}</p></div><button class="cta g" data-a="mesa">${t('change')}</button>`);
  const {o,L}=options(g);
  const lab=(key,v)=>key==='fmt'?(v===1?t(g==='wave'?'coop':'solo'):`${v} ${t('teams').toLowerCase()} (${splitTeams(k,v).join('+')})`):key==='mins'?v+' min':key==='tim'?(v?v+' s':t('free')):key==='how'?t('hw')[v]:['role','read','list','tilt','riv'].includes(key)?t(v?'yes':'no'):key==='src'?t('sc')[v]:key==='cat'?t(g==='mime'?'mc':g==='heads'?'hc':'tc')[v]:optLabel(key,v);
  view(col,top_(t('g')[g][0],'games',g)+`<div class="panel">${L.map(([key,v])=>`<h2>${t('o')[key]}</h2>${chips('o:'+key,v,o[key],x=>lab(key,x))}`).join('')}</div>
  ${g==='imp'&&seated()?`<button class="cta w s" data-a="seat">${t('seatB')}</button>`:''}<div class="fill"></div><button class="cta g" data-a="go">${t(o.fmt>1?'next':'start')}</button>`,{
    o:(key,v)=>{db.opt[g]=Object.assign({},db.opt[g],o,{[key]:isNaN(v)?v:+v});keep(()=>conf(g))},
    seat:()=>seats(()=>conf(g)),
    go:()=>{
      if(g==='imp')impStart(o);
      else if(g==='spy')spyStart(o);
      else if(o.fmt>1)teams(o,g);
      else if(g==='wave')cardStart(g,Object.assign({},o,{rounds:o.rounds*k}),[{name:t('everyone'),mem:shuffle(here())}]);
      else cardStart(g,o,here().map(p=>({name:p.name,mem:[p]})));
    }
  });
}
const cardPlayBase=cardPlay;
cardPlay=function(r,g,who){
  if(r.game==='heads')return headsReady(r,g,who);
  if(r.game==='wave')return waveClue(r,g,who);
  cardPlayBase(r,g,who);
};
const cardEndBase=cardEnd;
cardEnd=function(r){
  if(r.game!=='wave'||r.o.fmt>1)return cardEndBase(r);
  const g=r.G[0],avg=g.pts/r.o.rounds,p=avg>=3?2:avg>=2?1:0;
  award(g.mem.map(x=>({p:x,pts:p,win:p>0})));
  view('vio',`<h1 style="flex:none">${t('final')}</h1><div class="mid"><div class="hero">${pic(g.mem[0].ch)}</div><p class="bg huge" style="font-size:46px;-webkit-text-stroke-width:8px">${t('coopM')[p]}</p><p class="panel">${t('avg')}: <b>${avg.toFixed(1)}</b> / 4<br>${t('rank')}: <b>+${p}</b></p></div>${endBtns()}`,{again:()=>conf('wave')});
  snd(p?C[g.mem[0].ch].x:'trom');
};

/* ===== CHARADAS ===== */
function takeHead(cat){
  if(cat==='mix')cat=['thing','thing','thing','who','who','act','film','job','ani'][rnd(9)];
  return cat==='thing'||cat==='who'?timesCards(cat,1)[0]:takeMime(cat).w;
}
function headsReady(r,g,who){
  view('org',`<div class="mid"><p class="tag">${esc(who.name)}</p><p class="bg huge" style="font-size:54px;-webkit-text-stroke-width:9px">${t('toHead')}</p><p class="bg huge" id="cd" style="font-size:130px">4</p><p class="panel">${t(r.o.tilt?'tiltT':'btnT')}<br><b>${t('o').how}: ${t('hw')[r.o.how]}</b></p></div>`,{},true);
  const el=$('#cd');let left=4;
  const id=setInterval(()=>{
    if(!document.body.contains(el)){clearInterval(id);return}
    if($('.modal'))return;
    left--;snd('tic');
    if(left>0){el.textContent=left;return}
    clearInterval(id);headsPlay(r,g,who);
  },1000);
}
function headsPlay(r,g,who){
  const log=[],cols=['#ffd21f','#8fdcf7','#ffb3d1','#a6e08a','#d3bcff','#ffc48a'];
  let cur=takeHead(r.o.cat),ci=rnd(6),busy=false,armed=false;
  view('org',`<div class="stage" id="stage"><div class="sw" id="sw"></div><div class="sb"><button class="cta w" data-a="s:0">${t('skip')}</button><span class="bg clock" id="clk"></span><button class="cta g" data-a="s:1">${t('ok')}</button></div><button class="ic sq" data-a="quit" aria-label="${t('quitY')}">×</button></div>`,{s:v=>act(+v)},true);
  const stage=$('#stage'),box=$('#sw');
  // Busca el tamaño de letra más grande que cabe
  const fit=()=>{
    const s=box.firstElementChild;if(!s)return;
    let z=Math.min(230,Math.floor(box.clientHeight*.95));
    do{s.style.fontSize=z+'px';z-=6}while(z>30&&(s.scrollWidth>box.clientWidth||s.offsetHeight>box.clientHeight));
  };
  const show=()=>{ci=(ci+1)%cols.length;stage.style.background=cols[ci];box.innerHTML=`<span class="bg">${esc(cur)}</span>`;fit()};
  function act(v){
    if(busy||!clk||clk.paused)return;
    busy=true;log.push({w:cur,s:v});snd(v?'ok':'paso');vib(v?[60,40,60]:30);
    stage.classList.add(v?'yes':'nope');
    setTimeout(()=>{
      busy=false;if(!clk||!document.body.contains(stage))return;
      stage.classList.remove('yes','nope');cur=takeHead(r.o.cat);show();
    },650);
  }
  // Inclinación: hay que volver a la vertical antes de marcar otra vez
  const motion=e=>{
    if(!document.body.contains(stage)){window.removeEventListener('devicemotion',motion);return}
    const a=e.accelerationIncludingGravity;if(!a||a.z==null)return;
    if(Math.abs(a.z)<4)armed=true;
    else if(armed&&!busy&&Math.abs(a.z)>7.5){armed=false;act(a.z<0?1:0)}
  };
  if(r.o.tilt)window.addEventListener('devicemotion',motion);
  window.addEventListener('resize',function rs(){if(document.body.contains(stage))fit();else window.removeEventListener('resize',rs)});
  show();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(document.body.contains(stage))fit()});
  startClock(r.o.secs,()=>cardReview(r,g,log),()=>{const back=freeze();modal(`<p class="bg" style="font-size:30px;text-align:center">${t('paused')}</p>`,[[t('quitN'),back,'g']])});
}

/* ===== WAVELENGTH ===== */
function dial(target,needle){
  const pt=(v,R)=>{const a=Math.PI*(1-v/100);return (100+R*Math.cos(a)).toFixed(2)+' '+(100-R*Math.sin(a)).toFixed(2)};
  const wedge=(a,b,c)=>{a=Math.max(0,a);b=Math.min(100,b);return `<path d="M100 100L${pt(a,92)}A92 92 0 0 1 ${pt(b,92)}Z" fill="${c}" stroke="#17121f" stroke-width="1.5"/>`};
  let s=wedge(0,100,'#fff6dc');
  if(target!=null)s+=wedge(target-15,target+15,'#ffd21f')+wedge(target-9,target+9,'#ff9d1c')+wedge(target-3,target+3,'#f0353f');
  if(needle!=null)s+=`<path d="M100 100L${pt(needle,88)}" stroke="#17121f" stroke-width="5" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 200 110" aria-hidden="true"><path d="M4 100A96 96 0 0 1 196 100Z" fill="#17121f"/>${s}<circle cx="100" cy="100" r="8" fill="#17121f"/></svg>`;
}
const polesOf=p=>`<div class="poles bg"><span>${esc(p[0])}</span><span>${esc(p[1])}</span></div>`;
function newWave(){
  const all=auds().flatMap(a=>cut(ONDAS[db.lang][a])).map(w=>({w}));
  return {p:pick('onda',all,1)[0].w.split('/'),target:5+rnd(91),v:50};
}
function waveClue(r,g,who){
  const w=newWave();
  view('vio',top_(t('g').wave[0],'quit','wave')+`<div class="mid"><p class="tag">${t('turn')} ${esc(who.name)}</p><p class="panel">${t('poleT')}</p><div class="hold" id="hold"><span class="bg">${t('hold')}</span></div>${polesOf(w.p)}</div>
  <button class="cta w s" data-a="swap">${t('swap')}</button><button class="cta g" id="nx" data-a="n" disabled>${t('clueOk')}</button>`,{
    swap:()=>waveClue(r,g,who),n:()=>waveGuess(r,g,w)
  },true);
  const h=$('#hold'),back=h.innerHTML;
  h.addEventListener('pointerdown',e=>{e.preventDefault();h.classList.add('open');h.innerHTML=dial(w.target,null);$('#nx').disabled=false});
  ['pointerup','pointercancel','pointerleave'].forEach(k=>h.addEventListener(k,()=>{h.classList.remove('open');h.innerHTML=back}));
  h.addEventListener('contextmenu',e=>e.preventDefault());
}
function waveGuess(r,g,w){
  const lock=()=>r.o.fmt>1&&r.o.riv?waveRival(r,g,w):waveResult(r,g,w,null,null);
  view('vio',top_(g.name,'quit','wave')+(r.o.tim?`<div class="top"><div class="bar"><i id="bar"></i></div><span class="bg clock" id="clk"></span></div>`:'')+`<div class="mid"><p class="panel">${t('moveT')}</p><div class="dial" id="dial">${dial(null,w.v)}</div>${polesOf(w.p)}<input type="range" id="rg" min="0" max="100" value="${w.v}" aria-label="${esc(w.p.join(' / '))}"></div><button class="cta" data-a="ok">${t('lockB')}</button>`,{ok:lock},true);
  $('#rg').addEventListener('input',e=>{w.v=+e.target.value;$('#dial').innerHTML=dial(null,w.v)});
  if(r.o.tim)startClock(r.o.tim,lock);
}
function waveRival(r,g,w){
  const riv=r.G[(r.G.indexOf(g)+1)%r.G.length];
  view('blue',top_(riv.name,'quit','wave')+`<div class="mid"><p class="panel">${t('rivT')}</p><div class="dial">${dial(null,w.v)}</div>${polesOf(w.p)}</div><div class="two"><button class="cta y" data-a="s:-1">← ${t('left')}</button><button class="cta y" data-a="s:1">${t('right')} →</button></div>`,{s:v=>waveResult(r,g,w,riv,+v)},true);
}
function waveResult(r,g,w,riv,side){
  const d=Math.abs(w.v-w.target),p=d<=3?4:d<=9?3:d<=15?2:0,rp=riv&&p<4&&Math.sign(w.target-w.v)===side?1:0;
  g.pts+=p;if(rp)riv.pts++;
  snd(p===4?'gallo':p?'ok':'trom');vib(p?60:200);
  view(p?'green':'red',top_(t('g').wave[0],'quit','wave')+`<div class="mid"><div class="dial">${dial(w.target,w.v)}</div>${polesOf(w.p)}<p class="bg huge" style="font-size:70px;-webkit-text-stroke-width:10px">+${p}</p><p class="tag">${esc(g.name)}</p>${riv?`<p class="panel">${riv.name}: <b>+${rp}</b></p>`:''}</div><button class="cta g" data-a="n">${t('next')}</button>`,{n:()=>cardTurn(r)},true);
}
home();
