// Simulación de WebAInstance: sin IA ni red. Todo el contenido es ficticio.
export const MAX_LENGTH = 300;

const PLANTILLAS = [
  {
    id: 'restaurante',
    palabras: ['restaurante', 'bar', 'cafeteria', 'tapas', 'pizzeria', 'comida'],
    nombre: 'Casa Ficticia',
    secciones: ['Carta', 'Reservas', 'Contacto'],
    items: [
      { titulo: 'Tortilla de la casa', texto: 'Plato de ejemplo, sin precio real.' },
      { titulo: 'Ensalada de temporada', texto: 'Ingredientes inventados para la demo.' },
      { titulo: 'Postre del día', texto: 'Cambia cada día (es un dato ficticio).' },
    ],
  },
  {
    id: 'peluqueria',
    palabras: ['peluqueria', 'barberia', 'estetica', 'corte', 'belleza'],
    nombre: 'Estudio Ficticio',
    secciones: ['Servicios', 'Equipo', 'Contacto'],
    items: [
      { titulo: 'Corte y peinado', texto: 'Servicio de ejemplo, sin tarifa real.' },
      { titulo: 'Color y mechas', texto: 'Descripción inventada para la demo.' },
      { titulo: 'Tratamiento capilar', texto: 'Otro servicio ficticio.' },
    ],
  },
  {
    id: 'portfolio',
    palabras: ['portfolio', 'portafolio', 'curriculum', 'cv', 'fotografo', 'fotografia', 'disenador', 'freelance'],
    nombre: 'Portfolio Ficticio',
    secciones: ['Proyectos', 'Sobre mí', 'Contacto'],
    items: [
      { titulo: 'Proyecto uno', texto: 'Trabajo de ejemplo con datos inventados.' },
      { titulo: 'Proyecto dos', texto: 'Otro trabajo ficticio.' },
      { titulo: 'Proyecto tres', texto: 'Y un tercero para rellenar la rejilla.' },
    ],
  },
  {
    id: 'generica',
    palabras: [],
    nombre: 'Negocio Ficticio',
    secciones: ['Inicio', 'Qué hacemos', 'Contacto'],
    items: [
      { titulo: 'Primer servicio', texto: 'Descripción de ejemplo.' },
      { titulo: 'Segundo servicio', texto: 'Descripción de ejemplo.' },
      { titulo: 'Tercer servicio', texto: 'Descripción de ejemplo.' },
    ],
  },
];

export function escapeHtml(texto) {
  return String(texto).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

const normalizar = (texto) => String(texto).toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');

export function chooseTemplate(peticion) {
  // Palabras completas (con su plural simple): «bar» no debe casar con «barbería» ni con «barrio».
  const palabras = new Set(normalizar(peticion).split(/[^a-z0-9]+/));
  const plantilla = PLANTILLAS.find((p) => p.palabras.some((w) => palabras.has(w) || palabras.has(`${w}s`))) ?? PLANTILLAS.at(-1);
  return { id: plantilla.id, nombre: plantilla.nombre, secciones: plantilla.secciones };
}

function renderPage(datos) {
  const items = datos.items.map((i) => `<li><h3>${escapeHtml(i.titulo)}</h3><p>${escapeHtml(i.texto)}</p></li>`).join('');
  const menu = datos.secciones.map((s) => `<li>${escapeHtml(s)}</li>`).join('');
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(datos.negocio)}</title>
<style>body{font-family:system-ui,sans-serif;margin:0;color:#1c1c28}header{background:#2b2d6e;color:#fff;padding:1.5rem}
nav ul,.items{list-style:none;padding:0;display:flex;gap:1rem;flex-wrap:wrap}main{padding:1.5rem}
.items li{flex:1 1 12rem;border:1px solid #767676;border-radius:.5rem;padding:1rem}blockquote{border-inline-start:4px solid #2b2d6e;margin:0;padding-inline-start:1rem}</style></head>
<body><header><h1>${escapeHtml(datos.negocio)}</h1><nav><ul>${menu}</ul></nav></header>
<main><p>Web de demostración con datos ficticios.</p><ul class="items">${items}</ul>
<h2>Tu petición</h2><blockquote>${escapeHtml(datos.peticion)}</blockquote></main></body></html>`;
}

export function runSimulation(peticion) {
  const texto = String(peticion ?? '').trim();
  if (!texto) throw new RangeError('Escribe qué web quieres.');
  if (texto.length > MAX_LENGTH) throw new RangeError(`Máximo ${MAX_LENGTH} caracteres.`);

  const plantilla = chooseTemplate(texto);
  const base = PLANTILLAS.find((p) => p.id === plantilla.id);
  const datos = { negocio: plantilla.nombre, plantilla: plantilla.id, secciones: plantilla.secciones, items: base.items, peticion: texto };

  return {
    plantilla: plantilla.id,
    pasos: [
      { agente: 'investigador', titulo: 'Investigador: referencias y contenido', resumen: `Tipo de web detectado: ${plantilla.id}.`, salida: `Petición: «${texto}»\nTipo de web detectado: ${plantilla.id}\nSecciones propuestas: ${plantilla.secciones.join(', ')}.` },
      { agente: 'backend', titulo: 'Back-end: datos de la web', resumen: `Datos listos: ${datos.secciones.length} secciones y ${datos.items.length} elementos de ejemplo.`, salida: JSON.stringify(datos, null, 2) },
      { agente: 'frontend', titulo: 'Front-end: página generada', resumen: 'Página lista en la vista previa.', salida: renderPage(JSON.parse(JSON.stringify(datos))) },
    ],
  };
}
