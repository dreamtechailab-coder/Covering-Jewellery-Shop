const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const config = require("./config");
const errorHandler = require("./middlewares/error");
const notFound = require("./middlewares/notFound");
const { apiLimiter } = require("./middlewares/rateLimit");
const healthRoutes = require("./routes/health");

const app = express();

if (config.isProd) app.set("trust proxy", 1);
app.disable("x-powered-by");

app.use(
    cors({
        origin(origin, cb) {
            // allow non-browser clients (no Origin header) and configured origins
            if (!origin || config.corsOrigins.includes(origin)) return cb(null, true);
            cb(null, false);
        },
        credentials: true,
        allowedHeaders: ["Content-Type", "Authorization", "X-Cart-Token", "X-Requested-With"],
    })
);
app.use(express.json({ limit: "100kb" }));
app.use(cookieParser());
app.use((req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Cache-Control", "no-store");
    next();
});

app.use("/", healthRoutes);

app.use("/api", apiLimiter);
app.use("/api", require("./routes/catalog"));
app.use("/api/cart", require("./routes/cart"));
app.use("/api/customers", require("./routes/customers"));
app.use("/api/orders", require("./routes/orders"));
app.use("/api/admin", require("./routes/admin"));

app.use(notFound);
app.use(errorHandler);

module.exports = app;
