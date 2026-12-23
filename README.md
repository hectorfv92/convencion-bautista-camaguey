# Tengo Fotos

Portal de noticias y galería de fotos de las actividades de las iglesias bautistas.

Sitio de vista previa: https://tengo-fotos-tgayp7-preview.freebuff.site

## Qué incluye

- **Inicio**: portada con actividad destacada, estadísticas y últimas noticias.
- **Galería** (`/galeria`): mosaico de fotos con filtro por categoría (Culto, Jóvenes, Comunidad, Bautismos, Música).
- **Actividad** (`/actividades/[id]`): nota completa con galería de fotos.
- **Publicar** (`/publicar`): cualquier miembro con sesión iniciada puede subir una actividad con hasta 12 fotos.

## Tecnología

- Next.js 16.4.1 (App Router) + React 19 + Tailwind CSS 4.
- Cloudflare Workers (Sites): D1 para datos, R2 para las fotos.
- Inicio de sesión con Freebuff (`@freebuff/auth`).
- Estilo oscuro tipo galería, en español.

> Nota: `next` está fijado en 16.4.1 porque OpenNext 1.20.12 falla con Next 16.5.

## Fotos de ejemplo

Las cinco fotos de ejemplo (AVIF, 720 px) viven en `public/fotos/` del proyecto en
Freebuff y se sirven desde el sitio desplegado. En este repositorio los datos de ejemplo
apuntan a esas URLs públicas. Para usar fotos propias, publícalas desde `/publicar`:
se guardan en R2 y se sirven por `/api/photos/[id]`.

## Desarrollo local

```sh
npm install
npx wrangler dev --config freebuff.wrangler.jsonc --port 8787
```

Abre `http://localhost:8787` para probar la app completa con D1 y R2 locales.

Las variables públicas están en `.env.local` (desarrollo) y `.env.example`.
En producción las inyecta la plataforma de Sites.

## Estructura

```
app/
  page.tsx                  Inicio
  galeria/page.tsx          Galería con filtros
  actividades/[id]/page.tsx Detalle de actividad
  publicar/                 Formulario de publicación (requiere sesión)
  api/activities/           POST para crear actividad + subir fotos a R2
  api/photos/[id]/          Sirve las fotos guardadas en R2
  auth/freebuff/            Rutas de inicio de sesión
lib/
  data.ts                   Esquema D1, datos de ejemplo y consultas
  freebuff.ts               Configuración de autenticación
  format.ts                 Formato de fechas en español
components/
  ActivityCard.tsx          Tarjeta de actividad
public/fotos/               Fotos de ejemplo (en el proyecto de Freebuff)
```

## Datos

Al primer acceso se crean las tablas `activities` y `photos` en D1 y se cargan cinco
actividades de ejemplo. Las fotos nuevas se guardan en R2 y se sirven por `/api/photos/[id]`.
