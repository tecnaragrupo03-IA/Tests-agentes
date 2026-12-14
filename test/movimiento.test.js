import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ruta, avanzar } from '../public/js/movimiento.js';

test('ruta baja al pasillo, lo recorre y sube al destino', () => {
  assert.deepEqual(ruta({ x: 40, y: 140 }, { x: 66, y: 46 }, 108), [
    { x: 40, y: 108 }, { x: 66, y: 108 }, { x: 66, y: 46 },
  ]);
});

test('avanzar se mueve como mucho la distancia indicada, primero en x', () => {
  assert.deepEqual(avanzar({ x: 0, y: 0 }, { x: 10, y: 0 }, 4), { x: 4, y: 0 });
  assert.deepEqual(avanzar({ x: 0, y: 0 }, { x: 3, y: 5 }, 4), { x: 3, y: 1 });
  assert.deepEqual(avanzar({ x: 10, y: 10 }, { x: 10, y: 2 }, 3), { x: 10, y: 7 });
});

test('avanzar no se pasa del destino, ni con distancia infinita', () => {
  assert.deepEqual(avanzar({ x: 8, y: 0 }, { x: 10, y: 0 }, 4), { x: 10, y: 0 });
  assert.deepEqual(avanzar({ x: 0, y: 50 }, { x: 30, y: 20 }, Infinity), { x: 30, y: 20 });
});
