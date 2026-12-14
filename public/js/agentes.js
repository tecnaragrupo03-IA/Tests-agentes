import { runSimulation } from '/js/simulation.js';
import { SALA, dibujarSala } from '/js/pixel.js';
import { ruta, avanzar } from '/js/movimiento.js';

const PETICION = 'Una web para mi barbería'; // ejemplo ficticio
const VELOCIDAD = 60; // píxeles del lienzo por segundo
const IDS = ['investigador', 'backend', 'frontend'];
const TAREAS = {
  investigador: { ir: 'Busco referencias…', trabajo: 'Investigando…', pasa: 'Te paso el informe' },
  backend: { ir: 'Reviso el servidor…', trabajo: 'Preparando los datos…', pasa: 'Aquí tienes el JSON' },
  frontend: { ir: 'Elijo los colores…', trabajo: 'Montando la página…' },
};

const lienzo = document.getElementById('sala');
const ctx = lienzo.getContext('2d');
const boton = document.getElementById('simular');
const estado = document.getElementById('estado-simulacion');
const registro = document.getElementById('registro');
const bocadillos = Object.fromEntries([...document.querySelectorAll('[data-bocadillo]')].map((b) => [b.dataset.bocadillo, b]));
const reducido = matchMedia('(prefers-reduced-motion: reduce)');

let agentes; // id → { id, x, y, sentado, tecleando, andando, espaldas, ruta, llegar }
let fase = 'parada'; // parada | corriendo | pausada
let reloj = 0; // milisegundos de simulación: no avanza en pausa
let ultimo;
let esperas = [];

function colocar() {
  agentes = Object.fromEntries(IDS.map((id) => [id, { id, ...SALA.puntos.mesa[id], ruta: [] }]));
}

function situar(elemento, x, y) {
  // Entre el 15 % y el 85 %: el bocadillo (centrado y de hasta un 30 % de ancho) no se sale de la sala.
  elemento.style.left = `${Math.min(85, Math.max(15, (x / SALA.w) * 100))}%`;
  elemento.style.top = `${(y / SALA.h) * 100}%`;
}

function pintar() {
  // Con movimiento reducido no se alternan piernas ni manos: los agentes cambian de sitio sin animarse.
  dibujarSala(ctx, Object.values(agentes), reducido.matches ? 0 : Math.floor(reloj / 250));
  for (const a of Object.values(agentes)) situar(bocadillos[a.id], a.x, a.sentado ? SALA.ySentado - 2 : a.y - 21);
}

function mover(a, dt) {
  if (!a.ruta.length) return;
  const destino = a.ruta[0];
  a.espaldas = destino.y < a.y;
  Object.assign(a, avanzar(a, destino, reducido.matches ? Infinity : (VELOCIDAD * dt) / 1000));
  if (a.x === destino.x && a.y === destino.y) a.ruta.shift();
  a.andando = a.ruta.length > 0;
  if (!a.andando) a.llegar();
}

function bucle(ahora) {
  const dt = Math.min(ahora - (ultimo ?? ahora), 100); // tope por si la pestaña estuvo en segundo plano
  ultimo = ahora;
  if (fase === 'corriendo') {
    reloj += dt;
    for (const a of Object.values(agentes)) mover(a, dt);
    esperas = esperas.filter(([fin, seguir]) => (reloj >= fin ? (seguir(), false) : true));
  }
  pintar();
  if (fase !== 'parada') requestAnimationFrame(bucle);
}

const esperar = (ms) => new Promise((seguir) => esperas.push([reloj + ms, seguir]));

function andar(a, destino) {
  Object.assign(a, { sentado: false, tecleando: false, ruta: ruta(a, destino, SALA.pasillo) });
  return new Promise((llegar) => { a.llegar = llegar; });
}

function sentarse(a) {
  Object.assign(a, SALA.puntos.puestos[a.id], { sentado: true, andando: false });
}

function decir(id, texto) {
  bocadillos[id].textContent = texto;
  bocadillos[id].hidden = !texto;
}

function anotar(paso, entrega) {
  const li = document.createElement('li');
  li.dataset.agente = paso.agente;
  const titulo = document.createElement('h3');
  titulo.textContent = paso.titulo;
  const texto = document.createElement('p');
  texto.textContent = entrega;
  li.append(titulo, texto);
  registro.append(li);
}

async function guion() {
  const pasos = runSimulation(PETICION).pasos;
  const { puestos, estaciones, sofas } = SALA.puntos;

  decir('mesa', `Encargo: «${PETICION}»`);
  estado.textContent = `Nuevo encargo: «${PETICION}». Los agentes van a sus mesas.`;
  await esperar(2500);
  decir('mesa', '');
  await Promise.all(IDS.map((id) => andar(agentes[id], puestos[id]).then(() => sentarse(agentes[id]))));

  for (const [i, paso] of pasos.entries()) {
    const a = agentes[paso.agente];
    const tarea = TAREAS[a.id];
    const rol = paso.titulo.split(':')[0];
    estado.textContent = `${rol} trabajando…`;
    decir(a.id, tarea.ir);
    await andar(a, estaciones[a.id]);
    await esperar(1500);
    await andar(a, puestos[a.id]);
    sentarse(a);
    a.tecleando = true;
    decir(a.id, tarea.trabajo);
    await esperar(3000);
    a.tecleando = false;

    const entrega = a.id === 'frontend' ? `Página lista (${paso.salida.length} caracteres de HTML).` : paso.resumen;
    decir(a.id, entrega);
    estado.textContent = `${rol} ha terminado. ${entrega}`;
    anotar(paso, entrega);
    await esperar(2500);

    const siguiente = pasos[i + 1];
    if (siguiente) {
      // Le lleva el trabajo en mano al siguiente agente y vuelve a su mesa.
      decir(a.id, tarea.pasa);
      await andar(a, { x: puestos[siguiente.agente].x - 14, y: SALA.pasillo });
      await esperar(1500);
      await andar(a, puestos[a.id]);
      sentarse(a);
    }
    decir(a.id, '');
  }

  estado.textContent = 'Web entregada. Los agentes se van a descansar. Prueba con tu propia petición en Inicio.';
  await Promise.all(IDS.map((id) => andar(agentes[id], sofas[id])));
  decir('backend', '¡Web entregada!');
}

boton.addEventListener('click', () => {
  if (fase !== 'parada') {
    fase = fase === 'corriendo' ? 'pausada' : 'corriendo';
    boton.textContent = fase === 'corriendo' ? 'Pausar simulación' : 'Reanudar simulación';
    return;
  }
  colocar();
  reloj = 0;
  ultimo = undefined;
  esperas = [];
  registro.replaceChildren();
  for (const id of Object.keys(bocadillos)) decir(id, '');
  fase = 'corriendo';
  boton.textContent = 'Pausar simulación';
  requestAnimationFrame(bucle);
  guion().finally(() => {
    fase = 'parada';
    boton.textContent = 'Repetir simulación';
  });
});

lienzo.width = SALA.w;
lienzo.height = SALA.h;
situar(bocadillos.mesa, SALA.puntos.encargo.x, SALA.puntos.encargo.y);
colocar();
pintar();
