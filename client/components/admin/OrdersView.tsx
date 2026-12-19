"use client";

import { useCallback, useState } from "react";
import { adminApi, type Order } from "@/lib/api";
import { useAdmin } from "./AdminContext";
import { Alert, btn, Empty, input, inr, msg, NEXT, PageHeader, panel, Pill, STATUS_DOT, STATUSES, th, useLoader } from "./shared";

export default function OrdersView() {
    const { onAuthLost } = useAdmin();
    const [filter, setFilter] = useState("");
    const [open, setOpen] = useState<Order | null>(null);
    const [error, setError] = useState<string | null>(null);
    const fn = useCallback(() => adminApi.orders(filter || undefined), [filter]);
    const { data, error: loadErr, reload } = useLoader<Order[]>(fn, onAuthLost);

    const view = async (id: number) => { try { setOpen(await adminApi.order(id)); } catch (e) { setError(msg(e)); } };
    const change = async (id: number, status: string) => {
        setError(null);
        try { setOpen(await adminApi.setStatus(id, status)); reload(); } catch (e) { setError(msg(e)); }
    };

    const title = (x: string) => x.charAt(0) + x.slice(1).toLowerCase();
    return (
        <div className="space-y-6 text-[14px]">
            <PageHeader title="Orders" subtitle="Track and update customer orders.">
                <select className={`${input} !bg-white/10 !text-white !border-white/25 min-w-44`} value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by status">
                    <option value="" className="text-[#0D182E]">All statuses</option>
                    {STATUSES.map((s) => <option key={s} value={s} className="text-[#0D182E]">{title(s)}</option>)}
                </select>
            </PageHeader>
            {(error || loadErr) && <Alert>{error || loadErr}</Alert>}
            <section className={`${panel} overflow-hidden`}>
                {data?.length === 0 ? <Empty title="No orders found" text="New customer orders will appear here automatically." /> : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-[14px]">
                            <thead><tr><th className={th}>Order</th><th className={th}>Customer</th><th className={th}>Mobile</th><th className={th}>City</th><th className={th}>Total</th><th className={th}>Status</th><th className={th}>Date</th><th className={th} /></tr></thead>
                            <tbody>
                                {data?.map((o) => (
                                    <tr key={o.id} className="border-t border-[#EFE9DA] hover:bg-[#FAF8F3]/60 transition-colors">
                                        <td className="px-5 py-4 font-mono text-[13px] whitespace-nowrap">{o.orderNumber}</td>
                                        <td className="px-5 py-4 font-semibold">{o.shipName}</td>
                                        <td className="px-5 py-4 text-[#64748B]">{o.shipMobile}</td>
                                        <td className="px-5 py-4 text-[#64748B]">{o.shipCity}</td>
                                        <td className="px-5 py-4 font-semibold tabular-nums whitespace-nowrap">{inr(o.total)}</td>
                                        <td className="px-5 py-4"><Pill color={STATUS_DOT[o.status]}>{title(o.status)}</Pill></td>
                                        <td className="px-5 py-4 text-[#64748B] whitespace-nowrap">{new Date(o.createdAt).toLocaleDateString()}</td>
                                        <td className="px-5 py-4 text-right"><button className="px-3.5 py-2 rounded-lg border border-[#E0BA63]/60 text-[#A67C22] text-[13px] font-semibold hover:bg-[#E0BA63] hover:text-[#0D182E] transition-colors cursor-pointer" onClick={() => view(o.id)}>View</button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

            {open && (
                <div className="fixed inset-0 z-[60] flex justify-end">
                    <div className="absolute inset-0 bg-[#0A1224]/60 backdrop-blur-sm" onClick={() => setOpen(null)} />
                    <aside className="relative w-full max-w-lg bg-white h-full overflow-y-auto shadow-2xl">
                        <div className="px-6 py-5 text-white flex items-center justify-between" style={{ background: "linear-gradient(120deg, #0B1630, #22406E)" }}>
                            <div>
                                <p className="text-[12px] uppercase tracking-[0.1em] text-[#E8C872]">Order</p>
                                <h2 className="text-xl font-bold font-mono">{open.orderNumber}</h2>
                            </div>
                            <button onClick={() => setOpen(null)} aria-label="Close" className="w-9 h-9 rounded-full hover:bg-white/10 text-2xl leading-none cursor-pointer">×</button>
                        </div>
                        <div className="p-6 space-y-5">
                            <div className="rounded-2xl bg-[#FAF8F3] border border-[#EFE9DA] p-4 space-y-1">
                                <p className="font-semibold text-[#0D182E]">{open.shipName} · {open.shipMobile}{open.shipEmail ? ` · ${open.shipEmail}` : ""}</p>
                                <p className="text-[#64748B]">{open.shipDoorNo}, {open.shipStreet}, {open.shipArea}, {open.shipCity}, {open.shipState} – {open.shipPincode}</p>
                                {open.shipLatitude != null && (
                                    <a className="inline-block pt-1 font-semibold text-[#A67C22] hover:underline" target="_blank" rel="noopener noreferrer" href={`https://www.google.com/maps?q=${open.shipLatitude},${open.shipLongitude}`}>Open delivery location in Maps →</a>
                                )}
                            </div>
                            <table className="w-full">
                                <tbody>
                                    {open.items.map((i) => <tr key={i.id} className="border-t border-[#EFE9DA]"><td className="py-2.5">{i.productName} × {i.quantity}</td><td className="text-right tabular-nums">{inr(i.lineTotal)}</td></tr>)}
                                    <tr className="border-t border-[#EFE9DA]"><td className="py-2.5 text-[#64748B]">Delivery</td><td className="text-right tabular-nums">{inr(open.deliveryCharge)}</td></tr>
                                    <tr className="border-t-2 border-[#0D182E]/10 text-[17px] font-bold"><td className="py-3">Total</td><td className="text-right tabular-nums">{inr(open.total)}</td></tr>
                                </tbody>
                            </table>
                            <p className="text-[#64748B]">Payment: <b className="text-[#0D182E]">{open.payments.map((p) => `${p.method} – ${p.status}`).join(", ")}</b></p>
                            <div>
                                <div className="flex items-center gap-2 mb-3"><p className="font-semibold">Status</p><Pill color={STATUS_DOT[open.status]}>{title(open.status)}</Pill></div>
                                <div className="flex flex-wrap gap-2">
                                    {NEXT[open.status].map((s) => (
                                        <button key={s} className={s === "CANCELLED" ? "h-11 px-5 rounded-xl border border-red-200 text-red-600 font-semibold hover:bg-red-50 cursor-pointer" : btn} onClick={() => change(open.id, s)}>{s === "CANCELLED" ? "Cancel order" : `Mark ${s.toLowerCase()}`}</button>
                                    ))}
                                    {NEXT[open.status].length === 0 && <span className="text-[#64748B]">Final status</span>}
                                </div>
                            </div>
                            <div>
                                <p className="font-semibold mb-2">History</p>
                                <ul className="space-y-2 border-l-2 border-[#E0BA63]/40 pl-4">{open.history?.map((h) => <li key={h.id} className="text-[13px] text-[#64748B]">{new Date(h.createdAt).toLocaleString()} — {h.fromStatus ?? "–"} → <b className="text-[#0D182E]">{h.toStatus}</b>{h.note ? ` (${h.note})` : ""}</li>)}</ul>
                            </div>
                        </div>
                    </aside>
                </div>
            )}
        </div>
    );
}
