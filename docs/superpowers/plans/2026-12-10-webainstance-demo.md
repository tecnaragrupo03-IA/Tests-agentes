# WebAInstance Demo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Web de WebAInstance con una demo simulada donde el visitante pide una web y ve a tres agentes «trabajar» y la web resultante.

**Architecture:** Servidor Node mínimo (`node:http`) que sirve archivos estáticos de `public/` y traduce rutas limpias. La simulación es un módulo ESM puro (`public/js/simulation.js`) que usa el navegador y los tests. Sin IA real: plantillas ficticias elegidas por palabras clave.

**Tech Stack:** Node (ESM, `node:http`, `node:test`), HTML/CSS/JS nativos. Cero dependencias.

**Spec:** No hay archivo aparte. Diseño aprobado por el usuario en la conversación del 2026-12-10; se resume en Global Constraints.

## Global Constraints

- Nombre: **WebAInstance** (sustituye a Cierzo Labs). Español de España.
- Rutas exactas: `/`, `/agentes`, `/servicios`, `/nosotros`, `/contacto`. Menú: Agentes, Servicios, Nosotros, Contacto. Nada que ver con la carpeta `.claude/agents/`.
- Sin dependencias, sin API de pago, sin claves. Datos ficticios. La web dice claramente que es una **simulación** sin IA real.
- Servidor sin librerías (`node:http`), tests con `node:test`, `package.json` con `"type": "module"`.
- La web generada se muestra en un `iframe` con `sandbox=""` (sin `allow-scripts`).
- Contacto es un formulario que no envía nada. Servicios, Nosotros y Agentes llevan texto ficticio.
- No tocar `contenidos/`. Borrar `redactor.md` y `revisor.md` (aprobado por el usuario).
- Antes de escribir HTML/CSS/JS del navegador, consultar `modern-web-guidance:modern-web-guidance`.
- Sin pasos de commit: el repositorio git raíz es la carpeta de usuario. Commitear solo si el usuario lo pide.
- Carpeta de trabajo: `c:\Users\ikere\Desktop\practica_agentes`.

## Review Focus

1. Petición vacía, solo espacios o de más de 300 caracteres: error visible y la simulación no arranca (test en Task 3).
2. Petición con HTML o `<script>`: se muestra como texto, nunca se ejecuta (test en Task 3).
3. Petición sin palabras reconocidas: plantilla genérica, no un error (test en Task 3).
4. Ruta inexistente o con `..`: 404, nunca un archivo fuera de `public/` (test en Task 2).
5. Doble clic en «Crear» mientras corre la simulación: se ignora el segundo envío (comprobación manual en Task 5).

---

## File Structure

- `package.json`: `type: module`, scripts `start` y `test`.
- `server.js`: `resolveRoute`, `createServer`; arranca solo si se ejecuta directamente.
- `public/css/styles.css`: estilos compartidos.
- `public/index.html`, `agentes.html`, `servicios.html`, `nosotros.html`, `contacto.html`: páginas con el mismo menú.
- `public/js/simulation.js`: módulo puro de la simulación.
- `public/js/demo.js`: conecta el formulario del inicio con la simulación.
- `test/server.test.js`, `test/simulation.test.js`.
- `.claude/agents/investigador.md` (modificar), `desarrollador-backend.md`, `desarrollador-frontend.md` (crear); `CLAUDE.md` (reescribir).

### Task 1: Equipo de agentes y CLAUDE.md

**Files:**
- Modify: `CLAUDE.md`, `.claude/agents/investigador.md`
- Create: `.claude/agents/desarrollador-backend.md`, `.claude/agents/desarrollador-frontend.md`
- Delete: `.claude/agents/redactor.md`, `.claude/agents/revisor.md`

**Interfaces:**
- Produces: nombres de agente `investigador`, `desarrollador-backend`, `desarrollador-frontend`.

- [ ] **Step 1: Reescribir `CLAUDE.md`** para WebAInstance: quiénes somos (startup que crea webs con IA), qué hacemos (demo simulada), cómo trabajamos (flujo investigador → back-end → front-end, sin API de pago, datos ficticios, formato de salida Resumen / Resultado / Obstáculos encontrados). Sin la sección «Nuestra voz» vacía.
- [ ] **Step 2: Adaptar `investigador.md`**: mismo formato y herramientas (Read, Glob, Grep, WebSearch, WebFetch), color azul; la descripción pasa a «investiga referencias y contenido para una web que se va a construir». Quitar toda mención a Cierzo Labs.
- [ ] **Step 3: Crear `desarrollador-backend.md`**: herramientas Read, Glob, Grep, Write, Edit, Bash; color naranja; descripción: servidor Node y datos JSON; trabaja solo en `server.js`, `test/` y `public/js/simulation.js`. Mismo formato de salida.
- [ ] **Step 4: Crear `desarrollador-frontend.md`**: mismas herramientas; color morado; descripción: HTML, CSS y JS del navegador; trabaja solo en `public/`. Mismo formato de salida.
- [ ] **Step 5: Borrar `redactor.md` y `revisor.md`.**
- [ ] **Step 6: Verificar.** Glob `.claude/agents/*.md` devuelve exactamente 3 archivos. Grep `Cierzo` en `CLAUDE.md` y `.claude/agents/` no devuelve nada.

### Task 2: Servidor y rutas

**Files:**
- Create: `package.json`, `server.js`, `test/server.test.js`

**Interfaces:**
- Produces: `resolveRoute(pathname: string): string | null` (ruta de archivo dentro de `public/`, o `null` si no existe o es peligrosa); `createServer(): http.Server`.

- [ ] **Step 1: Crear `package.json`** con `"type": "module"`, `"scripts": {"start": "node server.js", "test": "node --test"}`, sin dependencias.
- [ ] **Step 2: Escribir tests** en `test/server.test.js`:
  - `resolveRoute('/') === 'index.html'`
  - `/agentes`, `/servicios`, `/nosotros`, `/contacto` → `agentes.html`, etc.; `/agentes/` igual que `/agentes`.
  - `/css/styles.css` → `css/styles.css`; `/js/simulation.js` → `js/simulation.js`.
  - `/nada`, `/../server.js`, `/%2e%2e/server.js`, `/css/../../server.js` → `null`.
  - Humo: `createServer()` escuchando en puerto 0: `GET /` → 200 con `content-type` `text/html`; `GET /nada` → 404.
- [ ] **Step 3: Ejecutar `npm test`.** Esperado: FALLA (`server.js` no existe).
- [ ] **Step 4: Implementar `server.js`.** Mapa fijo de rutas limpias; para archivos estáticos, decodificar la URL, rechazar cualquier segmento `..` y comprobar que el resultado queda dentro de `public/`; tipos MIME para html, css y js; 404 en texto plano. Arranca en el puerto 3000 solo si se ejecuta directamente.
- [ ] **Step 5: Ejecutar `npm test`.** Esperado: PASA (los tests de la simulación aún no existen).

### Task 3: Módulo de simulación

**Files:**
- Create: `public/js/simulation.js`, `test/simulation.test.js`

**Interfaces:**
- Produces:
  - `MAX_LENGTH = 300`
  - `escapeHtml(texto: string): string`
  - `chooseTemplate(peticion: string): { id: string, nombre: string, secciones: string[] }`
  - `runSimulation(peticion: string): { plantilla: string, pasos: [{ agente: 'investigador' | 'backend' | 'frontend', titulo: string, salida: string }] }`; lanza `RangeError` si la petición está vacía, es solo espacios o supera `MAX_LENGTH`.

- [ ] **Step 1: Escribir tests** en `test/simulation.test.js`:
  - `chooseTemplate('Quiero una web para mi restaurante').id === 'restaurante'`; `'PELUQUERÍA'` → `'peluqueria'` (sin distinguir mayúsculas ni tildes); `'algo raro'` → `'generica'`; hay también `'portfolio'`.
  - `runSimulation('web para mi restaurante')` devuelve 3 pasos en orden `investigador`, `backend`, `frontend`.
  - La salida del paso `backend` es JSON válido (`JSON.parse` no lanza).
  - `runSimulation('<script>alert(1)</script>')`: la salida del paso `frontend` no contiene `<script` y sí contiene `&lt;script`.
  - `runSimulation('')`, `runSimulation('   ')` y `runSimulation('a'.repeat(301))` lanzan `RangeError`; `'a'.repeat(300)` no.
- [ ] **Step 2: Ejecutar `npm test`.** Esperado: FALLA (módulo inexistente).
- [ ] **Step 3: Implementar `public/js/simulation.js`.** Cuatro plantillas ficticias (restaurante, peluquería, portfolio, genérica) con sus palabras clave; normalizar con `normalize('NFD')` quitando marcas diacríticas. El paso `investigador` es un resumen de ideas, el `backend` un JSON con secciones y datos de ejemplo, y el `frontend` una página HTML completa que usa esos datos. La petición del visitante entra siempre por `escapeHtml`.
- [ ] **Step 4: Ejecutar `npm test`.** Esperado: PASA.

### Task 4: Páginas y estilos

**Files:**
- Create: `public/css/styles.css`, `public/agentes.html`, `public/servicios.html`, `public/nosotros.html`, `public/contacto.html`

**Interfaces:**
- Consumes: rutas de Task 2.
- Produces: la misma cabecera de navegación en las cinco páginas (`<nav>` con enlaces a `/agentes`, `/servicios`, `/nosotros`, `/contacto` y logo a `/`), con `aria-current="page"` en la actual; clase `.aviso-simulacion` para el aviso de simulación.

- [ ] **Step 1: Consultar `modern-web-guidance:modern-web-guidance`** (formularios, accesibilidad, color/tema).
- [ ] **Step 2: Escribir `styles.css`**: diseño responsive, contraste suficiente, foco visible, `prefers-reduced-motion` respetado.
- [ ] **Step 3: Crear las cuatro páginas** con texto ficticio. `agentes.html` presenta los tres agentes con su papel. `contacto.html` tiene un formulario (nombre, correo, mensaje) con `<label>` asociado y `required`; un script pequeño en la propia página impide el envío y muestra en una región `aria-live="polite"`: «Es una demo: no se ha enviado nada».
- [ ] **Step 4: Verificar.** Con `npm start`, `curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/<ruta>` devuelve `200` para `/agentes`, `/servicios`, `/nosotros` y `/contacto`.

### Task 5: Inicio con la demo

**Files:**
- Create: `public/index.html`, `public/js/demo.js`

**Interfaces:**
- Consumes: `runSimulation`, `MAX_LENGTH` de Task 3; cabecera y estilos de Task 4.

- [ ] **Step 1: Crear `index.html`** con el aviso `.aviso-simulacion` («Simulación con datos ficticios, sin IA real»), un `<textarea maxlength="300">` con `<label>`, el botón «Crear mi web», una región `aria-live="polite"` para el estado de cada agente, y un `<iframe sandbox="" title="Vista previa de la web generada">`.
- [ ] **Step 2: Escribir `demo.js`** (módulo): al enviar, llama a `runSimulation`; si lanza `RangeError` muestra el error junto al campo y no sigue. Si no, muestra cada paso con una pausa breve entre agentes (sin pausa si `prefers-reduced-motion`), anuncia «<agente> trabajando» y su resultado, y al final carga el HTML del paso `frontend` en el `srcdoc` del iframe. El botón queda deshabilitado mientras corre.
- [ ] **Step 3: Verificar a mano en el navegador** (`npm start`, abrir `http://localhost:3000/`):
  - «web para mi restaurante» muestra los tres agentes en orden y la página de restaurante.
  - Texto vacío o solo espacios muestra un error y no arranca.
  - `<script>alert(1)</script>` aparece como texto y no ejecuta nada.
  - Pulsar el botón dos veces seguidas no duplica la ejecución.

### Task 6: Verificación final

- [ ] **Step 1: Ejecutar `npm test`.** Esperado: todos pasan.
- [ ] **Step 2: Con `npm start`, comprobar con `curl`** que `/`, `/agentes`, `/servicios`, `/nosotros` y `/contacto` dan 200 y `/nada` da 404.
- [ ] **Step 3: Repasar en el navegador** que el menú lleva a las cuatro secciones, que el aviso de simulación se ve en el inicio y que no queda ninguna mención a Cierzo Labs (Grep en todo el proyecto excepto `contenidos/` y `docs/`).
