# HuellaViva — Sistema de Ventas de Mascotas y Pet Shop

Aplicación web full-stack para venta/adopción responsable de ejemplares con ficha sanitaria y tienda *Pet Shop* con variantes, venta a granel, kits de bienvenida, punto de venta (POS) y panel administrativo.

## Stack 100% Gratuito
- **Frontend & API:** Next.js (App Router), TypeScript estricto, Tailwind CSS
- **Base de Datos:** Neon PostgreSQL Serverless + Drizzle ORM (`src/db/schema.ts`)
- **Autenticación & Seguridad:** Sesiones firmadas HMAC (`HttpOnly`/`SameSite`/`Secure`), `bcryptjs`, validación con `zod`, cabeceras HTTP endurecidas (CSP, HSTS, X-Frame-Options), validación de *magic bytes* para carga de imágenes y *rate limiting*.
- **i18n y Tema:** Español / Inglés + Modo Claro / Oscuro persistente.
- **CI/CD & Despliegue:** GitHub Actions + Vercel.

## Comandos
```bash
npm install
npm run dev
npm run type-check
npm test
npm run build
```

## Variables de entorno (`.env.example`)
Copia `.env.example` a `.env.local` y configura tu URL de **Neon PostgreSQL** (`DATABASE_URL` y `DIRECT_URL`) y `AUTH_SECRET`.

> Cuando `DATABASE_URL` no está definida, la aplicación opera con datos de demostración en memoria para facilitar previsualizaciones inmediatas.

## Credenciales Demo
- **Admin:** `admin@huellaviva.com` / `Admin123!`
- **Veterinario:** `vet@huellaviva.com` / `Vet12345!`
- **Cajero:** `caja@huellaviva.com` / `Caja123!`
