"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { useStore } from "../providers/StoreContext";
import LoginModal from "../auth/LoginModal";

const icon = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
    className: "w-6 h-6",
};

const itemCls = (active: boolean) =>
    `relative flex-1 min-h-14 flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors cursor-pointer select-none ${active ? "text-[#E0BA63]" : "text-white/70 active:text-[#E0BA63]"}`;

/** App-style bottom tab bar, mobile only. Rendered by MainLayout for storefront pages (never admin). */
export default function BottomNav({ menuOpen, onMenu }: { menuOpen: boolean; onMenu: () => void }) {
    const { cartCount, cartOpen, openCart, search, category, setCategory, setSearch } = useStore();
    const [loginOpen, setLoginOpen] = useState(false);
    const closeLogin = useCallback(() => setLoginOpen(false), []);

    const active = loginOpen ? "account"
        : cartOpen ? "cart"
        : menuOpen ? "categories"
        : search.trim() ? "search"
        : category ? "categories"
        : "home";

    const goHome = () => {
        setCategory(null);
        setSearch("");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };
    const focusSearch = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        document.getElementById("search-mobile")?.focus();
    };

    return (
        <>
            <nav
                aria-label="Primary"
                className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#C59B38]/60 shadow-[0_-6px_24px_rgba(13,24,46,0.25)] pb-[env(safe-area-inset-bottom)]"
                style={{ background: "linear-gradient(90deg, #0E1C36 0%, #1E365C 100%)" }}
            >
                <div className="flex items-stretch max-w-lg mx-auto">
                    <Link href="/" onClick={goHome} aria-current={active === "home" ? "page" : undefined} className={itemCls(active === "home")}>
                        <svg {...icon}><path d="M3 11l9-7.5L21 11M5 9.5V20h5v-6h4v6h5V9.5" /></svg>
                        Home
                    </Link>
                    <button onClick={onMenu} aria-current={active === "categories" ? "page" : undefined} className={itemCls(active === "categories")}>
                        <svg {...icon}><path d="M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z" /></svg>
                        Categories
                    </button>
                    <button onClick={focusSearch} aria-current={active === "search" ? "page" : undefined} className={itemCls(active === "search")}>
                        <svg {...icon}><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
                        Search
                    </button>
                    <button onClick={openCart} aria-label={`Cart, ${cartCount} items`} aria-current={active === "cart" ? "page" : undefined} className={itemCls(active === "cart")}>
                        <span className="relative">
                            <svg {...icon}>
                                <path d="M2.5 3h2.6l2.2 11.2a1.6 1.6 0 001.6 1.3h8.6a1.6 1.6 0 001.6-1.2L20.8 7H6" />
                                <circle cx="9.5" cy="19.5" r="1.4" /><circle cx="17" cy="19.5" r="1.4" />
                            </svg>
                            {cartCount > 0 && (
                                <span className="absolute -top-1.5 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E0BA63] text-[#0D182E] text-[10px] font-bold flex items-center justify-center">
                                    {cartCount}
                                </span>
                            )}
                        </span>
                        Cart
                    </button>
                    <button onClick={() => setLoginOpen(true)} aria-haspopup="dialog" aria-current={active === "account" ? "page" : undefined} className={itemCls(active === "account")}>
                        <svg {...icon}><circle cx="12" cy="8" r="4" /><path d="M4 20.5c.8-4 4-6 8-6s7.2 2 8 6" /></svg>
                        Account
                    </button>
                </div>
            </nav>
            {loginOpen && <LoginModal onClose={closeLogin} />}
        </>
    );
}
