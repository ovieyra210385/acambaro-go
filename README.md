# Acámbaro Go

Sitio informativo y de registro de **Acámbaro Go** — pedidos a locales, comida a domicilio y mandados en Acámbaro, Guanajuato, México. Operado por **Proteus Digital Media**.

Construido con **TanStack Start** (React 19, Vite, Tailwind CSS v4, Nitro), **Supabase** para almacenar formularios y **Resend** para notificaciones por correo electrónico.

## Desarrollo local

Requisitos: Node.js 22+ y npm.

```sh
npm install
cp .env.example .env
npm run dev
```

El servidor de desarrollo se levanta en `http://localhost:3000`.

### Scripts disponibles

- `npm run dev` — servidor de desarrollo en puerto `3000` (`0.0.0.0`)
- `npm run build` — genera `public/robots.txt` y `public/sitemap.xml` (`scripts/generate-seo.mjs`) y compila la aplicación con Vite + Nitro
- `npm run start` — ejecuta el build de Node.js (`.output/server/index.mjs`)
- `npm run seo` — regenera únicamente `public/robots.txt` y `public/sitemap.xml`
- `npm test` — ejecuta las pruebas con Vitest
- `npm run lint` — ejecuta ESLint

## Formularios y base de datos

Los 4 formularios públicos (afiliación de locales, repartidores, conductores de moto-taxi y contacto) validan con Zod (`src/lib/forms.ts`) y envían a la función de servidor `submitForm` (`src/lib/forms.functions.ts`):

1. **Base de datos (Supabase propio):** inserta en la tabla `public.contact_submissions` (migración SQL en `drizzle/migrations/0000_create_acambaro_forms.sql`, RLS activo, acceso solo para `service_role`).
2. **Notificación por correo (Resend):** envía el resumen a `NOTIFICATION_EMAIL` (por defecto `proteusdigital@yandex.com`) desde `RESEND_FROM_EMAIL`.
3. **Respaldo por WhatsApp:** si falla el guardado o faltan credenciales, el modal ofrece enviar exactamente la misma solicitud por WhatsApp.

## Despliegue en Vercel

1. Importa el repositorio en Vercel.
2. `vercel.json` y `vite.config.ts` ya configuran el build automáticamente:
   - **Framework Preset:** `Other`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `.vercel/output` (Nitro usa el preset `vercel` automáticamente cuando detecta `VERCEL`, lo que permite SSR real en `/legal/*` y funciones de servidor sin 404).
3. Captura las variables de entorno listadas en `.env.example` desde *Project Settings → Environment Variables* (nunca subas secretos al repositorio).

Consulta `VERCEL_DEPLOY.md` para la lista detallada de variables de entorno.
