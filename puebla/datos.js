/* ============================================================
   PÁGINA DEL PUEBLO · Puebla de San Miguel
   Usa el mismo diseño y la misma tienda que la web de Linkazo Lab, con su propio
   catálogo. Para cambiar un precio, cambia el número de "p".
   Precios subidos por Oscar el 30/12/2026 a las 22:08 (antes 19/12/2026) (todos cubren el coste de plástico, máquina y extras).
   m: medida · v: [etiqueta, opciones de diseño] · nombre: texto que pide si falta
   ============================================================ */
(function () {
  var C = window.LKZ;
  C.saludo = "Hola Linkazo Lab 👋 Soy de Puebla de San Miguel.";
  C.saludoPedido = "Hola Linkazo Lab 👋 Soy {nombre}, de Puebla de San Miguel.";
  C.aviso = "";
  C.vacio = "Todavía no has añadido nada. Mira los recuerdos y pulsa «Añadir».";
  C.ideaId = "idea";
  C.ideaTxt = "¿Quieres una? Pídela por WhatsApp";
  // Colores: los del taller (config.js), empezando por gris, blanco y negro, sin «sorpresa»
  var pri = ["Gris", "Blanco", "Negro"];
  C.colores = pri.concat(C.colores.filter(function (c) { return pri.indexOf(c) < 0 && c !== "Color sorpresa"; }));
})();

window.LKZ_KEY = "lkz_puebla_v1";
window.LKZ_IMG = "../img/"; // fotos de muestras de color: las de la web principal

window.LKZ_CATS = [
  ["navidad", "Navidad"],
  ["regalo", "Maquetas y regalos"],
  ["detalles", "Detalles"],
  ["penas", "Para peñas"]
];

window.LKZ_CATALOGO = [
  {"id": "bola_iglesia", "c": "navidad", "n": "Bola de Navidad de la iglesia", "p": 3, "img": "bola_iglesia", "real": false, "top": "Novedad", "m": "8 cm · como un posavasos",
   "cols": ["Cian y blanco", "Negro y blanco", "Azul bebé y blanco", "Rosa y blanco", "Todo blanco", "Todo gris"],
   "d": "La iglesia nevada con su torre, la campana y la cúpula, bajo las estrellas, y «La Puebla · Navidad 2026». El fondo sale del color que elijas y el relieve en blanco. Con anilla para colgarla en el árbol."},
  {"id": "bola_sabina", "c": "navidad", "n": "Bola de Navidad de la sabina", "p": 3, "img": "bola_sabina", "real": false, "top": "Novedad", "m": "8 cm · como un posavasos",
   "cols": ["Cian y blanco", "Negro y blanco", "Azul bebé y blanco", "Rosa y blanco", "Todo blanco", "Todo gris"],
   "d": "La sabina milenaria de Las Blancas nevada, con la sierra detrás, estrellas y copos, y «La Puebla · Navidad 2026». El fondo sale del color que elijas y el relieve en blanco. Con anilla para colgarla en el árbol."},
  {"id": "bola_calderon", "c": "navidad", "n": "Bola de Navidad del Calderón", "p": 3, "img": "bola_calderon", "real": false, "top": "Novedad", "m": "8 cm · como un posavasos",
   "cols": ["Cian y blanco", "Negro y blanco", "Azul bebé y blanco", "Rosa y blanco", "Todo blanco", "Todo gris"],
   "d": "El Calderón nevado con su pilón y «1.838 m», el pueblo con la torre a sus pies, la luna y las estrellas, y «La Puebla · Navidad 2026». El fondo sale del color que elijas y el relieve en blanco. Con anilla para colgarla en el árbol."},
  {"id": "grande", "c": "regalo", "n": "Maqueta grande de la plaza", "p": 32, "img": "maqueta", "real": false, "top": "Pieza de exposición", "m": "23,5 × 20,9 cm · como un folio doblado",
   "d": "La plaza con todo detalle: balcones, tejados, la iglesia con su piedra, la torre con su campana, la cúpula de teja y el empedrado. Va en caja con papel de seda."},
  {"id": "mini", "c": "regalo", "n": "Maqueta mini de la plaza", "p": 14, "img": "maqueta_mini", "real": false, "top": "El regalo perfecto", "m": "11,8 × 10,5 cm · cabe en la palma de la mano",
   "d": "La plaza entera en pequeño: la iglesia, el ayuntamiento, las casas y el árbol de la plaza. En caja kraft."},
  {"id": "mapa", "c": "regalo", "n": "Mapa en relieve del término", "p": 11, "img": "mapa", "real": false, "m": "12 × 12 cm · como un posavasos grande",
   "d": "Las montañas del término en 3D con el pueblo, Las Blancas y el Calderón (1.838 m) marcados. Para la estantería."},
  {"id": "sabina", "c": "regalo", "n": "Sabina milenaria", "p": 12, "img": "sabina", "real": false, "top": "Bosque del Año 2026", "m": "7,6 cm de alto",
   "d": "Una sabina de Las Blancas con el tronco retorcido, las raíces sobre la roca y la copa en mechones, sobre su peana con «Las Blancas · Bosque del Año 2026»."},
  {"id": "posavasos", "c": "regalo", "n": "Posavasos, juego de 4", "p": 9.5, "img": "posavasos", "real": false, "m": "9,5 cm cada uno · como un CD pequeño",
   "d": "Cuatro posavasos: la iglesia, la sabina, la plaza de San Miguel y el nombre del pueblo. En caja. Para bebidas frías. Sale a 2,38 € cada uno."},
  {"id": "abre", "c": "regalo", "n": "Abrebotellas y abrelatas", "p": 5, "img": "abrebotellas", "real": false, "top": "Para las fiestas", "m": "9 × 3,5 cm · como un mechero alargado",
   "d": "Con «Puebla de San Miguel» y la torre. Lleva una pieza de acero que abre las chapas sin gastarse y una punta para la anilla de las latas."},
  {"id": "llavero", "c": "detalles", "n": "Llavero de la iglesia", "p": 4, "img": "llavero", "real": false, "top": "El más vendido", "m": "3,8 × 7,1 cm · como una caja de cerillas",
   "d": "La iglesia tal como es: la torre con su cruz, la portada con la reja y la cúpula de teja, piedra a piedra. Con el nombre del pueblo."},
  {"id": "iman", "c": "detalles", "n": "Imán para la nevera", "p": 3, "img": "imanes", "real": false, "top": "Tres diseños", "m": "5 × 3,8 cm · como una caja de cerillas",
   "v": ["Diseño", ["La iglesia", "La sabina", "El Calderón · 1.838 m"]],
   "d": "La iglesia, la sabina de Las Blancas o la cima del Calderón con su pilón geodésico. Con imán fuerte detrás."},
  {"id": "marca", "c": "detalles", "n": "Marcapáginas", "p": 2.5, "img": "marcapaginas", "real": false, "m": "3,5 × 15 cm · como un boli",
   "v": ["Diseño", ["La torre", "La sabina"]],
   "d": "Con la torre de la iglesia o con la sabina, el nombre del pueblo y su borla."},
  {"id": "placa_sab", "c": "detalles", "n": "Placa del Sabinar de Las Blancas", "p": 7, "img": "placa_sabinar", "real": false, "m": "10 × 7 cm · como una tarjeta grande",
   "d": "La sabina milenaria con la sierra al fondo y el sello del Bosque del Año 2026. Para colgar."},
  {"id": "placa", "c": "detalles", "n": "Placa de la iglesia en relieve", "p": 9.5, "img": "placa", "real": false, "m": "14 × 11 cm · como una postal",
   "d": "La iglesia de San Miguel en relieve con la piedra de las paredes, la torre, la portada y la sierra detrás. Con agujero para colgarla."},
  {"id": "sabina_p", "c": "detalles", "n": "Sabina pequeña", "p": 9.5, "img": "sabina", "real": false, "m": "5,7 cm de alto",
   "d": "La misma sabina milenaria en pequeño, con «Las Blancas» delante y «Bosque del Año 2026» detrás."},
  {"id": "pena_llavero", "c": "penas", "n": "Llavero de peña", "p": 3, "img": "penas", "real": false, "top": "Por unidad", "m": "3,8 × 6,3 cm",
   "nombre": "Escribe el nombre de la peña", "nmax": 40, "nlabel": "Nombre de la peña y año", "nph": "Ej.: Peña Los Tranquis 2027", "qty": "Número de llaveros",
   "d": "Con el nombre de la peña y el año de las fiestas, en el color de la peña. Pon cuántos queréis y se añaden todos de golpe."},
  {"id": "pena_chapa", "c": "penas", "n": "Chapa de peña", "p": 2, "img": "pena", "real": false, "top": "Por unidad", "m": "4 × 4 cm · con imperdible",
   "nombre": "Escribe el nombre de la peña", "nmax": 40, "nlabel": "Nombre de la peña y año", "nph": "Ej.: Peña Los Tranquis 2027", "qty": "Número de chapas",
   "d": "El mismo diseño en chapa redonda para llevar puesta en fiestas."}
];

window.LKZ_WORKS = [
  { t: "Maqueta grande de la plaza", k: "real", d: "Recién salida de la impresora, en negro. También se hace en gris, en blanco o con la iglesia en otro color.",
    f: [["maqueta_real", "Recién impresa"]] }
];

/* Enlaces de WhatsApp de la sección «Algo especial» */
(function () {
  var C = window.LKZ;
  function wa(t) { return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(t); }
  var L = {
    waNombre: "Hola Linkazo Lab 👋 Soy de Puebla de San Miguel. Quiero una pieza con un nombre o una fecha.\nPieza: \nTexto: ",
    waPena: "Hola Linkazo Lab 👋 Quiero llaveros o chapas para mi peña.\nNombre de la peña: \nAño de las fiestas: \nColor: \nCuántos: ",
    waOtro: "Hola Linkazo Lab 👋 Soy de Puebla de San Miguel y tengo una idea: "
  };
  Object.keys(L).forEach(function (id) {
    var a = document.getElementById(id); if (!a) return;
    a.href = wa(L[id]); a.target = "_blank"; a.rel = "noopener";
  });
})();
