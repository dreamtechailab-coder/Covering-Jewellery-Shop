"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";

interface Slide {
    id: string;
    background: string;
    image: string;
    tag?: string;
    tagClass?: string;
    title: string;
    titleClass: string;
    subtitle?: string;
    subtitleClass?: string;
    cta?: { label: string; className: string; category: string };
    border: string;
    imagePosition?: string;
}

const slides: Slide[] = [
    {
        id: "bridal",
        background: "linear-gradient(120deg, #0E1C36 0%, #1B3258 100%)",
        image: "/assets/img1 (1).jpg",
        tag: "New Arrival",
        tagClass: "text-[#E0BA63]",
        title: "Royal Bridal Collection",
        titleClass: "text-[#E0BA63]",
        subtitle: "Up to 25% Off • From ₹499",
        subtitleClass: "text-white/85",
        cta: { label: "Shop Now", className: "bg-[#E0BA63] text-[#0D182E] hover:bg-[#ecc975]", category: "Necklaces" },
        border: "border-[#C59B38]/60",
    },
    {
        id: "festive",
        background: "linear-gradient(120deg, #F2E6C9 0%, #FAF5E8 100%)",
        image: "/assets/img1 (3).jpg",
        title: "Festive Bangles & Jhumkas",
        titleClass: "text-[#0D182E]",
        subtitle: "Flat 15% Off Today",
        subtitleClass: "text-[#0D182E]/75",
        cta: { label: "Explore", className: "bg-[#112240] text-white hover:bg-[#1E365C]", category: "Bangles" },
        border: "border-[#D4AF37]/50",
    },
    {
        id: "chains",
        background: "linear-gradient(120deg, #0D3340 0%, #154654 100%)",
        image: "/assets/img1 (2).jpg",
        title: "Daily Wear Chains",
        titleClass: "text-white",
        border: "border-[#154654]",
    },
    {
        id: "temple",
        background: "linear-gradient(120deg, #0B3B2E 0%, #145946 100%)",
        image: "/assets/img1 (5).jpg",
        tag: "Wedding Special",
        tagClass: "text-[#E0BA63]",
        title: "Temple Jewellery Edit",
        titleClass: "text-white",
        subtitle: "Flat 20% Off • Bridal Combos",
        subtitleClass: "text-white/85",
        cta: { label: "Shop Bridal", className: "bg-[#E0BA63] text-[#0D182E] hover:bg-[#ecc975]", category: "Bridal Sets" },
        border: "border-[#E0BA63]/70",
        imagePosition: "50% 70%",
    },
    {
        id: "haram",
        background: "linear-gradient(120deg, #4A101E 0%, #721B2E 100%)",
        image: "/assets/img1 (1).jpg",
        tag: "Limited Offer",
        tagClass: "bg-[#F2E6C9] text-[#4A101E] px-3 py-1 rounded-full self-start",
        title: "Antique Haram & Chokers",
        titleClass: "text-[#F7EBD0]",
        subtitle: "Starting at ₹599 • Free Shipping",
        subtitleClass: "text-[#F2E6C9]/85",
        cta: { label: "View Deals", className: "bg-[#FAF5E8] text-[#4A101E] hover:bg-white", category: "Necklaces" },
        border: "border-[#E0BA63]/45",
        imagePosition: "30% 50%",
    },
    {
        id: "combo",
        background:
            "radial-gradient(circle at 78% 18%, rgba(232,190,172,0.22) 0%, transparent 48%), linear-gradient(120deg, #121622 0%, #23293D 100%)",
        image: "/assets/img1 (4).jpg",
        tag: "Trending Now",
        tagClass: "text-[#E8BEAC]",
        title: "Rings & Pendants Combo",
        titleClass: "text-[#F6E3D6]",
        subtitle: "Buy 2 Get 15% Extra Off",
        subtitleClass: "text-white/80",
        cta: { label: "Explore Now", className: "bg-[#E0BA63] text-[#0D182E] ring-2 ring-[#E8BEAC]/60 ring-offset-2 ring-offset-[#1b2030] hover:bg-[#ecc975]", category: "Rings" },
        border: "border-[#E8BEAC]/40",
    },
];


const AUTO_MS = 3000;
const TRANSITION_MS = 600;
const SWIPE_PX = 40;
const COUNT = slides.length;
// Leading slides are repeated after the last one, so the row is always full.
const CLONES = 3;
const track = [...slides, ...slides.slice(0, CLONES)];

export default function HeroCarousel({ onShop }: { onShop: (category: string) => void }) {
    // index 0..COUNT; COUNT shows the clones, then snaps back to 0 with no transition.
    const [index, setIndex] = useState(0);
    const [animate, setAnimate] = useState(true);
    const [paused, setPaused] = useState(false);
    const dragStart = useRef<number | null>(null);
    const dragged = useRef(false);

    const resume = useCallback(() => {
        window.setTimeout(() => setAnimate(true), 50);
    }, []);

    const next = useCallback(() => setIndex((i) => (i >= COUNT ? i : i + 1)), []);

    const prev = useCallback(() => {
        if (index > 0) {
            setIndex(index - 1);
            return;
        }
        // From the first slide, jump (unseen) to the identical clone, then slide back one.
        setAnimate(false);
        setIndex(COUNT);
        window.setTimeout(() => {
            setAnimate(true);
            setIndex(COUNT - 1);
        }, 50);
    }, [index]);

    const onTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
        if (e.target !== e.currentTarget || e.propertyName !== "transform") return;
        if (index >= COUNT) {
            setAnimate(false);
            setIndex(index - COUNT);
            resume();
        }
    };

    useEffect(() => {
        if (paused) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const id = window.setInterval(next, AUTO_MS);
        return () => window.clearInterval(id);
    }, [paused, next]);

    const onPointerDown = (e: React.PointerEvent) => {
        dragStart.current = e.clientX;
        dragged.current = false;
    };
    const onPointerUp = (e: React.PointerEvent) => {
        if (dragStart.current === null) return;
        const dx = e.clientX - dragStart.current;
        dragStart.current = null;
        if (Math.abs(dx) > SWIPE_PX) {
            dragged.current = true;
            if (dx < 0) next();
            else prev();
        }
    };

    const active = index % COUNT;

    return (
        <section
            aria-roledescription="carousel"
            aria-label="Featured collections"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            <div
                className="touch-pan-y overflow-hidden -mx-1 px-1 pt-2 pb-8 -mb-6 select-none"
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onPointerCancel={() => (dragStart.current = null)}
                onClickCapture={(e) => {
                    if (dragged.current) {
                        e.preventDefault();
                        e.stopPropagation();
                        dragged.current = false;
                    }
                }}
            >
                <div
                    onTransitionEnd={onTransitionEnd}
                    className="flex gap-5 [--w:86%] sm:[--w:62%] lg:[--w:44%]"
                    style={{
                        transform: `translateX(calc(${index} * -1 * (var(--w) + 20px)))`,
                        transition: animate ? `transform ${TRANSITION_MS}ms ease-in-out` : "none",
                    }}
                >
                    {track.map((slide, i) => {
                        const clone = i >= COUNT;
                        return (
                            <div
                                key={`${slide.id}-${i}`}
                                aria-hidden={clone || undefined}
                                inert={clone}
                                className={`relative shrink-0 basis-[var(--w)] h-[210px] sm:h-[250px] lg:h-[290px] rounded-2xl overflow-hidden border shadow-[0_8px_28px_rgba(13,24,46,0.14)] transition-[box-shadow,translate] duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(13,24,46,0.22)] ${slide.border}`}
                                style={{ background: slide.background }}
                            >
                                {/* Jewellery visual, feathered into the gradient */}
                                <div
                                    className="absolute inset-y-0 right-0 w-[58%]"
                                    style={{
                                        WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 55%)",
                                        maskImage: "linear-gradient(90deg, transparent 0%, #000 55%)",
                                    }}
                                >
                                    <Image
                                        src={slide.image}
                                        alt=""
                                        fill
                                        draggable={false}
                                        sizes="(max-width: 1024px) 70vw, 30vw"
                                        className="object-cover"
                                        style={{ objectPosition: slide.imagePosition }}
                                        priority={i === 0}
                                    />
                                </div>

                                <div className="relative z-10 h-full flex flex-col justify-center pl-6 sm:pl-9 pr-4 max-w-[64%]">
                                    {slide.tag && (
                                        <p className={`text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] mb-2 ${slide.tagClass}`}>
                                            {slide.tag}
                                        </p>
                                    )}
                                    <h3 className={`font-bold tracking-[-0.02em] leading-[1.2] text-[1.4rem] sm:text-[1.75rem] lg:text-[2.1rem] ${slide.titleClass}`}>
                                        {slide.title}
                                    </h3>
                                    {slide.subtitle && (
                                        <p className={`mt-3 text-[13px] sm:text-[15px] ${slide.subtitleClass}`}>{slide.subtitle}</p>
                                    )}
                                    {slide.cta && (
                                        <button
                                            onClick={() => onShop(slide.cta!.category)}
                                            className={`mt-5 self-start px-6 py-2.5 rounded-full text-[13px] font-bold uppercase tracking-wide shadow-md transition-all hover:-translate-y-0.5 cursor-pointer ${slide.cta.className}`}
                                        >
                                            {slide.cta.label}
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Pagination */}
            <div className="relative z-10 flex justify-center items-center gap-2" role="tablist" aria-label="Choose slide">
                {slides.map((slide, i) => (
                    <button
                        key={slide.id}
                        role="tab"
                        aria-selected={i === active}
                        aria-label={`Go to slide ${i + 1}`}
                        onClick={() => {
                            setAnimate(true);
                            setIndex(i);
                        }}
                        className={`relative before:absolute before:-inset-2.5 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            i === active ? "w-7 bg-[#C59B38]" : "w-2 bg-[#E4D9BF] hover:bg-[#d6c79f]"
                        }`}
                    />
                ))}
            </div>
        </section>
    );
}
