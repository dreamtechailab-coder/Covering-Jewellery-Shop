const { PrismaClient, Prisma } = require("@prisma/client");
const config = require("./config");

// Money columns are Decimal(10,2); serialise them as JSON numbers (INR values are small).
Prisma.Decimal.prototype.toJSON = function () {
    return Number(this.toString());
};

// Single shared instance (hot-reload safe)
const globalForPrisma = globalThis;

const prisma =
    globalForPrisma.prisma ||
    new PrismaClient({
        log: config.isProd ? ["error"] : ["warn", "error"],
    });

if (!config.isProd) globalForPrisma.prisma = prisma;

module.exports = prisma;
