import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const PUBLIC_DIR = fileURLToPath(new URL('./public/', import.meta.url));
const PAGINAS = {
  '/': 'index.html',
  '/agentes': 'agentes.html',
  '/servicios': 'servicios.html',
  '/nosotros': 'nosotros.html',
  '/contacto': 'contacto.html',
};
const MIME = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };

// Devuelve el archivo (relativo a public/) para una ruta, o null si no existe o es peligrosa.
export function resolveRoute(pathname) {
  let p;
  try { p = decodeURIComponent(pathname); } catch { return null; }
  if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
  if (Object.hasOwn(PAGINAS, p)) return PAGINAS[p];
  // Solo ficheros directamente dentro de css/ o js/, y nunca con ".."
  if (!/^\/(css|js)\/[\w.-]+$/.test(p) || p.includes('..')) return null;
  return p.slice(1);
}

const MAX_CUERPO = 10_000;
const LIMITES = { nombre: 100, correo: 100, mensaje: 500 }; // los mismos maxlength que contacto.html

function json(res, estado, datos) {
  res.writeHead(estado, { 'content-type': 'application/json; charset=utf-8', 'x-content-type-options': 'nosniff' });
  res.end(JSON.stringify(datos));
}

// Devuelve un texto de error por cada campo inválido ({} si todo está bien).
function validarContacto(datos) {
  const errores = {};
  for (const [campo, max] of Object.entries(LIMITES)) {
    const v = typeof datos[campo] === 'string' ? datos[campo].trim() : '';
    if (!v) errores[campo] = 'Es obligatorio.';
    else if (v.length > max) errores[campo] = `Máximo ${max} caracteres.`;
    // shortcut: solo comprueba la forma algo@dominio.tld, no que el correo exista.
    else if (campo === 'correo' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) errores[campo] = 'Correo no válido.';
  }
  return errores;
}

// Lee el cuerpo con tope de tamaño; devuelve null si se pasa.
async function leerCuerpo(req) {
  req.setEncoding('utf8');
  let texto = '';
  for await (const trozo of req) {
    texto += trozo;
    if (texto.length > MAX_CUERPO) return null;
  }
  return texto;
}

async function contacto(req, res) {
  const texto = await leerCuerpo(req);
  if (texto === null) return json(res, 413, { ok: false, error: 'Mensaje demasiado grande.' });
  const tipo = req.headers['content-type'] ?? '';
  let datos;
  try {
    if (tipo.startsWith('application/json')) datos = JSON.parse(texto);
    else if (tipo.startsWith('application/x-www-form-urlencoded')) datos = Object.fromEntries(new URLSearchParams(texto));
  } catch { /* JSON roto: datos queda sin definir */ }
  if (datos === null || typeof datos !== 'object' || Array.isArray(datos)) return json(res, 400, { ok: false, error: 'Formato no válido.' });
  const errores = validarContacto(datos);
  if (Object.keys(errores).length) return json(res, 400, { ok: false, errores });
  // Simulado: no se guarda ni se envía nada.
  json(res, 200, { ok: true, simulado: true, mensaje: 'Mensaje recibido. Es una demo: no se ha guardado ni enviado nada.' });
}

export function createServer(root = PUBLIC_DIR) {
  return http.createServer(async (req, res) => {
    const cabeceras = { 'content-type': 'text/plain; charset=utf-8', 'x-content-type-options': 'nosniff' };
    if (req.method === 'POST' && req.url === '/contacto') {
      return contacto(req, res).catch(() => { res.destroy(); });
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { ...cabeceras, allow: 'GET, HEAD' });
      return res.end('405 Método no permitido');
    }
    try {
      // Dentro del try: una URL mal formada hace que new URL lance y debe dar 404, no tumbar el servidor.
      const ruta = resolveRoute(new URL(req.url, 'http://localhost').pathname);
      if (!ruta) throw new Error('no encontrada');
      const cuerpo = await readFile(join(root, ruta));
      res.writeHead(200, { ...cabeceras, 'content-type': `${MIME[extname(ruta)]}; charset=utf-8` });
      res.end(req.method === 'HEAD' ? undefined : cuerpo);
    } catch {
      res.writeHead(404, cabeceras);
      res.end('404 No encontrado');
    }
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const puerto = process.env.PORT ?? 3000;
  createServer().listen(puerto, () => console.log(`WebAInstance en http://localhost:${puerto}`));
}
