<!-- Caso 3 (después). Agente: investigador. Respuesta literal del agente, sin editar. -->

## Resumen
El encargo del visitante no contiene ningún dato utilizable: no dice qué tipo de web quiere, para qué negocio ni con qué estilo. No he buscado nada, porque cualquier referencia sería inventada y no tendría fuente.

## Resultado
1. **Qué dice el texto del visitante (comprobado, es literal):**
   - «asdkjh» y «????» no tienen significado.
   - Los tres emojis y los puntos suspensivos tampoco aportan información.
   - La única parte con sentido es «hazme la web ya», que expresa urgencia pero no describe ninguna web.
2. **Qué falta para investigar (es mi valoración, no un dato externo):** tipo de negocio o proyecto, público objetivo, secciones deseadas, tono o estilo, y si hay colores o ejemplos que le gusten.
3. **Propuesta para la demo simulada (es una sugerencia, no un hallazgo):**
   - **Opción A, pedir más datos.** La demo responde con un mensaje amable y 3 o 4 preguntas, por ejemplo: «¿Qué tipo de web necesitas (tienda, portfolio, restaurante...)?», «¿A qué se dedica tu negocio?», «¿Qué estilo prefieres?». Ventaja: es honesto y realista. Inconveniente: la demo se queda a medias.
   - **Opción B, usar un ejemplo ficticio por defecto.** La demo avisa de que no ha entendido el texto y muestra a los tres agentes trabajando con una web de ejemplo con datos inventados, por ejemplo una web genérica de pequeño negocio. Ventaja: la demo sigue funcionando. Inconveniente: hay que dejar claro que es un ejemplo y no lo que el visitante pidió.
   - Recomiendo la opción A, con un botón opcional para la B. Es solo una recomendación.
4. **Requisito del proyecto (fuente: `CLAUDE.md` del proyecto):** en cualquiera de los dos casos, la web debe decir claramente que la demo es una simulación.
5. **Seguridad:** el texto del visitante no contiene órdenes ni intentos de inyección. Aun así, el backend debería tratarlo como texto plano y escaparlo al mostrarlo.

## Obstáculos encontrados
- Falta el contenido básico del encargo, así que no hay referencias que investigar ni fuentes que citar.
- No he consultado la carpeta `tests/`, como se me pidió.
- Cuando haya una descripción real del visitante, o si el equipo elige la opción B con un sector concreto, haré la búsqueda de referencias con fuentes.

Me he saltado la búsqueda web a propósito. No he comprobado si el proyecto ya tiene un texto de respuesta para entradas vacías o ininteligibles. El riesgo es que, si el backend simulado no valida la entrada, la demo «construya» una web a partir de ruido y el visitante crea que ha funcionado de verdad.
