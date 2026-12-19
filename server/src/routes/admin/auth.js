const router = require("express").Router();
const bcrypt = require("bcryptjs");
const prisma = require("../../prisma");
const asyncHandler = require("../../utils/asyncHandler");
const HttpError = require("../../utils/httpError");
const validate = require("../../middlewares/validate");
const { loginLimiter } = require("../../middlewares/rateLimit");
const { ADMIN_COOKIE, cookieOptions, signToken, requireAdmin } = require("../../middlewares/auth");
const s = require("../../validators/schemas");

// Pre-computed hash so login timing doesn't reveal whether the username exists
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 12);

const publicAdmin = (a) => ({ id: a.id, username: a.username, role: a.role });

// POST /api/admin/login   (also reachable as /api/admin/auth/login)
router.post("/login", loginLimiter, validate(s.adminLogin), asyncHandler(async (req, res) => {
    const { username, password } = req.valid.body;
    const admin = await prisma.admin.findUnique({ where: { username } });
    const ok = await bcrypt.compare(password, admin ? admin.passwordHash : DUMMY_HASH);
    if (!admin || !ok || !admin.isActive) throw new HttpError(401, "Invalid username or password");
    const token = signToken({ sub: admin.id, role: "admin" });
    res.cookie(ADMIN_COOKIE, token, cookieOptions());
    res.json({ token, admin: publicAdmin(admin) });
}));

// POST /api/admin/logout
router.post("/logout", (req, res) => {
    const { maxAge, ...opts } = cookieOptions();
    res.clearCookie(ADMIN_COOKIE, opts);
    res.json({ message: "Logged out" });
});

// GET /api/admin/me
router.get("/me", requireAdmin, (req, res) => {
    res.json({ admin: publicAdmin(req.admin), data: publicAdmin(req.admin) });
});

module.exports = router;
