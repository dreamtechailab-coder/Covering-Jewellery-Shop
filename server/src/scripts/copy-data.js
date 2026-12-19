// Copies all rows from the SOURCE database to an EMPTY TARGET database (same Prisma schema).
//   SOURCE: DATABASE_URL from server/.env            (or SOURCE_URL env override)
//   TARGET: DIRECT_URL  from server/.env.supabase    (or TARGET_URL env override)
// Safe by design: read-only on the source, refuses to write into a non-empty target,
// never prints connection strings, resets id sequences afterwards.
//   node src/scripts/copy-data.js            -> dry run (counts only)
//   node src/scripts/copy-data.js --apply    -> copy
const path = require("path");
const dotenv = require("dotenv");
const { PrismaClient, Prisma } = require("@prisma/client");

const envSrc = dotenv.parse(require("fs").readFileSync(path.join(__dirname, "../../.env")));
let envTgt = {};
try { envTgt = dotenv.parse(require("fs").readFileSync(path.join(__dirname, "../../.env.supabase"))); } catch { /* optional */ }

const sourceUrl = process.env.SOURCE_URL || envSrc.DATABASE_URL;
const targetUrl = process.env.TARGET_URL || envTgt.DIRECT_URL || envTgt.DATABASE_URL;
if (!sourceUrl || !targetUrl) {
    console.error("Need a source (server/.env DATABASE_URL) and a target (server/.env.supabase DIRECT_URL, or TARGET_URL).");
    process.exit(1);
}
const hostOf = (u) => { try { const x = new URL(u); return `${x.hostname}:${x.port || 5432}${x.pathname}`; } catch { return "?"; } };
if (hostOf(sourceUrl) === hostOf(targetUrl)) {
    console.error("Source and target are the same database. Aborting.");
    process.exit(1);
}

const src = new PrismaClient({ datasourceUrl: sourceUrl });
const tgt = new PrismaClient({ datasourceUrl: targetUrl });
const apply = process.argv.includes("--apply");

// Parents before children (foreign keys)
const ORDER = [
    ["category", "Category"], ["admin", "Admin"], ["customer", "Customer"], ["product", "Product"],
    ["address", "Address"], ["productImage", "ProductImage"], ["inventory", "Inventory"],
    ["cart", "Cart"], ["cartItem", "CartItem"], ["order", "Order"], ["orderItem", "OrderItem"],
    ["payment", "Payment"], ["orderStatusHistory", "OrderStatusHistory"], ["employees", "employees"],
];

(async () => {
    console.log(`Source: ${hostOf(sourceUrl)}\nTarget: ${hostOf(targetUrl)}\nMode  : ${apply ? "APPLY" : "dry run"}\n`);

    // Target must be empty
    const nonEmpty = [];
    for (const [m, label] of ORDER) {
        const n = await tgt[m].count();
        if (n > 0) nonEmpty.push(`${label}(${n})`);
    }
    if (nonEmpty.length) {
        console.error(`Target is not empty: ${nonEmpty.join(", ")}. Aborting - nothing was written.`);
        process.exitCode = 2;
        return;
    }

    const data = {};
    for (const [m, label] of ORDER) {
        data[m] = await src[m].findMany({ orderBy: { id: "asc" } });
        console.log(`  ${label.padEnd(20)} ${data[m].length} rows`);
    }
    if (!apply) return console.log("\nDry run only. Re-run with --apply to copy.");

    await tgt.$transaction(async (tx) => {
        for (const [m] of ORDER) {
            let rows = data[m];
            if (!rows.length) continue;
            if (m === "product") rows = rows.map((r) => ({ ...r, details: r.details === null ? Prisma.DbNull : r.details }));
            await tx[m].createMany({ data: rows });
        }
        // keep auto-increment ids ahead of the copied ones
        for (const [, label] of ORDER) {
            await tx.$executeRawUnsafe(
                `SELECT setval(pg_get_serial_sequence('"${label}"', 'id'), COALESCE((SELECT MAX(id) FROM "${label}"), 0) + 1, false)`
            );
        }
    }, { timeout: 120000 });

    console.log("\nVerifying counts...");
    let ok = true;
    for (const [m, label] of ORDER) {
        const n = await tgt[m].count();
        const same = n === data[m].length;
        ok = ok && same;
        console.log(`  ${label.padEnd(20)} ${n} ${same ? "OK" : "MISMATCH"}`);
    }
    console.log(ok ? "\nCopy complete and verified." : "\nCOUNT MISMATCH - investigate.");
    if (!ok) process.exitCode = 3;
})()
    .catch((e) => { console.error("Failed:", String(e.message).split("\n").slice(-2).join(" ")); process.exitCode = 1; })
    .finally(async () => { await src.$disconnect(); await tgt.$disconnect(); });
