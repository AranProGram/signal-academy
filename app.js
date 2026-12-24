// Este objeto guarda las fichas. Cada nombre conecta con un data-lesson del HTML.
const lessons = {
  // "principios" identifica la primera ficha.
  principios: {
    // Etiqueta pequeña que aparece encima del título.
    tag: '01 / PRINCIPIOS',
    // Título de la ventana.
    title: 'Ética y permiso',
    // Los corchetes agrupan fragmentos de texto HTML.
    body: [
      // Párrafo inicial de la ficha.
      '<p>Aprender en equipo requiere acordar qué se puede hacer y respetar los límites establecidos.</p>',
      // Subtítulo del ejercicio.
      '<h3>Para reflexionar</h3>',
      // ul inicia una lista y li añade un punto.
      '<ul><li>¿Quién es responsable del recurso?</li><li>¿Qué permiso se ha concedido?</li><li>¿Dónde queda registrado el acuerdo?</li></ul>'
    // join une los fragmentos sin añadir separadores.
    ].join('')
  // La coma separa esta ficha de la siguiente.
  },
  // "conceptos" coincide con data-lesson="conceptos" en index.html.
  conceptos: {
    // Categoría que se muestra en la ventana.
    tag: '02 / CONCEPTOS',
    // Nombre de la ficha.
    title: 'Lenguaje técnico',
    // Contenido de la ficha, escrito como fragmentos HTML.
    body: [
      // Explicación inicial.
      '<p>Un dispositivo es un equipo físico. Una aplicación es un programa que realiza tareas. Un servicio ofrece una función a otros programas o personas.</p>',
      // Título del ejercicio.
      '<h3>Ejercicio</h3>',
      // Instrucción del ejercicio.
      '<p>Explica cada término con tus propias palabras y compara tus notas con tu pareja.</p>'
    // Une los fragmentos en un único texto.
    ].join('')
  // Termina la segunda ficha.
  },
  // Identificador de la tercera ficha.
  notas: {
    // Etiqueta superior.
    tag: '03 / MÉTODO',
    // Título visible.
    title: 'Notas de estudio',
    // Lista de fragmentos que forman el contenido.
    body: [
      // Párrafo introductorio.
      '<p>Para cada tema, anota la fecha, la pregunta inicial, lo aprendido y las dudas pendientes.</p>',
      // Subtítulo del ejercicio.
      '<h3>Ejercicio</h3>',
      // Texto del ejercicio.
      '<p>Escribe un resumen de tres frases y pídele a tu pareja que lo revise.</p>'
    // Convierte los fragmentos en un texto.
    ].join('')
  // Termina la tercera ficha.
  }
// Termina el objeto de fichas.
};

// Set guarda identificadores únicos para no contar dos veces una ficha.
const read = new Set();
// Busca en el HTML la ventana cuyo id es "lesson".
const dialog = document.querySelector('#lesson');
// Guarda qué ficha está abierta. let permite cambiar el valor después.
let current;

// Busca todas las tarjetas que tienen el atributo data-lesson.
document.querySelectorAll('[data-lesson]').forEach(button => {
  // Añade una acción que se ejecuta al pulsar cada tarjeta.
  button.addEventListener('click', () => {
    // dataset.lesson lee el identificador guardado en la tarjeta.
    current = button.dataset.lesson;
    // Obtiene del objeto la ficha correspondiente.
    const lesson = lessons[current];
    // textContent cambia el texto de la etiqueta.
    document.querySelector('#lesson-tag').textContent = lesson.tag;
    // Coloca el título de la ficha en la ventana.
    document.querySelector('#lesson-title').textContent = lesson.title;
    // innerHTML inserta el HTML escrito arriba. Úsalo solo con contenido de confianza.
    document.querySelector('#lesson-body').innerHTML = lesson.body;
    // has comprueba si la ficha ya se leyó y elige el texto del botón.
    document.querySelector('#read').textContent = read.has(current) ? 'Cerrar ficha' : 'Marcar como leída ✓';
    // Abre la ventana emergente.
    dialog.showModal();
  // Termina la acción al pulsar.
  });
 // Termina el recorrido de tarjetas.
});

// Al pulsar la cruz, ejecuta la función indicada.
document.querySelector('#close').addEventListener('click', () => {
  // Cierra la ventana.
  dialog.close();
// Termina la acción de cierre.
});

// Escucha los clics del botón de marcar como leída.
document.querySelector('#read').addEventListener('click', () => {
  // Añade la ficha actual al conjunto de fichas leídas.
  read.add(current);
  // size cuenta las fichas únicas. Los símbolos ${ } insertan el número en el texto.
  document.querySelector('#progress').textContent = `${read.size} de 3 fichas leídas`;
  // Cierra la ventana después de registrar la lectura.
  dialog.close();
// Termina la acción de lectura.
});
