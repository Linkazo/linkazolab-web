/* Linkazo Lab · lógica de la tienda. Sin servidor, sin cookies, sin librerías.
   Nunca se mete texto del usuario como HTML: todo va por textContent. */
(function () {
  "use strict";
  var C = window.LKZ, CAT = window.LKZ_CATALOGO, CATS = window.LKZ_CATS;
  var $ = function (id) { return document.getElementById(id); };
  var eur = function (n) { return n.toFixed(2).replace(".", ",") + " €"; };
  var byId = {}; CAT.forEach(function (p) { byId[p.id] = p; });

  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "text") e.textContent = attrs[k];
      else if (k === "class") e.className = attrs[k];
      else e.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (k) { if (k) e.appendChild(typeof k === "string" ? document.createTextNode(k) : k); });
    return e;
  }
  function clean(s, max) { return String(s || "").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max || 200); }
  function cleanMulti(s, max) { return String(s || "").replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ").trim().slice(0, max || 1200); }
  function wa(text) { return "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(text); }
  function openWA(text) { var a = el("a", { href: wa(text), target: "_blank", rel: "noopener" }); document.body.appendChild(a); a.click(); a.remove(); }
  function toast(msg) { var t = $("toast"); t.textContent = msg; t.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(function () { t.hidden = true; }, 2200); }

  /* ---------- Aviso, pie y redes ---------- */
  if (C.aviso) { // texto fijo de config.js (lo escribe Oscar), admite <b>
    var av = $("aviso"); av.hidden = false;
    C.aviso.split(/(<b>.*?<\/b>)/).forEach(function (part) {
      var m = part.match(/^<b>(.*)<\/b>$/); av.appendChild(m ? el("b", { text: m[1] }) : document.createTextNode(part));
    });
  }
  $("yr").textContent = new Date().getFullYear();
  $("waFoot").href = wa("Hola Linkazo Lab 👋");
  $("waFoot").target = "_blank"; $("waFoot").rel = "noopener";
  if (C.titular.email) $("mailFoot").appendChild(el("a", { href: "mailto:" + C.titular.email, text: C.titular.email }));
  var RN = { instagram: "Instagram", tiktok: "TikTok", wallapop: "Wallapop", makerworld: "MakerWorld", tresdbok: "3dbok" };
  Object.keys(RN).forEach(function (k) { if (C.redes[k]) $("redes").appendChild(el("a", { href: C.redes[k], target: "_blank", rel: "noopener", text: RN[k] })); });
  $("townBtn").href = wa("Hola Linkazo Lab 👋 Quiero información sobre recuerdos para mi pueblo / asociación.\nPueblo o asociación: \nQué tenéis en mente: \nCantidad aproximada: ");
  $("townBtn").target = "_blank"; $("townBtn").rel = "noopener";

  /* ---------- Tienda ---------- */
  var filter = "todo";
  function drawFilters() {
    var f = $("filters"); f.textContent = "";
    [["todo", "Todo"]].concat(CATS).forEach(function (c) {
      var b = el("button", { class: "chip", type: "button", "aria-pressed": String(filter === c[0]), text: c[1] });
      b.addEventListener("click", function () { filter = c[0]; drawFilters(); drawGrid(); });
      f.appendChild(b);
    });
  }
  function colorSelect(id) {
    var s = el("select", { id: id });
    C.colores.forEach(function (c) { s.appendChild(el("option", { text: c })); });
    return s;
  }
  function drawGrid() {
    var g = $("grid"); g.textContent = "";
    CAT.filter(function (p) { return filter === "todo" || p.c === filter; })
      .map(function (p, i) { return { p: p, i: i }; })
      .sort(function (x, y) { return (y.p.real ? 1 : 0) - (x.p.real ? 1 : 0) || x.i - y.i; })
      .map(function (x) { return x.p; })
      .forEach(function (p) {
      var ph = el("div", { class: "ph" }, [el("img", { src: "img/" + p.img + ".jpg", alt: p.n, loading: "lazy", width: "900", height: "675" })]);
      ph.appendChild(p.real ? el("span", { class: "tag real", text: "Foto real" }) : el("span", { class: "tag render", text: "Diseño" }));
      if (p.top) ph.appendChild(el("span", { class: "tag top", text: p.top }));
      var opts = el("div", { class: "opts" });
      var cs = colorSelect("col-" + p.id);
      opts.appendChild(el("label", null, ["Color", cs]));
      var ni = null;
      if (p.nombre) {
        ni = el("input", { id: "nom-" + p.id, maxlength: "14", placeholder: "Escribe el nombre", autocomplete: "off" });
        opts.appendChild(el("label", null, ["Nombre (máx. 14 letras)", ni]));
      }
      var price = el("div", { class: "price", text: eur(p.p) });
      if (p.pack) price.appendChild(el("small", { text: p.pack[0] + " por " + eur(p.pack[1]) }));
      var add = el("button", { class: "add", type: "button", text: "Añadir" });
      add.setAttribute("aria-label", "Añadir " + p.n + " al pedido");
      add.addEventListener("click", function () {
        var name = ni ? clean(ni.value, 14) : "";
        if (ni && !name) { ni.focus(); toast("Escribe el nombre que quieres"); return; }
        addToCart(p.id, cs.value, name);
        if (ni) ni.value = "";
      });
      g.appendChild(el("article", { class: "card" }, [ph, el("div", { class: "bd" }, [
        el("h3", { text: p.n }), el("p", { text: p.d }), opts, el("div", { class: "row" }, [price, add])
      ])]));
    });
  }

  /* ---------- Carrito (solo en este navegador) ---------- */
  var KEY = "lkz_pedido_v1", cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || "[]").filter(function (l) { return byId[l.id] && l.q > 0 && l.q < 100; }); } catch (e) { cart = []; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  /* Precio sin descuento de cada línea; los packs se aplican sumando TODAS las
     unidades del mismo producto (aunque lleven nombres o colores distintos). */
  function lineTotal(l) { return byId[l.id].p * l.q; }
  function packs() {
    var units = {}, out = [];
    cart.forEach(function (l) { if (byId[l.id].pack) units[l.id] = (units[l.id] || 0) + l.q; });
    Object.keys(units).forEach(function (id) {
      var p = byId[id], n = Math.floor(units[id] / p.pack[0]);
      var save = Math.round((n * (p.pack[0] * p.p - p.pack[1])) * 100) / 100;
      if (n > 0 && save > 0) out.push({ id: id, n: n, save: save, label: p.n + ": " + p.pack[0] + " por " + eur(p.pack[1]) + (n > 1 ? " (×" + n + ")" : "") });
    });
    return out;
  }
  function subtotal() { return cart.reduce(function (s, l) { return s + lineTotal(l); }, 0); }
  function total() { return subtotal() - packs().reduce(function (s, d) { return s + d.save; }, 0); }
  function addToCart(id, color, name) {
    var ex = cart.filter(function (l) { return l.id === id && l.color === color && l.name === name; })[0];
    if (ex) ex.q = Math.min(99, ex.q + 1); else cart.push({ id: id, color: color, name: name, q: 1 });
    save(); drawCart(); toast("Añadido: " + byId[id].n);
  }
  function drawCart() {
    var n = cart.reduce(function (s, l) { return s + l.q; }, 0);
    $("cartCount").textContent = n;
    var box = $("lines"); box.textContent = "";
    if (!cart.length) { box.appendChild(el("p", { class: "empty", text: "Todavía no has añadido nada. Mira la tienda o cuéntame tu idea." })); }
    cart.forEach(function (l, i) {
      var p = byId[l.id];
      var minus = el("button", { type: "button", "aria-label": "Quitar uno", text: "−" });
      var plus = el("button", { type: "button", "aria-label": "Añadir uno", text: "+" });
      minus.addEventListener("click", function () { l.q--; if (l.q <= 0) cart.splice(i, 1); save(); drawCart(); });
      plus.addEventListener("click", function () { l.q = Math.min(99, l.q + 1); save(); drawCart(); });
      box.appendChild(el("div", { class: "line" }, [
        el("img", { src: "img/" + p.img + ".jpg", alt: "" }),
        el("div", null, [el("div", { class: "nm", text: p.n }), el("div", { class: "meta", text: l.color + (l.name ? " · «" + l.name + "»" : "") + " · " + eur(lineTotal(l)) })]),
        el("div", { class: "qty" }, [minus, el("span", { text: String(l.q) }), plus])
      ]));
    });
    var dl = $("discounts"); dl.textContent = "";
    packs().forEach(function (d) { dl.appendChild(el("div", { class: "disc" }, [el("span", { text: "Descuento " + d.label }), el("span", { text: "−" + eur(d.save) })])); });
    $("tot").textContent = eur(total());
    $("totRow").hidden = !cart.length;
    $("sendOrder").disabled = !cart.length;
  }
  var lastFocus = null;
  function openCart() { lastFocus = document.activeElement; $("drawer").hidden = false; $("scrim").hidden = false; document.body.style.overflow = "hidden"; $("closeCart").focus(); }
  function closeCart() { $("drawer").hidden = true; $("scrim").hidden = true; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  $("openCart").addEventListener("click", openCart);
  $("closeCart").addEventListener("click", closeCart);
  $("scrim").addEventListener("click", closeCart);
  $("oEntrega").addEventListener("change", function () {
    var env = this.value === "envio";
    $("envioFields").hidden = !env;
    $("oPago").value = env ? "Bizum" : $("oPago").value;
    $("oPago").options[1].disabled = env;
  });

  function ref() { var a = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", s = ""; var r = new Uint32Array(5); (window.crypto || window.msCrypto).getRandomValues(r); for (var i = 0; i < 5; i++) s += a[r[i] % a.length]; return "LKZ-" + s; }

  $("sendOrder").addEventListener("click", function () {
    var err = $("oErr"); err.textContent = "";
    var nombre = clean($("oNombre").value, 60), env = $("oEntrega").value === "envio";
    if (!cart.length) return;
    if (!nombre) { err.textContent = "Escribe tu nombre."; $("oNombre").focus(); return; }
    var dir = clean($("oDir").value, 120), cp = clean($("oCP").value, 5), pob = clean($("oPob").value, 60), prov = clean($("oProv").value, 40);
    if (env && (!dir || !/^\d{5}$/.test(cp) || !pob)) { err.textContent = "Para el envío necesito dirección, código postal (5 cifras) y población."; return; }
    if (!$("oOk").checked) { err.textContent = "Marca la casilla de condiciones y privacidad."; return; }
    var r = ref();
    var t = "Hola Linkazo Lab 👋 Quiero hacer este pedido (" + r + "):\n\n";
    cart.forEach(function (l) { var p = byId[l.id]; t += "• " + l.q + " × " + p.n + " — " + l.color + (l.name ? " — nombre: «" + l.name + "»" : "") + " — " + eur(lineTotal(l)) + "\n"; });
    packs().forEach(function (d) { t += "• Descuento " + d.label + " — −" + eur(d.save) + "\n"; });
    t += "\nTotal productos: " + eur(total()) + "\n";
    t += "Entrega: " + (env ? "envío a domicilio (dime el coste)" : "recogida en mano en Valencia") + "\n";
    if (env) t += "Dirección: " + dir + ", " + cp + " " + pob + (prov ? " (" + prov + ")" : "") + "\n";
    t += "Pago: " + $("oPago").value + "\n";
    t += "Nombre: " + nombre + "\n";
    var notas = cleanMulti($("oNotas").value, 500); if (notas) t += "Notas: " + notas + "\n";
    openWA(t);
    toast("Abriendo WhatsApp… pulsa enviar allí");
  });

  /* ---------- Idea a medida ---------- */
  $("ideaForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var err = $("iErr"); err.textContent = "";
    var desc = cleanMulti($("iDesc").value, 1200);
    if (desc.length < 10) { err.textContent = "Cuéntame un poco más qué te gustaría (mínimo 10 letras)."; $("iDesc").focus(); return; }
    if (!$("iOk").checked) { err.textContent = "Marca la casilla de privacidad."; return; }
    var t = "Hola Linkazo Lab 👋 Tengo una idea para un encargo:\n\n";
    t += "Tipo: " + $("iTipo").value + "\n";
    t += "Qué quiero: " + desc + "\n";
    var tam = clean($("iTam").value, 80), col = clean($("iColor").value, 80), fe = clean($("iFecha").value, 60), nom = clean($("iNombre").value, 60);
    if (tam) t += "Tamaño: " + tam + "\n";
    if (col) t += "Color: " + col + "\n";
    t += "Pintada: " + $("iPint").value + "\n";
    if (fe) t += "Para cuándo: " + fe + "\n";
    t += "Presupuesto: " + $("iPres").value + "\n";
    t += "Entrega: " + $("iEntrega").value + "\n";
    if (nom) t += "Nombre: " + nom + "\n";
    openWA(t);
  });

  /* ---------- Trabajos (portfolio) ---------- */
  var WORKS = [
    { t: "Maletín de herramientas", k: "real", d: "250 × 180 × 150 mm, cien por cien impreso y sin tornillos. Asa delante, compartimentos interiores y tapa con logo.",
      f: [["01_maletin_frontal", "Frontal"], ["maletin_abierto", "Abierto con las herramientas"], ["02_maletin_interior", "Interior"], ["03_maletin_tapa_logo", "Tapa con logo"]] },
    { t: "Soporte para monitor a medida", k: "real", d: "Diseñado con las medidas exactas del monitor. Impreso en PETG y en uso todos los días.",
      f: [["04_soporte_monitor_trasera", "Vista trasera"], ["05_soporte_monitor_lateral", "Lateral"], ["06_soporte_monitor_detalle", "Detalle del anclaje"]] },
    { t: "Reloj de incienso barco-dragón", k: "real", d: "Inspirado en los relojes de incienso japoneses: el barco marca el tiempo mientras se consume la varilla. Diseño propio.",
      f: [["barco_1", "Proa con el dragón"], ["barco_2", "Vista lateral"], ["barco_3", "Desde arriba"], ["barco_5", "Popa"]] },
    { t: "Máscaras tengu", k: "render", d: "Tres versiones de diseño propio: tradicional, karasu y cyberpunk. Para llevar puesta o colgar en la pared.",
      f: [["tengu_tradicional", "Tradicional"], ["tengu_karasu", "Karasu"], ["tengu_cyberpunk", "Cyberpunk"]] },
    { t: "Figuras pintadas", k: "real", d: "Impresas en un solo color y pintadas después. Hechas como regalo; no están a la venta.",
      f: [["16_lugia_horizontal_frontal", "Figura grande pintada"], ["19_lugia_horizontal_tres_cuartos", "Tres cuartos"], ["07_mew_plano_general_3", "Figura pequeña pintada"]] }
  ];
  var flat = [];
  WORKS.forEach(function (w) {
    var gal = el("div", { class: "gal" });
    w.f.forEach(function (f) {
      var i = flat.length; flat.push({ src: "img/" + f[0] + ".jpg", alt: w.t + ": " + f[1] });
      var b = el("button", { type: "button", "aria-label": "Ampliar: " + w.t + ", " + f[1] }, [el("img", { src: "img/" + f[0] + ".jpg", alt: w.t + ": " + f[1], loading: "lazy" })]);
      b.addEventListener("click", function () { show(i); });
      gal.appendChild(b);
    });
    var h = el("h3", { text: w.t }); h.appendChild(el("span", { class: "pill " + w.k, text: w.k === "real" ? "Foto real" : "Diseño" }));
    $("works").appendChild(el("div", { class: "work" }, [el("div", { class: "txt" }, [h, el("p", { text: w.d })]), gal]));
  });
  var cur = 0, lb = $("lb"), lbimg = $("lbimg");
  function show(i) { cur = (i + flat.length) % flat.length; lbimg.src = flat[cur].src; lbimg.alt = flat[cur].alt; lb.hidden = false; $("lbx").focus(); }
  $("lbx").addEventListener("click", function () { lb.hidden = true; });
  $("lbp").addEventListener("click", function () { show(cur - 1); });
  $("lbn").addEventListener("click", function () { show(cur + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) lb.hidden = true; });
  var sx = null;
  lb.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) { if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); sx = null; });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (!lb.hidden) lb.hidden = true; else if (!$("drawer").hidden) closeCart(); }
    if (!lb.hidden && e.key === "ArrowLeft") show(cur - 1);
    if (!lb.hidden && e.key === "ArrowRight") show(cur + 1);
  });

  drawFilters(); drawGrid(); drawCart();
})();
