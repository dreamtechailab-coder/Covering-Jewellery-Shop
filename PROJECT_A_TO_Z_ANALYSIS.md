# Covering Jewellery Shop — A-to-Z Project Analysis

---

## 1. Executive Summary

The **Covering Jewellery Shop** (brand name: *MA Covering Jewelry Shop*) is an emerging e-commerce application tailored specifically for the Indian imitation / one-gram gold jewellery market.

### Current State:
* **Frontend**: Built with **Next.js 16.1.6 (App Router)**, **React 19.2.3**, and **Tailwind CSS v4**. It features a modern, luxury-gold aesthetic (`#0B1120` Midnight Navy, `#E1B15B`/`#CCAC55` Warm Gold, `#FAF3E0` Cream). The UI showcases an interactive single-page catalog with hardcoded mock products, dynamic sidebar category filtering triggers, an elaborate product detail modal overlay with image galleries, trust badges, quantity/size selectors, and an owner spotlight section.
* **Backend**: An **Express.js v5.2.1** REST API running in Node.js with **Prisma ORM 6.4.1** connected to a PostgreSQL database. Currently, it has only initialized a `/health` probe and an example legacy `employees` schema table.
* **E-Commerce Reality**: The project is currently in the **Early MVP / Frontend Prototype Phase**. The core product browsing UI is responsive and designed, but **no real database-driven product models, real user/admin authentication, shopping cart state management, checkout flows, order processing, or payment gateways** have been connected yet.

---

## 2. Actual Folder Structure

```text
D:\Covering-Jewellery-Shop
│
├── client/                               # Next.js 16 App Router Frontend
│   ├── .next/                            # Build output directory
│   ├── app/                              # Next.js App Router root
│   │   ├── favicon.ico                   # App icon
│   │   ├── globals.css                   # Global styles & Tailwind v4 theme
│   │   ├── layout.tsx                    # Root Next.js layout wrapping with MainLayout
│   │   └── page.tsx                      # Homepage with Hero, Offers Grid, & Product Details
│   ├── components/                       # UI Component Library
│   │   ├── home/
│   │   │   └── AboutOwner.tsx            # Shop owner story & bio section
│   │   ├── layout/
│   │   │   ├── AdminLogin.tsx            # Modal popup for Admin credential entry (UI only)
│   │   │   ├── Footer.tsx                # Comprehensive footer with contact & shop links
│   │   │   ├── MainLayout.tsx            # Shell layout with desktop sidebar & mobile menu
│   │   │   ├── Navbar.tsx                # Top navigation header with search and cart icon
│   │   │   └── Sidebar.tsx               # Collapsible multi-category navigation sidebar
│   │   └── products/
│   │       ├── ProductCard.tsx           # Individual product catalog card
│   │       └── ProductDetailView.tsx     # Comprehensive product quick-view / detail overlay
│   ├── public/
│   │   └── assets/                       # Image assets (logo.jpeg, owner.jpeg, img1 (1..5).jpg)
│   ├── .gitignore                        # Git exclusion rules for client
│   ├── eslint.config.mjs                 # ESLint flat configuration
│   ├── next.config.ts                    # Next.js build and runtime configuration
│   ├── package.json                      # Client dependencies & scripts
│   ├── package-lock.json                 # Dependency lockfile
│   ├── postcss.config.mjs                # PostCSS config for Tailwind v4
│   ├── README.md                         # Default create-next-app documentation
│   └── tsconfig.json                     # TypeScript compiler configuration
│
├── server/                               # Express.js & Prisma Backend API
│   ├── node_modules/                     # Server dependencies
│   ├── prisma/
│   │   └── schema.prisma                 # Prisma schema definition (PostgreSQL)
│   ├── src/
│   │   ├── controllers/
│   │   │   └── health.js                 # Health check endpoint & test DB query
│   │   ├── middlewares/
│   │   │   └── error.js                  # Centralized error handler middleware
│   │   ├── routes/
│   │   │   └── health.js                 # Health check routing definition
│   │   ├── app.js                        # Express application instance & global middleware
│   │   └── prisma.js                     # Singleton Prisma client instance
│   ├── .env                              # Server environment variables (DATABASE_URL, PORT)
│   ├── index.js                          # Server HTTP server entry point
│   ├── nodemon.json                      # Nodemon development watcher config
│   ├── package.json                      # Server dependencies & scripts
│   └── package-lock.json                 # Server dependency lockfile
│
└── .git/                                 # Git version control metadata (on branch 'development')
```

### Folder Breakdown & Responsibilities

| Folder / File | Purpose | Responsibilities |
|---|---|---|
| `client/app/` | Next.js Page & Layout Routing | Defines RootLayout (`layout.tsx`) and the single catalog dashboard (`page.tsx`). |
| `client/components/layout/` | Structural Framework | Provides persistent layout primitives (`Navbar`, `Sidebar`, `Footer`, `MainLayout`, `AdminLogin`). |
| `client/components/products/` | Product UI Components | Renders product grid cards (`ProductCard`) and rich details (`ProductDetailView`). |
| `client/components/home/` | Marketing / Brand Experience | Renders trust and legacy content (`AboutOwner`). |
| `server/src/controllers/` | Route Handlers | Encapsulates request/response business logic. |
| `server/src/middlewares/` | Express Interceptors | Global error handling and future authentication/validation middlewares. |
| `server/src/routes/` | API Route Dispatchers | Maps HTTP endpoints to controller actions. |
| `server/prisma/` | Data Modeling & Migrations | Houses database schema and migration definitions for PostgreSQL. |

---

## 3. Technology Stack Inventory

### Frontend
* **Core Framework**: Next.js 16.1.6 (App Router architecture)
* **Runtime / Engine**: React 19.2.3 & React DOM 19.2.3
* **Language**: TypeScript 5.x (`tsconfig.json`)
* **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss: ^4`, `@import "tailwindcss"` in `globals.css`)
* **Typography / Fonts**: Geist & Geist Mono (`next/font/google`)
* **Icons**: Inline raw SVG icons tailored for jewellery e-commerce (diamonds, cart, WhatsApp, delivery)
* **Build System**: Next.js Compiler (Webpack / Turbopack)

### Backend
* **Runtime**: Node.js
* **Web Framework**: Express.js v5.2.1 (`server/package.json`)
* **Language**: JavaScript (CommonJS `require`/`module.exports`)
* **Database ORM**: Prisma Client v6.4.1 (`@prisma/client`) & Prisma CLI v6.4.1
* **Utilities**: `cors` (v2.8.6), `dotenv` (v17.3.1), `nodemon` (v3.1.13)
* **Architecture**: Controller-Route-Middleware pattern

### Database
* **Database Provider**: PostgreSQL
* **Schema Engine**: Prisma ORM (`prisma/schema.prisma`)
* **Active Tables**: `employees` (legacy/starter boilerplate table)

### Deployment & Infra
* **Client Host Target**: Designed for Vercel / Node server
* **Server Host Target**: Node.js container or VPS / Render / Railway
* **Database Host**: PostgreSQL instance via `DATABASE_URL`

---

## 4. Application Architecture

```mermaid
graph TD
    User([Customer / Admin Browser]) -->|HTTP / React 19| ClientApp[Next.js 16 Client App]
    ClientApp -->|Displays UI / Mock State| MockData[Local Product State]
    ClientApp -.->|Planned REST API Calls| ExpressServer[Express 5 Server :5000]
    ExpressServer -->|Prisma ORM 6.4| PostgresDB[(PostgreSQL Database)]
```

### Architecture Gaps:
1. **Frontend-Backend Disconnect**: The frontend currently renders static arrays defined directly inside `page.tsx` rather than fetching from the Express API.
2. **Missing State Persistence**: Cart count in `Navbar.tsx` is hardcoded to `1`, size and quantity selections in `ProductDetailView.tsx` are component-local, and no global state (Context/Zustand) or API sync exists.
3. **Database Disconnect**: The Prisma schema only contains an unrelated `employees` model and lacks `Product`, `Category`, `User`, `Order`, and `CartItem` schemas.

---

## 5. Frontend Architecture Deep-Dive

### Pages & Routes
* **`/` (Root Homepage - `app/page.tsx`)**:
  * **Functionality**: Renders Hero Banner, "Today's Offers" product grid (5 products), "About Shop Owner" section, and a full-screen fixed overlay for `ProductDetailView` when a product is clicked.
  * **State**: `selectedProduct` (holds active product or `null`).
  * **Shortcomings**: The product detail modal escapes layout scroll and does not use Next.js parallel/intercepting routes or distinct URL slugs (e.g. `/products/[id]`), preventing shareable links or direct product URLs.
* **`/category/[category]/[subcategory]` (Dynamic routes referenced in `Sidebar.tsx`)**:
  * **Status**: **NOT IMPLEMENTED** (clicking sidebar category links leads to 404 pages).

### Core Components
1. **`MainLayout.tsx`**:
   * Provides responsive container with a fixed desktop sidebar (w-70/w-64) and mobile drawer toggle with floating action menu.
   * Background theme: `#FAF3E0` (Warm Cream).
2. **`Sidebar.tsx`**:
   * Collapsible accordion navigation for Necklaces, Chains, Pendants, Bangles, and Rings.
   * Houses brand logo and Admin Login modal launcher.
3. **`Navbar.tsx`**:
   * Desktop search input and mobile brand identifier.
   * Cart icon with badge (hardcoded count of `1`).
4. **`ProductCard.tsx`**:
   * Polished card displaying discount tag, image zoom hover effect, category tag, product title, and rupee price.
5. **`ProductDetailView.tsx`**:
   * Rich 456-line component featuring thumbnail gallery, size picker (`S`, `M`, `L`, `XL`), quantity dropdown, expandable accordions (Product Description, Specifications, Care & Maintenance, Guarantee Policy), WhatsApp order buttons, and trust badges ("2 Days Replacement", "UPI Payment Only", "WhatsApp Order Only", "Premium Chains").
6. **`AdminLogin.tsx`**:
   * Centered React Portal modal with Username and Password fields.
   * Prevents default form submission; **no API or auth verification connected**.
7. **`AboutOwner.tsx`**:
   * Shop owner spotlight featuring owner image and personalized story.
8. **`Footer.tsx`**:
   * Luxury dark footer (`#030712`) featuring brand info, address (Chidambaram, Tamil Nadu), phone, email, shop categories, and service policies.

---

## 6. Backend Architecture Deep-Dive

### Structure & Modules
* **Entry Point**: `server/index.js` loads `.env`, imports `app.js`, and binds port `5000`.
* **Application Factory**: `server/src/app.js` initializes Express, binds `cors()`, `express.json()`, mounts routes on `/`, and configures `errorHandler`.
* **Database Client**: `server/src/prisma.js` instantiates a global singleton `PrismaClient` with logging (`query`, `error`, `warn`).

### Active Endpoints

#### 1. Root Information
* **Endpoint**: `GET /`
* **Purpose**: Base API status check
* **Auth**: Public
* **Response**: `{"message": "Covering Shop API is running!"}`

#### 2. Health & DB Check
* **Endpoint**: `GET /health`
* **Purpose**: Validates database connectivity
* **Auth**: Public
* **Handler**: Executes raw SQL `SELECT * FROM employees;`
* **Response**: Currently does not send a JSON response on success (leaves request hanging until timeout or logs to terminal), sends 500 error via `next(error)` on failure.

---

## 7. Database Architecture & Schema Audit

### Current Prisma Schema (`server/prisma/schema.prisma`)

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model employees {
  id     Int     @id @default(autoincrement())
  name   String? @db.VarChar(100)
  email  String? @unique @db.VarChar(100)
  salary Int?
}
```

### Critical Findings:
* **Missing Domain Models**: Zero e-commerce tables exist.
* **Required Models to Create**: `User`, `Category`, `Subcategory`, `Product`, `ProductImage`, `ProductVariant`, `Cart`, `CartItem`, `Wishlist`, `Order`, `OrderItem`, `Address`, `AdminLog`.

---

## 8. Authentication & Role System

* **Current Status**: **NOT IMPLEMENTED** (UI Form Prototype only).
* **Existing Code**: `AdminLogin.tsx` renders input fields for username/password, but `onSubmit` simply executes `e.preventDefault()` without contacting any auth controller or validating JWTs.
* **Security Gap**: No password hashing (`bcrypt`), session management, JWT issuance, or protected route middleware is present in Express.

---

## 9. API Master Map

| Method | Endpoint | Status | Current Purpose / Planned Requirement |
|---|---|---|---|
| `GET` | `/` | **IMPLEMENTED** | Base API check |
| `GET` | `/health` | **PARTIALLY IMPLEMENTED** | Health check (missing `res.json()` success response) |
| `POST` | `/api/auth/login` | **NOT IMPLEMENTED** | Customer / Admin JWT login |
| `POST` | `/api/auth/register` | **NOT IMPLEMENTED** | Customer registration |
| `GET` | `/api/products` | **NOT IMPLEMENTED** | Fetch paginated & filtered products |
| `GET` | `/api/products/:id` | **NOT IMPLEMENTED** | Fetch single product with variants & images |
| `POST` | `/api/products` | **NOT IMPLEMENTED** | Admin create product |
| `PUT` | `/api/products/:id` | **NOT IMPLEMENTED** | Admin update product |
| `DELETE` | `/api/products/:id` | **NOT IMPLEMENTED** | Admin delete product |
| `GET` | `/api/categories` | **NOT IMPLEMENTED** | Fetch all categories & subcategories |
| `GET` | `/api/cart` | **NOT IMPLEMENTED** | Get user cart items |
| `POST` | `/api/cart` | **NOT IMPLEMENTED** | Add item to cart |
| `POST` | `/api/orders` | **NOT IMPLEMENTED** | Create order from cart/checkout |
| `GET` | `/api/orders/:id` | **NOT IMPLEMENTED** | Get order status / tracking |

---

## 10. Complete Feature Matrix

| Feature | Status | Existing Implementation | Issues & Gaps | Priority |
|---|---|---|---|---|
| **Branding & UI Theme** | **IMPLEMENTED** | Gold/Navy luxury theme, custom fonts, layout cards | High quality, consistent across home & detail components | P3 |
| **Catalog Browsing** | **PARTIALLY IMPLEMENTED** | 5 mock products displayed in grid on homepage | Static data in `page.tsx`; dynamic category URLs 404 | P0 |
| **Product Detail View** | **IMPLEMENTED (UI Only)** | Gallery, size/quantity selectors, specs, trust badges | Overlay only; lacks dynamic route, backend data, and URL state | P1 |
| **Category Navigation** | **PARTIALLY IMPLEMENTED** | Accordion sidebar with 5 categories & 15 subcategories | Links (`/category/...`) lead to 404 pages | P1 |
| **Search Functionality** | **PARTIALLY IMPLEMENTED** | Navbar search bar UI present | No `onChange` filter logic or API search query | P1 |
| **Cart Management** | **NOT IMPLEMENTED** | Static cart icon with badge "1" | No cart drawer, cart page, local storage or database state | P0 |
| **Wishlist** | **NOT IMPLEMENTED** | None | No wishlist buttons or collection storage | P2 |
| **Checkout & Address** | **NOT IMPLEMENTED** | None | No checkout form, shipping address inputs, or order summary | P0 |
| **Payment Integration** | **NOT IMPLEMENTED** | Trust badge mentions "UPI / WhatsApp Order" | No payment gateway (Razorpay / Cashfree / UPI QR) | P0 |
| **Order Processing** | **NOT IMPLEMENTED** | None | No order entity, order confirmation, or tracking | P0 |
| **Authentication & RBAC**| **PARTIALLY IMPLEMENTED** | Admin Login popup UI modal | No backend auth, JWT, bcrypt, or protected routes | P0 |
| **Admin Dashboard** | **NOT IMPLEMENTED** | None | No product CRUD, inventory, order, or customer management | P1 |
| **Database Integration** | **PARTIALLY IMPLEMENTED** | Prisma connected to PostgreSQL, `employees` model | Zero jewellery e-commerce models configured | P0 |
| **Image Upload & CDN** | **PARTIALLY IMPLEMENTED** | Static local images in `public/assets` | No admin image upload (Cloudinary / S3 / Multer) | P1 |
| **Automated Testing** | **NOT IMPLEMENTED** | `"test": "echo \"Error: no test specified\""` | Zero unit, integration, or E2E tests | P2 |

---

## 11. E-Commerce Flow Analysis

```mermaid
graph TD
    A[Browse Products / Offers] -->|Click Product| B(Product Detail Modal)
    B -->|Current End of Flow| C[WhatsApp Order Button / UI Selectors]
    C -.->|Missing Step| D[Add to Persistent Cart]
    D -.->|Missing Step| E[Checkout & Address]
    E -.->|Missing Step| F[UPI / Payment Gateway]
    F -.->|Missing Step| G[Order Generation & WhatsApp Notification]
    G -.->|Missing Step| H[Order Tracking]
```

* **Current Reality**: A customer can browse the 5 items on the homepage and open the product detail modal. From there, they can click WhatsApp contact options or select mock attributes, but they cannot perform a real checkout, pay, or track an order.

---

## 12. Admin Flow Analysis

* **Current Reality**: Admin can open the Admin Login modal from the desktop sidebar. Submitting credentials does nothing. No admin route (`/admin`), product creation form, inventory management, or order processing table exists.

---

## 13. UI/UX Analysis

### Strengths:
* **Rich Luxury Palette**: Deep navy (`#0B1120`), refined gold (`#CCAC55`, `#E1B15B`), and warm cream background (`#FAF3E0`) provide a distinctive high-end jewellery feel.
* **Product Detail Polish**: Features gallery thumbnails, expandable accordion specs, warranty policy cards, and clear trust badges.
* **Mobile-First Consideration**: Mobile drawer and bottom-right floating menu trigger are built-in.

### Weaknesses:
* **Modal Architecture Glitch**: The product detail view in `page.tsx` is rendered as a fixed overlay (`fixed top-20 left-0 md:left-64 right-0 bottom-0 z-30`). This prevents deep-linking, browser history navigation ("Back" button closes page instead of modal), and SEO indexing for individual products.
* **Missing Empty & Loading States**: No skeleton loaders or empty search/category fallback states.
* **Non-Functional Inputs**: Search bar in `Navbar.tsx` and Admin Login inputs in `AdminLogin.tsx` do not bind to state.

---

## 14. Security Audit

### Findings:
1. **[CRITICAL] Unauthenticated Admin Surface & Mock Authentication**:
   * `AdminLogin.tsx` is completely decoupled from any security tokens, role checks, or secure cookie handling.
2. **[HIGH] Health Check Controller Hanging Request**:
   * In `server/src/controllers/health.js`, `getHealth` performs a database query and logs to console, but never executes `res.json(...)` or `res.status(...)` on success, resulting in hanging HTTP connections.
3. **[HIGH] Lack of Rate Limiting & Input Sanitization**:
   * No `express-rate-limit`, `helmet`, or input validation schema (`zod`/`joi`) is active on the backend API.
4. **[MEDIUM] Open CORS Policy**:
   * `app.use(cors())` in `server/src/app.js` allows unrestricted cross-origin requests from any origin. Should be locked to configured client origin in production.

---

## 15. Performance Audit

* **Next.js Image Optimization**: Used effectively with `<Image fill />` and `<Image width height />`, but local `.jpg`/`.jpeg` files should be formatted as modern WebP/AVIF.
* **Prisma Client Setup**: Excellent pattern implemented in `prisma.js` preventing multiple client instances in development.
* **Client Bundle Size**: Very light due to clean Tailwind v4 and minimal external library bloat.

---

## 16. Code Quality & Technical Debt

* **Clean Separation in Backend**: Controller-Route-Middleware layout is already properly scaffolded in `server/src/`.
* **TypeScript Discipline**: Types are defined in `ProductCard.tsx` and cleanly shared.
* **Legacy Artifacts**: `employees` model in `schema.prisma` and health controller query should be replaced with real e-commerce domain models.

---

## 17. Git & Version Control Audit

* **Branch**: `development`
* **Clean Working Tree**: Git status is clean with no uncommitted files.
* **`.gitignore`**: Correctly ignores `node_modules`, `.next`, `dist`, and `.env` files in both client and root.

---

## 18. Environment Configuration Audit

| Variable | Location | Configured | Purpose | Required For |
|---|---|---|---|---|
| `DATABASE_URL` | `server/.env` | Configured | PostgreSQL connection string | Database operations & Prisma |
| `PORT` | `server/.env` | Configured (`5000`) | Server HTTP port | Backend listener |
| `NEXT_PUBLIC_API_URL` | `client/.env.example` | **Missing** | Backend API Base URL | Client-to-Server communication |
| `JWT_SECRET` | `server/.env.example` | **Missing** | JWT signing key | Authentication |

---

## 19. Master Bugs & Issue List

| ID | Issue | Location | Root Cause | Impact | Recommended Fix | Priority | Complexity |
|---|---|---|---|---|---|---|---|
| **BUG-01** | `GET /health` hangs indefinitely | `server/src/controllers/health.js` | Missing `res.json({ status: "healthy", database: "connected" })` in `getHealth` | Request never finishes; server resource leak | Add explicit JSON response in controller | **P0** | Low |
| **BUG-02** | Category links lead to 404 | `client/components/layout/Sidebar.tsx` | Next.js routes under `/category/[...slug]` do not exist | User cannot browse categories | Create dynamic route `app/category/[...slug]/page.tsx` | **P0** | Medium |
| **BUG-03** | Products are static & mock | `client/app/page.tsx` | Hardcoded `products` array; no API fetch | Catalog changes require code redeployment | Implement `/api/products` and fetch dynamically | **P0** | Medium |
| **BUG-04** | No shopping cart functionality | `client/components/layout/Navbar.tsx` | Hardcoded badge "1"; no cart state or drawer | Users cannot purchase items | Create Cart Context / State + Drawer/Page | **P0** | Medium |
| **BUG-05** | Admin Login is non-functional | `client/components/layout/AdminLogin.tsx` | No API authentication handler | Admin cannot log in or manage shop | Build JWT auth endpoint + Admin Guard | **P0** | High |
| **BUG-06** | Product detail view cannot be linked | `client/app/page.tsx` | Implemented via local state overlay instead of URL route | Cannot share product links or do SEO | Create dedicated `/products/[id]` route + modal interceptor | **P1** | Medium |

---

## 20. Current Project Health Score

```text
Architecture:       6.5 / 10  (Good modular structure, but frontend-backend disconnected)
Frontend:           7.5 / 10  (Beautiful luxury UI, good responsiveness, missing dynamic routes)
Backend:            4.0 / 10  (Solid Express/Prisma setup, but no real business APIs)
Database:           3.0 / 10  (PostgreSQL connected via Prisma, but only boilerplate schema)
Security:           3.5 / 10  (No auth, open CORS, no rate limiting or schema validation)
Performance:        8.0 / 10  (Fast Tailwind v4 + Next 16 server compilation, light bundle)
UI/UX:              8.0 / 10  (High aesthetic standard, great gold/navy styling, great details)
Testing:            1.0 / 10  (No test suites configured)
Deployment:         4.0 / 10  (Development setup functional, production configs pending)
Documentation:      3.5 / 10  (Default templates only)

OVERALL HEALTH:     4.9 / 10  (Strong UI foundation ready for full-stack transformation)
```

---

## 21. Next-Level Production Roadmap

### Phase 1 — Stabilization & Database Modeling
* Fix `GET /health` controller hanging bug.
* Define complete Prisma schema: `User`, `Category`, `Subcategory`, `Product`, `ProductImage`, `ProductVariant`, `Cart`, `Order`, `OrderItem`.
* Run Prisma migrations and seed database with initial jewellery catalog.

### Phase 2 — Core Backend REST APIs
* Build Product CRUD with pagination, category filter, and search (`/api/products`).
* Build Category & Subcategory APIs (`/api/categories`).
* Implement JWT Authentication with bcrypt for Admin & Customers (`/api/auth`).
* Implement Cart & Order endpoints (`/api/cart`, `/api/orders`).

### Phase 3 — Dynamic Frontend & State Management
* Connect Next.js App Router to Backend APIs via React Server Components / Client Fetch hooks.
* Implement dynamic category page (`app/category/[category]/page.tsx`).
* Implement dedicated product detail page (`app/products/[id]/page.tsx`).
* Implement global Cart Context with LocalStorage persistence.

### Phase 4 — E-Commerce Checkout & WhatsApp Order Integration
* Build slide-out Cart Drawer and dedicated Checkout Page.
* Implement Address collection and direct WhatsApp Order Generation with pre-filled itemized bill and UPI payment link.

### Phase 5 — Admin Management Panel
* Build protected `/admin` route with real JWT authentication.
* Admin Dashboard: Manage Products (Add/Edit/Delete with images), update stock, manage categories, and view customer orders.

### Phase 6 — Security, Testing & Production Readiness
* Configure Helmet, rate limiting, and input validation schemas with Zod.
* Set up Jest / Playwright test suites.
* Prepare environment documentation and production deployment guides.

---

## 22. Production-Ready Checklist

```text
[ ] Bug Fixes (Health endpoint, Category 404s)
[ ] Comprehensive Prisma Schema (Products, Categories, Orders, Users)
[ ] Database Seed Data (Jewellery catalog with images & attributes)
[ ] Product & Category REST APIs
[ ] JWT Authentication & Protected Middleware
[ ] Next.js Dynamic Product & Category Pages
[ ] Global Cart & Wishlist State Management
[ ] Slide-out Cart Drawer & Interactive Checkout
[ ] WhatsApp Order Builder & UPI Payment Gateway Flow
[ ] Dedicated Admin Dashboard (Product & Order CRUD)
[ ] API Input Validation & Security Hardening (Helmet, Rate Limiting, CORS)
[ ] SEO Meta Tags & OpenGraph Image Generation
[ ] Automated API & UI Test Suite
[ ] Production Deployment Configuration (Vercel + Managed Node/PostgreSQL)
```
