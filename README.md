# 🎬 Ejercicio Práctico: Peliteca (buscador de películas con API)

En este ejercicio vas a programar, con **JavaScript puro**, una aplicación que consume una **API real** ([TMDB](https://www.themoviedb.org)) para explorar, buscar y guardar películas favoritas.

El **HTML y el CSS ya están completos**. Todo tu trabajo está en la carpeta `js/`: pedir datos a internet, guardar favoritos, construir el DOM, manejar eventos y conectar todo.

---

## 🎯 Vista previa del resultado esperado

![Listado de películas](preview.jpg)

![Detalle de una película](preview-detalle.jpg)

---

## ⬇️ Cómo descargar este proyecto

### Opción 1: ZIP (sin terminal)
1. Entra al repositorio en GitHub, haz clic en el botón verde **`<> Code`** → **`Download ZIP`**.
2. Descomprime y abre la carpeta en **Visual Studio Code**.

### Opción 2: Git
```bash
git clone https://github.com/lobocrea357/ejercicio-peliteca.git
cd ejercicio-peliteca
code .
```

---

## 🔑 Antes de empezar: consigue tu API Key (gratis)

1. Crea una cuenta en https://www.themoviedb.org/signup
2. Ve a **Configuración → API** (https://www.themoviedb.org/settings/api) y solicita una clave (tipo *Developer*, uso personal/educativo).
3. Copia tu **API Key (v3 auth)**.
4. Pégala en `js/config.js` (`API_KEY`) **o** déjala vacía: cuando la app la pida, la pegas en pantalla y se guarda solo en tu navegador.

## ▶️ Cómo ejecutar el proyecto

Este proyecto usa **módulos de JavaScript** (`import` / `export`), que **no funcionan con doble clic** sobre `index.html`. Usa un servidor local:

- **VS Code:** instala la extensión *Live Server* → clic derecho en `index.html` → *Open with Live Server*.
- **Terminal:**
  ```bash
  python3 -m http.server 8000
  ```
  y abre http://localhost:8000

---

## 📁 Archivos del proyecto

| Archivo | Estado | ¿Qué debes hacer aquí? |
| :--- | :--- | :--- |
| `index.html` | ✅ Completo | No lo modifiques. Léelo para conocer los `id` y `class`. |
| `css/styles.css` | ✅ Completo | No lo modifiques. Revisa qué clases existen para usarlas desde JS. |
| `js/config.js` | ✅ Completo | Solo pega tu API Key (opcional). |
| `js/utils.js` | 🟡 Casi listo | Escribir `debounce()` (Paso 0). |
| `js/api.js` | 🔴 Por hacer | `fetch` a TMDB: 5 funciones (Paso 1). |
| `js/favoritos.js` | 🔴 Por hacer | Guardar favoritas en `localStorage` (Paso 2). |
| `js/ui.js` | 🟡 Parcial | Construir el DOM: tarjeta, grilla, paginación y detalle (Paso 3). |
| `js/main.js` | 🔴 Por hacer | Estado, eventos y coordinación (Pasos 4 al 12). |

## 📏 Reglas

1. **No modifiques `index.html` ni `css/styles.css`.**
2. **JavaScript puro**: sin librerías ni frameworks.
3. **Nunca uses `innerHTML` con datos que vengan de la API** (usa `el()`, `createElement` o `textContent`).
4. Cada función hace **una sola cosa**. Si una función crece mucho, divídela.
5. Prueba cada paso antes de pasar al siguiente (consola del navegador: `F12`).

---

## ⚙️ Pasos de JavaScript

> Cada archivo trae sus `TODO` con pistas detalladas. Aquí tienes el resumen.

### 🧰 Paso 0 — `js/utils.js`
- [ ] **`debounce(fn, espera)`**: devuelve una función que retrasa la ejecución y se reinicia si la llaman de nuevo (closures + `setTimeout` / `clearTimeout`).

### 🌐 Paso 1 — `js/api.js` (fetch, async/await, errores)
- [ ] **`pedir(ruta, params, signal)`**: arma la URL con `URL` y `searchParams`, hace `fetch`, valida `respuesta.ok`, convierte a JSON y lanza `ErrorApi` con un mensaje claro si algo falla.
- [ ] **`obtenerGeneros()`** (con caché en una variable).
- [ ] **`explorarPeliculas({ pagina, genero, orden }, signal)`** → `/discover/movie`.
- [ ] **`buscarPeliculas({ texto, pagina }, signal)`** → `/search/movie`.
- [ ] **`obtenerDetalle(id, signal)`** → `/movie/{id}` con `append_to_response`.

### ❤ Paso 2 — `js/favoritos.js` (localStorage, JSON)
- [ ] `leer()` y `guardar()` (con `try/catch` por si el JSON está dañado).
- [ ] `listarFavoritos()`, `esFavorita(id)`, `alternarFavorita(pelicula)` (`some`, `filter`).

### 🧱 Paso 3 — `js/ui.js` (crear el DOM)
- [ ] **`crearTarjeta(p, esFav)`** con póster, nota, corazón, título y año.
- [ ] **`renderGrilla(contenedor, peliculas, esFavorita)`**.
- [ ] **`renderPaginacion(contenedor, actual, total)`** con `data-pagina`.
- [ ] **`renderDetalle(dialogo, d, esFav, alCerrar)`**: cabecera, póster, datos, reparto, tráiler y similares.

### 🔌 Paso 4 al 12 — `js/main.js` (eventos y estado)
- [ ] **Paso 4:** imports y selección de elementos.
- [ ] **Paso 5:** estado en la URL: `leerHash()` y `navegar()`.
- [ ] **Paso 6:** `cargarLista()`, `cargarFavoritas()`, manejo de errores y `AbortController`.
- [ ] **Paso 7:** `sincronizarControles()` y `alCambiarHash()` (evento `hashchange`).
- [ ] **Paso 8:** búsqueda con *debounce*, filtros, paginación (delegación de eventos) y atajo de teclado `/`.
- [ ] **Paso 9:** favoritos desde las tarjetas: `pintarFavorita()` y `actualizarContadorFav()`.
- [ ] **Paso 10:** detalle con `<dialog>`: `abrirDetalle()`, `cerrarDetalle()` y evento `close`.
- [ ] **Paso 11:** tema claro/oscuro.
- [ ] **Paso 12:** `iniciar()` y arranque de la app.

### ⭐ Retos extra
- [ ] Scroll infinito con `IntersectionObserver`.
- [ ] Caché de respuestas en `sessionStorage`.
- [ ] Ordenar favoritas por título o nota.
- [ ] "Toast" de confirmación al agregar a favoritas.

---

## 🧠 Conceptos que practicarás

`fetch` · `async/await` · `try/catch` · `AbortController` · módulos ES (`import/export`) · closures (*debounce*) · `localStorage` · delegación de eventos · `hashchange` · `<dialog>` · `URLSearchParams` · creación segura del DOM.

## 💡 Consejos si te trabas

1. **Pestaña Network (`F12`)**: mira qué URL se está pidiendo y qué responde TMDB (¿401? revisa tu clave).
2. **`console.log(datos)`** para ver cómo viene la respuesta antes de dibujarla.
3. **Ve paso a paso:** primero haz que `obtenerGeneros()` imprima algo en consola; después la grilla; al final el detalle.
4. Si ves errores rojos de `import`/`export`, revisa que el nombre exportado coincida con el importado y que uses un servidor local.

---

Este producto utiliza la API de TMDB pero no está avalado ni certificado por TMDB.

¡Mucho éxito! 🚀
