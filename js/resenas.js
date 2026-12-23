/* Linkazo Lab · reseñas de compradores.
   La web solo pide y envía a la hoja de Google de Oscar (resenas-google/Codigo.gs).
   Nunca se mete texto del usuario como HTML: todo va por textContent. */
(function () {
  "use strict";
  var URL_R = window.LKZ && window.LKZ.resenas, sec = document.getElementById("resenas");
  if (!URL_R || !sec) return; // sin buzón configurado, el apartado no se ve
  var $ = function (id) { return document.getElementById(id); };
  sec.hidden = false;
  Array.prototype.forEach.call(document.querySelectorAll("[data-resenas]"), function (e) { e.hidden = false; });

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function estrellas(n) {
    var s = el("span", "stars"); s.setAttribute("role", "img"); s.setAttribute("aria-label", n + " de 5 estrellas");
    for (var i = 1; i <= 5; i++) { var x = el("span", i <= n ? "on" : "", "★"); x.setAttribute("aria-hidden", "true"); s.appendChild(x); }
    return s;
  }
  var MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  function mes(f) { var p = String(f).split("-"); return (MESES[p[1] - 1] || "") + " de " + p[0]; }

  /* ---------- Reseñas publicadas (se piden al acercarse al apartado) ---------- */
  function cerca(nodo, fn) {
    if (!("IntersectionObserver" in window)) return fn();
    var o = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { o.disconnect(); fn(); } }, { rootMargin: "400px" });
    o.observe(nodo);
  }
  function pedir(q) {
    return fetch(URL_R + q, { credentials: "omit" }).then(function (r) { return r.json(); }).then(function (d) { if (!d.ok) throw new Error(d.error); return d; });
  }
  var MUESTRA = 6;
  function tarjeta(r) {
    var c = el("article", "resena"), cab = el("div", "rh");
    cab.appendChild(estrellas(r.estrellas)); cab.appendChild(el("span", "muted fs13", mes(r.fecha)));
    c.appendChild(cab);
    if (r.foto) {
      var ph = el("div", "rph"); c.appendChild(ph);
      cerca(ph, function () {
        pedir("?a=foto&id=" + encodeURIComponent(r.id)).then(function (d) {
          var im = el("img"); im.alt = "Foto del comprador" + (r.producto ? ": " + r.producto : "");
          im.setAttribute("data-info-t", r.producto || "Foto de un comprador");
          im.setAttribute("data-info-d", "«" + r.texto + "» · " + r.nombre);
          im.src = "data:image/jpeg;base64," + d.foto; ph.appendChild(im);
        }).catch(function () { ph.remove(); });
      });
    }
    c.appendChild(el("p", "rt", r.texto));
    c.appendChild(el("p", "rn", r.nombre + (r.producto ? " · " + r.producto : "")));
    if (r.respuesta) { var a = el("div", "rr"); a.appendChild(el("b", "", "Respuesta de Linkazo Lab")); a.appendChild(el("p", "", r.respuesta)); c.appendChild(a); }
    return c;
  }
  function pintar(rs) {
    var L = $("rLista"); L.textContent = "";
    if (!rs.length) { $("rEstado").textContent = "Todavía no hay reseñas. ¿Me has comprado algo? Estrena tú el apartado."; return; }
    var m = rs.reduce(function (s, r) { return s + r.estrellas; }, 0) / rs.length;
    $("rEstado").textContent = "";
    $("rEstado").appendChild(estrellas(Math.floor(m)));
    $("rEstado").appendChild(document.createTextNode(" " + m.toFixed(1).replace(".", ",") + " de 5 · " + rs.length + (rs.length === 1 ? " reseña" : " reseñas")));
    rs.slice(0, MUESTRA).forEach(function (r) { L.appendChild(tarjeta(r)); });
    if (rs.length > MUESTRA) {
      $("rMas").hidden = false;
      $("rMas").addEventListener("click", function () { $("rMas").hidden = true; rs.slice(MUESTRA).forEach(function (r) { L.appendChild(tarjeta(r)); }); });
    }
  }
  cerca(sec, function () {
    $("rEstado").textContent = "Cargando reseñas…";
    pedir("?a=lista").then(function (d) { pintar(d.resenas); })
      .catch(function () { $("rEstado").textContent = "Ahora mismo no se pueden cargar las reseñas. Prueba en un rato."; });
  });

  /* ---------- Formulario ---------- */
  var F = $("rForm"), foto = "", leyendo = false;
  $("rAbrir").addEventListener("click", function () { F.hidden = false; $("rAbrir").hidden = true; $("rCod").focus(); });

  var radios = Array.prototype.slice.call(F.querySelectorAll('input[name="rEst"]'));
  function valor() { var r = radios.filter(function (x) { return x.checked; })[0]; return r ? +r.value : 0; }
  function pintaEst() { var v = valor(); radios.forEach(function (r) { r.parentNode.classList.toggle("on", +r.value <= v); }); }
  radios.forEach(function (r) { r.addEventListener("change", pintaEst); });

  function anonima() { return $("rAnon").checked; }
  function verNombre() { $("rNomBox").hidden = anonima(); }
  [$("rAnon"), $("rConNom")].forEach(function (r) { r.addEventListener("change", verNombre); });

  /* La foto se reduce en el móvil: pesa poco y se pierden los datos ocultos (ubicación, fecha…) */
  function quitarFoto() { foto = ""; $("rFoto").value = ""; $("rPrev").hidden = true; $("rPrevImg").removeAttribute("src"); }
  $("rQuita").addEventListener("click", quitarFoto);
  $("rFoto").addEventListener("change", function () {
    var f = $("rFoto").files[0]; error("");
    if (!f) return quitarFoto();
    leyendo = true;
    var mal = function () { leyendo = false; quitarFoto(); error("No he podido abrir esa foto. Prueba con otra (JPG o PNG)."); };
    var fr = new FileReader();
    fr.onerror = mal;
    fr.onload = function () {
      var im = new Image();
      im.onerror = mal;
      im.onload = function () {
        var k = Math.min(1, 1200 / Math.max(im.naturalWidth, im.naturalHeight)), cv = document.createElement("canvas");
        cv.width = Math.max(1, Math.round(im.naturalWidth * k)); cv.height = Math.max(1, Math.round(im.naturalHeight * k));
        var g = cv.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(im, 0, 0, cv.width, cv.height);
        var u = cv.toDataURL("image/jpeg", 0.8);
        if (u.indexOf("data:image/jpeg") !== 0) return mal();
        foto = u.split(",")[1]; leyendo = false;
        $("rPrevImg").src = u; $("rPrev").hidden = false;
      };
      im.src = fr.result;
    };
    fr.readAsDataURL(f);
  });

  function error(t, id) { $("rErr").textContent = t; if (id) $(id).focus(); }
  var ERR = {
    codigo: "Ese código no me sale. Míralo en el mensaje de WhatsApp de tu pedido (empieza por LKZ-). Si no lo encuentras, pídemelo por WhatsApp.",
    usado: "Ese código ya se ha usado para una reseña. Si quieres cambiarla o dejar otra, escríbeme por WhatsApp.",
    espera: "Ha habido demasiados intentos seguidos. Espera 10 minutos y vuelve a probar.",
    foto: "No he podido guardar la foto. Prueba con otra o envíala sin foto.",
    ocupado: "Hay mucha gente enviando a la vez. Prueba otra vez en un momento."
  };
  // Identifica este envío, para que un reintento no cuente como «código ya usado»
  var envio = Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(16)), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");

  F.addEventListener("submit", function (e) {
    e.preventDefault(); error("");
    var cod = $("rCod").value.toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^LKZ(?=.{5}$)/, "");
    if (!/^[A-Z2-9]{5}$/.test(cod)) return error("Escribe el código de tu pedido, con este formato: LKZ-ABC23.", "rCod");
    if (!valor()) return error("Elige cuántas estrellas le das.", radios[4].id);
    if ($("rTxt").value.trim().length < 5) return error("Cuéntame qué tal con una frase, por corta que sea.", "rTxt");
    if (!anonima() && !$("rNom").value.trim()) return error("Escribe el nombre que quieres que salga, o elige «Anónima».", "rNom");
    if (leyendo) return error("La foto aún se está preparando. Espera un segundo.");
    if (!$("rOk").checked) return error("Marca la casilla para que pueda publicar tu reseña.", "rOk");
    var b = $("rEnv"); b.disabled = true; b.textContent = "Enviando…";
    fetch(URL_R, {
      method: "POST", credentials: "omit", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ codigo: "LKZ-" + cod, estrellas: valor(), texto: $("rTxt").value, producto: $("rProd").value, anonima: anonima(),
        nombre: anonima() ? "" : $("rNom").value, foto: foto, acepta: true, web: $("rWeb").value, envio: envio })
    }).then(function (r) { return r.json(); }).then(function (d) {
      if (d.ok) { F.hidden = true; $("rGracias").hidden = false; $("rGracias").focus(); return; }
      error(ERR[d.error] || "No se ha podido enviar. Prueba otra vez en un momento.", d.error === "codigo" || d.error === "usado" ? "rCod" : null);
    }).catch(function () { error("No hay conexión con el buzón. No has perdido nada: prueba otra vez en un momento."); })
      .then(function () { b.disabled = false; b.textContent = "Enviar reseña"; });
  });
  verNombre();
})();
