const lessons = {
  principios: {tag:'01 / PRINCIPIOS',title:'Ética y permiso',body:'<p>Aprender en equipo requiere acordar qué se puede hacer y respetar los límites establecidos.</p><h3>Para reflexionar</h3><ul><li>¿Quién es responsable del recurso?</li><li>¿Qué permiso se ha concedido?</li><li>¿Dónde queda registrado el acuerdo?</li></ul>'},
  conceptos: {tag:'02 / CONCEPTOS',title:'Lenguaje técnico',body:'<p>Un dispositivo es un equipo físico. Una aplicación es un programa que realiza tareas. Un servicio ofrece una función a otros programas o personas.</p><h3>Ejercicio</h3><p>Explica cada término con tus propias palabras y compara tus notas con tu pareja.</p>'},
  notas: {tag:'03 / MÉTODO',title:'Notas de estudio',body:'<p>Para cada tema, anota la fecha, la pregunta inicial, lo aprendido y las dudas pendientes.</p><h3>Ejercicio</h3><p>Escribe un resumen de tres frases y pídele a tu pareja que lo revise.</p>'}
};
const read = new Set();
const dialog = document.querySelector('#lesson');
let current;
document.querySelectorAll('[data-lesson]').forEach(button => button.addEventListener('click', () => {
  current = button.dataset.lesson;
  const lesson = lessons[current];
  document.querySelector('#lesson-tag').textContent = lesson.tag;
  document.querySelector('#lesson-title').textContent = lesson.title;
  document.querySelector('#lesson-body').innerHTML = lesson.body;
  document.querySelector('#read').textContent = read.has(current) ? 'Cerrar ficha' : 'Marcar como leída ✓';
  dialog.showModal();
}));
document.querySelector('#close').addEventListener('click', () => dialog.close());
document.querySelector('#read').addEventListener('click', () => {
  read.add(current);
  document.querySelector('#progress').textContent = `${read.size} de 3 fichas leídas`;
  dialog.close();
});
