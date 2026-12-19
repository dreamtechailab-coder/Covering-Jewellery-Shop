"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { api, ApiError, type Cart } from "@/lib/api";
import { DUMMY_PRODUCTS, isDummyProductId } from "@/data/dummyProducts";

interface StoreState {
    search: string;
    setSearch: (value: string) => void;
    category: string | null;
    setCategory: (value: string | null) => void;
    subcategory: string | null;
    setSubcategory: (value: string | null) => void;
    cartCount: number;
    cart: Cart | null;
    cartOpen: boolean;
    openCart: () => void;
    closeCart: () => void;
    addToCart: (productId: string, qty?: number) => Promise<void>;
    setCartQty: (productId: number, qty: number) => Promise<void>;
    removeFromCart: (productId: number) => Promise<void>;
    resetCart: () => void;
    cartError: string | null;
    clearCartError: () => void;
    wishlist: string[];
    toggleWishlist: (productId: string) => void;
}

const StoreContext = createContext<StoreState | null>(null);
const CART_KEY = "zaynora_cart_token";
const LOCAL_TOKEN = "local";

// In-browser cart used for the local fallback catalogue (no server involved).
function buildLocalCart(qty: Record<number, number>): Cart {
    const items = Object.entries(qty).filter(([, q]) => q > 0).map(([id, q]) => {
        const product = DUMMY_PRODUCTS.find((p) => p.id === id)!;
        return { productId: Number(id), quantity: q, unitPrice: product.price, lineTotal: product.price * q, available: true, product };
    });
    const subtotal = items.reduce((n, l) => n + l.lineTotal, 0);
    return { token: LOCAL_TOKEN, items, itemCount: items.reduce((n, l) => n + l.quantity, 0), subtotal, deliveryCharge: 0, total: subtotal, freeDeliveryAbove: 0 };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
    const [search, setSearch] = useState("");
    const [category, setCategoryState] = useState<string | null>(null);
    const [subcategory, setSubcategory] = useState<string | null>(null);

    // Changing the category always clears the sub-category; call setSubcategory afterwards to narrow.
    const setCategory = useCallback((value: string | null) => {
        setCategoryState(value);
        setSubcategory(null);
    }, []);

    const [cart, setCart] = useState<Cart | null>(null);
    const [cartOpen, setCartOpen] = useState(false);
    const [cartError, setCartError] = useState<string | null>(null);
    const [wishlist, setWishlist] = useState<string[]>([]);
    const tokenRef = useRef<string | null>(null);

    // Restore an existing server cart on first load
    useEffect(() => {
        const saved = localStorage.getItem(CART_KEY);
        if (!saved) return;
        tokenRef.current = saved;
        api.getCart(saved)
            .then(setCart)
            .catch((e) => {
                if (e instanceof ApiError && e.status === 404) {
                    localStorage.removeItem(CART_KEY);
                    tokenRef.current = null;
                }
            });
    }, []);

    const ensureToken = useCallback(async () => {
        if (tokenRef.current) return tokenRef.current;
        const c = await api.createCart();
        tokenRef.current = c.token;
        localStorage.setItem(CART_KEY, c.token);
        setCart(c);
        return c.token;
    }, []);

    const run = useCallback(async (fn: (token: string) => Promise<Cart>) => {
        setCartError(null);
        try {
            setCart(await fn(await ensureToken()));
        } catch (e) {
            setCartError(e instanceof Error ? e.message : "Cart update failed");
        }
    }, [ensureToken]);

    const localQty = useCallback((cur: Cart | null) => {
        const q: Record<number, number> = {};
        if (cur?.token === LOCAL_TOKEN) cur.items.forEach((l) => { q[l.productId] = l.quantity; });
        return q;
    }, []);

    const addToCart = useCallback(async (productId: string, qty = 1) => {
        if (isDummyProductId(productId)) {
            setCartError(null);
            setCart((cur) => {
                const q = localQty(cur);
                q[Number(productId)] = (q[Number(productId)] ?? 0) + qty;
                return buildLocalCart(q);
            });
            setCartOpen(true);
            return;
        }
        await run((t) => api.addToCart(t, Number(productId), qty));
        setCartOpen(true);
    }, [run, localQty]);
    const setCartQty = useCallback(async (productId: number, qty: number) => {
        if (isDummyProductId(productId)) {
            setCart((cur) => { const q = localQty(cur); q[productId] = Math.max(0, qty); return buildLocalCart(q); });
            return;
        }
        await run((t) => api.setQty(t, productId, qty));
    }, [run, localQty]);
    const removeFromCart = useCallback(async (productId: number) => {
        if (isDummyProductId(productId)) {
            setCart((cur) => { const q = localQty(cur); delete q[productId]; return buildLocalCart(q); });
            return;
        }
        await run((t) => api.removeItem(t, productId));
    }, [run, localQty]);

    // After an order is placed the server empties the cart; drop the local token as well
    const resetCart = useCallback(() => {
        localStorage.removeItem(CART_KEY);
        tokenRef.current = null;
        setCart(null);
    }, []);

    const toggleWishlist = useCallback((productId: string) => {
        setWishlist((prev) =>
            prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
        );
    }, []);

    const cartCount = cart?.itemCount ?? 0;

    const value = useMemo(
        () => ({
            search, setSearch, category, setCategory, subcategory, setSubcategory,
            cartCount, cart, cartOpen,
            openCart: () => setCartOpen(true),
            closeCart: () => setCartOpen(false),
            addToCart, setCartQty, removeFromCart, resetCart,
            cartError, clearCartError: () => setCartError(null),
            wishlist, toggleWishlist,
        }),
        [search, category, setCategory, subcategory, cartCount, cart, cartOpen, addToCart, setCartQty, removeFromCart, resetCart, cartError, wishlist, toggleWishlist]
    );

    return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
    const ctx = useContext(StoreContext);
    if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
    return ctx;
}
