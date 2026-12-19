"use client";

import Link from "next/link";
import { useCallback } from "react";
import { adminApi, type Dashboard } from "@/lib/api";
import { useAdmin } from "./AdminContext";
import { inr, STATUSES, useLoader } from "./shared";

export default function DashboardView() {
    const { admin, onAuthLost } = useAdmin();
    const fn = useCallback(() => adminApi.dashboard(), []);
    const { data: d, error } = useLoader<Dashboard>(fn, onAuthLost);

    const cards: [string, number | string, string][] = [
        ["Total Products", d?.totalProducts ?? 0, "/admin/products"],
        ["Total Categories", d?.totalCategories ?? 0, "/admin/categories"],
        ["Total Orders", d?.totalOrders ?? 0, "/admin/orders"],
        ["Active Offers", d?.activeOffers ?? 0, "/admin/offers"],
    ];
    const max = Math.max(1, ...(d?.salesLast30Days ?? []).map((x) => x.total));

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl md:text-3xl text-[#0D182E]">Welcome back, {admin.username}</h1>
                <p className="text-sm text-[#0D182E]/60 mt-1">Here is what is happening in your shop today.</p>
            </div>
            {error && <p className="text-sm text-red-700 bg-red-50 rounded-lg px-3 py-2">{error}</p>}

            <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
                {cards.map(([label, value, href]) => (
                    <Link key={label} href={href} className="group bg-white rounded-2xl border border-[#EFE9DA] p-5 shadow-[0_2px_10px_rgba(13,24,46,0.05)] hover:-translate-y-0.5 hover:border-[#D4AF37] transition-all">
                        <p className="text-xs uppercase tracking-[0.14em] text-[#0D182E]/60">{label}</p>
                        <p className="text-3xl font-bold text-[#0D182E] mt-2">{value}</p>
                        <span className="block mt-3 h-0.5 w-8 rounded bg-[#D4AF37] group-hover:w-14 transition-all" />
                    </Link>
                ))}
            </div>

            {d && (
                <div className="grid lg:grid-cols-2 gap-6">
                    <section className="bg-white rounded-2xl border border-[#EFE9DA] p-5">
                        <div className="flex items-baseline justify-between mb-3">
                            <h2 className="font-semibold text-[#0D182E]">Sales — last 30 days</h2>
                            <span className="text-sm font-bold">{inr(d.totalSales)} total</span>
                        </div>
                        {d.salesLast30Days.length === 0 ? <p className="text-sm text-[#0D182E]/60">No sales yet.</p> : (
                            <div className="flex items-end gap-1 h-32">
                                {d.salesLast30Days.map((x) => (
                                    <div key={x.date} title={`${x.date}: ${inr(x.total)}`} className="flex-1 bg-[#D4AF37] rounded-t" style={{ height: `${(x.total / max) * 100}%`, minHeight: 4 }} />
                                ))}
                            </div>
                        )}
                        <div className="flex flex-wrap gap-2 mt-4">
                            {STATUSES.map((s) => <span key={s} className="text-xs px-2 py-1 rounded-full bg-[#F3EEDF]">{s}: {d.statusSummary[s] ?? 0}</span>)}
                        </div>
                        <p className="text-[11px] text-[#0D182E]/40 mt-3">{d.salesRule}</p>
                    </section>

                    <section className="bg-white rounded-2xl border border-[#EFE9DA] p-5">
                        <div className="flex items-baseline justify-between mb-3">
                            <h2 className="font-semibold text-[#0D182E]">Recent orders</h2>
                            <Link href="/admin/orders" className="text-sm text-[#A67C22] hover:underline">View all</Link>
                        </div>
                        {d.recentOrders.length === 0 ? <p className="text-sm text-[#0D182E]/60">No orders yet.</p> : (
                            <table className="w-full text-sm">
                                <tbody>
                                    {d.recentOrders.slice(0, 6).map((o) => (
                                        <tr key={o.id} className="border-t border-[#EFE9DA]">
                                            <td className="py-2 font-mono text-xs">{o.orderNumber}</td>
                                            <td>{o.shipName}</td><td>{inr(o.total)}</td><td className="text-xs">{o.status}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                        {d.lowStock.length > 0 && (
                            <>
                                <h2 className="font-semibold text-[#0D182E] mt-5 mb-2">Low stock</h2>
                                <ul className="text-sm space-y-1">{d.lowStock.map((l) => <li key={l.productId}>{l.name} — <b>{l.quantity}</b> left</li>)}</ul>
                            </>
                        )}
                    </section>
                </div>
            )}
        </div>
    );
}
