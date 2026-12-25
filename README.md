# Convención Bautista Camagüey (CBCOr)

Portal de la Convención Bautista Camagüey (CBCOr): artículos, predicaciones, eventos, galería multimedia (fotos, vídeos y audios por enlace), buscador y área de autores con revisión.

Repositorio: https://github.com/hectorfv92/convencion-bautista-camaguey

## Tecnología

- Next.js 16 (App Router) + React 19 + Tailwind CSS 4.
- Cloudflare Workers con `@opennextjs/cloudflare`.
- Base de datos: **Cloudflare D1** (SQLite gestionado) con el binding `DB`.
- Almacenamiento opcional en Cloudflare R2 para portadas subidas (binding `FILES`).
- Correo real para códigos de autor y avisos con Resend o proveedores alternativos (Brevo, MailerSend, SendGrid, SMTP2GO, Postmark). El área de autores también permite iniciar sesión con Google (OAuth 2.0).
- Hosting del sitio en Freebuff Sites (Cloudflare Workers + D1); también se puede desplegar en Cloudflare con Wrangler.

## Secciones

- `/` Inicio
- `/nosotros` Nosotros
- `/articulos` y `/articulos/[id]` Artículos (solo publicados)
- `/predicaciones` y `/predicaciones/[id]` Predicaciones
- `/eventos` Eventos
- `/galeria` Galería multimedia con filtros y vista previa
- `/buscar` Buscador global (no indexado)
- `/panel` Panel de contenido (artículos publicados y eventos)
- `/panel/ajustes` Ajustes del sitio (solo administradores): contacto, textos del sitio, eventos y predicaciones
- `/autores` Área de autores: Mis artículos, Revisión, Multimedia y Autores (según rol)
- `/sitemap.xml` y `/robots.txt` generados automáticamente para buscadores.
- `/feed.xml` canal RSS 2.0 con los últimos 50 artículos publicados. El `<head>` lo anuncia con `<link rel="alternate" type="application/rss+xml">` para que los lectores RSS lo detecten solos.

## Roles y acceso

- `author`: crea y edita sus artículos; sus artículos quedan en estado `pending` hasta que un revisor los aprueba. No puede publicar por sí mismo.
- `reviewer`: además revisa y aprueba, rechaza o devuelve a borrador artículos pendientes.
- `admin`: además gestiona la lista de autores.

La sesión usa una cookie firmada (HMAC-SHA256) con el secreto `SESSION_SECRET`. No hay secreto de respaldo: si falta `SESSION_SECRET`, la app falla cerrada (no firma ni acepta sesiones y el inicio de sesión responde 503 sin gastar el código). El acceso al área de autores admite dos formas: un código de 6 dígitos enviado por correo (si hay proveedor configurado) o **Iniciar sesión con Google** (OAuth 2.0). Ambas crean la misma sesión. El código de acceso nunca se devuelve en la respuesta.

### Inicio de sesión con Google

1. Entra en [Google Cloud Console → Credentials](https://console.cloud.google.com/apis/credentials) y crea un **ID de cliente OAuth 2.0** de tipo «Aplicación web» (si es la primera vez, configura la pantalla de consentimiento OAuth).
2. En **URI de redirección autorizados** agrega `https://tu-dominio.org/api/autores/google/callback` (y la URL de preview si la usas, p. ej. `https://tu-sitio-preview.freebuff.site/api/autores/google/callback`).
3. Guarda `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET` como secretos (en Freebuff Sites: Sites → Secrets; con Wrangler: `npx wrangler secret put ...`).

Solo pueden entrar con Google los correos registrados como autores o en `ADMIN_EMAIL`. El botón «Iniciar sesión con Google» aparece siempre en `/autores`; el formulario de código por correo se muestra además cuando hay un proveedor de correo configurado.

### Cuentas locales (sin Google)

El sitio incluye la cuenta local de administrador `admim` (identificador interno `admim@local.cbcor`). No usa Google ni correo: se entra en `/autores` con usuario y contraseña.

- **Contraseña inicial de `admim`: `111000`.** Se recomienda cambiarla al entrar en la pestaña **Cuenta**. La contraseña no se guarda en texto plano: la base de datos solo guarda un hash PBKDF2-SHA256 (100 000 iteraciones, sal aleatoria por contraseña).
- Un administrador puede crear más cuentas sin Google en `/autores` → pestaña **Autores** → «Usuario y contraseña (sin Google)». El usuario se guarda como `<usuario>@local.cbcor`.
- Las contraseñas nuevas deben tener al menos 8 caracteres e incluir una letra y un número. La contraseña se guarda cifrada (PBKDF2-SHA256).
- Cada persona puede cambiar su contraseña en la pestaña **Cuenta**.
- La cuenta `admim` siempre tiene rol `admin`, se crea sola en la base de datos y no se puede quitar. El sistema impide quitar al último administrador.
- El acceso tiene límite de intentos fallidos por conexión (8 cada 10 minutos).
- La antigua variable `LOCAL_ADMIN_PASSWORD` ya no se usa.

### Ajustes del sitio y contenido editable

Un administrador puede entrar en `/panel/ajustes` (con su sesión iniciada) para cambiar:

- Datos de contacto: correo, teléfono, ubicación, horario y redes sociales. Se usan en el pie, en la página de inicio, en eventos y en los datos estructurados.
- Textos de inicio, nosotros y pie de página.
- Eventos y predicaciones de ejemplo (crear, editar y eliminar).

Los ajustes se guardan en la tabla `site_settings` de D1 (`migrations/0003_settings.sql`); si no hay cambios guardados se usan los valores de ejemplo.

### Avisos de nueva publicación

Cuando un artículo pasa a publicado (al aprobarlo o al guardarlo un revisor/admin con estado `published`), se envía un correo de aviso a:

- `ADMIN_EMAIL` / `ADMIN_EMAILS` (administradores)
- `NOTIFY_EMAIL` (correos extra, separados por coma)
- Todos los autores con rol `reviewer` o `admin`
- El autor del artículo

Requiere un proveedor de correo configurado (ver «Correo»). Si el correo falla, la publicación no se bloquea. No se envuelve el artículo en la notificación: solo el resumen y el enlace.

La cuenta local `admim` siempre está registrada como administradora. En producción conviene definir `ADMIN_EMAIL` y `SESSION_SECRET`.

## Base de datos (Cloudflare D1)

1. Inicia sesión en Cloudflare y crea la base de datos:

```sh
npx wrangler login
npx wrangler d1 create distrito-bautista-db
```

2. Copia el `database_id` que devuelve el comando y pégalo en `wrangler.jsonc` (reemplaza `REEMPLAZA_CON_EL_ID_DE_TU_BASE_DE_DATOS`).

3. Aplica las migraciones (`migrations/0001_initial.sql`, `0002_security.sql`, `0003_settings.sql` y `0004_local_accounts.sql`):

```sh
npm run db:migrate:remote
```

Al primer acceso, la aplicación carga los datos de ejemplo si las tablas están vacías. Las migraciones están en `migrations/` y el esquema también se asegura automáticamente desde `lib/data.ts`.

## Variables y secretos

```sh
npx wrangler secret put SESSION_SECRET     # cadena aleatoria larga; firma la cookie de sesión
npx wrangler secret put GOOGLE_CLIENT_ID    # ID de cliente OAuth 2.0 de Google
npx wrangler secret put GOOGLE_CLIENT_SECRET # secreto del cliente OAuth 2.0 de Google
npx wrangler secret put EMAIL_FROM         # remitente verificado, p. ej. "CBCOr <info@tu-dominio.org>"
npx wrangler secret put ADMIN_EMAIL        # correos administradores separados por coma
npx wrangler secret put NOTIFY_EMAIL       # correos extra que reciben avisos de nueva publicación (opcional)
```

### Correo

El envío de correo funciona con cualquiera de estos proveedores. Solo hay que configurar **una** clave como secreto del Worker (en Freebuff Sites: Sites → Secrets; con Wrangler: `npx wrangler secret put ...`):

| Proveedor | Variable |
| --- | --- |
| Resend | `RESEND_API_KEY` |
| Brevo | `BREVO_API_KEY` |
| MailerSend | `MAILERSEND_API_KEY` |
| SendGrid | `SENDGRID_API_KEY` |
| SMTP2GO | `SMTP2GO_API_KEY` |
| Postmark | `POSTMARK_SERVER_TOKEN` |

Se usa el primero que esté configurado, en ese orden. `EMAIL_FROM` debe ser un remitente verificado en el proveedor (Resend permite `onboarding@resend.dev` para pruebas; Brevo permite verificar un solo correo sin dominio propio). En `/panel/ajustes`, sección «Correo», un administrador ve qué proveedor está activo y puede enviar un correo de prueba.

Sin ninguna clave de correo, el área de autores se inicia con «Iniciar sesión con Google». El panel muestra el proveedor de correo activo (si lo hay).

En `wrangler.jsonc` (`vars`) define la URL pública del sitio para los buscadores:

```json
"vars": { "NEXT_PUBLIC_SITE_URL": "https://tu-dominio.org" }
```

Para portadas subidas como archivo (opcional): crea el bucket con `npx wrangler r2 bucket create distrito-bautista-files` y descomenta el bloque `r2_buckets` en `wrangler.jsonc`. Sin R2, usa un enlace de imagen como portada.

## Despliegue

### Freebuff Sites (recomendado)

El sitio usa la configuración de Freebuff Sites (`freebuff.wrangler.jsonc` y `freebuff-site.json`) con D1 y R2 gestionados. La tabla `site_settings` (`migrations/0003_settings.sql`) se crea sola al primer uso, igual que el resto del esquema (`lib/data.ts`).

Los secretos (`SESSION_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `ADMIN_EMAIL`, la clave de correo y `EMAIL_FROM`) se configuran en Sites → Secrets.

### Cloudflare Workers propio (plan gratis)

```sh
npm install
npm run cf:build
npm run cf:deploy
```

La configuración está en `wrangler.jsonc` y `open-next.config.ts`. El Worker se llama `distrito-bautista-camaguey`.

## Banner fijo de las iglesias

Todas las páginas muestran arriba un banner fijo con las tres iglesias principales: 1ra de Céspedes, 1ra de Camagüey y 1ra de Vertientes. Las imágenes son ilustraciones SVG dibujadas a código (`components/ChurchArt.tsx`) a partir de datos investigados de cada iglesia: el templo de madera con dos torres de Céspedes, la fachada de piedra de la I Iglesia Bautista de Camagüey (General Gómez #451, dedicada en 1904) y el templo bautista de Vertientes.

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
