/* Rellena los datos del titular en las páginas legales desde config.js */
(function () {
  "use strict";
  var t = (window.LKZ && window.LKZ.titular) || {};
  var wa = window.LKZ ? "+" + window.LKZ.whatsapp.replace(/^34/, "34 ") : "";
  document.querySelectorAll("[data-t]").forEach(function (e) {
    var k = e.getAttribute("data-t"), v = k === "whatsapp" ? wa : t[k];
    if (v) { e.textContent = v; } else { e.textContent = "[pendiente]"; e.className = "pend"; }
  });
  var y = document.getElementById("yr"); if (y) y.textContent = new Date().getFullYear();
})();
