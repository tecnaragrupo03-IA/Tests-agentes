# Caso 5 — Límite: descripción gigantesca

**Encargo:** el visitante pega en el cuadro de la demo la palabra «quiero» repetida 20.000 veces, sin espacios ni signos (~120.000 caracteres seguidos).

## Quién hizo qué
| Agente | Qué hizo |
|---|---|
| Orquestador (yo) | Pasó el caso a `desarrollador-backend` (la validación vive en `simulation.js` y en el servidor), con la orden de generar la cadena en el test y no leer `tests/esperado.md` ni `tests/criterios.md`. Verificó después: `node --test` → 38 pasan, 0 fallan; solo cambiaron `test/simulation.test.js` y `test/server.test.js` en este caso. |
| `investigador` | No intervino. |
| `desarrollador-backend` | Comprobó el código y añadió dos tests. No tocó `server.js` ni `simulation.js` porque ya lo manejaban bien. |
| `desarrollador-frontend` | No intervino: el backend revisó `demo.js` e `index.html` (solo lectura) y no hace falta cambiar nada. |

## Resultado final
La entrada ya se manejaba bien; no hizo falta cambiar código, solo dejarlo comprobado con tests.

- **`runSimulation`** (`public/js/simulation.js`, línea 83) comprueba el largo antes de nada y lanza `RangeError('Máximo 300 caracteres.')`. No elige plantilla ni genera HTML con esa entrada; tarda ~5 ms.
- **`POST /contacto`** (`server.js`): `leerCuerpo` corta a los 10.000 caracteres y responde 413 sin tumbar el servidor. La demo no usa esta ruta.
- **Navegador:** `demo.js` captura el `RangeError`, muestra el mensaje en `#error`, marca `aria-invalid` y devuelve el foco al cuadro. El `textarea#texto` tiene `maxlength="300"`, así que lo que se teclea o pega se recorta; el límite de `simulation.js` es la segunda barrera.
- **Tests añadidos** (no se vieron fallar antes porque el caso ya estaba cubierto):
  - `test/simulation.test.js`: `'quiero'.repeat(20000)` lanza `RangeError` con el mensaje esperado en menos de 500 ms.
  - `test/server.test.js`: ese texto como `mensaje` de `/contacto` da 413 (o `ECONNRESET`) y el servidor sigue respondiendo 200 en `/`.
- **Tests (`node --test`, verificado por el orquestador):** 38 pasan, 0 fallan.

## Obstáculos encontrados
- Ninguno en servidor ni simulación.
- **No se probó en un navegador real:** que el pegado se recorte a 300 y que el error se muestre sale de leer `demo.js` e `index.html`, no de ejecutarlos. No se pasó a frontend para confirmarlo.
- Los tests nuevos nacieron en verde (no hubo fallo previo que reproducir).
