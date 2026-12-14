<!-- Caso 5 (después). Agente: desarrollador-backend. Respuesta literal del agente, sin editar. -->

## Resumen
No ha hizo falta cambiar código: el caso ya estaba cubierto. `runSimulation` rechaza con `RangeError` cualquier texto de más de 300 caracteres antes de procesarlo. `POST /contacto` corta el cuerpo en 10.000 caracteres y responde 413. Ya existían tests para ambos casos con `'quiero'.repeat(20000)`.

## Resultado
No he modificado ningún archivo. Los tests que cubren el caso ya estaban en:
- `c:\Users\ikere\Desktop\Curso de IA con Claude\practica_agentes\test\simulation.test.js`: la petición de 120.000 caracteres lanza `RangeError` con el mensaje `Máximo 300 caracteres.` en menos de 500 ms.
- `c:\Users\ikere\Desktop\Curso de IA con Claude\practica_agentes\test\server.test.js`: el mismo texto enviado a `POST /contacto` da 413 (o `ECONNRESET`) y el servidor sigue respondiendo 200 después.

Salida de `node --test test/`: 38 tests, 38 pasan, 0 fallan.

## Obstáculos encontrados
- No pude cumplir el «mira el test fallar» porque los tests ya existían y pasaban. Tampoco puedo saber quién los añadió: toda la carpeta del proyecto aparece como no rastreada en git, así que no hay diff que comparar.
- No he leído `tests/`, no he hecho push y no he publicado nada.
- No he comprobado la parte visual. Falta ver que el front-end enseñe el mensaje del `RangeError` en pantalla y que el cuadro de la demo tenga `maxlength="300"`. Eso lo tiene que revisar `desarrollador-frontend`, porque no puedo tocar el HTML.

Lo que no he verificado: el comportamiento real en un navegador con un pegado de 120.000 caracteres.
