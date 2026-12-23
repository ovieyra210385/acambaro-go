# Despliegue en Vercel — Acámbaro Go

Este proyecto usa **TanStack Start** (Vite + Nitro). En Vercel, `vite.config.ts` detecta automáticamente la variable `VERCEL` y activa el preset `vercel` de Nitro, generando la carpeta `.vercel/output` (Build Output API v3). Así las rutas `/legal/*` y la función de servidor `submitForm` funcionan con SSR real sin devolver 404.

## Configuración de Vercel

- **Framework Preset**: `Other` (`"framework": null` en `vercel.json`)
- **Install Command**: `npm install`
- **Build Command**: `npm run build` (ejecuta `scripts/generate-seo.mjs` para generar `public/robots.txt` y `public/sitemap.xml` con las 7 URLs del dominio destino y luego `vite build`)
- **Output Directory**: `.vercel/output`

No se agrega un rewrite genérico a `/index.html` porque bloquearía el SSR de `/legal/*` y los endpoints de funciones de servidor.

## Variables de entorno en Vercel

Configura estas variables en *Project Settings → Environment Variables* (sin subir valores secretos al repositorio):

### Dominio, SEO y App
- `SITE_URL`: dominio final del sitio sin diagonal final (ej. `https://acambarogo.com`)
- `VITE_SITE_URL`: mismo valor que `SITE_URL`
- `VITE_APP_URL`: URL pública de la app web (ej. `https://acambaro-2-go.lovable.app` o el dominio propio cuando se migre)

### Supabase propio (formularios)
Los 4 formularios (`local`, `repartidor`, `conductor`, `contacto`) guardan en la tabla `public.contact_submissions` (migración en `drizzle/migrations/0000_create_acambaro_forms.sql`).

- `SUPABASE_URL`: URL del proyecto Supabase (servidor)
- `SUPABASE_SERVICE_ROLE_KEY`: clave `service_role` (**solo servidor, nunca con prefijo `VITE_`**)
- `SUPABASE_PUBLISHABLE_KEY`: clave anon/publishable (opcional para SSR)
- `SUPABASE_PROJECT_ID`: ID del proyecto Supabase (opcional)
- `VITE_SUPABASE_URL`: URL del proyecto Supabase (frontend)
- `VITE_SUPABASE_PUBLISHABLE_KEY`: clave anon/publishable (frontend)
- `VITE_SUPABASE_PROJECT_ID`: ID del proyecto Supabase (frontend)

### Resend (notificaciones por correo)
- `RESEND_API_KEY`: clave API de Resend (**solo servidor**)
- `RESEND_FROM_EMAIL`: remitente verificado en Resend (ej. `Acámbaro Go <notificaciones@tudominio.com>`; por defecto `Acámbaro Go <onboarding@resend.dev>`)
- `NOTIFICATION_EMAIL`: correo destino de las notificaciones (por defecto `proteusdigital@yandex.com`)

### Migraciones (opcional, solo local/CI)
- `DATABASE_URL`: cadena de conexión Postgres usada por `drizzle.config.ts`
