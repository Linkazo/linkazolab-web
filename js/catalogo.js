/* ============================================================
   CATÁLOGO · para cambiar un precio, cambia el número de "p".
   Precios calculados el 02/12/2026 (los 21 añadidos el 07/12/2026, igual) con la calculadora de Linkazo Lab (modo Cliente:
   6 €/h de trabajo, 20 % de margen, mínimo 3 €, PLA 15 €/kg) con los gramos y tiempos
   reales de Bambu Studio de cada tanda.
   c: categoría · p: precio · img: foto en img/ · real: true = foto de la pieza impresa
   (salen primero) · nombre: se personaliza · pack: [unidades, precio del pack]
   ============================================================ */
window.LKZ_CATS = [
  ["navidad","Navidad"],
  ["articulados","Articulados"],
  ["antiestres","Antiestrés"],
  ["hogar","Hogar y regalo"],
  ["escritorio","Escritorio y juegos"]
];

window.LKZ_CATALOGO = [
  {"id": "belen", "c": "navidad", "n": "Belén nórdico", "p": 11, "img": "pg_belen", "real": false, "top": "Navidad", "d": "José, María, el Niño en su pesebre, los tres Reyes con sus regalos, el ángel, el buey, la mula y una oveja, con el establo de tejas y su estrella cometa. Estilo nórdico, con cenefa de corazones. Unos 16 cm de alto."},
  {"id": "copos", "c": "navidad", "n": "Copos de nieve (pack de 4)", "p": 3, "img": "pg_copos", "real": false, "d": "Cuatro copos distintos para colgar en el árbol, la ventana o un regalo."},
  {"id": "adorno_nombre", "c": "navidad", "n": "Adorno con nombre", "p": 3, "img": "pg_adornos_nombre", "real": false, "nombre": true, "d": "Adorno para el árbol con el nombre que elijas. Un detalle para cada persona de la familia."},
  {"id": "farolillo", "c": "navidad", "n": "Farolillo de luz", "p": 4, "img": "pg_farolillo", "real": false, "d": "Farolillo decorativo que reparte la luz con un brillo suave. Para vela LED (no incluida)."},
  {"id": "huevo_dragon", "c": "articulados", "n": "Huevo de dragón", "p": 5, "img": "pg_huevo_dragon", "real": false, "top": "Novedad", "d": "Huevo con escamas cuyos anillos giran por separado. Bonito de decoración y entretenido de tocar."},
  {"id": "lagartija", "c": "articulados", "n": "Lagartija articulada", "p": 3, "img": "pg_lagartija", "real": false, "d": "Se mueve como una de verdad: todo el cuerpo es articulado. Divertida para pequeños y mayores."},
  {"id": "dragon", "c": "articulados", "n": "Dragón articulado", "p": 4, "img": "pg_dragon_articulado", "real": false, "d": "Dragón flexible que se mueve y se enrosca. No para quieto en las manos."},
  {"id": "pulpo", "c": "articulados", "n": "Pulpo articulado", "p": 4.5, "img": "pg_pulpo_articulado", "real": false, "d": "Pulpo con tentáculos que se mueven. Gracioso para decorar y para juguetear."},
  {"id": "ajolote", "c": "articulados", "n": "Ajolote articulado", "p": 4, "img": "pg_ajolote_articulado", "real": false, "d": "Ajolote con cuerpo y cola articulados. Pequeño, simpático y muy tocable."},
  {"id": "serpiente", "c": "articulados", "n": "Serpiente articulada", "p": 4, "img": "pg_serpiente_articulada", "real": false, "d": "Serpiente que se enrosca y se mueve como una de verdad."},
  {"id": "estrella_mar", "c": "articulados", "n": "Estrella de mar", "p": 4, "img": "pg_estrella_mar", "real": false, "d": "Estrella de mar con los brazos articulados. Pequeña y agradable de tocar."},
  {"id": "rueda_bolsillo", "c": "antiestres", "n": "Rueda de bolsillo", "p": 3, "img": "pg_rueda_bolsillo", "real": false, "d": "Llavero con anillos que giran en silencio. Para calmar los nervios en clase o en el trabajo."},
  {"id": "deslizador", "c": "antiestres", "n": "Deslizador con clics", "p": 3, "img": "pg_deslizador_bolsillo", "real": false, "d": "Llavero que se desliza con un clic suave. Mantiene las manos ocupadas."},
  {"id": "cubo_infinito", "c": "antiestres", "n": "Cubo infinito", "p": 3.5, "img": "pg_cubo_infinito", "real": false, "d": "Cubo que se pliega y se despliega sin fin. Engancha y relaja."},
  {"id": "anillos", "c": "antiestres", "n": "Anillos giroscopio", "p": 3, "img": "pg_anillos_giroscopio", "real": false, "d": "Anillos que giran unos dentro de otros. Hipnótico de ver y de tocar."},
  {"id": "planetario", "c": "antiestres", "n": "Engranaje planetario", "p": 3, "img": "pg_fidget_planetario", "real": false, "d": "Mueves uno y giran todos los engranajes a la vez. Relaja y entretiene."},
  {"id": "clics", "c": "antiestres", "n": "Rueda de clics", "p": 3, "img": "pg_rueda_de_clics", "real": false, "d": "Rueda que hace clic a cada paso. Para quien no para de mover las manos."},
  {"id": "joystick", "c": "antiestres", "n": "Joystick arcade", "p": 3, "img": "pg_joystick_arcade_v2", "real": false, "d": "Mini palanca de recreativa para mover entre los dedos."},
  {"id": "palanca", "c": "antiestres", "n": "Palanca de cambios", "p": 3, "img": "pg_palanca_cambios", "real": false, "d": "Mini caja de cambios con las marchas en H, como la de un coche. Para los amantes del motor."},
  {"id": "llavero_nombre", "c": "hogar", "n": "Llavero con nombre", "p": 3, "img": "pg_llaveros_nombre", "real": false, "nombre": true, "pack": [2, 5], "top": "2 por 5 €", "d": "Tu nombre en letra redonda, con anilla. Un detalle perfecto para regalar."},
  {"id": "jarron", "c": "hogar", "n": "Jarrón de nervios", "p": 5, "img": "pg_jarron", "real": false, "d": "Jarrón decorativo con nervios que juegan con la luz. Para flores secas o artificiales."},
  {"id": "maceta", "c": "hogar", "n": "Maceta autorriego", "p": 10, "img": "pg_maceta_autorriego", "real": false, "d": "Tiene un depósito de agua abajo: la planta bebe sola durante días y no tienes que estar pendiente."},
  {"id": "organizador", "c": "hogar", "n": "Organizador panal", "p": 7, "img": "pg_organizador", "real": false, "d": "Módulos hexagonales para bolis, pinceles o herramientas. Deja la mesa ordenada."},
  {"id": "caja_cartas", "c": "hogar", "n": "Caja para cartas", "p": 5.5, "img": "pg_caja_cartas", "real": false, "d": "Caja para guardar una baraja o tus cartas coleccionables."},
  {"id": "pinzas", "c": "hogar", "n": "Pinzas para bolsas (pack de 6)", "p": 5.5, "img": "pg_pinza_bolsas", "real": false, "d": "Seis pinzas para cerrar bien las bolsas de patatas, café o congelados."},
  {"id": "organizador_gridfinity", "c": "hogar", "n": "Organizador de cajón modular", "p": 5.5, "img": "pg_organizador_gridfinity", "real": false, "top": "Novedad", "d": "Base de 3 x 3 casillas y cajitas que encajan donde quieras. Cambias el orden del cajón en un momento: tornillos, pinceles, material de oficina o de costura."},
  {"id": "soporte_auriculares", "c": "escritorio", "n": "Soporte de auriculares", "p": 6.5, "img": "pg_soporte_auriculares", "real": false, "d": "Columna estilizada con apoyo ancho y redondeado que no marca la diadema. Si lo quieres con nombre en la base, dímelo en el mensaje."},
  {"id": "torre_dados", "c": "escritorio", "n": "Torre de dados con bandeja", "p": 10.0, "img": "pg_torre_dados", "real": false, "top": "Novedad", "d": "Torre con almenas para tirar los dados de rol o de juegos de mesa: bajan rebotando por dentro y salen a la bandeja. Las rampas se sacan para limpiar."},
  {"id": "dispensador_pilas", "c": "hogar", "n": "Dispensador de pilas AA y AAA", "p": 8.0, "img": "pg_dispensador_pilas", "real": false, "d": "Las pilas se guardan en fila y caen solas a la bandeja: coges una y baja la siguiente. Sabes de un vistazo cuántas te quedan."},
  {"id": "organizador_switch_sd", "c": "escritorio", "n": "Organizador de juegos y tarjetas SD", "p": 5.5, "img": "pg_organizador_switch_sd", "real": false, "d": "Escalonado para ver todo de un vistazo: 12 cartuchos de consola, 6 tarjetas SD y 8 microSD, cada uno en su ranura."},
  {"id": "atril_expositor", "c": "hogar", "n": "Atril expositor (pack de 4)", "p": 6.0, "img": "pg_atril_expositor", "real": false, "d": "Para enseñar un plato, un cuadro pequeño, un libro o una carta. Respaldo con ventanas, discreto y estable."},
  {"id": "organizador_cables", "c": "escritorio", "n": "Organizador de cables + 3 enrolladores", "p": 4.5, "img": "pg_organizador_cables", "real": false, "d": "Cinco cables sujetos en el borde de la mesa para que no se caigan al suelo, y tres enrolladores para auriculares o cargadores."},
  {"id": "elevador_portatil", "c": "escritorio", "n": "Elevadores de portátil (par)", "p": 4.5, "img": "pg_elevador_portatil", "real": false, "d": "Dos cuñas que levantan la parte de atrás del portátil: mejor postura y mejor ventilación. Caben en la mochila."},
  {"id": "sujetalibros_montanas", "c": "hogar", "n": "Sujetalibros Montañas (par)", "p": 8.5, "img": "pg_sujetalibros_montanas", "real": false, "d": "Silueta de montañas con luna para la estantería. Con las cumbres en blanco, como nevadas, si quieres."},
  {"id": "bandeja_hoja", "c": "hogar", "n": "Bandeja joyero hoja", "p": 4.5, "img": "pg_bandeja_hoja", "real": false, "d": "Bandeja con forma de hoja para anillos, pendientes y llaves pequeñas, con un cono para los anillos."},
  {"id": "portalapices_nombre", "c": "hogar", "n": "Portalápices con nombre", "p": 6.5, "img": "pg_portalapices_nombre", "real": false, "nombre": true, "d": "Bote para lápices y rotuladores con el nombre que elijas en relieve. Para el cole, la oficina o para regalar."},
  {"id": "placa_escritorio", "c": "escritorio", "n": "Placa de escritorio con nombre", "p": 5.0, "img": "pg_placa_escritorio", "real": false, "nombre": true, "nmax": 18, "d": "Placa con nombre y cargo, con su peana. Para la oficina, el despacho o un regalo de empresa. Indica el cargo en el mensaje."},
  {"id": "colgador_llaves", "c": "hogar", "n": "Colgador de llaves", "p": 5.0, "img": "pg_colgador_llaves", "real": false, "nombre": "Escribe el texto que quieres", "nlabel": "Texto (máx. 14 letras)", "nph": "Llaves", "d": "Colgador de pared con cuatro ganchos y el texto que quieras. Para la entrada de casa."},
  {"id": "colgador_correa_mascota", "c": "hogar", "n": "Colgador de correa con el nombre de tu mascota", "p": 5.0, "img": "pg_colgador_correa_mascota", "real": false, "nombre": true, "nph": "Nombre de tu mascota", "d": "Para la correa, el arnés y las bolsitas, con el nombre de tu perro y huellas."},
  {"id": "marcadores_plantas", "c": "hogar", "n": "Marcadores de plantas aromáticas (6)", "p": 4.0, "img": "pg_marcadores_plantas", "real": false, "d": "Seis marcadores para el huerto o las macetas: albahaca, romero, menta, perejil, tomillo y cilantro."},
  {"id": "lampara_nombre", "c": "hogar", "n": "Lámpara con nombre", "p": 8.0, "img": "pg_lampara_nombre", "real": false, "top": "Novedad", "nombre": true, "d": "Caja de luz con el nombre, estrellas, luna y colinas: apagada no se ve nada y al encenderla aparece el dibujo. Con dos velas LED."},
  {"id": "pendientes_geometricos", "c": "hogar", "n": "Pendientes geométricos", "p": 2.0, "img": "pg_pendientes_geometricos", "real": false, "v": ["Diseño", ["Arco", "Panal", "Gota facetada"]], "d": "Tres diseños ligeros (arco, panal y gota facetada), de 1 a 1,5 g cada uno, en uno o dos colores. Precio por par, con ganchos."},
  {"id": "sujetacartas", "c": "escritorio", "n": "Sujetacartas para jugar", "p": 5.0, "img": "pg_sujetacartas", "real": false, "d": "Dos filas en abanico para tener las cartas a la vista sin sujetarlas con la mano. Ideal para niños y mayores. Vale para baraja española y de póker."},
  {"id": "escurre_estropajos", "c": "hogar", "n": "Escurre-estropajos con desagüe", "p": 5.5, "img": "pg_escurre_estropajos", "real": false, "cols": ["Verde pino", "Gris translúcido", "Violeta"], "d": "Bandeja para el estropajo con nervios y suelo inclinado: el agua sale por el pico al fregadero. Con vaso para el cepillo. En PETG."},
  {"id": "expositor_coches", "c": "hogar", "n": "Expositor de pared para 6 coches", "p": 7.0, "img": "pg_expositor_coches", "real": false, "d": "Estantería de pared para coches a escala 1:64, con tope delantero para que no se caigan. Los módulos se pueden juntar."},
  {"id": "casita_navidad", "c": "navidad", "n": "Casita de Navidad con luz", "p": 5.5, "img": "pg_casita_navidad", "real": false, "d": "Casita para poner sobre una vela LED: la luz sale por las ventanas y la puerta. Con tejado nevado si quieres. Vela incluida."},
  {"id": "capibara_mandarina", "c": "hogar", "n": "Capibara con mandarina", "p": 4.0, "img": "pg_capibara_mandarina", "real": false, "d": "Capibara tranquilo con su mandarina en la cabeza, para la mesa o la estantería."}
];
