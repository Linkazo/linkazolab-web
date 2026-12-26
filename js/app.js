/* Linkazo Lab · lógica de la tienda. Sin servidor, sin cookies, sin librerías.
   Nunca se mete texto del usuario como HTML: todo va por textContent. */
(function () {
  "use strict";
  var C = window.LKZ, CAT = window.LKZ_CATALOGO, CATS = window.LKZ_CATS;
  var $ = function (id) { return document.getElementById(id); };
  var eur = function (n) { return n.toFixed(2).replace(".", ",") + " €"; };
  var byId = {}; CAT.forEach(function (p) { byId[p.id] = p; });
  /* Maquetas de coches (js/coches.js). Solo las que están en venta entran en el pedido. */
  var COCHES = window.LKZ_COCHES || [], cocheById = {};
  COCHES.forEach(function (c) {
    c.img = c.fotos.length ? c.fotos[0][0] : ""; cocheById[c.id] = c;
    if (c.estado === "venta" && c.p > 0) byId[c.id] = { id: c.id, n: "Maqueta " + c.n, p: c.p, img: c.img, cols: c.cols, d: c.d };
  });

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
  /* Página aparte (por ejemplo /puebla/) puede cambiar: LKZ_KEY (pedido guardado aparte),
     LKZ_WORKS (ejemplos), LKZ.saludo (inicio del mensaje de WhatsApp). */
  var HOLA = C.saludo || "Hola Linkazo Lab 👋";
  $("yr").textContent = new Date().getFullYear();
  $("waFoot").href = wa(HOLA);
  $("waFoot").target = "_blank"; $("waFoot").rel = "noopener";
  if (C.titular.email && $("mailFoot")) $("mailFoot").appendChild(el("a", { href: "mailto:" + C.titular.email, text: C.titular.email }));
  var RN = { instagram: "Instagram", tiktok: "TikTok", wallapop: "Wallapop", makerworld: "MakerWorld", tresdbok: "3dbok" };
  if ($("redes")) Object.keys(RN).forEach(function (k) { if (C.redes[k]) $("redes").appendChild(el("a", { href: C.redes[k], target: "_blank", rel: "noopener", text: RN[k] })); });
  if ($("townBtn")) {
    $("townBtn").href = wa("Hola Linkazo Lab 👋 Quiero información sobre recuerdos para mi pueblo / asociación.\nPueblo o asociación: \nQué tenéis en mente: \nCantidad aproximada: ");
    $("townBtn").target = "_blank"; $("townBtn").rel = "noopener";
  }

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
  function colorSelect(id, list) {
    var s = el("select", { id: id });
    (list || C.colores).forEach(function (c) { s.appendChild(el("option", { text: c })); });
    return s;
  }
  /* ---------- Colores en circulitos (paleta de config.js) ---------- */
  var PAL = C.paleta || [], ACAB = { mate: "mate", translucido: "translúcido" };
  function palFind(n) {
    n = String(n).toLowerCase().trim();
    return PAL.filter(function (c) { return c.n.toLowerCase() === n; })[0] || null;
  }
  // "Negro" → [negro]; "Cian y blanco" → [cian, blanco]; "Todo gris" → [gris]; si no, null
  function palParts(name) {
    var one = palFind(name); if (one) return [one];
    var parts = String(name).replace(/^todo\s+/i, "").split(/\s+y\s+/i).map(palFind);
    return parts.every(Boolean) ? parts : null;
  }
  function paintDot(dot, name) {
    if (name === "Color sorpresa") { dot.className += " sorpresa"; return; }
    var parts = palParts(name) || [];
    if (parts.length === 1) {
      var h = parts[0].hex.replace("#", ""), al = parts[0].a === "translucido" ? 0.6 : 1;
      var rgba = "rgba(" + [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }).join(",") + "," + al + ")";
      if (al < 1) { dot.style.backgroundColor = "#eef1f2"; dot.style.backgroundImage = "linear-gradient(" + rgba + "," + rgba + ")"; } // translúcido: como el filamento a contraluz
      else dot.style.backgroundColor = rgba;
      if (ACAB[parts[0].a]) dot.className += " " + parts[0].a;
    } else if (parts.length === 2) {
      dot.style.backgroundImage = "linear-gradient(135deg," + parts[0].hex + " 50%," + parts[1].hex + " 50%)";
    }
  }
  function colorLabel(name) {
    var parts = palParts(name);
    return parts && parts.length === 1 && ACAB[parts[0].a] && name.toLowerCase().indexOf(ACAB[parts[0].a]) < 0 ? name + " (" + ACAB[parts[0].a] + ")" : name;
  }
  /* Selector de color con circulitos. Devuelve un objeto con .node y .value (como un select).
     Si algún color de la lista no está en la paleta, se usa el desplegable de siempre. */
  function colorPicker(id, list) {
    list = list || C.colores;
    var ok = list.every(function (n) { return n === "Color sorpresa" || palParts(n); });
    if (!ok) { var s = colorSelect(id, list); return { node: s, get value() { return s.value; }, set value(v) { s.value = v; } }; }
    var cur = list[0], btns = [];
    var nm = el("b", { class: "swnm" });
    var row = el("div", { class: "sw", role: "radiogroup", id: id });
    function pick(v) {
      if (list.indexOf(v) < 0) return;
      cur = v; nm.textContent = colorLabel(v);
      btns.forEach(function (b) { var on = b.getAttribute("data-c") === v; b.setAttribute("aria-checked", String(on)); b.tabIndex = on ? 0 : -1; });
    }
    list.forEach(function (n, i) {
      var b = el("button", { type: "button", class: "dot", role: "radio", title: colorLabel(n), "aria-label": colorLabel(n), "data-c": n });
      paintDot(b, n);
      b.addEventListener("click", function () { pick(n); });
      b.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
        if (!d) return; e.preventDefault();
        var j = (i + d + list.length) % list.length; pick(list[j]); btns[j].focus();
      });
      btns.push(b); row.appendChild(b);
    });
    pick(cur);
    var box = el("div", { class: "swbox" }, [el("span", { class: "swh" }, ["Color: ", nm]), row]);
    return { node: box, get value() { return cur; }, set value(v) { pick(v); } };
  }
  // Bloque «Colores disponibles»: todos los colores que hay, con su nombre y foto de muestra si existe
  if ($("paleta")) {
    var hay = PAL.filter(function (c) { return c.hay; }), raro = false;
    hay.forEach(function (c) {
      var dot = el("span", { class: "dot big" }); paintDot(dot, c.n);
      if (ACAB[c.a]) raro = true;
      var kids = [c.foto ? el("img", { class: "zoom swfoto", src: (window.LKZ_IMG || "img/") + c.foto, alt: "Pieza impresa en " + c.n + " (foto real)", loading: "lazy", "data-info-t": c.n, "data-info-d": "Pieza real impresa con esta bobina." + (ACAB[c.a] ? " Es " + ACAB[c.a] + ": el tono cambia con la luz." : "") }) : dot,
        el("span", { class: "pnm", text: c.n }), ACAB[c.a] && c.n.toLowerCase().indexOf(ACAB[c.a]) < 0 ? el("span", { class: "pac", text: ACAB[c.a] }) : null];
      $("paleta").appendChild(el("li", null, kids));
    });
    if ($("paletaNota")) $("paletaNota").textContent = "Son los colores de las bobinas que tengo ahora en el taller." + (raro ? " En pantalla nunca se ven exactos: los mate y sobre todo los translúcidos cambian bastante con la luz y el grosor de la pieza." : "") + (hay.some(function (c) { return c.foto; }) ? " Toca una foto para ver una pieza real en ese color." : " Si dudas entre dos, pídeme una foto por WhatsApp.");
  }

  /* Opciones de un producto: diseño (p.v = [etiqueta, [opciones]]), color (p.cols o los
     de config.js; p.cols = false sin color) y nombre (p.nombre, p.nmax, p.nlabel). */
  function optsFor(p, pre, from) {
    var box = el("div", { class: "opts" }), vs = null, cs = null, ni = null, nmax = p.nmax || 14;
    if (p.v) { vs = colorSelect(pre + "var-" + p.id, p.v[1]); if (from && from.vs) vs.value = from.vs.value; box.appendChild(el("label", null, [p.v[0], vs])); }
    if (p.cols !== false) { cs = colorPicker(pre + "col-" + p.id, p.cols); if (from && from.cs) cs.value = from.cs.value; box.appendChild(cs.node.tagName === "SELECT" ? el("label", null, ["Color", cs.node]) : cs.node); }
    if (p.nombre) {
      ni = el("input", { id: pre + "nom-" + p.id, maxlength: String(nmax), placeholder: p.nph || "Escribe el nombre", autocomplete: "off" });
      box.appendChild(el("label", null, [p.nlabel || ("Nombre (máx. " + nmax + " letras)"), ni]));
    }
    var qi = null;
    if (p.qty) {
      qi = el("input", { id: pre + "qty-" + p.id, type: "number", min: "1", max: "999", step: "1", value: "1", inputmode: "numeric" });
      if (from && from.qi) qi.value = from.qi.value;
      box.appendChild(el("label", null, [p.qty, qi]));
    }
    var o = { node: box, vs: vs, cs: cs, ni: ni, qi: qi };
    o.add = function () {
      var name = ni ? clean(ni.value, nmax) : "";
      if (ni && !name) { ni.focus(); toast(p.nombre === true ? "Escribe el nombre que quieres" : p.nombre); return false; }
      var col = [vs ? vs.value : "", cs ? cs.value : ""].filter(Boolean).join(" · ");
      var q = 1;
      if (qi) { q = Math.floor(+qi.value); if (!(q >= 1 && q <= 999)) { qi.focus(); toast("Pon cuántos quieres (de 1 a 999)"); return false; } }
      addToCart(p.id, col, name, q);
      if (ni) ni.value = "";
      if (qi) qi.value = "1";
      return true;
    };
    return o;
  }
  var cardOpts = {};
  function drawGrid() {
    var g = $("grid"); g.textContent = "";
    CAT.filter(function (p) { return filter === "todo" || p.c === filter; })
      .map(function (p, i) { return { p: p, i: i }; })
      .sort(function (x, y) { return x.i - y.i; }) /* orden del catálogo, sin adelantar las fotos reales (Oscar 11/12) */
      .map(function (x) { return x.p; })
      .forEach(function (p) {
      var ph = el("div", { class: "ph" }, [el("img", { src: "img/" + p.img + ".jpg", alt: p.n, loading: "lazy", width: "900", height: "675", "data-pid": p.id })]);
      ph.appendChild(p.real ? el("span", { class: "tag real", text: "Foto real" }) : el("span", { class: "tag render", text: "Diseño" }));
      if (p.top) ph.appendChild(el("span", { class: "tag top", text: p.top }));
      var o = optsFor(p, ""), opts = o.node; cardOpts[p.id] = o;
      var price = el("div", { class: "price", text: eur(p.p) });
      if (p.pack) price.appendChild(el("small", { text: p.pack[0] + " por " + eur(p.pack[1]) }));
      var add = el("button", { class: "add", type: "button", text: "Añadir" });
      add.setAttribute("aria-label", "Añadir " + p.n + " al pedido");
      add.addEventListener("click", function () { o.add(); });
      var dd = el("p", { text: p.d });
      if (p.m) dd = el("div", null, [el("p", { class: "meas", text: p.m }), dd]);
      g.appendChild(el("article", { class: "card" }, [ph, el("div", { class: "bd" }, [
        el("h3", { text: p.n }), dd, opts, el("div", { class: "row" }, [price, add])
      ])]));
    });
  }

  /* ---------- Maquetas de coches (js/coches.js) ---------- */
  function cochePrecio(c) {
    var d = el("div", { class: "price", text: c.p > 0 ? eur(c.p) : "Precio por decidir" });
    if (!(c.p > 0)) d.className += " sin";
    else if (!byId[c.id]) d.appendChild(el("small", { text: "precio previsto" }));
    return d;
  }
  function cocheDatos(c) { return el("ul", { class: "datos" }, (c.datos || []).map(function (t) { return el("li", { text: t }); })); }
  function cocheAviso(c, cls) {
    return el("a", { class: cls, target: "_blank", rel: "noopener", text: "Avísame", "aria-label": "Avísame por WhatsApp cuando salga la maqueta " + c.n,
      href: wa(HOLA + " Avísame cuando esté lista la maqueta de coche «" + c.n + "», por favor.") });
  }
  if ($("cochesGrid")) COCHES.forEach(function (c) {
    var venta = byId[c.id], f0 = c.fotos[0];
    function foto(f) { return el("img", { src: "img/" + f[0] + ".jpg", alt: "Maqueta " + c.n + ": " + f[1], loading: "lazy", "data-coche": c.id, "data-cap": f[1], "data-real": f[2] ? "1" : "" }); }
    var ph = el("div", { class: "ph" }, [f0 ? foto(f0) : el("img", { class: "nozoom", src: "img/coche_pronto.svg", alt: "Dibujo de un coche: maqueta en diseño", loading: "lazy" })]);
    ph.appendChild(f0 ? el("span", { class: "tag " + (f0[2] ? "real" : "render"), text: f0[2] ? "Foto real" : "Diseño" }) : el("span", { class: "tag render", text: "En diseño" }));
    if (!venta) ph.appendChild(el("span", { class: "tag top pronto", text: "Próximamente" }));
    var mini = c.fotos.length > 1 ? el("div", { class: "mini" }, c.fotos.slice(1).map(function (f) {
      return el("button", { type: "button", "aria-label": "Ampliar: " + c.n + ", " + f[1] }, [foto(f)]);
    })) : null;
    var o = venta ? optsFor(venta, "") : null, act;
    if (venta) {
      cardOpts[c.id] = o;
      act = el("button", { class: "add", type: "button", text: "Añadir", "aria-label": "Añadir la maqueta " + c.n + " al pedido" });
      act.addEventListener("click", function () { o.add(); });
    } else act = cocheAviso(c, "add avisa");
    $("cochesGrid").appendChild(el("article", { class: "card coche", "data-zoom": "" }, [ph, mini, el("div", { class: "bd" }, [
      el("h3", { text: c.n }), el("p", { text: c.d }), cocheDatos(c), o && o.node, el("div", { class: "row" }, [cochePrecio(c), act])
    ])]));
  });

  /* ---------- Carrito (solo en este navegador) ---------- */
  var KEY = window.LKZ_KEY || "lkz_pedido_v1", cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || "[]").filter(function (l) { return byId[l.id] && l.q > 0 && l.q < 1000; }); } catch (e) { cart = []; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {} }
  /* Precio sin descuento de cada línea; los packs se aplican sumando TODAS las
     unidades del mismo producto (aunque lleven nombres o colores distintos). */
  function lineTotal(l) { return byId[l.id].p * l.q; }
  function packs() {
    var units = {}, out = [];
    /* packG: productos distintos que cuentan juntos para el mismo pack (p. ej. llaveros articulados) */
    var first = {};
    cart.forEach(function (l) { var p = byId[l.id]; if (p.pack) { var k = p.packG || l.id; units[k] = (units[k] || 0) + l.q; if (!first[k]) first[k] = p; } });
    Object.keys(units).forEach(function (k) {
      var p = first[k], n = Math.floor(units[k] / p.pack[0]);
      var save = Math.round((n * (p.pack[0] * p.p - p.pack[1])) * 100) / 100;
      var nom = p.packN || p.n;
      if (n > 0 && save > 0) out.push({ id: k, n: n, save: save, label: nom + ": " + p.pack[0] + " por " + eur(p.pack[1]) + (n > 1 ? " (×" + n + ")" : "") });
    });
    return out;
  }
  function subtotal() { return cart.reduce(function (s, l) { return s + lineTotal(l); }, 0); }
  function total() { return subtotal() - packs().reduce(function (s, d) { return s + d.save; }, 0); }
  function addToCart(id, color, name, n) {
    n = n || 1;
    var ex = cart.filter(function (l) { return l.id === id && l.color === color && l.name === name; })[0];
    if (ex) ex.q = Math.min(999, ex.q + n); else cart.push({ id: id, color: color, name: name, q: n });
    save(); drawCart(); toast("Añadido: " + (n > 1 ? n + " × " : "") + byId[id].n);
  }
  function drawCart() {
    var n = cart.reduce(function (s, l) { return s + l.q; }, 0);
    $("cartCount").textContent = n;
    var box = $("lines"); box.textContent = "";
    if (!cart.length) { box.appendChild(el("p", { class: "empty", text: C.vacio || "Todavía no has añadido nada. Mira la tienda o cuéntame tu idea." })); }
    cart.forEach(function (l, i) {
      var p = byId[l.id];
      var minus = el("button", { type: "button", "aria-label": "Quitar uno", text: "−" });
      var plus = el("button", { type: "button", "aria-label": "Añadir uno", text: "+" });
      minus.addEventListener("click", function () { l.q--; if (l.q <= 0) cart.splice(i, 1); save(); drawCart(); });
      plus.addEventListener("click", function () { l.q = Math.min(999, l.q + 1); save(); drawCart(); });
      box.appendChild(el("div", { class: "line" }, [
        el("img", { src: "img/" + p.img + ".jpg", alt: "" }),
        el("div", null, [el("div", { class: "nm", text: p.n }), el("div", { class: "meta", text: (l.color ? l.color + " · " : "") + (l.name ? "«" + l.name + "» · " : "") + eur(lineTotal(l)) })]),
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
    var t = (C.saludoPedido ? C.saludoPedido.replace("{nombre}", nombre) : HOLA) + " Quiero hacer este pedido (" + r + "):\n\n";
    cart.forEach(function (l) { var p = byId[l.id]; t += "• " + l.q + " × " + p.n + (l.color ? " — " + l.color : "") + (l.name ? " — nombre: «" + l.name + "»" : "") + " — " + eur(lineTotal(l)) + "\n"; });
    packs().forEach(function (d) { t += "• Descuento " + d.label + " — −" + eur(d.save) + "\n"; });
    t += "\nTotal productos: " + eur(total()) + "\n";
    var eo = $("oEntrega").options[$("oEntrega").selectedIndex];
    t += "Entrega: " + (env ? "envío a domicilio (dime el coste)" : (eo.getAttribute("data-msg") || "recogida en mano en Valencia")) + "\n";
    if (env) t += "Dirección: " + dir + ", " + cp + " " + pob + (prov ? " (" + prov + ")" : "") + "\n";
    t += "Pago: " + $("oPago").value + "\n";
    if (!C.saludoPedido) t += "Nombre: " + nombre + "\n";
    var notas = cleanMulti($("oNotas").value, 500); if (notas) t += "Notas: " + notas + "\n";
    openWA(t);
    toast("Abriendo WhatsApp… pulsa enviar allí");
  });

  /* ---------- Idea a medida ---------- */
  if ($("ideaForm")) $("ideaForm").addEventListener("submit", function (e) {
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

  /* ---------- Hecho en el taller (ejemplos reales) ---------- */
  var WORKS = window.LKZ_WORKS || [
    { t: "Reloj de pared con foto", k: "real", d: "Un regalo único: la foto de la pareja en relieve con tonos de gris, sus nombres y los números alrededor, con un mecanismo de reloj de verdad. Lo hacemos con tu foto y los nombres que quieras.",
      f: [["reloj_abuelos_1", "El reloj colgado en casa"], ["reloj_abuelos_2", "La foto en relieve"], ["reloj_abuelos_3", "Nombres y números"]] },
    { t: "Busto de piloto", k: "real", d: "Busto con todo el detalle de la cara, la gorra y los parches del mono, sobre peana con nombre y número. Impreso en una pieza en gris plata, listo para la estantería o para pintar.",
      f: [["busto_1", "De frente"], ["busto_2", "Perfil izquierdo"], ["busto_3", "Perfil derecho"], ["busto_4", "Por detrás, con el número"]] },
    { t: "Escudo de fútbol en relieve", k: "real", d: "El escudo de tu equipo con relieve en varias alturas: murciélago, letras, franjas y balón. Para colgar en la pared o poner en la estantería.",
      f: [["escudo_1", "De frente"]] },
    { t: "Figura de bloques «rota»", k: "real", d: "Una figura de bloques que parece romperse en pedazos y deja ver su interior. Impresa entera en negro, sobre su peana.",
      f: [["lego_roto_1", "Tres cuartos"], ["lego_roto_2", "De frente"], ["lego_roto_3", "Lado contrario"]] },
    { t: "Figuras pintadas", k: "real", d: "Impresas en un solo color y pintadas después, con sus sombras y detalles. Así queda una pieza con acabado pintado.",
      f: [["19_lugia_horizontal_tres_cuartos", "Tres cuartos"], ["16_lugia_horizontal_frontal", "De frente"], ["07_mew_plano_general_3", "Figura pequeña pintada"]] },
    { t: "Dragón en verde jade translúcido", k: "real", d: "Figura de dragón enroscado sobre una base de llamas, impresa en PLA verde jade translúcido y sin pintar. El material deja pasar la luz y le da un brillo como de cristal. ¿Te gustaría una figura así en el color que quieras? Cuéntame tu idea.",
      f: [["dragon_jade_1", "De frente"], ["dragon_jade_2", "Perfil izquierdo"], ["dragon_jade_3", "Perfil derecho"], ["dragon_jade_4", "Por detrás"]] },
    { t: "Buda DJ", k: "real", d: "Un buda meditando con cascos, tocando un tocadiscos y una mesa de mezclas, sentado sobre una flor de loto. Un regalo para alguien a quien le gustan los budas y mezclar música. Impreso en una sola pieza en gris mate, con todo el detalle del pelo, el collar y los bordados de la túnica. ¿Quieres un regalo que junte lo que más le gusta a alguien? Cuéntame tu idea.",
      f: [["buda_dj_1", "De frente"], ["buda_dj_2", "Perfil izquierdo"], ["buda_dj_3", "Perfil derecho"], ["buda_dj_4", "Por detrás"]] },
    { t: "Cuadro en relieve de un luchador", k: "real", d: "Un cuadro en relieve en dos colores: el fondo en negro y el dibujo en blanco, con varias alturas que le dan profundidad, como un grabado. Lo hice de regalo para un gran fan de este deporte. Puedo hacer uno igual con tu ídolo, tu equipo o la foto que quieras.",
      f: [["relieve_luchador_1", "El cuadro entero"], ["relieve_luchador_2", "Detalle del relieve"]] },
    { t: "Maletín de herramientas", k: "real", d: "250 × 180 × 150 mm, impreso entero y sin tornillos, con asa, compartimentos y tapa con logo. Si necesitas una caja u organizador a medida, te lo diseñamos.",
      f: [["01_maletin_frontal", "Frontal"], ["maletin_abierto", "Abierto con las herramientas"], ["02_maletin_interior", "Interior"], ["03_maletin_tapa_logo", "Tapa con logo"]] },
    { t: "Reloj de incienso barco-dragón", k: "real", d: "Inspirado en los relojes de incienso japoneses: el barco marca el tiempo mientras se consume la varilla. Una pieza decorativa diferente.",
      f: [["barco_1", "Proa con el dragón"], ["barco_2", "Vista lateral"], ["barco_3", "Desde arriba"], ["barco_5", "Popa"]] },
    { t: "Soporte para monitor a medida", k: "real", d: "Hecho con las medidas exactas del monitor, en PETG resistente y en uso todos los días. Si tienes algo que sujetar o arreglar, nos pasas las medidas y lo diseñamos.",
      f: [["04_soporte_monitor_trasera", "Vista trasera"], ["05_soporte_monitor_lateral", "Lateral"], ["06_soporte_monitor_detalle", "Detalle del anclaje"]] },
    { t: "Máscaras tengu", k: "render", d: "Tres versiones de diseño propio: tradicional, karasu y cyberpunk. Para llevar puesta o colgar en la pared.",
      f: [["tengu_tradicional", "Tradicional"], ["tengu_karasu", "Karasu"], ["tengu_cyberpunk", "Cyberpunk"]] }
  ];
  if ($("works")) WORKS.forEach(function (w, wi) {
    var gal = el("div", { class: "gal" });
    w.f.forEach(function (f) {
      gal.appendChild(el("button", { type: "button", "aria-label": "Ampliar: " + w.t + ", " + f[1] }, [el("img", { src: "img/" + f[0] + ".jpg", alt: w.t + ": " + f[1], loading: "lazy", "data-wi": String(wi), "data-cap": f[1] })]));
    });
    var h = el("h3", { text: w.t }); h.appendChild(el("span", { class: "pill " + w.k, text: w.k === "real" ? "Foto real" : "Diseño" }));
    $("works").appendChild(el("div", { class: "work" }, [el("div", { class: "txt" }, [h, el("p", { text: w.d })]), gal]));
  });

  /* ---------- Visor de fotos con zoom ----------
     Cualquier foto dentro de un bloque con data-zoom (portada, tienda, trabajos) o con
     class="zoom" se puede ampliar. Las fotos que se añadan en el futuro ahí funcionan solas.
     Zoom: rueda del ratón, doble clic / doble toque, pellizcar, botones + y −. Arrastrar para moverse. */
  var lb = $("lb"), st = $("lbst"), lbimg = $("lbimg"), info = $("lbinfo"), set = [], cur = 0;
  var S = 1, TX = 0, TY = 0, MAXS = 5, ptrs = {}, gesture = null, lastTap = 0, opener = null;
  function zoomable(img) { return img && img.tagName === "IMG" && !img.classList.contains("nozoom") && (img.classList.contains("zoom") || img.closest("[data-zoom]")); }
  function apply() {
    lbimg.style.transform = "translate(" + TX + "px," + TY + "px) scale(" + S + ")";
    lb.classList.toggle("zoomed", S > 1.01);
  }
  function clamp() {
    var w = lbimg.offsetWidth * S, h = lbimg.offsetHeight * S;
    var mx = Math.max(0, (w - st.clientWidth) / 2), my = Math.max(0, (h - st.clientHeight) / 2);
    TX = Math.min(mx, Math.max(-mx, TX)); TY = Math.min(my, Math.max(-my, TY));
  }
  function reset() { S = 1; TX = 0; TY = 0; apply(); }
  /* Amplía dejando quieto el punto (x, y) de la foto. Al ampliar se oculta la ficha y la
     foto gana sitio, así que se mide el punto antes y se recoloca después. */
  function zoomAt(ns, x, y) {
    ns = Math.min(MAXS, Math.max(1, ns));
    var r = lbimg.getBoundingClientRect();
    if (x == null) { x = r.left + r.width / 2; y = r.top + r.height / 2; }
    var fx = Math.min(1, Math.max(0, (x - r.left) / r.width)), fy = Math.min(1, Math.max(0, (y - r.top) / r.height));
    lb.classList.toggle("zoomed", ns > 1.01);
    var r2 = lbimg.getBoundingClientRect();
    var cx = r2.left + r2.width / 2 - TX, cy = r2.top + r2.height / 2 - TY;
    var px = (fx - 0.5) * lbimg.offsetWidth, py = (fy - 0.5) * lbimg.offsetHeight;
    S = ns; TX = x - cx - px * S; TY = y - cy - py * S;
    if (S === 1) { TX = 0; TY = 0; }
    clamp(); apply();
  }

  /* Ficha al lado de la foto: producto (precio y añadir), trabajo o portada */
  function cartUnits() { return cart.reduce(function (s, l) { return s + l.q; }, 0); }
  function viewCartBtn() {
    var n = cartUnits();
    var b = el("button", { class: "ghost", type: "button", text: n ? "Ver mi pedido (" + n + ")" : "Ver mi pedido" });
    b.addEventListener("click", function () { close(true); openCart(); });
    return b;
  }
  function addBlock(p) { // opciones + «Añadir al pedido» + «Ver mi pedido»
    var lo = optsFor(p, "lb", cardOpts[p.id]);
    info.appendChild(lo.node);
    var add = el("button", { class: "add", type: "button", text: "Añadir al pedido" });
    var acts = el("div", { class: "acts" }, [add, viewCartBtn()]);
    add.addEventListener("click", function () {
      if (!lo.add()) return;
      acts.replaceChild(viewCartBtn(), acts.lastChild);
    });
    info.appendChild(acts);
  }
  function drawInfo(e) {
    info.textContent = "";
    lb.classList.toggle("noinfo", !e.pid && !e.coche && e.wi == null && !e.ht);
    if (e.coche) {
      var c = cocheById[e.coche], v = byId[c.id];
      info.appendChild(el("span", { class: "tagl " + (e.real ? "real" : "render"), text: e.real ? "Foto real" : "Diseño" }));
      info.appendChild(el("h3", { text: c.n }));
      if (e.cap) info.appendChild(el("p", { class: "cap", text: e.cap }));
      info.appendChild(cochePrecio(c));
      info.appendChild(el("p", { text: c.d }));
      info.appendChild(cocheDatos(c));
      if (v) addBlock(v);
      else info.appendChild(el("div", { class: "acts" }, [cocheAviso(c, "add avisa")]));
    } else if (e.pid) {
      var p = byId[e.pid];
      info.appendChild(el("span", { class: "tagl " + (p.real ? "real" : "render"), text: p.real ? "Foto real" : "Diseño" }));
      info.appendChild(el("h3", { text: p.n }));
      var price = el("div", { class: "price", text: eur(p.p) });
      if (p.pack) price.appendChild(el("small", { text: p.pack[0] + " por " + eur(p.pack[1]) }));
      info.appendChild(price);
      if (p.m) info.appendChild(el("p", { class: "cap", text: p.m }));
      info.appendChild(el("p", { text: p.d }));
      addBlock(p);
    } else if (e.wi != null) {
      var w = WORKS[e.wi];
      info.appendChild(el("span", { class: "tagl " + w.k, text: w.k === "real" ? "Foto real" : "Diseño" }));
      info.appendChild(el("h3", { text: w.t }));
      if (e.cap) info.appendChild(el("p", { class: "cap", text: e.cap }));
      info.appendChild(el("p", { text: w.d }));
      info.appendChild(ideaBtn(C.ideaTxt || "¿Quieres algo parecido? Cuéntanos tu idea"));
    } else if (e.ht) {
      info.appendChild(el("span", { class: "tagl real", text: "Foto real" }));
      info.appendChild(el("h3", { text: e.ht }));
      info.appendChild(el("p", { text: e.hd }));
      info.appendChild(ideaBtn(C.ideaTxt || "Cuéntanos tu idea"));
    }
  }
  function ideaBtn(t) {
    var b = el("button", { class: "add", type: "button", text: t });
    b.addEventListener("click", function () { close(true); var id = C.ideaId || "idea"; location.hash = "#" + id; var s = $(id); if (s) s.scrollIntoView(); });
    return el("div", { class: "acts" }, [b]);
  }
  function show(i) {
    cur = (i + set.length) % set.length;
    var e = set[cur];
    lbimg.src = e.src; lbimg.alt = e.alt;
    drawInfo(e); reset();
    lb.classList.toggle("single", set.length < 2);
    lb.hidden = false; document.body.classList.add("noscroll");
    if (!lb.contains(document.activeElement)) $("lbx").focus();
  }
  function close(keepFocus) { lb.hidden = true; reset(); document.body.classList.remove("noscroll"); if (opener && !keepFocus) opener.focus(); }
  function openFrom(img) {
    var group = img.closest("[data-zoom]");
    var imgs = group ? Array.prototype.filter.call(group.querySelectorAll("img"), zoomable) : [img];
    set = imgs.map(function (m) {
      return { src: m.currentSrc || m.src, alt: m.alt, pid: m.getAttribute("data-pid"), coche: m.getAttribute("data-coche"), real: !!m.getAttribute("data-real"),
        wi: m.hasAttribute("data-wi") ? +m.getAttribute("data-wi") : null, cap: m.getAttribute("data-cap"),
        ht: m.getAttribute("data-info-t"), hd: m.getAttribute("data-info-d") };
    });
    opener = img.closest("button") || img;
    show(Math.max(0, imgs.indexOf(img)));
  }
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t.tagName === "BUTTON" && t.querySelector("img")) t = t.querySelector("img");
    if (!zoomable(t) || lb.contains(t)) return;
    e.preventDefault(); openFrom(t);
  });
  /* Teclado: las fotos de la tienda y la portada también se abren con Intro */
  document.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && zoomable(e.target)) { e.preventDefault(); openFrom(e.target); }
  });
  function markFocusable() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-zoom] img, img.zoom"), function (m) {
      if (!m.closest("button") && !m.hasAttribute("tabindex")) { m.setAttribute("tabindex", "0"); m.setAttribute("role", "button"); m.setAttribute("aria-label", "Ampliar foto: " + m.alt); }
    });
  }
  markFocusable(); new MutationObserver(markFocusable).observe(document.body, { childList: true, subtree: true });

  $("lbx").addEventListener("click", function () { close(); });
  $("lbp").addEventListener("click", function () { show(cur - 1); });
  $("lbn").addEventListener("click", function () { show(cur + 1); });
  $("lbin").addEventListener("click", function () { zoomAt(S * 1.6); });
  $("lbout").addEventListener("click", function () { zoomAt(S / 1.6); });
  st.addEventListener("click", function (e) { if (e.target === st && S <= 1.01) close(); });
  st.addEventListener("wheel", function (e) { e.preventDefault(); zoomAt(S * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY); }, { passive: false });
  lbimg.addEventListener("dblclick", function (e) { zoomAt(S > 1.01 ? 1 : 2.5, e.clientX, e.clientY); });
  lbimg.addEventListener("dragstart", function (e) { e.preventDefault(); });

  /* Dedos y ratón: arrastrar, pellizcar, deslizar para cambiar de foto y doble toque */
  function pts() { return Object.keys(ptrs).map(function (k) { return ptrs[k]; }); }
  st.addEventListener("pointerdown", function (e) {
    if (e.target.tagName === "BUTTON") return;
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
    var p = pts();
    if (p.length === 2) {
      gesture = { type: "pinch", d: Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y), s: S };
    } else if (p.length === 1) {
      gesture = { type: S > 1.01 ? "pan" : "swipe", x: e.clientX, y: e.clientY, tx: TX, ty: TY, moved: false };
    }
  });
  st.addEventListener("pointermove", function (e) {
    if (!ptrs[e.pointerId] || !gesture) return;
    ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
    var p = pts();
    if (gesture.type === "pinch" && p.length === 2) {
      var d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y);
      zoomAt(gesture.s * d / gesture.d, (p[0].x + p[1].x) / 2, (p[0].y + p[1].y) / 2);
    } else if (gesture.type === "pan") {
      TX = gesture.tx + e.clientX - gesture.x; TY = gesture.ty + e.clientY - gesture.y;
      if (Math.abs(e.clientX - gesture.x) + Math.abs(e.clientY - gesture.y) > 4) gesture.moved = true;
      clamp(); apply();
    }
  });
  function up(e) {
    if (!ptrs[e.pointerId]) return;
    delete ptrs[e.pointerId];
    var g = gesture;
    if (g && g.type === "swipe" && e.type === "pointerup") {
      var dx = e.clientX - g.x, dy = e.clientY - g.y;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) && set.length > 1) show(cur + (dx < 0 ? 1 : -1));
      else if (e.pointerType === "touch" && Math.abs(dx) < 10 && Math.abs(dy) < 10 && e.target === lbimg) {
        var now = Date.now();
        if (now - lastTap < 300) { zoomAt(S > 1.01 ? 1 : 2.5, e.clientX, e.clientY); lastTap = 0; } else lastTap = now;
      }
    } else if (g && g.type === "pan" && !g.moved && e.pointerType === "touch" && e.target === lbimg) {
      var n = Date.now();
      if (n - lastTap < 300) { zoomAt(1); lastTap = 0; } else lastTap = n;
    }
    gesture = null;
    var p = pts();
    if (p.length === 1) gesture = { type: S > 1.01 ? "pan" : "none", x: p[0].x, y: p[0].y, tx: TX, ty: TY, moved: true };
  }
  st.addEventListener("pointerup", up); st.addEventListener("pointercancel", up);
  window.addEventListener("resize", function () { if (!lb.hidden) { clamp(); apply(); } });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (!lb.hidden) close(); else if (!$("drawer").hidden) closeCart(); }
    if (lb.hidden || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
    if (e.key === "+" || e.key === "=") zoomAt(S * 1.6);
    if (e.key === "-") zoomAt(S / 1.6);
    if (e.key === "0") zoomAt(1);
  });

  drawFilters(); drawGrid(); drawCart();
})();
