const router = require("express").Router();
const prisma = require("../prisma");
const asyncHandler = require("../utils/asyncHandler");
const HttpError = require("../utils/httpError");
const validate = require("../middlewares/validate");
const { orderLimiter } = require("../middlewares/rateLimit");
const { requireCustomer } = require("../middlewares/auth");
const s = require("../validators/schemas");
const svc = require("../services/orderService");

// POST /api/orders  (guest checkout)
router.post("/", orderLimiter, validate(s.orderCreate), asyncHandler(async (req, res) => {
    const { order, duplicate } = await svc.createOrder(req.valid.body);
    res.status(duplicate ? 200 : 201).json({ data: order, duplicate, message: duplicate ? "Order already placed" : "Order placed successfully" });
}));

// POST /api/orders/lookup  { orderNumber, mobile }  -> guest order tracking
router.post("/lookup", orderLimiter, validate(s.orderLookup), asyncHandler(async (req, res) => {
    const { orderNumber, mobile } = req.valid.body;
    const order = await prisma.order.findFirst({ where: { orderNumber, shipMobile: mobile }, include: svc.orderInclude });
    if (!order) throw new HttpError(404, "Order not found");
    res.json({ data: order });
}));

// POST /api/orders/cancel  { orderNumber, mobile }  -> customer cancellation (PENDING/CONFIRMED only)
router.post("/cancel", orderLimiter, validate(s.orderLookup), asyncHandler(async (req, res) => {
    const { orderNumber, mobile } = req.valid.body;
    const order = await prisma.order.findFirst({ where: { orderNumber, shipMobile: mobile } });
    if (!order) throw new HttpError(404, "Order not found");
    res.json({ data: await svc.changeStatus(order.id, "CANCELLED", { byCustomer: true }) });
}));

// GET /api/orders/mine  (customer token)
router.get("/mine", requireCustomer, asyncHandler(async (req, res) => {
    const orders = await prisma.order.findMany({ where: { customerId: req.customer.id }, include: svc.orderInclude, orderBy: { createdAt: "desc" } });
    res.json({ data: orders });
}));

module.exports = router;
