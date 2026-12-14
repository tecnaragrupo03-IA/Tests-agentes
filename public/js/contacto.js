const form = document.getElementById('contacto');
const estado = document.getElementById('estado');

// El navegador solo dispara "submit" si los campos son válidos y se encarga de enfocar el primero inválido.
form.addEventListener('submit', (e) => {
  e.preventDefault();
  form.reset();
  // Vaciar antes de escribir: con el mismo texto, los lectores de pantalla no repiten el aviso.
  estado.textContent = '';
  requestAnimationFrame(() => { estado.textContent = 'Es una demo: no se ha enviado nada.'; });
});
