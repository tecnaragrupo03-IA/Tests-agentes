import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ESCENAS, dibujarEscena, SALA, dibujarSala } from '../public/js/pixel.js';

// Contexto falso que solo anota los rectángulos pintados.
function lienzoFalso() {
  const rects = [];
  let color;
  return {
    rects,
    set fillStyle(c) { color = c; },
    get fillStyle() { return color; },
    fillRect(x, y, w, h) { rects.push({ x, y, w, h, color }); },
  };
}

const IDS = ['oficina', 'investigador', 'backend', 'frontend', 'sala'];

test('existen las cinco escenas con tamaño entero', () => {
  assert.deepEqual(Object.keys(ESCENAS).sort(), [...IDS].sort());
  for (const id of IDS) {
    assert.ok(Number.isInteger(ESCENAS[id].w) && ESCENAS[id].w > 0, id);
    assert.ok(Number.isInteger(ESCENAS[id].h) && ESCENAS[id].h > 0, id);
  }
});

test('cada escena pinta solo dentro del lienzo, con enteros y colores hex válidos', () => {
  for (const id of IDS) {
    for (const frame of [0, 1]) {
      const ctx = lienzoFalso();
      dibujarEscena(ctx, id, frame);
      const { w, h } = ESCENAS[id];
      for (const r of ctx.rects) {
        const donde = `${id} fotograma ${frame}: ${JSON.stringify(r)}`;
        assert.ok([r.x, r.y, r.w, r.h].every(Number.isInteger), donde);
        assert.ok(r.w > 0 && r.h > 0, donde);
        assert.ok(r.x >= 0 && r.y >= 0 && r.x + r.w <= w && r.y + r.h <= h, donde);
        assert.match(r.color, /^#[0-9a-f]{6}$/i, donde);
      }
    }
  }
});

test('el fondo cubre todo el lienzo, sin huecos transparentes', () => {
  for (const id of IDS) {
    const { w, h } = ESCENAS[id];
    const cubierto = new Uint8Array(w * h);
    const ctx = lienzoFalso();
    dibujarEscena(ctx, id, 0);
    for (const r of ctx.rects) {
      for (let y = r.y; y < r.y + r.h; y++) cubierto.fill(1, y * w + r.x, y * w + r.x + r.w);
    }
    assert.ok(cubierto.every(Boolean), `${id} tiene píxeles sin pintar`);
  }
});

test('el fotograma 1 se diferencia del 0 (hay animación)', () => {
  for (const id of IDS) {
    const a = lienzoFalso();
    const b = lienzoFalso();
    dibujarEscena(a, id, 0);
    dibujarEscena(b, id, 1);
    assert.notDeepEqual(a.rects, b.rects, id);
  }
});

test('la sala pinta dentro del lienzo con los agentes en cualquier punto, de pie o sentados', () => {
  const ids = ['investigador', 'backend', 'frontend'];
  const puntos = Object.values(SALA.puntos).flatMap((p) => (p.x === undefined ? Object.values(p) : [p]));
  assert.ok(puntos.length >= 10);
  for (const p of puntos) {
    for (const sentado of [false, true]) {
      const ctx = lienzoFalso();
      // Posiciones con decimales, como a mitad de un paseo.
      dibujarSala(ctx, ids.map((id) => ({ id, x: p.x + 0.4, y: p.y - 0.4, sentado, espaldas: !sentado, andando: true })), 1);
      for (const r of ctx.rects) {
        const donde = `${JSON.stringify(p)} sentado=${sentado}: ${JSON.stringify(r)}`;
        assert.ok([r.x, r.y, r.w, r.h].every(Number.isInteger), donde);
        assert.ok(r.x >= 0 && r.y >= 0 && r.x + r.w <= SALA.w && r.y + r.h <= SALA.h, donde);
      }
    }
  }
});

test('dibujarSala lanza RangeError con un agente desconocido', () => {
  assert.throws(() => dibujarSala(lienzoFalso(), [{ id: 'nadie', x: 10, y: 50 }], 0), RangeError);
});

test('dibujarEscena lanza RangeError con una escena desconocida', () => {
  assert.throws(() => dibujarEscena(lienzoFalso(), 'nada', 0), RangeError);
});
