const prisma = require("../prisma");

const getRoot = (req, res) => {
    res.json({ message: "Covering Shop API is running!" });
};

const withTimeout = (promise, ms) =>
    Promise.race([promise, new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms))]);

// GET /health  -> 200 when DB answers SELECT 1, 503 otherwise
const getHealth = async (req, res) => {
    try {
        await withTimeout(prisma.$queryRaw`SELECT 1`, 3000);
        res.json({ status: "ok", database: "up", uptime: Math.round(process.uptime()), timestamp: new Date().toISOString() });
    } catch {
        res.status(503).json({ status: "error", database: "down", timestamp: new Date().toISOString() });
    }
};

module.exports = { getRoot, getHealth };
