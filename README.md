# Cerdonio's · Sabor Characato — Carta Visual 3D

Carta digital de 1 sola página para **Cerdonio's**, con estética clásica en madera clara / sillar, tipografía **Azul Presidente** (`#0d2c54`), bordes finos naranja (`1px`) y detalles sutiles de casona arequipeña.

## Estructura del proyecto

```text
cerdonios chicharroneria/
├─ index.html
├─ css/styles.css
├─ js/
│  ├─ menuData.js
│  └─ app.js
└─ assets/
   ├─ logo-sticker.webp
   └─ dishes/*.webp
```

## Características

- Tarjetas 3D minimalistas por plato (foto WebP ligera en 3D + nombre + precio).
- Modal de detalle al tocar cualquier plato con ingredientes y enlace directo a **WhatsApp**.
- Cambio de idioma **Español / Inglés** (`ES / EN`).
- Sin código QR, sin carrito, sin selector de cocción ni salsas.

## Configurar WhatsApp

Edita `CONFIG.whatsappPhone` en `js/menuData.js` (formato `51` + número de 9 dígitos, sin `+` ni espacios).
