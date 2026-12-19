"use client";

import Image from "next/image";
import { useStore } from "../providers/StoreContext";

export interface Product {
    id: string;
    name: string;
    category: string;
    subcategory?: string;
    price: number;
    originalPrice?: number;
    discount?: string;
    image: string;
    images?: string[];
    description: string;
    subtitle?: string;
    details?: {
        color: string;
        stone?: string;
        material?: string;
        type: string;
        coating: string;
    };
}

interface ProductCardProps {
    product: Product;
    onClick: (product: Product) => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
    const { addToCart, wishlist, toggleWishlist } = useStore();
    const liked = wishlist.includes(product.id);

    return (
        <article
            onClick={() => onClick(product)}
            className="bg-white p-3 rounded-2xl shadow-[0_4px_16px_rgba(13,24,46,0.06)] border border-[#EFE9DA] flex flex-col group cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(13,24,46,0.12)]"
        >
            <div className="relative aspect-square rounded-xl overflow-hidden bg-[#F3EEE0]">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 18vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {product.discount && (
                    <span className="absolute top-2.5 left-2.5 z-10 px-2.5 py-1 rounded-full bg-[#112240] border border-[#D4AF37] text-[#E0BA63] text-[11px] font-bold tracking-wide">
                        {product.discount} OFF
                    </span>
                )}

                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        toggleWishlist(product.id);
                    }}
                    aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
                    aria-pressed={liked}
                    className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-white/75 backdrop-blur-sm flex items-center justify-center text-[#0D182E] hover:bg-white transition-colors cursor-pointer"
                >
                    <svg
                        className="w-[18px] h-[18px]"
                        viewBox="0 0 24 24"
                        fill={liked ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth={1.8}
                        strokeLinejoin="round"
                    >
                        <path d="M12 20.5s-7.5-4.6-9.2-9.4C1.7 7.9 3.6 4.8 6.8 4.8c2 0 3.7 1.1 5.2 3 1.5-1.9 3.2-3 5.2-3 3.2 0 5.1 3.1 4 6.3-1.7 4.8-9.2 9.4-9.2 9.4z" />
                    </svg>
                </button>
            </div>

            <div className="flex flex-col flex-1 pt-3.5 px-1">
                <p className="text-[11px] text-[#A67C22] font-medium uppercase tracking-[0.08em] mb-1">
                    {product.category}
                </p>
                <h3 className="text-[15px] font-semibold text-[#0D182E] truncate mb-1.5">{product.name}</h3>
                <p className="text-lg font-bold text-[#0D182E] mb-3.5">
                    ₹{product.price.toLocaleString("en-IN")}
                    {product.originalPrice && (
                        <span className="ml-2 text-xs font-normal text-[#0D182E]/40 line-through">
                            ₹{product.originalPrice.toLocaleString("en-IN")}
                        </span>
                    )}
                </p>
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product.id);
                    }}
                    className="mt-auto w-full py-2.5 rounded-xl bg-[#0D182E] text-white text-sm font-medium border border-transparent hover:bg-[#1E365C] hover:border-[#D4AF37] active:scale-[0.98] transition-all cursor-pointer"
                >
                    Add to Cart
                </button>
            </div>
        </article>
    );
}
