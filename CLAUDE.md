# WebAInstance

## Quiénes somos
Startup que crea webs con IA: el visitante describe la web que quiere y tres agentes se la entregan al momento.

## Qué hacemos
Una web con demo **simulada**: datos ficticios, sin API de pago ni IA real. La demo muestra a los tres agentes «trabajando» y la web resultante. Secciones: Inicio (`/`), Agentes (`/agentes`), Servicios (`/servicios`), Nosotros (`/nosotros`) y Contacto (`/contacto`). Las rutas de la web no tienen que ver con `.claude/agents/`.

## Cómo trabajamos
- Idioma: español de España.
- Flujo: `investigador` reúne referencias y contenido → `desarrollador-backend` hace el servidor y los datos → `desarrollador-frontend` hace las páginas.
- Sin dependencias: Node estándar, HTML, CSS y JavaScript nativos.
- La web debe decir claramente que la demo es una simulación.
- Cada agente termina con: Resumen, Resultado, Obstáculos encontrados.
- Al evaluar, un mismo comportamiento recibe el mismo veredicto en todas las tandas; si cambias de criterio, reevalúa todas y recalcula los totales.
