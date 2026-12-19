// Idempotent admin seed:  npx prisma db seed   (or: npm run seed:admin)
// Reads ADMIN_USERNAME / ADMIN_PASSWORD from server/.env; safe to run repeatedly.
// There is only ever ONE admin row (Admin.singleton is unique), so re-running updates it.
require("dotenv").config({ quiet: true });
const bcrypt = require("bcryptjs");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

(async () => {
    const username = (process.env.ADMIN_USERNAME || "").trim();
    const password = process.env.ADMIN_PASSWORD || "";
    if (!username || password.length < 8) {
        throw new Error("Set ADMIN_USERNAME and ADMIN_PASSWORD (min 8 chars) in server/.env");
    }
    const passwordHash = await bcrypt.hash(password, 12);
    const admin = await prisma.admin.upsert({
        where: { singleton: true },
        update: { username, passwordHash, isActive: true },
        create: { username, passwordHash, role: "ADMIN" },
    });
    console.log("\n==============================================");
    console.log(" ZAYNORA admin seeded (password stored as bcrypt hash)");
    console.log(`   Username : ${admin.username}`);
    console.log(`   Password : ${password}`);
    console.log(`   Role     : ${admin.role}   Active: ${admin.isActive}`);
    console.log("==============================================\n");
})()
    .catch((e) => { console.error("Seed failed:", e.message.split("\n").pop()); process.exitCode = 1; })
    .finally(() => prisma.$disconnect());
