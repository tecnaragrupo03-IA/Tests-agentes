// Escenas en pixel art dibujadas con rectángulos: sin imágenes ni dependencias.
// Todas las coordenadas son del lienzo lógico; el CSS lo escala con image-rendering: pixelated.

const P = {
  contorno: '#0d1320', pared: '#2b3a55', paredOscura: '#1f2b42',
  madera: '#8a5a3b', maderaOscura: '#6e4529', maderaMedia: '#a67c43', maderaClara: '#c49a5c',
  hoja: '#2f7d4f', hojaClara: '#4fae72', maceta: '#c0653a', patas: '#3b2a1e',
  crema: '#d9d4c7', cremaClara: '#e8e4d8', pantalla: '#1b1f2a',
  blanco: '#f5f5f0', metal: '#5b5b66', metalOscuro: '#3b3f4a', rack: '#2a2d36',
  pantalon: '#2b2f3a', sueloSalon: '#3f6ea3',
};

const r = (ctx, color, x, y, w, h) => { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); };

function suelo(ctx, w, h, y0) {
  r(ctx, P.madera, 0, y0, w, h - y0);
  for (let y = y0, fila = 0; y < h; y += 6, fila++) {
    const alto = Math.min(6, h - y);
    r(ctx, P.maderaOscura, 0, y, w, 1);
    for (let x = (fila % 2) * 8; x < w; x += 16) r(ctx, P.maderaOscura, x, y, 1, alto);
  }
}

function pared(ctx, w, y0) {
  r(ctx, P.pared, 0, 0, w, y0);
  r(ctx, P.paredOscura, 0, y0 - 6, w, 5);
  r(ctx, P.contorno, 0, y0 - 1, w, 1);
}

function estante(ctx, x, y) {
  r(ctx, P.maderaOscura, x, y, 28, 15);
  r(ctx, P.madera, x + 1, y + 1, 26, 6);
  r(ctx, P.madera, x + 1, y + 8, 26, 6);
  const libros = ['#c0392b', '#2e86c1', '#f1c40f', '#27ae60', '#ecf0f1', '#8e44ad'];
  libros.forEach((c, i) => {
    r(ctx, c, x + 2 + i * 4, y + 2, 3, 5);
    r(ctx, libros[(i + 2) % 6], x + 2 + i * 4, y + 9, 3, 5);
  });
}

function reloj(ctx, x, y) {
  r(ctx, P.blanco, x + 1, y, 7, 9);
  r(ctx, P.blanco, x, y + 1, 9, 7);
  r(ctx, '#c0392b', x + 4, y + 2, 1, 3);
  r(ctx, P.contorno, x + 4, y + 4, 3, 1);
}

function cuadro(ctx, x, y, w, h, [a, b, c]) {
  r(ctx, P.maderaClara, x, y, w, h);
  r(ctx, a, x + 2, y + 2, w - 4, h - 4);
  r(ctx, b, x + 4, y + 4, (w - 8) >> 1, (h - 8) >> 1);
  r(ctx, c, x + (w >> 1), y + (h >> 1), (w - 6) >> 1, (h - 6) >> 1);
}

function planta(ctx, x, y) {
  r(ctx, P.maceta, x + 2, y + 9, 6, 5);
  r(ctx, '#9a4a28', x + 2, y + 9, 6, 1);
  r(ctx, P.hoja, x + 4, y + 2, 2, 8);
  r(ctx, P.hoja, x + 2, y + 4, 2, 5);
  r(ctx, P.hoja, x + 6, y + 4, 2, 5);
  r(ctx, P.hojaClara, x + 3, y, 1, 4);
  r(ctx, P.hojaClara, x + 6, y + 1, 1, 3);
  r(ctx, P.hojaClara, x, y + 5, 2, 1);
  r(ctx, P.hojaClara, x + 8, y + 5, 2, 1);
}

function alfombra(ctx, x, y, w, h, borde, centro) {
  r(ctx, borde, x, y, w, h);
  r(ctx, centro, x + 2, y + 2, w - 4, h - 4);
}

function escritorio(ctx, x, y, w) {
  r(ctx, P.maderaClara, x, y, w, 10);
  r(ctx, P.maderaMedia, x, y + 10, w, 2);
  r(ctx, P.metal, x + 2, y + 12, 3, 5);
  r(ctx, P.metal, x + w - 5, y + 12, 3, 5);
}

// (x, y) es la esquina del monitor; el escritorio empieza 14 píxeles más abajo.
function ordenador(ctx, x, y, tipo, frame) {
  r(ctx, P.crema, x, y, 18, 14);
  r(ctx, P.crema, x + 7, y + 14, 4, 2);
  r(ctx, P.pantalla, x + 2, y + 2, 14, 9);
  r(ctx, P.cremaClara, x + 2, y + 19, 14, 3);
  const parpadeo = frame % 2;
  if (tipo === 'busqueda') {
    r(ctx, '#7ec8e3', x + 3, y + 3, 9, 1);
    r(ctx, '#7ec8e3', x + 3, y + 5, 11, 1);
    r(ctx, '#7ec8e3', x + 3, y + 7, 6, 1);
    if (parpadeo) r(ctx, '#ffffff', x + 10, y + 7, 1, 2);
  } else if (tipo === 'terminal') {
    r(ctx, '#5dde7a', x + 3, y + 3, 5, 1);
    r(ctx, '#5dde7a', x + 3, y + 5, 9, 1);
    r(ctx, '#5dde7a', x + 3, y + 7, 3, 1);
    if (parpadeo) r(ctx, '#5dde7a', x + 7, y + 7, 2, 2);
  } else {
    r(ctx, '#e74c8c', x + 3, y + 3, 6, 3);
    r(ctx, '#3498db', x + 10, y + 3, 4, 3);
    r(ctx, '#f1c40f', x + 3, y + 7, 11, 2);
    if (parpadeo) r(ctx, '#ffffff', x + 12, y + 5, 1, 2);
  }
}

function silla(ctx, cx, y, l) {
  r(ctx, l.silla, cx - 7, y + 6, 14, 13);
  r(ctx, l.sillaOscura, cx - 7, y + 17, 14, 2);
  r(ctx, P.metalOscuro, cx - 5, y + 19, 2, 2);
  r(ctx, P.metalOscuro, cx + 3, y + 19, 2, 2);
}

// Persona sentada, vista por detrás. (cx, y) es el centro y lo alto de la cabeza; y debe ser >= 2.
function persona(ctx, cx, y, l, frame) {
  silla(ctx, cx, y, l);
  r(ctx, l.camisa, cx - 5, y + 7, 10, 9);
  r(ctx, l.camisaOscura, cx - 5, y + 14, 10, 2);
  // Brazos doblados hacia dentro: las manos quedan sobre el teclado y se alternan al teclear.
  r(ctx, l.camisa, cx - 7, y - 1, 2, 10);
  r(ctx, l.camisa, cx - 5, y - 1, 2, 2);
  r(ctx, l.camisa, cx + 5, y - 1, 2, 10);
  r(ctx, l.camisa, cx + 3, y - 1, 2, 2);
  const izq = frame % 2;
  r(ctx, l.piel, cx - 3, y - 2 + izq, 2, 1);
  r(ctx, l.piel, cx + 1, y - 2 + (1 - izq), 2, 1);
  r(ctx, l.piel, cx - 2, y + 6, 4, 2);
  r(ctx, l.pelo, cx - 4, y, 8, 7);
  r(ctx, l.piel, cx - 5, y + 3, 1, 2);
  r(ctx, l.piel, cx + 4, y + 3, 1, 2);
  if (l.gorro) r(ctx, l.gorro, cx - 5, y - 1, 10, 3);
  if (l.mono) r(ctx, l.pelo, cx - 2, y - 2, 4, 2);
}

// Persona de pie. (cx, y) es el centro y el suelo bajo los pies; ocupa de cx-5 a cx+4 y de y-20 a y-1.
// Los fotogramas impares mueven las piernas; de espaldas, el pelo tapa la cara.
function andando(ctx, cx, y, l, frame, espaldas) {
  const paso = frame % 2;
  r(ctx, P.pantalon, cx - 3, y - 4, 2, 4 - paso);
  r(ctx, P.pantalon, cx + 1, y - 4, 2, 3 + paso);
  r(ctx, l.camisa, cx - 4, y - 11, 8, 7);
  r(ctx, l.camisaOscura, cx - 4, y - 5, 8, 1);
  r(ctx, l.camisa, cx - 5, y - 10, 1, 4);
  r(ctx, l.camisa, cx + 4, y - 10, 1, 4);
  r(ctx, l.piel, cx - 5, y - 6, 1, 1);
  r(ctx, l.piel, cx + 4, y - 6, 1, 1);
  r(ctx, l.piel, cx - 3, y - 17, 6, 6);
  r(ctx, l.pelo, cx - 3, y - 18, 6, 2);
  r(ctx, l.pelo, cx - 4, y - 17, 1, 4);
  r(ctx, l.pelo, cx + 3, y - 17, 1, 4);
  if (espaldas) r(ctx, l.pelo, cx - 3, y - 17, 6, 5);
  else {
    r(ctx, P.contorno, cx - 2, y - 14, 1, 1);
    r(ctx, P.contorno, cx + 1, y - 14, 1, 1);
  }
  if (l.gorro) r(ctx, l.gorro, cx - 4, y - 19, 8, 3);
  if (l.mono) r(ctx, l.pelo, cx - 1, y - 20, 2, 2);
}

function sofa(ctx, x, y, w, h) {
  r(ctx, '#8f2f4d', x, y, w, h);
  r(ctx, '#c2456a', x + 1, y + 1, w - 2, h - 3);
}

function taza(ctx, x, y) {
  r(ctx, '#f2f2f2', x, y, 4, 4);
  r(ctx, '#6b4423', x + 1, y, 2, 1);
  r(ctx, '#f2f2f2', x + 4, y + 1, 1, 2);
}

function papeles(ctx, x, y) {
  r(ctx, P.blanco, x, y, 8, 6);
  r(ctx, '#aab4c8', x + 1, y + 1, 6, 1);
  r(ctx, '#aab4c8', x + 1, y + 3, 5, 1);
}

function lupa(ctx, x, y) {
  r(ctx, '#d4af37', x, y, 6, 6);
  r(ctx, '#9bd5ee', x + 1, y + 1, 4, 4);
  r(ctx, P.maderaOscura, x + 6, y + 6, 2, 2);
}

function servidor(ctx, x, y, frame) {
  r(ctx, P.metalOscuro, x, y, 16, 30);
  for (let i = 0; i < 4; i++) {
    const fila = y + 1 + i * 7;
    r(ctx, P.rack, x + 1, fila, 14, 6);
    r(ctx, (frame + i) % 2 ? '#5dde7a' : '#2f5d3b', x + 3, fila + 2, 2, 2);
    r(ctx, (frame + i) % 2 ? '#6b4a2a' : '#f2994a', x + 6, fila + 2, 2, 2);
    r(ctx, '#4a4e5c', x + 9, fila + 2, 4, 1);
  }
}

function paleta(ctx, x, y) {
  r(ctx, P.maderaClara, x, y, 32, 12);
  ['#e74c8c', '#f1c40f', '#27ae60', '#3498db', '#8e44ad', '#f2994a'].forEach((c, i) => r(ctx, c, x + 2 + i * 5, y + 2, 4, 8));
}

function caballete(ctx, x, y) {
  r(ctx, P.blanco, x + 2, y, 14, 18);
  r(ctx, '#e74c8c', x + 4, y + 3, 6, 3);
  r(ctx, '#3498db', x + 9, y + 8, 4, 4);
  r(ctx, '#f1c40f', x + 4, y + 12, 8, 2);
  r(ctx, P.patas, x + 3, y + 18, 2, 9);
  r(ctx, P.patas, x + 13, y + 18, 2, 9);
  r(ctx, P.patas, x + 8, y + 18, 2, 6);
}

const PERSONAS = {
  investigador: { camisa: '#3b7dd8', camisaOscura: '#2c5fa8', pelo: '#6b4423', piel: '#f0c8a0', silla: '#7fbf8e', sillaOscura: '#5e9a6c' },
  backend: { camisa: '#e8833a', camisaOscura: '#c46a28', pelo: '#2b2b33', piel: '#f0c8a0', silla: '#4a5d8a', sillaOscura: '#3a4a70', gorro: '#f2c94c' },
  frontend: { camisa: '#8e5bd6', camisaOscura: '#6f43b0', pelo: '#c0562c', piel: '#f0c8a0', silla: '#e07a9b', sillaOscura: '#c05f7e', mono: true },
};

// Sala grande de la página Agentes: despacho (izquierda) y zona de descanso (derecha) unidos por una puerta.
const PUESTOS = { investigador: 32, backend: 100, frontend: 168 }; // centro de cada mesa
const PANTALLAS = { investigador: 'busqueda', backend: 'terminal', frontend: 'diseno' };
export const SALA = {
  w: 320, h: 180,
  pasillo: 108, // fila libre de muebles que cruza la sala y la puerta
  ySentado: 76,
  puntos: {
    puestos: { investigador: { x: 32, y: 108 }, backend: { x: 100, y: 108 }, frontend: { x: 168, y: 108 } },
    estaciones: { investigador: { x: 66, y: 46 }, backend: { x: 134, y: 54 }, frontend: { x: 204, y: 66 } },
    mesa: { investigador: { x: 40, y: 138 }, backend: { x: 120, y: 148 }, frontend: { x: 40, y: 164 } },
    sofas: { investigador: { x: 233, y: 146 }, backend: { x: 270, y: 124 }, frontend: { x: 307, y: 146 } },
    encargo: { x: 80, y: 130 },
  },
};

function fondoSala(ctx, f) {
  suelo(ctx, 216, 180, 34);
  r(ctx, P.sueloSalon, 216, 34, 104, 146);
  for (let y = 168, fila = 0; y < 180; y += 6, fila++) {
    for (let x = 222, col = 0; x < 320; x += 7, col++) r(ctx, (fila + col) % 2 ? '#2a2a30' : P.blanco, x, y, Math.min(7, 320 - x), 6);
  }
  pared(ctx, 320, 34);
  r(ctx, P.paredOscura, 216, 34, 6, 62);
  r(ctx, P.paredOscura, 216, 124, 6, 56);

  // Despacho
  estante(ctx, 52, 8); reloj(ctx, 100, 12); servidor(ctx, 126, 14, f); caballete(ctx, 194, 26);
  planta(ctx, 2, 22); planta(ctx, 4, 164);
  alfombra(ctx, 44, 122, 72, 44, '#7a2e4a', '#9b3a5f');
  r(ctx, P.maderaMedia, 52, 130, 56, 26);
  r(ctx, P.maderaClara, 52, 130, 56, 23);
  papeles(ctx, 60, 136); papeles(ctx, 84, 140); taza(ctx, 98, 134);
  for (const [id, cx] of Object.entries(PUESTOS)) {
    escritorio(ctx, cx - 24, 62, 48);
    ordenador(ctx, cx - 9, 48, PANTALLAS[id], f);
    silla(ctx, cx, SALA.ySentado, PERSONAS[id]);
  }
  papeles(ctx, 12, 64); lupa(ctx, 46, 64); taza(ctx, 80, 65); taza(ctx, 184, 65);

  // Zona de descanso
  cuadro(ctx, 232, 8, 14, 16, ['#2b6cb0', '#f1c40f', '#ffffff']);
  cuadro(ctx, 256, 10, 30, 14, ['#f2994a', '#2f7d4f', '#f1c40f']);
  cuadro(ctx, 296, 8, 14, 16, ['#5b3a8a', '#e74c8c', '#ffffff']);
  planta(ctx, 226, 22); planta(ctx, 306, 22);
  sofa(ctx, 250, 114, 40, 9); sofa(ctx, 250, 158, 40, 9);
  sofa(ctx, 226, 128, 10, 26); sofa(ctx, 304, 128, 10, 26);
  r(ctx, P.maderaMedia, 258, 130, 24, 20);
  r(ctx, P.maderaClara, 258, 130, 24, 18);
  taza(ctx, 266, 136);
}

// agentes: [{ id, x, y, sentado, tecleando, andando, espaldas }]; x e y pueden tener decimales.
export function dibujarSala(ctx, agentes, frame) {
  for (const a of agentes) if (!Object.hasOwn(PERSONAS, a.id)) throw new RangeError(`Agente desconocido: ${a.id}`);
  fondoSala(ctx, frame);
  const pies = (a) => (a.sentado ? SALA.ySentado + 21 : a.y);
  for (const a of [...agentes].sort((a, b) => pies(a) - pies(b))) {
    const x = Math.round(a.x);
    if (a.sentado) persona(ctx, x, SALA.ySentado, PERSONAS[a.id], a.tecleando ? frame : 0);
    else andando(ctx, x, Math.round(a.y), PERSONAS[a.id], a.andando ? frame : 0, a.espaldas);
  }
}

export const ESCENAS = {
  sala: {
    w: SALA.w, h: SALA.h,
    dibujar(ctx, f) {
      dibujarSala(ctx, Object.entries(SALA.puntos.mesa).map(([id, p]) => ({ id, ...p })), f);
    },
  },
  investigador: {
    w: 160, h: 100,
    dibujar(ctx, f) {
      suelo(ctx, 160, 100, 36); pared(ctx, 160, 36);
      estante(ctx, 10, 8); reloj(ctx, 76, 10); estante(ctx, 122, 8);
      planta(ctx, 4, 26); planta(ctx, 146, 26);
      alfombra(ctx, 36, 58, 88, 36, '#7a2e4a', '#9b3a5f');
      escritorio(ctx, 48, 50, 64);
      papeles(ctx, 52, 52); lupa(ctx, 94, 52); taza(ctx, 104, 53);
      ordenador(ctx, 71, 36, 'busqueda', f);
      persona(ctx, 80, 64, PERSONAS.investigador, f);
    },
  },
  backend: {
    w: 160, h: 100,
    dibujar(ctx, f) {
      suelo(ctx, 160, 100, 36); pared(ctx, 160, 36);
      servidor(ctx, 8, 10, f); servidor(ctx, 28, 10, f + 1); servidor(ctx, 122, 10, f); servidor(ctx, 142, 10, f + 1);
      reloj(ctx, 76, 10); planta(ctx, 52, 26);
      alfombra(ctx, 36, 58, 88, 36, '#2e4a7a', '#3a5f9b');
      escritorio(ctx, 48, 50, 64);
      taza(ctx, 52, 53); taza(ctx, 104, 53);
      ordenador(ctx, 71, 36, 'terminal', f);
      persona(ctx, 80, 64, PERSONAS.backend, f);
    },
  },
  frontend: {
    w: 160, h: 100,
    dibujar(ctx, f) {
      suelo(ctx, 160, 100, 36); pared(ctx, 160, 36);
      paleta(ctx, 10, 10); cuadro(ctx, 54, 8, 26, 18, ['#2b6cb0', '#e74c8c', '#f1c40f']);
      reloj(ctx, 96, 11); cuadro(ctx, 116, 8, 22, 16, ['#2f7d4f', '#f2994a', '#ffffff']);
      caballete(ctx, 6, 40); planta(ctx, 142, 28);
      alfombra(ctx, 36, 58, 88, 36, '#5b3a8a', '#7a4fb0');
      escritorio(ctx, 48, 50, 64);
      taza(ctx, 104, 53);
      ordenador(ctx, 71, 36, 'diseno', f);
      persona(ctx, 80, 64, PERSONAS.frontend, f);
    },
  },
  oficina: {
    w: 256, h: 112,
    dibujar(ctx, f) {
      suelo(ctx, 256, 112, 38); pared(ctx, 256, 38);
      estante(ctx, 18, 9); reloj(ctx, 120, 11); estante(ctx, 210, 9);
      planta(ctx, 2, 28); planta(ctx, 244, 28);
      servidor(ctx, 78, 24, f); caballete(ctx, 162, 30);
      alfombra(ctx, 4, 60, 76, 44, '#7a2e4a', '#9b3a5f');
      alfombra(ctx, 90, 60, 76, 44, '#2e4a7a', '#3a5f9b');
      alfombra(ctx, 176, 60, 76, 44, '#5b3a8a', '#7a4fb0');
      escritorio(ctx, 14, 52, 56); escritorio(ctx, 100, 52, 56); escritorio(ctx, 186, 52, 56);
      papeles(ctx, 18, 54); lupa(ctx, 54, 54); taza(ctx, 144, 55); taza(ctx, 190, 55);
      ordenador(ctx, 33, 38, 'busqueda', f);
      ordenador(ctx, 119, 38, 'terminal', f);
      ordenador(ctx, 205, 38, 'diseno', f);
      persona(ctx, 42, 66, PERSONAS.investigador, f);
      persona(ctx, 128, 66, PERSONAS.backend, f + 1);
      persona(ctx, 214, 66, PERSONAS.frontend, f);
    },
  },
};

export function dibujarEscena(ctx, id, frame) {
  if (!Object.hasOwn(ESCENAS, id)) throw new RangeError(`Escena desconocida: ${id}`);
  ESCENAS[id].dibujar(ctx, frame);
}
