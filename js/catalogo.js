/* ============================================================
   CATÁLOGO · para cambiar un precio, cambia el número de "p".
   c: categoría · p: precio en € · img: foto en img/ · r: true = imagen del diseño (render)
   nombre: true = se personaliza con un nombre · pack: [unidades, precio del pack]
   top: etiqueta opcional ("Nuevo", "Más vendido"...)
   ============================================================ */
window.LKZ_CATS = [
  ["navidad","Navidad"],
  ["articulados","Articulados"],
  ["antiestres","Antiestrés"],
  ["hogar","Hogar y regalo"]
];

window.LKZ_CATALOGO = [
  // Navidad
  {id:"belen", c:"navidad", n:"Belén nórdico", p:24, img:"pg_belen", r:true, top:"Navidad",
   d:"José, María, el Niño, los tres Reyes y el establo. Figuras minimalistas de estilo nórdico."},
  {id:"copos", c:"navidad", n:"Copos de nieve (pack de 4)", p:6, img:"pg_copos", r:true,
   d:"Cuatro copos distintos para colgar del árbol, la ventana o un regalo."},
  {id:"adorno_nombre", c:"navidad", n:"Adorno con nombre", p:3.5, img:"pg_adornos_nombre", r:true, nombre:true,
   d:"Adorno para colgar del árbol con el nombre que quieras. Ideal para cada miembro de la familia."},
  {id:"farolillo", c:"navidad", n:"Farolillo de luz", p:9, img:"pg_farolillo", r:true,
   d:"Pantalla translúcida con nervios que reparte la luz. Para vela LED (no incluida)."},

  // Articulados
  {id:"huevo_dragon", c:"articulados", n:"Huevo de dragón", p:10, img:"pg_huevo_dragon", r:true, top:"Novedad",
   d:"Huevo con escamas que gira por anillos. Sale de la impresora ya montado."},
  {id:"lagartija", c:"articulados", n:"Lagartija articulada", p:7, img:"pg_lagartija", r:true,
   d:"Cada parte del cuerpo se mueve. Impresa de una sola vez, sin montaje."},
  {id:"dragon", c:"articulados", n:"Dragón articulado", p:7, img:"pg_dragon_articulado", r:true,
   d:"Dragón flexible que se mueve como una serpiente. Sin piezas sueltas."},
  {id:"pulpo", c:"articulados", n:"Pulpo articulado", p:7, img:"pg_pulpo_articulado", r:true,
   d:"Tentáculos articulados que se mueven sin parar."},
  {id:"ajolote", c:"articulados", n:"Ajolote articulado", p:5, img:"pg_ajolote_articulado", r:true,
   d:"El ajolote más simpático, con cola y cuerpo articulados."},
  {id:"serpiente", c:"articulados", n:"Serpiente articulada", p:5, img:"pg_serpiente_articulada", r:true,
   d:"Serpiente de 14 tramos que se enrosca y se mueve."},
  {id:"estrella_mar", c:"articulados", n:"Estrella de mar", p:5, img:"pg_estrella_mar", r:true,
   d:"Brazos articulados. Pequeña, ligera y muy agradable de tocar."},

  // Antiestrés
  {id:"rueda_bolsillo", c:"antiestres", n:"Rueda de bolsillo", p:3, img:"pg_rueda_bolsillo", r:true,
   d:"Llavero silencioso con anillos que giran. Para clase, la oficina o el bolsillo."},
  {id:"deslizador", c:"antiestres", n:"Deslizador con clics", p:3.5, img:"pg_deslizador_bolsillo", r:true,
   d:"Desliza y hace clic. Funciona sin imanes ni muelles."},
  {id:"cubo_infinito", c:"antiestres", n:"Cubo infinito", p:6, img:"pg_cubo_infinito", r:true,
   d:"Se pliega y se despliega sin fin. Un clásico antiestrés."},
  {id:"anillos", c:"antiestres", n:"Anillos giroscopio", p:5, img:"pg_anillos_giroscopio", r:true,
   d:"Anillos que giran unos dentro de otros. Hipnótico."},
  {id:"planetario", c:"antiestres", n:"Fidget planetario", p:5, img:"pg_fidget_planetario", r:true,
   d:"Engranajes que giran a la vez como un sistema planetario."},
  {id:"clics", c:"antiestres", n:"Rueda de clics", p:4, img:"pg_rueda_de_clics", r:true,
   d:"Gira y hace clic en cada paso. Muy adictiva."},
  {id:"joystick", c:"antiestres", n:"Joystick arcade", p:4, img:"pg_joystick_arcade_v2", r:true,
   d:"Mini palanca de recreativa para tener entre los dedos."},
  {id:"palanca", c:"antiestres", n:"Palanca de cambios", p:7, img:"pg_palanca_cambios", r:true,
   d:"Mini caja de cambios en H. Para los que les gusta el motor."},

  // Hogar y regalo
  {id:"llavero_nombre", c:"hogar", n:"Llavero con nombre", p:3, img:"pg_llaveros_nombre", r:true, nombre:true, pack:[2,5], top:"2 por 5 €",
   d:"Tu nombre en letra redonda, con anilla. Un detalle perfecto para regalar."},
  {id:"jarron", c:"hogar", n:"Jarrón de nervios", p:10, img:"pg_jarron", r:true,
   d:"Jarrón decorativo con nervios que juegan con la luz. Para flores secas."},
  {id:"maceta", c:"hogar", n:"Maceta autorriego", p:14, img:"pg_maceta_autorriego", r:true,
   d:"Depósito de agua y mecha: la planta bebe sola durante días."},
  {id:"organizador", c:"hogar", n:"Organizador panal", p:11, img:"pg_organizador", r:true,
   d:"Módulos hexagonales para bolis, pinceles o herramientas."},
  {id:"caja_cartas", c:"hogar", n:"Caja para cartas", p:8, img:"pg_caja_cartas", r:true,
   d:"Caja telescópica para una baraja o cartas coleccionables."},
  {id:"pinzas", c:"hogar", n:"Pinzas para bolsas (pack de 6)", p:6, img:"pg_pinza_bolsas", r:true,
   d:"Cierran bien las bolsas de patatas, café o congelados."}
];
