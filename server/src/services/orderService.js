const crypto = require("crypto");
const prisma = require("../prisma");
const config = require("../config");
const HttpError = require("../utils/httpError");

const TRANSITIONS = {
    PENDING: ["CONFIRMED", "CANCELLED"],
    CONFIRMED: ["PROCESSING", "CANCELLED"],
    PROCESSING: ["SHIPPED", "CANCELLED"],
    SHIPPED: ["DELIVERED"],
    DELIVERED: [],
    CANCELLED: [],
};
const CUSTOMER_CANCELLABLE = ["PENDING", "CONFIRMED"];

const round2 = (n) => Math.round(n * 100) / 100;

const newOrderNumber = () => {
    const d = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    const rand = crypto.randomBytes(4).toString("hex").toUpperCase().slice(0, 6);
    return `ZAY-${d}-${rand}`;
};

const deliveryFor = (subtotal) => (subtotal >= config.freeDeliveryAbove ? 0 : config.deliveryCharge);

const orderInclude = {
    items: true,
    payments: true,
    history: { orderBy: { createdAt: "asc" } },
};

// Merge duplicate product lines
const mergeLines = (lines) => {
    const m = new Map();
    for (const l of lines) m.set(l.productId, (m.get(l.productId) || 0) + l.quantity);
    return [...m].map(([productId, quantity]) => ({ productId, quantity }));
};

async function createOrder(input) {
    // Idempotency: same key => return the already-created order
    if (input.idempotencyKey) {
        const existing = await prisma.order.findUnique({ where: { idempotencyKey: input.idempotencyKey }, include: orderInclude });
        if (existing) return { order: existing, duplicate: true };
    }

    let lines = input.items;
    let cart = null;
    if (!lines) {
        cart = await prisma.cart.findUnique({ where: { token: input.cartToken }, include: { items: true } });
        if (!cart || cart.items.length === 0) throw new HttpError(400, "Cart is empty");
        lines = cart.items.map((i) => ({ productId: i.productId, quantity: i.quantity }));
    }
    lines = mergeLines(lines);

    try {
        const order = await prisma.$transaction(async (tx) => {
            const products = await tx.product.findMany({
                where: { id: { in: lines.map((l) => l.productId) } },
            });
            const byId = new Map(products.map((p) => [p.id, p]));

            let subtotal = 0;
            const itemRows = [];
            for (const l of lines) {
                const p = byId.get(l.productId);
                if (!p || !p.isActive) throw new HttpError(400, `Product ${l.productId} is not available`);
                // Atomic stock decrement: only succeeds if enough stock remains
                const upd = await tx.inventory.updateMany({
                    where: { productId: p.id, quantity: { gte: l.quantity } },
                    data: { quantity: { decrement: l.quantity } },
                });
                if (upd.count !== 1) throw new HttpError(409, `Insufficient stock for "${p.name}"`);
                const unitPrice = Number(p.price); // price always from DB, never from client
                const lineTotal = round2(unitPrice * l.quantity);
                subtotal += lineTotal;
                itemRows.push({ productId: p.id, productName: p.name, unitPrice, quantity: l.quantity, lineTotal });
            }
            subtotal = round2(subtotal);
            const deliveryCharge = deliveryFor(subtotal);
            const total = round2(subtotal + deliveryCharge);

            const customer = await tx.customer.upsert({
                where: { mobile: input.customer.mobile },
                update: {}, // never overwrite an existing customer's data from an unauthenticated request
                create: { name: input.customer.name, mobile: input.customer.mobile, email: input.customer.email },
            });

            const a = input.address;
            const created = await tx.order.create({
                data: {
                    orderNumber: newOrderNumber(),
                    idempotencyKey: input.idempotencyKey,
                    customerId: customer.id,
                    subtotal,
                    deliveryCharge,
                    total,
                    notes: input.notes,
                    shipName: input.customer.name,
                    shipMobile: input.customer.mobile,
                    shipEmail: input.customer.email,
                    shipDoorNo: a.doorNo,
                    shipStreet: a.street,
                    shipArea: a.area,
                    shipCity: a.city,
                    shipState: a.state,
                    shipPincode: a.pincode,
                    shipLatitude: a.latitude,
                    shipLongitude: a.longitude,
                    items: { create: itemRows },
                    payments: { create: { method: input.paymentMethod, status: "PENDING", amount: total } },
                    history: { create: { fromStatus: null, toStatus: "PENDING", note: "Order placed" } },
                },
                include: orderInclude,
            });

            if (cart) await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
            return created;
        });
        return { order, duplicate: false };
    } catch (e) {
        // Concurrent duplicate submit with the same idempotency key
        if (e.code === "P2002" && input.idempotencyKey) {
            const existing = await prisma.order.findUnique({ where: { idempotencyKey: input.idempotencyKey }, include: orderInclude });
            if (existing) return { order: existing, duplicate: true };
        }
        throw e;
    }
}

async function changeStatus(orderId, toStatus, { note, adminId, byCustomer } = {}) {
    return prisma.$transaction(async (tx) => {
        const order = await tx.order.findUnique({ where: { id: orderId }, include: { items: true, payments: true } });
        if (!order) throw new HttpError(404, "Order not found");
        if (!TRANSITIONS[order.status].includes(toStatus)) {
            throw new HttpError(409, `Cannot change order from ${order.status} to ${toStatus}`);
        }
        if (byCustomer && !CUSTOMER_CANCELLABLE.includes(order.status)) {
            throw new HttpError(409, "This order can no longer be cancelled online. Please contact the shop.");
        }

        // Return stock on cancellation
        if (toStatus === "CANCELLED") {
            for (const it of order.items) {
                if (it.productId) {
                    await tx.inventory.updateMany({ where: { productId: it.productId }, data: { quantity: { increment: it.quantity } } });
                }
            }
            await tx.payment.updateMany({
                where: { orderId, status: "PENDING" },
                data: { status: "FAILED" },
            });
            await tx.payment.updateMany({ where: { orderId, status: "PAID" }, data: { status: "REFUNDED" } });
        }
        // Cash on delivery is collected at delivery
        if (toStatus === "DELIVERED") {
            await tx.payment.updateMany({ where: { orderId, method: "COD", status: "PENDING" }, data: { status: "PAID", paidAt: new Date() } });
        }

        await tx.order.update({ where: { id: orderId }, data: { status: toStatus } });
        await tx.orderStatusHistory.create({
            data: {
                orderId,
                fromStatus: order.status,
                toStatus,
                note: note || (byCustomer ? "Cancelled by customer" : null),
                changedById: adminId ?? null,
            },
        });
        return tx.order.findUnique({ where: { id: orderId }, include: orderInclude });
    });
}

module.exports = { createOrder, changeStatus, orderInclude, deliveryFor, round2, TRANSITIONS };
