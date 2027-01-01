/* ============================================================
   MAQUETAS DE COCHES · apartado «Maquetas de coches para montar»
   ============================================================
   AÑADIR UN COCHE: sube las fotos a img/, copia un bloque { … }, cambia los datos y listo.
   Salen en el orden de esta lista. Para cambiar un precio, cambia el número de "p".

   id      nombre corto sin espacios ni acentos (no repetir)
   n       nombre que ve el cliente. NUNCA la marca, el modelo real ni la película.
   estado  "venta"  → se puede añadir al pedido
           "pronto" → sale como «Próximamente»: no se puede pedir, solo «Avísame»
   p       precio en euros. Sin precio decidido, pon null.
   d       descripción
   datos   lista corta: piezas, escala, medidas…
   cols    colores para elegir (como en la tienda). false = no se elige color
   fotos   [archivo sin .jpg, qué se ve, true si es foto real / false si es imagen del diseño]
           La primera es la portada. Sin fotos ([]) sale un dibujo de «en diseño».

   REGLA: "venta" solo cuando esté impreso, montado y con fotos reales.
   ============================================================ */
window.LKZ_COCHES = [
  {
    id: "kaze_kit", n: "Kaze", estado: "venta", p: 9,
    d: "Deportivo de estilo japonés, como las maquetas de toda la vida: te llegan las piezas en su carta, en un solo color, para separarlas, montarlas con clips y pintarlas a tu gusto. Incluye la herramienta de clips y clips de repuesto.",
    datos: ["Un solo color, para pintar", "Clips, sin pegamento"],
    cols: ["Negro", "Blanco"],
    fotos: [
      ["coche_kaze_1", "Las piezas recién impresas", true],
      ["coche_kaze_2", "La carta de piezas desde arriba", true]
    ]
  },
  {
    id: "gale_kit", n: "Gale", estado: "pronto", p: 12,
    d: "Deportivo de los ochenta con puertas de ala, diseñado desde cero por mí. Puertas que se abren hacia arriba, ruedas que giran, motor bajo la persiana trasera e interior con asientos, volante y salpicadero. Cada bolsa va en su color, así que no hace falta pintarlo.",
    datos: ["79 piezas", "Escala 1:24", "17,6 × 7,9 × 4,7 cm", "Sin pegamento", "Guía de montaje"],
    cols: false,
    fotos: [
      ["coche_gale_1", "Con las puertas abiertas", false],
      ["coche_gale_2", "Delantera", false],
      ["coche_gale_3", "Trasera", false],
      ["coche_gale_4", "Por detrás, con las puertas abiertas", false],
      ["coche_gale_5", "De lado", false]
    ]
  },
  {
    id: "boe_kit", n: "Böe", estado: "pronto", p: 12,
    d: "Compacto deportivo de los ochenta, pequeño y con mucho carácter, diseñado desde cero por mí. Se abren las puertas, el capó y el portón, giran las ruedas y dentro lleva motor, salpicadero, volante y asientos de rayas. Cada bolsa va en su color: solo hay que pintar los intermitentes y el filete rojo de la parrilla.",
    datos: ["101 piezas", "Escala 1:24", "15,9 × 6,8 × 5,9 cm", "Sin pegamento", "Guía de montaje"],
    cols: false,
    fotos: [
      ["coche_boe_1", "Delantera", false],
      ["coche_boe_2", "Con todo abierto", false],
      ["coche_boe_3", "Trasera", false],
      ["coche_boe_4", "Por detrás, con todo abierto", false],
      ["coche_boe_5", "El motor, con el capó abierto", false]
    ]
  }
];
