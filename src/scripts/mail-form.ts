// Formularios sin servidor: validan y abren un correo ya redactado para el
// equipo de NODO. Cada campo que deba viajar en el correo lleva data-label.

type Field = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

const MESSAGES: Record<string, string> = {
  email: 'Escribe un email válido, por ejemplo nombre@empresa.com.',
  url: 'Escribe la dirección completa, empezando por https://',
  checkbox: 'Marca esta casilla para poder enviarlo.',
};

function showError(field: Field, message: string | null) {
  const error = field.closest('.form-field')?.querySelector<HTMLElement>('.form-field__error');
  field.setAttribute('aria-invalid', message ? 'true' : 'false');
  if (error) {
    error.textContent = message ?? '';
    error.hidden = !message;
  }
}

document.querySelectorAll<HTMLFormElement>('[data-mail-form]').forEach((form) => {
  const status = form.querySelector<HTMLElement>('.form__status')!;
  const fields = () => [...form.elements].filter((el): el is Field => el.matches('input, textarea, select'));

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    status.hidden = true;
    if ((form.elements.namedItem('website_hp') as HTMLInputElement | null)?.value) return; // trampa para bots

    let firstInvalid: Field | null = null;
    for (const field of fields()) {
      const valid = field.checkValidity() && !(field.required && field.type !== 'checkbox' && !field.value.trim());
      showError(field, valid ? null : (MESSAGES[field.type] ?? 'Completa este campo.'));
      if (!valid && !firstInvalid) firstInvalid = field;
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const lines = fields()
      .filter((f) => f.dataset.label && (f.type === 'checkbox' ? (f as HTMLInputElement).checked : f.value.trim()))
      .map((f) => {
        const value = f.type === 'checkbox' ? 'Sí' : f instanceof HTMLSelectElement ? f.selectedOptions[0].text : f.value.trim();
        return `${f.dataset.label}: ${value}`;
      });
    const subject = form.dataset.subject ?? 'Solicitud web';
    const mailto = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;

    form.dispatchEvent(new CustomEvent('mailform:send'));
    status.innerHTML = `${form.dataset.done} Si no se abre tu correo, <a class="text-link" href="${mailto}">pulsa aquí</a>.`;
    status.hidden = false;
    form.reset();
    window.location.href = mailto;
  });

  form.addEventListener('input', (event) => {
    const field = event.target as Field;
    if (field.getAttribute('aria-invalid') === 'true' && field.checkValidity()) showError(field, null);
  });
});
