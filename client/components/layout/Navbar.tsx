"use client";

import Link from "next/link";
import Image from "next/image";
import { useCallback, useState } from "react";
import { useStore } from "../providers/StoreContext";
import LoginModal from "../auth/LoginModal";

const iconProps = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
    className: "w-[26px] h-[26px]",
};

function SearchInput({ id }: { id: string }) {
    const { search, setSearch } = useStore();
    return (
        <div className="relative w-full">
            <svg
                {...iconProps}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#E0BA63] pointer-events-none"
            >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
            </svg>
            <input
                id={id}
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search necklaces, bangles, bridal sets..."
                aria-label="Search jewellery"
                className="w-full h-11 pl-12 pr-5 rounded-full bg-white/[0.08] border border-[#C59B38] text-white text-sm placeholder:text-white/55 focus:outline-none focus:ring-2 focus:ring-[#E0BA63]/40 transition-shadow"
            />
        </div>
    );
}

export default function Navbar({ onMenuClick }: { onMenuClick: () => void }) {
    const { cartCount, wishlist, setCategory, setSearch, openCart } = useStore();
    const [loginOpen, setLoginOpen] = useState(false);
    const closeLogin = useCallback(() => setLoginOpen(false), []);

    return (
        <header
            className="sticky top-0 z-30 border-b border-[#C59B38]/70 shadow-[0_6px_24px_rgba(13,24,46,0.25)]"
            style={{ background: "linear-gradient(90deg, #0E1C36 0%, #1E365C 100%)" }}
        >
            <div className="h-[72px] flex items-center gap-2 min-[400px]:gap-3 md:gap-8 pl-3 pr-4 md:pr-8">
                {/* Mobile menu button */}
                <button
                    onClick={onMenuClick}
                    aria-label="Open collections menu"
                    className="md:hidden text-white -ml-1 p-1 cursor-pointer"
                >
                    <svg {...iconProps}>
                        <path d="M4 7h16M4 12h16M4 17h10" />
                    </svg>
                </button>

                {/* Logo */}
                <Link
                    href="/"
                    aria-label="ZAYNORA Covering Jewellery — home"
                    onClick={() => {
                        setCategory(null);
                        setSearch("");
                    }}
                    className="block shrink-0 h-8 min-[360px]:h-9 min-[400px]:h-10 md:h-14 aspect-[1500/369]"
                >
                    <Image
                        src="/zaynora-logo.png"
                        alt="ZAYNORA Covering Jewellery"
                        width={1500}
                        height={369}
                        className="block h-full w-full object-contain"
                        unoptimized
                        priority
                    />
                </Link>

                {/* Search — desktop */}
                <div className="hidden md:flex flex-1 justify-center">
                    <div className="w-full max-w-3xl">
                        <SearchInput id="search-desktop" />
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 min-[400px]:gap-4 md:gap-6 ml-auto md:ml-0 text-white">
                    <button aria-label="Wishlist" className="relative hover:text-[#E0BA63] transition-colors cursor-pointer">
                        <svg {...iconProps}>
                            <path d="M12 20.5s-7.5-4.6-9.2-9.4C1.7 7.9 3.6 4.8 6.8 4.8c2 0 3.7 1.1 5.2 3 1.5-1.9 3.2-3 5.2-3 3.2 0 5.1 3.1 4 6.3-1.7 4.8-9.2 9.4-9.2 9.4z" />
                        </svg>
                        {wishlist.length > 0 && (
                            <span className="absolute -top-1.5 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E0BA63] text-[#0D182E] text-[11px] font-bold flex items-center justify-center">
                                {wishlist.length}
                            </span>
                        )}
                    </button>
                    <button onClick={() => setLoginOpen(true)} aria-label="Account" aria-haspopup="dialog" className="hover:text-[#E0BA63] transition-colors cursor-pointer">
                        <svg {...iconProps}>
                            <circle cx="12" cy="8" r="4" />
                            <path d="M4 20.5c.8-4 4-6 8-6s7.2 2 8 6" />
                        </svg>
                    </button>
                    <button onClick={openCart} aria-label={`Cart, ${cartCount} items`} className="relative hover:text-[#E0BA63] transition-colors cursor-pointer">
                        <svg {...iconProps}>
                            <path d="M2.5 3h2.6l2.2 11.2a1.6 1.6 0 001.6 1.3h8.6a1.6 1.6 0 001.6-1.2L20.8 7H6" />
                            <circle cx="9.5" cy="19.5" r="1.4" />
                            <circle cx="17" cy="19.5" r="1.4" />
                        </svg>
                        <span className="absolute -top-2 -right-2.5 min-w-[20px] h-5 px-1 rounded-full bg-[#E0BA63] text-[#0D182E] text-[11px] font-bold flex items-center justify-center shadow">
                            {cartCount}
                        </span>
                    </button>
                </div>
            </div>

            {/* Search — mobile */}
            <div className="md:hidden px-4 pb-3">
                <SearchInput id="search-mobile" />
            </div>
            {loginOpen && <LoginModal onClose={closeLogin} />}
        </header>
    );
}
