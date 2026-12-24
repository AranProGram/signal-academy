// Esta clave identifica el borrador guardado por el editor en este navegador.
const draftKey = 'signal-editor-draft-v1';
// La vista previa se activa únicamente al abrir la página desde el editor.
const preview = new URLSearchParams(location.search).get('preview') === '1';
// Por defecto se muestra el contenido publicado.
let content = window.SIGNAL_CONTENT;
if (preview) {
  try {
    const draft = JSON.parse(localStorage.getItem(draftKey));
    if (draft && Array.isArray(draft.sections)) content = draft;
  } catch {
    // Si el borrador no está disponible, se conserva la versión publicada.
  }
}

if (preview) {
  const notice = document.createElement('div');
  notice.className = 'preview-notice';
  notice.textContent = 'Vista previa del borrador · ';
  const back = document.createElement('a');
  back.href = 'editor.html';
  back.textContent = 'Volver al editor';
  notice.append(back);
  document.body.prepend(notice);
}

// textContent coloca el texto sin interpretarlo como código HTML.
document.querySelector('#home-headline').textContent = content.headline;
document.querySelector('#home-highlight').textContent = content.highlight;
document.querySelector('#home-intro').textContent = content.intro;

const cards = document.querySelector('#section-cards');
const dialog = document.querySelector('#lesson');
const read = new Set();
let current;

function updateProgress() {
  document.querySelector('#progress').textContent = `${read.size} de ${content.sections.length} fichas leídas`;
}

// Crea una tarjeta por sección y conecta su botón con la ventana de lectura.
content.sections.forEach((section, index) => {
  const button = document.createElement('button');
  button.className = 'card';
  const number = document.createElement('span');
  number.className = 'num';
  number.textContent = `${String(index + 1).padStart(2, '0')} / ${section.category}`;
  const title = document.createElement('strong');
  title.textContent = section.title;
  const summary = document.createElement('span');
  summary.textContent = section.summary;
  const action = document.createElement('b');
  action.textContent = 'Leer ficha ↗';
  button.append(number, title, summary, action);
  button.addEventListener('click', () => {
    current = section.id;
    document.querySelector('#lesson-tag').textContent = number.textContent;
    document.querySelector('#lesson-title').textContent = section.title;
    const body = document.querySelector('#lesson-body');
    body.replaceChildren();
    // Los saltos dobles de línea separan párrafos.
    section.body.split(/\n\s*\n/).forEach(part => {
      const paragraph = document.createElement('p');
      paragraph.className = 'lesson-text';
      paragraph.textContent = part;
      body.append(paragraph);
    });
    document.querySelector('#read').textContent = read.has(current) ? 'Cerrar ficha' : 'Marcar como leída ✓';
    dialog.showModal();
  });
  cards.append(button);
});

document.querySelector('#section-count').textContent = `${String(content.sections.length).padStart(2, '0')} TEMAS`;
updateProgress();
document.querySelector('#close').addEventListener('click', () => dialog.close());
document.querySelector('#read').addEventListener('click', () => {
  read.add(current);
  updateProgress();
  dialog.close();
});
