// =========================================================
// UI: funciones que CONSTRUYEN el HTML (no hacen fetch ni guardan estado).
// Reciben datos → devuelven / insertan elementos del DOM.
// Regla: usa el() de utils.js (o createElement). NUNCA innerHTML con datos de la API.
// =========================================================
import { IMG_BASE } from "./config.js";
import { el, anio, duracion, nota } from "./utils.js";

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
export function renderEsqueletos(contenedor, cantidad = 12) {
  contenedor.replaceChildren(
    ...Array.from({ length: cantidad }, () => el("div", { class: "tarjeta esqueleto", "aria-hidden": "true" }))
  );
}

// Mensaje centrado: icono, título, texto y (opcional) más elementos como un botón.
export function renderMensaje(contenedor, icono, titulo, texto, ...extra) {
  contenedor.replaceChildren(
    el("div", { class: "mensaje" }, el("span", { class: "mensaje-icono" }, icono), el("h2", {}, titulo), el("p", {}, texto), ...extra)
  );
}

// Formulario para pegar la API key. Llama a alGuardar(clave) cuando el usuario la envía.
export function renderPedirClave(contenedor, motivo, alGuardar) {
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

export function renderDetalleCargando(dialogo) {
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

// TODO (JS · Paso 3): export function crearTarjeta(p, esFav)
// Recibe una película de TMDB y devuelve este DOM (los nombres de clase ya tienen CSS):
//   <article class="tarjeta" data-id="603">
//     <button type="button" class="tarjeta-abrir" aria-label="Ver detalle de {title}">
//        <img src="{w342}" alt="Póster de {title}" loading="lazy">   ← si NO hay poster_path:
//                                                                      <div class="sin-poster">🎬</div>
//     </button>
//     <span class="nota">★ 8.2</span>                (usa nota(p.vote_average))
//     {botonFavorito(p.id, esFav)}
//     <div class="tarjeta-info"><h3>{title}</h3><p>{año}</p></div>   (usa anio(p.release_date))
//   </article>
// Pista: el("article", { class: "tarjeta", dataset: { id: p.id } }, hijo1, hijo2, ...)

// TODO (JS · Paso 3): export function renderGrilla(contenedor, peliculas, esFavorita)
// Reemplaza el contenido de `contenedor` con una tarjeta por película.
// `esFavorita` es una FUNCIÓN: esFavorita(p.id) → true/false.  (Pista: map + replaceChildren)

// TODO (JS · Paso 3): export function renderPaginacion(contenedor, actual, total)
// - Si total <= 1: deja el contenedor vacío y termina.
// - Crea: botón "← Anterior" (disabled si actual <= 1), un botón por cada valor de
//   paginasVisibles(actual, total) y botón "Siguiente →" (disabled si actual >= total).
// - Los números "…" no son botones: usa <span class="puntos">…</span>.
// - Cada botón lleva data-pagina="{número}" (lo usará el evento click en main.js).
// - El botón de la página actual lleva class="actual" y aria-current="page".

// TODO (JS · Paso 3): export function renderDetalle(dialogo, d, esFav, alCerrar)
// Dibuja la película completa dentro del <dialog>. `d` es la respuesta de obtenerDetalle().
// Estructura (todo con clases que ya tienen CSS):
//   <div class="detalle-cabecera" style="--imagen:url({backdrop w780})">     ← si no hay backdrop: --imagen:none
//     <button class="btn-cerrar" aria-label="Cerrar">✕</button>             ← al hacer clic ejecuta alCerrar()
//   </div>
//   <div class="detalle-cuerpo">
//     <img class="detalle-poster" src="{poster w500}" alt="Póster de ...">   (o <div class="detalle-poster sin-poster">🎬</div>)
//     <div class="detalle-texto">
//       <h2>{title}<span class="anio"> ({año})</span></h2>
//       <p class="lema">“{tagline}”</p>                                       (solo si existe tagline)
//       <p class="meta">★ {nota} · {duracion(d.runtime)} · Dirige {director}</p>
//       <ul class="generos"><li>Acción</li>...</ul>
//       <p class="sinopsis">{overview o "Sin sinopsis disponible en español."}</p>
//       <div class="detalle-acciones">{botón tráiler}{botonFavorito(d.id, esFav)}</div>
//     </div>
//   </div>
//   <section class="bloque"><h3>Reparto</h3><ul class="reparto"> <li><img/><strong>nombre</strong><span>personaje</span></li> ...8 </ul></section>
//   <section class="bloque"><h3>Películas similares</h3><ul class="similares">
//        <li><button data-similar="{id}" aria-label="{title}"><img src="{w185}"/></button></li> ...8 </ul></section>
//
// Dónde sacar cada dato:
//   director → d.credits.crew.find(c => c.job === "Director")
//   reparto  → d.credits.cast.slice(0, 8)         (foto: profile_path, w185)
//   tráiler  → d.videos.results.find(v => v.site === "YouTube" && v.type === "Trailer")
//   similares→ d.similar.results.filter(s => s.poster_path).slice(0, 8)
// Si no hay reparto o similares, NO crees esa sección.
//
// Botón del tráiler: <div class="trailer"><button class="btn-primario">▶ Ver tráiler</button></div>
//   Al hacer clic, reemplaza el botón por un <iframe> con
//   src = `https://www.youtube-nocookie.com/embed/${trailer.key}?autoplay=1`
//   (solo cargamos el video si el usuario lo pide: ahorra datos).
