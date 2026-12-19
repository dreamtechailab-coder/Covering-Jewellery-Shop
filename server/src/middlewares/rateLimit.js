const { rateLimit } = require("express-rate-limit");

const make = (windowMs, limit, message, extra = {}) =>
    rateLimit({
        windowMs,
        limit,
        ...extra,
        standardHeaders: true,
        legacyHeaders: false,
        message: { status: "error", statusCode: 429, message },
    });

module.exports = {
    loginLimiter: make(15 * 60 * 1000, 5, "Too many login attempts. Try again in 15 minutes.", { skipSuccessfulRequests: true }),
    orderLimiter: make(60 * 1000, Number(process.env.ORDER_RATE_LIMIT) || 10, "Too many order requests. Please slow down."),
    apiLimiter: make(60 * 1000, 300, "Too many requests."),
};
