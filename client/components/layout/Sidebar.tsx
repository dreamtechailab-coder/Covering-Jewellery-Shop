"use client";

import { useState } from "react";
import { useStore } from "../providers/StoreContext";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

// Sub-collections shown when a category is expanded. Products carry a matching
// `subcategory` field, so each entry filters the grid.
export const COLLECTIONS: { name: string; items: string[] }[] = [
    { name: "Necklaces", items: ["Choker Sets", "Haram", "Short Necklaces"] },
    { name: "Chains", items: ["Daily Wear Chains", "Ladies Chains", "Men's Chains"] },
    { name: "Pendants", items: ["Lockets", "Religious Pendants", "Fashion Pendants"] },
    { name: "Bangles", items: ["American Diamond", "Kundan Bangles", "Antique Bangles"] },
    { name: "Rings", items: ["Engagement Rings", "Wedding Bands", "Casual Rings"] },
    { name: "Bridal Sets", items: ["Temple Sets", "Kundan Sets", "Bridal Combos"] },
    { name: "Earrings", items: ["Jhumkas", "Studs", "Chandbalis"] },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
    const { category, setCategory, subcategory, setSubcategory } = useStore();
    const [expanded, setExpanded] = useState<string | null>(null);

    const toggle = (name: string) => setExpanded((cur) => (cur === name ? null : name));

    const choose = (name: string, sub: string | null) => {
        setCategory(name);
        setSubcategory(sub);
        onClose();
        document.getElementById("offers")?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <aside
            className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#0D182E] flex flex-col transform transition-transform duration-300 ease-in-out
                md:sticky md:left-auto md:bottom-auto md:top-[72px] md:h-[calc(100vh-72px)] md:w-60 md:shrink-0 md:z-10 md:translate-x-0
                ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
            {/* Mobile close */}
            <div className="md:hidden flex justify-end p-3">
                <button
                    onClick={onClose}
                    aria-label="Close menu"
                    className="w-9 h-9 flex items-center justify-center rounded-full text-[#F8F6F0] hover:text-[#E0BA63] cursor-pointer"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" viewBox="0 0 24 24">
                        <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-6 pt-2 md:pt-9 pb-8">
                <h2 className="text-[#E0BA63] text-lg font-semibold uppercase tracking-wide">Collections</h2>
                <div className="w-10 h-[2px] bg-[#E0BA63] mt-2 mb-6 rounded-full" />

                <ul>
                    {COLLECTIONS.map(({ name, items }) => {
                        const open = expanded === name;
                        const highlighted = open || category === name;
                        const panelId = `collection-${name.replace(/\s+/g, "-").toLowerCase()}`;
                        return (
                            <li key={name} className="border-b border-white/[0.08]">
                                <button
                                    onClick={() => toggle(name)}
                                    aria-expanded={open}
                                    aria-controls={panelId}
                                    className={`group w-full flex items-center justify-between py-[18px] text-[15px] transition-colors duration-200 cursor-pointer
                                        ${highlighted ? "text-[#E0BA63] font-semibold" : "text-[#F8F6F0] hover:text-[#E0BA63]"}`}
                                >
                                    <span>{name}</span>
                                    <svg
                                        className={`w-[18px] h-[18px] transition-transform duration-200 ease-in-out ${open ? "rotate-90" : ""} ${highlighted ? "text-[#E0BA63]" : "text-[#F8F6F0]/70 group-hover:text-[#E0BA63]"}`}
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth={1.8}
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        viewBox="0 0 24 24"
                                    >
                                        <path d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>

                                {/* Smooth height animation via grid-rows 0fr -> 1fr */}
                                <div
                                    id={panelId}
                                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                                >
                                    <ul className="overflow-hidden" inert={!open}>
                                        {[null, ...items].map((item) => {
                                            const active = category === name && subcategory === item;
                                            return (
                                                <li key={item ?? "all"}>
                                                    <button
                                                        onClick={() => choose(name, item)}
                                                        className={`w-full text-left pl-4 pr-2 py-2.5 text-[13.5px] border-l border-white/10 transition-colors cursor-pointer
                                                            ${active ? "text-[#E0BA63] font-semibold border-[#E0BA63]" : "text-[#F8F6F0]/75 hover:text-[#E0BA63]"}`}
                                                    >
                                                        {item ?? `All ${name}`}
                                                    </button>
                                                </li>
                                            );
                                        })}
                                        <li aria-hidden className="h-3" />
                                    </ul>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </aside>
    );
}
