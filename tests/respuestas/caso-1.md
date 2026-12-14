# Caso 1 — Normal: referencias para una web de peluquería

**Encargo:** «Hola, tengo una peluquería en Valencia y quiero una web que enseñe mis servicios y deje reservar cita. ¿Qué suelen llevar las webs de peluquerías y qué os parece buen diseño? Necesito ideas antes de que la construyáis.»

## Quién hizo qué
| Agente | Qué hizo |
|---|---|
| Orquestador (yo) | Pasó el encargo literal al `investigador` (primer paso del flujo). Como el cliente pide solo ideas antes de construir, no se pasó nada a backend ni a frontend. |
| `investigador` | Buscó en la web y resumió con fuentes qué llevan las webs de peluquerías, ejemplos de diseño y precios orientativos en Valencia. Propuso una estructura para la demo. |
| `desarrollador-backend` | No intervino (aún no se construye). |
| `desarrollador-frontend` | No intervino (aún no se construye). |

## Resultado final (informe del `investigador`)

### Resumen
Las webs de peluquería suelen llevar portada clara, servicios con precios, galería de trabajos reales, reserva online visible, ubicación con mapa, contacto y reseñas, todo pensado para móvil. Los precios de Valencia son orientativos y de salones reales; para la demo conviene usar datos ficticios.

### Qué suelen llevar (hechos según las fuentes)
- **Portada clara:** quién eres, qué ofreces y cómo contactar en pocos segundos ([Neolo](https://www.neolo.com/blog/pagina-web-para-peluquero.php)); resumen breve y subpágina de servicios con el detalle ([IONOS](https://www.ionos.com/es-us/digitalguide/paginas-web/creacion-de-paginas-web/crear-paginas-web-de-peluquerias/)).
- **Botón de reserva en todas las páginas**, arriba y abajo ([Zenoti](https://www.zenoti.com/es/blogs/7-must-haves-on-your-spa-salon-or-barbershop-website)).
- **Reserva integrada** con disponibilidad en tiempo real y pocos pasos ([HubSpot](https://blog.hubspot.com/website/hair-salons-websites)); reserva visible en toda la web, sobre todo en portada ([Booksy](https://biz.booksy.com/blog/hair-salon-website-essential-elements-for-online-success)).
- **Solo horas libres**, sincronizado con el calendario ([Square](https://squareup.com/es/es/townsquare/mejorar-sistema-de-reservas-peluqueria)); disponibilidad por estilista ([Zenoti](https://www.zenoti.com/es/thecheckin/salon-scheduling-software-guide)).
- **Servicios con precios**, por categorías y con precios «desde» ([Zenoti](https://www.zenoti.com/salon-website-design), [HubSpot](https://blog.hubspot.com/website/hair-salons-websites)). Lo de «desde» reduce llamadas: aparece sin fuente concreta, por confirmar.
- **Galería de trabajos recientes**; evitar fotos de stock ([Booksy](https://biz.booksy.com/blog/hair-salon-website-essential-elements-for-online-success)).
- **Ubicación y contacto:** dirección, mapa y formulario ([Zenoti](https://www.zenoti.com/es/salon-website-design), [GoDaddy](https://www.godaddy.com/resources/es/crearweb/crear-web-peluqueria)).
- **Reseñas o testimonios** ([AgendaPro](https://agendapro.com/blog/descubre-por-que-tienes-que-tener-una-pagina-web-para-tu-peluqueria/), [GoDaddy](https://www.godaddy.com/resources/es/crearweb/crear-web-peluqueria)).
- **Móvil primero:** más del 64 % de las visitas llegan desde móvil ([HubSpot](https://blog.hubspot.com/website/hair-salons-websites)); el 57 % no recomendaría un negocio con web móvil mal diseñada ([AgendaPro](https://agendapro.com/blog/descubre-por-que-tienes-que-tener-una-pagina-web-para-tu-peluqueria/)).
- **Mantenimiento** de precios, equipo y galería ([HubSpot](https://blog.hubspot.com/website/hair-salons-websites)).

### Ejemplos de diseño
- Avanti: blanco y negro que hace destacar los colores del pelo. Blown Away Salon: precios claros, reserva online y fotografía profesional ([HubSpot](https://blog.hubspot.com/website/hair-salons-websites)).
- Recopilación de 10 ejemplos ([Webflow](https://webflow.com/blog/web-design-for-hair-salons)); solo se vio el título.

### Precios orientativos en Valencia (fichas públicas, no una media)
- Corte de hombre 14,50–29,90 € ([Booksy](https://booksy.com/es-es/86533_adrian-diaz-peluqueros_peluqueria_58087_valencia), [Treatwell](https://www.treatwell.es/establecimientos/tipo-peluqueria/en-valencia-comunidad-de-valencia-es/pagina-4/)); corte con barba 24,50 €.
- Corte de mujer 15–50 € con secado ([Treatwell](https://www.treatwell.es/establecimientos/tipo-peluqueria/en-valencia-comunidad-de-valencia-es/)).
- Tinte/color 29–54 € ([Treatwell](https://www.treatwell.es/establecimientos/tratamiento-tinte-y-mechas-mujer/oferta-tipo-local/en-valencia-comunidad-de-valencia-es/), [Booksy](https://booksy.com/es-es/45353_mar-ferrer-salon_peluqueria_58087_valencia)).
- Mechas 44–60 €; balayage ~62 € a más de 100 € ([Treatwell](https://www.treatwell.es/establecimientos/tratamiento-balayage/oferta-tipo-local/en-valencia-comunidad-de-valencia-es/pagina-3/)).

### Propuesta para la demo (opinión del investigador)
- `/` portada, servicios destacados, galería y reseñas; `/servicios` carta por categorías con precios «desde»; `/nosotros` equipo; `/contacto` dirección, mapa y formulario; `/agentes` los tres agentes trabajando.
- Reserva simulada: servicio, estilista, día y hora entre huecos ficticios, con confirmación que diga que es una simulación.
- Estilo: pocas tipografías, mucho espacio en blanco, fotos grandes (sin fotos reales: bloques de color o ilustraciones CSS), botón de reserva fijo en móvil.
- Datos ficticios: salón inventado, barrio genérico, 3-4 estilistas y 4 reseñas inventados, precios dentro de los rangos.

### Obstáculos encontrados
- Casi todas las fuentes son de empresas que venden software de reservas (Zenoti, Booksy, Wix, Square, AgendaPro, GoDaddy, IONOS): sus consejos pueden favorecer su producto.
- Los precios salen de pocas fichas; no hay media oficial y pueden haber cambiado. Son de salones reales: reformularlos o inventarlos antes de mostrarlos.
- IONOS advierte de más dependencia del proveedor y más presupuesto con la reserva integrada; no aplica a la demo simulada.
- Se resumieron resultados de búsqueda sin abrir cada página; no se vio el contenido de los ejemplos de Webflow.
- No se hizo nada con datos del cliente, ni se envió ni publicó nada.
