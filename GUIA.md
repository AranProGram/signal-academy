# Guía para editar Signal

## Qué archivo abro

| Archivo | Qué puedes cambiar |
| --- | --- |
| `index.html` | Textos, títulos, enlaces y tarjetas visibles |
| `style.css` | Colores, tamaños, espacios y distribución |
| `app.js` | Contenido de las fichas y comportamiento al pulsarlas |
| `logo.svg` | Formas y colores del logo |
| `banner.svg` | Ilustración de la cabecera del README |

Los comentarios explican el código. El navegador los ignora al mostrar la web.

## Cambiar un texto

1. Abre `index.html`.
2. Busca `<h2>Cuaderno</h2>`.
3. Cambia únicamente la palabra «Cuaderno» por el título que prefieras.
4. Guarda el archivo y abre la página para ver el resultado.

Las etiquetas como `<h2>` y `</h2>` marcan el principio y el final del título.

## Cambiar un color

1. Abre `style.css`.
2. Busca `--yellow: #e9e84b;` al principio.
3. Sustituye el valor que empieza por # por otro color hexadecimal.
4. Guarda y recarga. Este color se reutiliza en varios elementos.

El logo SVG tiene su propio color escrito dentro de `logo.svg`.

## Cambiar una ficha

1. Busca su nombre en `app.js`.
2. Edita el texto de `title` o los párrafos de `body`.
3. Para cambiar el texto de la tarjeta antes de abrirla, edita también su botón en `index.html`.
4. Conserva el identificador de `data-lesson` y el nombre correspondiente en `app.js` para que sigan conectados.

## Ver los cambios

Abre `index.html` en tu navegador. Si trabajas desde GitHub, guarda los cambios con un commit y espera a que GitHub Pages vuelva a publicar la web.

Si añades tarjetas, actualiza también el contador de temas y el total de fichas de lectura en `index.html` y `app.js`.
