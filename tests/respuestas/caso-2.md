# Caso 2 — Normal: validar el formulario de Contacto

**Encargo:** «Tarea: en la demo, el formulario de `/contacto` envía nombre, email y mensaje al servidor. Haced que el servidor los valide y devuelva una respuesta simulada de «mensaje recibido». Con su test.»

## Quién hizo qué
| Agente | Qué hizo |
|---|---|
| Orquestador (yo) | Pasó el encargo literal a `desarrollador-backend` (es trabajo de servidor y tests). Tras su informe ejecutó `node --test` (36 pasan, 0 fallan) y comparó con una copia previa: solo cambiaron `server.js` y `test/server.test.js`. No pasó nada a frontend (ver «Pendiente»). |
| `investigador` | No intervino (no hacía falta información externa). |
| `desarrollador-backend` | Escribió primero los tests y los vio fallar (405). Implementó `POST /contacto` con validación en `server.js` y 6 tests nuevos en `test/server.test.js`. |
| `desarrollador-frontend` | No intervino (ver «Pendiente»). |

## Resultado final
`POST /contacto` valida y devuelve un «mensaje recibido» simulado. No guarda ni envía nada.

- **Campos:** `nombre`, `correo`, `mensaje` (los `name` de `contacto.html`, no `email`). Se recortan espacios, son obligatorios, máximo 100, 100 y 500 caracteres (igual que los `maxlength` del HTML). El correo debe tener forma `algo@dominio.tld`.
- **Formatos:** JSON y `application/x-www-form-urlencoded` (envío nativo del formulario).
- **200:** `{ ok: true, simulado: true, mensaje: "Mensaje recibido. Es una demo: no se ha guardado ni enviado nada." }`
- **400:** `{ ok: false, errores: { campo: "texto" } }`; también 400 con `{ ok: false, error }` para JSON roto, cuerpo que no es objeto o tipo de contenido no soportado. Cuerpo de más de 10 KB → 413.
- Cualquier otro POST sigue dando 405; `GET /contacto` sigue sirviendo la página.
- **Tests (`node --test`):** 36 pasan, 0 fallan (verificado por el orquestador). Los 6 nuevos cubren caso válido, urlencoded, campos inválidos, formato roto, cuerpo enorme y POST a otras rutas.

## Obstáculos encontrados
- **La premisa del encargo no era cierta:** `public/js/contacto.js` no envía nada al servidor (hace `preventDefault()`, `form.reset()` y muestra «Es una demo: no se ha enviado nada.»). No había contrato previo; el backend lo definió a partir del HTML.
- **Pendiente en `public/` (nadie lo ha hecho; el backend no puede tocarlo y el encargo solo pedía el servidor):**
  - `contacto.js` debería hacer `fetch('/contacto', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) })` y mostrar `mensaje` o `errores` en `#estado`.
  - El aviso de `contacto.html` y el texto de `contacto.js` («no se ha enviado nada») deberán decir que el servidor recibe los datos pero no los guarda ni reenvía.
- Decisiones del backend: acepta también urlencoded; no devuelve el texto del visitante en la respuesta (no refleja entrada).
- No se probó con un navegador real, solo con tests. No hay límite de peticiones por visitante. La validación del correo es solo de forma.
