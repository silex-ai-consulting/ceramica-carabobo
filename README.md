# Cerámica Carabobo Premium Prototype

Prototipo web navegable para Cerámica Carabobo construido con Next.js, React, TypeScript, Tailwind CSS, Framer Motion y Lenis.

## Correr localmente

```bash
npm install
npm run dev
```

Luego abre `http://localhost:3000`.

## Estructura

- `app/`: rutas Next.js, layout global y páginas.
- `components/`: navbar, footer y componentes reutilizables.
- `components/sections/`: secciones de la home y página de productos.
- `components/ui/`: botones, reveals y headings.
- `data/siteData.ts`: navegación, productos, espacios, pilares, CTAs y contacto.
- `lib/`: utilidades compartidas.
- `public/images/`: imágenes reales públicas tomadas de la web actual y listas para reemplazo.

## Reemplazo de imágenes

Las imágenes actuales están en `public/images/`:

- `hero-cipres.jpg`
- `aragon-griggio.jpg`
- `zeus-cocina.png`
- `nogal-sala.png`
- `hydra-sala.png`
- `logo-carabobo.png`

Para usar fotografías finales, reemplaza esos archivos manteniendo los nombres o actualiza las rutas en `data/siteData.ts`.

## Fase posterior: visualizador IA

El bloque `components/sections/AiVisualizer.tsx` simula el flujo futuro. Para hacerlo real:

1. Agregar autenticación ligera o formulario de captura.
2. Subir imagen a storage temporal.
3. Enviar imagen, espacio y colección seleccionada a un backend.
4. Procesar generación/edición visual con un modelo de imagen.
5. Guardar consentimiento, historial y métricas de conversión.
6. Conectar CTAs con WhatsApp Business, CRM o distribuidores autorizados.

## Camino a producción

- Integrar CMS para colecciones, fichas técnicas, distribuidores y contenidos sociales.
- Conectar catálogo real con slugs por producto y SEO metadata.
- Agregar WhatsApp Business, CRM y formularios con validación.
- Implementar analytics y eventos de conversión.
- Añadir páginas legales, accesibilidad QA, optimización final de imágenes y pruebas de Lighthouse.

## Deploy en Vercel

No requiere variables de entorno para este prototipo. Importa el repositorio en Vercel y usa:

- Build command: `npm run build`
- Output: Next.js default
