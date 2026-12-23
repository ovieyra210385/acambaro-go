# Despliegue en Vercel — Acámbaro Go

Este proyecto usa **TanStack Start** (Vite + Nitro). En Vercel, `vite.config.ts` detecta automáticamente la variable `VERCEL` y activa el preset `vercel` de Nitro, generando la carpeta `.vercel/output` (Build Output API v3). Eso permite que las rutas `/legal/*` y la función de servidor `submitForm` funcionen con SSR real sin devolver 404.

## Configuración de Vercel

- **Framework Preset**: `Other` (`"framework": null` en `vercel.json`)
- **Install Command**: `npm install`
- **Build Command**: `npm run build` (ejecuta `scripts/generate-seo.mjs` para generar `public/robots.txt` y `public/sitemap.xml` con las 7 URLs del dominio destino y luego `vite build`)
- **Output Directory**: `.vercel/output`

No se agrega un rewrite genérico a `/index.html` porque bloquearía el SSR de `/legal/*` y los endpoints de funciones de servidor.

## Variables de entorno en Vercel

Configura estas variables en *Project Settings → Environment Variables* (sin subir valores secretos al repositorio):

### Dominio y SEO (recomendadas)
- `SITE_URL`: dominio final del sitio sin diagonal final (ej. `https://acambarogo.com`)
- `VITE_SITE_URL`: mismo valor que `SITE_URL`

### Formularios (Supabase)
Los 4 formularios (`local`, `repartidor`, `conductor`, `contacto`) guardan en la tabla `public.contact_submissions` (migración en `drizzle/migrations/0000_create_acambaro_forms.sql`; proyecto original en `supabase/config.toml`: `axonemaxilmtitkrlwsh`).

- `SUPABASE_URL`: URL del proyecto Supabase (servidor)
- `SUPABASE_SERVICE_ROLE_KEY`: clave service_role (solo servidor, **nunca** con prefijo `VITE_`)
- `SUPABASE_PUBLISHABLE_KEY`: clave anon/publishable (opcional para SSR)
- `SUPABASE_PROJECT_ID`: ID del proyecto Supabase (opcional)
- `VITE_SUPABASE_URL`: URL del proyecto Supabase (frontend)
- `VITE_SUPABASE_PUBLISHABLE_KEY`: clave anon/publishable (frontend)
- `VITE_SUPABASE_PROJECT_ID`: ID del proyecto Supabase (frontend)

> **Importante**: La notificación por correo usa `@lovable.dev/email-js` y `LOVABLE_API_KEY`, que solo funcionan dentro del gateway de Lovable. En Vercel debe reemplazarse por un proveedor propio (por ejemplo, Resend) o por envío/respaldo vía WhatsApp.
