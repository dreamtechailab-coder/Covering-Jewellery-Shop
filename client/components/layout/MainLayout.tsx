"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CartDrawer from "../cart/CartDrawer";
import BottomNav from "./BottomNav";
import PwaProvider from "../pwa/PwaProvider";
import { usePathname } from "next/navigation";

export default function MainLayout({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const pathname = usePathname();

    // The admin area has its own full-page layout
    if (pathname?.startsWith("/admin")) return <><PwaProvider />{children}</>;

    return (
        <div className="min-h-screen bg-[#FAF8F3] text-[#0D182E] pb-[calc(56px+env(safe-area-inset-bottom))] md:pb-0">
            <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

            <div className="flex">
                {/* Mobile drawer backdrop */}
                {isSidebarOpen && (
                    <div
                        className="fixed inset-0 bg-[#0D182E]/60 backdrop-blur-[2px] z-40 md:hidden"
                        onClick={() => setIsSidebarOpen(false)}
                    />
                )}

                <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

                <div className="flex-1 min-w-0 flex flex-col min-h-[calc(100vh-72px)]">
                    <main className="flex-1 p-4 md:p-8 w-full max-w-[1500px] mx-auto">{children}</main>
                    <Footer />
                </div>
            </div>
            <CartDrawer />
            <BottomNav menuOpen={isSidebarOpen} onMenu={() => setIsSidebarOpen(true)} />
            <PwaProvider />
        </div>
    );
}
