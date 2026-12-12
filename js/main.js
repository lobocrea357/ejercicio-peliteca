// =========================================================
// MAIN: estado, eventos y coordinación entre api.js, favoritos.js y ui.js
// Sigue los pasos del README en orden y prueba cada uno en el navegador (F12 → Console).
// IMPORTANTE: abre el proyecto con un servidor local (Live Server o `python3 -m http.server`),
// no con doble clic: los módulos de JavaScript (import/export) lo necesitan.
// =========================================================

console.log("main.js conectado correctamente");

// PASO 4 — Imports y selección de elementos
// - Importa lo que necesitas de ./api.js, ./favoritos.js, ./ui.js y ./utils.js.
//   Ejemplo: import { obtenerGeneros, explorarPeliculas } from "./api.js";
// - Crea una función $ = (selector) => document.querySelector(selector) y un objeto `dom` con:
//   #buscador, #input-busqueda, #select-genero, #select-orden, #filtros, #nota-filtros,
//   #titulo-seccion, #estado, #grilla, #paginacion, #btn-explorar, #btn-favoritos,
//   #contador-fav, #btn-tema, #detalle


// PASO 5 — Estado guardado en la URL (hash)
// En vez de variables sueltas, la fuente de verdad es location.hash. Ejemplo: #q=matrix&g=28&p=2&m=603
//   q = búsqueda · g = género · s = orden · p = página · v=fav (vista favoritas) · m = id de la película abierta
// Ventajas: se puede compartir el link y el botón "atrás" del navegador funciona gratis.
// - leerHash(): usa new URLSearchParams(location.hash.slice(1)) y devuelve un objeto
//   { query, genre, sort, page, view, movie } con valores por defecto
//   (sort "popularity.desc", page 1 y como máximo MAX_PAGINAS, view "explorar").
// - navegar(cambios): combina leerHash() con `cambios` ({ ...actual, ...cambios }), arma un
//   URLSearchParams SIN los valores por defecto y asigna location.hash.
//   Ej: navegar({ query: "matrix", page: 1 })


// PASO 6 — Cargar el listado (async / await)
// - cargarLista(estado): muestra renderEsqueletos(...), pide los datos y dibuja:
//     * si estado.query no está vacío → buscarPeliculas({ texto, pagina })
//     * si no → explorarPeliculas({ pagina, genero, orden })
//   Si results viene vacío → renderMensaje("🔍", "Sin resultados", ...).
//   Si hay resultados → renderGrilla(...) y renderPaginacion(..., Math.min(total_pages, MAX_PAGINAS)).
// - Usa try / catch. Si el error es ErrorApi con estado 401 → renderPedirClave(...)
//   (al guardar la clave: guardarClave(clave) y location.reload()).
//   Cualquier otro error → renderMensaje con un botón "Reintentar".
// - ⭐ Cancelación: guarda un AbortController en una variable de módulo; antes de cada
//   petición haz controlAnterior?.abort() y pasa su .signal. Si el error es AbortError, ignóralo.
// - Guarda cada película recibida en un Map (peliculasEnPantalla.set(p.id, p)): lo necesitarás para favoritos.
// - cargarFavoritas(): dibuja listarFavoritos() con renderGrilla; si no hay ninguna, mensaje "💔 Aún no tienes favoritas".


// PASO 7 — Reaccionar a la URL
// - sincronizarControles(estado): deja el input, los selects y los botones coherentes con la URL:
//     * input.value = query; selects con su valor; select de género y orden `disabled` si hay búsqueda
//     * #nota-filtros visible solo si hay búsqueda (propiedad hidden); #filtros oculto en la vista favoritas
//     * classList.toggle("activo", ...) en #btn-explorar / #btn-favoritos
//     * el texto de #titulo-seccion: "Mis favoritas", `Resultados para “...”` o "Películas populares"
// - alCambiarHash(): lee la URL, sincroniza los controles y decide:
//     * vista favoritas → cargarFavoritas() · si no → cargarLista(estado)
//     * Para NO recargar la lista cuando solo cambia el detalle (m), guarda una "clave" de la
//       última búsqueda (query|genre|sort|page) y compárala.
//     * si hay `movie` → abrirDetalle(movie), si no → cerrarDetalle()
//   Conéctala: window.addEventListener("hashchange", alCambiarHash)


// PASO 8 — Eventos de búsqueda, filtros y navegación
// - "input" en el buscador, con debounce(…, 450) → navegar({ query: texto.trim(), page: 1 })
// - "submit" del formulario del buscador → preventDefault() y navegar de inmediato.
// - "change" en género y orden → navegar({ genre / sort, page: 1 })
// - "click" en #btn-explorar → navegar({ view: "explorar" }) y #btn-favoritos → navegar({ view: "fav", movie: "" })
// - "click" en #paginacion con DELEGACIÓN de eventos:
//     const boton = e.target.closest("button[data-pagina]") → navegar({ page: Number(boton.dataset.pagina) })
// - Atajo de teclado: con "keydown" en document, si la tecla es "/" y NO estás escribiendo en un
//   input/select, haz preventDefault() y enfoca el buscador.


// PASO 9 — Favoritos desde las tarjetas
// - "click" en #grilla (delegación). Dentro: const tarjeta = e.target.closest(".tarjeta")
//     * Si el clic fue en ".btn-fav": alternarFavorita(película) y actualiza el corazón (ver abajo).
//       La película sale de listarFavoritos() o de tu Map peliculasEnPantalla.
//       En la vista favoritas, al quitar una: tarjeta.remove() y si ya no quedan, cargarFavoritas().
//     * Si no: navegar({ movie: Number(tarjeta.dataset.id) }) para abrir el detalle.
// - pintarFavorita(id, esFav): busca TODOS los [data-fav="id"] (querySelectorAll) y cambia
//   su texto ("❤" / "♡"), su aria-pressed y su aria-label.
// - actualizarContadorFav(): pone listarFavoritos().length en #contador-fav. Llámala al iniciar y tras cada cambio.


// PASO 10 — El detalle (<dialog>)
// - abrirDetalle(id): si !dialogo.open → dialogo.showModal(). Muestra renderDetalleCargando(...),
//   pide obtenerDetalle(id, signal) y llama renderDetalle(dialogo, datos, esFavorita(datos.id), cerrarDetalle).
//   (Guarda `datos` en una variable: la usarás para marcar favorita desde el detalle.) Maneja errores.
// - cerrarDetalle(): si está abierto → dialogo.close()
// - Evento "close" del dialog (se dispara con el botón ✕, con Esc o con close()):
//   si la URL aún tiene `movie` → navegar({ movie: "" }).
// - "click" dentro del dialog (delegación):
//     * si e.target === dialogo (clic en el fondo oscuro) → cerrarDetalle()
//     * si e.target.closest("[data-similar]") → navegar({ movie: id })
//     * si e.target.closest(".btn-fav") → alternarFavorita + pintarFavorita + actualizarContadorFav


// PASO 11 — Tema claro / oscuro
// - aplicarTema(tema): document.documentElement.dataset.theme = tema y guárdalo en localStorage.
// - Al iniciar: usa el tema guardado o, si no hay, matchMedia("(prefers-color-scheme: light)").matches.
// - "click" en #btn-tema → alterna entre "dark" y "light".


// PASO 12 — Arrancar la app
// async function iniciar():
//   1. actualizarContadorFav()
//   2. Si !obtenerClave() → renderPedirClave(...) y termina.
//   3. Carga los géneros con obtenerGeneros() y agrégalos al select:  new Option(g.name, g.id)
//      (si falla, muestra el error).
//   4. alCambiarHash()  ← dibuja según la URL actual
// No olvides llamar a iniciar() al final del archivo.


// ---------- RETOS EXTRA ----------
// ⭐ Scroll infinito: en vez de paginación, carga la siguiente página con IntersectionObserver.
// ⭐ Cachea las respuestas de la API en sessionStorage para no repetir peticiones.
// ⭐ Ordena las favoritas por título o por nota con un <select> nuevo.
// ⭐ Muestra un "toast" ("Agregada a favoritas") que desaparece solo con setTimeout.
