# Implementation Changelog

## Installed dependencies (server)
`bcryptjs`, `jsonwebtoken`, `zod`, `express-rate-limit`, `cookie-parser`. No client dependencies added. Prisma stays at 6.19.2.

## Modified files
- `server/.env` – port 8080→5432; added `NODE_ENV, CORS_ORIGIN, DIRECT_URL, JWT_*`, admin seed vars, delivery vars. Untracked from Git (local file kept). Backup: `server/.backup/env.bak` (git-ignored).
- `server/prisma/schema.prisma` – `directUrl`, enums, 13 models (`employees` unchanged). Backup: `server/.backup/schema.prisma.bak`.
- `server/index.js`, `src/app.js`, `src/prisma.js`, `src/controllers/health.js`, `src/middlewares/error.js`, `package.json`, `package-lock.json`.
- `client/app/page.tsx` (API instead of hardcoded array, loading/error states), `components/providers/StoreContext.tsx` (server cart; same public interface plus cart state), `components/layout/Navbar.tsx` (cart button opens drawer), `MainLayout.tsx` (drawer; bare layout for `/admin`), `Footer.tsx` (Admin link), `next.config.ts` (Supabase image host), `.gitignore`.

## New files
- Server: `src/config.js`, `src/utils/{asyncHandler,httpError,serialize,slug}.js`, `src/middlewares/{auth,validate,notFound,rateLimit}.js`, `src/validators/schemas.js`, `src/services/orderService.js`, `src/routes/{catalog,cart,customers,orders}.js`, `src/routes/admin/{index,auth}.js`, `src/scripts/{seed-admin,seed-demo}.js`, `tests/api.test.js`, `prisma/migrations/*`, `.env.example`, `.gitignore`.
- Client: `lib/api.ts`, `components/cart/CartDrawer.tsx`, `app/admin/page.tsx`, `.env.example`, `.env.local` (git-ignored).
- Docs: `docs/*.md`.

## Behaviour notes / decisions
- Existing UI components and styling were kept; only data sources and the cart button wiring changed.
- `/health` previously queried the nonexistent-by-default `employees` table and never answered on success; now `SELECT 1` with 200/503.
- `server/node_modules` was tracked by Git; it has been removed from the index only (files untouched). Nothing was committed.
- Customer self-service uses a token returned at creation (no OTP infrastructure exists), so existing mobile numbers can't be taken over; guest checkout never overwrites an existing customer's data.
- Product "delete" is a soft delete to preserve order history.
- Online payment gateways, email/SMS confirmation, and real image upload are not implemented (COD only; admin pastes image URLs).

## Not done / blocked
- Applying migrations to the real local DB and seeding it: blocked by invalid DB credentials (see `PROJECT_SETUP_REPORT.md` §5).
- Supabase connection: intentionally not performed.
