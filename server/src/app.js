const express = require("express");
const cors = require("cors");
const errorHandler = require("./middlewares/error");
const healthRoutes = require("./routes/health");

const app = express();

// Global Middlewares
app.use(cors());
app.use(express.json());

// Main Routes
app.use("/", healthRoutes);

// ─── Add new routes below this line ──────────────────────────
// example:
// const productRoutes = require("./routes/products");
// app.use("/api/products", productRoutes);

// Global Error Handler (must be the last middleware)
app.use(errorHandler);

module.exports = app;
