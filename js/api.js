// =========================================================
// CAPA DE ACCESO A TMDB
// Aquí vive TODO el código que habla con internet (fetch).
// El resto de la app solo llama a las funciones que definas aquí (son globales: main.js las ve porque api.js se carga antes).
// =========================================================

const CLAVE_LS = "peliteca:tmdb-key";
const MAX_PAGINAS = 500; // TMDB no entrega más de 500 páginas

// Error propio: lleva el código HTTP (401, 404...) para poder reaccionar según el caso.
class ErrorApi extends Error {
  constructor(estado, mensaje) {
    super(mensaje);
    this.estado = estado;
  }
}

// Si no pegaste la key en config.js, la app la pide y la guarda en el navegador.
const obtenerClave = () => API_KEY || localStorage.getItem(CLAVE_LS) || "";
const guardarClave = (clave) => localStorage.setItem(CLAVE_LS, clave.trim());

// =========================================================
// 📖 SINTAXIS QUE VAS A NECESITAR (ejemplos con otros temas, solo para ver la forma)
// =========================================================
//
// ▸ Función que espera cosas (async) y usa await:
//      async function traerUsuario(id) {
//        const respuesta = await fetch("https://ejemplo.com/usuarios/" + id);
//        const datos = await respuesta.json();      // convierte la respuesta en un objeto de JavaScript
//        return datos;
//      }
//
// ▸ Atrapar errores con try / catch:
//      try {
//        // aquí va lo que podría fallar
//      } catch (error) {
//        // aquí decides qué hacer si falla; "error" es el problema
//        console.log(error.name, error.message);
//      }
//
// ▸ Lanzar (provocar) un error tú mismo, para detener la función:
//      throw new Error("Algo salió mal");
//      throw new ErrorApi(401, "Mensaje");        // este es el error propio de este archivo (código, mensaje)
//
// ▸ Condiciones:
//      if (edad < 18) { ... }                      if (!lista.length) { ... }   // ! significa "no"
//      if (valor !== "" && valor != null) { ... }  // && significa "y"
//
// ▸ Recorrer los pares nombre/valor de un objeto con for...of:
//      const fruta = { color: "roja", sabor: "dulce" };
//      for (const [nombre, valor] of Object.entries(fruta)) {
//        console.log(nombre, valor);               // "color roja"  y luego  "sabor dulce"
//      }
//
// ▸ Armar una dirección de internet con datos extra:
//      const url = new URL("https://ejemplo.com" + "/buscar");
//      url.searchParams.set("color", "roja");      // la dirección queda ...?color=roja
//
// ▸ Texto con variables adentro (comillas invertidas ` ` y ${ }):
//      const ruta = `/fruta/${id}`;                // si id es 5 →  "/fruta/5"
//
// ▸ Condición corta (operador ?:  "si pasa esto, tal valor; si no, tal otro"):
//      const minimo = orden === "popular" ? 300 : "";
//
// ▸ Recibir un objeto y sacar sus partes directamente en los parámetros:
//      function mostrar({ nombre, edad }, extra) { ... }      // se llama:  mostrar({ nombre: "Ana", edad: 20 }, algo)
//
// ▸ Guardar un valor "afuera" de una función para reutilizarlo después:
//      let guardado = null;
//      async function obtener() {
//        if (guardado) return guardado;          // si ya lo tengo, lo devuelvo y listo
//        guardado = await pedirAlgo();
//        return guardado;
//      }
//
// =========================================================
// 🧩 PASO 1 · TUS TAREAS EN ESTE ARCHIVO (son 5 funciones)
// =========================================================
// Idea general: una "API" es como un restaurante. Tú (la app) haces un pedido por internet
// ("dame la lista de películas populares") y el servidor (TMDB) te responde con los datos.
// A ese "hacer el pedido" se le llama fetch. Como la respuesta tarda un poquito en llegar,
// usamos las palabras  async  y  await  que significan:
//      async → "esta función tiene que esperar cosas"
//      await → "espera aquí hasta que llegue la respuesta, y luego sigue"
//
// ---------------------------------------------------------
// 🧩 TAREA 1.1:  async function pedir(ruta, params = {}, signal)
// ---------------------------------------------------------
// Es el "mensajero": va a TMDB, hace el pedido y te trae la respuesta.
// Las otras 4 funciones de abajo simplemente la usan, por eso se escribe una sola vez.
//   ruta   → qué quieres pedir. Ejemplo: "/genre/movie/list"
//   params → datos extra del pedido. Ejemplo: { page: 2 }  (quiero la página 2)
//   signal → solo pásalo tal cual a fetch (sirve para poder cancelar el pedido). No necesitas entenderlo aún.
//
// Pasos:
//   1. Mira si tienes la clave:  const clave = obtenerClave();
//      Si está vacía, detén todo con un error:  throw new ErrorApi(401, "Falta la API key de TMDB.");
//   2. Arma la dirección completa de internet:  const url = new URL(API_BASE + ruta);
//   3. Agrégale a la dirección los dos datos que TMDB pide SIEMPRE:
//        url.searchParams.set("api_key", clave);
//        url.searchParams.set("language", IDIOMA);
//   4. Agrega también los datos de `params`, uno por uno. Usa un ciclo:
//        for (const [nombre, valor] of Object.entries(params)) { ... }
//      Pero solo agrega los que SÍ tengan valor (que no sean "" ni null ni undefined).
//   5. Haz el pedido:  const respuesta = await fetch(url, { signal });
//      Escríbelo dentro de un try { ... } catch (error) { ... } porque si no hay internet, falla.
//      En el catch lanza:  new ErrorApi(0, "No se pudo conectar con TMDB. Revisa tu internet.")
//      (Excepción: si error.name === "AbortError" lanza el mismo error sin cambiarlo; eso significa
//       que el pedido se canceló a propósito, no que falló internet.)
//   6. Revisa que TMDB haya respondido bien:  if (!respuesta.ok) { ... }
//      Dentro lanza  new ErrorApi(respuesta.status, mensaje).  Si respuesta.status es 401 el mensaje
//      es "La API key no es válida."; en otro caso, algo como "TMDB respondió con error 500."
//   7. Si todo salió bien, devuelve los datos ya convertidos:  return respuesta.json();
//
// ✅ Cómo saber que funciona: cuando termines la tarea 1.2, escribe en la consola (F12):
//      obtenerGeneros().then(console.log)
//    y deberías ver una lista de géneros (Acción, Comedia...). Si sale un error rojo, léelo: te dice qué falló.
//
// ---------------------------------------------------------
// 🧩 TAREA 1.2:  async function obtenerGeneros()
// ---------------------------------------------------------
// Pide la lista de géneros (Acción, Comedia, Drama...) para llenar el selector de la página.
//   - Llama a  pedir("/genre/movie/list")  (con await).
//   - TMDB responde algo como { genres: [ {id: 28, name: "Acción"}, ... ] }.
//     Tú devuelve SOLO la lista, o sea  respuesta.genres.
//   - Truco para no pedir lo mismo dos veces: crea afuera de la función  let generosGuardados = null;
//     Si ya tiene algo, devuélvelo directo sin pedir. Si no, pídelo, guárdalo ahí y devuélvelo.
//
// ---------------------------------------------------------
// 🧩 TAREA 1.3:  function explorarPeliculas({ pagina, genero, orden }, signal)
// ---------------------------------------------------------
// Trae películas para "explorar" (sin buscar nada), por página, género y orden.
//   - Devuelve  pedir("/discover/movie", { ... }, signal)  con estos datos extra:
//        page: pagina          (qué página quieres)
//        with_genres: genero   (filtra por género; puede venir vacío y entonces no filtra)
//        sort_by: orden        (cómo ordenar, por ejemplo "popularity.desc")
//        include_adult: false
//   - Extra (para que "Mejor valoradas" no muestre rarezas con 2 votos):
//        si orden es "vote_average.desc", agrega también  "vote_count.gte": 300
//        (si no, déjalo como "" para que se ignore).
//
// ---------------------------------------------------------
// 🧩 TAREA 1.4:  function buscarPeliculas({ texto, pagina }, signal)
// ---------------------------------------------------------
// Busca películas por nombre. Es igual que la anterior pero:
//   - ruta:  "/search/movie"
//   - datos: query: texto,  page: pagina,  include_adult: false
//
// ---------------------------------------------------------
// 🧩 TAREA 1.5:  function obtenerDetalle(id, signal)
// ---------------------------------------------------------
// Trae TODA la información de UNA película (sinopsis, reparto, tráiler, similares).
//   - ruta:  `/movie/${id}`   (con el id dentro del texto, usando comillas invertidas ` `)
//   - dato extra:  append_to_response: "credits,videos,similar"
//     (eso le dice a TMDB: "en el mismo pedido mándame también el reparto, los videos y las parecidas")
