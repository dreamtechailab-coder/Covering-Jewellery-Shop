"use client";

import { useState } from "react";
import Image from "next/image";
import { Product } from "./ProductCard";
import { useStore } from "../providers/StoreContext";

const TrustBadges = () => (
    <div className="flex items-start justify-between gap-1 sm:gap-4 mb-9 w-full max-w-[420px] mx-auto mt-2">
        {/* Badge 1 */}
        <div className="flex flex-col items-center flex-1">
            <div className="w-[48px] h-[48px] sm:w-[50px] sm:h-[50px] bg-[#CCAC55] rounded-[14px] flex items-center justify-center mb-2.5">
                <svg className="w-[24px] h-[24px] sm:w-[26px] sm:h-[26px] text-[#000000]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    <circle cx="12" cy="12" r="2.5" strokeWidth="1.5" />
                </svg>
            </div>
            <span className="text-[11.5px] sm:text-[12px] font-medium text-center text-[#212121] leading-[1.3]">2 Days<br/>Replacement</span>
        </div>
        
        {/* Badge 2 */}
        <div className="flex flex-col items-center flex-1">
            <div className="w-[48px] h-[48px] sm:w-[50px] sm:h-[50px] bg-[#CCAC55] rounded-[14px] flex items-center justify-center mb-2.5 relative">
                <svg className="w-[26px] h-[26px] sm:w-[28px] sm:h-[28px] text-[#000000]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <rect x="2" y="6" width="20" height="12" rx="3.5" strokeWidth="1.5" />
                </svg>
                <span className="absolute text-[13px] font-bold text-[#000000] mt-[0.5px]">₹</span>
            </div>
            <span className="text-[11.5px] sm:text-[12px] font-medium text-center text-[#212121] leading-[1.3]">UPI Payment<br/>Only</span>
        </div>

        {/* Badge 3 */}
        <div className="flex flex-col items-center flex-1">
            <div className="w-[48px] h-[48px] sm:w-[50px] sm:h-[50px] bg-[#CCAC55] rounded-[14px] flex items-center justify-center mb-2.5 relative">
                <svg
                    className="w-[26px] h-[26px] sm:w-[28px] sm:h-[28px] text-[#000000]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                >
                    <path d="M20.52 3.48A11.8 11.8 0 0012.01 0C5.38 0 .02 5.36.02 12c0 2.11.55 4.16 1.6 5.97L0 24l6.21-1.63A11.96 11.96 0 0012.01 24c6.63 0 11.99-5.36 11.99-12 0-3.2-1.25-6.21-3.48-8.52zM12 21.8c-1.9 0-3.76-.51-5.38-1.47l-.38-.23-3.69.97.99-3.6-.25-.37A9.77 9.77 0 012.2 12c0-5.4 4.4-9.8 9.8-9.8 2.62 0 5.08 1.02 6.93 2.87A9.75 9.75 0 0121.8 12c0 5.4-4.4 9.8-9.8 9.8zm5.39-7.38c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15s-.77.97-.95 1.17c-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.68-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.52s1.08 2.93 1.23 3.13c.15.2 2.13 3.25 5.17 4.56.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z"/>
                </svg>
            </div>
            <span className="text-[11.5px] sm:text-[12px] font-medium text-center text-[#212121] leading-[1.3]">Whatsapp Order<br/>Only</span>
        </div>

        {/* Badge 4 */}
        <div className="flex flex-col items-center flex-1">
            <div className="w-[48px] h-[48px] sm:w-[50px] sm:h-[50px] bg-[#CCAC55] rounded-[14px] flex items-center justify-center mb-2.5">
                <svg className="w-[26px] h-[26px] sm:w-[28px] sm:h-[28px] text-[#000000]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 4C10 2.5 14 2.5 17 4c2.5 1.5 4 4.5 3.5 7.5C19.5 14 16 15 12 15S4.5 14 3.5 11.5C3 8.5 4.5 5.5 7 4z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15c-1.5 2-3 3.5-3 5.5a3 3 0 006 0c0-2-1.5-3.5-3-5.5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 17.5c-.8 1-1.2 1.5-1.2 2.5a1.2 1.2 0 002.4 0c0-1-.4-1.5-1.2-2.5z" />
                </svg>
            </div>
            <span className="text-[11.5px] sm:text-[12px] font-medium text-center text-[#212121] leading-[1.3]">Premium<br/>Chains</span>
        </div>
    </div>
);

interface ProductDetailViewProps {
    product: Product;
    onBack: () => void;
}

export default function ProductDetailView({ product, onBack }: ProductDetailViewProps) {
    const { addToCart } = useStore();
    const [selectedSize, setSelectedSize] = useState("L");
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [qty, setQty] = useState<number | null>(null);
    const [qtyOpen, setQtyOpen] = useState(false);

    const sizes = ["S", "M", "L", "XL"];
    const productImages = product.images || [product.image];

    return (
        /* Root: fills the fixed overlay (fixed inset-0 set in page.tsx)
           h-full + overflow-hidden = entire view is locked, nothing scrolls globally */
        <div className="w-full h-full bg-white overflow-hidden flex flex-col">

            {/* ── Back button bar ── */}
            <div className="flex-shrink-0 flex items-center px-3 lg:px-10 h-14 bg-white z-10">
                <button
                    onClick={onBack}
                    className="flex items-center gap-1 group font-bold">

                    <svg
                        className="w-[18px] h-[18px] ml-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                    </svg>

                    <span className="relative">
                        Back
                        <span className="absolute left-0 -bottom-0.5 w-0 h-[2px] bg-[#CCAC55] transition-all group-hover:w-full"></span>
                    </span>
                </button>
            </div>
            {/* ══════════════════════════════════════════════
                DESKTOP — Two column layout
                Left:  fixed height, no scroll, image centered
                Right: overflow-y-auto, only this scrolls
            ══════════════════════════════════════════════ */}
            <div className="hidden lg:flex flex-1 overflow-hidden">

                {/* ── LEFT: Image panel (never scrolls) ── */}
                <div className="w-[50%] flex-shrink-0 h-full overflow-hidden flex flex-col items-center justify-center gap-5 px-10 bg-white border-r border-gray-50">

                    {/* Main image */}
                    <div className="relative w-full max-w-[520px] aspect-[4/3] rounded-[0.8rem] overflow-hidden shadow-[0_16px_50px_rgba(204,172,85,0.16)] border border-[#CCAC55]/10 bg-[#f8f6f1]">
                        <Image
                            src={productImages[activeImageIndex]}
                            alt={product.name}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover transition-all duration-700 hover:scale-[1.04]"
                            priority
                        />
                        {/* Gold discount badge */}
                        {product.discount && (
                            <div className="absolute top-5 left-5 w-14 h-14 rounded-full bg-[#CCAC55] flex flex-col items-center justify-center shadow-xl ring-[3px] ring-white/70 z-10">
                                <span className="text-[18px] font-black text-[#0B1120] leading-none">{product.discount}</span>
                                <span className="text-[12px] font-black text-[#0B1120]/75 leading-none mt-0.5 uppercase tracking-wide">OFF</span>
                            </div>
                        )}
                    </div>

                    {/* Thumbnails — horizontally centered below image */}
                    {productImages.length > 1 && (
                        <div className="flex items-center justify-center gap-3 flex-wrap">
                            {productImages.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImageIndex(idx)}
                                    className={`relative w-[62px] h-[62px] rounded-[0.8rem] overflow-hidden border-2 flex-shrink-0 transition-all duration-300 ${activeImageIndex === idx
                                        ? "border-[#CCAC55] scale-110 shadow-lg shadow-[#CCAC55]/30"
                                        : "border-gray-200 opacity-50 hover:opacity-85 hover:border-[#CCAC55]/40 hover:scale-105"
                                        }`}
                                >
                                    <Image src={img} alt={`View ${idx + 1}`} fill sizes="62px" className="object-cover" />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* ── RIGHT: Scrollable details ── */}
                <div
                    className="flex-1 h-full overflow-y-auto bg-white"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" } as React.CSSProperties}
                >
                    <div className="px-12 pt-12 pb-24">

                        {/* Category */}
                        <p className="text-[11px] font-extrabold text-[#CCAC55] uppercase tracking-[0.35em] mb-4">
                            {product.category}
                        </p>

                        {/* Title */}
                        <h1 className="text-[2.6rem] leading-[1.2] tracking-[-0.02em] font-semibold text-[#0B1120] mb-3">
                            {product.name}
                        </h1>

                        {/* Subtitle */}
                        {product.subtitle && (
                            <p className="text-sm text-gray-400 font-light mb-9 leading-relaxed">
                                {product.subtitle}
                            </p>
                        )}

                        {/* Thin gold rule */}
                        <div className="w-10 h-[1.5px] bg-[#CCAC55] mb-9" />

                        {/* Price */}
                        <div className="flex items-center gap-3.5 mb-11">
                            {product.discount && (
                                <span className="text-[#008A38] text-[2.4rem] font-extrabold flex items-center tracking-tight">
                                    <svg className="w-8 h-8 stroke-[3.5] mr-[2px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m0 0l-6-6m6 6l6-6" />
                                    </svg>
                                    {product.discount}
                                </span>
                            )}
                            {product.originalPrice && (
                                <span className="text-gray-500 line-through text-[2.4rem] font-medium">
                                    {product.originalPrice}
                                </span>
                            )}
                            <span className="text-[#212121] text-[2.4rem] font-black">
                                ₹{product.price}
                            </span>
                        </div>

                        {/* Size selector */}
                        <div className="mb-11">
                            <p className="text-[10px] font-black tracking-[0.3em] uppercase text-[#0B1120]/40 mb-4">
                                Select Size
                            </p>
                            <div className="flex gap-3">
                                {sizes.map(size => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`w-[58px] h-[50px] rounded-xl text-sm font-bold border-none transition-all duration-200 ${selectedSize === size
                                            ? "bg-[#CCAC55] text-[#0B1120] shadow-md scale-[1.07]"
                                            : "bg-[#F3F4F6] text-[#0B1120] hover:bg-[#e5e7eb]"
                                            }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Add to Cart + Qty */}
                        <div className="flex items-center gap-3 mb-10">
                            <button onClick={() => addToCart(product.id, qty ?? 1)} className="flex-1 h-[56px] px-8 bg-[#CCAC55] hover:bg-[#b89840] text-[#0B1120] rounded-2xl flex items-center justify-center gap-2.5 font-black uppercase tracking-[0.18em] text-[13px] transition-all shadow-[0_8px_28px_rgba(204,172,85,0.35)] hover:shadow-[0_12px_36px_rgba(204,172,85,0.45)] active:scale-[0.98]">
                                <svg className="w-[18px] h-[18px] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                                Add to Cart
                            </button>
                            {/* Qty dropdown */}
                            <div className="relative">
                                <button
                                    onClick={() => setQtyOpen(o => !o)}
                                    className="h-[52px] px-4 rounded-2xl border-none flex items-center gap-1.5 bg-[#F3F4F6] font-bold text-[#0B1120] text-[13px] transition-all active:scale-95 min-w-[82px] justify-between hover:bg-[#E5E7EB]"
                                >
                                    <span>{qty ? `Qty: ${qty}` : "Qty"}</span>
                                    <svg className={`w-3.5 h-3.5 text-gray-500 transition-transform duration-200 ${qtyOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                {qtyOpen && (
                                    <div className="absolute bottom-[62px] left-0 w-full bg-white rounded-2xl border border-[#E5E7EB] shadow-xl overflow-hidden z-50">
                                        {[1, 2, 3, 4].map(n => (
                                            <button
                                                key={n}
                                                onClick={() => { setQty(n); setQtyOpen(false); }}
                                                className={`w-full px-4 py-2.5 text-left text-[14px] font-semibold transition-colors hover:bg-[#CCAC55]/10 hover:text-[#CCAC55] ${qty === n ? "bg-[#CCAC55]/10 text-[#CCAC55]" : "text-[#0B1120]"
                                                    }`}
                                            >
                                                {n}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Trust Badges */}
                        <TrustBadges />

                        {/* Product details card */}
                        <div className="rounded-[0.8rem] border-none bg-[#F3F4F6] p-10 relative overflow-hidden">
                            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-[#CCAC55]/5 pointer-events-none" />
                            <div className="absolute -bottom-8 -left-8 w-28 h-28 rounded-full bg-[#CCAC55]/4 pointer-events-none" />

                            <div className="flex flex-col gap-2.5 mb-7">
                                <p className="text-[10px] font-black text-[#CCAC55] uppercase tracking-[0.35em]">
                                    Product Details
                                </p>
                                <span className="w-10 h-[2px] bg-[#CCAC55]" />
                            </div>

                            {product.description && (
                                <p className="text-[15px] text-gray-500 leading-[1.85] font-light mb-9">
                                    {product.description}
                                </p>
                            )}

                            {product.details && (
                                <div className="grid grid-cols-2 gap-x-10 gap-y-0">
                                    {Object.entries(product.details).map(([key, value]) => (
                                        <div key={key} className="flex justify-between items-center py-3.5 border-b border-[#CCAC55] group/row">
                                            <span className="text-[10px] uppercase tracking-widest font-semibold text-[#9CA3AF]">{key}</span>
                                            <span className="text-[13px] font-bold text-[#0B1120] transition-colors">{value}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                    </div>
                </div>
            </div>

            {/* ══════════════════════════════════════════════
                MOBILE — Single column, full scroll
            ══════════════════════════════════════════════ */}
            <div className="lg:hidden flex-1 overflow-y-auto bg-white" style={{ scrollbarWidth: "none" } as React.CSSProperties}>

                {/* Full-width image */}
                <div className="relative w-full aspect-[3/2] bg-[#f8f6f1] overflow-hidden">
                    <Image
                        src={productImages[activeImageIndex]}
                        alt={product.name}
                        fill
                        sizes="100vw"
                        className="object-cover transition-all duration-700"
                        priority
                    />
                    {product.discount && (
                        <div className="absolute top-5 left-5 w-14 h-14 rounded-full bg-[#CCAC55] flex flex-col items-center justify-center shadow-xl ring-[3px] ring-white/70 z-10">
                            <span className="text-[18px] font-black text-[#0B1120] leading-none">{product.discount}</span>
                            <span className="text-[12px] font-black text-[#0B1120]/75 leading-none mt-0.5 uppercase tracking-wide">OFF</span>
                        </div>
                    )}
                </div>

                {/* Mobile thumbnails */}
                {productImages.length > 1 && (
                    <div className="flex items-center justify-center gap-3 px-5 py-5 flex-wrap">
                        {productImages.map((img, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveImageIndex(idx)}
                                className={`relative w-14 h-14 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all duration-300 ${activeImageIndex === idx
                                    ? "border-[#CCAC55] scale-105 shadow-md shadow-[#CCAC55]/25"
                                    : "border-gray-200 opacity-45 hover:opacity-80"
                                    }`}
                            >
                                <Image src={img} alt={`View ${idx + 1}`} fill sizes="56px" className="object-cover" />
                            </button>
                        ))}
                    </div>
                )}

                {/* Mobile details */}
                <div className="px-5 pt-4 pb-20">

                    <p className="text-[10px] font-extrabold text-[#CCAC55] uppercase tracking-[0.3em] mb-2">
                        {product.category}
                    </p>
                    <h1 className="text-[1.8rem] leading-[1.2] tracking-[-0.02em] font-semibold text-[#0B1120] mb-2">
                        {product.name}
                    </h1>
                    {product.subtitle && (
                        <p className="text-sm text-gray-400 font-light mb-6 leading-relaxed">
                            {product.subtitle}
                        </p>
                    )}

                    <div className="w-8 h-[1.5px] bg-[#CCAC55]/40 mb-6" />

                    {/* Price */}
                    <div className="flex items-center gap-2.5 mb-8">
                        {product.discount && (
                            <span className="text-[#008A38] text-[2rem] font-extrabold flex items-center tracking-tight">
                                <svg className="w-6 h-6 stroke-[3.5] mr-[2px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m0 0l-6-6m6 6l6-6" />
                                </svg>
                                {product.discount}
                            </span>
                        )}
                        {product.originalPrice && (
                            <span className="text-gray-500 line-through text-[2rem] font-medium">
                                {product.originalPrice}
                            </span>
                        )}
                        <span className="text-[#212121] text-[2rem] font-black">
                            ₹{product.price}
                        </span>
                    </div>

                    {/* Size */}
                    <div className="mb-8">
                        <p className="text-[10px] font-black tracking-[0.3em] uppercase text-[#0B1120]/40 mb-3">Select Size</p>
                        <div className="flex gap-3">
                            {sizes.map(size => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`w-[58px] h-[50px] rounded-xl text-sm font-bold border-none transition-all duration-200 ${selectedSize === size
                                        ? "bg-[#CCAC55] text-[#0B1120] shadow-md scale-[1.07]"
                                        : "bg-[#F3F4F6] text-[#0B1120] hover:bg-[#e5e7eb]"
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Add to Cart + Qty */}
                    <div className="flex items-center gap-3 mb-8">
                        <button onClick={() => addToCart(product.id, qty ?? 1)} className="flex-1 h-[52px] px-6 bg-[#CCAC55] text-[#0B1120] rounded-2xl flex items-center justify-center gap-2 font-black uppercase tracking-[0.16em] text-[12px] transition-all active:scale-[0.98] cursor-pointer">
                            <svg className="w-[17px] h-[17px] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                            Add to Cart
                        </button>
                        {/* Qty dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setQtyOpen(o => !o)}
                                className="h-[52px] px-4 rounded-2xl border-none flex items-center gap-1.5 bg-[#F3F4F6] font-bold text-[#0B1120] text-[13px] transition-all active:scale-95 min-w-[82px] justify-between hover:bg-[#E5E7EB]"
                            >
                                <span>{qty ? `Qty: ${qty}` : "Qty"}</span>
                                <svg className={`w-3.5 h-3.5 text-gray-500 transition-transform duration-200 ${qtyOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {qtyOpen && (
                                <div className="absolute bottom-[56px] left-0 w-full bg-white rounded-2xl border border-[#E5E7EB] shadow-xl overflow-hidden z-50">
                                    {[1, 2, 3, 4].map(n => (
                                        <button
                                            key={n}
                                            onClick={() => { setQty(n); setQtyOpen(false); }}
                                            className={`w-full px-4 py-2.5 text-left text-[13px] font-semibold transition-colors hover:bg-[#CCAC55]/10 hover:text-[#CCAC55] ${qty === n ? "bg-[#CCAC55]/10 text-[#CCAC55]" : "text-[#0B1120]"
                                                }`}
                                        >
                                            {n}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Trust Badges */}
                    <TrustBadges />

                    {/* Details card */}
                    <div className="rounded-[1.5rem] p-6 relative border-none bg-[#F3F4F6] overflow-hidden">
                        <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-[#CCAC55]/5 pointer-events-none" />

                        <div className="flex flex-col gap-2 mb-5">
                            <p className="text-[10px] font-black text-[#CCAC55] uppercase tracking-[0.35em]">Product Details</p>
                            <span className="w-8 h-[2px] bg-[#CCAC55]" />
                        </div>

                        {product.description && (
                            <p className="text-[13px] text-gray-500 leading-[1.8] font-light mb-7">
                                {product.description}
                            </p>
                        )}

                        {product.details && (
                            <div className="space-y-0">
                                {Object.entries(product.details).map(([key, value]) => (
                                    <div key={key} className="flex justify-between items-center py-3 border-b border-[#CCAC55]">
                                        <span className="text-[10px] uppercase tracking-widest font-semibold text-[#9CA3AF]">{key}</span>
                                        <span className="text-[13px] font-bold text-[#0B1120]">{value}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}
