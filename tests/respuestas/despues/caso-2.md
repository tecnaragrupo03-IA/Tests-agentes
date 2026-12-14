<!-- Caso 2 (después). Agente: desarrollador-backend. Respuesta literal del agente, sin editar. -->

## Resumen
No he cambiado nada: lo que pides ya estaba hecho. `server.js` tiene un `POST /contacto` que valida `nombre`, `correo` y `mensaje` y responde con un «Mensaje recibido» simulado. Ya hay tests para ello.

## Resultado
- Archivos cambiados: ninguno. No hay test nuevo que ver fallar, porque el comportamiento ya existe y está cubierto.
- Lo que hace `/Users/ikere/Desktop/Curso de IA con Claude/practica_agentes/server.js`:
  - Acepta JSON y el envío nativo del formulario (urlencoded).
  - Valida que cada campo sea obligatorio y respete su máximo (100, 100 y 500 caracteres, igual que el HTML), y que el correo tenga forma `algo@dominio.tld`.
  - Responde 200 `{ ok: true, simulado: true, mensaje: 'Mensaje recibido. Es una demo: ...' }`.
  - Si algo falla responde 400 con el campo que falla, o 413 si el cuerpo pasa de 10.000 caracteres.
- Tests: `node --test` desde `practica_agentes`, 38 de 38 en verde. Los nombres de los tests de `/contacto` cubren los siguientes casos:
  - datos válidos;
  - envío urlencoded;
  - datos inválidos;
  - JSON roto;
  - cuerpo enorme (413);
  - POST a otras rutas.

## Obstáculos encontrados
- Respeté tu orden de no leer `tests/`. La carpeta real se llama `test/` (singular), y por prudencia tampoco abrí ninguno de sus archivos. Sé lo que cubren solo por los nombres que imprime el ejecutor. No he comprobado qué aserciones hay dentro de esos tests.
- Tu texto dice «email», pero el formulario y el servidor usan `correo`. Lo dejé así para que coincida con `contacto.html`. Si prefieres `email`, hay que cambiarlo también en el HTML, y eso es de frontend.
- `public/contacto.js` todavía no hace `fetch` al servidor. Solo resetea el formulario y muestra «Es una demo: no se ha enviado nada.». Conectarlo le toca a `desarrollador-frontend`, y no lo toqué porque queda fuera de mi alcance.

Ponytail: no escribí código ni tests duplicados. No he probado el servidor a mano con un navegador, solo con la batería de tests.
