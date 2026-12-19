const router = require("express").Router();
const prisma = require("../prisma");
const asyncHandler = require("../utils/asyncHandler");
const HttpError = require("../utils/httpError");
const validate = require("../middlewares/validate");
const { requireCustomer, signToken } = require("../middlewares/auth");
const s = require("../validators/schemas");

// POST /api/customers  -> create customer; returns a customer token for self-service endpoints.
// Existing mobile numbers are rejected (no OTP verification exists, so we never hand out access to them).
router.post("/", validate(s.customerCreate), asyncHandler(async (req, res) => {
    const { name, mobile, email } = req.valid.body;
    if (await prisma.customer.findUnique({ where: { mobile } })) throw new HttpError(409, "A customer with this mobile number already exists");
    const customer = await prisma.customer.create({ data: { name, mobile, email } });
    res.status(201).json({ data: customer, token: signToken({ sub: customer.id, role: "customer" }) });
}));

// GET /api/customers/me
router.get("/me", requireCustomer, asyncHandler(async (req, res) => {
    const c = await prisma.customer.findUnique({ where: { id: req.customer.id }, include: { addresses: true } });
    if (!c) throw new HttpError(404, "Customer not found");
    res.json({ data: c });
}));

// POST /api/customers/me/addresses
router.post("/me/addresses", requireCustomer, validate(s.address), asyncHandler(async (req, res) => {
    const data = req.valid.body;
    const created = await prisma.$transaction(async (tx) => {
        if (data.isDefault) await tx.address.updateMany({ where: { customerId: req.customer.id }, data: { isDefault: false } });
        return tx.address.create({ data: { ...data, customerId: req.customer.id } });
    });
    res.status(201).json({ data: created });
}));

// PATCH /api/customers/me/addresses/:id
router.patch("/me/addresses/:id", requireCustomer, validate(s.idParams, "params"), validate(s.addressUpdate), asyncHandler(async (req, res) => {
    const data = req.valid.body;
    const id = req.valid.params.id;
    const result = await prisma.$transaction(async (tx) => {
        const own = await tx.address.findFirst({ where: { id, customerId: req.customer.id } });
        if (!own) throw new HttpError(404, "Address not found");
        if (data.isDefault) await tx.address.updateMany({ where: { customerId: req.customer.id }, data: { isDefault: false } });
        return tx.address.update({ where: { id }, data });
    });
    res.json({ data: result });
}));

module.exports = router;
