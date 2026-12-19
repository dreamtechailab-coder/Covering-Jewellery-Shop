# Database Schema

Source of truth: `server/prisma/schema.prisma` (Prisma 6.19.2, PostgreSQL). Naming: PascalCase models, camelCase columns; the legacy `employees` model is untouched.

## Enums
- `OrderStatus`: PENDING, CONFIRMED, PROCESSING, SHIPPED, DELIVERED, CANCELLED
- `PaymentStatus`: PENDING, PAID, FAILED, REFUNDED
- `PaymentMethod`: COD, UPI, CARD, BANK_TRANSFER

## Models
| Model | Purpose / key points |
|---|---|
| `employees` | Pre-existing placeholder. Kept unchanged. |
| `Admin` | Exactly one row: `singleton Boolean @unique @default(true)` makes a second admin impossible. `username` unique, `passwordHash` (bcrypt), `role` (default ADMIN), `isActive`. |
| `Customer` | `mobile` unique (guest checkout upserts by mobile), optional email. |
| `Address` | Belongs to Customer (cascade). Door, street, area, city, state, pincode, optional `latitude/longitude` Decimal(9,6), `isDefault`. |
| `Category` | `name`, `slug` unique, `isActive`. |
| `Product` | FK Category (Restrict). `price`/`mrp` Decimal(10,2), `slug` unique, `subtitle`, `subcategory`, `details` JSON (UI attributes), `isActive` (soft delete). |
| `ProductImage` | URL only (no binaries) – cascade with product, `isPrimary`, `sortOrder`. |
| `Inventory` | 1:1 with Product, `quantity`, `lowStockThreshold`. |
| `Cart` / `CartItem` | Guest cart identified by random `token`; `CartItem` unique (cartId, productId). |
| `Order` | `orderNumber` unique (`ZAY-YYYYMMDD-XXXXXX`), `idempotencyKey` unique, money columns Decimal(10,2), **delivery address snapshot** in `ship*` columns, status. FK Customer (Restrict). |
| `OrderItem` | **Snapshot**: `productName`, `unitPrice`, `quantity`, `lineTotal`. `productId` is nullable (SetNull) so history survives product removal. |
| `Payment` | Per order: method, status, amount, `transactionRef`, `paidAt`. |
| `OrderStatusHistory` | `fromStatus` → `toStatus`, note, `changedById` (Admin, SetNull), timestamp. |

## Deletion behaviour
- Customer → Address: cascade. Customer → Order: restrict (orders are never lost).
- Product → ProductImage / Inventory / CartItem: cascade. Product → OrderItem: SetNull.
- Category → Product: restrict. Order → Items/Payments/History: cascade.
- The API never hard-deletes products; "delete" sets `isActive = false`.

## Indexes
FK columns (`Address.customerId`, `Product.categoryId`, `ProductImage.productId`, `OrderItem.orderId/productId`, `Payment.orderId/status`, …), `Product.isActive`, `Product.name`, `Order.status`, `Order.createdAt`.

## Business rules enforced in code
- Prices are always read from the database; client-sent prices are ignored.
- Stock is decremented atomically (`updateMany … quantity >= n`) inside the order transaction → no overselling (tested with concurrent orders).
- Status transitions: PENDING→CONFIRMED|CANCELLED, CONFIRMED→PROCESSING|CANCELLED, PROCESSING→SHIPPED|CANCELLED, SHIPPED→DELIVERED. DELIVERED and CANCELLED are final.
- Cancelling returns stock and marks pending payments FAILED (paid → REFUNDED). Delivering a COD order marks its payment PAID.
- Customers may self-cancel only in PENDING/CONFIRMED.
- **Sales** = sum of `Order.total` where status ≠ CANCELLED.
- Delivery charge: `DELIVERY_CHARGE` unless subtotal ≥ `FREE_DELIVERY_ABOVE`.

## Migrations (`server/prisma/migrations`)
1. `20260101000000_baseline_employees` – the existing table, so an existing database can be marked applied with `migrate resolve`.
2. `20260102000000_ecommerce_schema` – all new enums/tables/indexes/FKs. Contains no DROP/TRUNCATE.
3. `20260103000000_add_admin_auth` – Admin: `email`/`name` → `username`/`role`/`isActive` (applied while the table was empty).
