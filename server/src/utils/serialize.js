// Maps a Prisma product (with category, images, inventory) to the shape the Next.js UI expects.
const toProductDto = (p) => {
    const images = [...(p.images || [])].sort((a, b) => Number(b.isPrimary) - Number(a.isPrimary) || a.sortOrder - b.sortOrder);
    const price = Number(p.price);
    const mrp = p.mrp != null ? Number(p.mrp) : null;
    const stock = p.inventory?.quantity ?? 0;
    return {
        id: String(p.id),
        name: p.name,
        slug: p.slug,
        category: p.category?.name,
        categoryId: p.categoryId,
        subcategory: p.subcategory ?? undefined,
        subtitle: p.subtitle ?? undefined,
        description: p.description ?? "",
        details: p.details ?? undefined,
        price,
        originalPrice: mrp && mrp > price ? mrp : undefined,
        discount: mrp && mrp > price ? `${Math.round(((mrp - price) / mrp) * 100)}%` : undefined,
        image: images[0]?.url ?? "",
        images: images.map((i) => i.url),
        imageRecords: images.map((i) => ({ id: i.id, url: i.url, altText: i.altText, isPrimary: i.isPrimary })),
        stock,
        inStock: stock > 0,
        isActive: p.isActive,
    };
};

const productInclude = {
    category: { select: { id: true, name: true } },
    images: true,
    inventory: { select: { quantity: true, lowStockThreshold: true } },
};

module.exports = { toProductDto, productInclude };
