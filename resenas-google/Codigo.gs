/* ============================================================
   LINKAZO LAB · Buzón de reseñas (Google Apps Script)
   Va pegado dentro de una hoja de cálculo de Google.
   - Recibe las reseñas de la web y comprueba el código de pedido.
   - Las guarda en la pestaña «Reseñas» SIN publicar.
   - La web solo enseña las que tienen marcada la casilla «Publicar».
   Instrucciones: LEEME_RESENAS.md
   ============================================================ */
var H_COD = "Códigos", H_RES = "Reseñas", CARPETA = "Linkazo Lab · Fotos de reseñas";
var CAB_COD = ["Código", "Cliente", "Qué compró", "Usado el"];
var CAB_RES = ["Fecha", "Publicar", "Estrellas", "Nombre en la web", "Opinión", "Producto", "Foto", "Tu respuesta", "Código", "Cliente", "ID"];
var LETRAS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
var MAX_FALLOS = 30;        // códigos erróneos permitidos cada 10 minutos (freno a bots)
var MAX_FOTO = 1500000;     // bytes

function onOpen() {
  SpreadsheetApp.getUi().createMenu("Linkazo Lab")
    .addItem("Crear código nuevo", "crearCodigo")
    .addItem("Preparar la hoja (primera vez)", "preparar")
    .addToUi();
}

/* Crea las dos pestañas. Se puede repetir sin perder nada. */
function preparar() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  PropertiesService.getScriptProperties().setProperty("HOJA", ss.getId());
  hoja_(ss, H_COD, CAB_COD);
  hoja_(ss, H_RES, CAB_RES);
  carpeta_();
}
function hoja_(ss, nombre, cab) {
  var h = ss.getSheetByName(nombre);
  if (!h) {
    h = ss.insertSheet(nombre);
    h.getRange(1, 1, 1, cab.length).setValues([cab]).setFontWeight("bold");
    h.setFrozenRows(1);
  }
  return h;
}
function libro_() {
  var id = PropertiesService.getScriptProperties().getProperty("HOJA");
  if (!id) throw new Error("Falta ejecutar «preparar»");
  return SpreadsheetApp.openById(id);
}
function carpeta_() {
  var props = PropertiesService.getScriptProperties(), id = props.getProperty("CARPETA");
  if (id) return DriveApp.getFolderById(id);
  var c = DriveApp.createFolder(CARPETA);
  props.setProperty("CARPETA", c.getId());
  return c;
}

/* Menú: código para quien no pidió por la web */
function crearCodigo() {
  var h = libro_().getSheetByName(H_COD), s = "";
  var azar = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid() + Utilities.getUuid());
  for (var i = 0; i < 5; i++) s += LETRAS.charAt((azar[i] + 256) % LETRAS.length);
  h.appendRow(["LKZ-" + s, "", "", ""]);
  SpreadsheetApp.getUi().alert("Código nuevo: LKZ-" + s + "\n\nEstá en la última fila de «Códigos». Apunta ahí el cliente y dáselo.");
}

/* ---------- La web pide las reseñas publicadas ---------- */
function doGet(e) {
  var p = (e && e.parameter) || {};
  try {
    if (p.a === "foto") return json_(foto_(String(p.id || "")));
    var cache = CacheService.getScriptCache(), txt = cache.get("lista");
    if (!txt) {
      txt = JSON.stringify({ ok: true, resenas: lista_() });
      if (txt.length < 30000) cache.put("lista", txt, 300);
    }
    return ContentService.createTextOutput(txt).setMimeType(ContentService.MimeType.JSON);
  } catch (err) { console.error(err); return json_({ ok: false, error: "servidor" }); }
}
function filas_() {
  var h = libro_().getSheetByName(H_RES), n = h.getLastRow() - 1;
  return n > 0 ? h.getRange(2, 1, n, CAB_RES.length).getValues() : [];
}
/* Solo salen los campos públicos: nunca el código ni el cliente */
function lista_() {
  return filas_().filter(function (f) { return f[1] === true; }).map(function (f) {
    return {
      id: String(f[10]), fecha: Utilities.formatDate(new Date(f[0]), "Europe/Madrid", "yyyy-MM"),
      estrellas: Number(f[2]), nombre: String(f[3]), texto: String(f[4]),
      producto: String(f[5]), foto: !!f[6], respuesta: String(f[7] || "")
    };
  }).reverse().slice(0, 100);
}
function foto_(id) {
  var f = filas_().filter(function (x) { return x[1] === true && String(x[10]) === id && x[6]; })[0];
  if (!f) return { ok: false, error: "no_existe" };
  var m = String(f[6]).match(/[-\w]{20,}/);
  return { ok: true, foto: Utilities.base64Encode(DriveApp.getFileById(m[0]).getBlob().getBytes()) };
}

/* ---------- La web envía una reseña ---------- */
function doPost(e) {
  try {
    var txt = (e && e.postData && e.postData.contents) || "";
    if (!txt || txt.length > MAX_FOTO * 1.4 + 10000) return json_({ ok: false, error: "datos" });
    var d;
    try { d = JSON.parse(txt); } catch (x) { return json_({ ok: false, error: "datos" }); }
    return json_(recibir_(d || {}));
  } catch (err) { console.error(err); return json_({ ok: false, error: "servidor" }); }
}
function recibir_(d) {
  if (d.web) return { ok: true };                       // casilla trampa: solo la rellenan los bots
  var est = Number(d.estrellas), texto = limpia_(d.texto, 800, true), producto = limpia_(d.producto, 60);
  var anon = d.anonima !== false, nombre = anon ? "" : limpia_(d.nombre, 40), envio = String(d.envio || "");
  if (!(est >= 1 && est <= 5 && est === Math.floor(est)) || texto.length < 5 || (!anon && !nombre) ||
      d.acepta !== true || !/^[a-f0-9]{32}$/.test(envio)) return { ok: false, error: "datos" };
  var bytes = null;
  if (d.foto) {
    try { bytes = Utilities.base64Decode(String(d.foto)); } catch (x) { return { ok: false, error: "foto" }; }
    var jpg = (bytes[0] & 255) === 0xFF && (bytes[1] & 255) === 0xD8 && (bytes[2] & 255) === 0xFF;
    if (!jpg || bytes.length > MAX_FOTO) return { ok: false, error: "foto" };
  }

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { ok: false, error: "ocupado" };
  try {
    var cache = CacheService.getScriptCache(), fallos = Number(cache.get("fallos") || 0);
    if (fallos >= MAX_FALLOS) return { ok: false, error: "espera" };
    var libro = libro_(), hc = libro.getSheetByName(H_COD), cod = codigo_(d.codigo), n = hc.getLastRow() - 1;
    var cods = n > 0 ? hc.getRange(2, 1, n, CAB_COD.length).getValues() : [], fila = -1;
    for (var i = 0; i < cods.length && cod; i++) if (codigo_(cods[i][0]) === cod) { fila = i; break; }
    if (fila < 0) { cache.put("fallos", String(fallos + 1), 600); return { ok: false, error: "codigo" }; }
    if (cods[fila][3]) {
      // si se cortó la conexión y el navegador reintenta el mismo envío, no es un error
      var repe = filas_().some(function (f) { return String(f[10]) === envio; });
      return repe ? { ok: true } : { ok: false, error: "usado" };
    }

    var ahora = new Date(), enlace = "";
    if (bytes) {
      var file = carpeta_().createFile(Utilities.newBlob(bytes, "image/jpeg", cod + ".jpg"));
      enlace = "https://drive.google.com/file/d/" + file.getId() + "/view";
    }
    var hr = libro.getSheetByName(H_RES);
    hr.appendRow([ahora, false, est, anon ? "Anónimo" : celda_(nombre), celda_(texto), celda_(producto), enlace, "", cod, celda_(cods[fila][1]), envio]);
    hr.getRange(hr.getLastRow(), 2).insertCheckboxes();
    hc.getRange(fila + 2, 4).setValue(ahora);
    SpreadsheetApp.flush();
    try {
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(), "Reseña nueva en Linkazo Lab: " + est + " de 5",
        (anon ? "Anónima" : nombre) + (producto ? " · " + producto : "") + "\n\n" + texto + "\n\n" + (enlace ? "Foto: " + enlace + "\n\n" : "") +
        "Para publicarla, marca la casilla «Publicar» en la hoja:\n" + libro.getUrl());
    } catch (x) { console.error(x); }                   // si falla el aviso, la reseña ya está guardada
    return { ok: true };
  } finally { lock.releaseLock(); }
}

/* ---------- Ayudas ---------- */
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function codigo_(s) {
  var m = String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "").match(/^(?:LKZ)?([A-Z2-9]{5})$/);
  return m ? "LKZ-" + m[1] : "";
}
function limpia_(s, max, lineas) {
  s = String(s == null ? "" : s).replace(/\r\n?/g, "\n").replace(lineas ? /[\u0000-\u0009\u000b-\u001f\u007f]/g : /[\u0000-\u001f\u007f]/g, " ");
  return s.replace(/\n{3,}/g, "\n\n").trim().slice(0, max);
}
// Un texto que empieza por = + - @ se guardaría como fórmula: el apóstrofo lo deja como texto
function celda_(s) { s = String(s == null ? "" : s); return /^[=+\-@']/.test(s) ? "'" + s : s; }
