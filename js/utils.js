// =========================================================
// UTILIDADES (casi todo ya está listo, solo falta debounce)
// =========================================================

/**
 * Crea un elemento del DOM de forma corta.
 * Ejemplo: el("div", { class: "caja", onclick: fn }, "Hola", otroNodo)
 *  - props: class, dataset (objeto), onXXX (eventos) y cualquier atributo.
 *  - hijos: textos o nodos (se insertan con append, nunca como HTML → es seguro).
 */
export function el(etiqueta, props = {}, ...hijos) {
  const nodo = document.createElement(etiqueta);
  for (const [clave, valor] of Object.entries(props)) {
    if (valor === false || valor == null) continue;
    if (clave === "class") nodo.className = valor;
    else if (clave === "dataset") Object.assign(nodo.dataset, valor);
    else if (clave.startsWith("on")) nodo.addEventListener(clave.slice(2), valor);
    else nodo.setAttribute(clave, valor === true ? "" : valor);
  }
  nodo.append(...hijos.flat().filter((h) => h != null && h !== false));
  return nodo;
}

/** "2020-05-14" → "2020"  (si no hay fecha, devuelve "—") */
export const anio = (fecha) => (fecha ? fecha.slice(0, 4) : "—");

/** 135 → "2h 15m"   ·   45 → "45m" */
export function duracion(minutos) {
  if (!minutos) return "";
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return h ? `${h}h ${m}m` : `${m}m`;
}

/** 7.2345 → "7.2"   ·   0 → "N/D" */
export const nota = (n) => (n ? n.toFixed(1) : "N/D");

// TODO (JS · Paso 0): Escribe la función debounce(fn, espera = 400).
// Devuelve una NUEVA función que, al llamarla, espera `espera` ms antes de ejecutar `fn`.
// Si la vuelven a llamar antes de que pase ese tiempo, se cancela la espera anterior
// y se empieza de nuevo (así no pedimos datos a la API en cada letra que se escribe).
// Pista: guarda el id de setTimeout en una variable de afuera (closure) y usa clearTimeout.
// Debe exportarse: export function debounce(...) { ... }
