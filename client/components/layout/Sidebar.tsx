import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import AdminLogin from "./AdminLogin";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const categories = [
    {
        name: "Necklaces",
        items: ["Gold Necklaces", "Diamond Necklaces", "Antique Necklaces"]
    },
    {
        name: "Chains",
        items: ["Men's Chains", "Ladies Chains", "Daily Wear Chains"]
    },
    {
        name: "Pendants",
        items: ["Lockets", "Religious Pendants", "Fashion Pendants"]
    },
    {
        name: "Bangles",
        items: ["American Diamond", "Kundan Bangles", "Polki Stone Bangles"]
    },
    {
        name: "Rings",
        items: ["Engagement Rings", "Wedding Bands", "Casual Rings"]
    }
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
     const [activeCategories, setActiveCategories] = useState<string[]>([]);
    const toggleCategory = (name: string) => {
        setActiveCategories((prev) =>
            prev.includes(name)
                ? prev.filter((item) => item !== name) // remove (close)
                : [...prev, name] // add (open)
        );
    };

    return (
        <aside
            className={`fixed inset-y-0 left-0 z-50 w-70 bg-[#0B1120] text-white shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
        >
            {/* Top Section: Logo & Mobile Close Button */}
            <div className="p-5 flex items-center justify-between border-b border-gray-800 relative">
                <Link href="/" className="flex items-center gap-4 w-full">
                    <div className="bg-black p-2 rounded-lg border transition-transform group-hover:scale-110 shadow-md shrink-0 border-gray-800">
                        <Image
                            src="/assets/logo.jpeg"
                            alt="MA Covering Logo"
                            width={50}
                            height={50}
                            className="object-contain"
                            priority
                        />
                    </div>
                    <div className="flex flex-col">
                        <h1 className="text-[1.4rem] font-serif text-[#E1B15B] uppercase tracking-[0.05em] font-medium leading-tight whitespace-nowrap">
                            Covering
                        </h1>
                        <span className="text-[0.6rem] uppercase tracking-[0.25em] text-[#868F9A] font-semibold mt-0.5 whitespace-nowrap">
                            Jewellery Shop
                        </span>
                    </div>
                </Link>
                <button
                    className="md:hidden absolute top-2 right-2 w-6 h-6 flex items-center justify-center bg-black border border-gray-800 rounded-full text-white hover:text-[#E1B15B] transition-colors cursor-pointer"
                    onClick={onClose}
                    aria-label="Close sidebar"
                >
                    <span className="text-[14px]">✕</span>
                </button>
            </div>

            {/* Middle Section: Navigation Links */}
            <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
                <div className="text-xs uppercase text-[#868F9A] font-semibold tracking-wider mb-4 px-2">
                    Categories
                </div>

                {categories.map((category) => (
                    <div key={category.name} className="border-b border-gray-800/50 last:border-0">
                        <button
                            onClick={() => toggleCategory(category.name)}
                            className={`w-full flex items-center justify-between px-3 py-3.5 text-sm transition-all duration-300 rounded-lg group ${
                                activeCategories.includes(category.name)
                                    ? "bg-[#E1B15B]/10 text-[#E1B15B] font-semibold"
                                    : "text-gray-300 hover:text-white hover:bg-white/5"
                            }`}
                        >
                            <span>{category.name}</span>
                            <span className={`transition-transform duration-300 ${activeCategories.includes(category.name) ? 'rotate-90 text-[#E1B15B]' : 'text-gray-500'}`}>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </span>
                        </button>

                        <div
                            className={`overflow-hidden transition-all duration-300 ease-in-out ${
                                activeCategories.includes(category.name) ? "max-h-40 opacity-100 mt-1" : "max-h-0 opacity-0"
                            }`}
                        >
                            <ul className="pl-8 pb-3 space-y-2.5">
                                {category.items.map((item) => (
                                    <li key={item}>
                                        <Link
                                            href={`/category/${category.name.toLowerCase()}/${item.toLowerCase().replace(/\s+/g, '-')}`}
                                            className="text-[13px] text-gray-400 hover:text-[#E1B15B] transition-colors flex items-center gap-2 group-hover:translate-x-1 duration-200"
                                        >
                                            <span className="w-1 h-1 bg-gray-600 rounded-full"></span>
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </nav>

            {/* Bottom Section: Admin Button */}
            <div className="p-4 border-t border-gray-800">
                <AdminLogin />
            </div>
        </aside>
    );
}

