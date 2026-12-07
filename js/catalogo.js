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
  {"id": "llavero_ajolote", "c": "articulados", "n": "Llavero ajolote articulado", "p": 3, "img": "pg_llavero_ajolote", "real": false, "pack": [2, 5], "packG": "llav_art", "packN": "Llaveros articulados", "top": "2 por 5 €", "d": "Ajolote pequeñito con branquias y patitas que mueve la cola en cada articulación. Sale ya montado y lleva anilla para las llaves. Unos 7,7 cm."},
  {"id": "llavero_gecko", "c": "articulados", "n": "Llavero gecko articulado", "p": 3, "img": "pg_llavero_gecko", "real": false, "pack": [2, 5], "packG": "llav_art", "packN": "Llaveros articulados", "top": "2 por 5 €", "d": "Gecko con dedos de ventosa que menea la cola y el cuello. Sale ya montado y lleva anilla para las llaves. Unos 8 cm."},
  {"id": "llavero_tiburon", "c": "articulados", "n": "Llavero tiburón articulado", "p": 3, "img": "pg_llavero_tiburon", "real": false, "pack": [2, 5], "packG": "llav_art", "packN": "Llaveros articulados", "top": "2 por 5 €", "d": "Tiburón con su aleta que mueve la cola como si nadara. Sale ya montado y lleva anilla para las llaves. Unos 9 cm."},
  {"id": "llavero_dragon", "c": "articulados", "n": "Llavero dragón articulado", "p": 3, "img": "pg_llavero_dragon", "real": false, "pack": [2, 5], "packG": "llav_art", "packN": "Llaveros articulados", "top": "2 por 5 €", "d": "Dragón con alas, cuernos y cola de flecha que se mueve en cada articulación; las patas delanteras asoman por debajo de las alas. Lleva anilla para las llaves. Unos 9 cm."},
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
  {"id": "organizador", "c": "hogar", "n": "Organizador panal", "p": 7, "img": "pg_organizador", "real": false, "d": "Módulos hexagonales para bolis, pinceles o herramientas. Deja la mesa ordenada."},
  {"id": "organizador_switch_sd", "c": "escritorio", "n": "Organizador de juegos y tarjetas SD", "p": 5.5, "img": "pg_organizador_switch_sd", "real": false, "d": "Escalonado para ver todo de un vistazo: 12 cartuchos de consola, 6 tarjetas SD y 8 microSD, cada uno en su ranura."},
  {"id": "atril_expositor", "c": "hogar", "n": "Atril expositor (pack de 4)", "p": 6.0, "img": "pg_atril_expositor", "real": false, "d": "Para enseñar un plato, un cuadro pequeño, un libro o una carta. Respaldo con ventanas, discreto y estable."},
  {"id": "bandeja_hoja", "c": "hogar", "n": "Bandeja joyero hoja", "p": 4.5, "img": "pg_bandeja_hoja", "real": false, "d": "Bandeja con forma de hoja para anillos, pendientes y llaves pequeñas, con un cono para los anillos."},
  {"id": "portalapices_nombre", "c": "hogar", "n": "Portalápices con nombre", "p": 6.5, "img": "pg_portalapices_nombre", "real": false, "nombre": true, "d": "Bote para lápices y rotuladores con el nombre que elijas en relieve. Para el cole, la oficina o para regalar."},
  {"id": "placa_escritorio", "c": "escritorio", "n": "Placa de escritorio con nombre", "p": 5.0, "img": "pg_placa_escritorio", "real": false, "nombre": true, "nmax": 18, "d": "Placa con nombre y cargo, con su peana. Para la oficina, el despacho o un regalo de empresa. Indica el cargo en el mensaje."},
  {"id": "marcadores_plantas", "c": "hogar", "n": "Marcadores de plantas aromáticas (6)", "p": 4.0, "img": "pg_marcadores_plantas", "real": false, "d": "Seis marcadores para el huerto o las macetas: albahaca, romero, menta, perejil, tomillo y cilantro."},
  {"id": "pendientes_geometricos", "c": "hogar", "n": "Pendientes geométricos", "p": 2.0, "img": "pg_pendientes_geometricos", "real": false, "v": ["Diseño", ["Arco", "Panal", "Gota facetada"]], "d": "Tres diseños ligeros (arco, panal y gota facetada), de 1 a 1,5 g cada uno, en uno o dos colores. Precio por par, con ganchos."},
  {"id": "expositor_coches", "c": "hogar", "n": "Expositor de pared para 6 coches", "p": 7.0, "img": "pg_expositor_coches", "real": false, "d": "Estantería de pared para coches a escala 1:64, con tope delantero para que no se caigan. Los módulos se pueden juntar."},
  {"id": "capibara_mandarina", "c": "hogar", "n": "Capibara con mandarina", "p": 4.0, "img": "pg_capibara_mandarina", "real": false, "d": "Capibara tranquilo con su mandarina en la cabeza, para la mesa o la estantería."}
];
