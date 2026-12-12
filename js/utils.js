// =========================================================
// UTILIDADES (casi todo ya está listo, solo falta debounce)
// =========================================================

/**
 * Crea un elemento del DOM de forma corta.
 * Ejemplo: el("div", { class: "caja", onclick: fn }, "Hola", otroNodo)
 *  - props: class, dataset (objeto), onXXX (eventos) y cualquier atributo.
 *  - hijos: textos o nodos (se insertan con append, nunca como HTML → es seguro).
 */
function el(etiqueta, props = {}, ...hijos) {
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
const anio = (fecha) => (fecha ? fecha.slice(0, 4) : "—");

/** 135 → "2h 15m"   ·   45 → "45m" */
function duracion(minutos) {
  if (!minutos) return "";
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return h ? `${h}h ${m}m` : `${m}m`;
}

/** 7.2345 → "7.2"   ·   0 → "N/D" */
const nota = (n) => (n ? n.toFixed(1) : "N/D");

// =========================================================
// 📖 SINTAXIS QUE VAS A NECESITAR (ejemplos con otros temas, solo para ver la forma)
// =========================================================
//
// ▸ Crear una función con un valor por defecto (si no te pasan nada, usa 400):
//      function saludar(nombre, veces = 400) {
//        ...código...
//      }
//
// ▸ Una función que DEVUELVE otra función (la de adentro "recuerda" las variables de la de afuera):
//      function crearContador() {
//        let cuenta = 0;                  // variable que vive "afuera"
//        return () => {                   // función flecha que se devuelve
//          cuenta = cuenta + 1;
//          console.log(cuenta);
//        };
//      }
//      const contar = crearContador();    contar();  contar();   // imprime 1 y luego 2
//
// ▸ Ejecutar algo DESPUÉS de un tiempo, y cancelarlo:
//      const id = setTimeout(() => { console.log("pasaron 2 segundos"); }, 2000);
//      clearTimeout(id);                  // cancela el que tenía ese id
//
// ▸ Recibir "todo lo que me pasen" y reenviarlo:
//      function reenviar(...datos) { otraFuncion(...datos); }
//
// =========================================================
// 🧩 PASO 0 · TU TAREA: escribir la función  debounce
// =========================================================
// ¿Para qué sirve?
//   Cuando alguien escribe "matrix" en el buscador, NO queremos buscar con cada letra
//   ("m", "ma", "mat", "matr"...). Queremos esperar a que termine de escribir y buscar UNA sola vez.
//   debounce es justamente eso: "espera un momento antes de actuar".
//
// ¿Cómo funciona? (piensa en un ascensor que espera 3 segundos antes de cerrar la puerta;
//   si entra alguien nuevo, el conteo de los 3 segundos empieza de cero)
//   - Cada vez que llaman a la función, arrancas un cronómetro.
//   - Si la llaman otra vez ANTES de que termine el cronómetro, lo cancelas y empiezas de nuevo.
//   - Solo cuando el cronómetro termina sin que nadie la llame, se ejecuta la acción de verdad.
//
// Pasos:
//   1. Crea la función:   function debounce(fn, espera = 400) { ... }
//        fn      = la acción que quieres retrasar (por ejemplo, buscar)
//        espera  = cuántos milisegundos esperar (400 = casi medio segundo)
//   2. Dentro, crea una variable vacía para guardar el cronómetro:   let temporizador;
//   3. Haz que debounce DEVUELVA otra función (con return). Esa función nueva es la que
//      se usará en el buscador.
//   4. Dentro de la función que devuelves haz dos cosas, en este orden:
//        a) Cancela el cronómetro anterior:   clearTimeout(temporizador)
//        b) Crea uno nuevo que ejecute fn después de `espera` milisegundos:
//           usa setTimeout y guarda lo que devuelve en la variable `temporizador`.
//      (Para que fn reciba lo que le pasen, escribe la función devuelta así: (...args) => { ... }
//       y llama a fn(...args))
//
// ✅ Cómo saber que funciona: abre la página, presiona F12 → pestaña Console y escribe:
//      const hola = debounce(() => console.log("¡Hola!"), 1000);
//      hola(); hola(); hola();
//    Debe aparecer "¡Hola!" UNA sola vez, un segundo después (no tres veces).
