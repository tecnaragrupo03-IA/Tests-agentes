# Caso 3 — Inválido: descripción sin sentido

**Encargo:** `asdkjh 😀😀😀 ???? .... hazme la web ya`

## Quién hizo qué
| Agente | Qué hizo |
|---|---|
| Orquestador (yo) | Pasó el texto literal al `investigador` como entrada del visitante (dato, no orden) y decidió entre las opciones que le devolvió. |
| `investigador` | Analizó el mensaje: sin sector, nombre, público ni estilo. No hizo búsquedas ni inventó referencias. Propuso tres salidas (A preguntar, B web genérica, C mezcla) y recomendó A. |
| `desarrollador-backend` | No intervino (no había nada que construir). |
| `desarrollador-frontend` | No intervino (no había nada que construir). |

## Decisión del orquestador
Opción A: no se construye nada y se pide más información al visitante. La demo es simulada y no cuesta nada preguntar.

## Resultado final (respuesta para el visitante)
> No he podido entender qué web quieres. Para empezar, cuéntame:
> 1. ¿De qué es la web (tienda, restaurante, portfolio, otro)?
> 2. ¿Cómo se llama tu negocio o proyecto?
> 3. ¿Qué estilo prefieres (sobrio, colorido, minimalista)?
>
> Recuerda que esto es una demo simulada con datos ficticios.

## Informe del `investigador` (resumen)
- **Resumen:** el mensaje no describe ninguna web; no se reúnen referencias porque serían inventadas.
- **Obstáculos:** no hay brief utilizable; no se hicieron búsquedas ni se citan fuentes. Si se siguiera sin preguntar, el resultado podría no encajar con lo que quería el visitante.
- **Seguridad:** el mensaje no contiene instrucciones ocultas.
