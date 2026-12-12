// =========================================================
// UI: funciones que CONSTRUYEN el HTML (no hacen fetch ni guardan estado).
// Reciben datos → devuelven / insertan elementos del DOM.
// Regla: usa el() de utils.js (o createElement). NUNCA innerHTML con datos de la API.
// =========================================================

// URL de una imagen de TMDB: img("/abc.jpg", "w342") → https://image.tmdb.org/t/p/w342/abc.jpg
const img = (ruta, tam) => `${IMG_BASE}/${tam}${ruta}`;

/* ---------------------------------------------------------
   YA LISTAS (úsalas, léelas para aprender cómo se hacen)
   --------------------------------------------------------- */

// Botón corazón. aria-pressed="true" lo pinta de rojo (el CSS ya lo hace).
function botonFavorito(id, esFav) {
  return el("button", {
    type: "button", class: "btn-fav", "data-fav": id,
    "aria-pressed": String(esFav),
    "aria-label": esFav ? "Quitar de favoritos" : "Agregar a favoritos",
  }, esFav ? "❤" : "♡");
}

// 12 tarjetas "fantasma" que se muestran mientras carga la API.
function renderEsqueletos(contenedor, cantidad = 12) {
  contenedor.replaceChildren(
    ...Array.from({ length: cantidad }, () => el("div", { class: "tarjeta esqueleto", "aria-hidden": "true" }))
  );
}

// Mensaje centrado: icono, título, texto y (opcional) más elementos como un botón.
function renderMensaje(contenedor, icono, titulo, texto, ...extra) {
  contenedor.replaceChildren(
    el("div", { class: "mensaje" }, el("span", { class: "mensaje-icono" }, icono), el("h2", {}, titulo), el("p", {}, texto), ...extra)
  );
}

// Formulario para pegar la API key. Llama a alGuardar(clave) cuando el usuario la envía.
function renderPedirClave(contenedor, motivo, alGuardar) {
  const input = el("input", { type: "text", placeholder: "Pega tu API Key (v3)", "aria-label": "API Key de TMDB", autocomplete: "off" });
  const formulario = el("form", { class: "form-clave" }, input, el("button", { type: "submit" }, "Guardar y continuar"));
  formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    if (input.value.trim()) alGuardar(input.value);
  });
  renderMensaje(
    contenedor, "🔑", "Necesitamos tu API Key de TMDB", motivo, formulario,
    el("p", { class: "ayuda" }, "Es gratis: ",
      el("a", { href: "https://www.themoviedb.org/settings/api", target: "_blank", rel: "noopener" }, "themoviedb.org/settings/api"),
      ". Se guarda solo en tu navegador.")
  );
}

function renderDetalleCargando(dialogo) {
  dialogo.replaceChildren(el("div", { class: "detalle-cargando" }, el("div", { class: "spinner" }), el("p", {}, "Cargando…")));
}

// Números de página a mostrar: 1 … 4 5 [6] 7 8 … 500   (el algoritmo ya está hecho)
function paginasVisibles(actual, total) {
  const set = new Set([1, total]);
  for (let i = actual - 2; i <= actual + 2; i++) if (i >= 1 && i <= total) set.add(i);
  const orden = [...set].sort((a, b) => a - b);
  const resultado = [];
  orden.forEach((n, i) => {
    if (i > 0 && n - orden[i - 1] > 1) resultado.push("…");
    resultado.push(n);
  });
  return resultado;
}

/* ---------------------------------------------------------
   TU TRABAJO
   --------------------------------------------------------- */

// =========================================================
// 📖 SINTAXIS QUE VAS A NECESITAR (ejemplos con otros temas, solo para ver la forma)
// =========================================================
//
// ▸ Crear piezas de HTML con el():   el("etiqueta", { atributos }, contenido1, contenido2, ...)
//      el("li", { class: "fruta", dataset: { id: 7 } }, "Manzana")
//          →  <li class="fruta" data-id="7">Manzana</li>
//      el("ul", {}, el("li", {}, "Uno"), el("li", {}, "Dos"))
//          →  <ul><li>Uno</li><li>Dos</li></ul>
//      Atributos con guion se escriben entre comillas:  { "aria-label": "Cerrar" }
//      Un evento se escribe con "on" delante:           { onclick: miFuncion }
//
// ▸ Convertir una lista de datos en una lista de elementos con .map:
//      const frutas = ["pera", "uva"];
//      const items = frutas.map((fruta) => el("li", {}, fruta));     // → [<li>pera</li>, <li>uva</li>]
//
// ▸ Meter elementos dentro de un contenedor (borra lo anterior). Los ... "desparraman" la lista:
//      contenedor.replaceChildren(...items);          contenedor.replaceChildren();   // vacío
//
// ▸ Elegir entre dos opciones según una condición (operador ?:):
//      const texto = esFav ? "❤" : "♡";               // si esFav es true → "❤", si no → "♡"
//
// ▸ Incluir algo solo si existe (con &&, y si no existe se pone null):
//      const lema = d.tagline ? el("p", {}, d.tagline) : null;      // el() ignora los null
//
// ▸ Salir de una función antes de tiempo:
//      if (total <= 1) { ...; return; }
//
// ▸ Texto con variables adentro (comillas invertidas ` ` y ${ }):
//      `Ver detalle de ${titulo}`
//
// ▸ Buscar un elemento en una lista:
//      const ana = personas.find((p) => p.nombre === "Ana");        // devuelve ese elemento (o undefined)
//
// ▸ Tomar solo los primeros N de una lista:
//      lista.slice(0, 8)
//
// ▸ Una lista con "?." no se rompe si falta una parte:
//      d.credits?.cast     // si d.credits no existe, da undefined en vez de error
//
// ▸ Qué hacer al hacer clic en un botón creado con el():
//      el("button", { onclick: () => { ...lo que pasa... } }, "Texto del botón")
//
// =========================================================
// 🧩 PASO 3 · TUS TAREAS EN ESTE ARCHIVO (4 funciones que "dibujan" la página)
// =========================================================
// Idea general: con JavaScript puedes CREAR piezas de HTML. En este proyecto usamos el()
// (está en utils.js) que funciona así:
//
//   el("etiqueta", { atributos }, hijo1, hijo2, ...)
//
//   el("p", { class: "saludo" }, "Hola")             →  <p class="saludo">Hola</p>
//   el("div", { class: "caja" }, el("h3", {}, "Título"), el("p", {}, "Texto"))
//                                                    →  <div class="caja"><h3>Título</h3><p>Texto</p></div>
//
// Las clases (class: "tarjeta", "nota", etc.) ya tienen su diseño en el CSS. Solo tienes que
// ponerlas con el nombre exacto y la página se verá bonita.
//
// ---------------------------------------------------------
// 🧩 TAREA 3.1:  function crearTarjeta(p, esFav)
// ---------------------------------------------------------
// Crea UNA tarjeta de película (el cuadrito con el póster). Recibe:
//    p      → los datos de la película (p.title, p.poster_path, p.release_date, p.vote_average, p.id)
//    esFav  → true/false: si es favorita o no
// Debe construir exactamente esto:
//
//   <article class="tarjeta" data-id="603">
//     <button type="button" class="tarjeta-abrir" aria-label="Ver detalle de TÍTULO">
//        <img src="..." alt="Póster de TÍTULO" loading="lazy">
//     </button>
//     <span class="nota">★ 8.2</span>
//     (aquí va el botón corazón)
//     <div class="tarjeta-info"> <h3>TÍTULO</h3> <p>2020</p> </div>
//   </article>
//
// Cómo armarla, de adentro hacia afuera:
//   1. El póster. Si la película tiene p.poster_path → crea el <img> con
//        src = img(p.poster_path, "w342")   (la función img() ya está arriba y arma la dirección completa)
//      Si NO tiene → en vez de imagen usa  el("div", { class: "sin-poster" }, "🎬")
//   2. La nota: el("span", { class: "nota" }, "★ " + nota(p.vote_average))
//   3. El corazón: ya existe la función botonFavorito(p.id, esFav). Solo llámala.
//   4. La info: un <div class="tarjeta-info"> con un <h3> (título) y un <p> (el año: anio(p.release_date)).
//   5. Junta todo en el <article>. El "data-id" se escribe así:  dataset: { id: p.id }
//
// 🧩 TAREA 3.2:  function renderGrilla(contenedor, peliculas, esFavorita)
// ---------------------------------------------------------
// Dibuja TODAS las tarjetas dentro de un contenedor (la grilla de la página).
//   - `peliculas` es una lista. Conviértela en una lista de tarjetas con .map(...) usando crearTarjeta.
//   - `esFavorita` es una FUNCIÓN que le pasas el id y te dice true/false: esFavorita(p.id).
//   - Mete las tarjetas en el contenedor con  contenedor.replaceChildren(...tarjetas)
//     (replaceChildren borra lo que había antes y pone lo nuevo).
//
// 🧩 TAREA 3.3:  function renderPaginacion(contenedor, actual, total)
// ---------------------------------------------------------
// Dibuja los botones de página:   ← Anterior   1 … 4 5 [6] 7 8 … 40   Siguiente →
//   - Si total es 1 o menos, vacía el contenedor (replaceChildren()) y termina con return.
//   - Botón "← Anterior": desactivado (disabled) cuando actual <= 1.
//   - Un botón por cada elemento de  paginasVisibles(actual, total)  (esa función ya está hecha y
//     devuelve algo como [1, "…", 4, 5, 6, 7, 8, "…", 40]).
//        · si el elemento es "…" → NO es botón: usa  el("span", { class: "puntos" }, "…")
//        · si es un número → botón con ese número como texto
//        · el botón de la página actual lleva class: "actual" y  aria-current: "page"
//   - Botón "Siguiente →": desactivado cuando actual >= total.
//   - IMPORTANTE: cada botón debe llevar  dataset: { pagina: numeroDePagina }
//     (Anterior lleva actual - 1, Siguiente lleva actual + 1). Así, luego, main.js sabrá a qué página ir.
//
// 🧩 TAREA 3.4:  function renderDetalle(dialogo, d, esFav, alCerrar)
// ---------------------------------------------------------
// Dibuja la ventana con TODA la información de una película. Es la más larga: hazla por partes
// y prueba cada parte antes de seguir (puedes crear funciones pequeñas para cada parte).
//   dialogo   → la ventana (el <dialog>) donde se dibuja
//   d         → los datos completos de la película (lo que devuelve obtenerDetalle)
//   esFav     → true/false
//   alCerrar  → función que cierra la ventana (se la das al botón ✕)
//
// Parte A — la cabecera (imagen de fondo + botón cerrar):
//   <div class="detalle-cabecera" style="--imagen:url(DIRECCION)">
//       <button type="button" class="btn-cerrar" aria-label="Cerrar">✕</button>
//   </div>
//   DIRECCION = img(d.backdrop_path, "w780"). Si no hay d.backdrop_path escribe  --imagen:none
//   Al botón ✕ ponle  onclick: alCerrar
//
// Parte B — póster y datos (todo dentro de <div class="detalle-cuerpo">):
//   · el póster:  <img class="detalle-poster" src=img(d.poster_path,"w500") alt="Póster de ...">
//     (si no hay póster:  <div class="detalle-poster sin-poster">🎬</div>)
//   · y al lado un <div class="detalle-texto"> con:
//        <h2>TÍTULO <span class="anio"> (2019)</span></h2>
//        <p class="lema">“frase”</p>                  ← solo si d.tagline existe
//        <p class="meta">★ 8.2 · 2h 8m · Dirige NOMBRE</p>   (usa nota(), duracion(d.runtime))
//        <ul class="generos"><li>Acción</li><li>Aventura</li></ul>   (un <li> por cada d.genres)
//        <p class="sinopsis">d.overview, o "Sin sinopsis disponible en español."</p>
//        <div class="detalle-acciones"> botón del tráiler + botonFavorito(d.id, esFav) </div>
//   · El director se busca así:  d.credits.crew.find(persona => persona.job === "Director")
//
// Parte C — el tráiler (dentro de detalle-acciones):
//   El tráiler es el primer video de d.videos.results que cumpla  site === "YouTube" y type === "Trailer".
//   Si existe, crea  <div class="trailer"> con un botón (class "btn-primario") que diga "▶ Ver tráiler".
//   Al hacer clic en el botón, reemplaza su contenido por un <iframe> (un video incrustado) con:
//        src = `https://www.youtube-nocookie.com/embed/${trailer.key}?autoplay=1`
//   (así el video solo se carga si el usuario lo pide).
//
// Parte D — reparto (solo si hay actores):
//   <section class="bloque"><h3>Reparto</h3>
//     <ul class="reparto"> por cada actor (máximo 8, con .slice(0, 8) sobre d.credits.cast):
//        <li> <img src=img(actor.profile_path,"w185") alt=nombre> <strong>nombre</strong> <span>personaje</span> </li>
//     </ul></section>
//   (si el actor no tiene foto, usa  <div class="sin-poster">👤</div>)
//
// Parte E — películas similares (solo si hay):
//   <section class="bloque"><h3>Películas similares</h3>
//     <ul class="similares"> por cada una (máximo 8, y solo las que tengan poster_path; sale de d.similar.results):
//        <li><button type="button" data-similar="ID" aria-label="TÍTULO"> <img src=img(s.poster_path,"w185")> </button></li>
//     </ul></section>
//
// Al final, junta A, B, D y E (en ese orden) con  dialogo.replaceChildren(...)
// Si una sección no aplica (por ejemplo no hay reparto), no la incluyas (ni siquiera vacía).
//
// ✅ Cómo saber que funciona: cuando termines main.js, haz clic en una película y mira la ventana.
//    Mientras tanto puedes probar tarjetas en la consola (F12):
//      document.getElementById("grilla").append(crearTarjeta({ id: 1, title: "Prueba", release_date: "2020-01-01", vote_average: 7.5 }, false))
