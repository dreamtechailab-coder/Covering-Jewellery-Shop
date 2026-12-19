import type { Product } from "@/components/products/ProductCard";

export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000").replace(/\/$/, "");

export class ApiError extends Error {
    status: number;
    details?: { field: string; message: string }[];
    constructor(status: number, message: string, details?: { field: string; message: string }[]) {
        super(message);
        this.status = status;
        this.details = details;
    }
}

interface Opts {
    method?: string;
    body?: unknown;
    cartToken?: string | null;
    admin?: boolean;
}

async function request<T>(path: string, { method = "GET", body, cartToken, admin }: Opts = {}): Promise<T> {
    const headers: Record<string, string> = {};
    if (body !== undefined) headers["Content-Type"] = "application/json";
    if (cartToken) headers["X-Cart-Token"] = cartToken;
    if (admin) headers["X-Requested-With"] = "fetch";
    let res: Response;
    try {
        res = await fetch(`${API_URL}${path}`, {
            method,
            headers,
            credentials: admin ? "include" : "omit",
            body: body !== undefined ? JSON.stringify(body) : undefined,
        });
    } catch {
        throw new ApiError(0, "Cannot reach the server. Please check your connection and try again.");
    }
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new ApiError(res.status, json.message || "Something went wrong", json.details);
    return json as T;
}

// ── Types ──────────────────────────────────────────────────────
export interface CartLine {
    productId: number;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
    available: boolean;
    product: Product;
}
export interface Cart {
    token: string;
    items: CartLine[];
    itemCount: number;
    subtotal: number;
    deliveryCharge: number;
    total: number;
    freeDeliveryAbove: number;
}
export interface OrderItem { id: number; productName: string; unitPrice: number; quantity: number; lineTotal: number }
export interface Order {
    id: number;
    orderNumber: string;
    status: string;
    subtotal: number;
    deliveryCharge: number;
    total: number;
    createdAt: string;
    shipName: string;
    shipMobile: string;
    shipEmail?: string | null;
    shipDoorNo: string; shipStreet: string; shipArea: string; shipCity: string; shipState: string; shipPincode: string;
    shipLatitude?: number | null; shipLongitude?: number | null;
    items: OrderItem[];
    payments: { id: number; method: string; status: string; amount: number }[];
    history?: { id: number; fromStatus: string | null; toStatus: string; note?: string | null; createdAt: string }[];
}
export interface CheckoutInput {
    customer: { name: string; mobile: string; email?: string };
    address: { doorNo: string; street: string; area: string; city: string; state: string; pincode: string; latitude?: number; longitude?: number };
    paymentMethod: "COD";
    notes?: string;
    idempotencyKey: string;
}

// ── Public API ─────────────────────────────────────────────────
export const api = {
    products: () => request<{ data: Product[] }>("/api/products?limit=100").then((r) => r.data),
    createCart: () => request<{ data: Cart }>("/api/cart", { method: "POST" }).then((r) => r.data),
    getCart: (t: string) => request<{ data: Cart }>("/api/cart", { cartToken: t }).then((r) => r.data),
    addToCart: (t: string, productId: number, quantity: number) =>
        request<{ data: Cart }>("/api/cart/items", { method: "POST", body: { productId, quantity }, cartToken: t }).then((r) => r.data),
    setQty: (t: string, productId: number, quantity: number) =>
        request<{ data: Cart }>(`/api/cart/items/${productId}`, { method: "PATCH", body: { quantity }, cartToken: t }).then((r) => r.data),
    removeItem: (t: string, productId: number) =>
        request<{ data: Cart }>(`/api/cart/items/${productId}`, { method: "DELETE", cartToken: t }).then((r) => r.data),
    placeOrder: (cartToken: string, input: CheckoutInput) =>
        request<{ data: Order }>("/api/orders", { method: "POST", body: { ...input, cartToken } }).then((r) => r.data),
};

// ── Admin API (cookie session) ─────────────────────────────────
export interface Dashboard {
    totalSales: number; totalOrders: number; pendingOrders: number; completedOrders: number;
    totalProducts: number; totalCategories: number; activeOffers: number; totalCustomers: number; statusSummary: Record<string, number>;
    salesLast30Days: { date: string; total: number }[];
    recentOrders: { id: number; orderNumber: string; shipName: string; total: number; status: string; createdAt: string }[];
    lowStock: { productId: number; name: string; quantity: number }[];
    salesRule: string;
}
export interface AdminProduct extends Product {
    stock: number; isActive: boolean; categoryId: number;
    imageRecords: { id: number; url: string; altText?: string | null; isPrimary: boolean }[];
}
export interface Category { id: number; name: string; isActive: boolean }

const a = <T>(path: string, method = "GET", body?: unknown) => request<T>(`/api/admin${path}`, { method, body, admin: true });

export const adminApi = {
    login: (username: string, password: string) => a<{ token: string; admin: { id: number; username: string; role: string } }>("/login", "POST", { username, password }),
    logout: () => a("/logout", "POST"),
    me: () => a<{ admin: { id: number; username: string; role: string } }>("/me"),
    dashboard: () => a<{ data: Dashboard }>("/dashboard").then((r) => r.data),
    orders: (status?: string) => a<{ data: Order[]; meta: { total: number } }>(`/orders?limit=100${status ? `&status=${status}` : ""}`).then((r) => r.data),
    order: (id: number) => a<{ data: Order }>(`/orders/${id}`).then((r) => r.data),
    setStatus: (id: number, status: string, note?: string) => a<{ data: Order }>(`/orders/${id}/status`, "PATCH", { status, note }).then((r) => r.data),
    products: () => a<{ data: AdminProduct[] }>("/products").then((r) => r.data),
    categories: () => a<{ data: Category[] }>("/categories").then((r) => r.data),
    createCategory: (name: string) => a<{ data: Category }>("/categories", "POST", { name }).then((r) => r.data),
    updateCategory: (id: number, body: unknown) => a<{ data: Category }>(`/categories/${id}`, "PATCH", body).then((r) => r.data),
    createProduct: (body: unknown) => a<{ data: AdminProduct }>("/products", "POST", body).then((r) => r.data),
    updateProduct: (id: number | string, body: unknown) => a<{ data: AdminProduct }>(`/products/${id}`, "PATCH", body).then((r) => r.data),
    setPrice: (id: number | string, price: number, mrp?: number | null) => a<{ data: AdminProduct }>(`/products/${id}/price`, "PATCH", { price, mrp }).then((r) => r.data),
    setStock: (id: number | string, quantity: number) => a<{ data: AdminProduct }>(`/products/${id}/stock`, "PATCH", { quantity }).then((r) => r.data),
    deactivate: (id: number | string) => a(`/products/${id}`, "DELETE"),
    addImage: (id: number | string, url: string, isPrimary = false) => a<{ data: AdminProduct }>(`/products/${id}/images`, "POST", { url, isPrimary }).then((r) => r.data),
    removeImage: (id: number | string, imageId: number) => a<{ data: AdminProduct }>(`/products/${id}/images/${imageId}`, "DELETE").then((r) => r.data),
};
