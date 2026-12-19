const router = require("express").Router();
const prisma = require("../prisma");
const asyncHandler = require("../utils/asyncHandler");
const HttpError = require("../utils/httpError");
const validate = require("../middlewares/validate");
const s = require("../validators/schemas");
const { toProductDto, productInclude } = require("../utils/serialize");

// GET /api/categories
router.get("/categories", asyncHandler(async (req, res) => {
    const cats = await prisma.category.findMany({ where: { isActive: true }, orderBy: { name: "asc" } });
    const subs = await prisma.product.groupBy({ by: ["categoryId", "subcategory"], where: { isActive: true, subcategory: { not: null } } });
    res.json({ data: cats.map((c) => ({ ...c, subcategories: subs.filter((x) => x.categoryId === c.id).map((x) => x.subcategory) })) });
}));

// GET /api/products?category=&subcategory=&search=&page=&limit=
router.get("/products", validate(s.productQuery, "query"), asyncHandler(async (req, res) => {
    const { category, subcategory, search, page, limit } = req.valid.query;
    const where = { isActive: true, category: { isActive: true } };
    if (category) where.category = { ...where.category, name: { equals: category, mode: "insensitive" } };
    if (subcategory) where.subcategory = subcategory;
    if (search) {
        where.OR = ["name", "subtitle", "description"].map((f) => ({ [f]: { contains: search, mode: "insensitive" } }))
            .concat([{ category: { name: { contains: search, mode: "insensitive" } } }]);
    }
    const [total, rows] = await Promise.all([
        prisma.product.count({ where }),
        prisma.product.findMany({ where, include: productInclude, orderBy: { id: "asc" }, skip: (page - 1) * limit, take: limit }),
    ]);
    res.json({ data: rows.map(toProductDto), meta: { total, page, limit } });
}));

// GET /api/products/:id
router.get("/products/:id", validate(s.idParams, "params"), asyncHandler(async (req, res) => {
    const p = await prisma.product.findFirst({ where: { id: req.valid.params.id, isActive: true }, include: productInclude });
    if (!p) throw new HttpError(404, "Product not found");
    res.json({ data: toProductDto(p) });
}));

module.exports = router;
