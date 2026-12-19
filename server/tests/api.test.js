// Integration tests. Run against a LIVE server on a TEST database:
//   BASE_URL=http://localhost:5000 node --test tests/
require("dotenv").config({ quiet: true });
const { test } = require("node:test");
const assert = require("node:assert/strict");

const BASE = process.env.BASE_URL || "http://localhost:5000";
const ORIGIN = (process.env.CORS_ORIGIN || "http://localhost:3000").split(",")[0];
let cookie = "";

const call = async (method, path, body, headers = {}) => {
    const res = await fetch(BASE + path, {
        method,
        headers: { "Content-Type": "application/json", Origin: ORIGIN, "X-Requested-With": "fetch", ...headers },
        body: body ? JSON.stringify(body) : undefined,
    });
    const sc = res.headers.get("set-cookie");
    if (sc) cookie = sc.split(";")[0];
    return { status: res.status, body: await res.json().catch(() => ({})) };
};
const admin = (m, p, b) => call(m, p, b, { Cookie: cookie });

const customer = { name: "Test Buyer", mobile: "9876543210", email: "buyer@example.com" };
const address = { doorNo: "12", street: "Main Street", area: "Anna Nagar", city: "Chennai", state: "Tamil Nadu", pincode: "600040", latitude: 13.0827, longitude: 80.2707 };
let productId, stockBefore, orderNumber, orderId;

test("health returns 200 + db up", async () => {
    const r = await call("GET", "/health");
    assert.equal(r.status, 200);
    assert.equal(r.body.database, "up");
});

test("unknown route -> JSON 404", async () => {
    const r = await call("GET", "/api/nothing");
    assert.equal(r.status, 404);
    assert.equal(r.body.status, "error");
});

test("catalog: list, filter, search, detail", async () => {
    const all = await call("GET", "/api/products");
    assert.equal(all.status, 200);
    assert.ok(all.body.data.length >= 5);
    const best = [...all.body.data].sort((x, y) => y.stock - x.stock)[0]; // test independent of leftover stock
    productId = Number(best.id);
    const bangles = await call("GET", "/api/products?category=bangles");
    assert.ok(bangles.body.data.length >= 1 && bangles.body.data.every((p) => p.category === "Bangles"));
    const s = await call("GET", "/api/products?search=pendant");
    assert.ok(s.body.data.some((p) => p.name.includes("Pendant")));
    const one = await call("GET", `/api/products/${productId}`);
    assert.equal(one.status, 200);
    assert.equal(typeof one.body.data.price, "number");
    assert.equal((await call("GET", "/api/products/999999")).status, 404);
    assert.equal((await call("GET", "/api/products/abc")).status, 400);
    assert.ok((await call("GET", "/api/categories")).body.data.length >= 4);
});

test("admin routes require auth", async () => {
    assert.equal((await call("GET", "/api/admin/dashboard")).status, 401);
    assert.equal((await call("GET", "/api/admin/orders")).status, 401);
    assert.equal((await call("POST", "/api/admin/products", {})).status, 401);
});

test("cart: add, update, remove, totals from DB", async () => {
    const c = await call("POST", "/api/cart");
    assert.equal(c.status, 201);
    const t = { "x-cart-token": c.body.data.token };
    let r = await call("POST", "/api/cart/items", { productId, quantity: 2, price: 1 }, t); // client price ignored
    assert.equal(r.status, 200);
    assert.equal(r.body.data.itemCount, 2);
    assert.equal(r.body.data.subtotal, r.body.data.items[0].unitPrice * 2);
    r = await call("PATCH", `/api/cart/items/${productId}`, { quantity: 3 }, t);
    assert.equal(r.body.data.itemCount, 3);
    r = await call("PATCH", `/api/cart/items/${productId}`, { quantity: 9999 }, t);
    assert.equal(r.status, 400);
    r = await call("DELETE", `/api/cart/items/${productId}`, null, t);
    assert.equal(r.body.data.itemCount, 0);
});

test("order validation rejects bad mobile / pincode / empty", async () => {
    const bad = await call("POST", "/api/orders", { items: [{ productId, quantity: 1 }], customer: { ...customer, mobile: "123" }, address: { ...address, pincode: "12" } });
    assert.equal(bad.status, 400);
    assert.ok(bad.body.details.length >= 2);
    assert.equal((await call("POST", "/api/orders", { customer, address })).status, 400);
});

test("order: placed with DB prices, stock decremented, snapshot saved", async () => {
    stockBefore = (await call("GET", `/api/products/${productId}`)).body.data.stock;
    const key = "idem-" + Date.now();
    const body = { items: [{ productId, quantity: 2, unitPrice: 1 }], customer, address, idempotencyKey: key };
    const r = await call("POST", "/api/orders", body);
    assert.equal(r.status, 201, JSON.stringify(r.body));
    const o = r.body.data;
    orderNumber = o.orderNumber; orderId = o.id;
    const p = (await call("GET", `/api/products/${productId}`)).body.data;
    assert.equal(o.items[0].unitPrice, p.price, "price must come from DB");
    assert.equal(o.items[0].productName, p.name);
    assert.equal(o.subtotal, p.price * 2);
    assert.equal(o.total, o.subtotal + o.deliveryCharge);
    assert.equal(o.shipCity, "Chennai");
    assert.equal(o.status, "PENDING");
    assert.equal(o.history.length, 1);
    assert.equal(p.stock, stockBefore - 2);
    // duplicate submission
    const dup = await call("POST", "/api/orders", body);
    assert.equal(dup.status, 200);
    assert.equal(dup.body.duplicate, true);
    assert.equal(dup.body.data.orderNumber, orderNumber);
    assert.equal((await call("GET", `/api/products/${productId}`)).body.data.stock, stockBefore - 2, "no double decrement");
});

test("order: insufficient stock rejected, nothing changes", async () => {
    const r = await call("POST", "/api/orders", { items: Array.from({ length: 50 }, () => ({ productId, quantity: 20 })), customer, address }); // 1000 units > any stock
    assert.equal(r.status, 409);
    assert.equal((await call("GET", `/api/products/${productId}`)).body.data.stock, stockBefore - 2);
});

test("order: concurrent orders never oversell", async () => {
    const p = (await call("GET", `/api/products/${productId}`)).body.data;
    const n = 6, qty = Math.ceil(p.stock / 3) > 20 ? 20 : Math.ceil(p.stock / 3);
    const rs = await Promise.all(Array.from({ length: n }, () => call("POST", "/api/orders", { items: [{ productId, quantity: qty }], customer, address })));
    const ok = rs.filter((r) => r.status === 201).length;
    const after = (await call("GET", `/api/products/${productId}`)).body.data.stock;
    assert.ok(after >= 0);
    assert.equal(after, p.stock - ok * qty);
});

test("order lookup by number + mobile", async () => {
    assert.equal((await call("POST", "/api/orders/lookup", { orderNumber, mobile: customer.mobile })).status, 200);
    assert.equal((await call("POST", "/api/orders/lookup", { orderNumber, mobile: "9000000000" })).status, 404);
});

test("admin login: wrong password rejected, correct accepted", async () => {
    const bad = await call("POST", "/api/admin/auth/login", { username: process.env.ADMIN_USERNAME, password: "wrong-password" });
    assert.equal(bad.status, 401);
    const ok = await call("POST", "/api/admin/auth/login", { username: process.env.ADMIN_USERNAME, password: process.env.ADMIN_PASSWORD });
    assert.equal(ok.status, 200, JSON.stringify(ok.body));
    assert.ok(cookie.startsWith("admin_token="));
    assert.ok(ok.body.token && ok.body.admin.username === process.env.ADMIN_USERNAME && ok.body.admin.passwordHash === undefined);
    const me = await admin("GET", "/api/admin/me");
    assert.equal(me.status, 200);
    assert.equal(me.body.admin.role, "ADMIN");
    assert.equal((await call("POST", "/api/admin/login", { username: "", password: "" })).status, 400);
});

test("admin: dashboard excludes cancelled orders", async () => {
    const d = (await admin("GET", "/api/admin/dashboard")).body.data;
    assert.ok(d.totalOrders >= 1 && d.totalProducts >= 5 && d.totalCustomers >= 1);
    assert.ok(d.pendingOrders >= 1);
    assert.ok(d.totalSales > 0);
    assert.ok(Array.isArray(d.recentOrders));
});

test("admin: orders list/detail, status workflow, cancel restocks", async () => {
    const list = await admin("GET", "/api/admin/orders?status=PENDING");
    assert.ok(list.body.data.length >= 1);
    const det = await admin("GET", `/api/admin/orders/${orderId}`);
    assert.equal(det.body.data.customer.mobile, customer.mobile);
    assert.equal((await admin("PATCH", `/api/admin/orders/${orderId}/status`, { status: "DELIVERED" })).status, 409, "illegal jump");
    const before = (await call("GET", `/api/products/${productId}`)).body.data.stock;
    const sales0 = (await admin("GET", "/api/admin/dashboard")).body.data.totalSales;
    const c = await admin("PATCH", `/api/admin/orders/${orderId}/status`, { status: "CANCELLED", note: "test" });
    assert.equal(c.status, 200);
    assert.equal(c.body.data.payments[0].status, "FAILED");
    assert.equal((await call("GET", `/api/products/${productId}`)).body.data.stock, before + 2, "stock returned");
    const sales1 = (await admin("GET", "/api/admin/dashboard")).body.data.totalSales;
    assert.ok(sales1 < sales0, "cancelled order removed from sales");
    assert.equal((await admin("PATCH", `/api/admin/orders/${orderId}/status`, { status: "PENDING" })).status, 409);
});

test("customer can cancel only early-stage orders; full delivery flow", async () => {
    const r = await call("POST", "/api/orders", { items: [{ productId, quantity: 1 }], customer, address });
    assert.equal(r.status, 201);
    const o = r.body.data;
    for (const s of ["CONFIRMED", "PROCESSING", "SHIPPED"]) assert.equal((await admin("PATCH", `/api/admin/orders/${o.id}/status`, { status: s })).status, 200);
    const cancel = await call("POST", "/api/orders/cancel", { orderNumber: o.orderNumber, mobile: customer.mobile });
    assert.equal(cancel.status, 409);
    const d = await admin("PATCH", `/api/admin/orders/${o.id}/status`, { status: "DELIVERED" });
    assert.equal(d.body.data.payments[0].status, "PAID");
    assert.equal(d.body.data.history.length, 5);
});

test("admin: product create / edit / price / stock / images / deactivate", async () => {
    const cat = (await admin("GET", "/api/admin/categories")).body.data[0];
    assert.equal((await admin("POST", "/api/admin/products", { categoryId: cat.id, name: "x", price: -5 })).status, 400);
    const c = await admin("POST", "/api/admin/products", { categoryId: cat.id, name: "Test Ring Zz", price: 120, mrp: 150, stock: 4, images: [{ url: "/assets/img1 (1).jpg" }] });
    assert.equal(c.status, 201, JSON.stringify(c.body));
    const id = c.body.data.id;
    assert.equal(c.body.data.discount, "20%");
    assert.equal((await admin("PATCH", `/api/admin/products/${id}`, { name: "Test Ring Zz 2" })).body.data.name, "Test Ring Zz 2");
    assert.equal((await admin("PATCH", `/api/admin/products/${id}/price`, { price: 130 })).body.data.price, 130);
    assert.equal((await admin("PATCH", `/api/admin/products/${id}/stock`, { quantity: 9 })).body.data.stock, 9);
    const im = await admin("POST", `/api/admin/products/${id}/images`, { url: "https://example.com/a.jpg", isPrimary: true });
    assert.equal(im.body.data.image, "https://example.com/a.jpg");
    assert.equal((await admin("POST", `/api/admin/products/${id}/images`, { url: "javascript:alert(1)" })).status, 400);
    const imgId = im.body.data.imageRecords.find((x) => x.url.includes("example.com")).id;
    assert.equal((await admin("DELETE", `/api/admin/products/${id}/images/${imgId}`)).status, 200);
    assert.equal((await admin("DELETE", `/api/admin/products/${id}`)).status, 200);
    assert.equal((await call("GET", `/api/products/${id}`)).status, 404, "deactivated hidden from public");
});

test("customer self-service: create, add/update address, no duplicate mobile", async () => {
    const m = "9" + String(Date.now()).slice(-9);
    const c = await call("POST", "/api/customers", { name: "New Cust", mobile: m });
    assert.equal(c.status, 201);
    const auth = { Authorization: `Bearer ${c.body.token}` };
    const a = await call("POST", "/api/customers/me/addresses", { fullName: "New Cust", mobile: m, ...address, isDefault: true }, auth);
    assert.equal(a.status, 201);
    const u = await call("PATCH", `/api/customers/me/addresses/${a.body.data.id}`, { city: "Madurai" }, auth);
    assert.equal(u.body.data.city, "Madurai");
    assert.equal((await call("GET", "/api/customers/me", null, auth)).body.data.addresses.length, 1);
    assert.equal((await call("POST", "/api/customers", { name: "Dup", mobile: m })).status, 409);
    assert.equal((await call("GET", "/api/customers/me")).status, 401);
});

test("admin: logout clears session; login rate limit kicks in", async () => {
    await admin("POST", "/api/admin/auth/logout");
    cookie = "";
    assert.equal((await admin("GET", "/api/admin/dashboard")).status, 401);
    let last;
    for (let i = 0; i < 8; i++) last = await call("POST", "/api/admin/auth/login", { username: "nobody", password: "nope" });
    assert.equal(last.status, 429);
});
