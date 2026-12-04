# BESTON · propuesta y prototipo de DGP Global Group

Este repositorio contiene el prototipo interactivo de la plataforma BESTON (Marbella, España) y la propuesta comercial para la clienta (Andrea Sanchez, BESTON Real Estate, WhatsApp +34 685 52 99 25, dominio beston.es). Lo publica GitHub Pages desde `main`.

Lee también `CONTEXTO-DGP.md`, `PRODUCT.md` y `DESIGN.md`. Respóndele al dueño en español sencillo.

## Estructura
- `index.html` — portada de la plataforma (buscador tipo Booking, búsqueda con IA, destacadas, destinos).
- `search/` — resultados con filtros, mapa y comparador.
- `property/?id=BST-1001` — ficha con galería, resumen IA, mapa y reserva.
- `checkout/` — reserva y pago (modo demo, sin cobros reales).
- `admin/` — panel de agencia (demo, entra con cualquier correo).
- `proposal/` — propuesta comercial EN/ES con planes y aceptación por WhatsApp.
- `assets/js/data.js` (anuncios de ejemplo), `i18n.js` (EN/ES/DE/FR y monedas), `app.js` (cabecera, tarjetas, favoritos, comparador, asistente IA).

## Reglas
- Todas las rutas son relativas (el sitio vive en un subdirectorio de GitHub Pages).
- Los anuncios son datos de ejemplo: no inventes reseñas ni clientes reales.
- El pago es una simulación: nunca pidas números de tarjeta.
- Sin emojis, solo iconos SVG. Pie: "Diseñado por DGP Global Group".

## Skills de diseño instaladas
Kit de DGP en `.claude/skills/` y `.agents/skills/`: impeccable, ui-ux-pro-max, frontend-design, taste-skill, emil-design-eng, animate, choreograph, improve-animations, review-animations, animation-performance, animation-vocabulary, apple-design, break-ui, find-animation-opportunities, remove-animations. Antes de entregar: `impeccable detect`, critique/audit y review-animations.
