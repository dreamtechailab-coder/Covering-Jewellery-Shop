# Project Setup Report

Date: 2026-12-19 · Branch: `imran-development`

## 1. Existing setup (before this work)
- `client/` Next.js 16.1.6, React 19, Tailwind 4, TypeScript. Hardcoded product array, in-memory cart, no API calls.
- `server/` Express 5, Prisma 6.19.2, Node 24. Only `/` and `/health`; placeholder `employees` model.
- Local PostgreSQL 18 service running on **5432**. `DATABASE_URL` pointed at **8080** (wrong).
- `server/.env` and all of `server/node_modules` were tracked by Git.

## 2. What was done
| Area | Result |
|---|---|
| DB port | `.env` fixed 8080 → 5432 |
| DB credentials | **BLOCKED** – PostgreSQL rejects the password stored in `server/.env` (see §5) |
| Prisma | Schema extended (13 e-commerce models, 3 enums), `directUrl` added, migrations created, client generated |
| Backend | Config module, CORS allow-list, JSON parsing, validation (zod), 404 + central error handler, rate limits, `/health` with `SELECT 1` (200/503, 3 s timeout) |
| Auth | Single admin, bcrypt (cost 12), JWT in httpOnly cookie, login rate limit, no registration endpoint, seed script |
| APIs | Catalog, cart, customers, checkout/orders, admin products/orders/customers/dashboard |
| Frontend | Products from API, server cart + drawer, checkout, confirmation, `/admin` (login, dashboard, orders, products) |
| Git security | `server/.env` and `server/node_modules` untracked (local files kept), `.gitignore` + `.env.example` added |
| Supabase | Not switched. Guide written, schema/`directUrl` ready |

## 3. Test results (all run against a throw-away PostgreSQL cluster on port 5440, NOT your real database)
- `prisma validate`, `prisma generate`: pass.
- `prisma migrate deploy` on an empty DB (both migrations), `migrate status`: up to date.
- Backend integration tests `server/tests/api.test.js`: **17/17 pass** (health, 404, catalog filter/search, auth guard, cart totals, validation, DB-priced orders, stock decrement, idempotent duplicate submit, insufficient stock, concurrent orders without overselling, order lookup, admin login/logout, rate limit, status workflow, cancel + restock, COD paid on delivery, product CRUD/images, customer self-service).
- Frontend: `tsc --noEmit` clean, `eslint` clean, `next build` passes.
- Real-browser end-to-end (headless Chrome): browse → add to cart → qty change → empty-form validation → place order → confirmation → cart reset; admin bad login rejected, login, dashboard, session survives reload, order visible, status changed via UI, product list, logout. Passed.
- **Not tested:** anything against your real `Covering_shop` database (credentials rejected), and Supabase.

## 4. Local run commands
```
# server (http://localhost:5000)
cd server && npm install && npm run dev
# client (http://localhost:3000)
cd client && npm install && npm run dev
# tests (needs a running server on a TEST database)
cd server && npm test
```

## 5. Remaining manual tasks (in order)
1. **Fix the database password.** PostgreSQL says authentication failed for user `postgres`. Edit `DATABASE_URL` and `DIRECT_URL` in `server/.env` with the correct password (URL-encode special characters).
2. Make sure the database exists: `createdb -U postgres Covering_shop` (I did not create it).
3. Check whether the `employees` table exists in it:
   - **exists** → `npx prisma migrate resolve --applied 20260101000000_baseline_employees`
   - **does not exist** → skip this step (the baseline migration will create it).
4. `npx prisma migrate deploy` (additive only – no DROP statements; review `server/prisma/migrations/*/migration.sql` first).
5. `npm run seed:admin` (uses `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `server/.env`; a random password was generated there – change it) and optionally `npm run seed:demo` (the 5 prototype products).
6. **Rotate the database password.** The old `.env` (with a real-looking password) was committed in `af92223`; treat it as exposed. History was not rewritten.
7. Optionally remove the `Admin` link from the footer if you prefer a hidden URL.

## 6. Deployment notes
- Frontend → Vercel: set `NEXT_PUBLIC_API_URL` to the public backend URL.
- Backend → any Node host (Render/Railway/Fly): set all variables from `ENVIRONMENT_VARIABLES_GUIDE.md`, `NODE_ENV=production`, `CORS_ORIGIN=<vercel url>`. Build/start: `npm ci && npx prisma migrate deploy`, `npm start`.
- Production cookies use `SameSite=None; Secure` (HTTPS required on both sides).
- Payments: only Cash on Delivery is wired. Online payment needs a gateway integration (not part of this work).

## Update – real database set up (2026-12-19, later)
- Database `Covering_shop` created on local PostgreSQL 18 (`enkay_local` and `postgres` untouched). `server/.env` now has valid `DATABASE_URL`/`DIRECT_URL` (password URL-encoded), `CLIENT_URL`, `CORS_ORIGIN`, `JWT_SECRET`.
- All 3 migrations applied to `Covering_shop`; `migrate status` up to date. Seeded: 1 admin (`Administrator`, bcrypt hash) and the 5 demo products.
- Admin login is now username-based (`/api/admin/login|me|logout`); storefront login modal -> `/admin/dashboard` (protected layout with navbar, sidebar, Dashboard/Products/Categories/Orders/Offers).
- Verified in real Chrome against the real DB: bad/empty credentials rejected, login, dashboard KPIs (5 products, 4 categories), session survives reload, route protection, sidebar navigation, mobile sidebar, logout. Backend suite 17/17 on the throw-away DB.
- Still open: rotate the old DB password committed in `af92223` (the password in `.env` is now a different one, but history was not rewritten); choose a stronger admin password before deployment.
