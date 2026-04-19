const { PrismaClient } = require("@prisma/client");

// Prevent multiple instances of PrismaClient in development (hot-reload safe)
const globalForPrisma = globalThis;

const prisma = globalForPrisma.prisma || new PrismaClient({
    log: ["query", "error", "warn"],
});

if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma;
}

module.exports = prisma;
