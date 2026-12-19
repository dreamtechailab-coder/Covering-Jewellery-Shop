"use client";

import Link from "next/link";
import { useCallback } from "react";
import { adminApi, type Dashboard } from "@/lib/api";
import { useAdmin } from "./AdminContext";
import { inr, STATUSES, STATUS_DOT, useLoader } from "./shared";

const svg = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, viewBox: "0 0 24 24", className: "w-6 h-6" };
const ICONS = {
    gem: <svg {...svg}><path d="M6.5 4h11L22 9.5 12 21 2 9.5 6.5 4z" /><path d="M2 9.5h20M9 4l-2 5.5L12 21l5-11.5L15 4" /></svg>,
    grid: <svg {...svg}><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" /></svg>,
    bag: <svg {...svg}><path d="M6 2h12l2 5v13a2 2 0 01-2 2H6a2 2 0 01-2-2V7l2-5zM4 7h16M9 11a3 3 0 006 0" /></svg>,
    tag: <svg {...svg}><path d="M20 12l-8 8-9-9V3h8l9 9zM7.5 7.5h.01" /></svg>,
};

const title = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

const card = "bg-white border border-slate-200/70 shadow-[0_6px_24px_rgba(13,24,46,0.06)]";

export default function DashboardView() {
    const { admin, onAuthLost } = useAdmin();
    const fn = useCallback(() => adminApi.dashboard(), []);
    const { data: d, error } = useLoader<Dashboard>(fn, onAuthLost);

    const kpis = [
        { label: "Total Products", value: d?.totalProducts ?? 0, href: "/admin/products", help: "Pieces in your catalogue", icon: ICONS.gem, tint: "from-[#E8C872] to-[#B6892E]" },
        { label: "Total Categories", value: d?.totalCategories ?? 0, href: "/admin/categories", help: "Collections you sell under", icon: ICONS.grid, tint: "from-[#3B5B93] to-[#1E365C]" },
        { label: "Total Orders", value: d?.totalOrders ?? 0, href: "/admin/orders", help: "Orders placed by customers", icon: ICONS.bag, tint: "from-[#34D399] to-[#047857]" },
        { label: "Active Offers", value: d?.activeOffers ?? 0, href: "/admin/offers", help: "Live promotions and banners", icon: ICONS.tag, tint: "from-[#FB923C] to-[#C2410C]" },
    ];
    const actions = [
        { title: "Manage Products", desc: "Add pieces, update prices, stock and images.", href: "/admin/products", icon: ICONS.gem, tint: "" },
        { title: "Organize Categories", desc: "Keep your collections tidy and up to date.", href: "/admin/categories", icon: ICONS.grid, tint: "" },
        { title: "Offers & Banners", desc: "Plan promotions and homepage banners.", href: "/admin/offers", icon: ICONS.tag, tint: "" },
    ];
    const max = Math.max(1, ...(d?.salesLast30Days ?? []).map((x) => x.total));

    const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

    return (
        <div className="space-y-7 text-[14px]">
            {/* Hero banner */}
            <section className="relative overflow-hidden rounded-3xl px-6 py-8 md:px-10 md:py-10 text-white shadow-[0_16px_40px_rgba(13,24,46,0.25)]" style={{ background: "linear-gradient(120deg, #0B1630 0%, #16294A 55%, #22406E 100%)" }}>
                <div aria-hidden className="absolute -top-24 -right-16 w-80 h-80 rounded-full bg-[#E0BA63]/20 blur-3xl" />
                <div aria-hidden className="absolute -bottom-28 left-1/3 w-72 h-72 rounded-full bg-[#3B5B93]/40 blur-3xl" />
                <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E0BA63]/70 to-transparent" />
                <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div className="max-w-2xl">
                        <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-[#E8C872]">{today}</p>
                        <h1 className="mt-3 text-[30px] md:text-[34px] leading-tight font-bold tracking-[-0.02em]">Welcome back, {admin.username}</h1>
                        <p className="mt-2 text-[15px] md:text-base text-slate-300">Here is what is happening in your ZAYNORA store today.</p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <Link href="/admin/products" className="inline-flex items-center gap-2 h-11 px-5 rounded-xl text-sm font-bold text-[#0D182E] shadow-[0_6px_20px_rgba(224,186,99,0.35)] hover:-translate-y-0.5 transition-transform" style={{ background: "linear-gradient(90deg, #C9A24D 0%, #E8C872 50%, #D4AF37 100%)" }}>
                                <span className="text-lg leading-none">+</span> Add Product
                            </Link>
                            <Link href="/admin/offers" className="inline-flex items-center h-11 px-5 rounded-xl text-sm font-semibold text-white border border-white/30 bg-white/10 hover:bg-white/20 hover:border-[#E0BA63] transition-colors">
                                Manage Offers
                            </Link>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:w-[380px] shrink-0">
                        <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur px-5 py-4">
                            <p className="text-[12px] uppercase tracking-[0.08em] text-slate-300">Sales · 30 days</p>
                            <p className="mt-1 text-2xl font-bold text-[#E8C872] tabular-nums">{d ? inr(d.totalSales) : "—"}</p>
                        </div>
                        <div className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur px-5 py-4">
                            <p className="text-[12px] uppercase tracking-[0.08em] text-slate-300">Pending orders</p>
                            <p className="mt-1 text-2xl font-bold text-white tabular-nums">{d?.statusSummary?.PENDING ?? 0}</p>
                        </div>
                    </div>
                </div>
            </section>

            {error && <p className="text-sm text-red-700 bg-red-50 rounded-lg px-4 py-3">{error}</p>}

            {/* KPI cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {kpis.map((k) => (
                    <Link key={k.label} href={k.href} className={`group relative overflow-hidden ${card} rounded-2xl px-6 py-6 hover:-translate-y-1 hover:border-[#E0BA63]/60 hover:shadow-[0_14px_32px_rgba(13,24,46,0.12)] transition-all duration-200`}>
                        <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#C9A24D] via-[#E8C872] to-transparent" />
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <p className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#64748B]">{k.label}</p>
                                <p className="text-[38px] leading-none font-bold text-[#0D182E] mt-4 tabular-nums">{k.value}</p>
                            </div>
                            <span className={`w-[52px] h-[52px] rounded-2xl bg-gradient-to-br ${k.tint} text-white flex items-center justify-center shrink-0 shadow-lg`}>{k.icon}</span>
                        </div>
                        <div className="mt-5 flex items-center justify-between text-[13px]">
                            <span className="text-[#64748B]">{k.help}</span>
                            <span className="font-semibold text-[#A67C22] opacity-0 group-hover:opacity-100 transition-opacity">View →</span>
                        </div>
                    </Link>
                ))}
            </div>

            <div className="grid lg:grid-cols-[1.25fr_1fr] gap-6">
                {/* Sales */}
                <section className={`${card} rounded-[20px] px-5 py-6 md:px-7`}>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                        <div>
                            <h2 className="text-[20px] font-bold text-[#0D182E]">Sales — Last 30 Days</h2>
                            <p className="text-sm text-[#64748B] mt-0.5">Revenue trend across your store</p>
                        </div>
                        <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[#FEF7E6] to-[#FBEBC2] border border-[#E0BA63]/50 text-[20px] font-bold text-[#0D182E] tabular-nums">{inr(d?.totalSales ?? 0)} total</span>
                    </div>

                    <div className="relative h-44 rounded-2xl bg-[#FAF8F3] border border-[#EFE9DA] px-4 pt-4 pb-3 mb-6">
                        <div aria-hidden className="absolute inset-x-4 top-4 bottom-3 flex flex-col justify-between">
                            {[0, 1, 2, 3].map((i) => <span key={i} className="border-t border-dashed border-[#E5DDC8]" />)}
                        </div>
                        {d && d.salesLast30Days.length > 0 ? (
                            <div className="relative h-full flex items-end gap-1.5">
                                {d.salesLast30Days.map((x) => (
                                    <div key={x.date} title={`${x.date}: ${inr(x.total)}`} className="flex-1 rounded-t-md bg-gradient-to-t from-[#B6892E] to-[#E8C872] hover:brightness-110 transition" style={{ height: `${(x.total / max) * 100}%`, minHeight: 4 }} />
                                ))}
                            </div>
                        ) : (
                            <div className="relative h-full flex flex-col items-center justify-center text-center">
                                <p className="text-[15px] font-semibold text-[#0D182E]">No sales recorded yet</p>
                                <p className="text-sm text-[#64748B] mt-0.5">Your sales chart will fill in as orders come in.</p>
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {STATUSES.map((st) => (
                            <div key={st} className="rounded-xl bg-[#FAF8F3] border border-[#EFE9DA] px-4 py-3 hover:border-[#E0BA63]/50 transition-colors">
                                <div className="flex items-center gap-2 text-[13px] font-medium text-[#64748B]">
                                    <span className="w-2.5 h-2.5 rounded-full ring-4 ring-white" style={{ background: STATUS_DOT[st] }} />{title(st)}
                                </div>
                                <p className="text-[22px] font-bold text-[#0D182E] mt-1 tabular-nums">{d?.statusSummary[st] ?? 0}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-sm text-[#64748B] mt-4">{d?.salesRule ?? "Sum of order totals excluding cancelled orders"}</p>
                </section>

                {/* Recent orders */}
                <section className={`${card} rounded-[20px] px-5 py-6 md:px-7`}>
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="text-[20px] font-bold text-[#0D182E]">Recent Orders</h2>
                        <Link href="/admin/orders" className="text-sm font-semibold text-[#A67C22] hover:underline">View All →</Link>
                    </div>
                    {!d || d.recentOrders.length === 0 ? (
                        <div className="flex flex-col items-center text-center py-12 rounded-2xl border border-dashed border-[#E5DDC8] bg-[#FAF8F3]">
                            <span className="w-16 h-16 rounded-full bg-white border border-[#EFE9DA] text-[#A67C22] flex items-center justify-center mb-4 shadow-sm">{ICONS.bag}</span>
                            <p className="text-base font-semibold text-[#0D182E]">No orders yet</p>
                            <p className="text-sm text-[#64748B] mt-1 px-4">New customer orders will appear here automatically.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <tbody>
                                    {d.recentOrders.slice(0, 6).map((o) => (
                                        <tr key={o.id} className="border-t border-[#EFE9DA]">
                                            <td className="py-3 pr-3 font-mono text-[13px] whitespace-nowrap">{o.orderNumber}</td>
                                            <td className="pr-3">{o.shipName}</td>
                                            <td className="pr-3 font-semibold tabular-nums whitespace-nowrap">{inr(o.total)}</td>
                                            <td className="text-right">
                                                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAF8F3] text-[13px] font-medium">
                                                    <span className="w-2 h-2 rounded-full" style={{ background: STATUS_DOT[o.status] ?? "#94A3B8" }} />{title(o.status)}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                    {d && d.lowStock.length > 0 && (
                        <>
                            <h2 className="text-[16px] font-bold text-[#0D182E] mt-6 mb-2">Low stock</h2>
                            <ul className="text-sm space-y-1">{d.lowStock.map((l) => <li key={l.productId}>{l.name} — <b>{l.quantity}</b> left</li>)}</ul>
                        </>
                    )}
                </section>
            </div>

            {/* Quick actions */}
            <div>
                <h2 className="text-[20px] font-bold text-[#0D182E] mb-4">Store Management</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {actions.map((a) => (
                        <Link key={a.title} href={a.href} className="group relative overflow-hidden flex items-center gap-4 rounded-2xl p-5 text-white border border-[#E0BA63]/20 hover:-translate-y-1 hover:border-[#E0BA63]/60 hover:shadow-[0_14px_32px_rgba(13,24,46,0.25)] transition-all duration-200" style={{ background: "linear-gradient(135deg, #0E1C36 0%, #1E365C 100%)" }}>
                            <span aria-hidden className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-[#E0BA63]/10 blur-2xl" />
                            <span className="relative w-[50px] h-[50px] rounded-xl bg-[#E0BA63]/15 border border-[#E0BA63]/35 text-[#E8C872] flex items-center justify-center shrink-0">{a.icon}</span>
                            <span className="relative flex-1 min-w-0">
                                <span className="block text-base font-bold">{a.title}</span>
                                <span className="block text-sm text-slate-300 mt-0.5">{a.desc}</span>
                            </span>
                            <span className="relative w-9 h-9 rounded-full bg-[#E0BA63] text-[#0D182E] flex items-center justify-center text-lg font-bold group-hover:translate-x-1 transition-transform" aria-hidden>→</span>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
