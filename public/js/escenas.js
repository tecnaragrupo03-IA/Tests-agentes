import { ESCENAS, dibujarEscena } from '/js/pixel.js';

const lienzos = [...document.querySelectorAll('canvas[data-escena]')];
const boton = document.getElementById('pausa-animacion');
// Con movimiento reducido arranca quieto; el botón permite activarlo.
let pausado = matchMedia('(prefers-reduced-motion: reduce)').matches;
let frame = 0;
let temporizador;

function pintar() {
  for (const lienzo of lienzos) dibujarEscena(lienzo.getContext('2d'), lienzo.dataset.escena, frame);
}

function arrancar() {
  clearInterval(temporizador);
  if (boton) boton.textContent = pausado ? 'Reanudar animación' : 'Pausar animación';
  if (!pausado) temporizador = setInterval(() => { frame++; pintar(); }, 700);
}

for (const lienzo of lienzos) {
  const { w, h } = ESCENAS[lienzo.dataset.escena];
  lienzo.width = w;
  lienzo.height = h;
}
pintar();
arrancar();

boton?.addEventListener('click', () => {
  pausado = !pausado;
  arrancar();
});
