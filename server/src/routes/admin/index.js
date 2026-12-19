const router = require("express").Router();
const prisma = require("../../prisma");
const asyncHandler = require("../../utils/asyncHandler");
const HttpError = require("../../utils/httpError");
const validate = require("../../middlewares/validate");
const { requireAdmin } = require("../../middlewares/auth");
const s = require("../../validators/schemas");
const svc = require("../../services/orderService");
const { slugify } = require("../../utils/slug");
const { toProductDto, productInclude } = require("../../utils/serialize");

const authRoutes = require("./auth");
router.use("/auth", authRoutes); // legacy paths
router.use("/", authRoutes); // /login, /logout, /me
router.use(requireAdmin); // everything below needs the admin

// ── Dashboard ───────────────────────────────────────────────────
// Sales rule: revenue = sum(total) of orders whose status is not CANCELLED.
router.get("/dashboard", asyncHandler(async (req, res) => {
    const notCancelled = { status: { not: "CANCELLED" } };
    const since = new Date(); since.setDate(since.getDate() - 29); since.setHours(0, 0, 0, 0);
    const [sales, byStatus, totalOrders, products, categories, customers, recent, last30, lowStock] = await Promise.all([
        prisma.order.aggregate({ where: notCancelled, _sum: { total: true } }),
        prisma.order.groupBy({ by: ["status"], _count: { _all: true } }),
        prisma.order.count(),
        prisma.product.count(),
        prisma.category.count(),
        prisma.customer.count(),
        prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 10, select: { id: true, orderNumber: true, shipName: true, total: true, status: true, createdAt: true } }),
        prisma.order.findMany({ where: { ...notCancelled, createdAt: { gte: since } }, select: { total: true, createdAt: true } }),
        prisma.inventory.findMany({ where: { product: { isActive: true } }, include: { product: { select: { id: true, name: true } } } }),
    ]);
    const counts = Object.fromEntries(byStatus.map((x) => [x.status, x._count._all]));
    const daily = {};
    for (const o of last30) {
        const k = o.createdAt.toISOString().slice(0, 10);
        daily[k] = svc.round2((daily[k] || 0) + Number(o.total));
    }
    res.json({
        data: {
            totalSales: Number(sales._sum.total ?? 0),
            totalOrders,
            pendingOrders: counts.PENDING ?? 0,
            completedOrders: counts.DELIVERED ?? 0,
            totalProducts: products,
            totalCategories: categories,
            activeOffers: 0, // no offers model yet
            totalCustomers: customers,
            statusSummary: counts,
            salesLast30Days: Object.entries(daily).sort().map(([date, total]) => ({ date, total })),
            recentOrders: recent,
            lowStock: lowStock.filter((i) => i.quantity <= i.lowStockThreshold).map((i) => ({ productId: i.productId, name: i.product.name, quantity: i.quantity })),
            salesRule: "Sum of order totals excluding CANCELLED orders",
        },
    });
}));

// ── Orders ──────────────────────────────────────────────────────
router.get("/orders", validate(s.orderQuery, "query"), asyncHandler(async (req, res) => {
    const { status, search, page, limit } = req.valid.query;
    const where = {};
    if (status) where.status = status;
    if (search) where.OR = [
        { orderNumber: { contains: search, mode: "insensitive" } },
        { shipName: { contains: search, mode: "insensitive" } },
        { shipMobile: { contains: search } },
    ];
    const [total, rows] = await Promise.all([
        prisma.order.count({ where }),
        prisma.order.findMany({ where, include: { items: true, payments: true }, orderBy: { createdAt: "desc" }, skip: (page - 1) * limit, take: limit }),
    ]);
    res.json({ data: rows, meta: { total, page, limit } });
}));

router.get("/orders/:id", validate(s.idParams, "params"), asyncHandler(async (req, res) => {
    const o = await prisma.order.findUnique({ where: { id: req.valid.params.id }, include: { ...svc.orderInclude, customer: true } });
    if (!o) throw new HttpError(404, "Order not found");
    res.json({ data: o });
}));

router.patch("/orders/:id/status", validate(s.idParams, "params"), validate(s.orderStatus), asyncHandler(async (req, res) => {
    const { status, note } = req.valid.body;
    res.json({ data: await svc.changeStatus(req.valid.params.id, status, { note, adminId: req.admin.id }) });
}));

router.patch("/orders/:id/payment", validate(s.idParams, "params"), validate(s.paymentPatch), asyncHandler(async (req, res) => {
    const { status, transactionRef } = req.valid.body;
    const pay = await prisma.payment.findFirst({ where: { orderId: req.valid.params.id }, orderBy: { id: "desc" } });
    if (!pay) throw new HttpError(404, "Payment not found");
    const data = { status, ...(transactionRef && { transactionRef }), ...(status === "PAID" && { paidAt: new Date() }) };
    res.json({ data: await prisma.payment.update({ where: { id: pay.id }, data }) });
}));

// ── Customers ───────────────────────────────────────────────────
router.get("/customers", asyncHandler(async (req, res) => {
    const rows = await prisma.customer.findMany({ include: { _count: { select: { orders: true } } }, orderBy: { createdAt: "desc" }, take: 200 });
    res.json({ data: rows });
}));
router.get("/customers/:id", validate(s.idParams, "params"), asyncHandler(async (req, res) => {
    const c = await prisma.customer.findUnique({ where: { id: req.valid.params.id }, include: { addresses: true, orders: { orderBy: { createdAt: "desc" }, take: 50 } } });
    if (!c) throw new HttpError(404, "Customer not found");
    res.json({ data: c });
}));

// ── Categories ──────────────────────────────────────────────────
router.get("/categories", asyncHandler(async (req, res) => {
    res.json({ data: await prisma.category.findMany({ orderBy: { name: "asc" } }) });
}));
router.post("/categories", validate(s.categoryCreate), asyncHandler(async (req, res) => {
    const d = req.valid.body;
    res.status(201).json({ data: await prisma.category.create({ data: { ...d, slug: slugify(d.name) } }) });
}));
router.patch("/categories/:id", validate(s.idParams, "params"), validate(s.categoryUpdate), asyncHandler(async (req, res) => {
    const d = req.valid.body;
    res.json({ data: await prisma.category.update({ where: { id: req.valid.params.id }, data: { ...d, ...(d.name && { slug: slugify(d.name) }) } }) });
}));

// ── Products ────────────────────────────────────────────────────
const uniqueSlug = async (name, excludeId) => {
    const base = slugify(name);
    for (let i = 0; i < 20; i++) {
        const slug = i === 0 ? base : `${base}-${i + 1}`;
        const hit = await prisma.product.findUnique({ where: { slug } });
        if (!hit || hit.id === excludeId) return slug;
    }
    return `${base}-${Date.now()}`;
};

router.get("/products", asyncHandler(async (req, res) => {
    const rows = await prisma.product.findMany({ include: productInclude, orderBy: { id: "asc" } });
    res.json({ data: rows.map(toProductDto) });
}));

router.post("/products", validate(s.productCreate), asyncHandler(async (req, res) => {
    const { stock, images, ...d } = req.valid.body;
    if (d.mrp && d.mrp < d.price) throw new HttpError(400, "MRP cannot be lower than the selling price");
    const created = await prisma.product.create({
        data: {
            ...d,
            slug: await uniqueSlug(d.name),
            inventory: { create: { quantity: stock } },
            images: images?.length ? { create: images.map((im, i) => ({ ...im, sortOrder: i, isPrimary: i === 0 })) } : undefined,
        },
        include: productInclude,
    });
    res.status(201).json({ data: toProductDto(created) });
}));

router.patch("/products/:id", validate(s.idParams, "params"), validate(s.productUpdate), asyncHandler(async (req, res) => {
    const id = req.valid.params.id;
    const d = req.valid.body;
    const data = { ...d, ...(d.name && { slug: await uniqueSlug(d.name, id) }) };
    if (d.details === null) data.details = undefined;
    const updated = await prisma.product.update({ where: { id }, data, include: productInclude });
    res.json({ data: toProductDto(updated) });
}));

router.patch("/products/:id/price", validate(s.idParams, "params"), validate(s.pricePatch), asyncHandler(async (req, res) => {
    const { price, mrp } = req.valid.body;
    const updated = await prisma.product.update({ where: { id: req.valid.params.id }, data: { price, ...(mrp !== undefined && { mrp }) }, include: productInclude });
    res.json({ data: toProductDto(updated) });
}));

router.patch("/products/:id/stock", validate(s.idParams, "params"), validate(s.stockPatch), asyncHandler(async (req, res) => {
    const { quantity, lowStockThreshold } = req.valid.body;
    const productId = req.valid.params.id;
    await prisma.inventory.upsert({
        where: { productId },
        update: { quantity, ...(lowStockThreshold !== undefined && { lowStockThreshold }) },
        create: { productId, quantity, ...(lowStockThreshold !== undefined && { lowStockThreshold }) },
    });
    res.json({ data: toProductDto(await prisma.product.findUnique({ where: { id: productId }, include: productInclude })) });
}));

// "Delete" = deactivate, so historical orders keep their product link
router.delete("/products/:id", validate(s.idParams, "params"), asyncHandler(async (req, res) => {
    await prisma.product.update({ where: { id: req.valid.params.id }, data: { isActive: false } });
    res.json({ message: "Product deactivated" });
}));

router.post("/products/:id/images", validate(s.idParams, "params"), validate(s.imageCreate), asyncHandler(async (req, res) => {
    const productId = req.valid.params.id;
    const { isPrimary, ...d } = req.valid.body;
    await prisma.$transaction(async (tx) => {
        const count = await tx.productImage.count({ where: { productId } });
        if (count >= 10) throw new HttpError(400, "Maximum 10 images per product");
        const primary = isPrimary || count === 0;
        if (primary) await tx.productImage.updateMany({ where: { productId }, data: { isPrimary: false } });
        await tx.productImage.create({ data: { ...d, productId, sortOrder: count, isPrimary: primary } });
    });
    res.status(201).json({ data: toProductDto(await prisma.product.findUnique({ where: { id: productId }, include: productInclude })) });
}));

router.delete("/products/:id/images/:imageId", asyncHandler(async (req, res) => {
    const productId = s.id.parse(req.params.id);
    const imageId = s.id.parse(req.params.imageId);
    const r = await prisma.productImage.deleteMany({ where: { id: imageId, productId } });
    if (!r.count) throw new HttpError(404, "Image not found");
    const first = await prisma.productImage.findFirst({ where: { productId }, orderBy: { sortOrder: "asc" } });
    if (first && !(await prisma.productImage.count({ where: { productId, isPrimary: true } }))) {
        await prisma.productImage.update({ where: { id: first.id }, data: { isPrimary: true } });
    }
    res.json({ data: toProductDto(await prisma.product.findUnique({ where: { id: productId }, include: productInclude })) });
}));

module.exports = router;
