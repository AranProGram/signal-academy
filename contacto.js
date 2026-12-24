// Pega aquí la URL pública del formulario de Formspree cuando lo hayas creado.
// El correo destinatario se configura en Formspree y nunca se escribe aquí.
const formEndpoint = '';

const form = document.querySelector('#contact-form');
const send = document.querySelector('#send');
const status = document.querySelector('#form-status');

// Solo activa el envío cuando hay una dirección de formulario configurada.
if (formEndpoint) {
  send.disabled = false;
  status.textContent = '';
}

form.addEventListener('submit', async event => {
  // Evita que el navegador abandone la página al enviar.
  event.preventDefault();
  if (!formEndpoint || !form.reportValidity()) return;

  send.disabled = true;
  status.textContent = 'Enviando…';
  try {
    // FormData reúne los campos que la persona ha escrito.
    const response = await fetch(formEndpoint, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (!response.ok) throw new Error('No se pudo enviar');
    form.reset();
    status.textContent = 'Mensaje enviado. Gracias por escribir.';
  } catch {
    // Conserva los campos para que la persona pueda intentarlo de nuevo.
    status.textContent = 'No se pudo enviar. Inténtalo de nuevo más tarde.';
  } finally {
    send.disabled = false;
  }
});
