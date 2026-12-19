"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

interface StoreState {
    search: string;
    setSearch: (value: string) => void;
    category: string | null;
    setCategory: (value: string | null) => void;
    subcategory: string | null;
    setSubcategory: (value: string | null) => void;
    cartCount: number;
    addToCart: (productId: string, qty?: number) => void;
    wishlist: string[];
    toggleWishlist: (productId: string) => void;
}

const StoreContext = createContext<StoreState | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
    const [search, setSearch] = useState("");
    const [category, setCategoryState] = useState<string | null>(null);
    const [subcategory, setSubcategory] = useState<string | null>(null);

    // Changing the category always clears the sub-category; call setSubcategory afterwards to narrow.
    const setCategory = useCallback((value: string | null) => {
        setCategoryState(value);
        setSubcategory(null);
    }, []);
    const [cart, setCart] = useState<Record<string, number>>({});
    const [wishlist, setWishlist] = useState<string[]>([]);

    const addToCart = useCallback((productId: string, qty = 1) => {
        setCart((prev) => ({ ...prev, [productId]: (prev[productId] ?? 0) + qty }));
    }, []);

    const toggleWishlist = useCallback((productId: string) => {
        setWishlist((prev) =>
            prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
        );
    }, []);

    const cartCount = useMemo(() => Object.values(cart).reduce((sum, n) => sum + n, 0), [cart]);

    const value = useMemo(
        () => ({ search, setSearch, category, setCategory, subcategory, setSubcategory, cartCount, addToCart, wishlist, toggleWishlist }),
        [search, category, setCategory, subcategory, cartCount, addToCart, wishlist, toggleWishlist]
    );

    return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
    const ctx = useContext(StoreContext);
    if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
    return ctx;
}
