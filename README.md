# Distrito Bautista Camagüey (CBCor)

Portal del Distrito Bautista Camagüey: artículos, predicaciones, eventos, galería multimedia (fotos, vídeos y audios por enlace), buscador y área de autores con revisión.

## Tecnología

- Next.js 16 (App Router) + React 19 + Tailwind CSS 4.
- Cloudflare Workers con `@opennextjs/cloudflare`.
- Base de datos: **Cloudflare D1** (SQLite gestionado) con el binding `DB`.
- Almacenamiento opcional en Cloudflare R2 para portadas subidas (binding `FILES`).
- Correo real para códigos de autor con Resend.

## Secciones

- `/` Inicio
- `/nosotros` Nosotros
- `/articulos` y `/articulos/[id]` Artículos (solo publicados)
- `/predicaciones` y `/predicaciones/[id]` Predicaciones
- `/eventos` Eventos
- `/galeria` Galería multimedia con filtros y vista previa
- `/buscar` Buscador global
- `/panel` Panel de contenido (artículos publicados y eventos)
- `/autores` Área de autores: Mis artículos, Revisión, Multimedia y Autores (según rol)

## Roles

- `author`: crea y edita sus artículos; sus artículos quedan en estado `pending` hasta que un revisor los aprueba.
- `reviewer`: además revisa y aprueba, rechaza o devuelve a borrador artículos pendientes.
- `admin`: además gestiona la lista de autores.

El primer correo que inicia sesión (o los correos en `ADMIN_EMAIL`) queda como administrador.

## Base de datos (Cloudflare D1)

1. Inicia sesión en Cloudflare y crea la base de datos:

```sh
npx wrangler login
npx wrangler d1 create distrito-bautista-db
```

2. Copia el `database_id` que devuelve el comando y pégalo en `wrangler.jsonc` (reemplaza `REEMPLAZA_CON_EL_ID_DE_TU_BASE_DE_DATOS`).

3. Aplica el esquema (tablas `articles`, `sermons`, `events`, `media`, `authors`, `author_codes`, `clients`):

```sh
npm run db:migrate:remote
```

Al primer acceso, la aplicación carga los datos de ejemplo si las tablas están vacías. El esquema está en `migrations/0001_initial.sql` y también se asegura automáticamente desde `lib/data.ts`.

## Variables y secretos

```sh
npx wrangler secret put RESEND_API_KEY   # clave de https://resend.com
npx wrangler secret put EMAIL_FROM       # remitente verificado, p. ej. "Distrito Bautista <info@tu-dominio.org>"
npx wrangler secret put ADMIN_EMAIL      # correos administradores separados por coma
```

Sin `RESEND_API_KEY`, el código de acceso se devuelve en la respuesta para pruebas.

Para portadas subidas como archivo (opcional): crea el bucket con `npx wrangler r2 bucket create distrito-bautista-files` y descomenta el bloque `r2_buckets` en `wrangler.jsonc`. Sin R2, usa un enlace de imagen como portada.

## Despliegue en Cloudflare Workers (plan gratis)

```sh
npm install
npm run cf:build
npm run cf:deploy
```

La configuración está en `wrangler.jsonc` y `open-next.config.ts`. El Worker se llama `distrito-bautista-camaguey`.

## Desarrollo local

```sh
npm install
npm run dev
```

Abre `http://localhost:3000`.
