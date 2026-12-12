// =========================================================
// PELITECA · TODO EL JAVASCRIPT VA EN ESTE ARCHIVO
// Vas a conectar la página con la API de TMDB (internet) para mostrar películas, filtrarlas,
// buscarlas, paginarlas, guardar favoritas y ver el detalle de cada una.
//
// Para probar: abre index.html con doble clic (necesitas internet). Después de cada cambio, recarga con F5.
// Si algo falla: F12 → pestaña Console → lee el error en rojo. Prueba cada paso antes de seguir.
// =========================================================


// =========================================================
// ✅ CONFIGURACIÓN (ya está lista, no la cambies)
// =========================================================
// API_KEY es tu "llave" para que TMDB te deje pedir datos. Las demás son partes de las direcciones (URL).
// IMG + un tamaño + poster_path = dirección completa de una imagen. Ejemplo: `${IMG}/w342${pelicula.poster_path}`
const API_KEY = "ecbcdcf9044928d12b179d9153f5a269";
const API     = "https://api.themoviedb.org/3";
const IDIOMA  = "es-MX";
const IMG     = "https://image.tmdb.org/t/p";


// =========================================================
// 📖 SINTAXIS QUE VAS A NECESITAR (ejemplos con otros temas, solo para ver la forma)
// =========================================================
//
// ▸ Agarrar un elemento de la página y guardarlo en una variable (el # es porque se busca por id):
//      const cajaEl = document.querySelector("#caja");
//
// ▸ Texto con variables adentro (comillas invertidas ` ` y ${ }); puede ocupar varias líneas:
//      const saludo = `Hola ${nombre}, tienes ${edad} años`;
//
// ▸ Armar HTML repitiendo un molde por cada elemento de una lista, y ponerlo en la página:
//      let valor = "";                                  // empieza vacío
//      frutas.forEach(fruta => {                        // por cada fruta de la lista...
//          valor += `<li>${fruta.nombre}</li>`;         // ...agrega un pedacito de HTML (+= "suma" texto)
//      });
//      listaEl.innerHTML = valor;                       // al final lo pones dentro de la página
//
// ▸ Elegir entre dos opciones según una condición (operador ?:  "si pasa esto, tal cosa; si no, tal otra"):
//      const icono = esFav ? "❤" : "♡";
//      const imagen = fruta.foto ? `<img src="${fruta.foto}">` : `<div>sin foto</div>`;
//
// ▸ Función normal y función que espera cosas (async). await = "espera aquí hasta que llegue":
//      function saludar(nombre) { ...; }
//      async function traer() {
//          const respuesta = await fetch("https://ejemplo.com/datos");   // hace el pedido a internet
//          const datos = await respuesta.json();                          // convierte la respuesta en datos que JS entiende
//          return datos;                                                  // devuelve el resultado
//      }
//
// ▸ Que el programa no se rompa si algo falla: try / catch, y revisar el código de respuesta (200 = todo bien):
//      try {
//          const respuesta = await fetch(url);
//          if (respuesta.status === 200) { ...todo bien... } else { ...algo salió mal... }
//      } catch (error) {
//          console.log(error);                          // pasa, por ejemplo, si no hay internet
//      }
//
// ▸ Reaccionar a algo que hace el usuario (evento). "e" es la información del evento:
//      cajaEl.addEventListener("click", (e) => { ... });
//      selectEl.addEventListener("change", () => { ... });       // cuando cambia la opción elegida
//      inputEl.addEventListener("keyup", () => { ... });         // cada vez que se suelta una tecla
//      formEl.addEventListener("submit", (e) => { e.preventDefault(); });   // evita que el formulario recargue la página
//      addEventListener("DOMContentLoaded", () => { ... });      // cuando la página terminó de cargar
//
// ▸ Saber QUÉ se tocó dentro de una caja (un solo evento en la caja sirve para todos sus botones):
//      e.target.closest(".boton")     // sube desde lo tocado hasta encontrar un elemento con esa clase (o null si no hay)
//      elemento.dataset.id            // lee el atributo data-id="..." del HTML (siempre llega como TEXTO)
//      Number("28")                   // convierte texto a número
//
// ▸ Condiciones:
//      if (texto === "") { return; }       // return = "sal de la función ya"
//      if (!lista.length) { ... }          // ! significa "no"
//      if (a || b) { ... }   if (a && b) { ... }     // || es "o"   && es "y"
//
// ▸ Trabajar con listas (arreglos):
//      lista.find(p => p.id === 5)           // el primer elemento que cumpla (o undefined)
//      lista.some(p => p.id === 5)           // ¿hay alguno que cumpla?  → true / false
//      lista.filter(p => p.id !== 5)         // lista nueva SOLO con los que cumplen
//      lista.slice(0, 8)                     // solo los primeros 8
//      lista.unshift(elemento)               // agrega al PRINCIPIO
//
// ▸ Guardar y leer en la "libretita" del navegador (solo guarda texto, por eso JSON):
//      localStorage.setItem("clave", JSON.stringify(lista));
//      const lista = JSON.parse(localStorage.getItem("clave")) || [];     // si no hay nada, usa una lista vacía
//
// ▸ Cambiar cosas de un elemento:
//      el.textContent = "texto";    el.innerHTML = "<b>html</b>";    el.hidden = true;    el.disabled = true;
//      el.classList.toggle("activo", condicion);       // pone la clase si condicion es true, la quita si es false
//      el.setAttribute("aria-pressed", "true");
//
// ▸ Buscar VARIOS elementos y recorrerlos:
//      document.querySelectorAll(".estrella").forEach(e => { e.textContent = "★"; });
//
// ▸ Ventana <dialog>:   ventana.showModal();   ventana.close();   ventana.open   // true si está abierta
//
// ▸ Texto seguro para una dirección de internet:   encodeURIComponent("el señor de los anillos")
// ▸ Quitar espacios al principio y final:            texto.trim()
//


// =========================================================
// 🧩 PASO 1 — Agarrar los elementos de la página
// =========================================================
// Mira index.html: cada zona importante tiene un id. Crea una constante con document.querySelector("#id") para cada una:
//      #buscador → buscadorEl         #input-busqueda → inputBusquedaEl     #select-genero → selectGeneroEl
//      #select-orden → selectOrdenEl  #filtros → filtrosEl                  #nota-filtros → notaFiltrosEl
//      #titulo-seccion → tituloEl     #estado → estadoEl                    #grilla → grillaEl
//      #paginacion → paginacionEl     #btn-explorar → btnExplorarEl         #btn-favoritos → btnFavoritosEl
//      #contador-fav → contadorFavEl  #btn-tema → btnTemaEl                 #detalle → detalleEl
// ✅ Prueba: en la consola (F12) escribe  grillaEl  y debe mostrar el elemento (no un error).


// =========================================================
// 🧩 PASO 2 — Variables globales (la "memoria" de la página)
// =========================================================
// Son variables que se crean AFUERA de las funciones para que todas las funciones las puedan leer y cambiar.
// Usa let (porque van a cambiar):
//      let paginaActual = 1;            // en qué página de resultados estamos
//      let totalPaginas = 1;            // cuántas páginas hay en total
//      let generoActual = "";           // id del género elegido ("" = todos)
//      let ordenActual = "popularity.desc";     // cómo ordenar
//      let textoBusqueda = "";          // lo que se está buscando ("" = nada)
//      let vistaActual = "explorar";    // "explorar" o "favoritas"
//      let peliculasActuales = [];      // las películas que se ven ahora en pantalla
//      let peliculaDetalle = null;      // la película cuyo detalle está abierto
//      let favoritas = JSON.parse(localStorage.getItem("peliteca-favoritas")) || [];   // las favoritas guardadas
// (La última lee tus favoritas guardadas; si no hay, empieza con una lista vacía.)


// =========================================================
// 🧩 PASO 3 — La función que se conecta a internet:  pedirDatos(url)
// =========================================================
// ¿Qué es? Es el "mensajero": va a TMDB con una dirección y te trae los datos. TODAS las demás funciones la usan,
// por eso la escribes UNA sola vez.      async function pedirDatos(url) { ... }
// Pasos dentro de la función:
//   1. Abre un  try { ... } catch (error) { ... }
//   2. Dentro del try:  const resp = await fetch(url);
//   3. Pregunta si todo salió bien:  if (resp.status === 200) { ... } else { ... }
//        · si salió bien: const datos = await resp.json();   y devuelve  datos  (return)
//        · si no: console.log("error del api", resp.status);  y devuelve  null
//   4. En el catch: console.log(error);  y devuelve  null     (así la página no se rompe si no hay internet)
// ✅ Prueba (consola):  pedirDatos(`${API}/genre/movie/list?api_key=${API_KEY}&language=${IDIOMA}`).then(console.log)
//    Debe imprimir un objeto con una lista llamada genres (Acción, Aventura...). Si sale null, revisa el error en rojo.


// =========================================================
// 🧩 PASO 4 — Los géneros (llenar el selector "Género")
// =========================================================
// async function cargarGeneros()
//   1. const datos = await pedirDatos(`${API}/genre/movie/list?api_key=${API_KEY}&language=${IDIOMA}`);
//   2. Si datos es null → return.
//   3. Arma el texto de las opciones. Empieza con la opción "Todos":
//          let valor = `<option value="">Todos</option>`;
//      y por cada género de  datos.genres  (forEach) suma:   <option value="${element.id}">${element.name}</option>
//   4. selectGeneroEl.innerHTML = valor;
// ✅ Prueba: llámala desde la consola (cargarGeneros()) y abre el selector: deben salir géneros.


// =========================================================
// 🧩 PASO 5 — Cargar y mostrar las películas
// =========================================================
// Tarea 5.1 — function mostrarMensaje(icono, titulo, texto)
//   Escribe en estadoEl.innerHTML este molde (cambia lo que varía):
//        <div class="mensaje">
//            <span class="mensaje-icono">${icono}</span>
//            <h2>${titulo}</h2>
//            <p>${texto}</p>
//        </div>
//   Sirve para avisar "Cargando...", "Sin resultados" o "Algo salió mal".
//
// Tarea 5.2 — async function cargarPeliculas()
//   Pide las películas según lo que haya elegido el usuario y las dibuja.
//     1. Limpia lo anterior:  grillaEl.innerHTML = "";  paginacionEl.innerHTML = "";
//     2. Avisa que carga:  mostrarMensaje("⏳", "Cargando...", "Un momento, buscando películas.");
//     3. Decide qué dirección (URL) pedir:
//          · Si textoBusqueda NO está vacío → BUSCAR:
//              `${API}/search/movie?api_key=${API_KEY}&language=${IDIOMA}&page=${paginaActual}&query=${encodeURIComponent(textoBusqueda)}`
//          · Si está vacío → EXPLORAR:
//              `${API}/discover/movie?api_key=${API_KEY}&language=${IDIOMA}&page=${paginaActual}&with_genres=${generoActual}&sort_by=${ordenActual}`
//              (extra: si ordenActual es "vote_average.desc", agrégale al final  "&vote_count.gte=300"  para que no salgan
//               películas con nota 10 y solo 2 votos).
//          Guarda la dirección en una variable creada con let (porque su valor depende del if).
//     4. const datos = await pedirDatos(url);
//     5. Si datos es null → mostrarMensaje("⚠️", "Algo salió mal", "No se pudieron cargar las películas...") y return.
//     6. Si datos.results.length === 0 → mostrarMensaje("🔍", "Sin resultados", "Prueba con otra búsqueda u otro género.") y return.
//     7. Si hay películas: estadoEl.innerHTML = "";  luego
//          totalPaginas = Math.min(datos.total_pages, 500);      (TMDB no deja pasar de 500 páginas)
//          mostrarPeliculas(datos.results);
//          mostrarPaginacion();
//
// Tarea 5.3 — function mostrarPeliculas(lista)
//   Dibuja una tarjeta por película.
//     1. Guarda la lista:  peliculasActuales = lista;
//     2. Con forEach arma el HTML. En cada vuelta, primero prepara tres cosas:
//          · const esFav = esFavorita(element.id);                       (la función la haces en el Paso 7)
//          · const imagen = element.poster_path ? `<img src="${IMG}/w342${element.poster_path}" alt="Póster de ${element.title}" loading="lazy">`
//                                               : `<div class="sin-poster">🎬</div>`;      (hay películas sin póster)
//          · const anio = element.release_date ? element.release_date.slice(0, 4) : "—";   (solo el año de "2020-05-14")
//        y suma este MOLDE (cambia lo que varía):
//          <article class="tarjeta" data-id="${element.id}">
//              <button type="button" class="tarjeta-abrir" aria-label="Ver detalle">${imagen}</button>
//              <span class="nota">★ ${(element.vote_average || 0).toFixed(1)}</span>
//              <button type="button" class="btn-fav" data-fav="${element.id}" aria-pressed="${esFav}" aria-label="Favorita">${esFav ? "❤" : "♡"}</button>
//              <div class="tarjeta-info">
//                  <h3>${element.title}</h3>
//                  <p>${anio}</p>
//              </div>
//          </article>
//     3. Al final:  grillaEl.innerHTML = valor;
//
// Tarea 5.4 — function mostrarPaginacion()
//   Dibuja los botones "← Anterior", "Página X de Y" y "Siguiente →" dentro de paginacionEl.innerHTML:
//        <button type="button" data-pagina="${paginaActual - 1}" ${paginaActual <= 1 ? "disabled" : ""}>← Anterior</button>
//        <span class="puntos">Página ${paginaActual} de ${totalPaginas}</span>
//        <button type="button" data-pagina="${paginaActual + 1}" ${paginaActual >= totalPaginas ? "disabled" : ""}>Siguiente →</button>
//   (el atributo "disabled" desactiva el botón; por eso va dentro de un ?: que escribe "disabled" o nada)
//
// Tarea 5.5 — Clic en los botones de página (un solo evento en paginacionEl):
//     paginacionEl.addEventListener("click", (e) => { ... });   Dentro:
//        · const boton = e.target.closest("button[data-pagina]");   si no hay botón, o está disabled → return.
//        · paginaActual = Number(boton.dataset.pagina);   cargarPeliculas();   window.scrollTo({ top: 0, behavior: "smooth" });
// ✅ Prueba (consola): cargarPeliculas()  → deben aparecer tarjetas y abajo los botones de página.


// =========================================================
// 🧩 PASO 6 — Filtros y buscador
// =========================================================
// Tarea 6.1 — function actualizarControles()
//   Deja los controles coherentes con lo que se está haciendo:
//     · const buscando = textoBusqueda !== "";
//     · Cuando se busca por nombre, los filtros no aplican: selectGeneroEl.disabled = buscando;  selectOrdenEl.disabled = buscando;
//     · notaFiltrosEl.hidden = !buscando;       (el aviso solo se ve al buscar)
//     · El título (tituloEl.innerHTML):
//          si vistaActual === "favoritas" → "Mis favoritas"
//          si no, si buscando → `Resultados para “${textoBusqueda}”`
//          si no → "Películas populares"
//
// Tarea 6.2 — Eventos (cada uno cambia la "memoria" del Paso 2 y vuelve a pedir las películas):
//     · selectGeneroEl "change":  generoActual = selectGeneroEl.value;  paginaActual = 1;  cargarPeliculas();
//     · selectOrdenEl  "change":  ordenActual = selectOrdenEl.value;    paginaActual = 1;  cargarPeliculas();
//     · buscadorEl "submit":  e.preventDefault();    (para que la página no se recargue al presionar Enter)
//     · inputBusquedaEl "keyup":
//           const texto = inputBusquedaEl.value.trim();
//           si texto === textoBusqueda → return   (no cambió nada)
//           textoBusqueda = texto;  paginaActual = 1;  vistaActual = "explorar";
//           cambiarBotonesVista();  actualizarControles();  cargarPeliculas();
// ✅ Prueba: cambia el género y el orden; escribe "avatar" en el buscador y mira cómo cambian las tarjetas.


// =========================================================
// 🧩 PASO 7 — Favoritas (se guardan en el navegador)
// =========================================================
// Tarea 7.1 — Funciones pequeñas:
//     · function guardarFavoritas()      → localStorage.setItem("peliteca-favoritas", JSON.stringify(favoritas));
//     · function esFavorita(id)          → devuelve  favoritas.some(pelicula => pelicula.id === id)
//     · function actualizarContador()    → contadorFavEl.textContent = favoritas.length;
//
// Tarea 7.2 — function buscarPelicula(id)
//   Devuelve la película con ese id buscándola, en este orden, en:  peliculasActuales, favoritas y peliculaDetalle.
//   Pista: dos .find unidos con ||, y por último  (peliculaDetalle && peliculaDetalle.id === id ? peliculaDetalle : null)
//
// Tarea 7.3 — function alternarFavorita(id)       ("alternar" = si estaba la quita, si no estaba la agrega)
//     1. Si esFavorita(id):  favoritas = favoritas.filter(pelicula => pelicula.id !== id);
//        Si no: const p = buscarPelicula(id);  si no existe return;
//               favoritas.unshift({ id: p.id, title: p.title, poster_path: p.poster_path, release_date: p.release_date, vote_average: p.vote_average });
//               (guardamos solo lo necesario para dibujar la tarjeta)
//     2. guardarFavoritas();  actualizarContador();
//     3. Si vistaActual === "favoritas" → mostrarFavoritas();   (para que desaparezca la tarjeta quitada)
//     4. pintarCorazones(id);
//
// Tarea 7.4 — function pintarCorazones(id)
//   Cambia el corazón de esa película en TODOS los lugares donde aparezca (tarjeta y ventana de detalle):
//     document.querySelectorAll(`[data-fav="${id}"]`).forEach(boton => { ... });
//     Dentro: boton.textContent = ❤ o ♡ según esFavorita(id);   boton.setAttribute("aria-pressed", String(esFav));
//
// Tarea 7.5 — function mostrarFavoritas()
//     1. actualizarControles();   paginacionEl.innerHTML = "";
//     2. Si favoritas.length === 0 → grillaEl.innerHTML = "";  mostrarMensaje("💔", "Aún no tienes favoritas", "Toca el ♡ en cualquier película...");  return.
//     3. Si hay: estadoEl.innerHTML = "";  mostrarPeliculas(favoritas);
//
// Tarea 7.6 — function cambiarBotonesVista()
//     btnExplorarEl.classList.toggle("activo", vistaActual === "explorar");
//     btnFavoritosEl.classList.toggle("activo", vistaActual === "favoritas");
//     filtrosEl.hidden = vistaActual === "favoritas";       (en favoritas no hay filtros)
//
// Tarea 7.7 — Eventos de los dos botones de arriba:
//     · btnExplorarEl "click":  vistaActual = "explorar";  cambiarBotonesVista();  actualizarControles();  cargarPeliculas();
//     · btnFavoritosEl "click": vistaActual = "favoritas"; cambiarBotonesVista();  mostrarFavoritas();
//
// Tarea 7.8 — Clic dentro de la grilla (un solo evento en grillaEl sirve para TODAS las tarjetas):
//     grillaEl.addEventListener("click", (e) => { ... });   Dentro:
//        · const tarjeta = e.target.closest(".tarjeta");   si no hay → return.
//        · const id = Number(tarjeta.dataset.id);
//        · Si e.target.closest(".btn-fav") existe → alternarFavorita(id);   si no → verDetalle(id);
// ✅ Prueba: toca corazones (el contador de arriba sube), entra a "Favoritas", recarga la página (F5): siguen ahí.


// =========================================================
// 🧩 PASO 8 — La ventana de detalle
// =========================================================
// Tarea 8.1 — async function verDetalle(id)
//     1. Mientras carga, pon dentro de detalleEl.innerHTML:
//           <div class="detalle-cargando"><div class="spinner"></div><p>Cargando…</p></div>
//        y si la ventana no está abierta (!detalleEl.open) → detalleEl.showModal();
//     2. Pide los datos de ESA película (con el reparto incluido):
//           const datos = await pedirDatos(`${API}/movie/${id}?api_key=${API_KEY}&language=${IDIOMA}&append_to_response=credits`);
//     3. Si datos es null → pon un mensaje de error con un botón de class="btn-cerrar-simple" y return.
//     4. Guarda:  peliculaDetalle = datos;   y prepara cosas sueltas antes de armar el HTML:
//          · esFav → esFavorita(datos.id)
//          · fondo → datos.backdrop_path ? `url(${IMG}/w780${datos.backdrop_path})` : "none"
//          · poster → igual que en las tarjetas pero con tamaño w500, class="detalle-poster"; si no hay: <div class="detalle-poster sin-poster">🎬</div>
//          · anio → igual que en las tarjetas
//          · duracion → si datos.runtime existe:  ` · ${Math.floor(datos.runtime / 60)}h ${datos.runtime % 60}m`   (si no, "")
//            (el % da el "resto" de una división: 128 % 60 = 8)
//          · director → datos.credits.crew.find(persona => persona.job === "Director")
//          · generosHTML → con forEach, un  <li>${g.name}</li>  por cada género de datos.genres
//          · repartoHTML → con forEach sobre  datos.credits.cast.slice(0, 8), un
//               <li> ${foto} <strong>${actor.name}</strong> <span>${actor.character}</span> </li>
//            donde foto es <img src="${IMG}/w185${actor.profile_path}" alt="${actor.name}"> o, si no hay, <div class="sin-poster">👤</div>
//     5. Arma el detalle dentro de detalleEl.innerHTML con este MOLDE:
//          <div class="detalle-cabecera" style="--imagen:${fondo}">
//              <button type="button" class="btn-cerrar" aria-label="Cerrar">✕</button>
//          </div>
//          <div class="detalle-cuerpo">
//              ${poster}
//              <div class="detalle-texto">
//                  <h2>${datos.title}<span class="anio"> (${anio})</span></h2>
//                  <p class="lema">“${datos.tagline}”</p>           ← solo si datos.tagline existe (usa ?: con "" en el otro caso)
//                  <p class="meta">★ ${(datos.vote_average || 0).toFixed(1)}${duracion} · Dirige ${director.name}</p>   ← el director solo si existe
//                  <ul class="generos">${generosHTML}</ul>
//                  <p class="sinopsis">${datos.overview || "Sin sinopsis disponible en español."}</p>
//                  <div class="detalle-acciones">
//                      <button type="button" class="btn-fav" data-fav="${datos.id}" aria-pressed="${esFav}" aria-label="Favorita">${esFav ? "❤" : "♡"}</button>
//                  </div>
//              </div>
//          </div>
//          <section class="bloque"><h3>Reparto</h3><ul class="reparto">${repartoHTML}</ul></section>    ← solo si repartoHTML no está vacío
//
// Tarea 8.2 — Clic dentro de la ventana (un solo evento en detalleEl):
//     · Si e.target === detalleEl (clic en el fondo oscuro) o e.target.closest(".btn-cerrar") o e.target.closest(".btn-cerrar-simple") → detalleEl.close();
//     · Si no, si e.target.closest(".btn-fav") → alternarFavorita(Number(e.target.closest(".btn-fav").dataset.fav));
// ✅ Prueba: toca una película: debe abrirse la ventana con la información; ✕, tocar fuera o Esc la cierran.


// =========================================================
// 🧩 PASO 9 — Tema claro / oscuro
// =========================================================
//     function aplicarTema(tema)  →  document.documentElement.dataset.theme = tema;   y guarda en localStorage ("peliteca-tema").
//     (el CSS cambia todos los colores según ese valor: "dark" o "light")
//     btnTemaEl "click": si el tema actual (document.documentElement.dataset.theme) es "dark" aplica "light", si no "dark".


// =========================================================
// 🧩 PASO 10 — Encender la página
// =========================================================
//     addEventListener("DOMContentLoaded", () => { ... });   Dentro, llama a:
//         aplicarTema(localStorage.getItem("peliteca-tema") || "dark");
//         actualizarContador();
//         cargarGeneros();
//         cargarPeliculas();
// ✅ Prueba final: recarga (F5). Deben verse películas, y debes poder filtrar, buscar, paginar, marcar favoritas y abrir el detalle.


// =========================================================
// ⭐ RETOS EXTRA (cuando todo funcione)
// =========================================================
// ⭐ El buscador hace una petición por CADA letra. Mejóralo esperando 400 ms desde la última tecla (setTimeout / clearTimeout).
// ⭐ Escribe una función para que los dos mensajes de error repitan menos código.
// ⭐ Muestra números de página (1 … 4 5 [6] 7 8 … 40) en vez de solo Anterior/Siguiente.
// ⭐ Atajo de teclado: con la tecla "/" enfoca el buscador (evento keydown en document).
// ⭐ En las favoritas agrega un select para ordenarlas por título o por nota (.sort).
// ⭐ Un tráiler: pide  /movie/{id}?append_to_response=videos  y muestra un botón que abra el video de YouTube.
