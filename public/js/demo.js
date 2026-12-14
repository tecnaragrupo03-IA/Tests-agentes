import { runSimulation } from '/js/simulation.js';

const form = document.getElementById('peticion');
const texto = document.getElementById('texto');
const error = document.getElementById('error');
const boton = form.querySelector('button');
let ocupado = false; // aria-disabled en vez de disabled: el botón conserva el foco mientras corre la simulación
const estado = document.getElementById('estado');
const pasos = document.getElementById('pasos');
const vista = document.getElementById('vista');
const marco = document.getElementById('marco');

const pausa = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const reducido = matchMedia('(prefers-reduced-motion: reduce)');

function mostrarPaso(paso) {
  const li = document.createElement('li');
  li.dataset.agente = paso.agente;
  const titulo = document.createElement('h3');
  titulo.textContent = paso.titulo;
  const salida = document.createElement('pre');
  // El HTML generado solo va al iframe aislado; aquí se muestra un resumen.
  salida.textContent = paso.agente === 'frontend'
    ? `Página lista (${paso.salida.length} caracteres de HTML). Mírala en la vista previa.`
    : paso.salida;
  li.append(titulo, salida);
  pasos.append(li);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (ocupado) return; // ya hay una simulación en marcha

  let simulacion;
  try {
    simulacion = runSimulation(texto.value);
  } catch (err) {
    if (!(err instanceof RangeError)) throw err;
    error.textContent = err.message;
    texto.setAttribute('aria-invalid', 'true');
    texto.focus();
    return;
  }

  error.textContent = '';
  texto.removeAttribute('aria-invalid');
  ocupado = true;
  boton.setAttribute('aria-disabled', 'true');
  pasos.replaceChildren();
  vista.hidden = true;

  try {
    for (const paso of simulacion.pasos) {
      estado.textContent = `${paso.titulo.split(':')[0]} trabajando…`;
      if (!reducido.matches) await pausa(900);
      mostrarPaso(paso);
      estado.textContent = `${paso.titulo.split(':')[0]} ha terminado. ${paso.resumen}`;
      if (paso.agente === 'frontend') {
        marco.srcdoc = paso.salida;
        vista.hidden = false;
      }
    }
  } finally {
    ocupado = false;
    boton.removeAttribute('aria-disabled');
  }
});

// Quitar el error en cuanto el visitante empieza a corregir el texto.
texto.addEventListener('input', () => {
  error.textContent = '';
  texto.removeAttribute('aria-invalid');
});
