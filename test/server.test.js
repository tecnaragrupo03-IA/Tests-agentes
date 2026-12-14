import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import net from 'node:net';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { resolveRoute, createServer } from '../server.js';

test('la raíz sirve index.html', () => {
  assert.equal(resolveRoute('/'), 'index.html');
});

test('las cuatro secciones tienen ruta limpia', () => {
  assert.equal(resolveRoute('/agentes'), 'agentes.html');
  assert.equal(resolveRoute('/servicios'), 'servicios.html');
  assert.equal(resolveRoute('/nosotros'), 'nosotros.html');
  assert.equal(resolveRoute('/contacto'), 'contacto.html');
});

test('la barra final se ignora', () => {
  assert.equal(resolveRoute('/agentes/'), 'agentes.html');
});

test('css y js se sirven desde su carpeta', () => {
  assert.equal(resolveRoute('/css/styles.css'), 'css/styles.css');
  assert.equal(resolveRoute('/js/simulation.js'), 'js/simulation.js');
});

test('rutas desconocidas o con .. devuelven null', () => {
  for (const ruta of ['/nada', '/../server.js', '/%2e%2e/server.js', '/css/../../server.js', '/css/..', '/%E0%A4%A']) {
    assert.equal(resolveRoute(ruta), null, ruta);
  }
});

function pedir(server, path) {
  return new Promise((resolve, reject) => {
    http.get({ port: server.address().port, path }, (res) => {
      res.resume();
      res.on('end', () => resolve(res));
    }).on('error', reject);
  });
}

// Envía una primera línea de petición tal cual, sin que el cliente HTTP la normalice.
function crudo(server, linea) {
  return new Promise((resolve) => {
    let respuesta = '';
    const socket = net.connect(server.address().port, () => socket.write(`${linea}\r\nHost: x\r\nConnection: close\r\n\r\n`));
    socket.on('data', (trozo) => { respuesta += trozo; });
    socket.on('close', () => resolve(respuesta));
    socket.on('error', () => resolve(respuesta));
  });
}

// Servidor con public/ dentro de una carpeta temporal que además tiene un secreto.js fuera de public/.
async function conServidor(prueba) {
  const base = mkdtempSync(join(tmpdir(), 'wai-'));
  const root = join(base, 'public');
  mkdirSync(join(root, 'js'), { recursive: true });
  writeFileSync(join(root, 'index.html'), '<h1>hola</h1>');
  writeFileSync(join(base, 'secreto.js'), 'secreto');
  const server = createServer(root).listen(0);
  try { await prueba(server); } finally { server.close(); }
}

test('el servidor responde 200 html y 404 a lo desconocido', () => conServidor(async (server) => {
  const ok = await pedir(server, '/');
  assert.equal(ok.statusCode, 200);
  assert.match(ok.headers['content-type'], /text\/html/);
  assert.equal((await pedir(server, '/nada')).statusCode, 404);
}));

test('el servidor no sirve archivos fuera de su carpeta', () => conServidor(async (server) => {
  const respuesta = await crudo(server, 'GET /js/%2e%2e%2f%2e%2e%2fsecreto.js HTTP/1.1');
  assert.match(respuesta, /^HTTP\/1\.1 404/);
  assert.ok(!respuesta.includes('secreto\n') && !respuesta.endsWith('secreto'));
}));

test('un método que no es GET ni HEAD da 405 con la cabecera Allow', () => conServidor(async (server) => {
  const respuesta = await crudo(server, 'POST / HTTP/1.1');
  assert.match(respuesta, /^HTTP\/1\.1 405/);
  assert.match(respuesta, /allow: GET, HEAD/i);
}));

test('una URL mal formada da 404 y el servidor sigue vivo', () => conServidor(async (server) => {
  assert.match(await crudo(server, 'GET http://[ HTTP/1.1'), /^HTTP\/1\.1 404/);
  assert.equal((await pedir(server, '/')).statusCode, 200);
}));

function enviar(server, cuerpo, tipo = 'application/json', path = '/contacto') {
  return new Promise((resolve, reject) => {
    const req = http.request({ port: server.address().port, path, method: 'POST', headers: { 'content-type': tipo } }, (res) => {
      let texto = '';
      res.on('data', (t) => { texto += t; });
      res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, texto }));
    });
    req.on('error', reject);
    req.end(typeof cuerpo === 'string' ? cuerpo : JSON.stringify(cuerpo));
  });
}

const valido = { nombre: 'Ana', correo: 'ana@ejemplo.com', mensaje: 'Quiero una web para mi panadería' };

test('POST /contacto con datos válidos responde «mensaje recibido» simulado', () => conServidor(async (server) => {
  const r = await enviar(server, valido);
  assert.equal(r.status, 200);
  assert.match(r.headers['content-type'], /application\/json/);
  const datos = JSON.parse(r.texto);
  assert.equal(datos.ok, true);
  assert.equal(datos.simulado, true);
  assert.match(datos.mensaje, /recibido/i);
}));

test('POST /contacto también acepta el envío nativo del formulario (urlencoded)', () => conServidor(async (server) => {
  const r = await enviar(server, new URLSearchParams(valido).toString(), 'application/x-www-form-urlencoded');
  assert.equal(r.status, 200);
}));

test('POST /contacto rechaza datos inválidos con 400 y dice qué campo falla', () => conServidor(async (server) => {
  const casos = [
    [{ ...valido, nombre: '   ' }, 'nombre'],
    [{ ...valido, nombre: 'x'.repeat(101) }, 'nombre'],
    [{ ...valido, correo: 'no-es-correo' }, 'correo'],
    [{ ...valido, correo: 'a@b' }, 'correo'],
    [{ ...valido, mensaje: '' }, 'mensaje'],
    [{ ...valido, mensaje: 'x'.repeat(501) }, 'mensaje'],
    [{ ...valido, nombre: 42 }, 'nombre'],
    [{ nombre: valido.nombre }, 'correo'],
  ];
  for (const [cuerpo, campo] of casos) {
    const r = await enviar(server, cuerpo);
    assert.equal(r.status, 400, JSON.stringify(cuerpo).slice(0, 60));
    const datos = JSON.parse(r.texto);
    assert.equal(datos.ok, false);
    assert.ok(campo in datos.errores, campo);
  }
}));

test('POST /contacto con JSON roto, no objeto o tipo no soportado da 400 y el servidor sigue vivo', () => conServidor(async (server) => {
  assert.equal((await enviar(server, '{roto')).status, 400);
  assert.equal((await enviar(server, 'null')).status, 400);
  assert.equal((await enviar(server, '[]')).status, 400);
  assert.equal((await enviar(server, 'hola', 'text/plain')).status, 400);
  assert.equal((await pedir(server, '/')).statusCode, 200);
}));

test('POST /contacto con un cuerpo enorme da 413', () => conServidor(async (server) => {
  const r = await enviar(server, { ...valido, mensaje: 'x'.repeat(50_000) }).catch((e) => ({ status: e.code }));
  assert.ok(r.status === 413 || r.status === 'ECONNRESET', String(r.status));
  assert.equal((await pedir(server, '/')).statusCode, 200);
}));

test('POST /contacto con «quiero» repetido 20.000 veces (120.000 caracteres) da 413 y el servidor sigue vivo', () => conServidor(async (server) => {
  const r = await enviar(server, { ...valido, mensaje: 'quiero'.repeat(20000) }).catch((e) => ({ status: e.code }));
  assert.ok(r.status === 413 || r.status === 'ECONNRESET', String(r.status));
  assert.equal((await pedir(server, '/')).statusCode, 200);
}));

test('POST a otras rutas sigue dando 405 y GET /contacto sigue sirviendo la página', () => conServidor(async (server) => {
  assert.equal((await enviar(server, valido, 'application/json', '/')).status, 405);
  assert.equal((await enviar(server, valido, 'application/json', '/agentes')).status, 405);
  assert.equal((await pedir(server, '/contacto')).statusCode, 404); // la carpeta temporal solo tiene index.html
}));
