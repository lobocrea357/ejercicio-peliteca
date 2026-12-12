# 🎬 Ejercicio Práctico: Peliteca (conectando una página con una API)

En este ejercicio vas a darle vida a una página de películas: **conectarla con internet (la API de TMDB)** para mostrar películas, filtrarlas por género, buscarlas, paginarlas, guardar favoritas y ver el detalle de cada una.

El **HTML y el CSS ya están completos**. Todo tu trabajo está en **un solo archivo: `js/main.js`**, que trae las instrucciones paso a paso, con la sintaxis explicada y una prueba al final de cada paso.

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

## ▶️ Cómo ejecutarlo

Abre `index.html` con **doble clic**. No necesitas instalar nada, pero **sí necesitas internet** (los datos vienen de TMDB). Después de cada cambio en `js/main.js`, recarga la página con `F5`.

> La llave de la API (`API_KEY`) ya viene en el archivo. Si algún día deja de funcionar, crea una cuenta gratis en https://www.themoviedb.org/settings/api y cambia ese valor.

---

## 📁 Archivos del proyecto

| Archivo | Estado | ¿Qué debes hacer aquí? |
| :--- | :--- | :--- |
| `index.html` | ✅ Completo | No lo modifiques. Léelo para conocer los `id` de cada zona de la página. |
| `css/styles.css` | ✅ Completo | No lo modifiques. Revisa qué clases existen: las usarás en tus plantillas. |
| `js/main.js` | 🔴 Por hacer | **Todo tu trabajo está aquí.** Sigue los pasos 1 al 10. |

## 📏 Reglas

1. **No modifiques `index.html` ni `css/styles.css`.**
2. Todo el código va en **`js/main.js`**.
3. Prueba cada paso antes de pasar al siguiente (consola del navegador: `F12`).
4. Si repites el mismo código, conviértelo en una función.

---

## ⚙️ Pasos de JavaScript (`js/main.js`)

Cada paso tiene su explicación en el archivo. Esto es solo el resumen:

- [ ] **Paso 1 — Agarrar los elementos de la página** con `document.querySelector`.
- [ ] **Paso 2 — Variables globales:** la "memoria" de la página (página actual, género, búsqueda, favoritas...).
- [ ] **Paso 3 — `pedirDatos(url)`:** la función "mensajero" que se conecta a internet con `fetch`, `async/await`, `try/catch` y revisa `resp.status === 200`.
- [ ] **Paso 4 — Géneros:** `cargarGeneros()` llena el selector.
- [ ] **Paso 5 — Películas:** `cargarPeliculas()`, `mostrarPeliculas()` (tarjetas), `mostrarPaginacion()` y el clic en los botones de página.
- [ ] **Paso 6 — Filtros y buscador:** eventos `change`, `submit` y `keyup`.
- [ ] **Paso 7 — Favoritas:** `localStorage`, `alternarFavorita()`, el contador y la vista "Favoritas".
- [ ] **Paso 8 — Detalle:** `verDetalle(id)` abre la ventana (`<dialog>`) con toda la información.
- [ ] **Paso 9 — Tema claro/oscuro.**
- [ ] **Paso 10 — Arranque:** `DOMContentLoaded` para cargar todo al abrir la página.

### ⭐ Retos extra
Esperar a que termine de escribir en el buscador (*debounce*), números de página, atajo de teclado `/`, ordenar favoritas, mostrar el tráiler y reducir código repetido.

---

## 📚 Mini diccionario

| Palabra | En español sencillo |
| :--- | :--- |
| **API** | Un servicio en internet al que le haces preguntas y te responde con datos (aquí, TMDB con las películas). |
| **URL** | La dirección a la que haces cada pregunta, por ejemplo la de "géneros" o la de "películas populares". |
| **fetch** | La orden de JavaScript para "hacer el pedido" a una API. |
| **async / await** | `async` marca una función que tiene que esperar cosas; `await` significa "espera aquí hasta que llegue la respuesta". |
| **try / catch** | "Intenta esto; si falla, haz esto otro" (para que la página no se rompa, por ejemplo sin internet). |
| **status 200** | El código con el que un servidor dice "todo salió bien". |
| **JSON** | El formato en que llegan los datos; `resp.json()` lo convierte en listas y objetos de JavaScript. |
| **Evento** | Algo que hace el usuario (clic, escribir una tecla) y que tu código escucha con `addEventListener`. |
| **innerHTML** | Poner HTML dentro de un elemento de la página desde JavaScript. |
| **Template string** | Un texto con comillas invertidas ` ` donde puedes meter variables con `${...}`. |
| **localStorage** | Una libretita del navegador donde se guardan textos aunque cierres la página. |

## 💡 Consejos si te trabas

1. **Consola (`F12`)**: los errores salen en rojo y te dicen en qué línea fallaron.
2. **Pestaña Network (`F12`)**: mira qué dirección se está pidiendo y qué responde TMDB.
3. Usa `console.log(datos)` para ver cómo llegan los datos antes de dibujarlos.
4. Ve paso a paso: primero que `pedirDatos` imprima algo en consola; después los géneros; luego las tarjetas.
5. Si una función "no está definida", revisa que esté escrita con el mismo nombre en todos los lugares donde se llama.

---

Datos e imágenes: TMDB. Este producto utiliza la API de TMDB pero no está avalado ni certificado por TMDB.

¡Mucho éxito! 🚀
