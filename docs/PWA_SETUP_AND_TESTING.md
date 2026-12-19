# ZAYNORA PWA – Setup and Testing

## Architecture
The storefront (`client/`, Next.js App Router) is an installable PWA. No PWA library is used; everything is plain Next.js + one hand-written service worker.

| Piece | File |
|---|---|
| Web app manifest | `client/app/manifest.ts` (served at `/manifest.webmanifest`) |
| Metadata / viewport / Apple tags | `client/app/layout.tsx` |
| Service worker | `client/public/sw.js` |
| Offline fallback page | `client/public/offline.html` (self-contained) |
| SW registration, install prompt, update prompt, offline banner | `client/components/pwa/PwaProvider.tsx` |
| Online/offline hook | `client/lib/useOnline.ts` |
| Mobile bottom navigation | `client/components/layout/BottomNav.tsx` |
| Cache/SW headers | `client/next.config.ts` |
| Icons | `client/public/icons/` |

## Manifest
`display: standalone`, `orientation: portrait`, `start_url: /`, `scope: /`, theme/background `#0E1C36` (the existing navy brand colour). Icons: 192, 512 (purpose `any`) and a 512 `maskable` icon.

## Icons
Generated from the emblem of `public/zaynora-logo.png` on the brand navy background:
`icon-192.png`, `icon-512.png`, `maskable-512.png` (emblem kept inside the 80 % safe zone), `apple-touch-icon.png` (180). `app/favicon.ico` is unchanged. To regenerate, crop the emblem (left 415 px of the logo) with `sharp`, centre it on a `#0E1C36` square, and overwrite the files above.

## Service worker behaviour
- Handles **only same-origin GET** requests. The backend API is on another origin (Render), so cart, checkout, order and admin API calls are never intercepted or cached. `/admin*` and `/api*` same-origin paths are also explicitly skipped.
- Page navigations: network first; the last good copy of a visited page is used when offline; otherwise `/offline.html`.
- `/_next/static/*` (hashed JS/CSS/fonts): cache first.
- Icons/logo/images from `public/`: stale-while-revalidate. Pre-cached: offline page, logo, 192/512 icons.
- Cross-origin product images are not cached.
- Registered **in production builds only**, to avoid stale caches during development.

## Offline behaviour
- Visited storefront pages and static assets load offline; unvisited routes show the offline page.
- A red banner appears when the browser reports no connection.
- Checkout is blocked offline: the *Place Order* button is disabled (and the handler re-checks `navigator.onLine`). Orders are never queued.
- Product/cart data is fetched live; when the API is unreachable the existing local fallback catalogue is used (pre-existing behaviour).

## Updating
The browser byte-compares `/sw.js` on every visit (served `no-cache`). A new deploy installs the new worker in the background and the user sees a **Refresh** toast; accepting it sends `SKIP_WAITING` and reloads. Bump `VERSION` in `sw.js` when cache *contents/strategy* change so old caches are purged on activate. Update icons by replacing files in `public/icons/`, and bump `VERSION`.

## Installing
- **Android Chrome:** use the in-app "Install the ZAYNORA app" card (shown after ~5 s, only when the browser fires `beforeinstallprompt`), or menu → *Install app*.
- **Desktop Chrome/Edge:** install icon in the address bar, or the in-app card.
- **iOS Safari:** the in-app card opens instructions: Share → *Add to Home Screen* → *Add*. (iOS has no programmatic install.)
- "Not now" snoozes the card for 14 days. The card is never shown when already running standalone or on `/admin`.

## Testing locally
```
cd client
npm run build && npx next start -p 3100
```
Service workers need a secure context; `http://localhost` qualifies. Then in Chrome DevTools → Application: check *Manifest* (no errors, installability OK), *Service Workers* (activated), *Cache Storage*; tick *Offline* to test the fallback; run Lighthouse. Dev mode (`next dev`) intentionally does not register the worker.

## Production requirements
Serve the site over **HTTPS** (required for service workers and installability, except on localhost). Keep `/sw.js` and `/manifest.webmanifest` un-cached by any CDN, and keep `NEXT_PUBLIC_API_URL` pointing to the HTTPS backend. The backend CORS allow-list must include the production site origin (unchanged requirement).
