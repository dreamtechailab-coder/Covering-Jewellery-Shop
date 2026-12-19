# API Documentation

Base URL: `http://localhost:5000`. All bodies are JSON. Errors: `{ "status":"error", "statusCode":400, "message":"…", "details":[{field,message}] }`. Successes: `{ "data": … }`.

Auth: **admin** = httpOnly cookie `admin_token` (set by login) or `Authorization: Bearer <jwt>`. Cookie-authenticated writes must send `X-Requested-With: fetch`. **customer** = `Authorization: Bearer <token>` returned by `POST /api/customers`. CORS is limited to `CORS_ORIGIN`.

Rate limits: login 5 / 15 min / IP; order endpoints 10 / min / IP (`ORDER_RATE_LIMIT`); all `/api` 300 / min.

## Health
| Method | Path | Notes |
|---|---|---|
| GET | `/` | API banner |
| GET | `/health` | `SELECT 1`; **200** `{status:"ok",database:"up"}` or **503** `{database:"down"}`; 3 s timeout |

## Catalog (public)
| Method | Path | Notes |
|---|---|---|
| GET | `/api/categories` | Active categories with `subcategories[]` |
| GET | `/api/products` | Query: `category`, `subcategory`, `search`, `page`, `limit` (≤100). Active products only. |
| GET | `/api/products/:id` | 404 if inactive/missing |

Product shape: `id (string), name, category, subcategory, subtitle, description, details, price, originalPrice, discount, image, images[], stock, inStock`.

## Cart (public, header `X-Cart-Token`)
| Method | Path | Body |
|---|---|---|
| POST | `/api/cart` | – creates cart, returns `token` |
| GET | `/api/cart` | totals computed from DB prices |
| POST | `/api/cart/items` | `{productId, quantity}` (adds; max 20; stock-checked) |
| PATCH | `/api/cart/items/:productId` | `{quantity}` (0 removes) |
| DELETE | `/api/cart/items/:productId` | |

## Customers
| Method | Path | Auth | Notes |
|---|---|---|---|
| POST | `/api/customers` | – | `{name, mobile, email?}` → `{data, token}`; 409 if mobile exists (no OTP, so access is never granted to existing numbers) |
| GET | `/api/customers/me` | customer | profile + addresses |
| POST | `/api/customers/me/addresses` | customer | address fields below |
| PATCH | `/api/customers/me/addresses/:id` | customer | partial update |

Address: `fullName, mobile, doorNo, street, area, city, state, pincode, latitude?, longitude?, isDefault?`. Mobile: `^[6-9]\d{9}$`. Pincode: 6 digits.

## Orders
| Method | Path | Notes |
|---|---|---|
| POST | `/api/orders` | Guest checkout. `{cartToken \| items[{productId,quantity}], customer{name,mobile,email?}, address{doorNo,street,area,city,state,pincode,latitude?,longitude?}, paymentMethod?, notes?, idempotencyKey?}`. 201 on create; 200 `duplicate:true` when the same `idempotencyKey` is re-sent; 409 on insufficient stock. Clears the cart. |
| POST | `/api/orders/lookup` | `{orderNumber, mobile}` guest tracking |
| POST | `/api/orders/cancel` | `{orderNumber, mobile}`; only PENDING/CONFIRMED; restocks |
| GET | `/api/orders/mine` | customer token; order history |

## Admin (all need admin auth except login)
| Method | Path | Notes |
|---|---|---|
| POST | `/api/admin/login` | `{username,password}` → `{token, admin:{id,username,role}}` + httpOnly cookie (1 day). 401 `Invalid username or password`. Only failed attempts count toward the 5/15 min limit. (Legacy alias: `/api/admin/auth/login`) |
| POST | `/api/admin/logout` | clears cookie |
| GET | `/api/admin/me` | `{admin}`; validates the session and that the admin is active |
| GET | `/api/admin/dashboard` | totals, pending/completed, status summary, 30-day sales, recent orders, low stock |
| GET | `/api/admin/orders` | `status`, `search`, `page`, `limit` |
| GET | `/api/admin/orders/:id` | full detail + customer + history |
| PATCH | `/api/admin/orders/:id/status` | `{status, note?}` – transitions validated |
| PATCH | `/api/admin/orders/:id/payment` | `{status, transactionRef?}` |
| GET | `/api/admin/customers`, `/:id` | |
| GET/POST | `/api/admin/categories` | `{name, description?}` |
| PATCH | `/api/admin/categories/:id` | |
| GET | `/api/admin/products` | includes inactive |
| POST | `/api/admin/products` | `{categoryId,name,price,mrp?,stock,subcategory?,subtitle?,description?,details?,images?[{url}]}` |
| PATCH | `/api/admin/products/:id` | name, category, description, isActive … |
| PATCH | `/api/admin/products/:id/price` | `{price, mrp?}` |
| PATCH | `/api/admin/products/:id/stock` | `{quantity, lowStockThreshold?}` |
| DELETE | `/api/admin/products/:id` | deactivates (soft delete) |
| POST | `/api/admin/products/:id/images` | `{url, altText?, isPrimary?}`; url must be `http(s)://` or `/assets/…`; max 10 |
| DELETE | `/api/admin/products/:id/images/:imageId` | |

There is **no** admin registration endpoint. The admin is created only by the seed (`npx prisma db seed`).
