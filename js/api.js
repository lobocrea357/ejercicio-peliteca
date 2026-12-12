// =========================================================
// CAPA DE ACCESO A TMDB
// Aquí vive TODO el código que habla con internet (fetch).
// El resto de la app solo llama a las funciones que exportes aquí.
// =========================================================
import { API_KEY, API_BASE, IDIOMA } from "./config.js";

const CLAVE_LS = "peliteca:tmdb-key";
export const MAX_PAGINAS = 500; // TMDB no entrega más de 500 páginas

// Error propio: lleva el código HTTP (401, 404...) para poder reaccionar según el caso.
export class ErrorApi extends Error {
  constructor(estado, mensaje) {
    super(mensaje);
    this.estado = estado;
  }
}

// Si no pegaste la key en config.js, la app la pide y la guarda en el navegador.
export const obtenerClave = () => API_KEY || localStorage.getItem(CLAVE_LS) || "";
export const guardarClave = (clave) => localStorage.setItem(CLAVE_LS, clave.trim());

// TODO (JS · Paso 1): async function pedir(ruta, params = {}, signal)
// Función base que usarán todas las demás.
//  1. Obtén la clave con obtenerClave(). Si está vacía: throw new ErrorApi(401, "Falta la API key de TMDB.")
//  2. Crea la URL: const url = new URL(API_BASE + ruta);
//  3. Agrega parámetros con url.searchParams.set("api_key", clave) y también "language" (IDIOMA).
//  4. Recorre `params` (Object.entries) y agrégalos a la URL SOLO si el valor no es "" ni null/undefined.
//  5. const respuesta = await fetch(url, { signal });
//     - Si fetch falla por falta de internet, lanza ErrorApi(0, "No se pudo conectar con TMDB...").
//       (pero si el error es un AbortError, vuelve a lanzarlo tal cual: significa que cancelamos a propósito)
//  6. Si !respuesta.ok → lanza ErrorApi(respuesta.status, mensaje). Para el 401 usa "La API key no es válida."
//  7. Devuelve await respuesta.json().
// Tip: prueba en la consola del navegador con:  import("./js/api.js").then(m => m.obtenerGeneros()).then(console.log)

// TODO (JS · Paso 1): export async function obtenerGeneros()
// GET /genre/movie/list → devuelve el arreglo `.genres` ([{ id, name }, ...]).
// Guarda el resultado en una variable (caché) para no pedirlo dos veces.

// TODO (JS · Paso 1): export function explorarPeliculas({ pagina, genero, orden }, signal)
// GET /discover/movie con params: page, with_genres (genero), sort_by (orden), include_adult: false.
// Extra: si orden === "vote_average.desc" agrega "vote_count.gte": 300 (evita películas con nota 10 y 2 votos).

// TODO (JS · Paso 1): export function buscarPeliculas({ texto, pagina }, signal)
// GET /search/movie con params: query (texto), page (pagina), include_adult: false.

// TODO (JS · Paso 1): export function obtenerDetalle(id, signal)
// GET /movie/{id} con params: append_to_response: "credits,videos,similar"
// (así traemos reparto, tráilers y similares en UNA sola petición).
