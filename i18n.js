// Inglés = idioma original: el texto en inglés vive en el HTML (data-i18n="clave").
// Aquí solo está la traducción al español. El idioma se elige con ?lang=es|en,
// o con el botón (se recuerda en localStorage). Por defecto, siempre inglés.
(function () {
  var ES = {
    "title": "Perichana · Receta de familia",
    "eyebrow": "Receta de familia",
    "temp": "Página temporal",
    "lede": "Pimiento, tomate, huevo, atún y guindilla. Se echa sobre pan tostado. Pica.",

    "how-t": "Cómo se toma",
    "how1-h": "Coge con la cuchara",
    "how1-p": "Un poco. No medio bol.",
    "how2-h": "Échala sobre el pan",
    "how2-p": "Sobre una rebanada de pan tostado. No se unta.",
    "how3-h": "Dale un bocado",
    "how3-p": "Pica, de eso se trata. Si pica demasiado, más pan.",

    "band-big": "Se echa. No se unta.",
    "band-small": "Una cucharada sobre el pan. No hace falta cuchillo.",

    "ing-t": "Ingredientes",
    "u-pepper": "pimiento", "n-pepper": "Verde, italiano",
    "u-tomato": "bote", "n-tomato": "Tomate entero pelado, no triturado (bote pequeño)",
    "u-tuna": "latas", "n-tuna": "Atún al natural, latas ovaladas",
    "u-eggs": "huevos", "n-eggs": "Cocidos",
    "u-chilli": "guindillas", "n-chilli": "El Faro, más su caldo",
    "u-onion": "cebolla", "n-onion": "Mediana, o media grande",
    "u-garlic": "dientes", "n-garlic": "De ajo",
    "u-taste": "Al gusto", "n-taste-list": "Sal<br>Comino<br>Aceite<br>Vinagre",

    "prep-t": "Preparación",
    "s1": "<strong>Cuece los huevos</strong> unos 10 minutos, enfríalos en agua fría y pélalos.",
    "s2": "<strong>Trocea el pimiento, la cebolla y el ajo</strong> y échalos a la trituradora.",
    "s3": "<strong>Añade el tomate entero y las 8 guindillas</strong>, un chorrito de su caldo, sal, comino, aceite y vinagre. Tritura hasta que quede una salsa espesa.",
    "s4": "<strong>Pica los huevos a mano</strong> en trozos pequeños.",
    "s5": "<strong>Mezcla con una cuchara</strong> el huevo picado y el atún escurrido y desmenuzado. Ni el huevo ni el atún van a la trituradora.",
    "s6": "<strong>Prueba y rectifica</strong> de sal, vinagre y picante. Sirve sobre pan tostado.",

    "k1t": "No tritures el huevo",
    "k1p": "Se vuelve pasta. Pícalo a mano o usa la trituradora a pulsos muy suaves. El atún tampoco va dentro.",
    "k2t": "Guindillas que piquen",
    "k2p": "Las de El Faro, o de una marca que sepas que pica. Le dan la potencia, y su caldo también.",
    "k3t": "Tomate entero, no triturado",
    "k3p": "Usa tomate entero de bote, no del triturado. Bote pequeño: espesa; bote grande: más líquida. Empieza con menos, siempre puedes añadir más.",

    "serve-t": "Otras formas de tomarla",
    "serve1-h": "En tostadas",
    "serve1-p": "La de siempre. Tuesta pan y échala por encima.",
    "serve2-h": "Tupper para la oficina",
    "serve2-p": "Escurre un bote de garbanzos o judías, ponlos en el tupper y échale la perichana por encima. Ensalada al instante.",
    "serve3-h": "Más ideas",
    "serve3-p": "Pruébala sobre patatas cocidas, arroz o pasta.",

    "dl-t": "Llévatela",
    "dl-p": "Esta página es temporal. Guárdate la receta en el móvil.",
    "dl-pdf": "Descargar PDF",
    "dl-img": "Guardar como imagen",
    "share": "Compartir enlace",
    "credits": "Fotos: Wikimedia Commons, dominio público (tostada) y CC0 de Andy Li (garbanzos). Ilustraciones: originales.",
    "alt-toast": "Dos rebanadas de pan tostado",
    "alt-chickpeas": "Un bol de ensalada de garbanzos"
  };

  var EN_TITLE = document.title;
  var KEY = "perichana-lang";
  var altNodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n-alt]"));
  var altOriginal = altNodes.map(function (el) { return el.getAttribute("alt"); });
  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));
  var original = nodes.map(function (el) { return el.innerHTML; });

  function pick() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "es" || q === "en") return q;
    try { var s = localStorage.getItem(KEY); if (s === "es" || s === "en") return s; } catch (e) {}
    return "en";
  }

  function apply(lang) {
    document.documentElement.lang = lang;
    nodes.forEach(function (el, i) {
      var t = lang === "es" ? ES[el.getAttribute("data-i18n")] : undefined;
      el.innerHTML = t !== undefined ? t : original[i];
    });
    altNodes.forEach(function (el, i) {
      var t = lang === "es" ? ES[el.getAttribute("data-i18n-alt")] : undefined;
      el.setAttribute("alt", t !== undefined ? t : altOriginal[i]);
    });
    document.title = lang === "es" ? ES.title : EN_TITLE;

    var btn = document.getElementById("lang");
    if (btn) {
      btn.textContent = lang === "es" ? "EN" : "ES";
      btn.lang = lang === "es" ? "en" : "es";
      btn.setAttribute("aria-label", lang === "es" ? "Switch to English" : "Cambiar a español");
    }
    var barDl = document.getElementById("bar-dl");
    if (barDl) {
      barDl.href = "receta-perichana-" + lang + ".pdf";
      barDl.setAttribute("aria-label", lang === "es" ? "Descargar PDF" : "Download PDF");
    }
    var pdf = document.getElementById("dl-pdf");
    var png = document.getElementById("dl-png");
    if (pdf) pdf.href = "receta-perichana-" + lang + ".pdf";
    if (png) png.href = "receta-perichana-" + lang + ".png";
  }

  var current = pick();
  apply(current);

  var btn = document.getElementById("lang");
  if (btn) {
    btn.addEventListener("click", function () {
      current = current === "es" ? "en" : "es";
      try { localStorage.setItem(KEY, current); } catch (e) {}
      apply(current);
    });
  }

  window.perichanaLang = function () { return current; };
})();
