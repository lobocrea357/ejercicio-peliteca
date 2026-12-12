// =========================================================
// PELITECA · TODO EL JAVASCRIPT VA EN ESTE ARCHIVO
// Vas a conectar la página con la API de TMDB (internet) para mostrar géneros,
// tendencias, películas por género, el detalle y un buscador.
//
// Para probar: abre index.html con doble clic (necesitas internet). Después de cada cambio, recarga con F5.
// Si algo falla: F12 → pestaña Console → lee el error en rojo. Prueba cada paso antes de seguir.
// =========================================================


// =========================================================
// ✅ CONFIGURACIÓN (ya está lista, no la cambies)
// =========================================================
// API_KEY es tu "llave" para que TMDB te deje pedir datos.
// Las constantes APIxxx son las direcciones (URL) de cada pedido. Las que terminan en "=" esperan
// que tú les pegues al final un valor (el id del género o el texto a buscar).
const API_KEY = "ecbcdcf9044928d12b179d9153f5a269";
const API     = "https://api.themoviedb.org/3";
const IDIOMA  = "es-MX";
const IMG     = "https://image.tmdb.org/t/p/w500";   // + poster_path = dirección completa de una imagen

const APIGeneros    = `${API}/genre/movie/list?api_key=${API_KEY}&language=${IDIOMA}`;
const APITendencias = `${API}/trending/movie/day?api_key=${API_KEY}&language=${IDIOMA}`;
const APIPorGenero  = `${API}/discover/movie?api_key=${API_KEY}&language=${IDIOMA}&with_genres=`;   // + id del género
const APIBuscar     = `${API}/search/movie?api_key=${API_KEY}&language=${IDIOMA}&query=`;          // + texto a buscar


// =========================================================
// 📖 SINTAXIS QUE VAS A NECESITAR (ejemplos con otros temas, solo para ver la forma)
// =========================================================
//
// ▸ Agarrar un elemento de la página y guardarlo en una variable (el # es porque se busca por id):
//      const cajaEl = document.querySelector("#caja");
//
// ▸ Texto con variables adentro (comillas invertidas ` ` y ${ }) y que puede ocupar varias líneas:
//      const saludo = `Hola ${nombre}, tienes ${edad} años`;
//
// ▸ Armar HTML repitiendo un molde por cada elemento de una lista, y mostrarlo en la página:
//      let valor = "";                                  // empieza vacío
//      frutas.forEach(fruta => {                        // por cada fruta de la lista...
//          valor += `<li>${fruta.nombre}</li>`;         // ...agrega un pedacito de HTML (+= "suma" texto)
//      });
//      listaEl.innerHTML = valor;                       // al final, lo pones dentro de la página
//
// ▸ Función normal y función que espera cosas (async). await = "espera aquí hasta que llegue":
//      function saludar(nombre) { ...; }
//      async function traer() {
//          const respuesta = await fetch("https://ejemplo.com/datos");   // hace el pedido a internet
//          const datos = await respuesta.json();                          // convierte la respuesta en datos que JS entiende
//          return datos;                                                  // devuelve el resultado
//      }
//
// ▸ Que el programa no se rompa si algo falla: try / catch  y revisar el código de respuesta (200 = todo bien):
//      try {
//          const respuesta = await fetch(url);
//          if (respuesta.status === 200) { ...todo bien... } else { ...algo salió mal... }
//      } catch (error) {
//          console.log(error);                          // pasa, por ejemplo, si no hay internet
//      }
//
// ▸ Reaccionar a algo que hace el usuario (evento). "e" es la información del evento:
//      cajaEl.addEventListener("click", (e) => { ... });
//      cajaEl.addEventListener("keyup", () => { ... });         // cada vez que se suelta una tecla
//      addEventListener("DOMContentLoaded", () => { ... });      // cuando la página terminó de cargar
//
// ▸ Saber QUÉ elemento recibió el clic (e.target) y leer sus datos:
//      e.target.tagName        // "A", "IMG", "DIV"... (siempre en MAYÚSCULAS)
//      e.target.id             // el id que tenga en el HTML
//      e.target.name           // el atributo name que tenga
//      e.preventDefault();     // evita la acción normal (un enlace con href="#" salta arriba de la página)
//
// ▸ Si / si no:
//      if (valor === "") { return; }          // return = "sal de la función ya"
//      if (e.target.tagName === "A") { ... }
//
// ▸ Buscar UN elemento en una lista que cumpla algo (devuelve el elemento o undefined):
//      const ana = personas.find(persona => persona.id === 5);
//
// ▸ Convertir texto a número entero:   const numero = parseInt("28");
//
// ▸ Valor de respaldo con || (si lo de la izquierda es "vacío", usa lo de la derecha):
//      const sinopsis = pelicula.overview || "Sin sinopsis disponible.";
//
// ▸ Variable que se puede cambiar después (let) y que puedes usar desde varias funciones si la creas AFUERA de ellas:
//      let lista = [];     ...     lista = datos.results;
//
// ▸ Texto seguro para ponerlo en una dirección de internet:   encodeURIComponent("el señor")
//
// ▸ Quitar espacios al principio y final de un texto:   texto.trim()
//


// =========================================================
// 🧩 PASO 1 — Agarrar los elementos de la página
// =========================================================
// ¿Qué es? Para cambiar algo de la página desde JavaScript primero hay que "agarrarlo" y guardarlo en una variable.
// Mira index.html: cada zona que JS llena tiene un id y un comentario "JS: ...".
// Qué hacer: crea una constante por cada id usando document.querySelector("#id"):
//      #menuSup           → el menú desplegable de arriba "Cine"          (nómbrala menuSupEl)
//      #tendencias        → la franja de imágenes de arriba               (tendenciasEl)
//      #menuLat           → los botones de géneros de la izquierda        (menuLatEl)
//      #muestraPeliculas  → donde van las tarjetas de películas           (muestraPeliculasEl)
//      #titulo            → el título sobre las tarjetas                  (tituloEl)
//      #textBuscar        → la cajita del buscador                        (textBuscarEl)
//      #detalleModal      → el contenido de la ventana de detalle         (detalleModalEl)
// Y crea estas dos variables (con let) para guardar las listas que se estén mostrando; las usarás para el detalle:
//      let peliculasActuales = [];      let peliculasTendencia = [];
// ✅ Prueba: en la consola (F12) escribe  menuSupEl  y debe mostrar el elemento (no "Uncaught ReferenceError").


// =========================================================
// 🧩 PASO 2 — La función que se conecta a internet:  pedirDatos(url)
// =========================================================
// ¿Qué es? Es el "mensajero": va a TMDB con una dirección, y te trae los datos. TODAS las demás funciones la usarán.
// Por eso la escribes UNA vez aquí y no repites el código.
//      async function pedirDatos(url) { ... }
// Pasos dentro de la función:
//   1. Abre un  try { ... } catch (error) { ... }
//   2. Dentro del try:  const resp = await fetch(url);
//   3. Pregunta si todo salió bien:  if (resp.status === 200) { ... } else { ... }
//        · si salió bien: const datos = await resp.json();   y devuelve  datos  (return)
//        · si no: haz console.log("error del api", resp.status);  y devuelve  null
//   4. En el catch: console.log(error);  y devuelve  null     (así la página no se rompe si no hay internet)
// ✅ Prueba (consola):  pedirDatos(APIGeneros).then(console.log)
//    Debe imprimir un objeto con una lista llamada genres (Acción, Aventura...). Si sale null, revisa el error en rojo.


// =========================================================
// 🧩 PASO 3 — Los géneros (menú de arriba y botones de la izquierda)
// =========================================================
// Tarea 3.1 — async function cargarGeneros()
//   Pide los géneros y los dibuja en los dos menús.
//     1. const datos = await pedirDatos(APIGeneros);
//     2. Si datos es null (algo falló), termina la función con return.
//     3. Los géneros vienen en  datos.genres  (una lista de { id, name }). Pásala a:
//           renderMenuSup(datos.genres);      renderMenuLat(datos.genres);
//
// Tarea 3.2 — function renderMenuSup(generos)      (genera la lista del menú desplegable)
//   Usa el molde "construir HTML con forEach" (mira la sintaxis arriba). Por cada género crea:
//        <li><a class="dropdown-item" href="#" id="ID" name="NOMBRE">NOMBRE</a></li>
//   y al final:  menuSupEl.innerHTML = valor;
//   (ID y NOMBRE se escriben con ${element.id} y ${element.name}. Guardamos el id y el name en el enlace
//    para poder leerlos cuando el usuario haga clic.)
//
// Tarea 3.3 — function renderMenuLat(generos)      (los botones de la izquierda)
//   Igual, pero cada género es:
//        <a href="#" class="btn btn-primary d-grid mt-2" id="ID" name="NOMBRE">NOMBRE</a>
//   y al final:  menuLatEl.innerHTML = valor;
//
// Tarea 3.4 — Clic en los menús (usa UN evento en cada contenedor, no uno por botón:
//             el clic "sube" desde el botón hasta la caja, y e.target te dice cuál botón fue)
//     menuSupEl.addEventListener("click", (e) => { ... })   y lo mismo con menuLatEl. Dentro:
//        · e.preventDefault();                          (para que el enlace no salte arriba)
//        · si e.target.tagName === "A" →  cargarPeliculasPorGenero(e.target.id, e.target.name);
//        (el if evita errores si hacen clic en un espacio vacío del menú)
// ✅ Prueba: recarga; al terminar el Paso 8 verás los menús llenos. Mientras tanto, en consola: cargarGeneros()
//    y mira si aparecen los géneros en "Cine" y a la izquierda.


// =========================================================
// 🧩 PASO 4 — Películas de un género
// =========================================================
// Tarea 4.1 — async function cargarPeliculasPorGenero(id, nombre)
//   Pide las películas de ese género y las muestra.
//     1. Pon un aviso mientras carga:  tituloEl.innerHTML = "Cargando...";
//     2. const datos = await pedirDatos(APIPorGenero + id);      (la URL termina en "with_genres=" y le pegas el id)
//     3. Si datos es null: pon en tituloEl "No se pudieron cargar las películas" y termina con return.
//     4. Si todo salió bien:  mostrarPeliculas(datos.results, nombre);     (datos.results es la lista de películas)
//
// Tarea 4.2 — function mostrarPeliculas(lista, genero)
//   Dibuja una tarjeta por cada película.
//     1. Guarda la lista para usarla luego en el detalle:   peliculasActuales = lista;
//     2. Cambia el título:  tituloEl.innerHTML = `${lista.length} Películas - ${genero}`;
//     3. Construye el HTML con forEach (igual que en el Paso 3). El MOLDE de cada tarjeta es la tarjeta de ejemplo
//        que está en index.html dentro de #muestraPeliculas: cópiala en tu texto y cambia lo que varía:
//          · la imagen:   src="${IMG}${element.poster_path}"     alt="${element.title}"
//          · el título:   ${element.title}
//          · el botón Detalle:   id="${element.id}"    (¡el id de la película! lo leerás al hacer clic)
//            y deja sus atributos  data-bs-toggle="modal" data-bs-target="#detalle"  (hacen que Bootstrap abra la ventana).
//     4. Al final:  muestraPeliculasEl.innerHTML = valor;
//
// Tarea 4.3 — Clic en "Detalle" (un solo evento en muestraPeliculasEl):
//     muestraPeliculasEl.addEventListener("click", (e) => { ... });   Dentro:
//        · si e.target.id existe y e.target.tagName === "A":  e.preventDefault();  verDetalle(e.target.id);
// ✅ Prueba (consola):  cargarPeliculasPorGenero(28, "Acción")  → deben aparecer tarjetas con su póster.


// =========================================================
// 🧩 PASO 5 — Tendencias (la franja de imágenes de arriba)
// =========================================================
// Tarea 5.1 — async function cargarTendencias()
//     1. const datos = await pedirDatos(APITendencias);   y si es null, return.
//     2. Guarda la lista:  peliculasTendencia = datos.results;
//     3. Con forEach arma un <img> por película:
//          <img src="${IMG}${element.poster_path}" alt="${element.title}" id="${element.id}" data-bs-toggle="modal" data-bs-target="#detalle">
//     4. tendenciasEl.innerHTML = valor;
//
// Tarea 5.2 — Clic en una imagen de tendencias (un evento en tendenciasEl):
//     · si e.target.tagName === "IMG" → verDetalle(e.target.id);
//     (si hacen clic en el espacio entre imágenes, e.target no es IMG y no pasa nada: por eso el if)


// =========================================================
// 🧩 PASO 6 — La ventana de detalle:  function verDetalle(id)
// =========================================================
// El id llega como TEXTO (viene de un atributo del HTML) pero las películas tienen el id como NÚMERO, así que:
//     1. id = parseInt(id);
//     2. Busca la película en las dos listas que guardaste:
//          const pelicula = peliculasActuales.find(pel => pel.id === id) || peliculasTendencia.find(pel => pel.id === id);
//        (el || significa: "si no la encuentras en la primera lista, búscala en la segunda")
//     3. Si no la encontraste (pelicula es undefined): return.
//     4. Llena la ventana:  detalleModalEl.innerHTML = `...`;   con este molde (mira el ejemplo en index.html):
//          <div class="col-6"> <img src="${IMG}${pelicula.poster_path}" alt="${pelicula.title}" class="img-fluid img-thumbnail"> </div>
//          <div class="col-6">
//              <h4><b>Título:</b> ${pelicula.title}</h4>
//              <h5><b>Nota:</b> ${pelicula.vote_average}
//                 <br><b>Popularidad:</b> ${pelicula.popularity}
//                 <br><b>Fecha de lanzamiento:</b> ${pelicula.release_date}</h5>
//              <h5><b>Sinopsis: </b>${pelicula.overview}</h5>
//          </div>
//        (la ventana se abre sola gracias a los atributos data-bs-... del botón o de la imagen que tocaste)
// ✅ Prueba: haz clic en "Detalle" de una tarjeta y en una imagen de tendencias.


// =========================================================
// 🧩 PASO 7 — El buscador
// =========================================================
// textBuscarEl.addEventListener("keyup", async () => { ... });      (async porque adentro vas a usar await)
//     1. const texto = textBuscarEl.value.trim();       (lo que hay escrito, sin espacios sobrantes)
//     2. Si texto === "" → return   (no buscamos nada si está vacío)
//     3. const datos = await pedirDatos(APIBuscar + encodeURIComponent(texto));
//     4. Si datos es null → return.
//     5. mostrarPeliculas(datos.results, `BUSCAR: ${texto}`);
// ✅ Prueba: escribe "avatar" en la cajita y mira cómo cambian las tarjetas mientras escribes.


// =========================================================
// 🧩 PASO 8 — Encender la página
// =========================================================
// addEventListener("DOMContentLoaded", () => { ... });      (se ejecuta cuando la página terminó de cargar)
// Dentro llama a:
//     cargarGeneros();
//     cargarTendencias();
//     cargarPeliculasPorGenero(28, "Acción");        ← 28 es el id del género Acción; es lo primero que se ve
// ✅ Prueba final: recarga la página (F5). Deben verse los menús, las tendencias y las películas de Acción.


// =========================================================
// ⭐ RETOS EXTRA (cuando todo funcione)
// =========================================================
// ⭐ Algunas películas no tienen póster (poster_path es null) y la imagen sale rota: usa una imagen de reemplazo.
// ⭐ Si una búsqueda no encuentra nada, muestra un mensaje "No se encontraron películas".
// ⭐ El buscador hace una petición por CADA letra. Mejóralo esperando 400 ms desde la última tecla (setTimeout / clearTimeout).
// ⭐ Muestra el año de estreno en cada tarjeta (release_date.slice(0, 4)).
// ⭐ Agrega un botón "Cargar más" usando el parámetro &page=2 de la API.
// ⭐ Guarda películas favoritas en localStorage y muestra cuántas hay.
// ⭐ En el detalle, pide  `${API}/movie/${id}?api_key=${API_KEY}&language=${IDIOMA}`  y muestra duración (runtime) y géneros.
// ⭐ Los dos eventos de los menús (superior y lateral) hacen lo mismo: ¿puedes unirlos en una sola función?
