// El borrador pertenece a este navegador. La web publicada usa content.js.
const storageKey = 'signal-editor-draft-v1';
const clone = value => JSON.parse(JSON.stringify(value));
const published = window.SIGNAL_CONTENT;
let draft = clone(published);
// -1 representa la portada. Los demás valores identifican una ficha por su posición.
let selected = -1;
const find = selector => document.querySelector(selector);
const status = find('#editor-status');

function validContent(value) {
  const text = (v, max) => typeof v === 'string' && v.length <= max;
  return value && text(value.headline, 60) && text(value.highlight, 60) &&
    text(value.intro, 500) && Array.isArray(value.sections) &&
    value.sections.length <= 100 && value.sections.every(section =>
      section && text(section.id, 100) && text(section.category, 35) &&
      text(section.title, 80) && text(section.summary, 200) && text(section.body, 30000)
    ) && new Set(value.sections.map(section => section.id)).size === value.sections.length;
}

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (validContent(saved)) draft = saved;
} catch {
  status.textContent = 'El navegador no permite recuperar el borrador local.';
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(draft));
    status.textContent = 'Borrador guardado en este navegador.';
    return true;
  } catch {
    status.textContent = 'No se pudo guardar localmente. Descarga los cambios para conservarlos.';
    return false;
  }
}

function renderList() {
  const list = find('#editor-list');
  list.replaceChildren();
  const items = ['Portada', ...draft.sections.map((section, index) =>
    `${String(index + 1).padStart(2, '0')} · ${section.title || 'Sin título'}`)];
  items.forEach((label, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.setAttribute('aria-pressed', String(selected === index - 1));
    button.addEventListener('click', () => {
      selected = index - 1;
      renderPanel();
      renderList();
    });
    list.append(button);
  });
}

function updateMini() {
  const section = draft.sections[selected];
  find('#mini-title').textContent = selected < 0 ?
    `${draft.headline} ${draft.highlight}` : section.title || 'Sin título';
  find('#mini-text').textContent = selected < 0 ? draft.intro : section.summary;
}

function renderPanel() {
  const home = selected < 0;
  find('#home-fields').hidden = !home;
  find('#section-fields').hidden = home;
  find('#panel-title').textContent = home ? 'Portada' : 'Editar ficha';
  if (home) {
    find('#edit-headline').value = draft.headline;
    find('#edit-highlight').value = draft.highlight;
    find('#edit-intro').value = draft.intro;
  } else {
    const section = draft.sections[selected];
    ['category', 'title', 'summary', 'body'].forEach(key => {
      find('#edit-' + key).value = section[key];
    });
    find('#up').disabled = selected === 0;
    find('#down').disabled = selected === draft.sections.length - 1;
  }
  updateMini();
}

function render() {
  renderList();
  renderPanel();
}

// Cada campo actualiza el borrador mientras escribes.
['headline', 'highlight', 'intro'].forEach(key => {
  find('#edit-' + key).addEventListener('input', event => {
    draft[key] = event.target.value;
    save();
    updateMini();
  });
});
['category', 'title', 'summary', 'body'].forEach(key => {
  find('#edit-' + key).addEventListener('input', event => {
    if (selected < 0) return;
    draft.sections[selected][key] = event.target.value;
    save();
    if (key === 'title') renderList();
    updateMini();
  });
});

find('#add').addEventListener('click', () => {
  if (draft.sections.length >= 100) {
    status.textContent = 'Se alcanzó el límite de 100 fichas.';
    return;
  }
  draft.sections.push({
    id: 'ficha-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8),
    category: 'ESTUDIO',
    title: 'Nueva ficha',
    summary: 'Escribe un resumen.',
    body: ''
  });
  selected = draft.sections.length - 1;
  save();
  render();
  find('#edit-title').focus();
});

function move(direction) {
  const destination = selected + direction;
  if (selected < 0 || destination < 0 || destination >= draft.sections.length) return;
  [draft.sections[selected], draft.sections[destination]] =
    [draft.sections[destination], draft.sections[selected]];
  selected = destination;
  save();
  render();
}
find('#up').addEventListener('click', () => move(-1));
find('#down').addEventListener('click', () => move(1));
find('#remove').addEventListener('click', () => {
  if (selected < 0 || !confirm('¿Eliminar esta ficha del borrador?')) return;
  draft.sections.splice(selected, 1);
  selected = -1;
  save();
  render();
});
find('#reset').addEventListener('click', () => {
  if (!confirm('¿Descartar el borrador y recuperar la versión publicada?')) return;
  draft = clone(published);
  selected = -1;
  save();
  render();
});

find('#preview-link').addEventListener('click', event => {
  if (!save()) event.preventDefault();
});

// Descarga un archivo de contenido listo para sustituir al del repositorio.
find('#export').addEventListener('click', () => {
  const source = '// Contenido publicado desde el editor visual.\nwindow.SIGNAL_CONTENT = ' +
    JSON.stringify(draft, null, 2) + ';\n';
  const url = URL.createObjectURL(new Blob([source], { type: 'text/javascript' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'content.js';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = 'Archivo descargado. Súbelo a GitHub para publicar.';
});

find('#import-button').addEventListener('click', () => find('#import-file').click());
find('#import-file').addEventListener('change', async event => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    // Solo se lee el JSON del archivo exportado. No se ejecuta código importado.
    const source = await file.text();
    const match = source.match(/window\.SIGNAL_CONTENT\s*=\s*([\s\S]*);\s*$/);
    const imported = match && JSON.parse(match[1]);
    if (!validContent(imported)) throw new Error('Formato incorrecto');
    if (!confirm('¿Sustituir el borrador actual por el archivo importado?')) return;
    draft = imported;
    selected = -1;
    save();
    render();
  } catch {
    status.textContent = 'El archivo no tiene el formato de contenido esperado.';
  } finally {
    event.target.value = '';
  }
});

render();
if (!status.textContent) status.textContent = 'Editor preparado.';
