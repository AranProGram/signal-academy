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

## Animaciones

`motion.js` observa cuándo aparecen las secciones. En `style.css`, busca `/* Perspectiva y giro suave` para cambiar la duración o el giro. La web respeta la preferencia del dispositivo de reducir movimiento.

## Activar el formulario de contacto

1. Crea un formulario en [Formspree](https://formspree.io/) y configura allí tu correo destinatario. Verifica la dirección si el servicio lo solicita.
2. Copia la URL pública del formulario, con formato `https://formspree.io/f/IDENTIFICADOR`.
3. Abre `contacto.js` y pega esa URL entre las comillas de `formEndpoint`. No escribas tu correo personal en el repositorio.
4. Antes de activar el formulario, completa y revisa `legal.html` según tu situación. Confirma la base jurídica, el plazo de conservación, los proveedores y las transferencias aplicables.
5. Guarda los cambios en GitHub. Cuando se publique la web, envía un mensaje de prueba y comprueba su recepción.

Formspree recibirá los datos enviados y puede conservar las respuestas según su configuración y condiciones. Revisa esas opciones en su panel. El formulario permanece desactivado mientras la URL esté vacía.

## Editor visual

1. Abre «Editor» en la web.
2. Cambia la portada o selecciona una ficha. Puedes añadir, mover y eliminar fichas.
3. Usa «Vista previa» para ver el borrador en la web.
4. Pulsa «Descargar cambios». Se descargará `content.js`.
5. Abre el enlace de subida a GitHub del editor y sube ese archivo a la raíz del repositorio. Confirma el commit para publicar.

El borrador se guarda en el navegador. La web pública cambia después de subir el archivo y de que GitHub Pages termine de publicarlo. Puedes importar un archivo exportado para continuar editándolo.
