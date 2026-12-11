/* ============================================================
   CONFIGURACIÓN DE LA WEB · lo único que hay que tocar a mano
   ============================================================ */
window.LKZ = {
  // WhatsApp donde llegan pedidos e ideas (prefijo 34 sin + ni espacios)
  whatsapp: "34633563555",

  // Aviso de la franja superior. Déjalo en "" para ocultarlo.
  aviso: "",

  // Datos del titular (obligatorios por ley en el aviso legal antes de publicar la web)
  titular: {
    nombre: "Oscar Martínez La Cruz", // Nombre y apellidos
    nif: "54013931H",      // DNI/NIF
    email: "oscarmartinezlacruz07@gmail.com", // Correo de contacto (cambiar por el de la marca cuando exista)
    domicilio: "Valencia (España)", // Dirección o domicilio de contacto (la pide la ley LSSI)
    ciudad: "Valencia"
  },

  // Redes (déjalas en "" si aún no existen y no se mostrarán)
  redes: {
    instagram: "",
    tiktok: "",
    wallapop: "",
    makerworld: "",
    tresdbok: "https://3dbok.com/productores/linkazo-lab/"
  },

  /* COLORES QUE TENGO AHORA (bobinas del taller). Salen como circulitos al elegir color.
     - Bobina nueva: copia una línea y cambia nombre (n), color (hex) y acabado (a).
     - Bobina acabada: pon hay: false (o borra la línea). Para volver a mostrarla, hay: true.
     - a: "brillo" (normal), "mate" o "translucido" (en mate y translúcido se avisa de que
       el tono real puede variar).
     - foto: foto real de una muestra impresa con esa bobina (por ejemplo "color_negro.jpg"
       dentro de img/). Si la pones, se ve al tocar el color en «Colores disponibles». */
  paleta: [
    { n: "Negro",                  hex: "#000000", a: "brillo",      hay: true, foto: "" }, // PLA Basic Negro + PLA Absolute Black
    { n: "Blanco",                 hex: "#FFFFFF", a: "brillo",      hay: true, foto: "" }, // PLA Basic Blanco
    { n: "Gris",                   hex: "#9B9EA0", a: "mate",        hay: true, foto: "" }, // PLA Matte Ash Gray
    { n: "Cian",                   hex: "#0086D6", a: "brillo",      hay: true, foto: "" }, // PLA Basic Cian
    { n: "Rosa",                   hex: "#F7CED7", a: "brillo",      hay: true, foto: "" }, // PLA (pure) rosa
    { n: "Azul bebé",              hex: "#A8C8EC", a: "brillo",      hay: true, foto: "" }, // PLA (pure) Baby Blue
    { n: "Morado",                 hex: "#A7A4E0", a: "mate",        hay: true, foto: "" }, // PETG Matte Violet
    { n: "Verde pino",             hex: "#034638", a: "brillo",      hay: true, foto: "" }, // PETG Basic Pine Green
    { n: "Verde jade translúcido", hex: "#A9DCC4", a: "translucido", hay: true, foto: "dragon_jade_1.jpg" }, // PLA Translucent Light Jade (foto: el dragón impreso con esta bobina)
    { n: "Rosa cereza translúcido",hex: "#F2A7BE", a: "translucido", hay: true, foto: "" }, // PLA Translucent Cherry Pink
    { n: "Gris translúcido",       hex: "#8E8E8E", a: "translucido", hay: true, foto: "" }, // PETG Translucent gris
    { n: "Morado translúcido",     hex: "#D6ABFF", a: "translucido", hay: true, foto: "" }  // PETG Translucent Purple
  ]
};
// Lista de nombres para elegir (sale sola de la paleta; no hace falta tocarla)
window.LKZ.colores = ["Color sorpresa"].concat(window.LKZ.paleta.filter(function (c) { return c.hay; }).map(function (c) { return c.n; }));
