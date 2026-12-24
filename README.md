# Convención Bautista Camagüey (CBCOr)

Portal de la Convención Bautista Camagüey (CBCOr): artículos, predicaciones, eventos, galería multimedia (fotos, vídeos y audios por enlace), buscador y área de autores con revisión.

Repositorio: https://github.com/hectorfv92/convencion-bautista-camaguey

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
- `/buscar` Buscador global (no indexado)
- `/panel` Panel de contenido (artículos publicados y eventos)
- `/autores` Área de autores: Mis artículos, Revisión, Multimedia y Autores (según rol)
- `/sitemap.xml` y `/robots.txt` generados automáticamente para buscadores.
- `/feed.xml` canal RSS 2.0 con los últimos 50 artículos publicados. El `<head>` lo anuncia con `<link rel="alternate" type="application/rss+xml">` para que los lectores RSS lo detecten solos.

## Roles y acceso

- `author`: crea y edita sus artículos; sus artículos quedan en estado `pending` hasta que un revisor los aprueba. No puede publicar por sí mismo.
- `reviewer`: además revisa y aprueba, rechaza o devuelve a borrador artículos pendientes.
- `admin`: además gestiona la lista de autores.

La sesión usa una cookie firmada (HMAC-SHA256) con el secreto `SESSION_SECRET`. No hay secreto de respaldo: si falta `SESSION_SECRET`, la app falla cerrada (no firma ni acepta sesiones y el inicio de sesión responde 503). El correo de acceso se envía con Resend; nunca se devuelve en la respuesta.

### Avisos de nueva publicación

Cuando un artículo pasa a publicado (al aprobarlo o al guardarlo un revisor/admin con estado `published`), se envía un correo de aviso a:

- `ADMIN_EMAIL` / `ADMIN_EMAILS` (administradores)
- `NOTIFY_EMAIL` (correos extra, separados por coma)
- Todos los autores con rol `reviewer` o `admin`
- El autor del artículo

Requiere `RESEND_API_KEY`. Si el correo falla, la publicación no se bloquea. No se envuelve el artículo en la notificación: solo el resumen y el enlace.

Si no se define `ADMIN_EMAIL`, el primer correo que inicia sesión cuando aún no hay autores queda como administrador. En producción conviene definir `ADMIN_EMAIL` y `SESSION_SECRET`.

## Base de datos (Cloudflare D1)

1. Inicia sesión en Cloudflare y crea la base de datos:

```sh
npx wrangler login
npx wrangler d1 create distrito-bautista-db
```

2. Copia el `database_id` que devuelve el comando y pégalo en `wrangler.jsonc` (reemplaza `REEMPLAZA_CON_EL_ID_DE_TU_BASE_DE_DATOS`).

3. Aplica las migraciones (`migrations/0001_initial.sql` y `migrations/0002_security.sql`):

```sh
npm run db:migrate:remote
```

Al primer acceso, la aplicación carga los datos de ejemplo si las tablas están vacías. Las migraciones están en `migrations/` y el esquema también se asegura automáticamente desde `lib/data.ts`.

## Variables y secretos

```sh
npx wrangler secret put SESSION_SECRET     # cadena aleatoria larga; firma la cookie de sesión
npx wrangler secret put RESEND_API_KEY     # clave de https://resend.com
npx wrangler secret put EMAIL_FROM         # remitente verificado, p. ej. "CBCOr <info@tu-dominio.org>"
npx wrangler secret put ADMIN_EMAIL        # correos administradores separados por coma
npx wrangler secret put NOTIFY_EMAIL       # correos extra que reciben avisos de nueva publicación (opcional)
```

En `wrangler.jsonc` (`vars`) define la URL pública del sitio para los buscadores:

```json
"vars": { "NEXT_PUBLIC_SITE_URL": "https://tu-dominio.org" }
```

Sin `RESEND_API_KEY` el área de autores no puede iniciar sesión (el código no se muestra en pantalla).

Para portadas subidas como archivo (opcional): crea el bucket con `npx wrangler r2 bucket create distrito-bautista-files` y descomenta el bloque `r2_buckets` en `wrangler.jsonc`. Sin R2, usa un enlace de imagen como portada.

## Despliegue en Cloudflare Workers (plan gratis)

```sh
npm install
npm run cf:build
npm run cf:deploy
```

La configuración está en `wrangler.jsonc` y `open-next.config.ts`. El Worker se llama `distrito-bautista-camaguey`.

## Seguridad

- Cabeceras HTTP en `next.config.ts`: Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, HSTS.
- Consultas SQL siempre con parámetros enlazados (sin concatenar datos del usuario).
- Validación de URLs (solo `http(s)://` o rutas `/...`), fechas y longitudes en todas las APIs.
- Protección CSRF: las peticiones que modifican datos deben venir del mismo origen; la cookie de sesión es `httpOnly` y `SameSite=Lax`.
- Códigos de acceso: vencen en 15 minutos, máximo 5 intentos, espera de 45 segundos entre envíos.
- Solo los artículos publicados se muestran al público y en el sitemap.

## Desarrollo local

```sh
npm install
npm run dev
```

Abre `http://localhost:3000`.
