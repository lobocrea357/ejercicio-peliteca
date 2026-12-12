// =========================================================
// FAVORITOS (localStorage)
// Guardamos solo lo necesario para pintar una tarjeta:
//   { id, title, poster_path, release_date, vote_average }
// así la vista "Favoritas" no necesita pedir nada a la API.
// =========================================================
const CLAVE = "peliteca:favoritos";

// =========================================================
// 📖 SINTAXIS QUE VAS A NECESITAR (ejemplos con otros temas, solo para ver la forma)
// =========================================================
//
// ▸ Guardar y leer en la "libretita" del navegador (solo guarda texto):
//      localStorage.setItem("miClave", "un texto");
//      const texto = localStorage.getItem("miClave");      // si no existe, devuelve null
//
// ▸ Convertir entre lista/objeto y texto:
//      const texto = JSON.stringify(["a", "b"]);           // → '["a","b"]'
//      const lista = JSON.parse(texto);                    // → ["a", "b"]
//
// ▸ Valor de respaldo con || (si lo de la izquierda está vacío/null, usa lo de la derecha):
//      const nombre = elegido || "Anónimo";
//
// ▸ try / catch (si lo de adentro falla, salta al catch en vez de romper la página):
//      try { ... } catch { return []; }
//
// ▸ ¿Hay algún elemento que cumpla algo?  → .some  (devuelve true o false)
//      const hayMenores = personas.some((persona) => persona.edad < 18);
//
// ▸ Quedarte solo con los que cumplen algo  → .filter  (devuelve una lista nueva)
//      const mayores = personas.filter((persona) => persona.edad >= 18);
//
// ▸ Crear un objeto con solo algunos datos de otro:
//      const { id, nombre } = persona;                     // saca esas dos partes
//      const resumen = { id, nombre };                     // es lo mismo que { id: id, nombre: nombre }
//
// ▸ Poner algo AL PRINCIPIO de una lista, sin modificar la original:
//      const nueva = [elementoNuevo, ...listaVieja];       // los ... "desparraman" la lista vieja
//
// =========================================================
// 🧩 PASO 2 · TUS TAREAS EN ESTE ARCHIVO (5 funciones pequeñas)
// =========================================================
// Idea general: localStorage es una "libretita" del navegador donde puedes guardar cosas
// y siguen ahí aunque cierres la página. Solo guarda TEXTO, así que:
//   - para guardar una lista → conviértela a texto:   JSON.stringify(lista)
//   - para leerla de nuevo  → conviértela otra vez a lista:   JSON.parse(texto)
//   - guardar:  localStorage.setItem(CLAVE, texto)      leer:  localStorage.getItem(CLAVE)
//
// ---------------------------------------------------------
// 🧩 TAREA 2.1:  function leer()      (ayudante interno)
// ---------------------------------------------------------
// Devuelve la lista de favoritas guardada.
//   - Usa localStorage.getItem(CLAVE) y conviértelo con JSON.parse.
//   - Si todavía no hay nada guardado, devuelve una lista vacía  [].
//   - Mételo en un try { } catch { } : si el texto guardado está dañado, JSON.parse da error
//     y en ese caso también debes devolver  [].
//
// 🧩 TAREA 2.2:  function guardar(lista)      (ayudante interno)
//   Convierte la lista a texto (JSON.stringify) y guárdala con localStorage.setItem(CLAVE, ...).
//
// 🧩 TAREA 2.3:  function listarFavoritos()
//   Devuelve la lista completa (solo llama a leer()).
//
// 🧩 TAREA 2.4:  function esFavorita(id)
//   Responde true si hay una película con ese id en la lista, y false si no.
//   Pista: los arreglos tienen el método  .some(...)  que responde justo eso.
//
// 🧩 TAREA 2.5:  function alternarFavorita(pelicula)
//   "Alternar" = si estaba, quítala; si no estaba, agrégala (como un interruptor de luz).
//   1. Lee la lista con leer().
//   2. Mira si esa película ya está (por su id).
//   3. Si ya estaba → crea una lista nueva SIN ella (método .filter), guárdala y devuelve false.
//   4. Si no estaba → agrégala AL PRINCIPIO de la lista, pero guardando solo estos datos:
//        { id, title, poster_path, release_date, vote_average }
//      (así la pantalla de favoritas puede dibujar la tarjeta sin volver a pedir nada a internet).
//      Guarda la lista y devuelve true.
//
// ✅ Cómo saber que funciona (consola F12):
//      alternarFavorita({ id: 1, title: "Prueba" })   → devuelve true
//      listarFavoritos()                              → muestra la película
//      alternarFavorita({ id: 1, title: "Prueba" })   → devuelve false (ya se quitó)
