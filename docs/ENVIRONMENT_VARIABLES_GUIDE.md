# Environment Variables

Never commit real values. `server/.env` and `client/.env.local` are git-ignored; commit only the `.env.example` files.

## server/.env
| Variable | Required | Description |
|---|---|---|
| `NODE_ENV` | no | `development` (default) / `production`. Production: quiet Prisma logs, generic 500 messages, `Secure; SameSite=None` cookies, `trust proxy`. |
| `PORT` | no | Default 5000. |
| `CORS_ORIGIN` | yes | Comma-separated allowed frontend origins, e.g. `http://localhost:3000` or your Vercel URL. |
| `DATABASE_URL` | yes | Runtime connection. Local: `postgresql://postgres:PASSWORD@localhost:5432/Covering_shop`. Supabase: transaction pooler (see Supabase guide). |
| `DIRECT_URL` | yes | Used by `prisma migrate`. Locally identical to `DATABASE_URL`. Supabase: direct/session connection. |
| `JWT_SECRET` | yes | ≥ 32 random chars. The server refuses to start without it. Generate: `node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"` |
| `JWT_EXPIRES_IN` | no | Default `8h`. |
| `ADMIN_USERNAME`, `ADMIN_PASSWORD` | for seeding | Read only by `npx prisma db seed` / `npm run seed:admin` (password ≥ 8 chars). Re-running syncs the single admin to these values. **Use a strong, unique password before going to production.** |
| `CLIENT_URL` | no | Fallback for `CORS_ORIGIN` (same value locally). |
| `DELIVERY_CHARGE` | no | INR, default 50. |
| `FREE_DELIVERY_ABOVE` | no | INR threshold, default 1000. |
| `ORDER_RATE_LIMIT` | no | Orders per minute per IP, default 10. |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SUPABASE_STORAGE_BUCKET` | future | Backend-only. **Never** put these in the client. |

## client/.env.local
| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Public URL of the backend (default `http://localhost:5000`). Everything `NEXT_PUBLIC_*` is visible to browsers – no secrets here. |

## Hosting
Set the same variables in the host's dashboard (Render/Railway/Vercel). Do not upload `.env` files.
