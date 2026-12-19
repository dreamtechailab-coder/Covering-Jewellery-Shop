require("dotenv").config({ quiet: true });

const env = process.env.NODE_ENV || "development";
const isProd = env === "production";

const config = {
    env,
    isProd,
    port: Number(process.env.PORT) || 5000,
    corsOrigins: (process.env.CORS_ORIGIN || process.env.CLIENT_URL || "http://localhost:3000")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1d",
    deliveryCharge: Number(process.env.DELIVERY_CHARGE ?? 50),
    freeDeliveryAbove: Number(process.env.FREE_DELIVERY_ABOVE ?? 1000),
};

if (!config.jwtSecret || config.jwtSecret.length < 32) {
    throw new Error("JWT_SECRET must be set (min 32 chars). See server/.env.example");
}

module.exports = config;
