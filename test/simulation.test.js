import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MAX_LENGTH, escapeHtml, chooseTemplate, runSimulation } from '../public/js/simulation.js';

test('escapeHtml escapa los cinco caracteres peligrosos', () => {
  assert.equal(escapeHtml(`<a href="x">&'</a>`), '&lt;a href=&quot;x&quot;&gt;&amp;&#39;&lt;/a&gt;');
});

test('chooseTemplate reconoce restaurante, peluquería y portfolio', () => {
  assert.equal(chooseTemplate('Quiero una web para mi restaurante').id, 'restaurante');
  assert.equal(chooseTemplate('web de mi PELUQUERÍA').id, 'peluqueria');
  assert.equal(chooseTemplate('un portfolio de fotografía').id, 'portfolio');
});

test('chooseTemplate usa la plantilla genérica si no reconoce nada', () => {
  assert.equal(chooseTemplate('algo raro').id, 'generica');
});

test('chooseTemplate compara palabras completas, no trozos de palabra', () => {
  assert.equal(chooseTemplate('web para mi barbería').id, 'peluqueria');
  assert.equal(chooseTemplate('barbería y estética').id, 'peluqueria');
  assert.equal(chooseTemplate('tienda de mi barrio').id, 'generica');
  assert.equal(chooseTemplate('salón de eventos').id, 'generica');
});

test('chooseTemplate reconoce el plural', () => {
  assert.equal(chooseTemplate('una web para mis restaurantes').id, 'restaurante');
});

test('runSimulation devuelve los tres agentes en orden', () => {
  const { pasos } = runSimulation('web para mi restaurante');
  assert.deepEqual(pasos.map((p) => p.agente), ['investigador', 'backend', 'frontend']);
});

test('cada paso trae un resumen corto para anunciarlo', () => {
  const { pasos } = runSimulation('web para mi restaurante');
  for (const paso of pasos) {
    assert.equal(typeof paso.resumen, 'string');
    assert.ok(paso.resumen.length > 0 && paso.resumen.length < 100, paso.agente);
  }
  assert.match(pasos[0].resumen, /restaurante/);
});

test('el paso backend es JSON válido', () => {
  const { pasos } = runSimulation('web para mi restaurante');
  assert.doesNotThrow(() => JSON.parse(pasos[1].salida));
});

test('el frontend construye la página con los datos del backend', () => {
  const { pasos } = runSimulation('web para mi restaurante');
  const datos = JSON.parse(pasos[1].salida);
  assert.match(pasos[2].salida, new RegExp(escapeHtml(datos.negocio)));
});

test('una petición con HTML se escapa y no genera script', () => {
  const { pasos } = runSimulation('<script>alert(1)</script>');
  assert.ok(!pasos[2].salida.includes('<script'));
  assert.ok(pasos[2].salida.includes('&lt;script'));
});

test('una petición vacía, de espacios o demasiado larga lanza RangeError', () => {
  for (const peticion of ['', '   ', 'a'.repeat(MAX_LENGTH + 1)]) {
    assert.throws(() => runSimulation(peticion), RangeError);
  }
  assert.doesNotThrow(() => runSimulation('a'.repeat(MAX_LENGTH)));
});

test('«quiero» repetido 20.000 veces (120.000 caracteres sin espacios) se rechaza rápido con RangeError', () => {
  const inicio = performance.now();
  assert.throws(() => runSimulation('quiero'.repeat(20000)), { name: 'RangeError', message: `Máximo ${MAX_LENGTH} caracteres.` });
  assert.ok(performance.now() - inicio < 500);
});
