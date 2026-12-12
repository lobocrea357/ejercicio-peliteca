// =========================================================
// MAIN: aquí se CONECTA todo (la API, los favoritos y lo que se dibuja en pantalla)
// y se reacciona a lo que hace el usuario (clics, escribir, teclas).
//
// Para probar: abre index.html con doble clic. Después de cada cambio, recarga la página (F5).
// Todos los archivos de js/ se cargan desde index.html en orden (config → utils → api → favoritos → ui → main),
// así que las funciones de los archivos anteriores ya están disponibles aquí sin importar nada.
// Prueba cada paso antes de pasar al siguiente. Si algo falla, abre F12 → Console y lee el error en rojo.
// =========================================================

console.log("main.js conectado correctamente");

// =========================================================
// 📖 SINTAXIS QUE VAS A NECESITAR (ejemplos con otros temas, solo para ver la forma)
// =========================================================
//
// ▸ Buscar un elemento de la página por su id / por un selector:
//      const titulo = document.getElementById("titulo");        // sin el #
//      const caja = document.querySelector("#caja");            // con # si es id, con . si es clase
//
// ▸ Reaccionar a algo que hace el usuario (evento):
//      boton.addEventListener("click", () => { ...qué hacer... });
//      input.addEventListener("input", (evento) => { console.log(evento.target.value); });
//      formulario.addEventListener("submit", (evento) => { evento.preventDefault(); ... });
//                                                // preventDefault evita que la página se recargue
//      document.addEventListener("keydown", (evento) => { console.log(evento.key); });
//
// ▸ Saber en qué se hizo clic (evento.target) y subir hasta el elemento que te interesa:
//      const tarjeta = evento.target.closest(".tarjeta");       // si no hay ninguna, devuelve null
//      if (!tarjeta) return;                                    // si no hizo clic en una tarjeta, salir
//
// ▸ Leer datos guardados en el HTML con data-algo="valor":
//      elemento.dataset.id               // lee data-id
//
// ▸ Poner / quitar / alternar una clase CSS:
//      elemento.classList.add("activo");   elemento.classList.remove("activo");
//      elemento.classList.toggle("activo", condicion);          // la pone si condicion es true, la quita si es false
//
// ▸ Cambiar cosas de un elemento:
//      elemento.textContent = "nuevo texto";     elemento.value = "";     elemento.hidden = true;
//      elemento.disabled = true;                 elemento.setAttribute("aria-pressed", "true");
//
// ▸ Buscar VARIOS elementos y recorrerlos:
//      document.querySelectorAll(".estrella").forEach((e) => { e.textContent = "★"; });
//
// ▸ Funciones asíncronas con manejo de errores:
//      async function cargar() {
//        try {
//          const datos = await traerAlgo();     // espera a que lleguen
//          ...dibujar...
//        } catch (error) {
//          ...mostrar el problema...
//        }
//      }
//
// ▸ Leer los datos de la barra de direcciones (lo que va después del #):
//      const params = new URLSearchParams(location.hash.slice(1));     // slice(1) quita el símbolo #
//      params.get("color");              // → el valor, o null si no está
//      params.set("color", "rojo");      params.toString();           // → "color=rojo"
//      location.hash = "color=rojo";     // cambia la dirección (y avisa con el evento "hashchange")
//
// ▸ Un Map es como un cuaderno de "clave → valor":
//      const cuaderno = new Map();   cuaderno.set(5, { nombre: "Ana" });   cuaderno.get(5);
//
// ▸ Agregar una opción a un <select>:    select.append(new Option("Texto visible", "valor"));
//
// ▸ Abrir y cerrar una ventana <dialog>:    ventana.showModal();    ventana.close();    ventana.open  // true/false
//
// ▸ Guardar valores simples:   localStorage.setItem("tema", "dark");   localStorage.getItem("tema");
//
// ▸ Operadores útiles:   ||  ("o", sirve para valor de respaldo)    &&  ("y")    !  ("no")    ?.  (acceso seguro)
//      const pagina = Number(params.get("p")) || 1;       // si no es número válido, usa 1
//      const copia = { ...objeto, color: "azul" };         // copia de un objeto cambiando una parte
//


// =========================================================
// 🧩 PASO 4 — Guardar los elementos de la página en variables
// =========================================================
// ¿Qué es? Antes de poder usar un botón o una caja de la página desde JavaScript, hay que "agarrarlos".
// Hazlo UNA vez al principio y guárdalos en variables.
// Qué hacer:
//   1. Crea un atajo para escribir menos:   const $ = (selector) => document.querySelector(selector);
//   2. Crea un objeto llamado  dom  donde cada propiedad sea un elemento de la página:
//        buscador    → #buscador            input       → #input-busqueda
//        genero      → #select-genero       orden       → #select-orden
//        filtros     → #filtros             notaFiltros → #nota-filtros
//        titulo      → #titulo-seccion      estado      → #estado
//        grilla      → #grilla              paginacion  → #paginacion
//        btnExplorar → #btn-explorar        btnFavoritos→ #btn-favoritos
//        contadorFav → #contador-fav        btnTema     → #btn-tema
//        detalle     → #detalle
//      (mira index.html para ver qué es cada uno)
//   3. Crea también estas variables de apoyo (las usarás más adelante):
//        const peliculasEnPantalla = new Map();   // cuaderno de las películas que se ven ahora
//        let peliculaDetalleActual = null;        // la película cuyo detalle está abierto
// ✅ Prueba: en la consola escribe  dom.grilla  y debe mostrar el elemento (no "undefined").


// =========================================================
// 🧩 PASO 5 — Recordar lo que el usuario eligió usando la barra de direcciones
// =========================================================
// ¿Qué es? La app necesita recordar: qué texto buscaron, qué género, qué página, qué película abrieron.
// En vez de guardarlo en variables, lo guardamos en la dirección de la página (lo que va después del #):
//      index.html#q=matrix&g=28&p=2&m=603
//      q = búsqueda · g = género · s = orden · p = página · v=fav (vista de favoritas) · m = id de película abierta
// ¿Para qué? Así puedes copiar el link y compartirlo, y el botón "Atrás" del navegador funciona solo.
//
// Tarea 5.1 — function leerHash()
//   Lee la dirección actual y devuelve un objeto con estos datos (si falta alguno, usa el valor por defecto):
//        { query: "",  genre: "",  sort: "popularity.desc",  page: 1,  view: "explorar",  movie: "" }
//   Pasos: crea un URLSearchParams con location.hash.slice(1), y por cada dato usa params.get("q") etc.
//   · page: conviértelo con Number(...) y asegúrate de que sea al menos 1 (y como máximo MAX_PAGINAS).
//   · view: es "fav" solo si params.get("v") es "fav"; en cualquier otro caso es "explorar".
//
// Tarea 5.2 — function navegar(cambios)
//   Cambia la dirección con los datos nuevos. Ejemplo de uso:  navegar({ query: "matrix", page: 1 })
//   Pasos:
//     1. Toma lo actual y mézclalo con los cambios:   const e = { ...leerHash(), ...cambios };
//     2. Crea un URLSearchParams vacío y agrega SOLO los datos que no sean el valor por defecto
//        (por ejemplo, solo agrega "q" si e.query no está vacío; "p" solo si la página es mayor que 1;
//        "v" solo si la vista es "fav"; "s" solo si el orden no es "popularity.desc"; "m" solo si hay película).
//     3. Asigna:  location.hash = params.toString();
// ✅ Prueba (consola):  navegar({ query: "hola" })  → la barra de direcciones debe terminar en  #q=hola
//                       leerHash()                   → debe mostrar  { query: "hola", ... }


// =========================================================
// 🧩 PASO 6 — Traer las películas y mostrarlas
// =========================================================
// Tarea 6.1 — async function cargarLista(e)      (e es el objeto que devuelve leerHash())
//   Qué hace: pide las películas y las dibuja. Pasos:
//     1. Limpia lo anterior:  dom.estado.replaceChildren();  dom.paginacion.replaceChildren();
//     2. Muestra los "cuadros fantasma" de carga:  renderEsqueletos(dom.grilla);
//     3. Dentro de un try { ... } catch (error) { ... }:
//          · Si e.query NO está vacío → datos = await buscarPeliculas({ texto: e.query, pagina: e.page })
//            Si está vacío           → datos = await explorarPeliculas({ pagina: e.page, genero: e.genre, orden: e.sort })
//          · Los resultados vienen en  datos.results  (una lista).
//          · Si la lista está vacía: vacía la grilla y usa renderMensaje(dom.estado, "🔍", "Sin resultados", "texto...") y termina (return).
//          · Si hay resultados:
//              - Guarda cada película en el cuaderno:  datos.results.forEach((p) => peliculasEnPantalla.set(p.id, p));
//              - Dibújalas:  renderGrilla(dom.grilla, datos.results, esFavorita);
//              - Dibuja los botones de página:  renderPaginacion(dom.paginacion, e.page, Math.min(datos.total_pages, MAX_PAGINAS));
//          · En el catch: vacía la grilla y llama a  mostrarError(error, () => cargarLista(e));
//   ⭐ (Opcional, avanzado) Si el usuario hace otra búsqueda antes de que termine la anterior, conviene cancelar la vieja:
//        let controlLista = null;   // afuera de la función
//        controlLista?.abort();  controlLista = new AbortController();   // al inicio
//        ...pasa  controlLista.signal  como segundo dato a buscarPeliculas / explorarPeliculas...
//        en el catch:  if (error.name === "AbortError") return;   // fue una cancelación, no un error real
//
// Tarea 6.2 — function mostrarError(error, reintentar)
//   Qué hace: explica qué pasó cuando algo falla.
//     · Si error es un ErrorApi con error.estado === 401 (clave mala o faltante):
//         renderPedirClave(dom.estado, error.message, (clave) => { guardarClave(clave); location.reload(); });
//         y termina (return).
//         (Para comprobar el tipo:  error instanceof ErrorApi)
//     · Si es otro error: crea un botón "Reintentar" (document.createElement("button")) que al hacer clic
//       ejecute la función `reintentar`, y muestra  renderMensaje(dom.estado, "⚠️", "Algo salió mal", error.message, boton).
//
// Tarea 6.3 — function cargarFavoritas()
//   Qué hace: dibuja las películas favoritas guardadas (sin pedir nada a internet).
//     1. Limpia dom.estado y dom.paginacion.
//     2. const favoritas = listarFavoritos();
//     3. Si no hay ninguna: vacía la grilla y  renderMensaje(dom.estado, "💔", "Aún no tienes favoritas", "Toca el ♡ ...");  return.
//     4. Si hay: renderGrilla(dom.grilla, favoritas, () => true);   (todas son favoritas, por eso siempre true)
// ✅ Prueba: temporalmente llama  cargarLista({ query: "", genre: "", sort: "popularity.desc", page: 1 })
//    al final del archivo. Deberías ver las tarjetas (necesitas la API key en config.js).


// =========================================================
// 🧩 PASO 7 — Que la pantalla reaccione a la dirección
// =========================================================
// Tarea 7.1 — function sincronizarControles(e)
//   Qué hace: deja los controles de la página (buscador, selectores, botones, títulos) mostrando lo mismo que dice la dirección.
//     · Si dom.input.value es distinto de e.query, ponle e.query.
//     · dom.genero.value = e.genre;     dom.orden.value = e.sort;
//     · const buscando = e.query !== "";
//     · Si hay búsqueda, desactiva los selectores:   dom.genero.disabled = buscando;  dom.orden.disabled = buscando;
//     · dom.notaFiltros.hidden = !buscando;      (el aviso solo se ve cuando se está buscando)
//     · dom.filtros.hidden = e.view === "fav";   (en favoritas no hay filtros)
//     · Resalta el botón de la vista actual:
//          dom.btnExplorar.classList.toggle("activo", e.view === "explorar");
//          dom.btnFavoritos.classList.toggle("activo", e.view === "fav");
//     · Cambia el título (dom.titulo.textContent):
//          "Mis favoritas" si la vista es fav · `Resultados para “${e.query}”` si hay búsqueda · "Películas populares" en otro caso.
//
// Tarea 7.2 — function alCambiarHash()
//   Qué hace: se ejecuta cada vez que cambia la dirección y decide qué dibujar.
//     1. const e = leerHash();   sincronizarControles(e);
//     2. Si la vista es "fav" → cargarFavoritas();  si no → cargarLista(e).
//        ⚠️ Pero NO recargues la lista si lo único que cambió fue la película abierta (m).
//        Truco: crea afuera una variable  let claveListaActual = "";  y arma una "clave" con lo que importa:
//            const clave = e.view === "fav" ? "fav" : [e.query, e.genre, e.sort, e.page].join("|");
//        Solo si  clave !== claveListaActual  guarda la nueva clave y recarga.
//     3. Detalle: si e.movie tiene valor → abrirDetalle(e.movie); si no → cerrarDetalle().
//   Conéctala para que se ejecute sola:   window.addEventListener("hashchange", alCambiarHash);
// ✅ Prueba: cambia a mano la dirección a  index.html#p=2  y (con F5 y luego los pasos de iniciar) debe cargar la página 2.


// =========================================================
// 🧩 PASO 8 — Buscar, filtrar y cambiar de página
// =========================================================
// En todos los casos lo que haces es llamar a  navegar({...})  y el Paso 7 hace el resto. Eventos a conectar:
//   · Escribir en el buscador (evento "input" en dom.input): usa debounce para no buscar en cada letra:
//         const buscarConRetraso = debounce((texto) => navegar({ query: texto.trim(), page: 1 }), 450);
//         dom.input.addEventListener("input", () => buscarConRetraso(dom.input.value));
//   · Enviar el formulario del buscador (evento "submit" en dom.buscador): evento.preventDefault() y navegar al instante.
//   · Cambiar el género (evento "change" en dom.genero):  navegar({ genre: dom.genero.value, page: 1 })
//   · Cambiar el orden (evento "change" en dom.orden):    navegar({ sort: dom.orden.value, page: 1 })
//   · Clic en "Explorar":   navegar({ view: "explorar" })        Clic en "Favoritas":  navegar({ view: "fav", movie: "" })
//   · Clic en los botones de página: en vez de poner un evento a CADA botón, pon UNO solo en el contenedor
//     (dom.paginacion) y pregunta en qué botón hicieron clic (esto se llama "delegación de eventos"):
//         dom.paginacion.addEventListener("click", (evento) => {
//           const boton = evento.target.closest("button[data-pagina]");
//           if (boton && !boton.disabled) navegar({ page: Number(boton.dataset.pagina) });
//         });
//   · Atajo de teclado "/": en document escucha "keydown". Si evento.key === "/" y NO se está escribiendo
//     (document.activeElement.tagName no es "INPUT" ni "SELECT"), haz evento.preventDefault() y dom.input.focus().
// ✅ Prueba: escribe en el buscador y mira cómo cambia la dirección (#q=...) tras una pequeña pausa.


// =========================================================
// 🧩 PASO 9 — Favoritos desde las tarjetas
// =========================================================
// Tarea 9.1 — function pintarFavorita(id, esFav)
//   Cambia el corazón de una película en TODOS los lugares donde aparezca (tarjeta y ventana de detalle):
//     document.querySelectorAll(`[data-fav="${id}"]`).forEach((boton) => { ... });
//     Dentro: textContent → "❤" si esFav, si no "♡";  aria-pressed → String(esFav);
//             aria-label  → "Quitar de favoritos" o "Agregar a favoritos".
//
// Tarea 9.2 — function actualizarContadorFav()
//   Escribe en dom.contadorFav.textContent cuántas favoritas hay: listarFavoritos().length
//
// Tarea 9.3 — Clic en la grilla (un solo evento para TODAS las tarjetas)
//   dom.grilla.addEventListener("click", (evento) => { ... })  y dentro:
//     1. const tarjeta = evento.target.closest(".tarjeta");   si no hay tarjeta, return.
//        (también return si es un cuadro fantasma de carga: tarjeta.classList.contains("esqueleto"))
//     2. const id = Number(tarjeta.dataset.id);
//     3. ¿El clic fue en el corazón?  →  evento.target.closest(".btn-fav")
//          · Busca la película: primero en listarFavoritos() (con .find) y si no está, en peliculasEnPantalla.get(id).
//          · const ahoraEsFav = alternarFavorita(pelicula);
//          · pintarFavorita(id, ahoraEsFav);  actualizarContadorFav();
//          · Si ya no es favorita y estás en la vista favoritas (leerHash().view === "fav"):
//              tarjeta.remove();  y si ya no queda ninguna (dom.grilla.children.length === 0) → cargarFavoritas();
//          · return  (para que no se abra el detalle)
//     4. Si no fue el corazón, es un clic en la tarjeta → abre el detalle:  navegar({ movie: id })


// =========================================================
// 🧩 PASO 10 — La ventana de detalle (<dialog>)
// =========================================================
// Tarea 10.1 — async function abrirDetalle(id)
//     1. Si la ventana no está abierta (!dom.detalle.open) → dom.detalle.showModal();
//     2. renderDetalleCargando(dom.detalle);   (muestra "Cargando…")
//     3. try { const datos = await obtenerDetalle(id);  peliculaDetalleActual = datos;
//              renderDetalle(dom.detalle, datos, esFavorita(datos.id), cerrarDetalle); }
//        catch (error) { muestra el problema, por ejemplo con renderDetalle usando un objeto simple
//                        { id, title: "No se pudo cargar", overview: error.message, genres: [] } }
//
// Tarea 10.2 — function cerrarDetalle()
//   Si dom.detalle.open es true → dom.detalle.close();
//
// Tarea 10.3 — Evento "close" de dom.detalle (se dispara con el botón ✕, con la tecla Esc o con close())
//   Debe quitar la película de la dirección:  si leerHash().movie tiene valor → navegar({ movie: "" })
//
// Tarea 10.4 — Clic dentro de la ventana (un solo evento en dom.detalle):
//     · Si evento.target === dom.detalle  (clic en el fondo oscuro, fuera de la ventana) → cerrarDetalle(); return.
//     · Si evento.target.closest("[data-similar]") existe → navegar({ movie: ese elemento .dataset.similar })
//     · Si evento.target.closest(".btn-fav") existe → es el corazón del detalle: igual que en el Paso 9
//       (alternarFavorita con peliculaDetalleActual, pintarFavorita, actualizarContadorFav).
// ✅ Prueba: haz clic en una película → se abre la ventana, la dirección cambia a #m=ID; Esc la cierra y quita el #m.


// =========================================================
// 🧩 PASO 11 — Tema claro / oscuro
// =========================================================
// Tarea 11.1 — function aplicarTema(tema)
//     document.documentElement.dataset.theme = tema;   (el CSS cambia los colores según este valor: "dark" o "light")
//     localStorage.setItem("peliteca:tema", tema);
// Tarea 11.2 — Al iniciar: usa el tema guardado (localStorage.getItem("peliteca:tema")); si no hay,
//     usa "light" cuando matchMedia("(prefers-color-scheme: light)").matches sea true, y "dark" si no.
// Tarea 11.3 — Clic en dom.btnTema: si el tema actual (document.documentElement.dataset.theme) es "dark",
//     aplica "light"; si no, "dark".


// =========================================================
// 🧩 PASO 12 — Encender la app
// =========================================================
// async function iniciar()  — se ejecuta una sola vez al abrir la página:
//     1. actualizarContadorFav();
//     2. Si !obtenerClave() → renderPedirClave(dom.estado, "Pega tu clave para empezar.", (clave) => { guardarClave(clave); location.reload(); }); y return.
//     3. try { const generos = await obtenerGeneros();
//              dom.genero.append(...generos.map((g) => new Option(g.name, g.id))); }
//        catch (error) { mostrarError(error, () => location.reload()); return; }
//     4. alCambiarHash();      ← dibuja todo según la dirección actual
// Y al final del archivo (afuera de la función) escribe:   iniciar();
// ✅ Prueba final: ¡recarga la página! Deberías ver las películas, poder buscar, filtrar, paginar,
//    abrir el detalle y marcar favoritas.


// ---------- RETOS EXTRA (cuando todo funcione) ----------
// ⭐ Scroll infinito: en vez de paginación, carga la siguiente página cuando el usuario llega al final (IntersectionObserver).
// ⭐ Guarda las respuestas de la API en sessionStorage para no repetir pedidos.
// ⭐ Ordena las favoritas por título o por nota con un <select> nuevo.
// ⭐ Muestra un mensaje temporal ("Agregada a favoritas") que desaparece solo con setTimeout.
