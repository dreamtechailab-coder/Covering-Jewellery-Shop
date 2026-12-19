const jwt = require("jsonwebtoken");
const config = require("../config");
const prisma = require("../prisma");
const HttpError = require("../utils/httpError");

const ADMIN_COOKIE = "admin_token";

const cookieOptions = () => ({
    httpOnly: true,
    secure: config.isProd,
    sameSite: config.isProd ? "none" : "lax",
    path: "/",
    maxAge: 24 * 60 * 60 * 1000,
});

const signToken = (payload) => jwt.sign(payload, config.jwtSecret, { expiresIn: config.jwtExpiresIn });

const readToken = (req, cookieName) => {
    const h = req.headers.authorization;
    if (h && h.startsWith("Bearer ")) return h.slice(7);
    return cookieName ? req.cookies?.[cookieName] : null;
};

const verify = (token) => {
    try {
        return jwt.verify(token, config.jwtSecret);
    } catch {
        return null;
    }
};

// Admin guard. Cookie-authenticated mutations also need a custom header (CSRF defence:
// cross-origin pages can't send it without passing the CORS preflight).
const requireAdmin = async (req, res, next) => {
    const fromHeader = req.headers.authorization?.startsWith("Bearer ");
    const payload = verify(readToken(req, ADMIN_COOKIE) || "");
    if (!payload || payload.role !== "admin") return next(new HttpError(401, "Admin authentication required"));
    if (!fromHeader && !["GET", "HEAD", "OPTIONS"].includes(req.method) && req.headers["x-requested-with"] !== "fetch") {
        return next(new HttpError(403, "Missing X-Requested-With header"));
    }
    try {
        const admin = await prisma.admin.findUnique({ where: { id: payload.sub }, select: { id: true, username: true, role: true, isActive: true } });
        if (!admin || !admin.isActive) return next(new HttpError(401, "Admin authentication required"));
        req.admin = admin;
    } catch (e) {
        return next(e);
    }
    next();
};

const requireCustomer = (req, res, next) => {
    const payload = verify(readToken(req) || "");
    if (!payload || payload.role !== "customer") return next(new HttpError(401, "Customer authentication required"));
    req.customer = { id: payload.sub };
    next();
};

module.exports = { ADMIN_COOKIE, cookieOptions, signToken, requireAdmin, requireCustomer };
