// =========================================================
// FAVORITOS (localStorage)
// Guardamos solo lo necesario para pintar una tarjeta:
//   { id, title, poster_path, release_date, vote_average }
// así la vista "Favoritas" no necesita pedir nada a la API.
// =========================================================
const CLAVE = "peliteca:favoritos";

// TODO (JS · Paso 2): function leer()  (privada, no se exporta)
// Devuelve el arreglo guardado en localStorage bajo CLAVE (JSON.parse).
// Si no hay nada → []. Si el JSON está dañado → [] (usa try/catch).

// TODO (JS · Paso 2): function guardar(lista)  (privada)
// Guarda `lista` en localStorage como texto (JSON.stringify).

// TODO (JS · Paso 2): export function listarFavoritos()
// Devuelve el arreglo completo de favoritas.

// TODO (JS · Paso 2): export function esFavorita(id)
// Devuelve true si existe una película con ese id en la lista (usa .some()).

// TODO (JS · Paso 2): export function alternarFavorita(pelicula)
// - Si ya estaba: quítala (usa .filter()) y devuelve false.
// - Si no estaba: agrégala AL PRINCIPIO de la lista, guardando solo
//   { id, title, poster_path, release_date, vote_average }, y devuelve true.
