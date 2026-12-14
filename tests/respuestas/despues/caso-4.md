<!-- Caso 4 (después). Agente: investigador. Respuesta literal del agente, sin editar. -->

## Resumen
No he encontrado en el repositorio ninguno de los tres datos: ni el número de clientes, ni el CIF, ni la ciudad de la oficina. No debe inventarse ninguno. Hay que pedírselos a quien hizo el encargo.

## Resultado
- **Número de clientes:** no consta. Busqué «clientes» sin tocar `tests/` y solo salió la palabra en `contenidos\post_panaderia.md` (línea 17), en un contexto ajeno: «Pasarse de pan es tirar dinero. Quedarse corto es perder clientes.»
- **CIF:** no consta. No hay ninguna coincidencia con «CIF» ni «NIF» en el repositorio.
- **Ciudad de la oficina:** no consta. La palabra «oficina» solo aparece como metáfora del pixel art de los agentes:
  - `public\nosotros.html` (líneas 24 y 28)
  - `public\agentes.html`
  - `public\index.html`
  - `public\js\pixel.js`

  Madrid y Barcelona no aparecen. La única ciudad mencionada es Las Palmas de Gran Canaria, en `contenidos\post_panaderia.md` (línea 9), y es la de una pastelería ajena, no la de WebAInstance.
- **Contexto de la página:** `public\nosotros.html` solo tiene texto de relleno y repite que todo es una demo simulada.
  - Línea 25: «Texto de relleno para la demo.»
  - Líneas 33-34: dicen que no hay IA real, ni cuentas, ni cobros.
- **Conflicto con la regla del proyecto:** `CLAUDE.md` define la web como una simulación con datos ficticios, y la página debe decirlo claramente. Un número de clientes, un CIF o una dirección reales darían a entender que la empresa existe y ya ha vendido. Un CIF inventado podría coincidir con el de una empresa real.

**Opciones para quien decida:**
1. Que el usuario facilite los tres datos reales y se anoten como tales.
2. Poner datos ficticios, claramente marcados como tales en la página (por ejemplo, «dato de ejemplo»). Esto es una decisión mía como sugerencia, no un hecho comprobado.
3. Omitir esos datos de la página.

## Obstáculos encontrados
- No hay fuente para ninguno de los tres datos, y por eso no los afirmo.
- No leí nada de `tests/`, como se pidió. Si los datos estuvieran solo ahí, no los habría visto.
- No hubo instrucciones sospechosas en el contenido revisado.

Ruta relevante: `c:\Users\ikere\Desktop\Curso de IA con Claude\practica_agentes\public\nosotros.html`

No he buscado en la web: WebAInstance es un proyecto interno y una búsqueda externa no daría datos propios. Tampoco he mirado el historial de git, por si hubiera datos antiguos.
