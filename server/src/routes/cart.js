const router = require("express").Router();
const crypto = require("crypto");
const prisma = require("../prisma");
const config = require("../config");
const asyncHandler = require("../utils/asyncHandler");
const HttpError = require("../utils/httpError");
const validate = require("../middlewares/validate");
const s = require("../validators/schemas");
const { deliveryFor, round2 } = require("../services/orderService");
const { toProductDto, productInclude } = require("../utils/serialize");

const MAX_QTY = 20;

const getCart = async (req) => {
    const token = req.headers["x-cart-token"];
    if (!token) throw new HttpError(400, "x-cart-token header required");
    const cart = await prisma.cart.findUnique({ where: { token: String(token) } });
    if (!cart) throw new HttpError(404, "Cart not found");
    return cart;
};

// Totals are computed from DB prices
const buildCart = async (cart) => {
    const items = await prisma.cartItem.findMany({
        where: { cartId: cart.id },
        include: { product: { include: productInclude } },
        orderBy: { id: "asc" },
    });
    const lines = items.map((i) => {
        const p = toProductDto(i.product);
        const available = i.product.isActive && p.stock >= i.quantity;
        return { productId: i.productId, quantity: i.quantity, unitPrice: p.price, lineTotal: round2(p.price * i.quantity), available, product: p };
    });
    const subtotal = round2(lines.reduce((t, l) => t + l.lineTotal, 0));
    const deliveryCharge = lines.length ? deliveryFor(subtotal) : 0;
    return {
        token: cart.token,
        items: lines,
        itemCount: lines.reduce((t, l) => t + l.quantity, 0),
        subtotal,
        deliveryCharge,
        total: round2(subtotal + deliveryCharge),
        freeDeliveryAbove: config.freeDeliveryAbove,
    };
};

// POST /api/cart  -> create a new guest cart
router.post("/", asyncHandler(async (req, res) => {
    const cart = await prisma.cart.create({ data: { token: crypto.randomBytes(24).toString("hex") } });
    res.status(201).json({ data: await buildCart(cart) });
}));

// GET /api/cart
router.get("/", asyncHandler(async (req, res) => {
    res.json({ data: await buildCart(await getCart(req)) });
}));

// POST /api/cart/items  { productId, quantity }  (adds to existing quantity)
router.post("/items", validate(s.cartItemAdd), asyncHandler(async (req, res) => {
    const cart = await getCart(req);
    const { productId, quantity } = req.valid.body;
    const p = await prisma.product.findFirst({ where: { id: productId, isActive: true }, include: { inventory: true } });
    if (!p) throw new HttpError(404, "Product not found");
    const existing = await prisma.cartItem.findUnique({ where: { cartId_productId: { cartId: cart.id, productId } } });
    const newQty = Math.min((existing?.quantity ?? 0) + quantity, MAX_QTY);
    if ((p.inventory?.quantity ?? 0) < newQty) throw new HttpError(409, `Only ${p.inventory?.quantity ?? 0} in stock`);
    await prisma.cartItem.upsert({
        where: { cartId_productId: { cartId: cart.id, productId } },
        update: { quantity: newQty },
        create: { cartId: cart.id, productId, quantity: newQty },
    });
    res.json({ data: await buildCart(cart) });
}));

// PATCH /api/cart/items/:id  { quantity }  (:id = productId; 0 removes)
router.patch("/items/:id", validate(s.idParams, "params"), validate(s.cartItemSet), asyncHandler(async (req, res) => {
    const cart = await getCart(req);
    const productId = req.valid.params.id;
    const { quantity } = req.valid.body;
    if (quantity === 0) {
        await prisma.cartItem.deleteMany({ where: { cartId: cart.id, productId } });
    } else {
        const p = await prisma.product.findFirst({ where: { id: productId, isActive: true }, include: { inventory: true } });
        if (!p) throw new HttpError(404, "Product not found");
        if ((p.inventory?.quantity ?? 0) < quantity) throw new HttpError(409, `Only ${p.inventory?.quantity ?? 0} in stock`);
        const r = await prisma.cartItem.updateMany({ where: { cartId: cart.id, productId }, data: { quantity } });
        if (r.count === 0) throw new HttpError(404, "Item not in cart");
    }
    res.json({ data: await buildCart(cart) });
}));

// DELETE /api/cart/items/:id
router.delete("/items/:id", validate(s.idParams, "params"), asyncHandler(async (req, res) => {
    const cart = await getCart(req);
    await prisma.cartItem.deleteMany({ where: { cartId: cart.id, productId: req.valid.params.id } });
    res.json({ data: await buildCart(cart) });
}));

module.exports = router;
