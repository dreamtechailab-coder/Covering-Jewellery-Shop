"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function MainLayout({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-[#FAF3E0] text-[#0B1120]">
            {/* 1. Mobile Sidebar Overlay (dimmed background when open) */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* 2. The Sidebar */}
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

            {/* 3. Main Content Area */}
            <div className="flex-1 flex flex-col md:ml-64 w-full min-h-screen transition-all duration-300">
                <Navbar />

                <main className="flex-1 p-4 md:p-8 w-full max-w-7xl mx-auto">
                    {children}
                </main>

                <Footer />

                {/* 4. Mobile Floating Menu Button (from your wireframe) */}
                <button
                    onClick={() => setIsSidebarOpen(true)}
                    className="md:hidden fixed bottom-6 right-6 bg-[#0B1120] p-3 rounded-xl shadow-[0_0_30px_rgba(225,177,91,0.2)] z-30 flex flex-col items-center justify-center border border-[#E1B15B]/40 active:scale-90 transition-transform cursor-pointer"
                >
                    {/* Sketched Design Icon: Card/Tag Shape */}
                    <svg className="w-7 h-7 text-[#E1B15B] mb-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M10 5h8v14h-8l-5-7 5-7z"
                        />
                        {/* Adding two small lines to make it look like a list/catalog card inside */}
                        <path d="M11 9h4M11 13h4M11 15h2" strokeOpacity="0.5" strokeWidth={1} />
                    </svg>
                    <span className="text-[10px] text-[#E1B15B] font-bold tracking-widest uppercase">Menu</span>
                </button>
            </div>
        </div>
    );
}
