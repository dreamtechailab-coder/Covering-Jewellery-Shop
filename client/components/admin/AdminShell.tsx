"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { adminApi } from "@/lib/api";
import { AdminContext, type AdminInfo } from "./AdminContext";

const NAV = [
    { href: "/admin/dashboard", label: "Dashboard", icon: "M3 12l9-8 9 8M5 10v10h5v-6h4v6h5V10" },
    { href: "/admin/products", label: "Products", icon: "M6.5 4h11L22 9.5 12 21 2 9.5 6.5 4z" },
    { href: "/admin/categories", label: "Categories", icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
    { href: "/admin/orders", label: "Orders", icon: "M6 2h12l2 5v13a2 2 0 01-2 2H6a2 2 0 01-2-2V7l2-5zM4 7h16M9 11a3 3 0 006 0" },
    { href: "/admin/offers", label: "Offers & Banners", icon: "M20 12l-8 8-9-9V3h8l9 9zM7.5 7.5h.01" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [admin, setAdmin] = useState<AdminInfo | null>(null);
    const [open, setOpen] = useState(false);

    // Route protection: verify the session on load; otherwise go back to the storefront
    useEffect(() => {
        let cancelled = false;
        adminApi.me().then((r) => { if (!cancelled) setAdmin(r.admin); }).catch(() => { if (!cancelled) router.replace("/"); });
        return () => { cancelled = true; };
    }, [router]);

    const onAuthLost = useCallback(() => router.replace("/"), [router]);
    const ctx = useMemo(() => (admin ? { admin, onAuthLost } : null), [admin, onAuthLost]);

    const logout = async () => {
        await adminApi.logout().catch(() => {});
        router.replace("/");
    };

    if (!ctx) return <div className="min-h-screen flex items-center justify-center bg-[#FAF8F3] text-[#0D182E]/60">Checking session…</div>;

    return (
        <AdminContext.Provider value={ctx}>
            <div className="min-h-screen bg-[#FAF8F3] text-[#0D182E]">
                <header className="sticky top-0 z-30 h-[68px] px-4 md:px-6 flex items-center justify-between border-b border-[#C59B38]/70 text-white" style={{ background: "linear-gradient(90deg, #0E1C36 0%, #1E365C 100%)" }}>
                    <div className="flex items-center gap-3">
                        <button onClick={() => setOpen(true)} aria-label="Open menu" className="md:hidden p-1 cursor-pointer">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10" /></svg>
                        </button>
                        <Image src="/zaynora-logo.png" alt="ZAYNORA" width={1500} height={369} unoptimized priority className="h-11 w-auto object-contain" />
                        <span className="px-2 py-0.5 rounded-md border border-[#E0BA63] text-[#E0BA63] text-[11px] font-bold tracking-[0.18em]">ADMIN</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="hidden sm:inline text-sm text-[#CBD5E1]">Signed in as <b className="text-white">{admin?.username}</b></span>
                        <button onClick={logout} className="h-9 px-4 rounded-lg border border-[#E0BA63] text-[#E0BA63] text-sm font-medium hover:bg-[#E0BA63] hover:text-[#0D182E] transition-colors cursor-pointer">Logout</button>
                    </div>
                </header>

                <div className="flex">
                    {open && <div className="fixed inset-0 z-40 bg-[#0D182E]/60 md:hidden" onClick={() => setOpen(false)} />}
                    <aside className={`fixed md:sticky top-0 md:top-[68px] z-50 md:z-10 left-0 h-screen md:h-[calc(100vh-68px)] w-60 shrink-0 bg-[#0D182E] flex flex-col transition-transform ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
                        <nav className="flex-1 py-5 px-3 space-y-1 overflow-y-auto">
                            {NAV.map((n) => {
                                const active = pathname === n.href;
                                return (
                                    <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined}
                                        className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${active ? "bg-[#E0BA63]/15 text-[#E0BA63] border-l-2 border-[#E0BA63]" : "text-[#CBD5E1] hover:bg-white/5 hover:text-[#E0BA63] border-l-2 border-transparent"}`}>
                                        <svg className="w-[18px] h-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d={n.icon} /></svg>
                                        {n.label}
                                    </Link>
                                );
                            })}
                        </nav>
                        <Link href="/" className="m-3 px-3 py-2.5 rounded-lg border border-[#E0BA63]/40 text-sm text-[#E0BA63] hover:bg-[#E0BA63] hover:text-[#0D182E] transition-colors text-center">
                            View Storefront (/)
                        </Link>
                    </aside>
                    <main className="flex-1 min-w-0 p-4 md:p-8 max-w-[1400px]">{children}</main>
                </div>
            </div>
        </AdminContext.Provider>
    );
}
