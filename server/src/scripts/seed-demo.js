// Inserts the prototype catalog (from the original Next.js page) if the Product table is empty.
require("../config");
const prisma = require("../prisma");
const { slugify } = require("../utils/slug");

const A = (n) => `/assets/img1 (${n}).jpg`;
const DATA = [
    { name: "American Diamond Ony", category: "Bangles", subcategory: "American Diamond", price: 900, mrp: 1000, imgs: [1, 2, 3, 4], subtitle: "One Gram Gold Covering - Wedding Combo", description: "One gram gold covering wedding combo bangles crafted with American Diamond stones. Perfect for bridal and traditional occasions.", details: { color: "Gold", stone: "American Diamond", type: "Wedding Combo", coating: "One Gram Gold" } },
    { name: "Small Gold Chain", category: "Chains", subcategory: "Daily Wear Chains", price: 200, mrp: 210, imgs: [2, 1, 3], subtitle: "Daily Wear Collection", description: "Elegant small gold chain for daily wear. High-quality polish ensures long-lasting shine.", details: { color: "Gold", material: "Premium Alloy", type: "Daily Wear", coating: "High Polish" } },
    { name: "Large Necklace Set", category: "Necklaces", subcategory: "Short Necklaces", price: 350, mrp: 380, imgs: [3, 4, 5], subtitle: "Festive Collection", description: "Stunning large necklace set for grand events. Traditional design with a modern touch.", details: { color: "Gold", stone: "Semi-Precious", type: "Festive Wear", coating: "Matt Finish" } },
    { name: "Classic Bangle Pair", category: "Bangles", subcategory: "Antique Bangles", price: 450, mrp: 500, imgs: [4, 1], subtitle: "Traditional Heritage", description: "Classic pair of bangles with intricate carvings. Ideal for ethnic outfits.", details: { color: "Gold", stone: "None", type: "Ethnic Wear", coating: "Antique Gold" } },
    { name: "Intricate Pendant", category: "Pendants", subcategory: "Fashion Pendants", price: 150, mrp: 165, imgs: [5, 2], subtitle: "Minimalist Charm", description: "Delicately designed pendant with floral patterns. Lightweight and beautiful.", details: { color: "Gold", stone: "Zircon", type: "Casual Wear", coating: "Smooth Finish" } },
];

(async () => {
    if ((await prisma.product.count()) > 0) return console.log("Products already exist - demo seed skipped.");
    for (const d of DATA) {
        const cat = await prisma.category.upsert({ where: { slug: slugify(d.category) }, update: {}, create: { name: d.category, slug: slugify(d.category) } });
        await prisma.product.create({
            data: {
                categoryId: cat.id, name: d.name, slug: slugify(d.name), subtitle: d.subtitle, subcategory: d.subcategory,
                description: d.description, details: d.details, price: d.price, mrp: d.mrp,
                inventory: { create: { quantity: 25 } },
                images: { create: d.imgs.map((n, i) => ({ url: A(n), altText: d.name, sortOrder: i, isPrimary: i === 0 })) },
            },
        });
    }
    console.log(`Seeded ${DATA.length} demo products.`);
})()
    .catch((e) => { console.error("Seed failed:", e.message.split("\n").pop()); process.exitCode = 1; })
    .finally(() => prisma.$disconnect());
