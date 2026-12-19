const { z } = require("zod");

const mobile = z.string().trim().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number");
const pincode = z.string().trim().regex(/^[1-9]\d{5}$/, "Enter a valid 6-digit pincode");
const text = (min, max, label) => z.string().trim().min(min, `${label} is required`).max(max, `${label} is too long`);
const optEmail = z.preprocess((v) => (v === "" || v == null ? undefined : v), z.string().trim().email("Invalid email").max(150).optional());
const optCoord = (min, max) =>
    z.preprocess((v) => (v === "" || v == null ? undefined : v), z.coerce.number().min(min).max(max).optional());
const id = z.coerce.number().int().positive();
const imageUrl = z
    .string()
    .trim()
    .max(1000)
    .refine((u) => /^https?:\/\//i.test(u) || u.startsWith("/assets/"), "Image URL must be http(s) or start with /assets/");

const address = z.object({
    fullName: text(2, 120, "Full name"),
    mobile,
    doorNo: text(1, 50, "Door number"),
    street: text(2, 150, "Street"),
    area: text(2, 100, "Area"),
    city: text(2, 100, "City"),
    state: text(2, 100, "State"),
    pincode,
    latitude: optCoord(-90, 90),
    longitude: optCoord(-180, 180),
    isDefault: z.boolean().optional(),
});

const orderItem = z.object({ productId: id, quantity: z.coerce.number().int().min(1).max(20) });

module.exports = {
    id,
    idParams: z.object({ id }),
    adminLogin: z.object({
        username: z.string({ error: "Username is required" }).trim().min(1, "Username is required").max(60),
        password: z.string({ error: "Password is required" }).min(1, "Password is required").max(200),
    }),

    productQuery: z.object({
        category: z.string().trim().max(100).optional(),
        subcategory: z.string().trim().max(100).optional(),
        search: z.string().trim().max(100).optional(),
        page: z.coerce.number().int().min(1).default(1),
        limit: z.coerce.number().int().min(1).max(100).default(50),
        includeInactive: z.enum(["true", "false"]).optional(),
    }),

    productCreate: z.object({
        categoryId: id,
        name: text(2, 200, "Name"),
        subtitle: z.string().trim().max(200).optional(),
        subcategory: z.string().trim().max(100).optional(),
        description: z.string().trim().max(5000).optional(),
        details: z.record(z.string(), z.string().max(200)).optional(),
        price: z.coerce.number().positive().max(10000000),
        mrp: z.coerce.number().positive().max(10000000).optional(),
        isActive: z.boolean().optional(),
        stock: z.coerce.number().int().min(0).max(100000).default(0),
        images: z.array(z.object({ url: imageUrl, altText: z.string().max(200).optional() })).max(10).optional(),
    }),
    productUpdate: z
        .object({
            categoryId: id,
            name: text(2, 200, "Name"),
            subtitle: z.string().trim().max(200).nullable(),
            subcategory: z.string().trim().max(100).nullable(),
            description: z.string().trim().max(5000).nullable(),
            details: z.record(z.string(), z.string().max(200)).nullable(),
            mrp: z.coerce.number().positive().max(10000000).nullable(),
            isActive: z.boolean(),
        })
        .partial(),
    pricePatch: z.object({ price: z.coerce.number().positive().max(10000000), mrp: z.coerce.number().positive().max(10000000).nullable().optional() }),
    stockPatch: z.object({ quantity: z.coerce.number().int().min(0).max(100000), lowStockThreshold: z.coerce.number().int().min(0).optional() }),
    imageCreate: z.object({ url: imageUrl, altText: z.string().max(200).optional(), isPrimary: z.boolean().optional() }),
    categoryCreate: z.object({ name: text(2, 100, "Name"), description: z.string().max(1000).optional(), isActive: z.boolean().optional() }),
    categoryUpdate: z.object({ name: text(2, 100, "Name"), description: z.string().max(1000).nullable(), isActive: z.boolean() }).partial(),

    customerCreate: z.object({ name: text(2, 120, "Name"), mobile, email: optEmail }),
    address,
    addressUpdate: address.partial(),

    cartItemAdd: z.object({ productId: id, quantity: z.coerce.number().int().min(1).max(20).default(1) }),
    cartItemSet: z.object({ quantity: z.coerce.number().int().min(0).max(20) }),

    orderCreate: z
        .object({
            cartToken: z.string().max(64).optional(),
            items: z.array(orderItem).min(1).max(50).optional(),
            customer: z.object({ name: text(2, 120, "Name"), mobile, email: optEmail }),
            address: address.omit({ fullName: true, mobile: true, isDefault: true }),
            paymentMethod: z.enum(["COD", "UPI", "CARD", "BANK_TRANSFER"]).default("COD"),
            notes: z.string().trim().max(500).optional(),
            idempotencyKey: z.string().trim().min(8).max(64).optional(),
        })
        .refine((o) => o.cartToken || o.items, { message: "Provide cartToken or items", path: ["items"] }),
    orderLookup: z.object({ orderNumber: z.string().trim().min(5).max(30), mobile }),
    orderQuery: z.object({
        status: z.enum(["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"]).optional(),
        search: z.string().trim().max(60).optional(),
        page: z.coerce.number().int().min(1).default(1),
        limit: z.coerce.number().int().min(1).max(100).default(20),
    }),
    orderStatus: z.object({
        status: z.enum(["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"]),
        note: z.string().trim().max(500).optional(),
    }),
    paymentPatch: z.object({
        status: z.enum(["PENDING", "PAID", "FAILED", "REFUNDED"]),
        transactionRef: z.string().trim().max(100).optional(),
    }),
};
